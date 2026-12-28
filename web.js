// Menu dien thoai, loc cong trinh, form lien he.
const D=document,$=(s,g=D)=>g.querySelector(s),$$=(s,g=D)=>[...g.querySelectorAll(s)];
D.documentElement.classList.add('js');
if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&'IntersectionObserver'in window){const o=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('ra');o.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});const ng=D.documentElement.classList.contains('lat')&&innerWidth<=600;$$('main section:not(.dau,.bia,.dct)>*'+(ng?'':',.luoi>*')).forEach(e=>{if(e.getBoundingClientRect().top>innerHeight*.9){e.classList.add('an');o.observe(e)}})}
const mn=$('header details');mn.addEventListener('click',e=>{if(e.target===mn||e.target.closest('a'))mn.open=false});mn.addEventListener('toggle',()=>D.body.classList.toggle('mo',mn.open));
addEventListener('keydown',e=>{if(e.key==='Escape'){mn.open=false;if(D.activeElement.closest('header nav'))D.activeElement.blur()}});
const tb=$('.tab [aria-current]');if(tb)tb.parentNode.scrollLeft=tb.offsetLeft-tb.parentNode.offsetLeft-24;
const da=$('.dau');
if(da){const hn=new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Ho_Chi_Minh'}),xem=new URLSearchParams(location.search).get('xem');   // su kien: dung ngay thi hien, ?xem=ma de xem truoc
$$('figure[data-k]',da).forEach(f=>{const s=f.dataset,ok=xem?s.k===xem:hn>=s.tu&&hn<=s.den;$$(`[data-k="${s.k}"]`,da).forEach(e=>{if(!ok)e.remove();else if(!e.matches('.loi'))e.hidden=false})});
const A=$$('figure',da),T=$$('.tct>*',da),V=$$('.vach button',da),tinh=matchMedia('(prefers-reduced-motion:reduce)').matches;let k=0,h,x0;
const sang=n=>{k=(n+A.length)%A.length;[A,T,V].forEach(l=>l.forEach((e,i)=>e.classList.toggle('nay',i===k)));const s=A[k].dataset;da.classList.toggle('sukien',!!s.k);da.classList.toggle('poster','poster' in s);da.classList.toggle('mau',!!s.phu);for(const v of ['phu','dai'])s[v]?da.style.setProperty('--'+v,s[v]):da.style.removeProperty('--'+v);$$('.loi.sk',da).forEach(e=>e.hidden=e.dataset.k!==s.k);hen()},hen=()=>{clearTimeout(h);if(!tinh&&!D.hidden)h=setTimeout(()=>sang(k+1),6000)};
V.forEach((b,i)=>b.onclick=()=>sang(i));D.addEventListener('visibilitychange',hen);
const g=$('.trinh',da);['pointerenter','focusin'].forEach(e=>g.addEventListener(e,()=>clearTimeout(h)));['pointerleave','focusout'].forEach(e=>g.addEventListener(e,hen));
da.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});da.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)sang(k+(d<0?1:-1))},{passive:true});sang(0)}
const nut=$$('.loc button');
function loc(n){nut.forEach(b=>b.setAttribute('aria-pressed',b.dataset.n===n));$$('.luoi .ct').forEach(c=>c.hidden=n!==''&&c.dataset.n!==n)}
nut.forEach(b=>b.onclick=()=>loc(b.dataset.n));
if(nut.length){const h=()=>{const m=/^#n(\d)$/.exec(location.hash);if(m)loc(m[1])};h();addEventListener('hashchange',h)}
const f=$('form.hn');
if(f){const bao=(t,ok)=>{const p=$('.hl',f);p.textContent=t;p.classList.toggle('ok',!!ok)};
f.onsubmit=async e=>{e.preventDefault();const s=f.sdt.value.replace(/\D/g,''),thieu=!f.ten.value.trim()?f.ten:!/^(0|84)\d{8,10}$/.test(s)?f.sdt:null;
[f.ten,f.sdt].forEach(i=>i.toggleAttribute('aria-invalid',i===thieu));
if(thieu){bao(thieu===f.ten?'Quý vị vui lòng cho biết họ tên.':'Số điện thoại chưa đúng, Quý vị kiểm tra lại giúp.');thieu.focus();return}
if(!f.dataset.gui){bao('Đây là bản xem thử, lời nhắn chưa được gửi đi.',1);return}
const b=$('button',f);b.disabled=true;bao('');
const d=new FormData(f);d.set('nhan',(d.get('nhan')+'\n\n(Khách gửi từ trang axavn.com)').trim());
try{const r=await fetch(f.dataset.gui,{method:'POST',body:new URLSearchParams(d),signal:AbortSignal.timeout(25000)});if(!(await r.json()).ok)throw 0;f.reset();bao('Đã nhận lời nhắn. AXAVN sẽ liên hệ lại với Quý vị.',1)}catch{bao('Chưa gửi được. Quý vị thử lại, hoặc gọi '+$('.cuoi .hot').textContent+'.')}
b.disabled=false}}
// dien thoai: phan dai hon man hinh co them diem dung o cuoi (.cao), vuot nhanh khong bo sot noi dung
if(document.documentElement.classList.contains('lat')){const P=[...document.querySelectorAll('main>section')],r=new ResizeObserver(()=>P.forEach(e=>{const n=e.nextElementSibling,t=e.previousElementSibling?.matches('.bia,.tab')?e.offsetTop-66:0;e.classList.toggle('cao',!e.matches('.bia,.dau,.da3')&&!n?.matches('.da3,.so')&&e.offsetHeight+t>screen.height*.98)}));P.forEach(e=>r.observe(e))}
// dem luot xem, chi chay tren trang that
if(/^(www\.)?axavn\.com$/.test(location.hostname)){const L=window.dataLayer=window.dataLayer||[];function gtag(){L.push(arguments)}
gtag('js',new Date);gtag('config','G-ZJMD0Z75XW',{allow_google_signals:false,allow_ad_personalization_signals:false});
const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=G-ZJMD0Z75XW';document.head.append(s)}
