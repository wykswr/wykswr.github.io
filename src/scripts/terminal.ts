import type { LiveStrings } from '../i18n/live';

export interface SiteData {
  t: LiveStrings;
  home: string;
  /** Slug of the project page being viewed, if any. */
  here: string | null;
  langs: Record<string, string>;
  links: Record<string, string>;
  about: string[];
  projects: { slug: string; title: string; meta: string; summary: string; url: string }[];
  career: { date: string; role: string; detail: string }[];
  stack: [string, string, string?][];
}
interface Neko {
  pet(): void;
  huh(): void;
  cheer(says?: string): void;
}

/** Follow a link the same way a click would, so the browser and page transitions behave normally. */
function go(href: string, newTab = false) {
  const a = document.createElement('a');
  a.href = href;
  if (newTab) {
    a.target = '_blank';
    a.rel = 'noopener';
  }
  document.body.append(a);
  a.click();
  a.remove();
}

const el = (tag: string, cls = '', ...kids: (string | Node)[]) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  n.append(...kids);
  return n;
};

export function mountTerminal(data: SiteData, neko: Neko, still: boolean) {
  const dock = document.querySelector<HTMLElement>('[data-dock]');
  if (!dock) return;
  const { t, projects } = data;
  const out = dock.querySelector<HTMLElement>('[data-out-log]')!;
  const lines = dock.querySelector<HTMLElement>('[data-lines]')!;
  const form = dock.querySelector('form')!;
  const input = dock.querySelector('input')!;
  const ghost = dock.querySelector<HTMLElement>('[data-ghost]')!;
  const history: string[] = [];
  let cursor = 0;

  const print = (...rows: Node[]) => {
    rows.forEach((r, i) => (r as HTMLElement).style?.setProperty('--i', String(Math.min(i, 14))));
    lines.append(...rows);
    out.hidden = false;
    // Start reading at the command that was just run, not at the end of a long answer.
    const echo = [...lines.querySelectorAll<HTMLElement>('.echo')].at(-1);
    out.scrollTop = echo ? echo.offsetTop - 12 : 0;
  };
  const result = (text: string) => el('div', 'result', el('span', '', text));
  const link = (href: string, text: string) => {
    const a = el('a', '', text) as HTMLAnchorElement;
    a.href = href;
    return a;
  };
  /** Text that runs a command when clicked. */
  const runnable = (cmd: string, label = cmd) => {
    const b = el('button', 'run', label) as HTMLButtonElement;
    b.type = 'button';
    b.dataset.cmd = cmd;
    return b;
  };
  const row = (left: Node, right: string) => el('div', 'pair', left, el('span', 'dim', right));
  const clear = () => {
    lines.replaceChildren();
    out.hidden = true;
  };

  const find = (q: string) => {
    q = q.replace(/^projects\//, '').replace(/\.md$/, '').replace(/\/$/, '');
    if (!q) return undefined;
    return (
      projects.find((p) => p.slug === q || p.title.toLowerCase() === q) ??
      projects.find((p) => p.slug.startsWith(q)) ??
      projects.find((p) => p.slug.includes(q) || p.title.toLowerCase().includes(q))
    );
  };
  const nextProject = () => projects[(projects.findIndex((p) => p.slug === data.here) + 1) % projects.length];
  const section = (id: string) => {
    const target = document.getElementById(id);
    if (target) target.scrollIntoView();
    else go(`${data.home}#${id}`);
  };
  const missing = (text: string) => {
    print(result(text));
    neko.huh();
  };

  const show = {
    help: () => print(...t.help.map(([c, d]) => row(c.includes('<') ? el('span', 'cmd', c) : runnable(c), d))),
    ls: () => print(...projects.map((p) => row(runnable(`cat ${p.slug}`, p.title), p.summary))),
    whoami: () => print(...data.about.map(result)),
    log: () =>
      print(...data.career.map((c) => el('div', '', el('span', 'amber', `* ${c.date} `), el('span', 'bright', c.role)))),
    stack: () =>
      print(
        ...data.stack.map(([k, v, href]) =>
          el('div', '', el('span', 'amber', k), el('span', 'faint', ' = '), href ? link(href, `${v} ↗`) : v),
        ),
      ),
    cat: (q: string) => {
      const p = find(q);
      if (/^(stack|stack\.toml)$/.test(q)) return show.stack();
      if (!p) return missing(t.noProject);
      print(
        el('div', 'bright', p.title),
        el('div', 'faint', p.meta),
        result(p.summary),
        el('div', '', link(p.url, t.open)),
      );
    },
    open: (q: string) => {
      if (data.links[q]) return go(data.links[q], true);
      const p = find(q);
      p ? go(p.url) : missing(t.noProject);
    },
  };

  const run = (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    history.push(text);
    cursor = history.length;
    lines.append(el('div', 'echo', el('span', 'amber', '> '), text));
    const [cmd, ...rest] = text.toLowerCase().split(/\s+/);
    const arg = rest.join(' ');
    switch (cmd) {
      case 'help': case '?': case 'man': return show.help();
      case 'ls': case 'projects': return show.ls();
      case 'cat': case 'less': case 'show': return arg ? show.cat(arg) : show.ls();
      case 'open': return arg ? show.open(arg) : show.ls();
      case 'next': return go(nextProject().url);
      case 'cd':
        if (!arg || /^(\.\.|~|\/)/.test(arg)) return go(data.home);
        return /^projects\/?$/.test(arg) ? section('projects') : show.open(arg);
      case 'home': return go(data.home);
      case 'whoami': case 'about': return show.whoami();
      case 'log': case 'git': case 'career': case 'experience': return show.log();
      case 'stack': case 'skills': return show.stack();
      case 'linkedin': case 'github': case 'kaggle': return go(data.links[cmd], true);
      case 'contact': return print(...Object.entries(data.links).map(([k, href]) => el('div', '', link(href, `${k} ↗`))));
      case 'lang': case '--lang': {
        const code = { 中文: 'zh', 日本語: 'ja', english: 'en' }[arg] ?? arg;
        if (data.langs[code]) return go(data.langs[code]);
        return print(el('div', 'langs', ...Object.keys(data.langs).map((l) => runnable(`lang ${l}`, l))));
      }
      case 'neko': case 'pet': case 'cat!':
        print(result(t.neko[0]));
        return neko.pet();
      case 'replay':
        try { sessionStorage.removeItem('seen'); } catch {}
        return go(data.home);
      case 'date': case 'time': return print(result(new Date().toLocaleString(document.documentElement.lang, { timeZone: 'America/Vancouver' })));
      case 'sudo': case 'rm':
        print(result(t.sudo));
        return neko.cheer('♪');
      case 'hi': case 'hello': case 'hey': case '你好': case 'こんにちは':
        print(result(t.hello));
        return neko.cheer('♥');
      case 'clear': case 'exit': return clear();
    }
    const p = find(text.toLowerCase());
    if (p && text.length > 2) return show.cat(p.slug);
    missing(t.notFound);
  };

  const words = [
    ...['help', 'ls', 'whoami', 'log', 'stack', 'next', 'neko', 'replay', 'clear', 'contact'],
    ...Object.keys(data.langs).map((l) => `lang ${l}`),
    ...projects.flatMap((p) => [`cat ${p.slug}`, `open ${p.slug}`]),
    ...Object.keys(data.links).map((l) => `open ${l}`),
  ];
  const complete = () => {
    const v = input.value.toLowerCase();
    return v ? (words.find((w) => w.startsWith(v) && w !== v) ?? '') : '';
  };
  const hint = () => (ghost.textContent = complete() ? input.value + complete().slice(input.value.length) : '');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    run(input.value);
    input.value = '';
    hint();
  });
  input.addEventListener('input', hint);
  input.addEventListener('keydown', (e) => {
    // Enter and arrows belong to the input method while composing Chinese or Japanese.
    if (e.isComposing) return;
    if (e.key === 'Tab' && !e.shiftKey && complete()) {
      e.preventDefault();
      input.value = complete();
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      cursor = Math.max(0, Math.min(history.length, cursor + (e.key === 'ArrowUp' ? -1 : 1)));
      input.value = history[cursor] ?? '';
    } else if (e.key === 'Escape') {
      clear();
      input.blur();
    }
    hint();
  });
  dock.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    const cmd = target.closest<HTMLElement>('[data-cmd]')?.dataset.cmd;
    if (cmd) run(cmd);
    if (target.closest('[data-close]')) clear();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey || !dock.isConnected) return;
    if ((e.target as HTMLElement).closest('input, textarea, [contenteditable]')) return;
    e.preventDefault();
    input.focus();
  });

  // The empty prompt types out example commands, as an invitation.
  const examples = ['help', 'cat ubc-ocean', 'whoami', 'open snappio', 'neko'];
  if (still) {
    input.placeholder = examples[0];
    return;
  }
  let i = 0;
  let n = 0;
  const type = () => {
    if (!dock.isConnected) return;
    const word = examples[i % examples.length];
    n++;
    input.placeholder = word.slice(0, n);
    if (n < word.length + 26) return void setTimeout(type, 75);
    n = 0;
    i++;
    input.placeholder = '';
    setTimeout(type, 400);
  };
  setTimeout(type, 1200);
}
