'use strict';
const menuButton=document.querySelector('.menu-button');
const menu=document.querySelector('#menu');
const servicePicker=menu.querySelector('.nav-services');
function closeMenu(){
  servicePicker.open=false;
  menu.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded','false');
}
menuButton.addEventListener('click',()=>{
  if(menu.classList.contains('is-open')) return closeMenu();
  menu.classList.add('is-open');
  menuButton.setAttribute('aria-expanded','true');
});
menu.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{
  if(event.key!=='Escape') return;
  if(servicePicker.open){
    servicePicker.open=false;
    servicePicker.querySelector('summary').focus();
  }else if(menu.classList.contains('is-open')){
    closeMenu();
    menuButton.focus();
  }
});
document.addEventListener('pointerdown',event=>{
  if(!menu.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
  else if(!servicePicker.contains(event.target)) servicePicker.open=false;
});
servicePicker.addEventListener('focusout',event=>{
  if(event.relatedTarget && !servicePicker.contains(event.relatedTarget)) servicePicker.open=false;
});
window.matchMedia('(max-width:960px)').addEventListener('change',closeMenu);
const lift=document.querySelector('.lift-demo');
if(lift){
 const cabin=lift.querySelector('.lift-cabin');
 const positionCabin=next=>{const step=Number(getComputedStyle(cabin).getPropertyValue('--lift-step'));cabin.style.transform=`translateY(${step*(2-next)}px)`;};
 const display=lift.querySelector('.lift-display');
 const cabinDisplay=lift.querySelector('.lift-cabin-display');
 const floorButtons=[...lift.querySelectorAll('[data-go]')];
 const pauseButton=lift.querySelector('.lift-pause');
 const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
 let paused=preference.matches,visible=false,started=false,floor=0,destination=0,direction=1;
 let departureTimer,arrivalTimer,travelTimer;
 const syncPause=()=>{pauseButton.textContent=paused?'Avvia':'Pausa';pauseButton.setAttribute('aria-label',paused?'Avvia animazione ascensore':'Ferma animazione ascensore');pauseButton.setAttribute('aria-pressed',String(paused));};
 const cancelTimers=()=>{clearTimeout(departureTimer);clearTimeout(arrivalTimer);clearTimeout(travelTimer);};
 function schedule(){
  clearTimeout(travelTimer);
  if(paused||!visible||document.hidden)return;
  travelTimer=setTimeout(()=>{if(floor===2)direction=-1;if(floor===0)direction=1;goToFloor(floor+direction);},2600);
 }
 function arrive(next){
  floor=next;display.textContent=`0${floor} •`;cabinDisplay.textContent=`0${floor}`;
  lift.classList.remove('lift-moving');lift.classList.add('lift-arrived');
  lift.querySelectorAll('.lift-floor').forEach(light=>light.classList.toggle('is-current',Number(light.dataset.floor)===floor));
  schedule();
 }
 function goToFloor(next){
  cancelTimers();
  const previous=floor;
  const wasTravelling=destination!==floor;
  destination=next;
  const arrow=next>previous?'↑':next<previous?'↓':'•';
  floorButtons.forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.go)===next)));
  if(next===previous&&!wasTravelling){
   arrivalTimer=setTimeout(()=>arrive(next),preference.matches?0:700);
   return;
  }
  lift.classList.remove('lift-arrived');display.textContent=`0${next} ${arrow}`;
  lift.querySelectorAll('.lift-floor').forEach(light=>light.classList.remove('is-current'));
  departureTimer=setTimeout(()=>{
   lift.classList.add('lift-moving');
   positionCabin(next);
   arrivalTimer=setTimeout(()=>arrive(next),preference.matches?0:1650);
  },preference.matches?0:750);
 }
 floorButtons.forEach(button=>button.addEventListener('click',()=>{started=true;paused=true;syncPause();goToFloor(Number(button.dataset.go));}));
 pauseButton.addEventListener('click',()=>{paused=!paused;syncPause();clearTimeout(travelTimer);if(!paused)schedule();});
 preference.addEventListener('change',()=>{cancelTimers();paused=preference.matches;destination=floor;syncPause();positionCabin(floor);arrive(floor);});
 document.addEventListener('visibilitychange',()=>{clearTimeout(travelTimer);if(!document.hidden)schedule();});
 window.matchMedia('(max-width: 760px)').addEventListener('change',()=>{cancelTimers();destination=floor;positionCabin(floor);arrive(floor);});
 syncPause();
 if('IntersectionObserver' in window){
  new IntersectionObserver(entries=>{
   visible=entries[0].isIntersecting;clearTimeout(travelTimer);
   if(visible&&!started){started=true;goToFloor(0);}else if(visible)schedule();
  },{threshold:.15}).observe(lift);
 }else{visible=true;started=true;goToFloor(0);}
}


const serviceLabels={"guasti-riparazioni":"Guasti e riparazioni ascensori","manutenzione-assistenza":"Manutenzione e assistenza","installazione-ascensori":"Installazione ascensori","ammodernamento-ascensori":"Ammodernamento ascensori","piattaforme-elevatrici":"Piattaforme elevatrici e miniascensori","automatismi":"Automazione cancelli e accessi","citofoni-videocitofoni":"Citofoni e videocitofoni","ascensori-esterni":"Ascensori esterni","montacarichi":"Montacarichi"};
const context=document.querySelector('.contact-context');
if(context){
 const slug=new URLSearchParams(window.location.search).get('servizio');
 if(Object.prototype.hasOwnProperty.call(serviceLabels,slug)){
  const label=serviceLabels[slug];context.hidden=false;context.querySelector('.selected-service').textContent=label;
  document.querySelectorAll('.contact-email,.email-action').forEach(link=>{link.href='mailto:brasiellodomenico@gmail.com?subject='+encodeURIComponent('Informazioni: '+label)});
 }
}

const floatingContact=document.querySelector('.contact-floating');
const contactToggle=floatingContact.querySelector('.contact-toggle');
const contactPanel=floatingContact.querySelector('.contact-panel');
function closeContact(restoreFocus=false){
  contactPanel.hidden=true;
  contactToggle.setAttribute('aria-expanded','false');
  contactToggle.setAttribute('aria-label','Mostra i numeri di telefono');
  if(restoreFocus)contactToggle.focus();
}
contactToggle.addEventListener('click',()=>{
  const opened=contactToggle.getAttribute('aria-expanded')==='true';
  if(opened){closeContact(true);return;}
  contactPanel.hidden=false;
  contactToggle.setAttribute('aria-expanded','true');
  contactToggle.setAttribute('aria-label','Chiudi i numeri di telefono');
  contactPanel.querySelector('.contact-phone').focus({preventScroll:true});
});
floatingContact.querySelector('.contact-close').addEventListener('click',()=>closeContact(true));
document.addEventListener('pointerdown',event=>{
  if(!contactPanel.hidden&&!floatingContact.contains(event.target))closeContact();
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&!contactPanel.hidden){event.preventDefault();closeContact(true);}
});
const scrollTopButton=document.querySelector('.scroll-top');
let scrollFrame=false;
const updateScrollTop=()=>{scrollTopButton.hidden=window.scrollY<500;scrollFrame=false;};
window.addEventListener('scroll',()=>{
  if(!scrollFrame){scrollFrame=true;requestAnimationFrame(updateScrollTop);}
},{passive:true});
updateScrollTop();
scrollTopButton.addEventListener('click',()=>{
  closeContact();
  const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({top:0,behavior:reduceMotion?'auto':'smooth'});
  document.getElementById('contenuto').focus({preventScroll:true});
});

;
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

;
(() => {
  const dialog = document.querySelector('.lavoro-visore');
  if (!dialog) return;

  let pulsanti = [];
  const immagine = dialog.querySelector('.lavoro-visore-immagine');
  const titolo = dialog.querySelector('[data-foto-titolo]');
  let corrente = 0;

  function mostra(indice) {
    corrente = (indice + pulsanti.length) % pulsanti.length;
    const pulsante = pulsanti[corrente];
    const foto = pulsante.querySelector('img').cloneNode();
    foto.loading = 'eager';
    immagine.replaceChildren(foto);
    const nome = pulsante.dataset.fotoNome;
    titolo.textContent = pulsanti.length === 1 ? nome : (corrente + 1) + ' di ' + pulsanti.length + ' · ' + nome;
  }

  document.querySelectorAll('[data-gruppo-foto]').forEach(gruppo => {
    const fotoDelLavoro = Array.from(gruppo.querySelectorAll('.lavoro-apri-foto'));
    fotoDelLavoro.forEach((pulsante, indice) => {
      pulsante.addEventListener('click', () => {
        pulsanti = fotoDelLavoro;
        dialog.querySelector('.lavoro-visore-nav').hidden = pulsanti.length === 1;
        mostra(indice);
        dialog.showModal();
      });
    });
  });
  dialog.querySelector('[data-foto-indietro]').addEventListener('click', () => mostra(corrente - 1));
  dialog.querySelector('[data-foto-avanti]').addEventListener('click', () => mostra(corrente + 1));
  dialog.querySelector('[data-foto-chiudi]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', event => {
    if (pulsanti.length > 1 && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
      event.preventDefault();
      mostra(corrente + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
})();

;
// Livello "pro": piccoli comportamenti aggiuntivi.
// In assenza di JavaScript i collegamenti del footer restano visibili.
(() => {
  const telefono = matchMedia('(max-width: 720px)');
  document.querySelectorAll('.pro-footer-nav').forEach(nav => {
    const titolo = nav.querySelector('h2');
    const elenco = nav.querySelector('ul');
    const nome = titolo.textContent;
    const pulsante = document.createElement('button');
    pulsante.type = 'button';
    pulsante.textContent = nome;
    elenco.id = 'footer-' + nome.toLowerCase();
    pulsante.setAttribute('aria-controls', elenco.id);
    function mostra(aperto) {
      elenco.hidden = !aperto;
      pulsante.setAttribute('aria-expanded', String(aperto));
    }
    function adatta() {
      titolo.replaceChildren(telefono.matches ? pulsante : nome);
      mostra(!telefono.matches);
    }
    pulsante.addEventListener('click', () => mostra(elenco.hidden));
    telefono.addEventListener('change', adatta);
    adatta();
  });
})();
(() => {
  // Aprendo i file direttamente dal disco (file://) le cartelle non mostrano index.html:
  // completiamo i link solo in quel caso. Online i link restano puliti (/servizi/...).
  if (location.protocol === 'file:') {
    document.querySelectorAll('a[href]').forEach(a => {
      const href = a.getAttribute('href');
      if (/^(?:[a-z]+:|#)/i.test(href)) return;
      a.setAttribute('href', href.replace(/^([^?#]*\/)(?=[?#]|$)/, '$1index.html'));
    });
  }
})();
// Metodo: quando la sezione entra nello schermo i quattro pulsanti si accendono uno dopo l'altro.
(() => {
  const metodo = document.querySelector('.h-steps');
  if (!metodo || !('IntersectionObserver' in window)) return;
  const oss = new IntersectionObserver(voci => {
    if (voci.some(v => v.isIntersecting)) { metodo.classList.add('visto'); oss.disconnect(); }
  }, { threshold: .45 });
  oss.observe(metodo);
})();
