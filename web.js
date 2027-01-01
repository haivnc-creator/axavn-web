// Menu dien thoai, loc cong trinh, form lien he.
const D=document,$=(s,g=D)=>g.querySelector(s),$$=(s,g=D)=>[...g.querySelectorAll(s)];
D.documentElement.classList.add('js');
if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&'IntersectionObserver'in window){const o=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('ra');o.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});const ng=D.documentElement.classList.contains('lat')&&innerWidth<=600;$$('main section:not(.dau,.bia,.dct,.kp)>*'+(ng?'':',.luoi>*')).forEach(e=>{if(e.getBoundingClientRect().top>innerHeight*.9){e.classList.add('an');o.observe(e)}})}
const mn=$('header details');mn.addEventListener('click',e=>{if(e.target===mn||e.target.closest('a'))mn.open=false});mn.addEventListener('toggle',()=>D.body.classList.toggle('mo',mn.open));
addEventListener('keydown',e=>{if(e.key==='Escape'){mn.open=false;if(D.activeElement.closest('header nav'))D.activeElement.blur()}});
const tb=$('.tab [aria-current]');if(tb)tb.parentNode.scrollLeft=tb.offsetLeft-tb.parentNode.offsetLeft-24;
const da=$('.dau');
if(da){const hn=new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Ho_Chi_Minh'}),xem=new URLSearchParams(location.search).get('xem');   // su kien: dung ngay thi hien, ?xem=ma de xem truoc
$$('template[data-s]',da).forEach(t=>{const s=t.dataset;(xem?s.s===xem:hn>=s.tu&&hn<=s.den)?t.replaceWith(t.content):t.remove()});
const A=$$('figure',da),T=$$('.tct>*',da),V=$$('.vach button',da),tinh=matchMedia('(prefers-reduced-motion:reduce)').matches;let k=0,h,g1,x0;
// chi tai anh dang hien; anh ke tiep tai truoc luc toi luot it giay, anh chua toi luot thi chua tai
const mo=i=>{const f=A[i],m=$('img',f);f.classList.add('gan');m.loading='eager';return m.complete&&m.naturalWidth?null:Promise.race([m.decode().catch(()=>{}),new Promise(r=>setTimeout(r,2500))])};
const sang=async(n,dau)=>{const i=k=(n+A.length)%A.length;clearTimeout(h);clearTimeout(g1);if(dau)$('img',A[i]).fetchPriority='high';const c=mo(i);if(!dau&&c){await c;if(i!==k)return}A[i].offsetWidth;[A,T,V].forEach(l=>l.forEach((e,i)=>e.classList.toggle('nay',i===k)));const s=A[k].dataset;da.classList.toggle('sukien',!!s.k);da.classList.toggle('poster','poster' in s);da.classList.toggle('mau',!!s.phu);for(const v of ['phu','dai'])s[v]?da.style.setProperty('--'+v,s[v]):da.style.removeProperty('--'+v);$$('.loi.sk',da).forEach(e=>e.hidden=e.dataset.k!==s.k);hen()},hen=()=>{clearTimeout(h);clearTimeout(g1);if(!tinh&&!D.hidden){g1=setTimeout(()=>mo((k+1)%A.length),2500);h=setTimeout(()=>sang(k+1),6000)}};
V.forEach((b,i)=>b.onclick=()=>sang(i));D.addEventListener('visibilitychange',hen);
const g=$('.trinh',da);['pointerenter','focusin'].forEach(e=>g.addEventListener(e,()=>clearTimeout(h)));['pointerleave','focusout'].forEach(e=>g.addEventListener(e,hen));
da.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});da.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)sang(k+(d<0?1:-1))},{passive:true});sang(0,true)}
const cl=$('.cl');if(cl){addEventListener('click',e=>{if(!cl.contains(e.target))cl.open=false});addEventListener('keydown',e=>{if(e.key==='Escape'&&cl.open){cl.open=false;$('summary',cl).focus()}})}
const nut=$$('.loc button');
function loc(n){nut.forEach(b=>b.setAttribute('aria-pressed',b.dataset.n===n));$$('.luoi .ct').forEach(c=>c.hidden=n!==''&&c.dataset.n!==n)}
nut.forEach(b=>b.onclick=()=>loc(b.dataset.n));
if(nut.length){const h=()=>{const m=/^#n(\d)$/.exec(location.hash);if(m)loc(m[1])};h();addEventListener('hashchange',h)}
// dot tuyen dung het han nop thi tu an
const hnay=new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Ho_Chi_Minh'});$$('[data-han]').forEach(e=>{if(hnay>e.dataset.han)e.remove()});
{const h=$('.het');if(h&&!$('.dot'))h.content?h.replaceWith(h.content):h.hidden=false}
// bam vao anh cong trinh, anh bai viet: mo anh lon, co nut anh truoc, anh sau; phim mui ten, vuot ngang, Esc hoac nut quay lai de dong
{const L=$$(':is(.to,.doi,.mot,.gal,.bai,.dai,.giua) img').filter(m=>m.closest('figure')&&!m.closest('a,.canh')&&!m.dataset.ma);
if(L.length){let h,i=0,x0,y0;
const ve=()=>{const m=L[i],o=D.createElement('img');o.sizes='100vw';o.srcset=m.srcset;o.src=m.src;o.alt=m.alt;o.width=m.getAttribute('width');o.height=m.getAttribute('height');$('img',h).replaceWith(o);$('.ct1',h).textContent=$('figcaption',m.closest('figure'))?.textContent||m.alt;$('.so1',h).textContent=L.length>1?i+1+' / '+L.length:'';
if(L.length>1)[i+1,i-1].forEach(k=>{const t=L[(k+L.length)%L.length],p=new Image;p.sizes='100vw';p.srcset=t.srcset;p.src=t.src})};
const di=n=>{if(L.length<2)return;i=(i+n+L.length)%L.length;ve()};
const nut=(c,t,d)=>`<button type="button" class="${c}" aria-label="${t}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg></button>`;
const tao=()=>{h=D.createElement('dialog');h.className='xa';h.setAttribute('aria-label','Xem ảnh');
h.innerHTML='<img alt="">'+(L.length>1?nut('tr','Ảnh trước','M15 5l-7 7 7 7')+nut('sa','Ảnh sau','M9 5l7 7-7 7'):'')+nut('do','Đóng ảnh','M6 6l12 12M18 6L6 18')+'<p aria-live="polite"><span class="ct1"></span><span class="so1"></span></p>';D.body.append(h);
if(L.length>1){$('.tr',h).onclick=()=>di(-1);$('.sa',h).onclick=()=>di(1)}
$('.do',h).onclick=()=>h.close();h.onclick=e=>{if(e.target===h)h.close()};
h.onkeydown=e=>{const n={ArrowLeft:-1,ArrowRight:1}[e.key];if(n){e.preventDefault();di(n)}};
h.ontouchstart=e=>{x0=e.touches.length>1?null:e.touches[0].clientX;y0=e.touches[0].clientY};
h.ontouchend=e=>{if(x0==null||(window.visualViewport?.scale||1)>1.05)return;const t=e.changedTouches[0],a=t.clientX-x0,b=t.clientY-y0;if(Math.abs(a)>50&&Math.abs(a)>Math.abs(b))di(a<0?1:-1)};
h.onclose=()=>{D.documentElement.classList.remove('khoa');if(history.state?.xa)history.back();L[i].focus({preventScroll:true});L[i].scrollIntoView({block:'nearest'})};
addEventListener('popstate',()=>{if(h.open)h.close()})};
const mo=n=>{if(!h)tao();i=n;ve();history.pushState({xa:1},'');D.documentElement.classList.add('khoa');h.showModal()};
L.forEach((m,n)=>{m.classList.add('xem');m.tabIndex=0;m.setAttribute('role','button');m.setAttribute('aria-label','Xem ảnh lớn'+(m.alt?': '+m.alt:''));m.onclick=()=>mo(n);m.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();mo(n)}}})}}
// video: bam vao anh bia moi nap trinh phat YouTube
$$('.phim a').forEach(a=>a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();const i=D.createElement('iframe');i.src='https://www.youtube-nocookie.com/embed/'+a.dataset.v+'?autoplay=1&rel=0&playsinline=1';i.title=a.getAttribute('aria-label');i.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';i.allowFullscreen=true;i.referrerPolicy='strict-origin-when-cross-origin';a.replaceWith(i);i.focus()}));
const f=$('form.hn');
if(!f)$$('a[href="#nop"]').forEach(e=>e.remove());
if(f){const hs=f.matches('.hs'),dt=f.matches('.ht'),qv=hs&&!dt?'bạn':'Quý vị',Qv=hs&&!dt?'Bạn':'Quý vị',nut=$('button[type=submit]',f),chu=nut.textContent,tep=[];
const bao=(t,ok)=>{const p=$('.hl',f);p.textContent=t;p.classList.toggle('ok',!!ok)};
const goi=()=>$('.cuoi .hot').textContent;
// gui xong: hop thong bao giua man hinh, cau dau lam tieu de. Loi thi van bao ngay tren nut de sua
const hopXong=s=>{const m=/^(.*?)[.!]\s+(.+)$/s.exec(s),h=D.createElement('dialog'),b=D.createElement('button');h.className='xong';h.setAttribute('aria-labelledby','xong-t');h.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.500 4.500 4.500L19 7.500"/></svg><h2 id="xong-t"></h2><p></p>';$('h2',h).textContent=m?m[1]:s;m?$('p',h).textContent=m[2]:$('p',h).remove();b.type='button';b.className='nut vien';b.textContent='Đóng';b.onclick=()=>h.close();h.append(b);h.onclick=e=>{if(e.target===h)h.close()};h.onclose=()=>h.remove();D.body.append(h);h.showModal()};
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
loi=dt&&!f.donvi.value.trim()?[f.donvi,'Quý vị vui lòng cho biết tên đơn vị.']:!f.ten.value.trim()?[f.ten,Qv+' vui lòng cho biết '+(dt?'người liên hệ.':'họ tên.')]:!/^(0|84)\d{8,10}$/.test(s)?[f.sdt,'Số điện thoại chưa đúng, '+qv+' kiểm tra lại giúp.']
:hs&&f.email.value&&!f.email.checkValidity()?[f.email,'Email chưa đúng, '+qv+' kiểm tra lại giúp.']:hs&&!f.vt.value?[f.vt[0],Qv+' vui lòng chọn '+(dt?'lĩnh vực hợp tác.':'vị trí ứng tuyển.')]:hs&&!dt&&!tep.length?[$('#tep'),'Bạn vui lòng thêm hồ sơ.']:null;
for(const i of [f.donvi,f.ten,f.sdt,f.email])i?.toggleAttribute('aria-invalid',i===loi?.[0]);
if(loi){bao(loi[1]);loi[0].focus();return}
if(!f.dataset.gui){bao('Đây là bản xem thử, '+(hs?'hồ sơ':'lời nhắn')+' chưa được gửi đi.',1);return}
nut.disabled=true;nut.textContent='Đang gửi...';bao('');
try{const d=new FormData(f);let body;
if(hs)body=JSON.stringify({...Object.fromEntries(['web','ten','sdt','email','vt','gt',...dt?['donvi','mst','kv']:[]].map(k=>[k,d.get(k)||''])),...dt&&{kieu:'doi-tac'},tep:await Promise.all(tep.map(doc))});
else{d.set('nguon','axavn.com');d.set('nhan',(d.get('nhan')+'\n\n(Khách gửi từ trang axavn.com)').trim());body=new URLSearchParams(d)}
const r=await fetch(f.dataset.gui,{method:'POST',body,signal:AbortSignal.timeout(hs?120000:25000)});if(!(await r.json()).ok)throw 0;
f.reset();hopXong(f.dataset.xong)}
catch{bao(hs?'Chưa gửi được. '+Qv+' thử lại, hoặc gửi qua email '+(f.dataset.thu||$('.nop a[href^=mailto]').textContent)+'.':'Chưa gửi được. Quý vị thử lại, hoặc gọi '+goi()+'.')}
nut.disabled=false;nut.textContent=chu}}
// dien thoai: phan dai hon man hinh co them diem dung o cuoi (.cao), vuot nhanh khong bo sot noi dung
if(document.documentElement.classList.contains('lat')){const P=[...document.querySelectorAll('main>section')],r=new ResizeObserver(()=>P.forEach(e=>{const n=e.nextElementSibling,t=e.previousElementSibling?.matches('.bia,.tab')?e.offsetTop-66:0;e.classList.toggle('cao',!e.matches('.bia,.dau,.da3')&&!n?.matches('.da3,.so')&&e.offsetHeight+t>screen.height*.98)}));P.forEach(e=>r.observe(e))}
// Tim kiem: doc chinh cac trang trong sitemap.xml khi mo lan dau, nen noi dung moi dang la tim duoc ngay. Go co dau hay khong dau deu ra.
{const GOC=(D.currentScript?.src||location.href).replace(/[^/]*$/,''),NS='http://www.w3.org/2000/svg',
el=(t,a={},...c)=>{const e=D.createElement(t);for(const k in a)k in e&&k!=='list'?e[k]=a[k]:e.setAttribute(k,a[k]);e.append(...c);return e},
kinh=()=>{const v=D.createElementNS(NS,'svg'),p=D.createElementNS(NS,'path');v.setAttribute('viewBox','0 0 24 24');v.setAttribute('aria-hidden','true');p.setAttribute('d','M10.500 17.500a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM15.600 15.600 21 21');v.append(p);return v},
gon=s=>s.normalize('NFC').toLowerCase().replace(/đ/g,'d').replace(/[-–_]/g,' ').replace(/[^\x00-\x7f]/g,c=>c.normalize('NFD')[0]),chu=e=>(e?.textContent||'').normalize('NFC').replace(/\s+/g,' ').trim(),
LOAI=[['du-an/','Công trình'],['tin-tuc/','Tin tức'],['tuyen-dung/','Tuyển dụng']],nay=new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Ho_Chi_Minh'});
let kho,hop,o,kq,lan=0;
const nap=()=>kho??=fetch(GOC+'sitemap.xml').then(r=>{if(!r.ok)throw 0;return r.text()}).then(async x=>{const ds=[...x.matchAll(/<loc>[^<]*?\/\/[^/<]+\/([^<]*)<\/loc>/g)].map(m=>m[1]||'index.html').filter(u=>u!=='404.html');
return(await Promise.all(ds.map(async u=>{try{const r=await fetch(GOC+u);if(!r.ok)return;const d=new DOMParser().parseFromString(await r.text(),'text/html'),m=d.querySelector('main'),h=d.querySelector('[data-han]');if(u.startsWith('tuyen-dung/')&&h&&h.dataset.han<nay)return;
const ten=u==='index.html'?'Trang chủ':chu(m.querySelector('h1')),dan=chu(m.querySelector('h1~.dan,.dan'));m.querySelectorAll('svg,nav,form,script,h1,.moi,.loc,figure').forEach(e=>e.remove());if(u.includes('/'))m.querySelectorAll('.luoi').forEach(e=>(e.closest('section')||e).remove());m.querySelectorAll('p,li,dt,dd,h2,h3,td,th,div,small,time').forEach(e=>e.append(' '));const than=chu(m);
return{u,ten,dan,than,loai:(LOAI.find(l=>u.startsWith(l[0]))||[,'Trang'])[1],t:gon(ten),d:gon(dan),b:gon(than)}}catch{}}))).filter(Boolean)}).catch(e=>{kho=null;throw e});
// chu khop in dam, cat quanh cho khop dau tien
const dam=(s,tu)=>{const g=gon(s),v=[];for(const w of tu)for(let i=g.indexOf(w);i>=0;i=g.indexOf(w,i+w.length))if(!i||!/[a-z0-9]/.test(g[i-1]))v.push([i,i+w.length]);v.sort((a,b)=>a[0]-b[0]);const r=[];let k=0;for(const [a,b] of v){if(a<k)continue;r.push(s.slice(k,a),el('b',{},s.slice(a,b)));k=b}r.push(s.slice(k));return r},
doan=(x,tu)=>{if(!x.than||tu.every(w=>co(x.t,w)||co(x.d,w)))return x.dan;const i=Math.max(0,vt(x.b,tu.find(w=>co(x.b,w)&&!co(x.t,w))||tu[0])),a=i<50?0:x.than.lastIndexOf(' ',i-40)+1,c=x.than.slice(a,a+130);return(a?'… ':'')+c.slice(0,a+130<x.than.length?c.lastIndexOf(' '):130)+(a+130<x.than.length?' …':'')},
vt=(s,w)=>{for(let i=s.indexOf(w);i>=0;i=s.indexOf(w,i+1))if(!i||!/[a-z0-9]/.test(s[i-1]))return i;return-1},co=(s,w)=>vt(s,w)>=0,
tim=(l,q)=>{const Q=gon(q).trim().replace(/\s+/g,' '),tu=[...new Set(Q.split(/[^a-z0-9]+/).filter(Boolean))],G=q.normalize('NFC').toLowerCase().trim();if(!tu.length)return[[],tu];const r=l.map(x=>{let n=0;for(const w of tu){const y=co(x.t,w)?10:co(x.d,w)?4:co(x.b,w)?1:0;if(!y)return;n+=y}if(co(x.t,Q))n+=30;else if(co(x.d,Q))n+=12;else if(co(x.b,Q))n+=6;if((x.ten+' '+x.dan+' '+x.than).toLowerCase().includes(G))n+=8;return[n,x,co(x.t,Q)||co(x.d,Q)||co(x.b,Q)]}).filter(Boolean).sort((a,b)=>b[0]-a[0]),c=r.some(x=>x[2]);/* co trang chua dung ca cum thi bo cac trang chi trung tung chu roi */return[r.filter(x=>!c||x[2]).map(x=>x[1]),c?[Q]:tu]},
dong=(x,tu)=>el('a',{href:GOC+x.u},el('span',{className:'lo'},x.loai),el('strong',{},...dam(x.ten,tu)),...(()=>{const t=doan(x,tu);return t?[el('p',{},...dam(t,tu))]:[]})());
const ve=async()=>{const q=o.value.trim(),n=++lan;if(!q){kq.replaceChildren(el('p',{className:'gy'},'Gợi ý'),el('div',{className:'the'},...['Biệt thự','Khách sạn','Nhà xưởng','Chứng chỉ năng lực','Tuyển dụng'].map(t=>el('button',{type:'button',onclick(){o.value=t;ve();o.focus()}},t))));return}
const cho=setTimeout(()=>{if(n===lan)kq.replaceChildren(el('p',{className:'gy'},'Đang tìm…'))},150);let l;try{l=await nap()}catch{clearTimeout(cho);if(n===lan)kq.replaceChildren(el('p',{className:'gy'},'Chưa tìm được, Quý vị kiểm tra kết nối rồi thử lại.'));return}clearTimeout(cho);if(n!==lan)return;const [r,tu]=tim(l,q);
kq.replaceChildren(...r.length?[el('p',{className:'gy',role:'status'},r.length+' kết quả'),...r.slice(0,20).map(x=>dong(x,tu))]:[el('p',{className:'gy',role:'status'},'Không có kết quả cho “'+q+'”.'),el('p',{},'Quý vị thử từ khác, hoặc ',el('a',{className:'lk',href:GOC+'lien-he.html'},'liên hệ AXAVN'),' để được trả lời trực tiếp.')]);kq.scrollTop=0};
const mo=()=>{mn.open=false;if(!hop){o=el('input',{type:'search',placeholder:'Tìm công trình, tin tức, năng lực…','aria-label':'Tìm trên axavn.com',autocomplete:'off',spellcheck:false,maxLength:80,enterKeyHint:'search'});kq=el('div',{className:'kq'});
hop=el('dialog',{className:'tk','aria-label':'Tìm kiếm'},el('form',{onsubmit(e){e.preventDefault();ve().then(()=>$('a',kq)?.click())}},kinh(),o,el('button',{type:'button',className:'dg','aria-label':'Đóng tìm kiếm',onclick(){hop.close()}})),kq);let h;o.oninput=()=>{clearTimeout(h);h=setTimeout(ve,90)};
hop.onclick=e=>{if(e.target===hop||e.target.closest('.kq a'))hop.close()};hop.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();hop.close();return}if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return;const l=[o,...$$('.kq a,.kq button',hop)],i=l.indexOf(D.activeElement)+(e.key==='ArrowDown'?1:-1);e.preventDefault();l[Math.max(0,Math.min(l.length-1,i))].focus()};D.body.append(hop)}
hop.showModal();o.select();ve();nap().catch(()=>{})};
$('header details').before(el('button',{type:'button',className:'tim','aria-label':'Tìm kiếm',title:'Tìm kiếm',onclick:mo},kinh()));const ho=$('header .ho');if(ho)ho.before($('header .tim'))}
// Thanh Goi, Zalo o day man hinh dien thoai: so lay tu chan trang. An khi con o man dau, khi thay form hoac chan trang (da co san cach lien he)
{const h=$('.cuoi .hot'),z=$('.mxh a[aria-label=Zalo]');if(h&&'IntersectionObserver'in window){const l=(u,t,i)=>{const a=D.createElement('a');a.href=u;if(i){i=i.cloneNode(true);i.removeAttribute('role');i.removeAttribute('aria-label');i.setAttribute('aria-hidden','true');a.append(i)}a.append(t);return a},t=D.createElement('nav');t.className='goi';t.setAttribute('aria-label','Liên hệ nhanh');t.append(l(h.href,'Gọi '+h.textContent,$('.cuoi svg[aria-label="Điện thoại"]')));if(z){const i=$('.cuoi svg[aria-label="Điện thoại"]').cloneNode(true);$('path',i).setAttribute('d','M12 3.500c5 0 9 3.500 9 8s-4 8-9 8c-1.200 0-2.300-.2-3.300-.5L4 20.500l1.200-3.700A7.600 7.600 0 0 1 3 11.500c0-4.500 4-8 9-8ZM9.300 8.700h5.400l-5.400 5.800h5.400');t.append(l(z.href,'Nhắn Zalo',i))}t.inert=true;D.body.append(t);
const thay=new Set,xet=()=>{const m=scrollY>innerHeight*.35&&!thay.size;t.classList.toggle('mo',m);t.inert=!m},o=new IntersectionObserver(l=>{l.forEach(e=>thay[e.isIntersecting?'add':'delete'](e.target));xet()},{rootMargin:'0px 0px -52px 0px'});$$('.cuoi,form.hn').forEach(e=>o.observe(e));addEventListener('scroll',xet,{passive:true})}}
// dem luot xem, chi chay tren trang that
if(/^(www\.)?axavn\.com$/.test(location.hostname)){const L=window.dataLayer=window.dataLayer||[];function gtag(){L.push(arguments)}
gtag('js',new Date);gtag('config','G-ZJMD0Z75XW',{allow_google_signals:false,allow_ad_personalization_signals:false});
const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=G-ZJMD0Z75XW';document.head.append(s)}
