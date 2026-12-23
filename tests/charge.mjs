// Charge worker.js pour les tests : partie serveur (module) et partie page (fonctions du navigateur)
import fs from 'node:fs';import vm from 'node:vm';
export const source=fs.readFileSync(new URL('../worker.js',import.meta.url),'utf8');
export async function serveur(){
  const f=new URL('./.serveur.tmp.mjs',import.meta.url);
  fs.writeFileSync(f,source+'\nexport{HTML,SW,rd,findTrips,voyCheck,cleanVoy,voyNext,paris,pushSend,cleanSub,clean};\n');
  try{return await import(f.href)}finally{fs.unlinkSync(f)}
}
// exécute le script de la page avec un faux navigateur minimal
export function page(html,noms){
  const js=html.slice(html.lastIndexOf('<script>')+8,html.lastIndexOf('</script>'));
  const bidon=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k==='then'?undefined:k==='length'?0:k===Symbol.iterator?function*(){}:bidon,set:()=>true,apply:()=>bidon,construct:()=>bidon});
  const mem=new Map(),ls={getItem:k=>mem.has(k)?mem.get(k):null,setItem:(k,v)=>mem.set(k,String(v)),removeItem:k=>mem.delete(k)};
  const ctx=vm.createContext({console,Date,Math,JSON,localStorage:ls,document:bidon,window:bidon,navigator:{},location:{hash:''},history:bidon,L:bidon,Notification:bidon,speechSynthesis:bidon,pdfjsLib:bidon,Tesseract:bidon,fetch:async()=>{throw new Error('fetch')},setTimeout:()=>0,setInterval:()=>0,clearTimeout(){},clearInterval(){},atob,btoa,Uint8Array,URL,File:globalThis.File});
  vm.runInContext(js+'\n;globalThis.__t={'+noms.join(',')+'}',ctx);return ctx.__t;
}
