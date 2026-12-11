/* Ripasso: spunta "fatto" e percentuale test. Dati salvati solo su questo dispositivo (localStorage). */
(function(){
var F=location.pathname.split("/").pop()||"index.html";
if(F==="index.html")return;
var K="ripasso:"+F;
function leggi(){try{return JSON.parse(localStorage.getItem(K)||"{}")}catch(e){return{}}}
function salva(s){try{localStorage.setItem(K,JSON.stringify(s))}catch(e){}}
function sw(on,cb){var l=document.createElement("label");l.style.cssText="display:inline-flex;align-items:center;gap:8px;cursor:pointer;font-weight:600";var i=document.createElement("input");i.type="checkbox";i.checked=!!on;i.style.cssText="position:absolute;opacity:0;width:1px;height:1px";var t=document.createElement("span");var k=document.createElement("span");var x=document.createElement("span");
function d(){t.style.cssText="position:relative;width:46px;height:26px;border-radius:13px;flex:none;transition:background .2s;background:"+(i.checked?"#1f8a4c":"#9aa8bd");k.style.cssText="position:absolute;top:3px;left:"+(i.checked?"23px":"3px")+";width:20px;height:20px;border-radius:50%;background:#fff;transition:left .2s";x.textContent=i.checked?"Fatto":"Da fare"}
t.append(k);l.append(i,t,x);i.onchange=function(){d();cb(i.checked)};i.onfocus=function(){t.style.outline="3px solid #2f6fd6"};i.onblur=function(){t.style.outline=""};d();return l}
var s=leggi(),bar,btn,info;
function disegna(){
 var n=sw(s.fatto,function(v){s=leggi();s.fatto=v;s.data=new Date().toISOString().slice(0,10);salva(s)});
 btn.replaceChildren(n);
 info.textContent=s.ultimo==null?"":"★".repeat(s.migliore>=90?3:s.migliore>=60?2:1)+" Ultimo "+s.ultimo+"% · migliore "+s.migliore+"%";
}
function punteggio(p,fine){
 s=leggi();s.ultimo=p;s.migliore=Math.max(p,s.migliore||0);if(fine)s.fatto=true;salva(s);disegna();
}
function esercizi(){
 var g={};document.querySelectorAll("input[type=radio]").forEach(function(r){g[r.name]=g[r.name]||[];g[r.name].push(r)});
 var n=Object.keys(g).filter(function(k){return g[k].some(function(r){return r.classList.contains("ok")})});
 if(!n.length)return;
 var ok=n.filter(function(k){return g[k].some(function(r){return r.checked&&r.classList.contains("ok")})}).length;
 var ris=n.filter(function(k){return g[k].some(function(r){return r.checked})}).length;punteggio(Math.round(ok/n.length*100),ris===n.length);
}
function avvia(){
 var st=document.createElement("style");st.textContent=".card{border-radius:20px!important;border-bottom:5px solid #AFA9EC!important}h1{color:#26215C}@media(prefers-color-scheme:dark){h1{color:#CECBF6}}";document.head.append(st);
 bar=document.createElement("div");
 bar.style.cssText="position:fixed;left:0;right:0;bottom:0;z-index:9;display:flex;gap:12px;align-items:center;justify-content:center;flex-wrap:wrap;padding:8px 12px;background:rgba(245,244,255,.97);border-top:3px solid #AFA9EC;border-radius:18px 18px 0 0;font:14px system-ui,sans-serif;color:#1d2a3d";
 btn=document.createElement("div");
 info=document.createElement("span");
 bar.append(btn,info);document.body.append(bar);
 document.body.style.paddingBottom=(bar.offsetHeight+16)+"px";
 disegna();
 /* quiz: risultato finale "N/T" */
 new MutationObserver(function(){
  var e=document.querySelector(".score"),m=e&&/^(\d+)\/(\d+)$/.exec(e.textContent.trim());
  if(m&&+m[2]>0&&e.dataset.reg!==e.textContent){e.dataset.reg=e.textContent;punteggio(Math.round(m[1]/m[2]*100),true)}
 }).observe(document.body,{childList:true,subtree:true,characterData:true});
 /* esercizi a scelta con correzione al tocco */
 document.addEventListener("change",function(ev){if(ev.target.type==="radio")esercizi()});
}
if(document.body)avvia();else document.addEventListener("DOMContentLoaded",avvia);
})();
