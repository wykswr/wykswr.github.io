import { mountNeko } from './neko';
import { mountScenes } from './scenes';
import { mountTerminal, type SiteData } from './terminal';

const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;

/** Type each section's command as it scrolls into view, then print its output. */
function mountReveal() {
  if (!root.classList.contains('intro')) return;
  // Tells the failsafe in <head> that this script is running.
  root.dataset.live = '';
  const io = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      io.unobserve(target);
      const outs = target.matches('[data-out]') ? [target] : target.querySelectorAll('[data-out]');
      const done = () => outs.forEach((o) => o.classList.add('shown'));
      const cmd = target.querySelector<HTMLElement>('[data-type]');
      if (!cmd) {
        done();
        continue;
      }
      const text = cmd.textContent!;
      let n = 0;
      cmd.setAttribute('aria-label', text);
      cmd.textContent = '';
      cmd.classList.add('typing');
      const step = () => {
        cmd.textContent = text.slice(0, ++n);
        if (n < text.length) return void setTimeout(step, 22);
        cmd.classList.remove('typing');
        done();
      };
      step();
    }
  });
  document.querySelectorAll('[data-reveal]').forEach((n) => io.observe(n));
}

function mountClock() {
  const clock = document.querySelector<HTMLElement>('[data-clock]');
  if (!clock) return;
  const f = new Intl.DateTimeFormat('en-GB', { timeZone: 'America/Vancouver', timeStyle: 'medium' });
  const tick = () => (clock.textContent = f.format(new Date()));
  tick();
  const id = setInterval(() => (clock.isConnected ? tick() : clearInterval(id)), 1000);
}

const source = document.getElementById('site-data');
mountReveal();
mountScenes(still);
mountClock();
if (source) {
  const data: SiteData = JSON.parse(source.textContent!);
  mountTerminal(data, mountNeko(data.t, still), still);
}
