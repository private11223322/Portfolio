/**
 * Technology map. Each node carries a short factual descriptor of what the
 * technology *is used for* — deliberately no proficiency scores, levels,
 * percentages or years.
 */

export type Layer = "language" | "modelling" | "data" | "delivery" | "frontier";

export interface TechNode {
  id: string;
  name: string;
  layer: Layer;
  /** three short descriptor lines shown on hover */
  lines: [string, string, string];
  /** normalised orbit position, -1..1 */
  x: number;
  y: number;
}

export const layerLabel: Record<Layer, string> = {
  language: "Language",
  modelling: "Modelling",
  data: "Data",
  delivery: "Delivery",
  frontier: "Frontier",
};

export const technologies: TechNode[] = [
  {
    id: "python",
    name: "Python",
    layer: "language",
    lines: ["Core language", "Data & modelling", "Application code"],
    x: -0.86,
    y: -0.5,
  },
  {
    id: "pytorch",
    name: "PyTorch",
    layer: "modelling",
    lines: ["Deep learning", "Computer vision", "Neural networks"],
    x: -0.02,
    y: -0.95,
  },
  {
    id: "sklearn",
    name: "Scikit-learn",
    layer: "modelling",
    lines: ["Classical models", "Regression", "Classification"],
    x: 0.84,
    y: -0.56,
  },
  {
    id: "pandas",
    name: "Pandas",
    layer: "data",
    lines: ["Tabular data", "Preparation", "Feature building"],
    x: -1.0,
    y: 0.16,
  },
  {
    id: "numpy",
    name: "NumPy",
    layer: "data",
    lines: ["Numerical arrays", "Vectorised maths", "Foundations"],
    x: 1.0,
    y: 0.12,
  },
  {
    id: "fastapi",
    name: "FastAPI",
    layer: "delivery",
    lines: ["Model serving", "HTTP interfaces", "Inference endpoints"],
    x: -0.82,
    y: 0.72,
  },
  {
    id: "docker",
    name: "Docker",
    layer: "delivery",
    lines: ["Containerisation", "Reproducibility", "Portability"],
    x: -0.02,
    y: 0.98,
  },
  {
    id: "git",
    name: "Git",
    layer: "delivery",
    lines: ["Version control", "History", "Collaboration"],
    x: 0.8,
    y: 0.74,
  },
  {
    id: "linux",
    name: "Linux",
    layer: "delivery",
    lines: ["Runtime environment", "Shell", "Deployment surface"],
    x: 1.42,
    y: 0.38,
  },
  {
    id: "llms",
    name: "LLMs",
    layer: "frontier",
    lines: ["Language models", "Reasoning", "Text workflows"],
    x: 1.44,
    y: -0.3,
  },
  {
    id: "agents",
    name: "AI Agents",
    layer: "frontier",
    lines: ["Multi-agent systems", "Orchestration", "Tool use"],
    x: -1.44,
    y: -0.26,
  },
];
