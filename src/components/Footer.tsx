import { Code2, Mail, UserRound } from "lucide-react";
import { site, stack } from "@/data/site";

const links = [
  { label: "GitHub", href: site.github, Icon: Code2, external: true },
  { label: "LinkedIn", href: site.linkedin, Icon: UserRound, external: true },
  { label: "Email", href: `mailto:${site.email}`, Icon: Mail, external: false },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-charcoal py-14 sm:py-16">
      <div className="shell">
        <div className="flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <p className="text-[1.05rem] tracking-[-0.02em] text-bone">
              {site.name}
            </p>
            <p className="label-xs text-ash-dim">{site.title}</p>
            <p className="label-xs pt-3 text-faint">{stack.join(" · ")}</p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3">
            {links.map(({ label, href, Icon, external }) => (
              <a
                key={label}
                href={href}
                data-cursor="link"
                className="group flex items-center gap-2.5 text-ash-dim transition-colors duration-500 hover:text-bone"
                {...(external
                  ? { target: "_blank", rel: "noreferrer noopener" }
                  : {})}
              >
                <Icon
                  aria-hidden
                  strokeWidth={1.25}
                  className="h-[13px] w-[13px] opacity-70 transition-opacity duration-500 group-hover:opacity-100"
                />
                <span className="label-sm">{label}</span>
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-charcoal pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="label-xs text-faint">
            © {year} {site.name}
          </p>
          <p className="label-xs text-faint">
            Built with React · Served by Nginx in Docker
          </p>
        </div>
      </div>
    </footer>
  );
}
