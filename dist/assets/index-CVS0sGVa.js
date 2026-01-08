(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const c of r.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&s(c)}).observe(document,{childList:!0,subtree:!0});function i(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(n){if(n.ep)return;n.ep=!0;const r=i(n);fetch(n.href,r)}})();const l=window.location.hostname,o=[{id:1,name:"License Manager",description:"Piattaforma per gestire le licenze dei software SkillPower e monitorarne lo stato.",port:3001,status:"checking",previewImage:"./LicenseManager.png"},{id:2,name:"Task Manager",description:"Strumento per tracciare bug, miglioramenti e attività dei progetti SkillPower.",port:3002,status:"checking",previewImage:"./TaskManager.png"},{id:2,name:"Icon Manager",description:"Strumento per tracciare le icone dei progetti SkillPower.",port:3002,status:"checking",previewImage:"./IconManager.png"}];async function f(e){try{const t=new AbortController,i=setTimeout(()=>t.abort(),3e3),s=await fetch(`http://${l}:${e}`,{method:"HEAD",mode:"no-cors",signal:t.signal});return clearTimeout(i),"online"}catch{return"offline"}}async function a(){const e=o.map(async t=>{const i=await f(t.port);return t.status=i,t});await Promise.all(e),d(),u()}function p(e){const t=document.createElement("div");t.className="site-card";let i="status-offline",s=e.status;return e.status==="online"?i="status-online":e.status==="checking"&&(i="status-checking",s="Verifica in corso..."),t.innerHTML=`
    <div class="card-header">
      <div class="site-info">
        <h3 class="site-name">${e.name}</h3>
      </div>
      <div class="site-status ${i}">
        <div class="status-dot"></div>
        <span>${s}</span>
      </div>
    </div>

    <p class="site-description">${e.description}</p>

    <!-- Preview image sotto la descrizione -->
    <img src="./${e.previewImage}" alt="${e.name} Preview" class="site-preview" />

    <div class="card-footer">
      <span class="port-info">${l}:${e.port}</span>
      <button class="visit-btn" ${e.status==="offline"?"disabled":""}>
        ${e.status==="online"?"Visita Sito":e.status==="checking"?"Verifica...":"Offline"}
      </button>
    </div>
  `,e.status==="online"&&t.querySelector(".visit-btn").addEventListener("click",()=>{window.open(`http://${l}:${e.port}`,"_blank")}),t}function d(){const e=document.querySelector("#sites-container");e.innerHTML="",o.forEach(t=>{const i=p(t);e.appendChild(i)})}function u(){const e=o.filter(i=>i.status==="online").length,t=o.length;document.querySelector("#online-count").textContent=e,document.querySelector("#total-count").textContent=t}document.querySelector("#app").innerHTML=`
  <div class="container">
    <header class="header">
      <div class="header-content" align="center">
        <div class="logo">
          <img src="./SkillPower.svg" alt="SkillPower Logo" class="logo-img" />
          <h1>Skillpower Web Hub</h1>
        </div>
      </div>
    </header>
    
    <main class="main">      
      <div id="sites-container" class="sites-grid">
        <!-- Sites will be rendered here -->
      </div>
    </main>
  </div>
`;a();document.querySelector("#refresh-btn").addEventListener("click",async()=>{const e=document.querySelector("#refresh-btn"),t=document.querySelector(".refresh-icon");e.disabled=!0,t.style.animation="spin 1s linear infinite",o.forEach(i=>i.status="checking"),d(),u(),await a(),e.disabled=!1,t.style.animation=""});setInterval(a,3e4);document.addEventListener("keydown",e=>{(e.key==="F5"||e.ctrlKey&&e.key==="r")&&(e.preventDefault(),a())});
