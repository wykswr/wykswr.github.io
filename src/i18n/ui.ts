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
  ogLocale: string;
  notFound: string;
  notFoundHint: string;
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
    title: 'Yukai Wang · AI software engineer',
    description:
      'Yukai Wang is an AI software engineer in Vancouver who builds machine learning into products people can use. Projects include Snappio, a Kaggle silver medal and open-source research software.',
    ogLocale: 'en_US',
    notFound: 'Page not found.',
    notFoundHint: 'go back home',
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
          'Design and development of Snappio, from the AI that follows stories to running it on AWS. Before joining full-time, built the first AI prototype on a part-time contract (May – Oct 2024).',
      },
      {
        date: '2022-09',
        role: 'Research Assistant · University of British Columbia',
        detail: "Built BreathXplorer, SSTR and HairDB; deployed and administered the lab's servers. Until Oct 2024.",
      },
      {
        date: '2021-02',
        role: 'Research Assistant · Sun Yat-sen Memorial Hospital',
        detail: 'Built a pipeline that processed 500+ GB of genetic data, and a machine learning model that predicts which genetic changes are likely to cause disease. Until Dec 2021.',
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
    title: 'Yukai Wang · AI 软件工程师',
    description:
      'Yukai Wang，温哥华的 AI 软件工程师，把机器学习做进人们真正会用的产品。项目包括 Snappio、Kaggle 银牌和开源科研软件。',
    ogLocale: 'zh_CN',
    notFound: '页面不存在。',
    notFoundHint: '返回首页',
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
          '负责 Snappio 的设计与开发，从追踪故事的 AI 到在 AWS 上的运行。转为全职前，以兼职合同开发了第一个 AI 原型（2024 年 5 月至 10 月）。',
      },
      {
        date: '2022-09',
        role: '研究助理 · 不列颠哥伦比亚大学（UBC）',
        detail: '开发了 BreathXplorer、SSTR 和 HairDB；部署并管理实验室服务器。至 2024 年 10 月。',
      },
      {
        date: '2021-02',
        role: '研究助理 · 中山大学孙逸仙纪念医院',
        detail: '搭建了处理 500 GB 以上基因数据的流水线，并开发了预测哪些基因变化可能致病的机器学习模型。至 2021 年 12 月。',
      },
      {
        date: '2018-08',
        role: '教育背景',
        detail: '生物信息学硕士，UBC（2022 – 2024）· 生物技术学士，辅修数学，中山大学（2018 – 2022）',
      },
    ],
  },
  ja: {
    title: 'Yukai Wang · AI ソフトウェアエンジニア',
    description:
      'バンクーバーの AI ソフトウェアエンジニア、Yukai Wang のサイト。機械学習を実際に使われるプロダクトに組み込んでいます。Snappio、Kaggle 銀メダル、オープンソースの研究ソフトウェアなど。',
    ogLocale: 'ja_JP',
    notFound: 'ページが見つかりません。',
    notFoundHint: 'ホームに戻る',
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
          'Snappio の設計と開発を担当。ストーリーを追う AI から AWS での運用まで。正社員になる前は、パートタイム契約で最初の AI プロトタイプを開発（2024 年 5 月〜10 月）。',
      },
      {
        date: '2022-09',
        role: '研究助手 · ブリティッシュコロンビア大学（UBC）',
        detail: 'BreathXplorer、SSTR、HairDB を開発。研究室サーバーの構築と管理も担当。2024 年 10 月まで。',
      },
      {
        date: '2021-02',
        role: '研究助手 · 中山大学孫逸仙記念病院',
        detail: '500 GB を超える遺伝子データを処理するパイプラインと、どの遺伝子の変化が病気の原因になりそうかを予測する機械学習モデルを開発。2021 年 12 月まで。',
      },
      {
        date: '2018-08',
        role: '学歴',
        detail: 'バイオインフォマティクス修士、UBC（2022 – 2024）· バイオテクノロジー学士（数学副専攻）、中山大学（2018 – 2022）',
      },
    ],
  },
};
