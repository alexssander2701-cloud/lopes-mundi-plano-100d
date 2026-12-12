// Lopes Mundi — Plano de 100 dias: navegação de slides
const slides=[...document.querySelectorAll('.slide')];
const chapters=[...new Set(slides.map(s=>s.dataset.chapter))];
let i=Math.min(Math.max(parseInt(location.hash.slice(1))||0,0),slides.length-1);

const chapNav=document.getElementById('chapters');
chapters.forEach(c=>{
  const b=document.createElement('button');b.textContent=c;
  b.onclick=()=>go(slides.findIndex(s=>s.dataset.chapter===c));
  chapNav.appendChild(b);
});

const menu=document.getElementById('menu-overlay');
const menuList=document.getElementById('menu-list');
function buildMenu(){
  menuList.innerHTML='';
  chapters.forEach(c=>{
    const h=document.createElement('h4');h.textContent=c;menuList.appendChild(h);
    slides.forEach((s,idx)=>{
      if(s.dataset.chapter!==c)return;
      const t=(s.querySelector('h1,h2,.kicker')?.textContent||'Slide '+(idx+1)).trim();
      const b=document.createElement('button');
      b.textContent=(idx+1)+'. '+t.slice(0,72);
      if(idx===i)b.classList.add('on');
      b.onclick=()=>{menu.hidden=true;go(idx);};
      menuList.appendChild(b);
    });
  });
}

let started=false,leaveTimer=null;
function go(n){
  const target=Math.min(Math.max(n,0),slides.length-1);
  const deck=document.getElementById('deck');
  deck.classList.toggle('dir-prev',started&&target<i);
  if(started&&target!==i){
    const old=slides[i];
    clearTimeout(leaveTimer);
    slides.forEach(s=>s.classList.remove('leaving'));
    old.classList.remove('active');
    old.classList.add('leaving');
    leaveTimer=setTimeout(()=>old.classList.remove('leaving'),400);
  }
  i=target;
  started=true;
  slides.forEach((s,idx)=>s.classList.toggle('active',idx===i));
  document.getElementById('progress').style.width=((i+1)/slides.length*100)+'%';
  document.getElementById('counter').textContent=
    slides[i].dataset.chapter+' · '+(i+1)+' / '+slides.length;
  [...chapNav.children].forEach((b,idx)=>
    b.classList.toggle('on',chapters[idx]===slides[i].dataset.chapter));
  history.replaceState(null,'','#'+i);
}
const next=()=>go(i+1), prev=()=>go(i-1);
document.getElementById('btn-next').onclick=next;
document.getElementById('btn-prev').onclick=prev;
document.getElementById('btn-menu').onclick=()=>{buildMenu();menu.hidden=false;};
document.getElementById('btn-print').onclick=()=>window.print();
document.getElementById('btn-full').onclick=toggleFull;
menu.addEventListener('click',e=>{if(e.target===menu)menu.hidden=true;});
function toggleFull(){
  if(document.fullscreenElement)document.exitFullscreen();
  else document.documentElement.requestFullscreen?.();
}
document.addEventListener('keydown',e=>{
  const exOpen=!document.getElementById('explain-overlay').hidden;
  if(exOpen){
    if(e.key==='Escape')closeExplain();
    if(['ArrowRight','ArrowLeft',' ','PageDown','PageUp','Home','End'].includes(e.key))e.preventDefault();
    return;
  }
  const focused=document.activeElement;
  if((e.key==='Enter'||e.key===' ')&&focused?.dataset?.explain){
    e.preventDefault();openExplain(focused.dataset.explain,focused);return;
  }
  if(['ArrowRight',' ','PageDown'].includes(e.key)){e.preventDefault();next();}
  else if(['ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();prev();}
  else if(e.key==='Home')go(0);
  else if(e.key==='End')go(slides.length-1);
  else if(e.key.toLowerCase()==='f')toggleFull();
  else if(e.key.toLowerCase()==='m'){buildMenu();menu.hidden=!menu.hidden;}
  else if(e.key.toLowerCase()==='p')window.print();
  else if(e.key==='Escape')menu.hidden=true;
});
let tx=null;
document.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});
document.addEventListener('touchend',e=>{
  if(tx===null)return;
  if(!document.getElementById('explain-overlay').hidden){tx=null;return;}
  const dx=e.changedTouches[0].clientX-tx;
  if(Math.abs(dx)>60)(dx<0?next:prev)();
  tx=null;
},{passive:true});

// Linha do tempo interativa
const TL=[
 {t:'D1 · 15/12/2026 — o plano começa',p:'Apresentação do plano, levantamento do ponto de partida e primeiras decisões na fila. Frente A e Frente B andando juntas desde o primeiro dia.'},
 {t:'D30 · 15/01/2027 — setor estruturado',p:'Comercial estruturado, 2 consultores integrados, SDR operando com a IA. PCCS, comissão e reserva definidos. A partir daqui, cobrança por vendas. Venda antes disso é bônus.'},
 {t:'D60 · fevereiro/2027 — vendendo com processo',p:'Reativação em ritmo, playbook próprio v1, site/redes corrigidos, indicadores medidos e metas revisadas com dado real.'},
 {t:'D100 · 24/03/2027 — escala e autonomia',p:'Equipe no tamanho dos gatilhos, IA ampliada, PCCS revisado com conversão real e plano do próximo ciclo apresentado.'}
];
const panel=document.getElementById('tl-panel');
function setTL(n){
  document.querySelectorAll('.tl-dot').forEach((d,idx)=>d.classList.toggle('active',idx===n));
  panel.innerHTML='<h3>'+TL[n].t+'</h3><p>'+TL[n].p+'</p>';
}
document.querySelectorAll('.tl-dot').forEach(d=>
  d.addEventListener('click',e=>{e.stopPropagation();setTL(+d.dataset.tl);}));
setTL(0);
go(i);

// Explicações clicáveis: painel lateral em linguagem simples
const exOverlay=document.getElementById('explain-overlay');
const exPanel=document.getElementById('explain-panel');
const exKicker=document.getElementById('explain-kicker');
const exTitle=document.getElementById('explain-title');
const exBody=document.getElementById('explain-body');
const exClose=document.getElementById('explain-close');
let exReturnFocus=null;
function openExplain(key,el){
  const src=document.getElementById('ex-'+key);
  if(!src)return;
  exKicker.textContent=src.dataset.kicker||'Explicação';
  exTitle.textContent=src.dataset.title||'';
  exBody.innerHTML=src.innerHTML;
  exReturnFocus=el||document.activeElement;
  exOverlay.hidden=false;
  exPanel.scrollTop=0;
  exClose.focus();
}
function closeExplain(){
  exOverlay.hidden=true;
  exReturnFocus?.focus?.();
}
document.querySelectorAll('[data-explain]').forEach(el=>{
  el.classList.add('explainable');
  el.setAttribute('tabindex','0');
  el.setAttribute('role','button');
  el.setAttribute('aria-haspopup','dialog');
  const hint=document.createElement('span');
  hint.className='explain-hint';
  hint.textContent='clique para entender';
  if(el.tagName==='TABLE'){hint.classList.add('after');el.after(hint);}
  else el.appendChild(hint);
  el.addEventListener('click',e=>{e.stopPropagation();openExplain(el.dataset.explain,el);});
});
exClose.onclick=closeExplain;
exOverlay.addEventListener('click',e=>{if(e.target===exOverlay)closeExplain();});
