(() => {
  const section = document.querySelector('[data-dimostrazione-vano]');
  if (!section) return;
  const controls = [...section.querySelectorAll('.vano-local-controls')];
  const buttons = [...section.querySelectorAll('[data-vano-floor]')];
  const play = [...section.querySelectorAll('.vano-demo-play')];
  const cabins = [...section.querySelectorAll('.cabina-mobile')];
  const status = section.querySelector('[data-vano-status]');
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const positions = [62, 0, -40];
  let floor = 0, direction = 1, running = false, visible = false;
  let departure, arrival, next;
  function clearTimers() { clearTimeout(departure); clearTimeout(arrival); clearTimeout(next); }
  function sync() { play.forEach(button => { button.textContent = running ? 'Pausa' : 'Avvia'; button.setAttribute('aria-pressed', String(running)); button.setAttribute('aria-label', running ? 'Metti in pausa il percorso' : 'Avvia il percorso della cabina'); }); }
  function schedule() {
    clearTimeout(next);
    if (!running || !visible || document.hidden) return;
    next = setTimeout(() => { if (floor === 2) direction = -1; if (floor === 0) direction = 1; go(floor + direction); }, 1700);
  }
  function finish(target, announce) {
    floor = target;
    section.classList.add('is-at-floor');
    section.dataset.floor = String(target);
    section.querySelectorAll('[data-piano]').forEach(el => el.classList.toggle('is-current', Number(el.dataset.piano) === target));
    if (announce) status.textContent = 'Cabine al piano ' + target + '. Accessi al piano evidenziati.';
    schedule();
  }
  function go(target, announce = false) {
    clearTimers();
    section.classList.remove('is-at-floor');
    section.querySelectorAll('[data-piano]').forEach(el => el.classList.remove('is-current'));
    buttons.forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.vanoFloor) === target)));
    const move = () => {
      cabins.forEach(cabin => { cabin.style.transform = 'translateY(' + positions[target] + 'px)'; });
      arrival = setTimeout(() => finish(target, announce), reduced.matches ? 0 : 1550);
    };
    departure = setTimeout(move, reduced.matches ? 0 : 420);
  }
  buttons.forEach(button => button.addEventListener('click', () => { running = false; sync(); go(Number(button.dataset.vanoFloor), true); }));
  play.forEach(button => button.addEventListener('click', () => { running = !running; sync(); if (running) schedule(); else clearTimeout(next); }));
  reduced.addEventListener('change', () => { clearTimers(); running = false; sync(); cabins.forEach(cabin => { cabin.style.transform = 'translateY(' + positions[floor] + 'px)'; }); finish(floor, false); });
  document.addEventListener('visibilitychange', () => { clearTimeout(next); if (!document.hidden) schedule(); });
  // L'animazione parte soltanto se il lettore la avvia; i pulsanti funzionano anche senza movimento.
  new IntersectionObserver(entries => { visible = entries[0].isIntersecting; if (!visible) clearTimeout(next); else schedule(); }, { threshold: .1 }).observe(section);
  controls.forEach(control => { control.hidden = false; });
  finish(0, false);
  sync();
})();
