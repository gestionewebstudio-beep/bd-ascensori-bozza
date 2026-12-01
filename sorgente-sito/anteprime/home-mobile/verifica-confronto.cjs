const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
(async () => {
  const browser = await chromium.launch({ channel:'msedge', headless:true });
  try {
    const page = await browser.newPage({ viewport:{width:1440,height:1000} });
    const errori=[];
    page.on('pageerror',error=>errori.push(error.message));
    await page.goto('http://127.0.0.1:4328/home.html?pagina=servizi%2Finstallazione-ascensori');
    await page.evaluate(()=>document.fonts.ready);
    assert.equal(await page.locator('.profilo-animato').count(),2);
    assert.equal(await page.locator('.vano-local-controls:visible').count(),2);
    await page.locator('[data-vano-floor="2"]').first().click();
    await page.waitForFunction(()=>document.querySelector('[data-dimostrazione-vano]').dataset.floor==='2');
    assert.equal(await page.locator('.accesso-piano.is-current[data-piano="2"]').count(),2);
    assert.equal(await page.locator('[data-vano-floor="2"][aria-pressed="true"]').count(),2);
    const cabine = await page.locator('.cabina-mobile').evaluateAll(nodes=>nodes.map(node=>getComputedStyle(node).transform));
    assert.ok(cabine.every(matrix=>matrix.includes('-40')),JSON.stringify(cabine));
    await page.locator('.vano-demo-play').first().click();
    await page.waitForFunction(()=>document.querySelector('[data-dimostrazione-vano]').dataset.floor==='1');
    await page.locator('.vano-demo-play').first().click();
    assert.equal(await page.locator('.vano-demo-play[aria-pressed="false"]').count(),2);
    await page.waitForTimeout(2200);
    assert.equal(await page.locator('[data-dimostrazione-vano]').getAttribute('data-floor'),'1');
    // Cambio di destinazione prima dell'arrivo: non deve prevalere il vecchio timer.
    await page.locator('[data-vano-floor="0"]').first().click();
    await page.waitForTimeout(650);
    await page.locator('[data-vano-floor="2"]').first().click();
    await page.waitForFunction(()=>document.querySelector('[data-dimostrazione-vano]').dataset.floor==='2');
    await page.waitForTimeout(400);
    assert.equal(await page.locator('.accesso-piano.is-current[data-piano="2"]').count(),2);
    for (const width of [320,390,768,1440]) {
      await page.setViewportSize({width,height:1000});
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Overflow '+width);
      const clipped=await page.locator('.confronto-vano :is(h2,h3,p,dd,button)').evaluateAll(nodes=>nodes.filter(node=>node.scrollWidth>node.clientWidth+1).map(node=>node.textContent));
      assert.deepEqual(clipped,[],'Testi tagliati '+width);
      if(width===390||width===1440){
        await page.locator('.confronto-vano').screenshot({path:path.join(__dirname,'verifica-completa','confronto-animato-'+width+'.png')});
        await page.screenshot({path:path.join(__dirname,'verifica-completa','installazione-rivista-'+width+'.png'),fullPage:true});
      }
    }
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.locator('[data-vano-floor="0"]').last().click();
    await page.waitForFunction(()=>document.querySelector('[data-dimostrazione-vano]').dataset.floor==='0');
    assert.equal(await page.locator('.cabina-mobile').first().evaluate(el=>getComputedStyle(el).transitionDuration),'0s');
    assert.deepEqual(errori,[]);
    console.log('PASS: 2 SVG, 4 larghezze, movimento e porte, fermate, pausa, cambio destinazione e movimento ridotto.');
  } finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exitCode=1;});
