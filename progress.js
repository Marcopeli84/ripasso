/* Ripasso: spunta "fatto" e percentuale test. Dati salvati solo su questo dispositivo (localStorage). */
(function(){
var F=location.pathname.split("/").pop()||"index.html";
if(F==="index.html")return;
var K="ripasso:"+F;
function leggi(){try{return JSON.parse(localStorage.getItem(K)||"{}")}catch(e){return{}}}
function salva(s){try{localStorage.setItem(K,JSON.stringify(s))}catch(e){}}
var s=leggi(),bar,btn,info;
function disegna(){
 btn.textContent=(s.fatto?"✅ Ripasso fatto":"⬜ Segna come fatto");
 btn.style.background=s.fatto?"#e2f4e9":"#fff";
 info.textContent=s.ultimo==null?"":"Ultimo test "+s.ultimo+"% · migliore "+s.migliore+"%";
}
function punteggio(p){
 s=leggi();s.ultimo=p;s.migliore=Math.max(p,s.migliore||0);salva(s);disegna();
}
function esercizi(){
 var g={};document.querySelectorAll("input[type=radio]").forEach(function(r){g[r.name]=g[r.name]||[];g[r.name].push(r)});
 var n=Object.keys(g).filter(function(k){return g[k].some(function(r){return r.classList.contains("ok")})});
 if(!n.length)return;
 var ok=n.filter(function(k){return g[k].some(function(r){return r.checked&&r.classList.contains("ok")})}).length;
 punteggio(Math.round(ok/n.length*100));
}
function avvia(){
 bar=document.createElement("div");
 bar.style.cssText="position:fixed;left:0;right:0;bottom:0;z-index:9;display:flex;gap:12px;align-items:center;justify-content:center;flex-wrap:wrap;padding:8px 12px;background:rgba(246,248,251,.96);border-top:1px solid #cdd8e8;font:14px system-ui,sans-serif;color:#1d2a3d";
 btn=document.createElement("button");btn.type="button";
 btn.style.cssText="font:inherit;font-weight:600;border:2px solid #cdd8e8;border-radius:10px;padding:8px 14px;color:#1d2a3d;cursor:pointer";
 info=document.createElement("span");
 btn.onclick=function(){s=leggi();s.fatto=!s.fatto;s.data=new Date().toISOString().slice(0,10);salva(s);disegna()};
 bar.append(btn,info);document.body.append(bar);
 document.body.style.paddingBottom=(bar.offsetHeight+16)+"px";
 disegna();
 /* quiz: risultato finale "N/T" */
 new MutationObserver(function(){
  var e=document.querySelector(".score"),m=e&&/^(\d+)\/(\d+)$/.exec(e.textContent.trim());
  if(m&&+m[2]>0&&e.dataset.reg!==e.textContent){e.dataset.reg=e.textContent;punteggio(Math.round(m[1]/m[2]*100))}
 }).observe(document.body,{childList:true,subtree:true,characterData:true});
 /* esercizi a scelta con correzione al tocco */
 document.addEventListener("change",function(ev){if(ev.target.type==="radio")esercizi()});
}
if(document.body)avvia();else document.addEventListener("DOMContentLoaded",avvia);
})();
