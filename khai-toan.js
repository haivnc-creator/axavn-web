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
/* mo hinh phoi canh: x sang phai, y len cao, z ra phia truoc (mat tien z=0). Nha doi theo kieu, so tang, dien tich, mong, ham, mai, muc dau tu */
let KHOA='';
// cay va bui ve san mot lan: tan la gom nhieu chum nho, phia nang sang hon
const CAY=(()=>{const q=v=>+v.toFixed(1),chum=(tam,r,k,mau)=>mau.map(([f,dx,dy,m],j)=>`<path fill="${f}" d="${tam.flatMap(([cx,cy,a,b],u)=>Array.from({length:k},(_,i)=>{const g=i*2.4+j*1.3+u,e=Math.sqrt((i+.6)/k)*m,R=r*(1-.16*((i*7+j)%4)),X=cx+Math.cos(g)*a*e+dx,Y=cy+Math.sin(g)*b*e+dy;return`M${q(X-R)} ${q(Y)}a${q(R)} ${q(R*.8)} ${(i*37)%90} 1 0 ${q(2*R)} 0a${q(R)} ${q(R*.8)} ${(i*37)%90} 1 0 ${q(-2*R)} 0`})).join('')}"/>`).join(''),
than='<path d="M0 0Q-1-20-2-32Q-6-46-15-58M-1.500-30Q3-46 1-72M-1-26Q6-42 16-60M-8-47L-10-66M8-46L9-66" fill="none" stroke="#5f5347" stroke-width="1.500" stroke-linecap="round"/>',tan=[[0,-80,15,11],[-15,-66,14,10],[15,-68,15,11],[1,-60,19,9]];
return `<g id="c1">${than}${chum(tan,3.3,24,[['#3f5a49',1,2,1],['#5b7a60',0,0,.96],['#7f9c78',-1.500,-2,.8],['#a9bf97',-3,-4,.52]])}</g><g id="c2">${than}${chum(tan,3.6,20,[['#7d9488',1,1.500,1],['#98ac9d',-1,-1,.9],['#b7c6b6',-3,-3.500,.6]])}</g><g id="b1">${chum([[-8,-5,9,4],[3,-7,10,5.500],[13,-4.500,8,4]],2.3,18,[['#38513f',.6,1,1],['#57765a',0,0,.92],['#829e77',-.8,-1.400,.72],['#abc096',-1.600,-2.600,.42]])}</g><g id="r1">${chum([[0,-3,12,2.300],[-6,0,4,3],[7,.5,4,3.500]],1.5,12,[['#446049',.3,.4,1],['#6c8c66',0,-.3,.85],['#a3ba8c',-.5,-1,.5]])}</g><g id="co1" fill="none" stroke-linecap="round" stroke-width=".8">${['#6f8a5f','#93aa78','#b9c594'].map((m,j)=>`<path stroke="${m}" d="${Array.from({length:9},(_,i)=>{const a=(i-4)*1.1+j*.4;return`M${q(a*.5)} 0Q${q(a*.8)} ${q(-7-j)} ${q(a*2.3)} ${q(-12-((i*5+j*3)%5))}`}).join('')}"/>`).join('')}</g>`})();
function ve(){const n=S.st,K=chon.kieu,mu=chon.muc,tho=mu===0,sang=mu===3,go=mu>=2,h=58,t=[],W=Math.min(K===2?330:K===1?270:210,(K===2?270:K===1?220:150)+S.dt*.3),x=-W/2,D=W*(K===0?.92:.6),
day=chon.ham===2?52:chon.ham===1?26:0,nang=chon.ham===1?28:0,cao=nang+n*h,cY=Math.max(40,cao*.3),sn=.47,cs=.883,xa=950+W+cao*1.3,
p=([a,b,c])=>{const k=xa/(xa-a*sn-c*cs);return[(a*cs-c*sn)*k,-(b-cY)*k-cY]},so=v=>+v.toFixed(1),net=(l,dong=1)=>'M'+l.map(q=>p(q).map(so).join(' ')).join('L')+(dong?'Z':''),
V=(l,f,e='')=>t.push(`<path d="${net(l)}" fill="${f}" ${e}/>`),G=(ds,f,e='')=>ds.length&&t.push(`<path d="${ds.map(l=>net(l)).join('')}" fill="${f}" ${e}/>`),L=(ds,f,r=.7,e='')=>ds.length&&t.push(`<path d="${ds.map(l=>net(l,0)).join('')}" fill="none" stroke="${f}" stroke-width="${r}" ${e}/>`),
qF=(a,b,w,c,z=0)=>[[a,b,z],[a+w,b,z],[a+w,b+c,z],[a,b+c,z]],qC=(z,b,d,c,a)=>[[a,b,z],[a,b,z-d],[a,b+c,z-d],[a,b+c,z]],qN=(a,z,w,d,b)=>[[a,b,z],[a+w,b,z],[a+w,b,z-d],[a,b,z-d]],
F=(a,b,w,c,z,f,e)=>V(qF(a,b,w,c,z),f,e),C=(z,b,d,c,a,f,e)=>V(qC(z,b,d,c,a),f,e),N=(a,z,w,d,b,f,e)=>V(qN(a,z,w,d,b),f,e),
// khoi hop: mat truoc, mat ben, mat tren; tran chi ve phan dua ra khoi tuong (tv truoc, pv ben phai)
B=(a,b,z,w,c,d,[f,s,u,o],tv=0,pv=0)=>{if(b>cY&&tv){if(pv)N(a+w-pv,z-tv,pv,d-tv,b,s);N(a,z,w,tv,b,u)}if(b+c<cY)N(a,z,w,d,b+c,o||f);C(z,b,d,c,a+w,s);F(a,b,w,c,z,f)},
BT=['#c3c6cb','#979ca5','#868b95','#d3d5d9'],SAN1=tho?BT:['#fbfbfa','#b5bece',go?'url(#tran)':'#a5afc0','#eceff3'],MONG=['#a9b4c8','#8592ab','#8592ab','#c3cbda'],
bong=(a,b,w,c,z=0,m=.16)=>{const d=c*1.9;F(a,b+c-d,w,d,z,'url(#bd)',`opacity="${so(Math.min(1,m*2.6))}"`)},
cua=(a,b,w,c,k,z=0)=>{if(tho){F(a,b,w,c,z,'#565b66');F(a,b+c-6,w,6,z,'#33363f','opacity=".5"');F(a,b,3,c,z,'#33363f','opacity=".4"');return}
 F(a-1.5,b-1.5,w+3,c+3,z,'#18233c');F(a,b,w,c,z,sang?'url(#den)':'url(#kinh)');if(go&&!sang)F(a,b,w,c*.88,z,'url(#am)');
 if(go&&w>34){F(a+w*.16,b,w*.68,c*.62,z,sang?'#fff3d6':'#ffe3b0',`opacity="${sang?.34:.16}"`);F(a+w*.2,b,w*.3,c*.2,z,'#3a3038','opacity=".42"');F(a+w*.2,b+c*.2,w*.05,c*.07,z,'#3a3038','opacity=".42"');F(a+w*.66,b,w*.03,c*.34,z,'#3a3038','opacity=".36"');F(a+w*.63,b+c*.34,w*.09,c*.07,z,'#fff2cf','opacity=".9"');G([.3,.44,.58].map(u=>qF(a+w*u,b+c*.8,w*.07,1.3,z)),'#fff6df','opacity=".95"')}
 if(mu>1){const l=[];for(const[u,v]of[[0,.13],[.89,.11]]){F(a+w*u,b,w*v,c,z,'#fff',`opacity="${sang?.5:.34}"`);for(let i=1;i<4;i++)l.push([[a+w*(u+v*i/4),b,z],[a+w*(u+v*i/4),b+c,z]])}L(l,'#8f97a8',.5,'opacity=".6"')}
 V([[a+w*.3,b,z],[a+w*.46,b,z],[a+w*.68,b+c,z],[a+w*.52,b+c,z]],'#fff','opacity=".13"');bong(a,b+c-5,w,5,z,.34);F(a,b,2.5,c,z,'#14213f','opacity=".28"');G(Array.from({length:k-1},(_,i)=>qF(a+w*(i+1)/k-.7,b,1.4,c,z)),'#18233c')},
lam=(a,b,w,c,z=0)=>{F(a,b,w,c,z,'#6b4a2d');const l=[],m=[];for(let i=0;i<w-1;i+=4.2){l.push(qF(a+i,b,Math.min(2.9,w-i),c,z));m.push(qF(a+i,b,.7,c,z))}G(l,'url(#go)');G(m,'#e6bf92','opacity=".6"')},
da=(a,b,w,c,z=0)=>{F(a,b,w,c,z,'url(#da)');const l=[];for(let i=0,j=0;i<c;i+=8,j++){l.push([[a,b+i,z],[a+w,b+i,z]]);for(let u=j%2?8:16;u<w;u+=16)l.push([[a+u,b+i,z],[a+u,b+Math.min(c,i+8),z]])}L(l,'#4d535f',.6)},
// gach xay cua phan tho: hang gach chay dung phoi canh ca hai mat
gach=(a,b,w,c,d)=>{C(0,b,d,c,a+w,'#a87660');F(a,b,w,c,0,'#cd967d');const l=[];for(let i=0,j=0;i<c;i+=5,j++){l.push([[a,b+i,0],[a+w,b+i,0],[a+w,b+i,-d]]);for(let u=j%2?6:12;u<w;u+=12)l.push([[a+u,b+i,0],[a+u,b+i+5,0]])}L(l,'#e6c3b1',.55,'opacity=".8"')},
tai=(q,s,k)=>{const[u,v]=p(q);t.push(`<g transform="translate(${so(u)} ${so(v)}) scale(${s})">${k}</g>`)},
cho=(id,q,s,e='')=>{const[u,v]=p(q);t.push(`<use href="#${id}" transform="translate(${so(u)} ${so(v)}) scale(${s})" ${e}/>`)},
cay=(q,s,nhat)=>{tai(q,s,'<ellipse cx="10" cy="0" rx="26" ry="3" fill="#14213f" opacity=".16" filter="url(#mo1)"/>');cho(nhat?'c2':'c1',q,s,nhat?'opacity=".8"':'')},bui=(q,s)=>cho('b1',q,s),ro=(q,s)=>cho('r1',q,s),
lc=(a,w,b,z)=>{F(a,b,w,16,z,'url(#lan)');C(z,b,z,16,a+w,'#9fb6d2','opacity=".45"');G([qF(a,b+16,w,1.500,z),qC(z,b+16,z,1.500,a+w)],'#26324f')};
const e=34,tr=x-118,ph=W+236,truoc=p([0,0,e])[1];
t.push(`<path d="M-1500 ${so(truoc)}H1500V460H-1500Z" fill="url(#dat)" data-dat=""/>`);
// duoi mat dat: ham, mong
if(day){C(0,-day,D,day,x+W,'#aeb7c8');F(x,-day,W,day,0,'#cdd4e0');F(x+5,-day+5,W-10,day-5,0,'url(#ham)');V([[x+5,-5,0],[x+W*.34,-day+5,0],[x+5,-day+5,0]],'#c3cbd9');G([2,3,4].map(i=>qF(x+W*i/5-2.500,-day+5,5,day-5)),'#b3bdce')}
{const m=-day;if(chon.mong===1){B(x-8,m-16,8,W+16,8,D+16,MONG);B(x-2,m-8,2,W+4,8,D+4,MONG)}else{const k=K?5:4,o=(a,z)=>{if(chon.mong===2){B(a-9,m-42,z+5,5,26,5,['#bcc5d5','#9ea9be','#9ea9be']);B(a+4,m-42,z+5,5,26,5,['#bcc5d5','#9ea9be','#9ea9be']);B(a-13,m-17,z+10,26,11,20,MONG);B(a-4,m-6,z+4,8,6,8,MONG)}else{B(a-11,m-17,z+9,22,6,18,MONG);B(a-4,m-11,z+4,8,11,8,MONG)}};
 for(const q of [.95,.5])o(x+W-10,-D*q);for(let i=0;i<k;i++)o(x+10+i*(W-20)/(k-1),0)}}
// khu dat
C(e,-6,D+90,6,tr+ph,'#bcc6d4');F(tr,-6,ph,6,e,'#cfd7e2');N(tr,e,ph,D+90,0,'#eceff3');
if(!tho){N(tr+5,e-5,104,D+78,0,'url(#co)');N(x+W+14,e-5,99,D+78,0,'url(#co)');if(go)for(let u=0;u<4;u++)N(x+W*.58+(K?0:W*.05),e-3-u*8,W*.32,6,.2,'#fbfbfa')}
if(S.san){N(x-12,e,W+24,e,0,'#d5dae2');const l=[];for(let i=0;i<=12;i++)l.push([[x-12+i*(W+24)/12,0,e],[x-12+i*(W+24)/12,0,0]]);for(const z of [12,23])l.push([[x-12,0,z],[x+W+12,0,z]]);L(l,'#b3bccb',.7)}
t.splice(1,0,`<ellipse data-dat="" cx="${so(p([0,0,-D/2])[0])}" cy="${so(-cao*.5)}" rx="${so(W*1.1+70)}" ry="${so(cao*.75+70)}" fill="url(#hao)"/>`);
{const u=Math.min(96,cao*.55);V([[x+W-4,0,2],[x+W+u,0,-u*.45],[x+W+u,0,-D-u*.3],[x+W-4,0,-D]],'#14213f','opacity=".2" filter="url(#mo)"');V([[x-4,0,7],[x+W+4,0,7],[x+W+4,0,-4],[x-4,0,-4]],'#14213f','opacity=".26" filter="url(#mo)"')}
cay([x-52,0,-D*.75],1.25,1);cay([x-88,0,-D*.2],1);cay([x+W+74,0,-D*.9],1.05,1);
// ban ham: be nha noi 28, cua xe, cua thoang
if(nang){B(x-1,0,1,W+2,nang,D+2,tho?BT:['#c9d0dc','#99a5b9','#99a5b9']);F(x+W*.06,0,W*.3,nang-5,1,'#3b4457');if(!tho)L([5,10,15,20].map(u=>[[x+W*.06,u,1],[x+W*.36,u,1]]),'#66718a',.8);bong(x+W*.06,nang-9,W*.3,4,1,.4)}
const [cx,cw,sx,sw]=[[.64,.28,.42,.15],[.4,.16,.66,.25],[.42,.1,.6,.32]][K];if(nang)cua(x+W*sx,8,W*sw,11,K?3:2,1);
// cac tang
const vay=go?['url(#tg)','#bcc5d3','#a5afc0']:0;
const thut=i=>K===2&&i===n-1&&n>1?W*.24:0,bc=20;
for(let i=0;i<n;i++){const X=x+thut(i),w=W-thut(i),b=nang+i*h,o=K===2?12:5;
 if(i&&K!==1){B(x-o,b-5,bc,W+o+(K===2?12:3),6,D+bc,SAN1,bc,o);if(!tho)bong(x,b-5-9,W,9,0,.17)}
 if(tho){gach(X,b,w,h,D);for(const[a,d]of[[X,0],[X+w/3-3,0],[X+w*2/3-3,0],[X+w-6,0]])F(a,b,6,h,d,BT[0]);G([0,.5,.96].map(q=>qC(-D*q,b,6,h,X+w)),BT[1]);F(X,b+h-7,w,7,0,BT[0]);C(0,b+h-7,D,7,X+w,BT[1])}
 else{C(0,b,D,h,X+w,'url(#tb)');F(X,b,w,h,0,go?'url(#am2)':'url(#tg)');L([.25,.5,.75].map(q=>[[X+w,b,-D*q],[X+w,b+h,-D*q]]),'#98a4b9',.5,'opacity=".7"');if(go&&!i)C(0,b,D,h,X+w,'url(#dh)','opacity=".55"');L([[[X+w,b+.5,0],[X+w,b+.5,-D]]],'#8e9ab0',.8);if(i||K)for(const q of K?[.2,.6]:[.3,.68]){V(qC(-D*q,b+16,D*(K?.2:.09),h-28,X+w),'#18233c');V(qC(-D*q-1.500,b+17.500,D*(K?.2:.09)-3,h-31,X+w),sang?'url(#den)':'url(#kinh)','opacity=".85"')}}
 if(K===0){if(i===0){if(go)lam(X+w*.06,b,w*.5,h-13);else{F(X+w*.06,b,w*.5,h-13,0,tho?'#565b66':'#66728a');if(!tho)L([6,12,18,24,30,36,42].map(u=>[[X+w*.06,b+u,0],[X+w*.56,b+u,0]]),'#4d5870',.9)}bong(X+w*.06,b+h-18,w*.5,5,0,.35);cua(X+w*.64,b,w*.28,h-13,2);if(sang)da(X+w*.575,b,w*.05,h)}
  else{const g=i%2;cua(X+(g?w*.07:w*.35),b+1,w*.58,h-13,3);if(!go&&!tho)cua(X+(g?w*.78:w*.08),b+14,w*.14,h-30,1);else if(sang)da(X+(g?w*.7:w*.06),b+1,w*.24,h-6);if(!tho)bong(X,b+h-20,w,15,0,.16);if(go)for(let u=0;u<3;u++)ro([X+(g?w*.12:w*.45)+u*w*.17,b+1,bc-4],.95);if(vay)B(X-5,b+1,bc,5,h-6,bc,['url(#tg)','#d8d3ca','#a5afc0']);if(!tho)lc(X,w,b+1,bc-1);if(go)lam(X+(g?w*.72:w*.02),b+1,w*.25,h-6,bc-2);if(vay)B(X+w,b+1,bc,5,h-6,bc,vay)}}
 else if(K===1){cua(X+w*.07,b+13,w*.25,h-27,2);if(go)lam(X+w*.4,b,w*.16,h-12);else F(X+w*.4,b,w*.16,h-12,0,tho?'#565b66':'#7d6a55');cua(X+w*.64,b+4,w*.29,h-18,3);if(sang)da(X,b,w*.045,h)}
 else if(i===0){cua(X+w*.07,b,w*.3,h-11,3);if(go)lam(X+w*.42,b,w*.1,h-9);else F(X+w*.42,b,w*.1,h-9,0,tho?'#565b66':'#7d6a55');cua(X+w*.57,b+1,w*.36,h-12,4);if(sang)da(X,b,w*.05,h)}
 else{cua(X+w*.07,b+1,w*.36,h-13,3);if(go)lam(X+w*.48,b+1,w*.12,h-6);cua(X+w*.65,b+1,w*.28,h-13,2);if(!tho)bong(X,b+h-18,w,13,0,.14);if(go)for(let u=0;u<(thut(i)?3:2);u++)ro([x+8+u*26,b+1,bc-5],1.15);if(vay){const k=X===x?0:4;B(X-5-k,b+1,bc-4,5,h-6,bc-4,['url(#tg)','#d8d3ca','#a5afc0'])}if(!tho)lc(x-10,W+20,b+1,bc-1);if(vay)B(x+W,b+1,bc-4,5,h-6,bc-4,vay)}
 if(!i&&nang)for(let j=3;j>=0;j--)B(x+W*cx-2,0,1+(4-j)*6,W*cw+4,nang*(j+1)/4,6,['#e3e7ed','#aab4c5','#aab4c5','#f6f7f9'])}
// mai
const X=x+thut(n-1),w=W-thut(n-1),y=cao,ld=K===0?16:14;
if(chon.mai===1){bong(X,y-14,w,11,0,tho?.1:.15);if(S.tum){const a=X+w*.4,u=w*.44,z=-D*.28;C(z,y+6,D*.45,36,a+u,tho?'#a87660':'url(#tb)');F(a,y+6,u,36,z,tho?'#cd967d':'url(#tg)');cua(a+u*.12,y+16,u*.5,19,2,z);B(a-5,y+42,z+9,u+10,5,D*.45+14,SAN1,9,5)}
 B(X-7,y-4,ld,w+12,6,D+ld+4,SAN1,ld,5);B(X-1,y+2,1,w+2,11,D+2,tho?BT:['#f7f7f4','#b0bacb','#a5afc0']);B(X-3,y+13,3,w+6,2.500,D+6,SAN1)}
else if(chon.mai===2){const o=15,c=Math.min(64,Math.min(w,D)*.44),a0=X-o,a1=X+w+o,z0=o,z1=-D-o,r=Math.min(a1-a0,z0-z1)/2,ngang=a1-a0>=z0-z1,m=(z0+z1)/2,q=(a0+a1)/2,d0=ngang?[a0+r,y+2+c,m]:[q,y+2+c,z0-r],d1=ngang?[a1-r,y+2+c,m]:[q,y+2+c,z1+r],A=[a0,y+2,z0],E=[a1,y+2,z0],H=[a1,y+2,z1];
 bong(X,y-15,w,12,0,.17);B(a0,y-2,z0,a1-a0,4,z0-z1,SAN1,o,o);if(S.tum)B(X+w*.3,y+c*.55,-D*.3,w*.1,c*.75,D*.12,['#f3f3f0','#b0bacb','#a5afc0']);
 const f=ngang?[A,E,d1,d0]:[A,E,d0,d0],s=ngang?[E,H,d1,d1]:[E,H,d1,d0],nz=(u,v,g)=>u.map((k,i)=>k+(v[i]-k)*g),hang=(l)=>Array.from({length:10},(_,i)=>[nz(l[0],l[3],(i+1)/11),nz(l[1],l[2],(i+1)/11)]);
 V(s,'url(#ngoi2)');L(hang(s),'#2c3448',.8,'opacity=".7"');V(f,'url(#ngoi)');L(hang(f),'#39435a',.9,'opacity=".8"');L([[E,ngang?d1:d0],[A,d0],[d0,d1]],'#8b96ad',1.6,'stroke-linecap="round"')}
// mai ton doc ve phia sau: mat tien cao, lung nha thap, nuoc do ra sau
else{const c=Math.min(25,D*.16),o=13,a0=X-o,a1=X+w+o,f=c/D,Y=z=>y+c+z*f,zs=-D-10;
 V([[X+w,y-.5,0],[X+w,y-.5,-D],[X+w,y,-D],[X+w,y+c,0]],tho?'#a87660':'url(#tb)');F(X,y-.5,w,c+.5,0,tho?'#cd967d':'#fff');
 if(S.tum)cua(X+w*.3,y+4,w*.4,c-12,4);if(tho)L([5,10,15,20].filter(u=>u<c).map(u=>[[X,y+u,0],[X+w,y+u,0]]),'#e6c3b1',.55);bong(X,y+c-9,w,9,0,.17);
 V([[a0,Y(o),o],[a1,Y(o),o],[a1,Y(0),0],[a0,Y(0),0]],go?'url(#tran)':'#8b97ad');V([[X+w,Y(0),0],[a1,Y(0),0],[a1,Y(zs),zs],[X+w,Y(zs),zs]],'#8b97ad');
 V([[a1,Y(o),o],[a1,Y(zs),zs],[a1,Y(zs)+5,zs],[a1,Y(o)+5,o]],'#5f6c88');F(a0,Y(o),a1-a0,5,o,'#8d9ab5');
 const l=[];for(let u=0;u<=a1-a0;u+=5)l.push([[a0+u,Y(o)+1.5,o],[a0+u,Y(o)+5,o]]);L(l,'#6d7b98',1.3)}
// cay bui, nguoi, cay truoc nha
if(!tho){for(const[a,s]of[[x-40,1.15],[x-16,.85],[x+W+28,1.05]])bui([a,0,5],s);for(const[a,s]of[[x-27,1],[x-60,.8],[x+W+12,.9],[x+W+50,1]])cho('co1',[a,0,12],s);if(go&&K)bui([x+W*.37,0,K===1?9:12],.7);if(go)for(const a of[x-8,x+W+40]){const[u,v]=p([a,0,22]);t.push(`<circle cx="${so(u)}" cy="${so(v-6)}" r="13" fill="url(#sden)"/><path d="M${so(u)} ${so(v)}v-6" stroke="#26324f" stroke-width="1.4"/><circle cx="${so(u)}" cy="${so(v-6.5)}" r="1.5" fill="#fff4d6"/>`)}}
tai([x+W*(nang?-.02:.93),0,30],1,'<ellipse cx="4" cy="0" rx="9" ry="1.500" fill="#14213f" opacity=".2"/><g fill="#3c4866" opacity=".85" transform="scale(.92)"><circle cy="-26.500" r="2.700"/><path d="M-3.600-20.500Q-3.400-23 0-23T3.600-20.500L3.200-11H2.300L1.900 0H.3L0-10-.4 0H-2L-2.300-11H-3.200Z"/></g>');
if(!tho)cay([x+W+92,0,8],.82);
const qd=[[X-16,y,16],[X+w+16,y,16]].map(q=>-p([q[0],y+(chon.mai===2?70:chon.mai===0?37:S.tum?50:18),q[2]])[1]),tren=Math.max(150,...qd)+6,d0=p([x,0,0])[0],d1=p([x+W,0,-D])[0],duoi=Math.max(40,-truoc*-1+10,p([0,-day-(chon.mong===2?44:18),8])[1]+6),rong=Math.max(400,d1-d0+190),trai=(d0+d1)/2-rong/2;
// chi hien dan khi doi hinh dang; keo dien tich thi doi muot, khong nhay
const kh=[n,...Object.values(chon),!!S.tum,!!S.san].join(),moi=kh!==KHOA;KHOA=kh;const gr=(id,a,b,e='x2="0" y2="1"')=>`<linearGradient id="${id}" ${e}><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
$('#kt-ve').innerHTML=`<svg viewBox="${[trai,-tren,rong,tren+duoi].map(so).join(' ')}" preserveAspectRatio="xMidYMax meet" role="img" aria-label="Hình minh họa ngôi nhà ${n} tầng"><defs>${gr('kinh','#b4c9e2','#45597b','x2=".4" y2="1"')+gr('den','#ffe7b5','#dc9f55')+gr('tg','#ffffff','#f3f1ec')+gr('am2','#efe9df','#ddd4c6')+gr('dh','#7c8392','#5d6473')+gr('co','#aebf9f','#cfdac3')+gr('tb','#c9d1de','#a3aec2','x2="1" y2=".3"')+gr('go','#d3a878','#a97a4c')+gr('tran','#b98a5a','#94693f')+gr('da','#8a909c','#666c79')+gr('ham','#e3e8f0','#f6f8fb')+gr('ngoi','#6b7690','#4c566e')+gr('ngoi2','#4a546b','#38415a')}<linearGradient id="bd" x2="0" y2="1"><stop stop-color="#14213f" stop-opacity=".62"/><stop offset=".3" stop-color="#14213f" stop-opacity=".3"/><stop offset="1" stop-color="#14213f" stop-opacity="0"/></linearGradient><radialGradient id="hao"><stop stop-color="#fff"/><stop offset=".45" stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><radialGradient id="sden"><stop stop-color="#ffd993" stop-opacity=".75"/><stop offset="1" stop-color="#ffd993" stop-opacity="0"/></radialGradient><filter id="mo1" x="-30%" y="-150%" width="160%" height="400%"><feGaussianBlur stdDeviation="1.6"/></filter><linearGradient id="am" x2="0" y2="1"><stop stop-color="#ffcf8a" stop-opacity="0"/><stop offset="1" stop-color="#ffcf8a" stop-opacity=".85"/></linearGradient><linearGradient id="lan" x2=".7" y2="1"><stop stop-color="#e6f0fb" stop-opacity=".62"/><stop offset="1" stop-color="#b9cfe8" stop-opacity=".32"/></linearGradient><linearGradient id="dat" x2="0" y2="1"><stop stop-color="#d8dee8"/><stop offset=".24" stop-color="#eceff4" stop-opacity="0"/></linearGradient><filter id="mo" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="4"/></filter>${CAY}</defs><g${moi?' class="hien"':''}>${t.join('')}</g></svg>`}
tinh();
// thanh gia o day man hinh dien thoai: hien khi con so lon da cuon qua, an khi toi mau gui va chan trang
const thay=new Set;let qua=false;const d1=$('.kp-d'),xet=()=>{const m=qua&&!thay.size;d1.classList.toggle('mo',m);d1.inert=!m};new IntersectionObserver(l=>{const e=l[0];qua=!e.isIntersecting&&e.boundingClientRect.top<0;xet()}).observe($('.kp .gia'));
const o2=new IntersectionObserver(l=>{l.forEach(e=>thay[e.isIntersecting?'add':'delete'](e.target));xet()});o2.observe($('#gui-kt'));o2.observe($('.cuoi'));
// dang ky lich lam viec: dia chi, ngay, buoi ghep vao loi nhan, may chu khong phai doi
const fm=$('#gui-kt form');if(fm.ngay)fm.ngay.min=new Date(Date.now()+252e5).toISOString().slice(0,10);
fm.addEventListener('formdata',e=>{const d=e.formData,lay=k=>(d.get(k)||'').trim(),ng=lay('ngay').split('-').reverse().join('/'),x=[lay('dat')&&'Khu đất: '+lay('dat'),(ng||lay('buoi'))&&'Lịch làm việc: '+[ng,lay('buoi').toLowerCase()].filter(Boolean).join(', ')].filter(Boolean).join('\n');['dat','ngay','buoi'].forEach(k=>d.delete(k));d.set('nhan',[lay('nhan'),x,THU].filter(Boolean).join('\n\n'))})})();
