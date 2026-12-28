// Menu dien thoai, loc cong trinh, form lien he.
const D=document,$=(s,g=D)=>g.querySelector(s),$$=(s,g=D)=>[...g.querySelectorAll(s)];
D.documentElement.classList.add('js');
if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&'IntersectionObserver'in window){const o=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('ra');o.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});const ng=D.documentElement.classList.contains('lat')&&innerWidth<=600;$$('main section:not(.dau,.bia,.dct)>*'+(ng?'':',.luoi>*')).forEach(e=>{if(e.getBoundingClientRect().top>innerHeight*.9){e.classList.add('an');o.observe(e)}})}
const mn=$('header details');mn.addEventListener('click',e=>{if(e.target===mn||e.target.closest('a'))mn.open=false});mn.addEventListener('toggle',()=>D.body.classList.toggle('mo',mn.open));
// dien thoai: vuot xuong thi an thanh tren cung, vuot len thi hien lai (.giau trong kieu.css)
{const g=D.documentElement;let y0=scrollY;addEventListener('scroll',()=>{const y=Math.max(0,Math.min(scrollY,g.scrollHeight-innerHeight)),d=y-y0;if(y<90||mn.open)g.classList.remove('giau');else if(Math.abs(d)<8)return;else g.classList.toggle('giau',d>0);y0=y},{passive:true})}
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
if(f){const hs=f.matches('.hs'),nut=$('button[type=submit]',f),chu=nut.textContent,tep=[];
const bao=(t,ok)=>{const p=$('.hl',f);p.textContent=t;p.classList.toggle('ok',!!ok)};
const goi=()=>$('.cuoi .hot').textContent;
if(hs){const o=$('.tha',f),i=$('input',o),ds=$('.tep',f),MB=n=>n<1e5?Math.ceil(n/1024)+' KB':(n/1048576).toFixed(1).replace('.',',')+' MB';
const ve=()=>ds.replaceChildren(...tep.map((x,k)=>{const l=D.createElement('li'),b=D.createElement('span'),m=D.createElement('small'),c=D.createElement('button');b.textContent=x.name;m.textContent=MB(x.size);c.type='button';c.textContent='Xóa';c.setAttribute('aria-label','Xóa '+x.name);c.onclick=()=>{tep.splice(k,1);bao('');ve();i.focus()};l.append(b,m,c);return l}));
i.onchange=()=>{let e='';for(const x of i.files){if(tep.some(y=>y.name===x.name&&y.size===x.size))continue;
if(!/\.(pdf|docx?|jpe?g|png)$/i.test(x.name))e='Chỉ nhận tệp PDF, Word hoặc ảnh JPG, PNG.';else if(!x.size)e='Tệp '+x.name+' đang trống.';else if(tep.length>4)e='Tối đa 5 tệp.';else if(tep.reduce((n,y)=>n+y.size,x.size)>15*1048576)e='Tổng dung lượng tối đa 15 MB.';else tep.push(x)}
i.value='';o.classList.remove('keo');bao(e);ve()};
f.addEventListener('reset',()=>{tep.length=0;ve()});
// tha lech ra ngoai o thi trinh duyet khong mo tep de mat trang
for(const n of ['dragover','drop'])addEventListener(n,e=>{o.classList.toggle('keo',n==='dragover'&&e.target===i);if(e.target!==i)e.preventDefault()});
i.ondragleave=()=>o.classList.remove('keo')}
const doc=x=>new Promise((ok,loi)=>{const r=new FileReader;r.onload=()=>ok({ten:x.name,b64:r.result.split(',')[1]});r.onerror=loi;r.readAsDataURL(x)});
f.onsubmit=async e=>{e.preventDefault();const s=f.sdt.value.replace(/\D/g,''),
loi=!f.ten.value.trim()?[f.ten,hs?'Bạn vui lòng cho biết họ tên.':'Quý vị vui lòng cho biết họ tên.']:!/^(0|84)\d{8,10}$/.test(s)?[f.sdt,'Số điện thoại chưa đúng, '+(hs?'bạn':'Quý vị')+' kiểm tra lại giúp.']
:hs&&f.email.value&&!f.email.checkValidity()?[f.email,'Email chưa đúng, bạn kiểm tra lại giúp.']:hs&&!f.vt.value?[f.vt[0],'Bạn vui lòng chọn vị trí ứng tuyển.']:hs&&!tep.length?[$('#tep'),'Bạn vui lòng thêm hồ sơ.']:null;
for(const i of [f.ten,f.sdt,f.email])i?.toggleAttribute('aria-invalid',i===loi?.[0]);
if(loi){bao(loi[1]);loi[0].focus();return}
if(!f.dataset.gui){bao('Đây là bản xem thử, '+(hs?'hồ sơ':'lời nhắn')+' chưa được gửi đi.',1);return}
nut.disabled=true;nut.textContent='Đang gửi...';bao('');
try{const d=new FormData(f);let body;
if(hs)body=JSON.stringify({...Object.fromEntries(['web','ten','sdt','email','vt'].map(k=>[k,d.get(k)||''])),tep:await Promise.all(tep.map(doc))});
else{d.set('nhan',(d.get('nhan')+'\n\n(Khách gửi từ trang axavn.com)').trim());body=new URLSearchParams(d)}
const r=await fetch(f.dataset.gui,{method:'POST',body,signal:AbortSignal.timeout(hs?120000:25000)});if(!(await r.json()).ok)throw 0;
f.reset();bao(hs?'Đã nhận hồ sơ. AXAVN sẽ liên hệ lại với bạn.':'Đã nhận lời nhắn. AXAVN sẽ liên hệ lại với Quý vị.',1)}
catch{bao(hs?'Chưa gửi được. Bạn thử lại, hoặc gửi qua email tuyendung@axavn.com.':'Chưa gửi được. Quý vị thử lại, hoặc gọi '+goi()+'.')}
nut.disabled=false;nut.textContent=chu}}
// dien thoai: phan dai hon man hinh co them diem dung o cuoi (.cao), vuot nhanh khong bo sot noi dung
if(document.documentElement.classList.contains('lat')){const P=[...document.querySelectorAll('main>section')],r=new ResizeObserver(()=>P.forEach(e=>{const n=e.nextElementSibling,t=e.previousElementSibling?.matches('.bia,.tab')?e.offsetTop-66:0;e.classList.toggle('cao',!e.matches('.bia,.dau,.da3')&&!n?.matches('.da3,.so')&&e.offsetHeight+t>screen.height*.98)}));P.forEach(e=>r.observe(e))}
// dem luot xem, chi chay tren trang that
if(/^(www\.)?axavn\.com$/.test(location.hostname)){const L=window.dataLayer=window.dataLayer||[];function gtag(){L.push(arguments)}
gtag('js',new Date);gtag('config','G-ZJMD0Z75XW',{allow_google_signals:false,allow_ad_personalization_signals:false});
const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=G-ZJMD0Z75XW';document.head.append(s)}
