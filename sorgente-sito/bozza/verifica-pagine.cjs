const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'../pubblicazione-github');
const routes=JSON.parse(fs.readFileSync(path.join(__dirname,'pagine.json'),'utf8'));
const base='/bd-ascensori-bozza/';
const titles=new Set();
const descriptions=new Set();
let checked=0;
for(const route of routes){
 const html=fs.readFileSync(path.join(root,route,'index.html'),'utf8');
 const title=html.match(/<title>(.*?)<\/title>/)[1];
 if(titles.has(title))throw Error('Titolo ripetuto: '+route);titles.add(title);
 const description=html.match(/name="description" content="([^"]+)"/)[1];
 if(descriptions.has(description))throw Error('Descrizione ripetuta: '+route);descriptions.add(description);
 if(/\bpensat[oaie]\b/i.test(html))throw Error('Termine vietato nei testi: '+route);
 if(route&&html.includes('class="page-hero"'))throw Error('Vecchia apertura ripetuta: '+route);
 if((html.match(/<h1\b/g)||[]).length!==1)throw Error('H1 non unico: '+route);
 if(!html.includes('name="robots" content="noindex, nofollow"'))throw Error('Noindex mancante: '+route);
 const menu=html.match(/<nav class="nav"[\s\S]*?<\/nav>/)[0];
 if(/href="#/.test(menu))throw Error('Menu ancora ad ancore: '+route);
 if((menu.match(/aria-current="page"/g)||[]).length!==1)throw Error('Pagina attiva non indicata: '+route);
 for(const [,raw] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
  if(/^(?:tel:|mailto:|https?:)/.test(raw))continue;
  const url=new URL(raw,'https://preview.invalid'+base+route);
  if(!url.pathname.startsWith(base))throw Error('Percorso fuori dal progetto: '+route+' -> '+raw);
  let relative=url.pathname.slice(base.length);
  if(relative.endsWith('/')||!relative)relative+='index.html';
  const target=path.join(root,relative);
  if(!fs.existsSync(target))throw Error('Collegamento mancante: '+route+' -> '+raw);
  if(url.hash){
   const targetHtml=fs.readFileSync(target,'utf8');
   if(!targetHtml.includes(`id="${url.hash.slice(1)}"`))throw Error('Ancora mancante: '+route+' -> '+raw);
  }
  checked++;
 }
}
new Function(fs.readFileSync(path.join(root,'assets/site.js'),'utf8'));
console.log(`${routes.length} pagine: titoli e descrizioni distinti, un H1, noindex, menu reale e pagina attiva. Linguaggio e nuove aperture verificati. ${checked} collegamenti/risorse validi.`);
async function checkHttp(){
 const results=await Promise.all([...routes.map(route=>({route:'/'+route,status:200})),{route:'/assets/site.css',status:200},{route:'/assets/site.js',status:200},{route:'/inesistente/',status:404},{route:'/modello-multipagina.html',status:404},{route:'/pagine.json',status:404}].map(async item=>{
  const response=await fetch('http://127.0.0.1:4327'+item.route);
  if(response.status!==item.status)throw Error(item.route+': HTTP '+response.status);
  return item;
 }));
 console.log(`HTTP: ${results.length} percorsi verificati; nessun file interno della bozza esposto.`);
}
checkHttp().catch(error=>{console.error(error);process.exitCode=1});
