const fs=require('node:fs');
const path=require('node:path');
const file=path.join(__dirname,'crea-pagine.cjs');
let source=fs.readFileSync(file,'utf8');
source=source.replace("+fs.readFileSync(path.join(__dirname,'contatto-rapido.css'),'utf8');","+fs.readFileSync(path.join(__dirname,'pagine-interne.css'),'utf8')+fs.readFileSync(path.join(__dirname,'contatto-rapido.css'),'utf8');");
const dataStart=source.indexOf("const company=section('azienda');");
const dataEnd=source.indexOf('const byLabel=');
if(dataStart<0||dataEnd<dataStart)throw Error('Sorgente dati non riconosciuta');
source=source.slice(0,dataStart)+"const {services,renderService,renderCompany,renderMethod,renderContacts,renderOverview}=require('./pagine-interne.cjs');\n"+source.slice(dataEnd);
const heroStart=source.indexOf(' const pageHero=');
const heroEnd=source.indexOf(' // I collegamenti fra sezioni');
if(heroStart<0||heroEnd<heroStart)throw Error('Apertura pagine non riconosciuta');
source=source.slice(0,heroStart)+' let content=makeContent({url,breadcrumb});\n'+source.slice(heroEnd);
source=source.replace('<body id="inizio" class="${route===', '<body id="inizio" class="${route?\'inner-page \':\'\'}${route.startsWith(\'servizi/\')&&route!==\'servizi/\'?\'service-detail-page \':\'\'}${route===');
const routesStart=source.indexOf("routes.push(page('servizi/'");
const routesEnd=source.indexOf('const originalScript=');
if(routesStart<0||routesEnd<routesStart)throw Error('Rotte non riconosciute');
source=source.slice(0,routesStart)+`routes.push(page('servizi/','Servizi per ascensori ed edifici a Napoli','Installazione, manutenzione e ammodernamento ascensori, piattaforme elevatrici, automatismi e citofonia a Casoria, Napoli e provincia.',ctx=>renderOverview(ctx,overview)));
routes.push(page('azienda/','B.D. Ascensori: azienda a Casoria','B.D. Ascensori S.r.l.: oltre trent’anni nel settore degli impianti elevatori. Installazione, manutenzione e ammodernamento a Casoria, Napoli e provincia.',renderCompany));
routes.push(page('come-lavoriamo/','Sopralluogo e interventi sugli impianti','Come richiedere assistenza o un sopralluogo a B.D. Ascensori: contatto iniziale, valutazione dell’edificio e definizione degli interventi.',renderMethod));
routes.push(page('contatti/','Contatti B.D. Ascensori a Casoria','Telefono, WhatsApp, email e sede di B.D. Ascensori: Via Giulio Pastore 17, Casoria. Assistenza, manutenzione e sopralluoghi a Napoli e provincia.',renderContacts));
for(const service of services){
 routes.push(page('servizi/'+service.slug+'/',service.title,service.intro,ctx=>renderService(service,ctx)));
}
`+source.slice(routesEnd);
source=source.replace("document.querySelector('.contact-copy a[href^=\"mailto:\"]').href='mailto:brasiellodomenico@gmail.com?subject='+encodeURIComponent('Informazioni: '+label);", "document.querySelectorAll('.contact-email,.email-action').forEach(link=>{link.href='mailto:brasiellodomenico@gmail.com?subject='+encodeURIComponent('Informazioni: '+label)});");
fs.writeFileSync(file,source);
console.log('Pagine interne collegate al generatore.');
