(function(){
const KEY="estudo8ano_geo_his_v2";
let S={done:{},ans:{},open:{},sim:{}};
try{const s=JSON.parse(localStorage.getItem(KEY));if(s)S=Object.assign(S,s);}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
const L="ABCD";
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const esc=t=>String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;");

/* ---------- render subjects ---------- */
function renderSubject(key){
  const D=SUBJ[key],el=document.getElementById(key);
  let h=`<div class="ph"><h2>${D.title}</h2><span>${D.sub}</span></div><nav class="stepper" id="st-${key}">`;
  D.topics.forEach((t,i)=>h+=`<a href="#${t.id}" data-step="${t.id}">${i+1}. ${t.title.split(":")[0]}</a>`);
  h+=`<a href="#${key}r" data-step="${key}r">★ Revisão final</a></nav>`;
  D.topics.forEach((t,i)=>{
    h+=`<article class="topic" id="${t.id}">
      <h3><span class="n">${i+1}</span>${t.title}</h3><p class="meta">${t.meta}</p>
      <div class="blk"><span class="lbl">1 · Entenda</span>${t.learn}</div>
      <div class="blk"><span class="lbl k2">2 · Grave</span>${t.keep}</div>
      <div class="blk"><span class="lbl">3 · Pratique</span><p style="margin:0 0 4px;color:var(--soft);font-size:14.5px">Questões da apostila. A correção aparece na hora.</p><div class="mc" data-set="${t.id}"></div></div>
      <div class="blk open" id="op-${t.id}"><span class="lbl k3">4 · Explique com suas palavras</span>
        <div class="prompt">✍️ ${t.open.q}</div>
        <textarea placeholder="Escreva aqui (ou no caderno) antes de ver a resposta modelo..."></textarea>
        <button class="btn main showm">Ver resposta modelo</button>
        <div class="model"><b>Resposta modelo:</b><p style="margin:4px 0 10px">${t.open.model}</p>
          <b>Confira se a sua resposta tem:</b><div class="keys">${t.open.keys.map((k,j)=>`<label><input type="checkbox" data-k="${j}"> ${k}</label>`).join("")}</div>
          <div class="rate" style="margin-top:6px"><b>Como foi?</b><br>
            <button class="btn" data-r="ok">😎 Acertei</button><button class="btn" data-r="mid">🤏 Quase</button><button class="btn" data-r="bad">🔁 Preciso revisar</button></div>
        </div></div>
      <div class="donebar"><button class="btn mark" data-done="${t.id}">Terminei este tópico</button><span style="color:var(--soft);font-size:14px">Marque só depois de fazer as quatro partes.</span></div>
    </article>`;
  });
  h+=`<article class="topic" id="${key}r"><h3><span class="n">★</span>Revisão final de ${D.title}</h3><p class="meta">Pegadinhas, resumo e cartões de datas</p>
    ${D.review}
    <div class="card"><h3>Cartões: tente lembrar antes de virar</h3><div class="flips">${D.deck.map(([f,b])=>`<button class="flip" type="button"><div class="in"><div class="f">${f}</div><div class="b">${b}</div></div></button>`).join("")}</div></div>
    <div class="donebar"><button class="btn mark" data-done="${key}r">Terminei a revisão</button><span style="color:var(--soft);font-size:14px">Depois, faça o Simulado final.</span></div></article>`;
  el.innerHTML=h;
  D.topics.forEach(t=>{renderChecks(el.querySelector(`[data-set=${t.id}]`),t.id,t.checks);wireOpen(t.id);});
}

function renderChecks(box,setId,list){
  list.forEach((Q,i)=>{
    const id=setId+"-"+i,order=shuffle([0,1,2,3].slice(0,Q.o.length));
    const d=document.createElement("div");d.className="q";
    d.innerHTML=`<div class="qt"><span class="src">${Q.src||""}</span>${esc(Q.q)}</div><div class="opts"></div><div class="exp">${Q.e}</div>`;
    const o=d.querySelector(".opts");
    order.forEach((oi,pos)=>{
      const b=document.createElement("button");b.className="opt";b.type="button";b.dataset.oi=oi;
      b.textContent=`(${L[pos]}) ${Q.o[oi]}`;
      b.onclick=()=>{if(S.ans[id])return;S.ans[id]={pick:oi,ok:oi===Q.a};save();mark(d,Q.a,oi);update();};
      o.appendChild(b);
    });
    box.appendChild(d);
    if(S.ans[id])mark(d,Q.a,S.ans[id].pick);
  });
}
function mark(d,ans,pick){
  d.classList.add("show");
  d.querySelectorAll(".opt").forEach(x=>{x.disabled=true;const oi=+x.dataset.oi;if(oi===ans)x.classList.add("right");else if(oi===pick)x.classList.add("wrong");});
}
function wireOpen(id){
  const box=document.getElementById("op-"+id),st=S.open[id]||(S.open[id]={text:"",keys:[],rate:"",shown:false});
  const ta=box.querySelector("textarea");ta.value=st.text;
  ta.oninput=()=>{st.text=ta.value;save();};
  if(st.shown)box.classList.add("show");
  box.querySelector(".showm").onclick=()=>{
    const btn=box.querySelector(".showm");
    if(!ta.value.trim()&&!btn.dataset.warned){btn.dataset.warned=1;btn.textContent="Tente escrever primeiro! (clique de novo para ver mesmo assim)";return;}
    st.shown=true;box.classList.add("show");save();
  };
  box.querySelectorAll("[data-k]").forEach(c=>{c.checked=!!st.keys[c.dataset.k];c.onchange=()=>{st.keys[c.dataset.k]=c.checked;save();};});
  box.querySelectorAll("[data-r]").forEach(b=>{
    if(st.rate===b.dataset.r)b.classList.add("sel");
    b.onclick=()=>{st.rate=b.dataset.r;box.querySelectorAll("[data-r]").forEach(x=>x.classList.toggle("sel",x===b));save();};
  });
}

/* ---------- simulado ---------- */
let SIM=null;
function startSim(mode,subset){
  let pool=[];
  if(subset)pool=subset;
  else{
    if(mode!=="his")pool=pool.concat(SUBJ.geo.sim.map((q,i)=>({...q,k:"geo",id:"geo"+i})));
    if(mode!=="geo")pool=pool.concat(SUBJ.his.sim.map((q,i)=>({...q,k:"his",id:"his"+i})));
  }
  pool=shuffle(pool).map(q=>({...q,order:shuffle([0,1,2,3].slice(0,q.o.length)),pick:null}));
  SIM={mode,qs:pool,checked:false};
  document.getElementById("simres").className="simres";
  const box=document.getElementById("simbox");
  box.innerHTML=`<h3 style="margin-top:0">${mode==="geo"?"Simulado de Geografia":mode==="his"?"Simulado de História":"Simulado misturado"}${subset?" · só as que você errou":""}</h3>
    <p style="margin:0 0 6px;color:var(--soft)">${pool.length} questões. Responda todas e depois clique em <b>Corrigir</b>.</p><div id="simqs"></div>
    <button class="btn main" id="simgo">Corrigir simulado</button>`;
  const qs=box.querySelector("#simqs");
  pool.forEach((Q,i)=>{
    const d=document.createElement("div");d.className="q";
    d.innerHTML=`<div class="qt"><span class="src">${Q.k==="geo"?"Geografia":"História"}</span>${i+1}. ${esc(Q.q)}</div><div class="opts"></div><div class="exp">${Q.e}</div>`;
    const o=d.querySelector(".opts");
    Q.order.forEach((oi,pos)=>{
      const b=document.createElement("button");b.className="opt";b.type="button";b.dataset.oi=oi;b.textContent=`(${L[pos]}) ${Q.o[oi]}`;
      b.onclick=()=>{if(SIM.checked)return;Q.pick=oi;o.querySelectorAll(".opt").forEach(x=>x.classList.toggle("pick",x===b));};
      o.appendChild(b);
    });
    Q.el=d;qs.appendChild(d);
  });
  box.querySelector("#simgo").onclick=checkSim;
  box.scrollIntoView({behavior:"smooth",block:"start"});
}
function checkSim(){
  const miss=SIM.qs.filter(q=>q.pick===null).length;
  const go=document.getElementById("simgo");
  if(miss&&!SIM.warned){SIM.warned=1;go.textContent=`Faltam ${miss} sem resposta. Clique de novo para corrigir assim mesmo`;return;}
  go.style.display="none";
  SIM.checked=true;let ok=0;
  SIM.qs.forEach(q=>{q.ok=q.pick===q.a;if(q.ok)ok++;mark(q.el,q.a,q.pick);});
  const n=SIM.qs.length,p=Math.round(ok/n*100);
  if(SIM.qs.length===({geo:SUBJ.geo.sim.length,his:SUBJ.his.sim.length,all:SUBJ.geo.sim.length+SUBJ.his.sim.length}[SIM.mode])){
    const kinds=SIM.mode==="all"?["geo","his"]:[SIM.mode];
    kinds.forEach(k=>{const qk=SIM.qs.filter(q=>q.k===k),pk=Math.round(qk.filter(q=>q.ok).length/qk.length*100);S.sim[k]=Math.max(S.sim[k]||0,pk);});
    save();update();
  }
  const wrong=SIM.qs.filter(q=>!q.ok);
  const msg=p>=90?"Excelente! Você está pronto(a) para a prova 🎉":p>=70?"Muito bom! Leia as explicações das que errou e refaça só elas.":"Volte aos tópicos das questões erradas, releia o Entenda e refaça.";
  const topics=[...new Set(wrong.map(q=>q.k==="geo"?"Geografia":"História"))].join(" e ");
  const r=document.getElementById("simres");
  r.innerHTML=`<div class="big">${ok} de ${n} · ${p}%</div><p style="margin:6px 0">${msg}${wrong.length?` Erros em: ${topics}.`:""}</p>
    ${wrong.length?`<button class="btn acc" id="simwrong">↺ Refazer só as ${wrong.length} que errei</button>`:""}<button class="btn" id="simall">↺ Refazer tudo</button>`;
  r.className="simres on";
  if(wrong.length)r.querySelector("#simwrong").onclick=()=>startSim(SIM.mode,wrong.map(({el,ok,pick,order,...q})=>q));
  r.querySelector("#simall").onclick=()=>startSim(SIM.mode);
  r.scrollIntoView({behavior:"smooth",block:"start"});
}

/* ---------- progress ---------- */
const STEPS=[...SUBJ.geo.topics.map(t=>t.id),"geor",...SUBJ.his.topics.map(t=>t.id),"hisr"];
function update(){
  const d=STEPS.filter(s=>S.done[s]).length+(S.sim.geo!=null?1:0)+(S.sim.his!=null?1:0),tot=STEPS.length+2;
  document.getElementById("pTxt").textContent=`${d} de ${tot} etapas`;
  document.getElementById("pBar").style.width=(d/tot*100)+"%";
  const a=Object.values(S.ans);document.getElementById("aTxt").textContent=`${a.filter(x=>x.ok).length} / ${a.length}`;
  const f=k=>S.sim[k]!=null?S.sim[k]+"%":"–";
  document.getElementById("sTxt").textContent=`${f("geo")} · ${f("his")}`;
  document.querySelectorAll("[data-step]").forEach(x=>x.classList.toggle("done",!!S.done[x.dataset.step]));
  document.querySelectorAll("[data-done]").forEach(b=>{const on=!!S.done[b.dataset.done];b.classList.toggle("on",on);b.textContent=on?"✓ Concluído (clique para desmarcar)":(b.dataset.done.endsWith("r")?"Terminei a revisão":"Terminei este tópico");});
}

/* ---------- boot ---------- */
renderSubject("geo");renderSubject("his");
document.addEventListener("click",e=>{
  const f=e.target.closest(".flip");if(f)f.classList.toggle("on");
  const m=e.target.closest("[data-done]");if(m){const k=m.dataset.done;S.done[k]=!S.done[k];save();update();}
  const s=e.target.closest("[data-sim]");if(s)startSim(s.dataset.sim);
  const a=e.target.closest(".stepper a");if(a){e.preventDefault();document.getElementById(a.getAttribute("href").slice(1)).scrollIntoView({behavior:"smooth"});}
});
document.querySelectorAll(".tab").forEach(t=>t.onclick=()=>{
  document.querySelectorAll(".tab").forEach(x=>x.setAttribute("aria-selected",x===t));
  document.querySelectorAll(".panel").forEach(p=>p.classList.toggle("on",p.id===t.dataset.t));
  window.scrollTo({top:0,behavior:"smooth"});
});
const themeBtn=document.getElementById("themeBtn");
function paintTheme(){const d=document.documentElement.dataset.theme==="dark";themeBtn.textContent=d?"☀️ Tema claro":"🌙 Tema escuro";}
themeBtn.onclick=()=>{
  const r=document.documentElement,d=r.dataset.theme!=="dark";
  if(d)r.dataset.theme="dark";else delete r.dataset.theme;
  try{localStorage.setItem("estudo8ano_tema",d?"dark":"light");}catch(e){}
  paintTheme();
};
paintTheme();
update();
})();
