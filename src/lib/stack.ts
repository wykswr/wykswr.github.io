import type { Lang } from '../i18n/ui';
import { ui } from '../i18n/ui';

/** Rows of stack.toml: key, value, optional link. */
export const stack = (lang: Lang): [string, string, string?][] => [
  ['generative_ai', 'LLM apps, agent harnesses, MCP, skills, Codex / Claude Code, LangChain'],
  ['deep_learning', 'PyTorch, Lightning, Transformers, timm, Datasets, OpenCV'],
  ['training_ops', 'AWS, IaC, SageMaker, Airflow, W&B, Docker, Linux, HPC'],
  ['web_tooling', 'FastAPI, React, Redux, TailwindCSS, GitHub Actions'],
  ['classical_ml', 'scikit-learn, GBDT, GMM, DBSCAN, signal analysis'],
  [
    'certified',
    ui[lang].certified,
    'https://www.credly.com/badges/48f0ce27-3d5f-4446-bea3-4892b92f5b9e',
  ],
];
