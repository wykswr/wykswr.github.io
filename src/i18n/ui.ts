export const languages = {
  en: { label: 'en', htmlLang: 'en' },
  zh: { label: '中文', htmlLang: 'zh-CN' },
  ja: { label: '日本語', htmlLang: 'ja' },
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';
export const langs = Object.keys(languages) as Lang[];

/** Path prefix for a language: '' for the default, '/zh' etc. otherwise. */
export function prefix(lang: Lang): string {
  return lang === defaultLang ? '' : `/${lang}`;
}

/** Build a site path for a language, e.g. path('zh', '/projects/sstr/') → '/zh/projects/sstr/'. */
export function path(lang: Lang, p = '/'): string {
  return `${prefix(lang)}${p}`;
}

/** Strip any language prefix from a pathname. */
export function stripLang(pathname: string): string {
  for (const l of langs) {
    if (l === defaultLang) continue;
    if (pathname === `/${l}` || pathname.startsWith(`/${l}/`)) return pathname.slice(l.length + 1) || '/';
  }
  return pathname;
}

type Career = { date: string; head?: boolean; role: string; detail: string };

interface Strings {
  title: string;
  description: string;
  role: string[];
  intro: string;
  now: string;
  tip: [string, string];
  decision: string;
  openCaseStudy: string;
  career: Career[];
  certified: string;
}

export const ui: Record<Lang, Strings> = {
  en: {
    title: 'Yukai Wang',
    description: 'Yukai Wang is an AI software engineer in Vancouver who builds machine learning into products.',
    role: ['AI software engineer', 'ML builder', 'Vancouver'],
    intro:
      'I build machine learning into products people can use, evaluate and maintain. Currently architecting Snappio at Next World Ventures. Before that: MSc Bioinformatics at UBC, from breath signals to molecular structures.',
    now: 'Snappio @ Next World Ventures',
    tip: ['', ' to browse work'],
    decision: 'design decision:',
    openCaseStudy: '→ open case study',
    certified: 'AWS Certified Developer – Associate',
    career: [
      {
        date: '2024-11',
        head: true,
        role: 'AI Software Engineer · Next World Ventures',
        detail:
          'Architecture and development of Snappio: agent harness, automatic tracking, production on AWS with IaC. Part-time contract May – Oct 2024 building the LLM prototype.',
      },
      {
        date: '2022-09',
        role: 'Research Assistant · University of British Columbia',
        detail: "Built BreathXplorer, SSTR and HairDB; deployed and administered the lab's servers. Until Oct 2024.",
      },
      {
        date: '2021-02',
        role: 'Research Assistant · Sun Yat-sen Memorial Hospital',
        detail: 'ETL pipeline over 500+ GB of genomic data on HPC; GBDT model for variant pathogenicity. Until Dec 2021.',
      },
      {
        date: '2018-08',
        role: 'Education',
        detail:
          'MSc Bioinformatics, UBC (2022 – 2024) · BSc Biotechnology, minor in Mathematics, Sun Yat-sen University (2018 – 2022)',
      },
    ],
  },
  zh: {
    title: 'Yukai Wang',
    description: 'Yukai Wang，温哥华的 AI 软件工程师，专注于把机器学习做进产品。',
    role: ['AI 软件工程师', '机器学习开发者', '温哥华'],
    intro:
      '我把机器学习做进人们能真正使用、评估和维护的产品里。目前在 Next World Ventures 负责 Snappio 的架构。此前在 UBC 攻读生物信息学硕士，研究对象从呼气信号一直延伸到分子结构。',
    now: 'Next World Ventures · Snappio',
    tip: ['输入 ', ' 浏览作品'],
    decision: '设计决策：',
    openCaseStudy: '→ 查看项目详情',
    certified: 'AWS Certified Developer – Associate 认证',
    career: [
      {
        date: '2024-11',
        head: true,
        role: 'AI 软件工程师 · Next World Ventures',
        detail:
          '负责 Snappio 的架构与开发：智能体框架（agent harness）、自动追踪、基于 AWS 与 IaC 的生产部署。2024 年 5 月至 10 月以兼职合同开发了基于大语言模型的原型。',
      },
      {
        date: '2022-09',
        role: '研究助理 · 不列颠哥伦比亚大学（UBC）',
        detail: '开发了 BreathXplorer、SSTR 和 HairDB；部署并管理实验室服务器。至 2024 年 10 月。',
      },
      {
        date: '2021-02',
        role: '研究助理 · 中山大学孙逸仙纪念医院',
        detail: '在 HPC 环境中搭建处理 500 GB 以上基因组数据的 ETL 流水线；用 GBDT 模型预测基因变异的致病性。至 2021 年 12 月。',
      },
      {
        date: '2018-08',
        role: '教育背景',
        detail: '生物信息学硕士，UBC（2022 – 2024）· 生物技术学士，辅修数学，中山大学（2018 – 2022）',
      },
    ],
  },
  ja: {
    title: 'Yukai Wang',
    description: 'Yukai Wang — バンクーバーの AI ソフトウェアエンジニア。機械学習をプロダクトに組み込んでいます。',
    role: ['AI ソフトウェアエンジニア', 'ML ビルダー', 'バンクーバー'],
    intro:
      '使えて、評価できて、保守できるプロダクトに機械学習を組み込んでいます。現在は Next World Ventures で Snappio のアーキテクチャを担当。以前は UBC でバイオインフォマティクスの修士課程に在籍し、呼気シグナルから分子構造まで研究しました。',
    now: 'Next World Ventures · Snappio',
    tip: ['', ' で作品一覧へ'],
    decision: '設計判断：',
    openCaseStudy: '→ ケーススタディを見る',
    certified: 'AWS Certified Developer – Associate',
    career: [
      {
        date: '2024-11',
        head: true,
        role: 'AI ソフトウェアエンジニア · Next World Ventures',
        detail:
          'Snappio のアーキテクチャと開発：エージェントハーネス、自動トラッキング、AWS と IaC による本番運用。2024 年 5 月〜10 月はパートタイム契約で LLM プロトタイプを開発。',
      },
      {
        date: '2022-09',
        role: '研究助手 · ブリティッシュコロンビア大学（UBC）',
        detail: 'BreathXplorer、SSTR、HairDB を開発。研究室サーバーの構築と管理も担当。2024 年 10 月まで。',
      },
      {
        date: '2021-02',
        role: '研究助手 · 中山大学孫逸仙記念病院',
        detail: 'HPC 上で 500 GB 超のゲノムデータを処理する ETL パイプラインを構築。GBDT モデルで遺伝子変異の病原性を予測。2021 年 12 月まで。',
      },
      {
        date: '2018-08',
        role: '学歴',
        detail: 'バイオインフォマティクス修士、UBC（2022 – 2024）· バイオテクノロジー学士（数学副専攻）、中山大学（2018 – 2022）',
      },
    ],
  },
};
