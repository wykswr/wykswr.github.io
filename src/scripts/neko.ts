import type { LiveStrings } from '../i18n/live';

type Mood = 'hum' | 'look' | 'happy' | 'huh' | 'sleep';

/** Neko watches the pointer, hums when it is still, naps when nothing happens and likes being petted. */
export function mountNeko(t: LiveStrings, still: boolean) {
  const all = [...document.querySelectorAll<HTMLElement>('[data-neko]')];
  const bubbles = document.querySelectorAll<HTMLElement>('[data-neko-says]');
  let mood: Mood = 'hum';
  let held = 0;
  let quiet: number | undefined;
  let nap: number | undefined;
  let pets = 0;

  const show = (m: Mood, says = '') => {
    mood = m;
    for (const n of all) n.dataset.mood = m;
    for (const b of bubbles) b.textContent = says;
  };
  const rest = () => {
    clearTimeout(quiet);
    clearTimeout(nap);
    quiet = window.setTimeout(() => performance.now() > held && show('hum'), 3500);
    if (!still) nap = window.setTimeout(() => show('sleep', 'z z z'), 40000);
  };
  const react = (m: Mood, says: string, ms = 2200) => {
    held = performance.now() + ms;
    show(m, says);
    rest();
    setTimeout(() => performance.now() >= held && show('look'), ms);
  };
  const pet = () => {
    react('happy', t.neko[pets++ % t.neko.length]);
    if (still) return;
    for (const n of all) {
      for (let i = 0; i < 4; i++) {
        const heart = document.createElement('i');
        heart.textContent = '♥';
        heart.className = 'heart';
        heart.style.left = `${15 + i * 20}%`;
        heart.style.animationDelay = `${i * 90}ms`;
        heart.addEventListener('animationend', () => heart.remove());
        n.append(heart);
      }
    }
  };

  for (const n of all) n.addEventListener('click', pet);
  document.addEventListener(
    'pointermove',
    (e) => {
      if (mood === 'sleep' || mood === 'hum') show('look');
      rest();
      if (still) return;
      for (const n of all) {
        const b = n.getBoundingClientRect();
        const dx = e.clientX - (b.left + b.width / 2);
        const dy = e.clientY - (b.top + b.height / 2);
        n.style.setProperty('--gx', String(Math.abs(dx) < b.width * 0.4 ? 0 : Math.sign(dx)));
        n.style.setProperty('--gy', String(Math.abs(dy) < b.height * 0.5 ? 0 : Math.sign(dy)));
      }
    },
    { passive: true },
  );
  document.addEventListener('keydown', rest);
  show('hum');
  rest();

  // The small Neko joins the prompt once the big one has scrolled away.
  const big = document.querySelector('[data-neko="big"]');
  const dock = document.querySelector<HTMLElement>('[data-dock]');
  if (dock) {
    if (big) new IntersectionObserver(([e]) => dock.classList.toggle('with-neko', !e.isIntersecting)).observe(big);
    else dock.classList.add('with-neko');
  }

  return { pet, huh: () => react('huh', t.nekoHuh), cheer: (says = '♪') => react('happy', says) };
}
