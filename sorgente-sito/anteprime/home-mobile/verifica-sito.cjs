const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const origine = 'http://127.0.0.1:4328';
const html = fs.readFileSync(path.join(__dirname, 'home.html'), 'utf8');
const dati = JSON.parse(html.match(/<script type="application\/json" id="pagine">([\s\S]*?)<\/script>/)[1]);
const rotte = ['', ...Object.keys(dati)];
const fotoDir = path.join(__dirname, 'verifica-completa');
fs.mkdirSync(fotoDir, { recursive: true });
const url = rotta => origine + '/home.html' + (rotta ? '?pagina=' + encodeURIComponent(rotta) : '');

(async () => {
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  try {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
    const page = await context.newPage();
    const errori = [];
    page.on('pageerror', err => errori.push(err.message));
    page.on('requestfailed', req => errori.push(req.url() + ': ' + req.failure().errorText));
    const inventario = {};
    const misure = [];
    for (const rotta of rotte) {
      const res = await page.goto(url(rotta), { waitUntil: 'load' });
      assert.equal(res.status(), 200, rotta);
      await page.evaluate(() => document.fonts.ready);
      // Carica anche le foto fuori schermo prima del controllo e delle catture.
      await page.locator('img').evaluateAll(imgs => imgs.forEach(img => { img.loading = 'eager'; }));
      await page.waitForFunction(() => [...document.images].every(img => img.complete));
      assert.equal(await page.locator('main').count(), 1, 'main: ' + rotta);
      assert.equal(await page.locator('h1').count(), 1, 'h1: ' + rotta);
      assert.ok(await page.locator('meta[name="description"]').getAttribute('content'), 'descrizione: ' + rotta);
      assert.equal(await page.locator('meta[name="robots"]').getAttribute('content'), 'noindex,nofollow');
      inventario[rotta] = await page.evaluate(() => ({
        titolo: document.title,
        h1: document.querySelector('h1').textContent.trim(),
        ids: [...document.querySelectorAll('[id]')].map(el => el.id),
        links: [...document.querySelectorAll('a[href]')].map(el => el.getAttribute('href')),
        immagini: [...document.images].every(img => img.complete && img.naturalWidth > 0)
      }));
      assert.ok(inventario[rotta].immagini, 'immagini: ' + rotta);
      assert.equal(new Set(inventario[rotta].ids).size, inventario[rotta].ids.length, 'ID duplicati: ' + rotta);
      assert.ok(!/\bpensat[oaie]\b/i.test(await page.locator('main').innerText()), 'Linguaggio da rivedere: ' + rotta);
      for (const width of [320,390,768,1100,1440]) {
        await page.setViewportSize({ width, height: 900 });
        const misura = await page.evaluate(() => {
          const overflow = document.documentElement.scrollWidth > innerWidth + 1;
          const testoFuori = [...document.querySelectorAll('main h1,main h2,main h3,main p,main li')].filter(el => {
            const r = el.getBoundingClientRect();
            if (el.classList.contains('visually-hidden')) return false;
            return r.width && (r.left < -1 || r.right > innerWidth + 1 || el.scrollWidth > el.clientWidth + 2);
          }).map(el => ({ tag:el.tagName, text:el.textContent.trim().slice(0,90), width:el.clientWidth, scroll:el.scrollWidth }));
          const controlliFuori = [...document.querySelectorAll('.contact-chat,.contact-toggle,.scroll-top,.menu-button')].filter(el => {
            const r=el.getBoundingClientRect();
            return r.width && getComputedStyle(el).visibility !== 'hidden' && (r.left < 0 || r.right > innerWidth || r.bottom > innerHeight);
          }).map(el => el.className);
          return { overflow, testoFuori, controlliFuori };
        });
        misure.push({ rotta, width, ...misura });
        if (width === 390 || width === 1440) await page.screenshot({ path: path.join(fotoDir, (rotta.replaceAll('/','-') || 'home') + '-' + width + '.png'), fullPage: true });
      }
      console.log('Verificata:', rotta || 'home');
    }
    for (const [rotta, voce] of Object.entries(inventario)) {
      for (const href of voce.links) {
        if (/^(?:tel:|mailto:|https?:)/.test(href)) continue;
        const link = new URL(href, url(rotta));
        const destinazione = link.searchParams.get('pagina') || '';
        assert.ok(inventario[destinazione], `Destinazione assente: ${rotta} -> ${href}`);
        if (link.hash) assert.ok(inventario[destinazione].ids.includes(decodeURIComponent(link.hash.slice(1))), `Ancora assente: ${rotta} -> ${href}`);
      }
    }
    const fuori = misure.filter(m => m.overflow || m.testoFuori.length || m.controlliFuori.length);
    fs.writeFileSync(path.join(fotoDir, 'rapporto.json'), JSON.stringify({ pagine:rotte.length, inventario, misure, errori }, null, 2));
    assert.deepEqual(fuori, [], 'Elementi fuori pagina');
    assert.deepEqual(errori, [], 'Errori nel browser');

    // Menu con destinazioni, contatti apribili e ritorno in alto senza sovrapposizioni.
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(url(''));
    for (const scheda of await page.locator('.percorso-card:not(.percorso-assistenza), .impianti-indice a').all()) {
      assert.equal(await scheda.locator('svg').count(), 1, 'Schema del servizio');
      assert.equal(await scheda.locator('img').count(), 0, 'Fotografia in una scheda servizio');
    }
    await page.locator('.menu-button').click();
    assert.equal(await page.locator('.nav-services-entry > a').innerText(), 'Servizi');
    await page.locator('.nav-services summary').click();
    assert.equal(await page.locator('.nav-services').getAttribute('open'), '');
    assert.equal(await page.locator('.nav-service-groups').getByRole('link', { name:'Montacarichi', exact:true }).count(), 1);
    await page.screenshot({ path: path.join(fotoDir, 'menu-mobile.png') });
    await page.locator('.nav-service-children').getByRole('link',{name:'Ascensori interni',exact:true}).click();
    await page.waitForURL('**#ascensori-interni');
    assert.equal(await page.locator('#ascensori-interni').count(), 1);
    await page.goto(url(''));
    await page.locator('.menu-button').click();
    await page.locator('.nav-services-entry > a').click();
    await page.waitForURL('**pagina=servizi');
    assert.equal(await page.locator('.servizi-illustrati').count(), 1);
    await page.goto(url('contatti') + '&servizio=guasti-riparazioni');
    assert.equal(await page.locator('main a[href^="mailto:"]').count(), 1);
    assert.equal(await page.locator('.selected-service').innerText(), 'Guasti e riparazioni ascensori');
    assert.match(await page.locator('.contact-email').getAttribute('href'), /subject=Informazioni/);
    await page.evaluate(() => window.scrollTo(0, 1200));
    await page.locator('.scroll-top').waitFor({ state:'visible' });
    const sovrapposti = await page.evaluate(() => {
      const a=document.querySelector('.scroll-top').getBoundingClientRect(), b=document.querySelector('.contact-floating').getBoundingClientRect();
      return a.left<b.right && a.right>b.left && a.top<b.bottom && a.bottom>b.top;
    });
    assert.equal(sovrapposti, false);
    await page.locator('.contact-toggle').click();
    assert.equal(await page.locator('.contact-panel').isVisible(), true);
    assert.deepEqual(await page.locator('.contact-panel a').evaluateAll(links => links.map(link => link.getAttribute('href'))), ['tel:+390817588070','tel:+393389017297']);
    assert.equal(await page.locator('.contact-chat').getAttribute('href'), 'https://wa.me/393389017297');
    await page.screenshot({ path:path.join(fotoDir,'contatti-aperti.png') });
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('.contact-panel').isVisible(), false);
    await page.locator('.scroll-top').click();
    assert.equal(await page.evaluate(() => scrollY), 0);

    for (const rotta of ['lavori', 'lavori/ascensore-esterno-in-facciata']) {
      await page.goto(url(rotta));
      for (const gruppo of await page.locator('[data-gruppo-foto]').all()) {
        const pulsanti = gruppo.locator('.lavoro-apri-foto');
        const numero = await pulsanti.count();
        await pulsanti.first().click();
        assert.equal(await page.locator('dialog[open] .lavoro-visore-nav').isVisible(), numero > 1);
        for (let i = 0; i < numero; i++) {
          const attesa = await pulsanti.nth(i).locator('img').getAttribute('alt');
          assert.equal(await page.locator('dialog[open] img').getAttribute('alt'), attesa);
          if (numero > 1) await page.keyboard.press('ArrowRight');
        }
        await page.keyboard.press('Escape');
      }
    }
    await page.goto(url(''));
    await page.locator('[data-go="2"]').click();
    await page.waitForFunction(() => document.querySelector('.lift-cabin-display').textContent === '02');
    assert.equal(await page.locator('.lift-pause').textContent(), 'Avvia');
    await page.setViewportSize({ width:1440,height:900 });
    await page.goto(url(''));
    await page.locator('.nav-services summary').click();
    await page.screenshot({ path:path.join(fotoDir,'menu-desktop.png') });
    await page.getByRole('link',{name:'Montacarichi',exact:true}).first().click();
    await page.waitForURL('**pagina=servizi%2Fmontacarichi');
    assert.match(await page.locator('h1').innerText(), /Montacarichi/i);

    await page.goto(origine + '/?vista=ammodernamento');
    const frame = page.frameLocator('iframe');
    await frame.locator('.pagina-rinnovo').waitFor();
    await page.getByRole('button',{name:'Computer',exact:true}).click();
    assert.equal(await page.locator('body').getAttribute('data-mode'), 'desktop');
    await frame.locator('.footer-links').getByRole('link',{name:'Guide',exact:true}).click();
    await frame.locator('.ge-index-page').waitFor();
    assert.match(await page.locator('.full-preview').getAttribute('href'), /pagina=guide/);
    await page.getByRole('button',{name:'Cellulare',exact:true}).click();
    assert.equal(await frame.locator('.ge-index-page').count(),1);
    await page.screenshot({path:path.join(fotoDir,'anteprima-completa.png')});
    console.log(`PASS: ${rotte.length} pagine, ${misure.length} viste, link e ancore, menu, contatti, animazione, selezione cellulare/computer.`);
  } finally { await browser.close(); }
})().catch(err => { console.error(err); process.exitCode = 1; });
