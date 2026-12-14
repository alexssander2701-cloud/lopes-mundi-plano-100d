// Lopes Mundi — Plano de 100 dias: navegação estilo Prezi
// Canvas único: capítulos em colunas, slides como quadros. O passador
// (setas, PageUp/PageDown, espaço ou clique) move a câmera com zoom
// entre quadros, mapas de capítulo e mapa geral — sem depender de hover.
const deck=document.getElementById('deck');
const slides=[...document.querySelectorAll('.slide')];
const chapters=[...new Set(slides.map(s=>s.dataset.chapter))];
const world=document.createElement('div');
world.id='world';
deck.appendChild(world);
slides.forEach(s=>world.appendChild(s));

// Rótulos do mapa: capítulo sobre cada coluna e número/título sobre cada quadro.
const chapterLabels=chapters.map(c=>{
  const el=document.createElement('div');
  el.className='map-chapter-label';el.textContent=c;world.appendChild(el);return el;
});
const slideLabels=slides.map((s,idx)=>{
  const el=document.createElement('div');
  el.className='map-slide-label';
  const t=(s.querySelector('h1,h2')?.textContent||'Slide '+(idx+1)).trim().replace(/\s+/g,' ');
  el.textContent=(idx+1)+' · '+t.slice(0,64);
  world.appendChild(el);return el;
});

let frameW=0,frameH=0,worldW=0,worldH=0;
const positions=[];const chapterBounds={};
function layout(){
  frameW=deck.clientWidth;frameH=deck.clientHeight;
  const gapX=Math.max(140,frameW*.14),gapY=Math.max(120,frameH*.18),labelH=110;
  let x=0;worldH=0;
  const ROWS=6; // capítulo longo quebra em subcolunas: mapa legível
  chapters.forEach((c,ci)=>{
    const members=slides.map((s,idx)=>idx).filter(idx=>slides[idx].dataset.chapter===c);
    const cols=Math.ceil(members.length/ROWS);
    members.forEach((idx,n)=>{
      const col=Math.floor(n/ROWS),row=n%ROWS;
      const sx=x+col*(frameW+gapX),y=labelH+row*(frameH+gapY);
      positions[idx]={x:sx,y};
      const s=slides[idx];
      s.style.left=sx+'px';s.style.top=y+'px';
      s.style.width=frameW+'px';s.style.height=frameH+'px';
      const lab=slideLabels[idx];
      lab.style.left=sx+'px';lab.style.top=(y-58)+'px';lab.style.width=frameW+'px';
    });
    const rows=Math.min(members.length,ROWS);
    const h=labelH+rows*frameH+(rows-1)*gapY;
    const w=cols*frameW+(cols-1)*gapX;
    chapterBounds[c]={x,y:0,w,h};
    const cl=chapterLabels[ci];
    cl.style.left=x+'px';cl.style.top='0px';cl.style.width=w+'px';
    worldH=Math.max(worldH,h);
    x+=w+gapX;
  });
  worldW=x-gapX;
  world.style.width=worldW+'px';world.style.height=worldH+'px';
}

// Paradas do passador: capa → sumário → mapa geral → slides, com mapa do
// capítulo antes de cada bloco principal (zoom out, depois zoom in no bloco).
const MAP_CHAPTERS=new Set(['1 · Onde estamos?','2 · O que temos?','3 · Para onde vamos?','4 · O que faremos?','Apêndice','Considerações finais']);
const stops=[];
slides.forEach((s,idx)=>{
  if(idx===2)stops.push({type:'overview'});
  if(MAP_CHAPTERS.has(s.dataset.chapter)&&slides[idx-1]?.dataset.chapter!==s.dataset.chapter)
    stops.push({type:'chapter',chapter:s.dataset.chapter,idx});
  stops.push({type:'slide',idx});
});
const stopOfSlide=idx=>stops.findIndex(st=>st.type==='slide'&&st.idx===idx);
const overviewStop=stops.findIndex(st=>st.type==='overview');

let i=Math.min(Math.max(parseInt(location.hash.slice(1))||0,0),slides.length-1);
let stopIndex=location.hash==='#mapa'?overviewStop:stopOfSlide(i);
if(stopIndex<0)stopIndex=0;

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
      const t=(s.querySelector('h1,h2')?.textContent||'Slide '+(idx+1)).trim();
      const b=document.createElement('button');
      b.textContent=(idx+1)+'. '+t.slice(0,72);
      if(idx===i)b.classList.add('on');
      b.onclick=()=>{menu.hidden=true;go(idx);};
      menuList.appendChild(b);
    });
  });
}

function camera(bounds,pad=0){
  const scale=Math.min(deck.clientWidth/(bounds.w+pad*2),deck.clientHeight/(bounds.h+pad*2));
  const tx=(deck.clientWidth-bounds.w*scale)/2-bounds.x*scale;
  const ty=(deck.clientHeight-bounds.h*scale)/2-bounds.y*scale;
  world.style.transform=`translate(${tx}px,${ty}px) scale(${scale})`;
  return scale;
}
function applyStop(){
  const st=stops[stopIndex];
  const isMap=st.type!=='slide';
  document.body.classList.toggle('is-map',isMap);
  deck.dataset.mode=st.type;
  if(st.type==='slide'){
    i=st.idx;
    const p=positions[i];
    camera({x:p.x,y:p.y,w:frameW,h:frameH});
    document.getElementById('counter').textContent=
      slides[i].dataset.chapter+' · '+(i+1)+' / '+slides.length;
    history.replaceState(null,'','#'+i);
  }else if(st.type==='chapter'){
    i=st.idx;
    camera(chapterBounds[st.chapter],70);
    document.getElementById('counter').textContent='Mapa · '+st.chapter;
    history.replaceState(null,'','#mapa');
  }else{
    camera({x:0,y:0,w:worldW,h:worldH},80);
    document.getElementById('counter').textContent='Mapa geral · '+slides.length+' slides';
    history.replaceState(null,'','#mapa');
  }
  slides.forEach((s,idx)=>{
    s.classList.toggle('active',idx===i&&st.type==='slide');
    s.classList.toggle('map-current',idx===i);
    s.setAttribute('aria-hidden',st.type==='slide'&&idx!==i?'true':'false');
  });
  document.getElementById('progress').style.width=
    (stops.length>1?stopIndex/(stops.length-1)*100:100)+'%';
  const currentChapter=st.type==='overview'?null:(st.chapter||slides[i].dataset.chapter);
  [...chapNav.children].forEach((b,idx)=>
    b.classList.toggle('on',chapters[idx]===currentChapter));
}
function goStop(n){stopIndex=Math.min(Math.max(n,0),stops.length-1);applyStop();}
function go(idx){const n=stopOfSlide(idx);if(n>=0)goStop(n);}
const next=()=>goStop(stopIndex+1), prev=()=>goStop(stopIndex-1);
const showMap=()=>goStop(overviewStop);

// Sumário modular: cada cartão salta para o primeiro slide do módulo,
// sem alterar a ordem das paradas do passador.
document.querySelectorAll('[data-goto]').forEach(el=>{
  el.addEventListener('click',e=>{
    e.stopPropagation();
    go(Number(el.dataset.goto));
  });
});

document.getElementById('btn-next').onclick=next;
document.getElementById('btn-prev').onclick=prev;
document.getElementById('btn-map').onclick=showMap;
document.getElementById('btn-menu').onclick=()=>{buildMenu();menu.hidden=false;};
document.getElementById('btn-print').onclick=()=>window.print();
document.getElementById('btn-full').onclick=toggleFull;
menu.addEventListener('click',e=>{if(e.target===menu)menu.hidden=true;});
function toggleFull(){
  if(document.fullscreenElement)document.exitFullscreen();
  else document.documentElement.requestFullscreen?.();
}

// Clique do passador/mouse avança; Shift+clique ou botão direito volta.
// Blocos clicáveis, links, botões e linha do tempo mantêm o próprio clique.
// No mapa, clicar num quadro dá zoom direto nele.
deck.addEventListener('click',e=>{
  if(!document.getElementById('explain-overlay').hidden)return;
  const st=stops[stopIndex];
  const slideEl=e.target.closest('.slide');
  if(st.type!=='slide'&&slideEl){go(slides.indexOf(slideEl));return;}
  if(e.target.closest('button,a,[data-explain],.tl-dot,input,select,textarea'))return;
  if(e.shiftKey)prev();else next();
});
deck.addEventListener('contextmenu',e=>{e.preventDefault();prev();});

document.addEventListener('keydown',e=>{
  const exOpen=!document.getElementById('explain-overlay').hidden;
  if(exOpen){
    if(e.key==='Escape')closeExplain();
    else if(['ArrowRight','ArrowDown',' ','PageDown'].includes(e.key)){e.preventDefault();closeExplain();next();}
    else if(['ArrowLeft','ArrowUp','PageUp'].includes(e.key)){e.preventDefault();closeExplain();prev();}
    return;
  }
  if(!menu.hidden){
    if(e.key==='Escape'||e.key.toLowerCase()==='m')menu.hidden=true;
    return;
  }
  const focused=document.activeElement;
  if((e.key==='Enter'||e.key===' ')&&focused?.dataset?.explain&&stops[stopIndex].type==='slide'){
    e.preventDefault();openExplain(focused.dataset.explain,focused);return;
  }
  // Botões e links focados mantêm Enter/Espaço próprios (sumário, linha do tempo).
  if((e.key==='Enter'||e.key===' ')&&focused?.closest?.('button,a,input,select,textarea'))return;
  if(['ArrowRight','ArrowDown',' ','PageDown'].includes(e.key)){e.preventDefault();next();}
  else if(['ArrowLeft','ArrowUp','PageUp'].includes(e.key)){e.preventDefault();prev();}
  else if(e.key==='Home')goStop(0);
  else if(e.key==='End')goStop(stops.length-1);
  else if(e.key.toLowerCase()==='o')showMap();
  else if(e.key.toLowerCase()==='f')toggleFull();
  else if(e.key.toLowerCase()==='m'){buildMenu();menu.hidden=false;}
  else if(e.key.toLowerCase()==='p')window.print();
  else if(e.key==='Escape')showMap();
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
let resizeTimer=null;
window.addEventListener('resize',()=>{
  clearTimeout(resizeTimer);
  resizeTimer=setTimeout(()=>{layout();applyStop();},120);
});
layout();

// Linha do tempo interativa
const TL=[
 {t:'D1 · 15/12/2026 — o plano começa',p:'Apresentação do plano, levantamento do ponto de partida e primeiras decisões na fila. Frente A e Frente B andando juntas desde o primeiro dia.'},
 {t:'D30 · 15/01/2027 — setor estruturado',p:'Comercial estruturado, 2 consultores integrados, SDR operando com a IA. PCCS, comissão e reserva definidos.'},
 {t:'D60 · fevereiro/2027 — vendendo com processo',p:'Reativação em ritmo, playbook próprio v1, site/redes corrigidos, indicadores medidos e meta do primeiro mês de vendas: 2 vendas da equipe e € 220 mil de VGV contratado planejado.'},
 {t:'D100 · 24/03/2027 — escala e autonomia',p:'4 vendas acumuladas e € 440 mil de VGV contratado planejado, com ritmo de saída de 2 vendas/mês; equipe dimensionada por indicadores e plano do próximo ciclo apresentado.'}
];
const panel=document.getElementById('tl-panel');
function setTL(n){
  document.querySelectorAll('.tl-dot').forEach((d,idx)=>d.classList.toggle('active',idx===n));
  panel.innerHTML='<h3>'+TL[n].t+'</h3><p>'+TL[n].p+'</p>';
}
document.querySelectorAll('.tl-dot').forEach(d=>
  d.addEventListener('click',e=>{e.stopPropagation();setTL(+d.dataset.tl);}));
setTL(0);
applyStop();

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
  exKicker.textContent=src.dataset.kicker||'';exKicker.style.display=exKicker.textContent?'':'none';
  exTitle.textContent=src.dataset.title||'';annotateGloss(exTitle);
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
  el.addEventListener('click',e=>{e.stopPropagation();openExplain(el.dataset.explain,el);});
});
exClose.onclick=closeExplain;
exOverlay.addEventListener('click',e=>{if(e.target===exOverlay)closeExplain();});


// Exceção de clareza: só termos técnicos menos comuns ganham uma palavra
// em português entre parênteses. Termos do dia a dia ficam sem explicação;
// os demais termos são explicados ao longo da apresentação.
const EN_GLOSS=[
 ['earnest money','sinal'],['estate tax','herança'],
 ['handoff','passagem'],['show-up','comparecimento'],
 ['closing','fechamento'],['escrow','custódia'],['deed','escritura'],
 ['opt-in','consentimento'],['opt-out','recusa'],
 ['breakeven','equilíbrio'],['guardrails','limites'],['gates','critérios'],
 ['SLA','prazo'],['FIRPTA','retenção'],['HOA','condomínio'],['LLC','empresa']
];
const glossRe=new RegExp('(?<![A-Za-zÀ-ÿ-])('+EN_GLOSS.map(g=>g[0].replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')(?![A-Za-zÀ-ÿ-])','gi');
const glossMap=Object.fromEntries(EN_GLOSS.map(g=>[g[0].toLowerCase(),g[1]]));
function annotateGloss(root){
  const seen=new Set();
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  const nodes=[];
  while(walker.nextNode())nodes.push(walker.currentNode);
  for(const node of nodes){
    if(node.parentElement?.closest('.en-gloss,script,style'))continue;
    const text=node.nodeValue;
    glossRe.lastIndex=0;
    let m,out=null,last=0,changed=false;
    while((m=glossRe.exec(text))){
      const key=m[1].toLowerCase();
      if(seen.has(key))continue;
      seen.add(key);
      // Já explicado entre parênteses logo em seguida: não duplicar.
      if(/^\s*\([a-zà-ÿ]/.test(text.slice(glossRe.lastIndex)))continue;
      if(!out)out=document.createDocumentFragment();
      out.appendChild(document.createTextNode(text.slice(last,glossRe.lastIndex)));
      const span=document.createElement('span');
      span.className='en-gloss';
      span.textContent=' ('+glossMap[key]+')';
      out.appendChild(span);
      last=glossRe.lastIndex;
      changed=true;
    }
    if(changed){
      out.appendChild(document.createTextNode(text.slice(last)));
      node.parentNode.replaceChild(out,node);
    }
  }
}
document.querySelectorAll('.slide').forEach(annotateGloss);
document.querySelectorAll('#explain-sources > div').forEach(annotateGloss);
