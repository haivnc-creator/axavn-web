/* Khai toan chi phi xay nha: gia va cach quy doi lay tu data-gia (sua trong iFlow, muc Khai toan). Tien = tong m2 quy doi x don gia, trieu dong.
   m2 san la dien tich that (cac tang, lung, tum, ham); phan quy doi cho mong, mai, san va ham sau ghi rieng, khong goi la m2 san */
(()=>{const goc=document.querySelector('.kp'),{gia:GI,he_so:HS,ghi_coc:GHIC,ghi_ham:GHIH}=JSON.parse(goc.dataset.gia),pt=k=>HS[k]/100,G={kieu:[['Nhà phố',1],['Nhà cấp 4',1],['Biệt thự',pt('biet_thu')]],mong:[['Đơn',pt('mong_don')],['Băng',pt('mong_bang')],['Đài cọc',pt('mong_coc')]],ham:[['Không',0],['Bán hầm',pt('ban_ham')],['Hầm sâu',pt('ham_sau')]],mai:[['Tôn',pt('mai_ton')],['Bằng',pt('mai_bang')],['Ngói',pt('mai_ngoi')]],duong:[['Xe tải vào được',0],['Kiệt nhỏ',HS.kiet]],
muc:[['Phần thô','tho'],['Cơ bản','co_ban'],['Khá','kha'],['Cao cấp','cao_cap']].map(([t,k])=>[t,GI[k].thap,GI[k].cao,GI[k].loi])},SAN=pt('san'),sach=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'),
chon={kieu:0,mong:1,ham:0,mai:1,duong:0,muc:2},S={dt:80,st:3,tum:0,san:0},GH={dt:[20,2000],tum:[0,500],san:[0,2000]},$=s=>document.querySelector(s),vn=(x,n=0)=>x.toLocaleString('vi-VN',{maximumFractionDigits:n,minimumFractionDigits:n}),
khoang=(a,b)=>{a=Math.round(a*100)/100;b=Math.round(b*100)/100;const n=Math.max(...[a,b].map(x=>(String(x).split('.')[1]||'').length));return vn(a,n)+' – '+vn(b,n)};
// bam mot ngoi nha o trang chu (?nha=...) thi mo san kieu nha do
const MO={'cap-4':[1,1,100],'biet-thu':[2,2,160]}[new URLSearchParams(location.search).get('nha')];if(MO){[chon.kieu,S.st,S.dt]=MO;chon.mai=2}
const o=(k,i,b)=>`<label><input type="radio" name="k-${k}" value="${i}"${b?' checked':''}>`;
for(const k in G){const f=$(`[data-k=${k}]`),h=G[k].map((x,i)=>o(k,i,i===chon[k])+(k==='muc'?`<span><b>${x[0]}</b><i>${khoang(x[1],x[2])} tr/m²</i></span>`:`<span>${x[0]}</span>`)+'</label>').join('');
 if(k==='muc'){f.innerHTML=h;f.insertAdjacentHTML('afterend','<p class="loi1"></p>')}else f.insertAdjacentHTML('beforeend',`<div class="doan1" role="group" aria-label="${f.textContent}">${h}</div>`);
 f.addEventListener('change',e=>{chon[k]=+e.target.value;if(k==='kieu'){const n=chon.kieu===1?1:S.st===1?2:S.st;tang(n)}tinh()})}
$('[data-k=st]').insertAdjacentHTML('beforeend','<div class="nac" role="group" aria-label="Số tầng">'+[1,2,3,4,5,6,7].map(i=>o('st',i,i===S.st)+`<span>${i}</span></label>`).join('')+'</div>');$('[data-k=st]').onchange=e=>{S.st=+e.target.value;if(chon.kieu===1&&S.st>1){chon.kieu=0;$('[name=k-kieu][value="0"]').checked=true}tinh()};
function tang(n){S.st=n;$(`[name=k-st][value="${n}"]`).checked=true}
for(const k in GH){const i=$('#'+k),r=$(`#${k}-k`),g=GH[k],to=()=>r.style.setProperty('--p',(r.value-r.min)/(r.max-r.min)*100+'%');r.value=i.value=S[k];to();r.oninput=()=>{S[k]=+r.value;i.value=S[k];to();tinh()};i.oninput=()=>{S[k]=Math.min(g[1],Math.max(g[0],parseInt(i.value.replace(/\D/g,''))||g[0]));r.value=S[k];to();tinh()};i.onblur=()=>{i.value=S[k]};i.onfocus=()=>i.select();
 i.parentNode.querySelectorAll('button').forEach(b=>{b.onclick=()=>{S[k]=Math.min(g[1],Math.max(g[0],S[k]+ +b.dataset.b));r.value=i.value=S[k];to();tinh()}})}
const tien=(a,b)=>{const r=x=>Math.round(x/10)*10;a=r(a);b=r(b);return b>=1000?(a>=1000?`${vn(a/1000,2)} – ${vn(b/1000,2)} tỷ`:`${vn(a)} tr – ${vn(b/1000,2)} tỷ`):`${vn(a)} – ${vn(b)} triệu`},MAU=['#0d1c41','#3a5590','#1d56c4','#7f9bd0','#b98d63','#a9b6cf'];
let THU='';
function tinh(){const coc=chon.mong===2,luu=[coc&&GHIC,chon.ham&&GHIH].filter(Boolean),{dt:d,st:n,tum,san}=S,hm=chon.ham?d:0,c=k=>G[k][chon[k]],m=c('muc'),h=c('kieu')[1],g1=m[1]*h+c('duong')[1],g2=m[2]*h+c('duong')[1];
const H=[[n>1?`${n} tầng`:'Tầng 1',d*n,d*n],[coc?'Đài cọc':'Móng '+c('mong')[0].toLowerCase(),d*c('mong')[1]],['Mái '+c('mai')[0].toLowerCase(),d*c('mai')[1]],[c('ham')[0],d*c('ham')[1],hm],['Lửng, tum',tum,tum],['Sân',san*SAN]].map((x,i)=>[x[0],x[1],MAU[i],x[2]]).filter(x=>x[1]),q=H.reduce((s,x)=>s+x[1],0),sanT=d*n+tum+hm,them=Math.round(q-sanT),T=tien(q*g1,q*g2);
document.querySelectorAll('.kp .tong').forEach(e=>{e.textContent=T});$('#kt-ten').textContent=`${c('kieu')[0]}${chon.kieu===1?'':` ${n} tầng`}, ${vn(sanT)} m² sàn, ${m[0].toLowerCase()}`;
const ma=[coc?'đài cọc':'móng',hm&&'hầm','mái',san&&'sân'].filter(Boolean).join(', '),dg=`Đơn giá ${khoang(g1,g2)} triệu/m², cộng ${vn(them)} m² quy đổi cho ${ma}.`;$('#kt-phu').innerHTML=`<b>${vn(sanT)} m² sàn xây dựng</b>${dg}`;document.querySelectorAll('.coc').forEach((e,i)=>{e.hidden=i?!chon.ham:!coc});$('.loi1').textContent=m[3];$('#kt-coc').innerHTML=luu.map(sach).join('<br>');
$('.kp .thanh').innerHTML=H.map(x=>`<i style="flex:${x[1]} 0 4px;background:${x[2]}"></i>`).join('');$('#kt-ct').innerHTML=H.map(x=>`<div><dt><i style="background:${x[2]}"></i>${x[0]}${x[3]?`, ${vn(x[3])} m²`:''}</dt><dd>${tien(x[1]*g1,x[1]*g2)}</dd></div>`).join('');
$('.tom').innerHTML=`${$('#kt-ten').textContent}<b>${T}</b>${luu.map(sach).join(' ')}`;ve();
// gui kem trong thu: cac lua chon va con so khach dang thay
THU=['Khái toán trên web:',$('#kt-ten').textContent,`Móng: ${c("mong")[0].toLowerCase()}, mái ${c('mai')[0].toLowerCase()}, hầm: ${c('ham')[0].toLowerCase()}, ${c('duong')[0].toLowerCase()}`,`Tầng 1: ${vn(d)} m², lửng, tum: ${vn(tum)} m², sân: ${vn(san)} m²`,`${vn(sanT)} m² sàn xây dựng. ${dg}`,'Chi phí: '+T].concat(luu).join('\n')}
/* mat dung ngoi nha: ve theo kieu nha, so tang, mong, ham, mai, muc dau tu */
function ve(){const n=S.st,K=chon.kieu,mu=chon.muc,tho=mu===0,sang=mu===3,go=mu>=2,t=[],W=Math.min(K===2?330:K===1?270:210,(K===2?270:K===1?220:150)+S.dt*.3),x=-W/2,h=58,
R=(a,b,c,e,f,z='')=>t.push(`<rect x="${a.toFixed(1)}" y="${b.toFixed(1)}" width="${Math.max(0,c).toFixed(1)}" height="${Math.max(0,e).toFixed(1)}" fill="${f}" ${z}/>`),P=(d,f,z='')=>t.push(`<path d="${d}" fill="${f}" ${z}/>`),
tg=tho?'url(#gach)':'#fff',san=tho?'#b4b8bf':'#dfe4ec',kinh=tho?'#565d6b':sang?'url(#den)':'url(#kinh)',kh=tho?'none':'stroke="#26324f" stroke-width="1.2"',
cua=(a,b,c,e,k)=>{R(a,b,c,e,kinh,kh);if(!tho){for(let i=1;i<k;i++)R(a+c*i/k-.6,b,1.2,e,'#26324f');P(`M${a+c*.08} ${b+e}L${a+c*.3} ${b}H${a+c*.42}L${a+c*.2} ${b+e}Z`,'#fff','opacity=".16"')}},
lam=(a,b,c,e)=>{R(a,b,c,e,'#9a7048');for(let i=0;i<c;i+=5)R(a+i,b,3,e,'#c39a6d')},da=(a,b,c,e)=>{R(a,b,c,e,'#8b8f99');for(let i=0,j=0;i<e;i+=8,j++){R(a,b+i,c,.7,'#73777f');for(let u=j%2?9:18;u<c;u+=18)R(a+u,b+i,.7,Math.min(8,e-i),'#73777f')}},
lc=(a,b,c)=>{R(a,b-15,c,15,'#c9d9ef','opacity=".55"');R(a,b-16,c,1.6,'#26324f')},
cay=(a,b,s,f='#8fa58e')=>t.push(`<g transform="translate(${a} ${b}) scale(${s})"><path d="M-1.600 0L-.8-44H.8L1.600 0Z" fill="#6d5c4b"/><path d="M0-25L-11-46M0-30L10-50" stroke="#6d5c4b" stroke-width="1.300"/><circle cx="-11" cy="-55" r="17" fill="${f}"/><circle cx="12" cy="-58" r="18" fill="${f}"/><circle cx="0" cy="-74" r="18" fill="${f}"/><circle cx="5" cy="-66" r="12" fill="#fff" opacity=".1"/></g>`),
bui=(a,b,s)=>t.push(`<g transform="translate(${a} ${b}) scale(${s})" fill="#7c957c"><circle cx="0" cy="-6" r="8"/><circle cx="11" cy="-8" r="10"/><circle cx="23" cy="-5" r="7"/></g>`);
// nen dat, bong do
const day=chon.ham===2?50:chon.ham===1?24:0,nang=chon.ham===1?28:0;   // ban ham: nua noi nua chim, nha nang len 28
P(`M-1500 0H1500V400H-1500Z`,'url(#dat)');
cay(x-58,0,1.25,'#a3b5a2');cay(-x+66,0,1.05,'#a3b5a2');if(K)cay(-x+112,0,.8,'#b5c3b4');
t.push(`<ellipse cx="14" cy="2" rx="${W*.62}" ry="5" fill="#0d1c41" opacity=".14"/>`);
// ham va mong nam duoi mat dat
if(day){R(x,0,W,day,'#c6ccd8');R(x+6,5,W-12,day-10,'#eef1f6');P(`M${x+6} 5L${x+W*.34} ${day-5}H${x+6}Z`,'#d5dae4');for(let i=2;i<5;i++)R(x+W*i/5-2,5,4,day-10,'#b3bac9')}
const mc='#98a3ba';if(chon.mong===1)R(x-8,day,W+16,9,mc);else for(let i=0,k=K?5:4;i<k;i++){const a=x+14+i*(W-28)/(k-1);if(chon.mong===2){R(a-8.500,day+10,5,24,'#b3bac9');R(a+3.500,day+10,5,24,'#b3bac9');R(a-13,day,26,11,mc)}else{R(a-10,day,20,6,mc);R(a-4,day-0,8,3,mc)}}
// phan noi cua ban ham: be nha, cua xe xuong ham, cua so thoang, bac cap len cua chinh
if(nang){R(x,-nang,W,nang+1,tho?'#b4b8bf':'#c3cad7');R(x+W*.06,-nang+6,W*.3,nang-5,'#565d6b');if(!tho)for(let u=10;u<nang-4;u+=5)R(x+W*.06,-nang+u,W*.3,.8,'#757d8e');const [cx,cw,sx,sw]=[[.64,.28,.42,.15],[.4,.16,.66,.25],[.42,.1,.6,.32]][K];cua(x+W*sx,-nang+8,W*sw,10,K?3:2);for(let i=0;i<4;i++)R(x+W*cx-i*3,-nang+i*7,W*cw+i*6,nang-i*7,i%2?'#dfe4ec':'#eef1f6')}
// cac tang
let y=-nang;const thut=i=>K===2&&i===n-1&&n>1?W*.24:0;
for(let i=0;i<n;i++){const a=thut(i),X=x+a,w=W-a,T=y-h;R(X,T,w,h,tg,tho?'stroke="#9aa0ab"':'');if(!tho)R(X,T,w,7,'#0d1c41','opacity=".07"');
 if(K===0){if(i===0){if(go)lam(X+w*.06,T+12,w*.5,h-12);else R(X+w*.06,T+12,w*.5,h-12,tho?'#565d6b':'#6f7a90');if(!tho&&!go)for(let u=18;u<h;u+=7)R(X+w*.06,T+u,w*.5,1,'#5d6880');cua(X+w*.64,T+12,w*.28,h-12,2);if(sang)da(X+w*.57,T,w*.06,h)}
  else{const g=i%2;cua(X+(g?w*.1:w*.34),T+12,w*.56,h-16,3);if(go)lam(X+(g?w*.72:w*.08),T+7,w*.2,h-11);else if(!tho)R(X+(g?w*.76:w*.1),T+18,w*.12,h-32,'url(#kinh)',kh);R(X-7,y-4,w+14,6,san);if(!tho)lc(X-5,y-4,w+10);if(go&&!tho)bui(X+(g?w*.72:w*.06),y-4,.6)}}
 else if(K===1){cua(X+w*.07,T+14,w*.25,h-28,2);if(go)lam(X+w*.4,T+10,w*.16,h-10);else R(X+w*.4,T+10,w*.16,h-10,tho?'#565d6b':'#8a745c');cua(X+w*.64,T+14,w*.29,h-18,3);if(sang)da(X,T,w*.045,h);R(X+w*.36,y-4,w*.24,4,san)}
 else{if(i===0){cua(X+w*.07,T+10,w*.3,h-10,3);if(go)lam(X+w*.42,T+8,w*.1,h-8);else R(X+w*.42,T+8,w*.1,h-8,tho?'#565d6b':'#8a745c');cua(X+w*.57,T+10,w*.36,h-14,4);if(sang)da(X,T,w*.05,h)}
  else{cua(X+w*.08,T+12,w*.36,h-16,3);if(go)lam(X+w*.48,T+6,w*.12,h-10);cua(X+w*.64,T+12,w*.28,h-16,2);R(x-10,y-4,W+20,7,san);if(!tho)lc(x-8,y-4,W+16);if(a&&go)bui(x+4,y-4,.9)}}
 if(tho)for(let u=0;u<=3;u++)R(X+u*(w-5)/3,T,5,h,'#a7acb5');y=T}
// tum, mai
const a=thut(n-1),X=x+a,w=W-a;
if(chon.mai===1){if(S.tum){const tw=w*.42;R(X+w*.5,y-34,tw,34,tg,tho?'stroke="#9aa0ab"':'');cua(X+w*.56,y-24,tw*.5,18,2);R(X+w*.5-5,y-39,tw+10,6,san)}R(X-3,y-13,w+6,11,tg,tho?'stroke="#9aa0ab"':'');R(X-9,y-3,w+18,7,san);R(X-5,y-15,w+10,3,san)}
else if(chon.mai===2){const c=Math.min(54,w*.2);P(`M${X-16} ${y+3}L${X+w*.2} ${y-c}H${X+w*.8}L${X+w+16} ${y+3}Z`,'url(#ngoi)');P(`M${X+w*.2} ${y-c}H${X+w*.8}`,'none','stroke="#3a4257" stroke-width="3" stroke-linecap="round"');R(X-16,y+2,w+32,4,san);if(S.tum)R(X+w*.62,y-c*.86,w*.1,c*.42,kinh,kh)}
else{P(`M${X-14} ${y-4}L${X+w+14} ${y-22}V${y-16}L${X-14} ${y+3}Z`,'#8594b3');P(`M${X} ${y-2}L${X+w} ${y-19}V${y+1}H${X}Z`,tg);if(S.tum)cua(X+w*.55,y-11,w*.2,8,2)}
// san truoc
if(S.san){R(x-90,-2,W+180,5,'#cfd5df');for(let i=0;i<9;i++)R(x-90+i*(W+180)/9,-2,1,5,'#b3bac9')}if(!tho){bui(x-32,0,1.1);bui(-x+8,0,1)}
t.push(`<g transform="translate(${-x+36} 0)" fill="#4b5670"><circle cx="0" cy="-27" r="3"/><path d="M-3.500-23H3.500L3-10 2 0H.4L0-10-.4 0H-2L-3-10Z"/></g>`);
const caoT=Math.max(210,nang+n*h+(chon.mai===2?62:S.tum?46:28)),duoi=Math.max(48,day+(chon.mong===2?38:18)),rong=Math.max(400,W+170);
$('#kt-ve').innerHTML=`<svg viewBox="${-rong/2} ${-caoT} ${rong} ${caoT+duoi}" preserveAspectRatio="xMidYMax meet" role="img" aria-label="Hình minh họa ngôi nhà ${n} tầng"><defs><linearGradient id="kinh" x2=".6" y2="1"><stop stop-color="#d9e5f4"/><stop offset="1" stop-color="#8fa9cc"/></linearGradient><linearGradient id="den" x2="0" y2="1"><stop stop-color="#ffe9bd"/><stop offset="1" stop-color="#e9bd7c"/></linearGradient><linearGradient id="dat" x2="0" y2="1"><stop stop-color="#dde2ea"/><stop offset=".22" stop-color="#eceff4" stop-opacity="0"/></linearGradient><pattern id="gach" width="14" height="8" patternUnits="userSpaceOnUse"><rect width="14" height="8" fill="#cf9f86"/><path d="M0 0H14M0 4H14M3 0V4M10 4V8" stroke="#e3c3b2" stroke-width=".8"/></pattern><pattern id="ngoi" width="9" height="7" patternUnits="userSpaceOnUse"><rect width="9" height="7" fill="#59627a"/><path d="M0 7Q4.500 3 9 7" fill="none" stroke="#3f475c" stroke-width="1"/></pattern></defs><g class="hien">${t.join('')}</g></svg>`}
tinh();
// thanh gia o day man hinh dien thoai: hien khi con so lon da cuon qua, an khi toi mau gui va chan trang
const thay=new Set;let qua=false;const d1=$('.kp-d'),xet=()=>{const m=qua&&!thay.size;d1.classList.toggle('mo',m);d1.inert=!m};new IntersectionObserver(l=>{const e=l[0];qua=!e.isIntersecting&&e.boundingClientRect.top<0;xet()}).observe($('.kp .gia'));
const o2=new IntersectionObserver(l=>{l.forEach(e=>thay[e.isIntersecting?'add':'delete'](e.target));xet()});o2.observe($('#gui-kt'));o2.observe($('.cuoi'));
$('#gui-kt form').addEventListener('formdata',e=>e.formData.set('nhan',(e.formData.get('nhan').trim()+'\n\n'+THU).trim()))})();
