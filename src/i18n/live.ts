import type { Lang } from './ui';

/** Strings for the interactive parts: the prompt, Neko and the status bar. Sent to the browser. */
export interface LiveStrings {
  inputLabel: string;
  hint: string;
  close: string;
  petNeko: string;
  city: string;
  next: string;
  open: string;
  notFound: string;
  noProject: string;
  sudo: string;
  hello: string;
  help: [string, string][];
  neko: string[];
  nekoHuh: string;
}

export const live: Record<Lang, LiveStrings> = {
  en: {
    inputLabel: 'Type a command to explore the site',
    hint: 'type, or tap one:',
    close: 'close output',
    petNeko: 'Pet Neko',
    city: 'Vancouver',
    next: 'next:',
    open: '→ open case study',
    notFound: 'command not found. Try "help".',
    noProject: 'no such project. Try "ls".',
    sudo: 'nice try. Neko has the root password.',
    hello: 'hi! nice to meet you.',
    help: [
      ['ls', 'list projects'],
      ['cat <project>', 'a quick summary'],
      ['open <project>', 'read the full story'],
      ['next', 'jump to the next project'],
      ['whoami', 'about Yukai'],
      ['log', 'career so far'],
      ['stack', 'tools I use'],
      ['open github', 'also: linkedin, kaggle'],
      ['lang zh', 'switch language: en, zh, ja'],
      ['neko', 'pet Neko'],
      ['replay', 'play the intro again'],
      ['clear', 'tidy up'],
    ],
    neko: ['♪ nya!', '♥ purr…', 'that tickles', 'type "ls"!'],
    nekoHuh: '…huh?',
  },
  zh: {
    inputLabel: '输入命令浏览网站',
    hint: '输入命令，或点选：',
    close: '关闭输出',
    petNeko: '摸摸 Neko',
    city: '温哥华',
    next: '下一个：',
    open: '→ 查看项目详情',
    notFound: '没有这个命令，试试 “help”。',
    noProject: '没有这个项目，试试 “ls”。',
    sudo: '想得美，root 密码在 Neko 手里。',
    hello: '你好！很高兴认识你。',
    help: [
      ['ls', '列出项目'],
      ['cat <项目>', '看项目简介'],
      ['open <项目>', '看完整介绍'],
      ['next', '跳到下一个项目'],
      ['whoami', '关于 Yukai'],
      ['log', '工作与学习经历'],
      ['stack', '常用工具'],
      ['open github', '也可以打开 linkedin、kaggle'],
      ['lang en', '切换语言：en、zh、ja'],
      ['neko', '摸摸 Neko'],
      ['replay', '重播开场动画'],
      ['clear', '清空'],
    ],
    neko: ['♪ 喵！', '♥ 呼噜噜…', '好痒呀', '输入 “ls” 试试'],
    nekoHuh: '…嗯？',
  },
  ja: {
    inputLabel: 'コマンドを入力してサイトを見る',
    hint: '入力するか、選んでください：',
    close: '出力を閉じる',
    petNeko: 'Neko をなでる',
    city: 'バンクーバー',
    next: '次のプロジェクト：',
    open: '→ ケーススタディを見る',
    notFound: 'そのコマンドはありません。「help」を試してみてください。',
    noProject: 'そのプロジェクトはありません。「ls」を試してみてください。',
    sudo: '残念。root のパスワードは Neko が握っています。',
    hello: 'こんにちは！はじめまして。',
    help: [
      ['ls', 'プロジェクト一覧'],
      ['cat <名前>', '概要を見る'],
      ['open <名前>', '詳しく読む'],
      ['next', '次のプロジェクトへ'],
      ['whoami', 'Yukai について'],
      ['log', '経歴'],
      ['stack', '使っているツール'],
      ['open github', 'linkedin、kaggle も開けます'],
      ['lang en', '言語切り替え：en、zh、ja'],
      ['neko', 'Neko をなでる'],
      ['replay', 'オープニングをもう一度'],
      ['clear', '表示を消す'],
    ],
    neko: ['♪ にゃ！', '♥ ゴロゴロ…', 'くすぐったい', '「ls」と打ってみて'],
    nekoHuh: '…ん？',
  },
};
