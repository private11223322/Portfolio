/**
 * Single source of truth for identity + links.
 * Nothing here is invented: every value was supplied directly.
 */

export const site = {
  name: "Muhammad Mujtaba",
  firstName: "Muhammad",
  lastName: "Mujtaba",
  initials: "MM",
  title: "AI / ML Engineer",
  email: "muhammadmujtabaraziq@gmail.com",
  linkedin: "https://linkedin.com/in/muhammad-mujtaba-ml",
  github: "https://github.com/Muhammad-Mujtaba-Git",
  statement:
    "I build intelligent systems that move from models to real applications.",
  description:
    "Muhammad Mujtaba is an AI/ML Engineer building machine-learning systems with Python, PyTorch, FastAPI and Docker.",
} as const;

export const stack = ["Python", "PyTorch", "FastAPI", "Docker"] as const;

export const sections = [
  { id: "index", label: "Index", nav: null, index: "000" },
  { id: "context", label: "Context", nav: "About", index: "01" },
  { id: "system", label: "System Stack", nav: "System", index: "02" },
  { id: "work", label: "Selected Work", nav: "Work", index: "03" },
  { id: "container", label: "Container", nav: null, index: "04" },
  { id: "experience", label: "Experience", nav: null, index: "05" },
  { id: "contact", label: "Contact", nav: "Contact", index: "06" },
] as const;

export type SectionId = (typeof sections)[number]["id"];
