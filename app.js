{
const $=i=>document.getElementById(i);
// Two pages share this file: / (English) and /bn/ (Bangla). Text comes as {en,bn}.
const LANG=document.documentElement.lang, ROOT=document.documentElement.dataset.root;
const tr=x=>x[LANG];
// Contact details come from CONTACT in work.js. Empty ones are not shown.
for(const [name,text,link] of CONTACT){if(!text)continue;
 const d=document.createElement('div'),t=document.createElement('dt'),v=document.createElement('dd'),a=document.createElement('a');
 t.textContent=tr(name);a.textContent=text;a.href=link;if(link.startsWith('https')){a.target='_blank';a.rel='noopener'}v.append(a);d.append(t,v);$('cl').append(d);$('cbox').hidden=$('cnav').hidden=false}
const  all=WORK.flatMap(g=>g.items), by=s=>all.findIndex(x=>x.s===s);
const time=s=>(Math.floor(s/60)+':'+String(s%60).padStart(2,'0')).replace(/\d/g,d=>LANG==='bn'?'০১২৩৪৫৬৭৮৯'[d]:d);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

// Featured clips: [start column, columns wide, video]. Three timeline tracks.
const TRACKS=[
 ['#c3b0f5',[2,5,'rw-islamic-talking-head-videos'],[7,6,'pii-ai-2-december-2027'],[14,5,'pii-ai-location-animation'],[19,6,'pii-ai-text-animation-1']],
 ['#7fd6b4',[1,7,'kl-nutritional-value-of-vegetables'],[8,6,'kl-method-for-making-grilled-kababs'],[15,5,'rw-bathroom-remodeling'],[20,5,'informative-video']],
 ['#8fc3f7',[1,6,'rw-commercial'],[7,7,'how-to-make-a-coffee'],[14,5,'kl-showreel'],[19,6,'rw-remodel']]];
$('ph').insertAdjacentHTML('beforebegin',TRACKS.map(([c,...cl])=>`<div class="row" style="--c:${c}">${cl.map(([a,n,s])=>`<button class="clip" data-s="${s}" aria-pressed="false" style="grid-column:${a}/span ${n};background-image:url(${ROOT}t/${s}.jpg)"><b>${tr(all[by(s)].t)}</b></button>`).join('')}</div>`).join(''));

let cur=0;
function load(s,play){
 cur=by(s);const w=all[cur];
 document.querySelectorAll('.clip').forEach(c=>c.setAttribute('aria-pressed',c.dataset.s===s));
 $('ml').textContent=tr(w.t)+tr({en:' · Play with sound',bn:' · শব্দসহ দেখুন'});
 $('mv').poster=ROOT+'t/'+s+'.jpg';$('mv').src=ROOT+'v/'+s+'.mp4';
 if(play)$('mv').play().catch(()=>{});
}
$('tr').addEventListener('click',e=>{const c=e.target.closest('.clip');if(c)load(c.dataset.s,true)});
function tick(){
 const c=document.querySelector('.clip[aria-pressed=true]'),v=$('mv');
 if(c){const p=v.duration?v.currentTime/v.duration:0;$('ph').style.transform=`translateX(${c.offsetLeft+p*c.offsetWidth}px)`}
}
$('mv').addEventListener('timeupdate',tick);$('mv').addEventListener('loadedmetadata',tick);addEventListener('resize',tick);
load('rw-remodel',!calm);tick();
const io=new IntersectionObserver(([e])=>{if($('dlg').open)return;e.isIntersecting&&!calm?$('mv').play().catch(()=>{}):$('mv').pause()});io.observe($('mon'));

$('jump').innerHTML=WORK.map(g=>`<a href="#${g.id}">${tr(g.name)}</a>`).join('');
$('main').innerHTML=WORK.map(g=>`<section class="g" id="${g.id}" style="--s:${g.items.reduce((n,w)=>n+w.a,0)}"><div class="gh"><h2>${tr(g.name)}</h2><p>${tr(g.note)}</p></div><div class="wall">${g.items.map(w=>`<button class="card${w.a>1?' wide':''}" data-s="${w.s}" style="--a:${w.a}"><span class="im"><img src="${ROOT}t/${w.s}.jpg" alt="" loading="lazy"><i>${time(w.sec)}</i></span><strong>${tr(w.t)}</strong><small>${tr(w.d)}</small></button>`).join('')}</div></section>`).join('');

let on=false;
function show(i){
 cur=(i+all.length)%all.length;const w=all[cur];
 $('dt').textContent=tr(w.t);$('dd').textContent=tr(w.d);
 $('dv').poster=ROOT+'t/'+w.s+'.jpg';$('dv').src=ROOT+'v/'+w.s+'.mp4';
 // The open player is one history entry, so Back closes it instead of leaving the site.
 const st={clip:w.s};
 try{history.state?.clip?history.replaceState(st,''):history.pushState(st,'')}catch{}
 if(!$('dlg').open)$('dlg').showModal();
 on=true;
 $('mv').pause();$('dv').play().catch(()=>{});
}
$('main').addEventListener('click',e=>{const c=e.target.closest('.card');if(c)show(by(c.dataset.s))});
$('mon').addEventListener('click',()=>show(by(document.querySelector('.clip[aria-pressed=true]').dataset.s)));
$('prev').onclick=()=>show(cur-1);$('next').onclick=()=>show(cur+1);$('shut').onclick=done;
function done(){
 if(!on)return;on=false;
 $('dlg').close();$('dv').pause();$('dv').removeAttribute('src');$('dv').load();
 if(history.state?.clip)history.back();
}
$('dlg').addEventListener('cancel',e=>{e.preventDefault();done()});$('dlg').addEventListener('close',()=>{if(!$('dlg').open)done()});
function sync(){
 const i=history.state?.clip?by(history.state.clip):-1;
 if(i>=0)show(i);else done();
}
addEventListener('popstate',sync);sync();
}
