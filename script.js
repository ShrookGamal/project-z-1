(()=>{
const CFG={phone:"0567456955",intl:"966567456955",fb:"https://www.facebook.com/share/17UzqgSwiu/"};
const SYM=['ارتفاع غير مبرر في فاتورة المياه','بقع رطوبة على الجدران أو الأسقف','تقشر الدهان أو انتفاخه','رائحة عفن أو رطوبة في المكان','صوت جريان مياه والصنابير مغلقة','نزول مياه من السقف بعد المطر','انخفاض مستوى الماء في الخزان أو المسبح','بلاط مرتفع أو مهزوز في الحمام أو المطبخ'];
const MSG=[
['اختر العلامات التي تلاحظها','كلما زادت العلامات التي تلاحظها زادت أهمية الفحص المبكر، فالتسرب الصغير يكبر مع الوقت إذا أُهمل.'],
['علامة واحدة تستحق الانتباه','قد يكون هناك تسرب بسيط أو بداية مشكلة. يفضل فحصه مبكرًا قبل أن يتطور إلى رطوبة وتلف.'],
['العلامات تتزايد… الفحص مهم','وجود أكثر من علامة يرجح وجود تسرب نشط. نوصي بمعاينة قريبة لتحديد المصدر وشرح الحل المناسب.'],
['علامات متعددة تستدعي معاينة سريعة','وجود هذا العدد من العلامات يدل غالبًا على تسرب يحتاج إلى تدخل. تواصل معنا الآن لنحدد المصدر ونعالجه.']
];
const $=(s,e=document)=>e.querySelector(s);
const $$=(s,e=document)=>[...e.querySelectorAll(s)];
const P={
drop:'<path d="M12 2.7s6 6.3 6 10.8a6 6 0 01-12 0c0-4.5 6-10.8 6-10.8z"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
tank:'<path d="M5 7h14v13H5z"/><path d="M5 7c0-2.5 14-2.5 14 0M9 12v4M12 11v5M15 12v4"/>',
roof:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10M10 20v-5h4v5"/>',
bath:'<path d="M4 12h16v3a5 5 0 01-5 5H9a5 5 0 01-5-5z"/><path d="M6 12V6a2 2 0 013-1M7 20l-1 2M17 20l1 2"/>',
kitchen:'<path d="M4 11h16v7a3 3 0 01-3 3H7a3 3 0 01-3-3z"/><path d="M2 11h2M20 11h2M9 5c0 2 2 2 2 4M14 5c0 2 2 2 2 4"/>',
foam:'<path d="M7 18a4 4 0 010-8 5 5 0 019-1 4 4 0 011 9z"/>',
pool:'<path d="M3 17c2-2 4 2 6 0s4 2 6 0 4 2 6 0M3 21c2-2 4 2 6 0s4 2 6 0 4 2 6 0"/><path d="M8 14V5a2 2 0 014 0M14 14V5a2 2 0 014 0M8 9h6"/>',
shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
sparkle:'<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
chat:'<path d="M21 12a8 8 0 01-11.6 7.1L3 21l1.9-5.4A8 8 0 1121 12z"/>',
pin:'<path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 016-6h4a6 6 0 016 6v1"/>'
};
const ic=n=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(P[n]||'')+'</svg>';
const tel='tel:+'+CFG.intl;
const wa='https://wa.me/'+CFG.intl;
const items=[['home','الرئيسية'],['check','فحص التسرب'],['services','خدماتنا'],['about','من نحن'],['why','لماذا نحن'],['process','كيف نعمل'],['areas','مناطقنا'],['reviews','آراء العملاء'],['faq','أسئلة شائعة'],['contact','تواصل معنا']];
const svc=['كشف تسربات المياه','عزل خزانات المياه','عزل أسطح','عزل حمامات','عزل مطبخ','عزل فوم','عزل مسابح'];

const sprite=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22d3ee"/><stop offset="1" stop-color="#4f46e5"/></linearGradient><linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bef264"/><stop offset="1" stop-color="#84cc16"/></linearGradient></defs>
<symbol id="lg" viewBox="0 0 48 48"><rect width="48" height="48" rx="15" fill="url(#g1)"/><path d="M24 8s11 11.5 11 19a11 11 0 01-22 0c0-7.5 11-19 11-19z" fill="#fff" opacity=".95"/><path d="M17 29a7 7 0 007 7" stroke="#4f46e5" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M19 22l3.5 3.5L29 18" stroke="url(#g2)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/></symbol>
<symbol id="ph" viewBox="0 0 24 24"><path d="M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.6 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.6 3.6a1 1 0 01-.25 1z"/></symbol>
<symbol id="wa" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></symbol></svg>`;
const header=`<header id="hd"><div class="hd-in">
<a class="brand" href="#home" aria-label="كشف تسربات وعزل القصيم"><span class="logo"><svg viewBox="0 0 48 48"><use href="#lg"/></svg></span><span class="bt"><b>كشف تسربات وعزل</b><small>القصيم • بريدة • عنيزة</small></span></a>
<div class="hd-r"><a class="callbtn" href="${tel}" aria-label="اتصال"><svg viewBox="0 0 24 24"><use href="#ph"/></svg><span>${CFG.phone}</span></a><button class="menub" id="mb" type="button" aria-label="القائمة" aria-expanded="false"><i><span></span><span></span><span></span></i>القائمة</button></div>
</div></header>
<div class="ov" id="ov"></div>
<nav class="mp" id="mp" aria-label="القائمة الرئيسية">${items.map((i,k)=>`<a class="ml${k===0?' on':''}" href="#${i[0]}" style="--i:${k}"><b>${k+1}</b>${i[1]}</a>`).join('')}<div class="mpc"><a class="m1" href="${tel}"><svg viewBox="0 0 24 24"><use href="#ph"/></svg>${CFG.phone}</a><a class="m2" href="${wa}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24"><use href="#wa"/></svg>واتساب</a></div></nav>
<div class="dots" id="dots">${items.map((i,k)=>`<a href="#${i[0]}" data-t="${i[1]}" aria-label="${i[1]}"${k===0?' class="on"':''}></a>`).join('')}</div>`;
const footer=`<footer><div class="wrap">
<div class="ft-grid">
<div><div class="brand"><span class="logo"><svg viewBox="0 0 48 48"><use href="#lg"/></svg></span><span class="bt"><b style="color:#fff">كشف تسربات وعزل</b><small>القصيم • بريدة • عنيزة</small></span></div><p class="fd">نقدم في القصيم خدمات كشف تسربات المياه وعزل خزانات المياه والأسطح والحمامات والمطابخ والمسابح وعزل الفوم، بفحص دقيق وعزل متقن وتعامل صادق ومعاينة قبل التنفيذ.</p></div>
<div><h4>روابط سريعة</h4><ul>${items.map(i=>`<li><a href="#${i[0]}">${i[1]}</a></li>`).join('')}</ul></div>
<div><h4>خدماتنا</h4><ul>${svc.map(s=>`<li><a href="#services">${s}</a></li>`).join('')}</ul></div>
<div><h4>بيانات التواصل</h4><ul><li><a class="ltr" href="${tel}">${CFG.phone}</a></li><li><a href="${wa}" target="_blank" rel="noopener">واتساب</a></li><li>القصيم – المملكة العربية السعودية</li><li>بريدة • عنيزة • الرس • البكيرية • المذنب • الخبراء • السياح • الدلمية</li></ul></div>
</div>
<p class="seo">كشف تسربات المياه بالقصيم • كشف تسربات بريدة • عزل خزانات المياه • عزل أسطح بريدة وعنيزة • عزل حمامات • عزل مطابخ • عزل فوم • عزل حراري • عزل مسابح القصيم • علاج رطوبة الجدران • تسرب السطح • تسرب المسابح • شركة عزل بالقصيم</p>
<div class="cp"><p>جميع الحقوق محفوظة © 2026 كشف تسربات وعزل القصيم</p><p>تصميم وبرمجة <a href="${CFG.fb}" target="_blank" rel="noopener">GMTWeb</a></p></div>
</div></footer>
<div class="fl2"><a class="fb wa" href="${wa}" target="_blank" rel="noopener" aria-label="واتساب"><svg viewBox="0 0 24 24"><use href="#wa"/></svg></a><a class="fb cl" href="${tel}" aria-label="اتصال"><svg viewBox="0 0 24 24"><use href="#ph"/></svg></a></div>
<div class="dock"><a class="d1" href="${tel}"><svg viewBox="0 0 24 24"><use href="#ph"/></svg>اتصل الآن</a><a class="d2" href="${wa}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24"><use href="#wa"/></svg>واتساب</a></div>`;
document.body.insertAdjacentHTML('afterbegin',sprite+header);
document.body.insertAdjacentHTML('beforeend',footer);

const orb=$('#orb');
if(orb){
for(let i=0;i<9;i++){
const b=document.createElement('i');
const z=8+Math.random()*16;
b.className='bub';
b.style.cssText=`left:${8+Math.random()*84}%;width:${z}px;height:${z}px;animation-duration:${4+Math.random()*5}s;animation-delay:${-Math.random()*6}s`;
orb.appendChild(b);
}
}

const ckl=$('#ckl');
if(ckl){
const sel=new Set();
const gf=$('#gf'),gn=$('#gn'),gt=$('#gt'),gd=$('#gd'),gw=$('#gw');
ckl.innerHTML=SYM.map((s,i)=>`<button class="cki" type="button" data-i="${i}"><i></i><span>${s}</span></button>`).join('');
const upd=()=>{
const n=sel.size;
gf.style.width=(n/SYM.length*100)+'%';
gn.textContent=n;
const k=n===0?0:n===1?1:n<=3?2:3;
gt.textContent=MSG[k][0];
gd.textContent=MSG[k][1];
const txt=n?'السلام عليكم، ألاحظ في القصيم: '+[...sel].sort((a,b)=>a-b).map(i=>SYM[i]).join('، ')+'. أريد كشف تسربات ومعاينة.':'السلام عليكم، أريد الاستفسار عن كشف تسربات وعزل في القصيم.';
gw.href=wa+'?text='+encodeURIComponent(txt);
};
$$('.cki',ckl).forEach(b=>b.addEventListener('click',()=>{
const i=+b.dataset.i;
if(sel.has(i)){sel.delete(i);b.classList.remove('on')}else{sel.add(i);b.classList.add('on')}
upd();
}));
upd();
}

$$('.req').forEach(a=>{
a.href=wa+'?text='+encodeURIComponent('السلام عليكم، أريد الاستفسار عن خدمة '+a.dataset.s+' في القصيم');
a.target='_blank';
a.rel='noopener';
});

$$('.mq-r').forEach(r=>{
r.innerHTML+=r.innerHTML;
});

$$('[data-ic]').forEach(e=>{e.innerHTML=ic(e.dataset.ic)});

const hd=$('#hd'),mb=$('#mb'),mp=$('#mp'),ov=$('#ov');
const setMenu=o=>{
mp.classList.toggle('open',o);
ov.classList.toggle('show',o);
mb.classList.toggle('x',o);
mb.setAttribute('aria-expanded',String(o));
document.body.classList.toggle('lock',o);
};
mb.addEventListener('click',()=>setMenu(!mp.classList.contains('open')));
ov.addEventListener('click',()=>setMenu(false));
$$('a.ml',mp).forEach(a=>a.addEventListener('click',()=>setMenu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
const onScroll=()=>hd.classList.toggle('sc',scrollY>20);
onScroll();
addEventListener('scroll',onScroll,{passive:true});

const mlinks=$$('a.ml',mp),dlinks=$$('a',$('#dots'));
const spy=new IntersectionObserver(es=>{
es.forEach(en=>{
if(en.isIntersecting){
const h='#'+en.target.id;
mlinks.forEach(a=>a.classList.toggle('on',a.getAttribute('href')===h));
dlinks.forEach(a=>a.classList.toggle('on',a.getAttribute('href')===h));
}
});
},{rootMargin:'-45% 0px -50% 0px'});
$$('main section').forEach(s=>spy.observe(s));

const bars=$('#bars');
if(bars){
const bo=new IntersectionObserver(es=>{
es.forEach(en=>{
if(en.isIntersecting){bars.classList.add('on');bo.disconnect()}
});
},{threshold:.2});
bo.observe(bars);
}

const rv=new IntersectionObserver(es=>{
es.forEach(en=>{
if(en.isIntersecting){
const t=en.target;
t.classList.add('in');
rv.unobserve(t);
setTimeout(()=>t.classList.remove('rev','in'),1900);
}
});
},{threshold:.1});
$$('.rev').forEach(el=>rv.observe(el));

$$('.fq-i button').forEach(b=>{
b.addEventListener('click',()=>{
const it=b.parentElement,p=b.nextElementSibling,open=it.classList.contains('open');
$$('.fq-i.open').forEach(o=>{
o.classList.remove('open');
o.lastElementChild.style.maxHeight=null;
o.firstElementChild.setAttribute('aria-expanded','false');
});
if(!open){
it.classList.add('open');
p.style.maxHeight=p.scrollHeight+'px';
b.setAttribute('aria-expanded','true');
}
});
});
})();