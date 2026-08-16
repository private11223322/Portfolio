# syntax=docker/dockerfile:1

###############################################################################
# STAGE 1 — BUILD
# Node build environment → npm ci → npm run build → /app/dist
###############################################################################
FROM node:20-alpine AS build

WORKDIR /app

# Install dependencies first so this layer is cached until the lockfile moves.
COPY package.json package-lock.json ./
RUN npm ci

# Then bring in everything else. A single COPY (filtered by .dockerignore) is
# used rather than naming each file, so the build does not break if an
# individual config file is missing from the checkout.
COPY . .

# Fail early and clearly if the entry point never made it into the repository.
RUN test -f index.html || (echo "ERROR: index.html missing from the repository root." && exit 1)

RUN npm run build


###############################################################################
# STAGE 2 — PRODUCTION
# Nginx serves the built assets. Nothing from the build toolchain ships.
###############################################################################
FROM nginx:1.27-alpine AS production

# Our server configuration replaces the packaged default. It is installed as a
# template so the nginx entrypoint substitutes ${PORT} at container start —
# locally that is 80, and Render injects its own value.
RUN rm -f /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/templates/default.conf.template

# Shared security headers, included by the server block and by every location
# that overrides add_header (nginx does not merge add_header across levels).
COPY security-headers.conf /etc/nginx/conf.d/security-headers.conf

ENV PORT=80

# The compiled application.
COPY --from=build /app/dist /usr/share/nginx/html

# Metadata
LABEL org.opencontainers.image.title="muhammad-mujtaba-portfolio" \
      org.opencontainers.image.description="Portfolio of Muhammad Mujtaba — AI/ML Engineer" \
      org.opencontainers.image.authors="muhammadmujtabaraziq@gmail.com" \
      org.opencontainers.image.source="https://github.com/Muhammad-Mujtaba-Git"

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider "http://localhost:${PORT}/healthz" || exit 1

# nginx:alpine ships an entrypoint that renders /etc/nginx/templates/*.template
# before starting the server; run in the foreground so the container's lifetime
# is the server's lifetime.
CMD ["nginx", "-g", "daemon off;"]
