/**
 * Project data.
 *
 * Descriptions are exactly as supplied. "Problem" and "Approach" are written
 * deliberately at a general level — no implementation details, metrics,
 * accuracies, dataset sizes or outcomes are invented anywhere.
 */

export type VisualKind =
  | "pipeline"
  | "series"
  | "decision"
  | "grid"
  | "vision"
  | "agents";

export interface Project {
  /** two digit display number */
  num: string;
  slug: string;
  title: string;
  /** short domain tag, e.g. "Regression / Urban data" */
  domain: string;
  /** one-line index summary */
  summary: string;
  /** supplied description, verbatim */
  description: string;
  problem: string;
  approach: string;
  tech: string[];
  repo: string;
  /** flow labels used by the visual */
  flow: string[];
  visual: VisualKind;
  /** gallery layout weight */
  span: "full" | "wide" | "half" | "third";
  featured?: boolean;
}

export const projects: Project[] = [
  {
    num: "01",
    slug: "karachi-house-price-predictor",
    title: "Karachi House Price Predictor",
    domain: "Regression / Urban housing",
    summary: "Predicting residential property prices from housing data.",
    description:
      "Machine-learning system for predicting residential property prices in Karachi using housing-related data and predictive modeling.",
    problem:
      "Residential pricing in a large, uneven city is difficult to reason about intuitively. Comparable properties can differ sharply in value, and the relationships between a property's attributes and its price are not obvious from inspection alone.",
    approach:
      "Housing-related data is prepared into features, a predictive model is trained on that representation, and the resulting estimator is exposed so a set of property attributes can be turned into a price estimate.",
    tech: ["Python", "Machine Learning", "Scikit-learn", "FastAPI", "Docker"],
    repo: "https://github.com/Muhammad-Mujtaba-Git/Karachi-House-Price-Predictor",
    flow: ["Property data", "Features", "Model", "Prediction"],
    visual: "pipeline",
    span: "wide",
  },
  {
    num: "02",
    slug: "lahore-aqi-prediction",
    title: "Lahore AQI Prediction",
    domain: "Time series / Environment",
    summary: "Forecasting air quality index trends from environmental data.",
    description:
      "Machine-learning project focused on predicting Air Quality Index trends for Lahore using environmental data.",
    problem:
      "Air quality shifts with conditions that change over time, which makes single readings a poor description of what is actually happening. The useful question is about trend rather than a moment.",
    approach:
      "Environmental data is examined for recurring patterns over time, those patterns are used to train a predictive model, and the model produces an AQI trend rather than an isolated value.",
    tech: ["Python", "Machine Learning", "Pandas", "NumPy", "Scikit-learn"],
    repo: "https://github.com/Muhammad-Mujtaba-Git/LahoreAQIPrediction",
    flow: ["Environmental data", "Patterns", "Model", "AQI prediction"],
    visual: "series",
    span: "half",
  },
  {
    num: "03",
    slug: "ecommerce-cod-validator",
    title: "E-commerce COD Validator",
    domain: "Classification / Commerce",
    summary: "Assessing cash-on-delivery orders before fulfilment.",
    description:
      "Machine-learning based system for assessing and validating Cash-on-Delivery orders in an e-commerce environment.",
    problem:
      "Cash on delivery moves the risk of an order onto the seller: the cost of handling and shipping is committed before anything is confirmed. Orders therefore benefit from assessment before they are fulfilled.",
    approach:
      "Order records are treated as a classification problem. Signals available at order time are used to train a model that assesses an incoming order, so that validation happens as part of the flow instead of after the fact.",
    tech: ["Python", "Machine Learning", "Scikit-learn", "Pandas", "FastAPI"],
    repo: "https://github.com/Muhammad-Mujtaba-Git/Ecommerce_COD_Validator-Daraz",
    flow: ["Order", "Signals", "Assessment", "Validation"],
    visual: "decision",
    span: "half",
  },
  {
    num: "04",
    slug: "stock-volatility-predictor",
    title: "Stock Volatility Predictor",
    domain: "Time series / Financial data",
    summary: "Estimating market volatility from historical data.",
    description:
      "Predictive analytics project focused on estimating stock-market volatility using historical financial data.",
    problem:
      "Direction is not the only thing worth modelling in a market. How much a price moves is its own quantity, and it behaves differently from the price itself.",
    approach:
      "Historical financial data is used to derive a measure of movement over time, and a model is trained to estimate that measure. The output describes expected variation, not a recommendation.",
    tech: ["Python", "Machine Learning", "Pandas", "NumPy", "Scikit-learn"],
    repo: "https://github.com/Muhammad-Mujtaba-Git/Stock-Volatility-Predictor",
    flow: ["Historical data", "Movement", "Model", "Volatility estimate"],
    visual: "series",
    span: "wide",
  },
  {
    num: "05",
    slug: "diabetes-risk-predictor",
    title: "Diabetes Risk Predictor",
    domain: "Classification / Health data",
    summary: "Estimating risk from a set of input features.",
    description:
      "Machine-learning application designed to estimate diabetes risk from relevant input features.",
    problem:
      "Risk estimation from tabular health-related inputs is a well-defined supervised learning task, and a useful setting for building a model that has to accept structured input and return an interpretable output.",
    approach:
      "Relevant input features are collected into a structured record, a model is trained to estimate risk from that record, and the estimate is returned through a simple application interface.",
    tech: ["Python", "Machine Learning", "Scikit-learn", "Pandas", "FastAPI"],
    repo: "https://github.com/Muhammad-Mujtaba-Git/Diabetes-Risk-Predictor",
    flow: ["Input features", "Model", "Risk estimate"],
    visual: "grid",
    span: "third",
  },
  {
    num: "06",
    slug: "brain-tumor-predictor",
    title: "Brain Tumor Predictor",
    domain: "Computer vision / Deep learning",
    summary: "Image classification with a convolutional network.",
    description:
      "Deep-learning computer-vision project for brain-tumor image classification.",
    problem:
      "Image classification in a medical-imaging domain is a demanding vision task: the signal is spatial, subtle, and unevenly distributed across the image rather than described by tabular features.",
    approach:
      "Images are processed through a convolutional neural network trained for classification. The model is built with PyTorch and packaged so it can run behind an API inside a container.",
    tech: ["Python", "PyTorch", "CNN", "Computer Vision", "FastAPI", "Docker"],
    repo: "https://github.com/Muhammad-Mujtaba-Git/Brain-Tumor-Predictor",
    flow: ["Image", "Convolution", "Features", "Classification"],
    visual: "vision",
    span: "third",
  },
  {
    num: "07",
    slug: "multi-agent-research-assistant",
    title: "Multi-Agent Research Assistant",
    domain: "LLM systems / Agent orchestration",
    summary:
      "Coordinating specialised agents across a research workflow.",
    description:
      "AI-powered multi-agent research system designed to coordinate specialized agents for information gathering, reasoning, and research workflows.",
    problem:
      "A research task is not a single request. Gathering information, reasoning over it, checking it and writing it up are different kinds of work, and asking one undifferentiated process to do all of them at once flattens that structure.",
    approach:
      "The workflow is split across specialised agents, each responsible for one kind of work, with an orchestrator coordinating them and a synthesis step bringing the results back together into a single output.",
    tech: ["Python", "LLMs", "AI Agents", "Orchestration"],
    repo: "https://github.com/Muhammad-Mujtaba-Git/Multi-Agent-Research-Assistant",
    flow: [
      "Research",
      "Orchestrator",
      "Searcher / Analyst / Fact checker",
      "Synthesis",
      "Report",
    ],
    visual: "agents",
    span: "full",
    featured: true,
  },
];

export const getProject = (slug?: string) =>
  projects.find((p) => p.slug === slug);

export const getAdjacent = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  if (i === -1) return { prev: undefined, next: undefined, index: 0 };
  return {
    prev: projects[(i - 1 + projects.length) % projects.length],
    next: projects[(i + 1) % projects.length],
    index: i,
  };
};
