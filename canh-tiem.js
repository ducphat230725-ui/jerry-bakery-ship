/* Cảnh tiệm Jerry kể chuyện – dùng chung Ship/Bếp/Bán hàng */
// ===== Cảnh tiệm Jerry – viewBox 390 x 112 =====
// canhJerry(buoi, {tt, mua, dip})
//   buoi: sang|trua|chieu|toi   tt (trời): quang|amu|gio|mua|tuyet
//   mua (mùa): xuan|ha|thu|dong  dip: ''|noel|tet|qk
const BANG={
  sang:{t1:'#8EC3CF',t2:'#F2E4C8',doi:'#9DBF9C',xa1:'#AE8C72',xa2:'#8C7A62',cx:'#E4C068',tuong:'#EAB98E',tuong2:'#D69F70',mai:'#7B4430',ksang:0,cuaso:'#6E4232',duong:'#BC8F64',le:'#C9A07A',mt:'#FFE6A6',mtq:'#FFF1C9',chu:'#3E2216',bong:'rgba(255,255,255,.55)',may:1,sao:0},
  trua:{t1:'#5EAFD8',t2:'#E4F1EA',doi:'#8CC08A',xa1:'#B09888',xa2:'#8D8460',cx:'#E9C877',tuong:'#F2C99D',tuong2:'#E0A877',mai:'#8B4D32',ksang:0,cuaso:'#6E4232',duong:'#C49E72',le:'#D3B08A',mt:'#FFE9A8',mtq:'#FFF6D8',chu:'#3E2216',bong:'rgba(255,255,255,.6)',may:1,sao:0},
  chieu:{t1:'#D98D60',t2:'#F7D7A2',doi:'#B07A58',xa1:'#A57E5C',xa2:'#82543C',cx:'#EDC274',tuong:'#DBA170',tuong2:'#C48354',mai:'#5E3223',ksang:0,cuaso:'#6A3E2E',duong:'#875B40',le:'#9C6E50',mt:'#FFE6A6',mtq:'#FFF1C9',chu:'#FFF8EE',bong:'rgba(90,40,20,.55)',may:0,sao:0},
  toi:{t1:'#231A2C',t2:'#B87048',doi:'#4B2E36',xa1:'#6E4430',xa2:'#3C2620',cx:'#E8B65E',tuong:'#8A5238',tuong2:'#6E3E2B',mai:'#3B1F18',ksang:1,cuaso:'#FFD46A',duong:'#3A241C',le:'#4E3328',mt:'#FFE9A8',mtq:'#FFE9A8',chu:'#FFF6EC',bong:'rgba(0,0,0,.45)',may:0,sao:1}
};
// bầu trời khi âm u / mưa / tuyết
const TROI_XAM={sang:['#A9BCC6','#EDE3CF'],trua:['#9CB6C6','#E2EBEC'],chieu:['#B48A7C','#EDC29C'],toi:['#1E1A28','#45344A']};
const MAU_MAY={sang:['#FFFFFF','#DCE5EB'],trua:['#FFFFFF','#E1ECF4'],chieu:['#FFE6CE','#E9A98C'],toi:['#5E4E66','#3A2E44']};
const MAU_MAY_XAM={sang:['#E4E8EA','#B9C3C8'],trua:['#EEF2F4','#C2CDD3'],chieu:['#E8CDBA','#B98E7C'],toi:['#4A3E52','#2C2434']};
function veMay(x,y,k,buoi,xam,cls,tre){
  const [m1,m2]=(xam?MAU_MAY_XAM:MAU_MAY)[buoi];
  return `<g class="may ${cls||''}" style="animation-delay:${tre||0}s"><g transform="translate(${x} ${y}) scale(${k})">
   <path d="M-22 6 Q-24 -1 -16 -2 Q-15 -10 -6 -9 Q-2 -17 7 -14 Q14 -16 16 -8 Q24 -8 23 0 Q26 6 18 6Z" fill="${m2}"/>
   <path d="M-20 4 Q-21 -1 -15 -1.4 Q-14 -8.6 -6 -7.6 Q-2 -15 6.6 -12.4 Q13 -14 14.6 -6.6 Q21 -6.6 20.6 -.4 Q18 2 10 1.6 Q0 3.4 -10 2.4 Q-17 3.6 -20 4Z" fill="${m1}"/>
   ${buoi==='toi'?`<path d="M-6 -9 Q-2 -16.6 7 -14" stroke="#B9A8C8" stroke-width=".8" fill="none" opacity=".6"/>`:''}</g></g>`;
}
const SAN={xuan:1,ha:1,thu:1,dong:1};

function cayMua(mua,P,x,tt){
  // cây cạnh tiệm, gốc tại (x,104)
  const than=`<path d="M${x} 104 C${x-1} 92 ${x+1} 84 ${x-1} 74 M${x-0.5} 86 L${x-7} 79 M${x} 81 L${x+7} 73" stroke="#6B4630" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  let tan='';
  const la=(c,r,dx,dy,o=1)=>`<circle cx="${x+dx}" cy="${74+dy}" r="${r}" fill="${c}" opacity="${o}"/>`;
  if(mua==='xuan') tan=la('#8CC86A',10,0,-4)+la('#A4D67C',8,-8,2)+la('#7AB85C',8,8,0)+la('#B7E08E',6,2,-11)+
     [[-4,-8],[5,-6],[-9,0],[8,4],[0,2],[3,-12]].map(([a,b])=>`<circle cx="${x+a}" cy="${74+b}" r="1.3" fill="#F7B9C8"/>`).join('');
  else if(mua==='ha') tan=la('#4E9A4E',11,0,-4)+la('#5CA956',9,-9,2)+la('#3F8A45',9,9,1)+la('#6BB25E',7,2,-12);
  else if(mua==='thu') tan=la('#D9A13A',10,0,-4)+la('#E7B64C',8,-8,2)+la('#C9822E',8,8,0)+la('#EFC76A',6,2,-11);
  else tan=`<path d="M${x-1} 74 L${x-6} 64 M${x-1} 74 L${x+4} 63 M${x-7} 79 L${x-12} 73 M${x+7} 73 L${x+12} 67 M${x+4} 63 L${x+7} 59 M${x-6} 64 L${x-9} 59" stroke="#6B4630" stroke-width="1.4" fill="none" stroke-linecap="round"/>`+
     [[-6,-11],[6,-12],[11,-7]].map(([a,b])=>`<circle cx="${x+a}" cy="${74+b}" r="1.6" fill="#B98A4E"/>`).join('');
  const lac=tt==='gio'?'cay-gio':'cay-em';
  return `<g class="${lac}" style="transform-origin:${x}px 104px">${than}${tan}</g>`;
}

function canhJerry(buoi,ctx){
  ctx=ctx||{};const tt=ctx.tt||'quang',mua=ctx.mua||'dong',dip=ctx.dip||'';
  const P=BANG[buoi];
  const xam=(tt==='amu'||tt==='mua'||tt==='tuyet');
  const t1=xam?TROI_XAM[buoi][0]:P.t1, t2=xam?TROI_XAM[buoi][1]:P.t2;
  const id='c'+buoi+tt;
  let s=`<svg class="canh tt-${tt}" viewBox="0 0 390 112" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
  <defs>
   <linearGradient id="${id}t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t1}"/><stop offset="1" stop-color="${t2}"/></linearGradient>
   <radialGradient id="${id}q"><stop offset="0" stop-color="${P.mtq}" stop-opacity=".55"/><stop offset="1" stop-color="${P.mtq}" stop-opacity="0"/></radialGradient>
   <radialGradient id="${id}d"><stop offset="0" stop-color="#FFE08A" stop-opacity=".55"/><stop offset="1" stop-color="#FFE08A" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="390" height="112" fill="url(#${id}t)"/>`;
  // sao (đêm quang)
  if(P.sao&&(!xam))[[22,10],[58,24],[96,8],[132,30],[176,12],[214,6],[248,16],[322,40],[378,52],[150,46],[70,44]].forEach(([x,y],i)=>
    s+=`<circle class="sao" style="animation-delay:${(i*.37)%3}s" cx="${x}" cy="${y}" r="${i%3?0.8:1.2}" fill="#FFF3DA"/>`);
  // mặt trời / trăng
  if(!xam) s+=`<g class="mt"><circle cx="352" cy="27" r="24" fill="url(#${id}q)"/></g><circle cx="352" cy="27" r="10.5" fill="${P.mt}"/>`;
  else s+=`<circle cx="352" cy="27" r="10.5" fill="${P.mt}" opacity=".28"/>`;
  s+=`<g id="lopTroi"></g>`;
  // mây (tránh che mặt trời/trăng ở góc phải)
  if(tt==='amu'||tt==='mua'||tt==='tuyet') s+=veMay(60,16,1.3,buoi,1,'',0)+veMay(170,10,1.1,buoi,1,'may2',0)+veMay(262,18,1.2,buoi,1,'',0)+veMay(330,40,.55,buoi,1,'may2',0);
  else if(tt==='gio') s+=veMay(70,16,.9,buoi,0,'nhanh',0)+veMay(190,9,.75,buoi,0,'nhanh may2',0)+veMay(285,22,.8,buoi,0,'nhanh',0)+veMay(332,40,.42,buoi,0,'nhanh may2',0);
  else if(P.may) s+=veMay(110,16,.55,buoi,0,'',0)+veMay(236,9,.42,buoi,0,'may2',0);
  else if(buoi==='chieu') s+=veMay(140,14,.5,buoi,0,'',0)+veMay(300,44,.36,buoi,0,'may2',0);
  // đồi
  s+=`<path d="M0 104 V80 Q90 52 190 76 T390 70 V104Z" fill="${P.doi}" ${xam?'opacity=".8"':''}/>`;
  // nhà xa
  s+=`<path d="M0 104 V70 L18 58 L36 70 V104Z" fill="${P.xa1}"/><path d="M28 104 V78 L50 64 L72 78 V104Z" fill="${P.xa2}"/>
      <rect x="7" y="76" width="5" height="6" fill="${P.cx}"/><rect x="22" y="76" width="5" height="6" fill="${P.cx}" opacity=".8"/>
      <rect x="40" y="84" width="5" height="6" fill="${P.cx}"/><rect x="55" y="84" width="5" height="6" fill="${P.cx}" opacity=".7"/>
      <path d="M340 104 V74 L362 60 L384 74 V104Z" fill="${P.xa1}"/><path d="M372 104 V82 L390 72 V104Z" fill="${P.xa2}"/>
      <rect x="349" y="80" width="5" height="6" fill="${P.cx}"/><rect x="368" y="80" width="5" height="6" fill="${P.cx}" opacity=".75"/>`;
  if(tt==='tuyet') s+=`<path d="M0 70 L18 58 L36 70 L33 71 L18 61 L3 71Z M28 78 L50 64 L72 78 L69 79 L50 67 L31 79Z M340 74 L362 60 L384 74 L381 75 L362 63 L343 75Z" fill="#fff"/>`;
  // cây theo mùa (giữa đèn và nhà trái)
  s+=cayMua(mua,P,98,tt);
  // ===== TIỆM =====
  s+=`<rect x="290" y="13" width="11" height="10" fill="${P.mai}"/><rect x="288" y="11" width="15" height="3" rx=".8" fill="${P.mai}"/>
   <g fill="${buoi==='toi'?'#B9A3A0':'#FFFFFF'}" class="${tt==='gio'?'khoi-gio':''}">
    <circle class="khoi" cx="295.5" cy="9" r="2.4"/><circle class="khoi k2" cx="295.5" cy="9" r="2.4"/><circle class="khoi k3" cx="295.5" cy="9" r="2.4"/>
   </g>`;
  s+=`<path d="M176 38 L192 20 H318 L334 38Z" fill="${P.mai}"/><path d="M192 20 H318 L320 22.5 H190Z" fill="#fff" opacity=".08"/>
      <rect x="175" y="38" width="160" height="3.2" rx="1" fill="${P.mai}" opacity=".75"/>`;
  if(tt==='tuyet'||dip==='noel'&&tt==='tuyet') s+=`<path d="M191 20 H319 L322 23.5 Q300 26 280 23 Q255 27 232 23 Q210 26 189 23.5Z" fill="#fff"/><path d="M288 11 h15 v2 q-7 2 -15 0Z" fill="#fff"/>`;
  s+=`<rect x="184" y="41" width="142" height="63" fill="${P.tuong}"/><rect x="184" y="41" width="142" height="3" fill="#000" opacity=".08"/>`;
  const oDen=Math.floor(Math.random()*5),oDen2=(oDen+2+Math.floor(Math.random()*2))%5;
  for(let i=0;i<5;i++){const x=194+i*27,y=45;
    if(P.ksang) s+=`<rect x="${x-4}" y="${y-2}" width="24" height="24" rx="10" fill="url(#${id}d)"/>`;
    s+=`<path d="M${x} ${y+17} V${y+8} A8 8 0 0 1 ${x+16} ${y+8} V${y+17}Z" fill="${P.cuaso}" ${P.ksang&&i===oDen?`class="den" style="animation-delay:-${Math.round(Math.random()*12)}s"`:''}${P.ksang&&i===oDen2&&Math.random()<.6?`class="den den2" style="animation-delay:-${Math.round(Math.random()*20)}s"`:''}/>
        <path d="M${x+8} ${y} V${y+17} M${x} ${y+10} H${x+16}" stroke="${P.ksang?'#7A4A32':P.tuong2}" stroke-width="1.1"/>
        <rect x="${x-2}" y="${y+17}" width="20" height="2.4" rx="1.2" fill="${P.mai}" opacity=".85"/>`}
  s+=`<rect x="184" y="67" width="142" height="5" fill="${P.tuong2}"/>
      <rect x="228" y="65.2" width="54" height="8.6" rx="2" fill="#FFF4E2" stroke="${P.mai}" stroke-width=".8"/>
      <text x="255" y="71.6" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="5.6" font-weight="800" letter-spacing=".8" fill="#5A2E1E">JERRY BAKERY</text>`;
  s+=`<rect x="191" y="85" width="76" height="16" rx="2" fill="#FFE5A6"/><rect x="191" y="96.6" width="76" height="1.3" fill="#D99A4E"/>`;
  [[201,'#8B4A2E','#F7E6D2'],[218,'#FFF6EA','#F4B7B3'],[235,'#FFF6EA','#CFE2B2'],[252,'#F6E3CE','#8B4A2E']].forEach(([x,top,bot])=>{
    s+=`<rect x="${x-5.5}" y="91" width="11" height="5.6" rx="1" fill="${bot}"/><path d="M${x-5.5} 92.6 q0 -2.8 2.8 -2.8 h5.4 q2.8 0 2.8 2.8 q-1.4 1.8 -2.75 0 q-1.4 -1.8 -2.75 0 q-1.4 1.8 -2.75 0 q-1.4 -1.8 -2.8 0Z" fill="${top}"/><circle cx="${x}" cy="88.6" r="1.3" fill="#D8433A"/>`});
  s+=`<rect x="188" y="101" width="82" height="3" fill="${P.tuong2}"/>`;
  // mái hiên
  s+=`<rect x="186" y="74" width="86" height="2.6" rx="1" fill="${P.mai}"/>`;
  for(let i=0;i<6;i++){const x=187+i*14;
    s+=`<path class="hien ${tt==='gio'?'hien-gio':''}" style="animation-delay:${i*.18}s;transform-origin:${x+7}px 76.6px" d="M${x} 76.6 H${x+14} L${x+13.4} 81.6 A6.7 3.6 0 0 1 ${x+0.6} 81.6Z" fill="${i%2?'#FFF6EA':'#DC7440'}"/>`}
  // cửa
  s+=`<rect x="281" y="77" width="26" height="27" rx="1.5" fill="${P.mai}"/>
      <rect x="284" y="80" width="20" height="24" fill="#FFD98A"/><rect x="284" y="80" width="20" height="24" fill="#FFF0C8" opacity=".5"/>
      <g class="cua" id="cuaTiem" style="transform-origin:284px 92px">
        <rect x="284" y="80" width="20" height="24" fill="${buoi==='toi'?'#5A3022':'#8B4D32'}"/>
        <rect x="287" y="83" width="14" height="10" rx="1" fill="#FFE3A0" opacity=".9"/>
        <rect x="287" y="95.5" width="14" height="6" rx="1" fill="#000" opacity=".12"/>
        <circle cx="301" cy="94" r="1" fill="#F0B43F"/>
        ${dip==='noel'?`<circle cx="294" cy="88" r="4.2" fill="none" stroke="#3F8A45" stroke-width="2.2"/><circle cx="294" cy="84" r="1" fill="#D8433A"/>`:''}
      </g>
      <rect x="279" y="103" width="30" height="2" fill="${P.tuong2}"/>
      <path d="M294 74 v2" stroke="${P.mai}" stroke-width=".8"/><circle cx="294" cy="77.4" r="1.6" fill="#FFE08A"/>`;
  // chậu cây cạnh cửa (Tết: chậu mai)
  if(dip==='tet') s+=`<g class="cay" style="transform-origin:317px 99px"><path d="M317 99 q-6 -8 -3 -16 M317 99 q5 -7 3 -15 M317 99 v-17" stroke="#6B4630" stroke-width="1.3" fill="none"/>
     ${[[-4,-14],[3,-16],[0,-18],[-5,-9],[5,-10],[2,-12],[-2,-6],[6,-5]].map(([a,b])=>`<circle cx="${317+a}" cy="${99+b}" r="1.6" fill="#F7C531"/>`).join('')}</g>
     <path d="M311.5 97 h11 l-1.5 7 h-8Z" fill="#C0392B"/><path d="M313 100 h8" stroke="#F7C531" stroke-width=".8"/>`;
  else s+=`<g class="cay" style="transform-origin:317px 99px"><path d="M317 99 q-5 -6 -2 -11 M317 99 q4 -5 2 -10 M317 99 q-1 -7 0 -12" stroke="#5E8D55" stroke-width="2.2" fill="none" stroke-linecap="round"/></g>
      <path d="M312.5 98 h9 l-1.2 6 h-6.6Z" fill="#C2704A"/>`;
  // cột đèn
  s+=`<g class="dendg"><circle cx="168" cy="54" r="${P.ksang?16:11}" fill="url(#${id}d)" opacity="${P.ksang?1:.35}"/></g>
      <rect x="167" y="58" width="2.2" height="46" fill="${buoi==='toi'?'#2A1A14':P.mai}"/>
      <rect x="163.5" y="57" width="9" height="1.8" rx=".9" fill="${buoi==='toi'?'#2A1A14':P.mai}"/>
      <path d="M165 57 L166 50 H171 L172 57Z" fill="#FFE5A0"/><rect x="165" y="48.6" width="7" height="1.6" rx=".8" fill="${buoi==='toi'?'#2A1A14':P.mai}"/>`;
  // ===== TRANG TRÍ THEO DỊP =====
  if(dip==='noel'){
    const mau=['#E5483B','#F7C531','#4DB06A','#5DA9E9'];
    for(let i=0;i<14;i++){const x=180+i*11.3,y=39.6+Math.sin(i*1.3)*0.6;s+=`<circle class="nhay" style="animation-delay:${(i%4)*.35}s" cx="${x}" cy="${y}" r="1.25" fill="${mau[i%4]}"/>`}
    // cây thông trước nhà phải
    s+=`<g transform="translate(345 104)"><rect x="-1.5" y="-4" width="3" height="4" fill="#6B4630"/>
       <path d="M0 -28 L9 -14 H5 L11 -4 H-11 L-5 -14 H-9Z" fill="#3F8A45"/>
       <path d="M0 -31 l1.2 2.6 2.8 .3 -2.1 1.9 .6 2.8 -2.5 -1.4 -2.5 1.4 .6 -2.8 -2.1 -1.9 2.8 -.3Z" fill="#F7C531"/>
       ${[[-4,-16,'#E5483B'],[4,-12,'#5DA9E9'],[-6,-7,'#F7C531'],[6,-6,'#E5483B'],[0,-20,'#F7C531']].map(([a,b,c],i)=>`<circle class="nhay" style="animation-delay:${i*.3}s" cx="${a}" cy="${b}" r="1.2" fill="${c}"/>`).join('')}</g>`;
  }
  if(dip==='tet'){
    s+=`<rect x="196" y="41.5" width="118" height="5" rx="1" fill="#C62828"/><text x="255" y="45.4" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="3.9" font-weight="800" letter-spacing=".5" fill="#FFD54A">CHÚC MỪNG NĂM MỚI</text>`;
    [186,324].forEach((x,i)=>s+=`<g class="long" style="transform-origin:${x}px 41px;animation-delay:${i*.6}s"><path d="M${x} 41 v3" stroke="#7A3A1E" stroke-width=".6"/><ellipse cx="${x}" cy="48" rx="4" ry="4.6" fill="#E53935"/><rect x="${x-2}" y="43" width="4" height="1.2" fill="#F7C531"/><rect x="${x-2}" y="52" width="4" height="1.2" fill="#F7C531"/><path d="M${x} 53 v3" stroke="#F7C531" stroke-width=".8"/></g>`);
    // cây đào cạnh tiệm (thay cây mùa → hoa đào phủ thêm)
    s+=[[-7,-12],[6,-14],[0,-20],[-10,-4],[9,-3],[3,-8],[-3,-16],[11,-10],[-6,-1]].map(([a,b])=>`<circle cx="${98+a}" cy="${80+b}" r="2" fill="#F48FB1"/><circle cx="${98+a}" cy="${80+b}" r=".7" fill="#C2185B"/>`).join('');
  }
  if(dip==='nammoi'){
    s+=`<rect x="196" y="41.5" width="118" height="5" rx="1" fill="#3F4FB0"/><text x="255" y="45.4" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="3.9" font-weight="800" letter-spacing=".5" fill="#FFE27A">CHÚC MỪNG NĂM MỚI ${ctx.nam||new Date().getFullYear()}</text>`;
    const mau=['#E5483B','#F7C531','#4DB06A','#5DA9E9','#C77DFF'];let d='';for(let i=0;i<13;i++){const x=180+i*12;d+=`<path d="M${x} 40.5 h10 l-5 6Z" fill="${mau[i%5]}"/>`}s+=d;
  }
  if(dip==='qk'||dip==='304'){
    s+=`<rect x="196" y="41.5" width="118" height="5" rx="1" fill="#DA251D"/><text x="255" y="45.4" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="3.9" font-weight="800" letter-spacing=".5" fill="#FFDE00">${dip==='qk'?'MỪNG QUỐC KHÁNH 2/9':'MỪNG 30/4 – 1/5'}</text>`;
    // dây cờ đuôi nheo dưới mái
    let d='';for(let i=0;i<13;i++){const x=180+i*12;d+=`<path d="M${x} 40.5 h10 l-5 6Z" fill="${i%2?'#FFDE00':'#DA251D'}"/>`}s+=d;
    // cột cờ trên mái
    s+=`<rect x="207" y="2" width="1.2" height="20" fill="#5A3322"/><g class="co" style="transform-origin:208px 3px"><rect x="208.2" y="3" width="17" height="11" fill="#DA251D"/>
        <path d="M216.7 5.2 l1.3 3.9 h4.1 l-3.3 2.4 1.3 3.9 -3.4 -2.4 -3.3 2.4 1.3 -3.9 -3.3 -2.4 h4.1Z" transform="translate(0 -1.6) scale(1) " fill="#FFDE00"/></g>`;
  }
  s+=`<g id="lopNg"></g>`;
  // đường
  s+=`<rect y="104" width="390" height="8" fill="${P.duong}"/><rect y="104" width="390" height="2" fill="${tt==='tuyet'?'#F4F1EC':P.le}"/>`;
  if(tt==='mua') s+=`<g opacity=".35">${[30,120,210,330].map((x,i)=>`<ellipse cx="${x}" cy="${108.5}" rx="${10+i%2*6}" ry="1.4" fill="#fff"/>`).join('')}</g>`;
  s+=`<g id="lopXe"></g>`;
  // mưa / tuyết / gió
  if(tt==='mua'){let r='';for(let i=0;i<46;i++){const x=(i*37)%400-5,y=(i*53)%110;r+=`<line class="giotmua" style="animation-delay:-${(i*0.13)%1}s" x1="${x}" y1="${y}" x2="${x-2.4}" y2="${y+7}"/>`}
    s+=`<rect width="390" height="112" fill="#30384A" opacity="${buoi==='toi'?.15:.12}"/><g stroke="#E8F0F8" stroke-width=".7" opacity=".55">${r}</g>`}
  if(tt==='tuyet'){let r='';for(let i=0;i<40;i++){const x=(i*41)%392,y=(i*29)%112;r+=`<circle class="bong-tuyet" style="animation-delay:-${(i*.37)%6}s;animation-duration:${5+i%4}s" cx="${x}" cy="${y-112}" r="${i%3?.9:1.4}"/>`}
    s+=`<g fill="#fff" opacity=".9">${r}</g>`}
  if(tt==='gio'||mua==='thu'||dip==='tet'){const c=dip==='tet'?'#F48FB1':mua==='thu'?'#D9962E':'#8CB060';const n=tt==='gio'?10:5;let r='';
    for(let i=0;i<n;i++)r+=`<ellipse class="la-bay ${tt==='gio'?'nhanh':''}" style="animation-delay:-${i*1.3}s" cx="${60+i*31}" cy="${40+i*7%30}" rx="1.6" ry=".9" fill="${c}"/>`;s+=r}
  s+=`<g id="lopFx"></g>`;
  return s+'</svg>';
}
const CSS_CANH=`
.canh{display:block;width:100%;height:100%}
.canh .khoi{animation:khoi 4.2s ease-out infinite;opacity:0;transform-box:fill-box;transform-origin:center}
.canh .k2{animation-delay:1.4s}.canh .k3{animation-delay:2.8s}
@keyframes khoi{0%{opacity:0;transform:translate(0,0) scale(.6)}15%{opacity:.75}100%{opacity:0;transform:translate(7px,-16px) scale(2.1)}}
.canh .khoi-gio .khoi{animation-name:khoig;animation-duration:2.6s}
@keyframes khoig{0%{opacity:0;transform:translate(0,0) scale(.6)}15%{opacity:.7}100%{opacity:0;transform:translate(26px,-7px) scale(2.2)}}
.canh .hien{animation:hien 3.2s ease-in-out infinite}
@keyframes hien{0%,100%{transform:rotate(0) scaleY(1)}30%{transform:rotate(-5deg) scaleY(1.08)}60%{transform:rotate(2deg) scaleY(.97)}}
.canh .hien-gio{animation:hieng 1.1s ease-in-out infinite}
@keyframes hieng{0%,100%{transform:rotate(-4deg) scaleY(1.05)}50%{transform:rotate(-16deg) scaleY(1.2)}}
.canh .cua{transition:transform .55s ease-in-out}.canh .cua.mo{transform:scaleX(.16)}
.canh .mt{animation:mt 5s ease-in-out infinite;transform-origin:352px 27px}
@keyframes mt{0%,100%{transform:scale(1);opacity:.85}50%{transform:scale(1.18);opacity:1}}
.canh .dendg{animation:mt2 3.4s ease-in-out infinite}@keyframes mt2{0%,100%{opacity:.8}50%{opacity:1}}
.canh .sao{animation:sao 3s ease-in-out infinite}@keyframes sao{0%,100%{opacity:.9}50%{opacity:.25}}
.canh .nhay{animation:sao 1.4s ease-in-out infinite}
.canh .den{animation:den 48s steps(1) infinite}.canh .den2{animation-duration:77s}
@keyframes den{0%,46%{fill:#FFD46A}47%,53%{fill:#7A4A32}54%,100%{fill:#FFD46A}}
.canh .may{animation:may 26s ease-in-out infinite alternate}
.canh .may2{animation-duration:34s;animation-direction:alternate-reverse}
.canh .may.nhanh{animation:mayn 7s ease-in-out infinite alternate}@keyframes mayn{from{transform:translateX(-26px)}to{transform:translateX(30px)}}
@keyframes may{from{transform:translateX(-14px)}to{transform:translateX(18px)}}
.canh .cay{animation:cay 3.6s ease-in-out infinite}
@keyframes cay{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(4deg)}}
.canh .cay-em{animation:cayem 5s ease-in-out infinite}@keyframes cayem{0%,100%{transform:rotate(-1deg)}50%{transform:rotate(1.5deg)}}
.canh .cay-gio{animation:caygio 1.6s ease-in-out infinite}@keyframes caygio{0%,100%{transform:rotate(3deg)}50%{transform:rotate(9deg)}}
.canh .long{animation:cay 3s ease-in-out infinite}
.canh .co{animation:co 1.4s ease-in-out infinite}@keyframes co{0%,100%{transform:skewY(0) scaleX(1)}50%{transform:skewY(4deg) scaleX(.94)}}
.canh .giotmua{animation:mua .55s linear infinite}@keyframes mua{from{transform:translate(4.8px,-14px)}to{transform:translate(-4.8px,14px)}}.canh .giotmua.xien{animation-name:muaxien;animation-duration:.45s}@keyframes muaxien{from{transform:translate(8px,-14px)}to{transform:translate(-8px,14px)}}
.canh .bong-tuyet{animation:tuyet 6s linear infinite}@keyframes tuyet{from{transform:translate(0,0)}50%{transform:translate(5px,112px)}to{transform:translate(-3px,224px)}}
.canh .la-bay{animation:la 9s linear infinite;opacity:0}.canh .la-bay.nhanh{animation-duration:4s}
@keyframes la{0%{opacity:0;transform:translate(0,0) rotate(0)}10%{opacity:1}100%{opacity:0;transform:translate(120px,60px) rotate(540deg)}}
/* diễn viên */
.canh .fx-len{animation:fxlen 2.2s ease-out forwards}
@keyframes fxlen{0%{opacity:0;transform:translateY(3px) scale(.6)}15%{opacity:1;transform:translateY(0) scale(1)}100%{opacity:0;transform:translateY(-14px) scale(1)}}
.canh .fx-bong{animation:fxbong 2.6s ease-out forwards;transform-box:fill-box;transform-origin:50% 100%}
@keyframes fxbong{0%{opacity:0;transform:scale(.4)}12%{opacity:1;transform:scale(1.08)}20%{transform:scale(1)}82%{opacity:1}100%{opacity:0}}
.canh .fx-roi{animation:fxroi .8s ease-in infinite}@keyframes fxroi{0%{opacity:0;transform:translate(0,0)}20%{opacity:1}100%{opacity:0;transform:translate(3px,9px)}}
.canh .fx-flash{animation:fxflash .5s ease-out forwards}@keyframes fxflash{0%{opacity:0}20%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion:reduce){.canh *{animation:none!important;transition:none!important}}
`;

// ===== NHÂN VẬT & XE =====  (gốc toạ độ = chân / mặt đường, quay mặt sang phải)
const DA=['#F2C6A0','#E8B48A','#D9A07A','#F5D2B0'];
const AO=['#4A6F94','#E0A33A','#6A9E5B','#B5524A','#7B5EA7','#3E8E9E','#D67A5A','#5A6B7A','#C9708A','#8A6A4A'];
const QUAN=['#3A3A48','#4A3A30','#2F4A6A','#6B5040','#2E2E2E'];
const TOC=['#2A1A14','#3A2418','#5A3A22','#1E1E1E','#6B4428'];
const R=a=>a[Math.floor(Math.random()*a.length)];
function nguoiNgau(them){return Object.assign({ao:R(AO),quan:R(QUAN),toc:R(TOC),da:R(DA),vay:Math.random()<.28,tocdai:Math.random()<.4},them||{})}
const NV={ao:'#FBF3E6',quan:'#4A3A30',toc:'#2A1A14',da:'#F2C6A0',tapde:1,mu:'bep'};
const BEP={ao:'#FFFFFF',quan:'#3A3A48',toc:'#3A2418',da:'#E8B48A',tapde:1,mu:'bep',ria:1,giu:1};
const THO={ao:'#FFFFFF',quan:'#3A3A48',toc:'#3A2418',da:'#F2C6A0',tapde:1,mu:'bep',tocdai:1,giu:1}; // chị thợ bánh
const SHIP={ao:'#E07A2F',quan:'#3A3A48',toc:'#2A1A14',da:'#E8B48A',mu:'bh',mumau:'#E07A2F'};

function toi(c,k){const n=parseInt(c.slice(1),16);const f=x=>Math.max(0,Math.round(x*k));return '#'+[(n>>16)&255,(n>>8)&255,n&255].map(f).map(v=>v.toString(16).padStart(2,'0')).join('')}
function veNguoi(o){
  const da=o.da||'#F2C6A0',ao=o.ao||'#4A6F94',quan=o.quan||'#3A3A48',toc=o.toc||'#2A1A14',giay=o.giay||'#2A1A14';
  const aoSau=toi(ao,.78),daSau=toi(da,.88);
  let s='';
  // tóc dài phía sau
  if(o.tocdai) s+=`<path d="M-3.4 -22.6 Q-4.6 -17 -3.2 -14.4 Q-1.6 -13.8 -.4 -15 L-.6 -21Z" fill="${toc}"/>`;
  if(o.balo) s+=`<rect x="-6.2" y="-17" width="3.6" height="7" rx="1.6" fill="${o.balo}"/><path d="M-2.8 -16.6 l1.6 .4" stroke="${toi(o.balo,.7)}" stroke-width=".7"/>`;
  // tay sau
  s+=`<g class="t2"><line x1="0" y1="-16.8" x2="0" y2="-14.2" stroke="${aoSau}" stroke-width="2.1" stroke-linecap="round"/><line x1="0" y1="-14.2" x2="0" y2="-10.8" stroke="${daSau}" stroke-width="1.5" stroke-linecap="round"/><circle cx="0" cy="-10.4" r=".9" fill="${daSau}"/></g>`;
  // chân
  const quan2=o.aodai?'#FFFDF8':quan;
  s+=`<g class="chan"><g class="c2"><line x1="-.9" y1="-9" x2="-.9" y2="-1" stroke="${toi(quan2,.85)}" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="-.2" cy="-.7" rx="1.7" ry=".85" fill="${giay}"/></g>
     <g class="c1"><line x1=".9" y1="-9" x2=".9" y2="-1" stroke="${quan2}" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="1.6" cy="-.7" rx="1.7" ry=".85" fill="${giay}"/></g></g>`;
  // thân
  if(o.aodai) s+=`<path d="M-2.9 -17.6 Q0 -18.4 2.9 -17.6 L3.1 -10.4 L4.4 -3.6 H-4.4 L-3.1 -10.4Z" fill="${ao}"/><path d="M-.2 -17.4 Q1.4 -16.6 2.4 -15.4" stroke="${toi(ao,.7)}" stroke-width=".5" fill="none"/>`;
  else if(o.vay) s+=`<path d="M-2.9 -17.4 Q-2.9 -18.4 -1 -18.4 H1.2 Q3 -18.4 3 -17.4 L3.2 -12.6 L5 -7.6 H-4.8 L-3.1 -12.6Z" fill="${ao}"/><path d="M-3.1 -12.6 H3.2" stroke="${toi(ao,.8)}" stroke-width=".5"/>`;
  else s+=`<path d="M-3.1 -9 L-3 -16.6 Q-3 -18.4 -1 -18.4 H1.2 Q3.1 -18.4 3.1 -16.6 L3.2 -9Z" fill="${ao}"/><path d="M-3.1 -9.6 H3.2" stroke="${toi(ao,.75)}" stroke-width=".7"/>`;
  if(o.sao) s+=`<path d="M.4 -15.6 l.65 1.8 h1.9 l-1.5 1.1 .55 1.8 -1.6 -1.1 -1.5 1.1 .55 -1.8 -1.5 -1.1 h1.9Z" fill="#FFDE00"/>`;
  if(o.tapde) s+=`<path d="M-1.6 -16.6 h3.6 v7.2 q-1.8 .8 -3.6 0Z" fill="#fff" stroke="#E6D3BC" stroke-width=".35"/><path d="M-1.6 -14 h3.6" stroke="#E6D3BC" stroke-width=".35"/>`;
  // cổ + đầu
  s+=`<rect x="-.8" y="-19.6" width="1.7" height="1.6" fill="${daSau}"/>
     <circle cx=".3" cy="-22" r="3.5" fill="${da}"/><circle cx="-1.2" cy="-21.8" r=".75" fill="${daSau}"/>
     <circle cx="2.3" cy="-22.2" r=".42" fill="#2A1A14"/><path d="M2.1 -20.4 q.6 .4 1.2 0" stroke="#A0553E" stroke-width=".35" fill="none"/><circle cx="2.6" cy="-21.1" r=".6" fill="#F29A8A" opacity=".45"/>`;
  // tóc
  if(!o.hoi) s+=`<path d="M-3.4 -21.6 Q-3.8 -26.2 .4 -25.9 Q3.9 -25.9 3.9 -23.2 Q2.6 -24.4 .9 -24.1 Q-.6 -23.6 -1 -22.2 Q-1.9 -20.6 -2.6 -20.4 Q-3.4 -20.6 -3.4 -21.6Z" fill="${toc}"/>`;
  if(o.bui) s+=`<circle cx="-2.4" cy="-25.4" r="2.1" fill="${toc}"/><path d="M-1.2 -24.4 l1 -1.6" stroke="${o.buiMau||'#D8433A'}" stroke-width=".9" stroke-linecap="round"/>`;
  if(o.toc==='#DADADA'||o.toc==='#D8D8D8'||o.toc==='#fff') s+=`<circle cx="-2.6" cy="-25.4" r="1.6" fill="${toc}"/>`;
  if(o.ria) s+=`<path d="M1.2 -20.9 q1.2 -.9 2.6 -.1 q.8 .5 1.4 -.3 q-.3 1.3 -1.5 1 q-1 -.3 -1.3 .1 q-.7 .4 -1.2 -.7Z" fill="#3A2418"/>`;
  if(o.rau) s+=`<path d="M-.6 -21.2 Q1 -15.6 4.2 -19.6 Q3.4 -20.4 2.4 -20 Q1.2 -20.6 -.6 -21.2Z" fill="#fff"/>`;
  if(o.mu==='bep') s+=`<rect x="-2.6" y="-26.8" width="5.8" height="2" fill="#fff" stroke="#E6DCCF" stroke-width=".3"/><circle cx="-1.3" cy="-27.6" r="1.9" fill="#fff"/><circle cx="1.6" cy="-27.9" r="2.1" fill="#fff"/><circle cx=".2" cy="-28.6" r="1.7" fill="#fff"/>`;
  if(o.mu==='bh') s+=`<path d="M-3.9 -22 A4.2 4.5 0 0 1 4.5 -22.6 L4.6 -21.6 H-3.9Z" fill="${o.mumau||'#C0392B'}"/><path d="M-.4 -25.8 q2.6 -.4 3.8 1.4" stroke="#fff" stroke-width=".8" opacity=".55" fill="none"/><path d="M3.6 -21.6 h2.2" stroke="#2A1A14" stroke-width=".9" stroke-linecap="round"/><path d="M-.6 -21.6 L.6 -18.8" stroke="#2A1A14" stroke-width=".4"/>`;
  if(o.mu==='noel') s+=`<path d="M-3.4 -24.2 L3.8 -24.6 L-.8 -30.4Z" fill="#D8433A"/><rect x="-3.7" y="-25.2" width="7.8" height="1.7" rx=".85" fill="#fff"/><circle cx="-1" cy="-30.4" r="1.1" fill="#fff"/>`;
  if(o.mu==='non') s+=`<path d="M-6.4 -23.6 L.3 -29.8 L7 -23.6Z" fill="#E9C77B"/><path d="M-6.4 -23.6 H7 M-3 -26.6 H3.6" stroke="#C9A15A" stroke-width=".5"/>`;
  if(o.mu==='len') s+=`<path d="M-3.6 -23 a3.9 3.7 0 0 1 7.8 0Z" fill="${o.mumau||'#7B5EA7'}"/><rect x="-3.8" y="-23.6" width="8.2" height="1.4" rx=".7" fill="${toi(o.mumau||'#7B5EA7',.8)}"/><circle cx=".3" cy="-27" r="1.1" fill="#fff"/>`;
  if(o.gay) s+=`<line x1="5.2" y1="-11.8" x2="6.2" y2="0" stroke="#6B4630" stroke-width=".9"/>`;
  if(o.bong) s+=`<path d="M3.6 -11 Q7.6 -22 5.6 -34" stroke="#999" stroke-width=".4" fill="none"/><ellipse cx="5.6" cy="-38" rx="3.6" ry="4.3" fill="${o.bong}"/><ellipse cx="4.4" cy="-39.4" rx=".8" ry="1.3" fill="#fff" opacity=".5"/><path d="M5 -33.8 l.6 .9 .6 -.9Z" fill="${o.bong}"/>`;
  // ô, tay trước, đồ cầm
  s+=`<g class="o" transform="translate(.6 -2.6)"></g>
     <g class="t1"><line x1="0" y1="-16.8" x2="0" y2="-14.2" stroke="${ao}" stroke-width="2.1" stroke-linecap="round"/><line x1="0" y1="-14.2" x2="0" y2="-10.8" stroke="${da}" stroke-width="1.5" stroke-linecap="round"/><circle cx="0" cy="-10.4" r=".95" fill="${da}"/></g>
     <g class="cam" transform="translate(1.6 -2.4)"></g>`;
  return s;
}
const DO_CAM={
  hop:`<rect x="1.6" y="-13.4" width="6.4" height="5" rx=".6" fill="#FFF4E2" stroke="#C27A1E" stroke-width=".5"/><path d="M4.8 -13.4 v5 M1.6 -11 h6.4" stroke="#E05A4E" stroke-width=".6"/>`,
  tui:`<path d="M2.2 -12 h4.6 l.5 5.4 h-5.6Z" fill="#C9955E"/><path d="M3.4 -12 q1.1 -2 2.2 0" stroke="#8A5A32" stroke-width=".5" fill="none"/>`,
  thung:`<rect x="1" y="-15.6" width="8" height="6.6" rx=".6" fill="#D2A26A"/><path d="M1 -12.4 h8" stroke="#A9773E" stroke-width=".6"/>`,
  binh:`<path d="M2 -12.6 h5 v4 h-5Z M7 -11.6 l3.6 -2" stroke="#3F8A45" stroke-width="1" fill="#5DAA62"/>`,
  banh:`<ellipse cx="3.2" cy="-11.6" rx="2" ry="1.4" fill="#D98E45"/>`,
  co:`<line x1="2.6" y1="-10" x2="2.6" y2="-24" stroke="#6B4630" stroke-width=".6"/><rect x="2.6" y="-24" width="7" height="4.6" fill="#DA251D"/><circle cx="6.1" cy="-21.7" r=".9" fill="#FFDE00"/>`,
  dt:`<rect x="2.4" y="-21" width="2.4" height="3.8" rx=".5" fill="#2A2A33"/><rect x="2.8" y="-20.5" width="1.6" height="2.6" fill="#8FC3E8"/>`,
  qua:`<rect x="1.8" y="-13.4" width="5.8" height="5" fill="#D8433A"/><path d="M4.7 -13.4 v5 M1.8 -11 h5.8" stroke="#F7C531" stroke-width=".8"/>`,
  lixi:`<rect x="2.2" y="-12.6" width="3.2" height="4.4" rx=".4" fill="#E53935"/><circle cx="3.8" cy="-11" r=".7" fill="#F7C531"/>`,
  day:`<path d="M2.6 -10.8 Q9 -6 13.5 -5" stroke="#8A3A2A" stroke-width=".5" fill="none"/>`,
  khay:`<rect x="1" y="-12" width="10" height="1.2" fill="#9A9A9A"/>${[2.8,5.6,8.4].map(x=>`<ellipse cx="${x}" cy="-12.8" rx="1.3" ry="1" fill="#D98E45"/>`).join('')}`,
  ly:`<rect x="2.2" y="-12.6" width="2.6" height="3.2" rx=".4" fill="#fff"/><path d="M3.4 -13.4 q.8 -1.2 0 -2.4" stroke="#fff" stroke-width=".4" fill="none" opacity=".7"/>`,
  tien:`${[0,1,2].map(i=>`<rect x="${1.4+i*.7}" y="${-14.2+i*.4}" width="6.4" height="3.4" rx=".4" fill="${['#7FBF7A','#9AD08F','#B5DFA8'][i]}" stroke="#4E8A4A" stroke-width=".3" transform="rotate(${-18+i*14} ${4+i*.7} ${-12.5})"/>`).join('')}`,
  phongbi:`<rect x="1.6" y="-13.6" width="6.6" height="4.4" rx=".4" fill="#FFFDF8" stroke="#D9C7B0" stroke-width=".3"/><path d="M1.6 -13.6 l3.3 2.4 3.3 -2.4" stroke="#D9C7B0" stroke-width=".3" fill="none"/><circle cx="4.9" cy="-11.4" r=".7" fill="#D8433A"/>`,
  choi:`<line x1="3" y1="-13" x2="9" y2="-1" stroke="#8A5A32" stroke-width=".8"/><path d="M7.6 -2.4 l4.4 2.2 -1.4 1.6 -4.4 -1.2Z" fill="#D9B46A"/>`,
  bat:`<path d="M1.6 -10.6 h5 q-.4 2 -2.5 2 q-2.1 0 -2.5 -2Z" fill="#E9E1D6"/>`
};
function veO(mau){return `<line x1="2.4" y1="-11" x2="2" y2="-31" stroke="#5A4030" stroke-width=".6"/><path d="M-7 -30 Q2 -40 11 -30 Q8.8 -31.6 6.6 -30 Q4.4 -31.6 2 -30 Q-.4 -31.6 -2.6 -30 Q-4.8 -31.6 -7 -30Z" fill="${mau}"/>`}

function veXe(o){ // xe máy
  const mau=o.mau||'#C0392B',ng=o.nguoi||SHIP;
  let s=`<circle cx="-11" cy="-4.6" r="4.6" fill="#1F1410"/><circle cx="-11" cy="-4.6" r="1.8" fill="#CDBBAA"/>
   <circle cx="11" cy="-4.6" r="4.6" fill="#1F1410"/><circle cx="11" cy="-4.6" r="1.8" fill="#CDBBAA"/>
   <path d="M-15 -6.5 Q-13 -12 -6 -12 H2 L5 -7 H9 L12.5 -19" fill="none" stroke="${mau}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
   <path d="M10.5 -19.5 H15.5" stroke="#2A1A14" stroke-width="2" stroke-linecap="round"/>
   <rect x="-8" y="-14.5" width="10" height="2.6" rx="1.3" fill="#2A1A14"/><circle cx="15" cy="-15" r="1.2" fill="#FFE9A8" class="pha"/>`;
  s+=`<g class="nguoi"><path d="M-3 -14 Q-2 -22 3 -24 L9 -19" fill="none" stroke="${ng.ao}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
   <path d="M-3 -13 L3 -8 L5 -4" fill="none" stroke="${ng.quan||'#3A3A48'}" stroke-width="2.4" stroke-linecap="round"/>
   <circle cx="2" cy="-28" r="3.6" fill="${ng.mu==='bh'?(ng.mumau||'#C0392B'):(ng.da||'#F2C6A0')}"/>
   ${ng.mu==='bh'?`<path d="M1 -29 h4.4" stroke="#fff" stroke-width="1" opacity=".7"/>`:''}
   ${ng.rau?`<path d="M2 -27 q2 5 4.6 1" fill="#fff"/><path d="M-1.6 -30 L4.6 -30.6 L.6 -36Z" fill="#D8433A"/>`:''}
   ${o.co?`<line x1="-14" y1="-12" x2="-14" y2="-32" stroke="#6B4630" stroke-width=".7"/><g class="co-xe" style="transform-origin:-14px -32px"><rect x="-14" y="-32" width="9" height="6" fill="#DA251D"/><circle cx="-9.5" cy="-29" r="1.1" fill="#FFDE00"/></g>`:''}</g>`;
  if(o.thung!==0&&!o.cho) s+=`<rect x="-17" y="-24" width="11" height="10" rx="1.6" fill="#F0B43F"/><path d="M-11.5 -24 V-14 M-17 -19.2 H-6" stroke="#5A3322" stroke-width="1.1"/>`;
  if(o.cho==='dao') s+=`<path d="M-14 -14 L-24 -40 M-19 -27 L-30 -32 M-21 -33 L-14 -42" stroke="#6B4630" stroke-width="1.1" fill="none"/>`+
     [[-24,-40],[-30,-32],[-14,-42],[-20,-35],[-26,-36],[-17,-30],[-28,-28],[-22,-44]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="2.2" fill="#F48FB1"/>`).join('');
  if(o.cho==='quat') s+=`<path d="M-20 -14 h10 l-1.4 -6 h-7.2Z" fill="#C0392B"/><circle cx="-15" cy="-28" r="8" fill="#3F8A45"/>`+
     [[-19,-31],[-12,-30],[-16,-24],[-11,-25],[-18,-26],[-15,-34]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="1.4" fill="#F7A21B"/>`).join('');
  return s;
}
function veBus(o){
  const m=o.mau||'#2E8B7A';
  let s=`<rect x="-56" y="-32" width="112" height="27" rx="4" fill="${m}"/><rect x="-56" y="-14" width="112" height="3" fill="#fff" opacity=".5"/>`;
  for(let i=0;i<6;i++) s+=`<rect x="${-50+i*15}" y="-28" width="11" height="9" rx="1.4" fill="#CFE8F0"/>`;
  s+=`<rect x="42" y="-28" width="10" height="20" rx="1.4" fill="#BFE0EA"/><rect x="44" y="-31" width="9" height="2.4" fill="#FFE9A8"/>
     <text x="-40" y="-16.4" font-family="Inter,sans-serif" font-size="3.6" font-weight="800" fill="#fff">08 · BẾN XE</text>
     <circle cx="-36" cy="-4.6" r="5" fill="#1F1410"/><circle cx="-36" cy="-4.6" r="2" fill="#bbb"/><circle cx="34" cy="-4.6" r="5" fill="#1F1410"/><circle cx="34" cy="-4.6" r="2" fill="#bbb"/>`;
  return s;
}
function veVan(o){
  return `<rect x="-30" y="-26" width="42" height="21" rx="2" fill="#F4EDE2"/><text x="-9" y="-13" text-anchor="middle" font-family="Inter,sans-serif" font-size="4.4" font-weight="800" fill="#C27A1E">BỘT MÌ</text>
   <path d="M12 -20 h9 l7 8 v7 h-16Z" fill="${o.mau||'#5A8FB8'}"/><path d="M14 -18 h6 l4.6 5 h-10.6Z" fill="#CFE8F0"/>
   <circle cx="-18" cy="-4.6" r="4.6" fill="#1F1410"/><circle cx="-18" cy="-4.6" r="1.8" fill="#bbb"/><circle cx="18" cy="-4.6" r="4.6" fill="#1F1410"/><circle cx="18" cy="-4.6" r="1.8" fill="#bbb"/>`;
}
function veOto(o){
  const m=o.mau||'#5DA9E9';
  return `<path d="M-20 -6 v-7 q0 -3 3 -3 h5 l5 -6 h14 l6 6 h4 q3 0 3 3 v7Z" fill="${m}"/><path d="M-6 -16 l4 -4.6 h7 v4.6Z M7 -16 v-4.6 h5 l4 4.6Z" fill="#CFE8F0"/>
   <circle cx="-11" cy="-5" r="4" fill="#1F1410"/><circle cx="12" cy="-5" r="4" fill="#1F1410"/><circle cx="19.5" cy="-11" r="1.2" fill="#FFE9A8"/>`;
}
function veDap(o){
  const ng=o.nguoi||nguoiNgau();
  return `<circle cx="-10" cy="-4.8" r="4.8" fill="none" stroke="#2A1A14" stroke-width="1"/><circle cx="10" cy="-4.8" r="4.8" fill="none" stroke="#2A1A14" stroke-width="1"/>
   <path d="M-10 -4.8 L-3 -13 H6 L10 -4.8 M-3 -13 L0 -4.8 L6 -13 M5 -16 H9" stroke="${o.mau||'#3E8E9E'}" stroke-width="1.2" fill="none"/>
   <rect x="7" y="-15" width="6" height="4" rx=".6" fill="#C9955E"/><ellipse cx="9" cy="-15.8" rx="3" ry="1.2" fill="#D98E45"/>
   <path d="M-3 -14 Q-2 -22 2 -24 L7 -16" fill="none" stroke="${ng.ao}" stroke-width="3.4" stroke-linecap="round"/><path d="M-3 -13 L1 -8 L0 -5" stroke="${ng.quan}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
   <circle cx="1.6" cy="-27.6" r="3.2" fill="${ng.da}"/><path d="M-1.6 -28 a3.3 3.3 0 0 1 6.4 0Z" fill="${ng.toc}"/>`;
}
function veCho(o){ return `<g class="chan"><line class="c1" x1="-3.6" y1="-4" x2="-3.6" y2="0" stroke="${o.mau||'#C98B55'}" stroke-width="1.3"/><line class="c2" x1="3.4" y1="-4" x2="3.4" y2="0" stroke="${o.mau||'#C98B55'}" stroke-width="1.3"/></g>
  <ellipse cx="0" cy="-5" rx="6" ry="3.2" fill="${o.mau||'#C98B55'}"/><g class="dau"><circle cx="6.2" cy="-8" r="2.8" fill="${o.mau||'#C98B55'}"/><ellipse cx="8.6" cy="-7.4" rx="1.6" ry="1.1" fill="${o.mau||'#C98B55'}"/><circle cx="10" cy="-7.6" r=".6" fill="#2A1A14"/><path d="M5 -10 l-1.4 3.4 h2.4Z" fill="#7A4A2A"/></g>
  <line class="duoi" x1="-5.6" y1="-6" x2="-9" y2="-9.4" stroke="${o.mau||'#C98B55'}" stroke-width="1.3" stroke-linecap="round"/>`}
function veMeo(o){ const m=o.mau||'#4A4A50';return `<g class="chan"><line class="c1" x1="-2.6" y1="-3" x2="-2.6" y2="0" stroke="${m}" stroke-width="1.1"/><line class="c2" x1="2.6" y1="-3" x2="2.6" y2="0" stroke="${m}" stroke-width="1.1"/></g>
  <ellipse class="mthan" cx="0" cy="-4" rx="4.4" ry="2.4" fill="${m}"/><circle cx="4.6" cy="-6.2" r="2.2" fill="${m}"/><path d="M3.4 -7.8 l.6 -2 1 1.6Z M5.2 -8 l1 -1.9 .6 1.9Z" fill="${m}"/><circle cx="5.8" cy="-6.4" r=".45" fill="#F7E27A"/>
  <path class="duoi" d="M-4.2 -4.6 q-3 -1 -2.6 -5" stroke="${m}" stroke-width="1.1" fill="none" stroke-linecap="round"/>`}
function veGa(o){return `<ellipse cx="0" cy="-3.4" rx="3" ry="2.4" fill="${o.mau||'#E9D9C4'}"/><g class="dau"><circle cx="2.8" cy="-5.6" r="1.5" fill="${o.mau||'#E9D9C4'}"/><path d="M4.2 -5.6 l1.3 .4 -1.3 .5Z" fill="#E0A33A"/><path d="M2.4 -7.2 q.6 -1 1.2 0Z" fill="#D8433A"/></g><path d="M-.6 -1 v1 M.8 -1 v1" stroke="#E0A33A" stroke-width=".5"/>`}
function veBien(){return `<rect x="-.8" y="-26" width="1.6" height="26" fill="#5A6B7A"/><rect x="-6" y="-30" width="12" height="8" rx="1.4" fill="#2F6FB0"/><text x="0" y="-24.6" text-anchor="middle" font-family="Inter,sans-serif" font-size="3.6" font-weight="800" fill="#fff">BUS</text>`}

// ===== CÁC CẢNH PHỤ (đổi cảnh) – cùng khung 390 x 112 =====
function nenTroi(buoi,tt,id){
  const P=BANG[buoi],xam=['amu','mua','tuyet','bao'].includes(tt);
  const t1=xam?TROI_XAM[buoi][0]:P.t1,t2=xam?TROI_XAM[buoi][1]:P.t2;
  let s=`<defs><linearGradient id="${id}t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t1}"/><stop offset="1" stop-color="${t2}"/></linearGradient>
   <radialGradient id="${id}q"><stop offset="0" stop-color="${P.mtq}" stop-opacity=".55"/><stop offset="1" stop-color="${P.mtq}" stop-opacity="0"/></radialGradient>
   <radialGradient id="${id}d"><stop offset="0" stop-color="#FFE08A" stop-opacity=".6"/><stop offset="1" stop-color="#FFE08A" stop-opacity="0"/></radialGradient></defs>
   <rect width="390" height="112" fill="url(#${id}t)"/>`;
  if(P.sao&&!xam)[[22,10],[58,24],[96,8],[132,30],[176,12],[214,6],[248,16],[300,30],[150,40],[70,40]].forEach(([x,y],i)=>s+=`<circle class="sao" style="animation-delay:${(i*.37)%3}s" cx="${x}" cy="${y}" r="${i%3?0.8:1.2}" fill="#FFF3DA"/>`);
  if(!xam) s+=`<g class="mt"><circle cx="352" cy="27" r="24" fill="url(#${id}q)"/></g><circle cx="352" cy="27" r="10.5" fill="${P.mt}" opacity="${xam?.5:1}"/>`;
  s+=`<g id="lopTroi"></g>`;
  if(tt==='amu'||tt==='mua'||tt==='tuyet'||tt==='bao') s+=veMay(60,14,1.2,buoi,1,'',0)+veMay(180,9,1.05,buoi,1,'may2',0)+veMay(275,16,1.1,buoi,1,'',0);
  else if(tt==='gio') s+=veMay(80,14,.85,buoi,0,'nhanh',0)+veMay(220,10,.7,buoi,0,'nhanh may2',0);
  else if(P.may) s+=veMay(120,15,.55,buoi,0,'',0)+veMay(250,9,.42,buoi,0,'may2',0);
  return s;
}
function lopTT(tt,buoi){
  let s='';
  if(tt==='mua'||tt==='bao'){let r='';const n=tt==='bao'?70:46;for(let i=0;i<n;i++){const x=(i*37)%420-15,y=(i*53)%110;r+=`<line class="giotmua ${tt==='bao'?'xien':''}" style="animation-delay:-${(i*0.13)%1}s" x1="${x}" y1="${y}" x2="${x-(tt==='bao'?4:2.4)}" y2="${y+7}"/>`}
    s+=`<rect width="390" height="112" fill="#30384A" opacity="${tt==='bao'?.22:.12}"/><g stroke="#E8F0F8" stroke-width=".7" opacity=".55">${r}</g>`;
    if(tt==='bao') s+=`<rect class="chop" width="390" height="112" fill="#fff" opacity="0"/>`}
  if(tt==='tuyet'){let r='';for(let i=0;i<40;i++){const x=(i*41)%392,y=(i*29)%112;r+=`<circle class="bong-tuyet" style="animation-delay:-${(i*.37)%6}s;animation-duration:${5+i%4}s" cx="${x}" cy="${y-112}" r="${i%3?.9:1.4}"/>`}s+=`<g fill="#fff" opacity=".9">${r}</g>`}
  return s;
}
const MAU_NHA=['#DCC6A8','#CDBBA6','#E6D7BE','#C8AE94','#D2C8B6','#E0CDB2','#C4B6A4','#D6BE9E'];
function nhaOng(x,w,h,mau,P,dem,i){ // nhà phố 2-4 tầng có ban công, biển hiệu, mái che
  if(dem)mau=toi(mau,.55);
  const n=Math.max(2,Math.floor(h/14));let s=`<rect x="${x}" y="${104-h}" width="${w}" height="${h}" fill="${mau}"/><rect x="${x}" y="${104-h}" width="${w}" height="2.4" fill="#000" opacity=".15"/>`;
  for(let t=1;t<n;t++){const y=104-h+4+(t-1)*14;
    s+=`<rect x="${x+w*.18}" y="${y}" width="${w*.64}" height="8" rx="1" fill="${dem?((i+t)%3?'#F2C46E':'#4A3C38'):'#E9EEEE'}"/><path d="M${x+w*.5} ${y} v8" stroke="${toi(mau,.7)}" stroke-width=".7"/>
      <rect x="${x+w*.12}" y="${y+8}" width="${w*.76}" height="1.4" fill="${toi(mau,.6)}"/><path d="M${x+w*.14} ${y+9.4} v2.6 M${x+w*.86} ${y+9.4} v2.6 M${x+w*.14} ${y+11} H${x+w*.86}" stroke="${toi(mau,.55)}" stroke-width=".6"/>`;
    if((i+t)%3===0) s+=`<circle cx="${x+w*.2}" cy="${y+8}" r="2" fill="#5E9A58"/><circle cx="${x+w*.8}" cy="${y+8}" r="1.8" fill="#7AB85C"/>`}
  const bien=['#8B5A3C','#6E6A5E','#9A7A5A','#7A5E4A','#8A7A66'][i%5];
  s+=`<rect x="${x+2}" y="${104-18}" width="${w-4}" height="4.4" rx=".6" fill="${bien}"/><rect x="${x+w*.25}" y="${104-17}" width="${w*.5}" height="1.6" rx=".6" fill="#FFF4E2" opacity=".85"/>
     <path d="M${x+1} 90.6 h${w-2} l-1.6 3.2 h${-(w-5)}Z" fill="${['#FFF6EA','#EADBC4','#F3E6D2','#E2D2BC'][i%4]}"/>
     <rect x="${x+w*.15}" y="94" width="${w*.7}" height="10" fill="${dem?'#FFE2A0':'#E9D9C4'}"/><rect x="${x+w*.15}" y="94" width="${w*.7}" height="10" fill="#000" opacity=".08"/>`;
  return s;
}
const mo=(svg,cls)=>`<svg class="canh tt-${cls}" viewBox="0 0 390 112" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
const ttCanh=tt=>tt==='bao'?'gio':tt;

// ---- Phố chạy xe (thế giới trôi, xe ở giữa) ----
function canhPho(buoi,ctx,o){
  const P=BANG[buoi],tt=ctx.tt||'quang',id='p'+buoi,dem=buoi==='toi';
  const xa=()=>{let s='';const H=[52,70,44,80,60,48,74,56];for(let i=0;i<8;i++){const x=i*49,h=H[i];s+=`<rect x="${x}" y="${92-h}" width="44" height="${h}" fill="${dem?'#3A2E3E':'#CFC6BA'}" opacity="${dem?1:.7}"/>`;
      for(let r=0;r<Math.floor(h/9);r++)for(let c=0;c<4;c++)if((i*7+r*3+c)%4)s+=`<rect x="${x+4+c*10}" y="${96-h+r*9}" width="4" height="4" fill="${dem?'#F4C56A':'#EFEBE4'}" opacity="${dem?.7:.55}"/>`}return s};
  const pho=()=>{let s='',x=0,i=0;const W=[34,40,30,44,36,32,42,38,34,40];while(x<392){const w=W[i%W.length];s+=nhaOng(x,w,30+((i*13)%26),MAU_NHA[i%MAU_NHA.length],P,dem,i);x+=w+1;i++}return s};
  const le=()=>{let s='';for(let i=0;i<4;i++){const x=i*97+20;
      s+=`<rect x="${x}" y="70" width="1.8" height="34" fill="${dem?'#2A1A14':'#5A4A40'}"/><path d="M${x+1} 70 q6 -3 9 1" stroke="${dem?'#2A1A14':'#5A4A40'}" stroke-width="1.4" fill="none"/><rect x="${x+7}" y="70" width="6" height="2.6" rx="1" fill="#FFE5A0"/>${dem?`<circle cx="${x+10}" cy="73" r="14" fill="url(#${id}d)"/>`:''}
      <g transform="translate(${x+48} 104)"><rect x="-1.6" y="-14" width="3.2" height="14" fill="#6B4630"/><circle cx="0" cy="-20" r="8" fill="${buoi==='chieu'?'#7A8A4A':'#4E8E4E'}"/><circle cx="-4" cy="-17" r="5" fill="${buoi==='chieu'?'#8A9A5A':'#5EA25A'}"/><circle cx="4.5" cy="-22" r="4.6" fill="${buoi==='chieu'?'#94A464':'#6BB25E'}"/></g>
      <g transform="translate(${x+72} 104) scale(.85)">${veNguoi(nguoiNgau())}</g>
      <g transform="translate(${x+30} 104) scale(.7)"><circle cx="-6" cy="-3.6" r="3.6" fill="#2A1A14"/><circle cx="6" cy="-3.6" r="3.6" fill="#2A1A14"/><path d="M-9 -5 Q-6 -10 0 -10 H6 L9 -15" stroke="${R(['#3F7FB0','#E0A33A','#9A9A9A'])}" stroke-width="2.8" fill="none" stroke-linecap="round"/></g>`}return s};
  const vach=()=>{let s='';for(let i=0;i<10;i++)s+=`<rect x="${i*39}" y="108" width="18" height="1.3" fill="${dem?'#E8C46A':'#FFF4D6'}" opacity=".85"/>`;return s};
  const lap=(f,cls)=>{const n=f();return `<g class="troi ${cls}"><g>${n}</g><g transform="translate(390 0)">${n}</g></g>`};
  let s=nenTroi(buoi,tt,id);
  s+=lap(xa,'t-xa');
  s+=lap(pho,'t-giua');
  s+=`<rect y="104" width="390" height="2" fill="${P.le}"/><rect y="104" width="390" height="8" fill="${P.duong}"/>`;
  s+=lap(le,'t-gan');
  s+=`<rect y="99" width="390" height="13" fill="${P.duong}"/><rect y="99" width="390" height="1.4" fill="${P.le}"/>`;
  s+=lap(vach,'t-vach');
  // xe cộ: cùng chiều vượt / ngược chiều
  s+=`<g class="xe-vuot"><g transform="translate(0 110) scale(.92)">${veXe({mau:'#3F7FB0',thung:0,nguoi:nguoiNgau({mu:'bh',mumau:'#5DA9E9'})})}</g></g>
      <g class="xe-vuot v2"><g transform="translate(0 110)">${veOto({mau:R(['#ECECEC','#D8433A','#4E9A6A'])})}</g></g>
      <g class="oto-qua"><g transform="translate(0 106) scale(.82)">${veOto({mau:R(['#5DA9E9','#E0A33A','#D8433A','#ECECEC'])})}</g></g>
      <g class="oto-qua q3"><g transform="translate(0 106) scale(.8)">${veXe({mau:'#E0A33A',thung:0,nguoi:nguoiNgau({mu:'bh'})})}</g></g>`;
  s+=`<g transform="translate(160 111)"><g class="xe-rung">${veXe({mau:'#C0392B',nguoi:SHIP})}</g></g>`;
  s+=`<g id="lopXe"></g><g id="lopNg"></g>`+lopTT(tt,buoi)+`<g id="lopFx"></g>`;
  if(o&&o.huong<0) s=`<g transform="translate(390 0) scale(-1 1)">${s}</g>`;
  return {svg:mo(s,ttCanh(tt)),cua:null};
}
// ---- Đường quê ----
function canhQue(buoi,ctx,o){
  const P=BANG[buoi],tt=ctx.tt||'quang',id='q'+buoi,dem=buoi==='toi';
  const nui=`<path d="M0 70 L40 48 L80 66 L130 40 L180 64 L230 46 L290 66 L340 44 L392 64 V80 H0Z" fill="${dem?'#3A2E3E':'#9DB3A8'}" opacity=".9"/>`;
  const ruong=(x0)=>{let s=`<rect x="${x0}" y="72" width="392" height="16" fill="${dem?'#3F5034':buoi==='chieu'?'#B8A04A':'#8CC06A'}"/>`;for(let i=0;i<14;i++)s+=`<path d="M${x0+i*28} 88 L${x0+i*28+14} 72" stroke="${dem?'#4F6040':'#A8D47E'}" stroke-width="2"/>`;return s};
  const tre=(x0)=>{let s='';for(let i=0;i<3;i++){const x=x0+i*130+40;s+=`<g transform="translate(${x} 90)"><path d="M0 0 Q-2 -20 -6 -34 M3 0 Q4 -22 9 -32 M1 0 Q0 -24 1 -38" stroke="#4E7A3E" stroke-width="1.6" fill="none"/>${[[-6,-34],[9,-32],[1,-38],[-3,-26],[6,-24]].map(([a,b])=>`<ellipse cx="${a}" cy="${b}" rx="7" ry="3" fill="${dem?'#2F4A2A':'#5E9A48'}" transform="rotate(${a*3} ${a} ${b})"/>`).join('')}</g>
     <g transform="translate(${x+60} 90)"><path d="M0 0 h10 l-5 -9Z" fill="#E0C068"/><rect x="2" y="-4" width="6" height="4" fill="#C9A04E"/></g>`}return s};
  let s=nenTroi(buoi,tt,id)+nui;
  s+=`<g class="troi t-xa"><g>${ruong(0)}</g><g transform="translate(392 0)">${ruong(0)}</g></g>`;
  s+=`<rect y="88" width="390" height="24" fill="${dem?'#4A3426':'#C9A070'}"/><rect y="88" width="390" height="2" fill="#000" opacity=".1"/>`;
  s+=`<g class="troi t-gan"><g>${tre(0)}</g><g transform="translate(390 0)">${tre(0)}</g></g>`;
  s+=`<g transform="translate(160 106)"><g class="xe-rung">${veXe({mau:'#C0392B',nguoi:SHIP})}</g></g>`;
  s+=`<g id="lopXe"></g><g id="lopNg"></g>`+lopTT(tt,buoi)+`<g id="lopFx"></g>`;
  if(o&&o.huong<0) s=`<g transform="translate(390 0) scale(-1 1)">${s}</g>`;
  return {svg:mo(s,ttCanh(tt)),cua:null};
}
// ---- Điểm đến ----
function cuaKhach(x,mauCua,P){return `<rect x="${x-11}" y="80" width="22" height="24" fill="#FFD98A"/><g class="cua" id="cuaTiem" style="transform-origin:${x-10}px 92px"><rect x="${x-10}" y="80" width="20" height="24" fill="${mauCua}"/><rect x="${x-7}" y="83" width="14" height="9" rx="1" fill="#FFE3A0" opacity=".85"/><circle cx="${x+7}" cy="94" r="1" fill="#F0B43F"/></g>`}
function canhDen(kieu,buoi,ctx){
  const P=BANG[buoi],tt=ctx.tt||'quang',id='d'+kieu+buoi,dem=buoi==='toi';
  let s=nenTroi(buoi,tt,id),cua=200;
  if(kieu==='chungcu'){
    s+=`<rect x="20" y="40" width="70" height="64" fill="${P.xa2}"/><rect x="300" y="30" width="80" height="74" fill="${P.xa2}"/>`;
    for(let r=0;r<5;r++)for(let c=0;c<4;c++){s+=`<rect x="${28+c*15}" y="${46+r*11}" width="8" height="6" fill="${P.cx}" opacity="${(r+c)%3?.9:.4}"/><rect x="${308+c*17}" y="${36+r*12}" width="9" height="7" fill="${P.cx}" opacity="${(r*c)%3?.85:.35}"/>`}
    s+=`<rect x="130" y="8" width="140" height="96" fill="${dem?'#6E5A56':'#D8CFC4'}"/><rect x="130" y="8" width="140" height="4" fill="#000" opacity=".12"/>`;
    for(let r=0;r<6;r++)for(let c=0;c<6;c++)s+=`<rect x="${138+c*22}" y="${16+r*10.5}" width="12" height="6.4" rx=".8" fill="${dem?((r+c)%4?'#FFD46A':'#5A4844'):'#A9C8D8'}"/><rect x="${136+c*22}" y="${22.4+r*10.5}" width="16" height="1" fill="#000" opacity=".12"/>`;
    s+=`<rect x="178" y="76" width="44" height="3" fill="#5A4844"/><text x="200" y="74" text-anchor="middle" font-family="Inter,sans-serif" font-size="4.4" font-weight="800" fill="${dem?'#FFE3A0':'#5A4844'}">TÒA A</text>`;
    s+=cuaKhach(200,'#5A6B7A',P)+`<rect x="150" y="96" width="8" height="8" rx="1" fill="#C2704A"/><circle cx="154" cy="93" r="5" fill="#5E9A58"/><rect x="242" y="96" width="8" height="8" rx="1" fill="#C2704A"/><circle cx="246" cy="93" r="5" fill="#5E9A58"/>`;
  }
  if(kieu==='nhaque'){
    s+=`<path d="M0 104 V84 Q100 70 200 82 T390 78 V104Z" fill="${dem?'#3F5034':'#8CC06A'}"/>`;
    s+=`<g transform="translate(70 104)"><path d="M0 0 Q-2 -24 -8 -40 M4 0 Q6 -26 12 -38 M1 0 Q0 -28 2 -44" stroke="#4E7A3E" stroke-width="1.8" fill="none"/>${[[-8,-40],[12,-38],[2,-44],[-4,-30],[8,-28],[-10,-22]].map(([a,b])=>`<ellipse cx="${a}" cy="${b}" rx="8" ry="3.2" fill="${dem?'#2F4A2A':'#5E9A48'}" transform="rotate(${a*3} ${a} ${b})"/>`).join('')}</g>`;
    s+=`<path d="M140 52 L200 34 L260 52Z" fill="#B5523A"/>`+[0,1,2,3].map(i=>`<path d="M${150+i*28} ${50-i*0} h18" stroke="#8E3A28" stroke-width=".8"/>`).join('')+
       `<rect x="146" y="52" width="108" height="52" fill="${dem?'#B08A50':'#F0D27A'}"/><rect x="146" y="52" width="108" height="3" fill="#000" opacity=".1"/>
       <rect x="160" y="62" width="16" height="14" fill="${dem?'#FFD46A':'#6E4232'}"/><path d="M168 62 v14 M160 69 h16" stroke="#8A5A32" stroke-width="1"/>
       <rect x="224" y="62" width="16" height="14" fill="${dem?'#FFD46A':'#6E4232'}"/><path d="M232 62 v14 M224 69 h16" stroke="#8A5A32" stroke-width="1"/>`;
    s+=cuaKhach(200,'#7A4A2A',P);
    s+=`<g transform="translate(300 104)"><path d="M-16 0 Q-14 -22 0 -24 Q14 -22 16 0Z" fill="#E0C068"/><path d="M-10 -8 h20 M-12 -15 h24" stroke="#C9A04E" stroke-width=".8"/><rect x="-1" y="-28" width="2" height="5" fill="#6B4630"/></g>`;
    s+=`<path d="M100 104 V92 M110 104 V92 M120 104 V92 M96 96 H124" stroke="#8A6A4A" stroke-width="1.2"/>`;
  }
  if(kieu==='caphe'){
    cua=232;
    [[0,34,58,0],[35,40,44,1],[76,34,62,2],[112,36,50,3],[262,34,56,4],[297,40,48,5],[338,52,60,6]].forEach(([x,w,h,i])=>s+=nhaOng(x,w,h,MAU_NHA[i],P,dem,i));
    s+=`<g transform="translate(135 104)"><rect x="-1.6" y="-16" width="3.2" height="16" fill="#6B4630"/><circle cx="0" cy="-22" r="8" fill="#4E8E4E"/><circle cx="-4" cy="-19" r="5" fill="#5EA25A"/></g>`;
    s+=`<rect x="150" y="34" width="110" height="70" fill="${dem?'#5E7A6A':'#E6EDE2'}"/><rect x="146" y="30" width="118" height="5" fill="#3E5A4A"/>
       <rect x="172" y="38" width="66" height="10" rx="2" fill="#3E5A4A"/><text x="205" y="45.4" text-anchor="middle" font-family="Inter,sans-serif" font-size="6" font-weight="800" letter-spacing="1" fill="#FFF4E2">CÀ PHÊ</text>`;
    for(let i=0;i<8;i++) s+=`<path class="hien" style="animation-delay:${i*.15}s;transform-origin:${152+i*13.5}px 52px" d="M${150+i*13.5} 52 h13.5 l-.5 5 a6.5 3.4 0 0 1 -12.5 0Z" fill="${i%2?'#FFF6EA':'#4E8A6A'}"/>`;
    s+=`<rect x="158" y="64" width="52" height="22" rx="2" fill="${dem?'#FFD46A':'#BFDCE0'}"/><path d="M184 64 v22" stroke="#3E5A4A" stroke-width="1"/>`;
    s+=cuaKhach(232,'#3E5A4A',P);
    // bàn ghế ngoài + khách ngồi
    s+=`<g transform="translate(110 104)"><rect x="-8" y="-11" width="16" height="1.6" fill="#7A4A32"/><rect x="-1" y="-10" width="2" height="10" fill="#7A4A32"/>
       <rect x="-2.6" y="-14" width="2.6" height="3" fill="#fff"/><path class="khoi" d="M-1.3 -15 q1 -2 0 -4" stroke="#fff" stroke-width=".5" fill="none"/>
       <g transform="translate(-13 0)"><rect x="-2.6" y="-6" width="5.2" height="1.4" fill="#7A4A32"/><rect x="-2" y="-5" width="1" height="5" fill="#7A4A32"/><rect x="1" y="-5" width="1" height="5" fill="#7A4A32"/>
         <rect x="-3" y="-15" width="6" height="9" rx="2.4" fill="#5A6B7A"/><line x1="1" y1="-7" x2="5" y2="-7" stroke="#3A3A48" stroke-width="2.2"/><line x1="5" y1="-7" x2="5" y2="0" stroke="#3A3A48" stroke-width="2"/><circle cx="0" cy="-18.4" r="3" fill="#F2C6A0"/><path d="M-3 -18.6 a3 3 0 0 1 6 0Z" fill="#2A1A14"/></g>
       <g transform="translate(13 0) scale(-1 1)"><rect x="-2.6" y="-6" width="5.2" height="1.4" fill="#7A4A32"/><rect x="-2" y="-5" width="1" height="5" fill="#7A4A32"/><rect x="1" y="-5" width="1" height="5" fill="#7A4A32"/>
         <path d="M-3 -15 h6 l1.4 9 h-8.8Z" fill="#C9708A"/><line x1="1" y1="-7" x2="5" y2="-7" stroke="#F2C6A0" stroke-width="2"/><line x1="5" y1="-7" x2="5" y2="0" stroke="#F2C6A0" stroke-width="1.8"/><circle cx="0" cy="-18.4" r="3" fill="#F2C6A0"/><path d="M-3 -18.6 a3 3 0 0 1 6 0 q-3 -1 -6 0 M-3 -18.6 q-1 4 0 6 h2Z" fill="#5A3A22"/></g></g>`;
    s+=`<rect x="276" y="96" width="9" height="8" rx="1" fill="#C2704A"/><circle cx="280.5" cy="92" r="6" fill="#5E9A58"/>`;
  }
  s+=`<g id="lopNg"></g><rect y="104" width="390" height="8" fill="${kieu==='nhaque'?(dem?'#4A3426':'#C9A070'):P.duong}"/><rect y="104" width="390" height="2" fill="${P.le}"/><g id="lopXe"></g>`+lopTT(tt,buoi)+`<g id="lopFx"></g>`;
  return {svg:mo(s,ttCanh(tt)),cua};
}
// ---- Bên trong tiệm ----
function canhTrong(buoi,ctx){
  const P=BANG[buoi],id='tr'+buoi,dem=buoi==='toi';
  const ngoai=['amu','mua','tuyet','gio','bao'].includes(ctx.tt)?TROI_XAM[buoi]:[P.t1,P.t2];
  let s=`<defs><linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${ngoai[0]}"/><stop offset="1" stop-color="${ngoai[1]}"/></linearGradient>
   <radialGradient id="${id}d"><stop offset="0" stop-color="#FFE7A8" stop-opacity=".7"/><stop offset="1" stop-color="#FFE7A8" stop-opacity="0"/></radialGradient></defs>
   <rect width="390" height="112" fill="#F3DDC0"/><rect width="390" height="40" fill="#EBCDA8"/>
   ${Array.from({length:20},(_,i)=>`<rect x="${i*20}" y="0" width="1" height="104" fill="#000" opacity=".03"/>`).join('')}`;
  // cửa sổ nhìn ra ngoài
  s+=`<rect x="52" y="16" width="56" height="38" rx="2" fill="url(#${id}w)"/><path d="M80 16 v38 M52 35 h56" stroke="#8B4D32" stroke-width="2"/><rect x="50" y="14" width="60" height="42" rx="3" fill="none" stroke="#8B4D32" stroke-width="2.4"/>`+lopTT(ctx.tt==='bao'?'mua':ctx.tt,buoi).replace('<rect width="390" height="112"','<rect width="0" height="0"').replace(/<g stroke/,'<g clip-path="url(#'+id+'c)" stroke');
  s=s.replace('</defs>',`<clipPath id="${id}c"><rect x="52" y="16" width="56" height="38"/></clipPath></defs>`);
  // kệ bánh mì sau
  s+=`<rect x="124" y="18" width="70" height="2.4" fill="#8B4D32"/><rect x="124" y="34" width="70" height="2.4" fill="#8B4D32"/><rect x="124" y="50" width="70" height="2.4" fill="#8B4D32"/>`;
  [18,34,50].forEach((y,r)=>{for(let i=0;i<6;i++)s+=`<ellipse cx="${130+i*11}" cy="${y-2.6}" rx="${r===1?4.6:3.6}" ry="2.4" fill="${['#D98E45','#C27A30','#E6A85A'][(i+r)%3]}"/><path d="M${128+i*11} ${y-3.4} l3 -1" stroke="#F3C98B" stroke-width=".6"/>`});
  // lò nướng
  s+=`<rect x="206" y="22" width="44" height="40" rx="3" fill="#6E5A56"/><rect x="212" y="30" width="32" height="20" rx="2" fill="#2A1A14"/><rect class="lo" x="214" y="32" width="28" height="16" rx="1.5" fill="#F7A23B"/><text x="228" y="58.6" text-anchor="middle" font-family="Inter,sans-serif" font-size="3.6" font-weight="800" fill="#FFE3A0">LÒ NƯỚNG</text>`;
  // bảng giá
  s+=`<rect x="266" y="16" width="56" height="34" rx="2" fill="#3E2216"/><text x="294" y="25" text-anchor="middle" font-family="Inter,sans-serif" font-size="4.8" font-weight="800" fill="#FFE3A0">MENU</text>
     ${['Bánh kem  250k','Croissant  35k','Su kem  15k'].map((t,i)=>`<text x="270" y="${32+i*6}" font-family="Inter,sans-serif" font-size="3.4" fill="#FFF4E2">${t}</text>`).join('')}`;
  // đèn thả
  [150,236,330].forEach((x,i)=>s+=`<g class="dentha" style="transform-origin:${x}px 0px;animation-delay:${i*.5}s"><path d="M${x} 0 v10" stroke="#5A3322" stroke-width=".6"/><path d="M${x-5} 15 Q${x} 7 ${x+5} 15Z" fill="#C27A1E"/><circle cx="${x}" cy="16" r="12" fill="url(#${id}d)"/></g>`);
  // cửa vào bên trái
  s+=`<rect x="10" y="58" width="30" height="46" fill="#8B4D32"/><rect x="13" y="61" width="24" height="43" fill="url(#${id}w)"/><g class="cua" id="cuaTiem" style="transform-origin:13px 82px"><rect x="13" y="61" width="24" height="43" fill="#A0603E"/><rect x="16" y="64" width="18" height="18" rx="1" fill="#FFE3A0" opacity=".7"/><circle cx="33" cy="86" r="1" fill="#F0B43F"/></g>
     <path d="M25 54 v3" stroke="#5A3322" stroke-width=".5"/><circle class="chuong" style="transform-origin:25px 54px" cx="25" cy="58.4" r="1.8" fill="#F0B43F"/>`;
  s+=`<g id="lopSau"></g>`;
  // quầy kính trưng bày
  s+=`<rect x="170" y="70" width="150" height="34" rx="2" fill="#8B4D32"/><rect x="174" y="72" width="142" height="20" rx="1.5" fill="#FFF6E4"/><rect x="174" y="72" width="142" height="20" rx="1.5" fill="#BFE0EA" opacity=".25"/>
     <rect x="174" y="82" width="142" height="1" fill="#D9B48A"/>`;
  const banh=[['#F4B7B3','#fff'],['#8B4A2E','#F7E6D2'],['#CFE2B2','#fff'],['#F7E6D2','#8B4A2E'],['#FFD98A','#fff'],['#F4B7B3','#8B4A2E']];
  for(let i=0;i<6;i++){const x=184+i*22;s+=`<rect x="${x-5}" y="76" width="10" height="5" rx="1" fill="${banh[i][0]}"/><path d="M${x-5} 77 q2.5 -2 5 0 q2.5 -2 5 0" stroke="${banh[i][1]}" stroke-width="1.1" fill="none"/><circle cx="${x}" cy="74.6" r="1" fill="#D8433A"/>
     <ellipse cx="${x-3}" cy="89.6" rx="2.6" ry="1.6" fill="#D98E45"/><ellipse cx="${x+3}" cy="89.6" rx="2.6" ry="1.6" fill="#E6A85A"/>`}
  s+=`<rect x="290" y="62" width="20" height="8" rx="1" fill="#5A4844"/><rect x="292" y="58" width="12" height="5" rx="1" fill="#8FC3E8"/>`;
  // chậu cây + sàn
  s+=`<rect x="350" y="94" width="10" height="10" rx="1" fill="#C2704A"/><path d="M355 94 q-6 -8 -2 -16 M355 94 q5 -7 2 -15 M355 94 v-18" stroke="#5E8D55" stroke-width="2.2" fill="none" stroke-linecap="round" class="cay" style="transform-origin:355px 94px"/>`;
  s+=`<g id="lopNg"></g><rect y="104" width="390" height="8" fill="#C9955E"/>${Array.from({length:20},(_,i)=>`<rect x="${i*20}" y="104" width="10" height="8" fill="#B78450"/>`).join('')}<g id="lopXe"></g><g id="lopFx"></g>`;
  return {svg:mo(s,'trong'),cua:25};
}
// ---- Cận cảnh mở màn ----
function canhMatMeo(buoi){
  const nen=buoi==='toi'?'#1C1420':'#2A1E18';
  const mat=(x)=>`<g transform="translate(${x} 58)"><ellipse rx="34" ry="24" fill="#C8E05A"/><ellipse rx="34" ry="24" fill="url(#mmg)"/><ellipse class="dongtu" rx="6" ry="20" fill="#1A1410"/><circle cx="-10" cy="-9" r="5" fill="#fff" opacity=".85"/><circle cx="8" cy="8" r="2" fill="#fff" opacity=".6"/>
     <g class="mi"><rect x="-40" y="-52" width="80" height="78" fill="#4A4A50"/><path d="M-36 26 Q0 32 36 26" stroke="#2A2A30" stroke-width="2" fill="none"/></g></g>`;
  const s=`<defs><radialGradient id="mmg"><stop offset=".4" stop-color="#E6F08A" stop-opacity="0"/><stop offset="1" stop-color="#8AA83A"/></radialGradient><clipPath id="mmc"><ellipse cx="0" cy="0" rx="34" ry="24"/></clipPath></defs>
   <rect width="390" height="112" fill="#4A4A50"/><rect width="390" height="112" fill="${nen}" opacity=".25"/>
   ${Array.from({length:24},(_,i)=>`<path d="M${i*17} ${i%2?8:104} q4 ${i%2?6:-6} 8 0" stroke="#3A3A40" stroke-width="1.4" fill="none"/>`).join('')}
   ${mat(130).replace('<g transform="translate(130 58)">','<g transform="translate(130 58)" clip-path="url(#mmc)">')}${mat(260).replace('<g transform="translate(260 58)">','<g transform="translate(260 58)" clip-path="url(#mmc)">')}
   <path d="M187 92 l8 6 8 -6Z" fill="#E59AA0"/><path d="M150 96 h-60 M150 102 h-56 M240 96 h60 M240 102 h56" stroke="#D8D8DC" stroke-width="1" opacity=".7"/>`;
  return {svg:mo(s,'canh-meo'),cua:null};
}
function canhMatShip(buoi){return canhMatNguoi(buoi,'ship')}
// Khung cao: nền mờ phủ kín bìa, người to hơn đặt lệch phải, cả người nằm trên nút Check-in
const AX_MAT_CAO={k:1.3,vx:-69,vy:-4.9};
function canhMatNguoiCao(buoi,kieu,CAO){
  const c=canhMatNguoi(buoi,kieu,'thang'),A=AX_MAT_CAO;
  const s=`<g transform="scale(1 ${(CAO/112).toFixed(4)})">${c.nen}</g>
    <svg x="0" y="0" width="390" height="${CAO}" viewBox="${A.vx} ${A.vy} ${(390/A.k).toFixed(2)} ${(CAO/A.k).toFixed(2)}" preserveAspectRatio="none" overflow="hidden">${c.nguoi}<g id="lopNg"></g><g id="lopXe"></g><g id="lopFx"></g></svg>`;
  return {svg:`<svg class="canh tt-canh-ship khungcao" viewBox="0 0 390 ${CAO}" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">${s}</svg>`,cua:null};
}
function canhMatNguoi(buoi,kieu,tay){
  const P=BANG[buoi],dem=buoi==='toi';
  const AOC={ship:'#E07A2F',bep:'#FBF6EE',banhang:'#F3E3C8'}[kieu],AOT={ship:'#C9661E',bep:'#E2D8CA',banhang:'#8B4D32'}[kieu];
  // nền: mặt tiền tiệm bánh nhòe phía sau
  const nen=`<rect width="390" height="112" fill="${dem?'#3A2A30':P.t2}"/>
    <g style="filter:blur(4px)">
     <rect x="0" y="0" width="390" height="70" fill="${dem?'#5A3A2C':'#E3B990'}"/>

     ${[20,80,140,250,310].map(x=>`<path d="M${x} 52 v-22 a14 14 0 0 1 28 0 v22Z" fill="${dem?'#FFD46A':'#8E5A3E'}"/>`).join('')}
     <rect x="0" y="62" width="390" height="6" fill="${dem?'#3A2218':'#7B4430'}"/>
     ${Array.from({length:14},(_,i)=>`<path d="M${i*28} 68 h28 v8 a14 7 0 0 1 -28 0Z" fill="${i%2?'#FFF6EA':'#DC7440'}"/>`).join('')}
     <rect x="0" y="84" width="390" height="28" fill="${dem?'#FFE2A0':'#FBE3B0'}"/>
     ${[30,90,300,360].map((x,i)=>`<circle cx="${x}" cy="94" r="8" fill="${['#F4B7B3','#8B4A2E','#CFE2B2','#F7E6D2'][i]}"/>`).join('')}
    </g>
    <g style="filter:blur(1.4px)" opacity=".8"><rect x="250" y="8" width="118" height="20" rx="4" fill="#FFF4E2"/><text x="309" y="23" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="800" letter-spacing="2" fill="#5A2E1E">JERRY BAKERY</text></g>
    <rect width="390" height="112" fill="#2A1810" opacity="${dem?.45:.38}"/>
    ${Array.from({length:10},(_,i)=>`<circle cx="${(i*41+12)%390}" cy="${12+(i*17)%60}" r="${5+i%3*3}" fill="#FFE9B0" opacity="${dem?.2:.12}" style="filter:blur(1px)"/>`).join('')}`;
  const nguoi=`
   <g class="mat-ship" style="transform-origin:150px 120px">
    <path d="M104 112 Q108 88 150 84 Q192 88 196 112Z" fill="${AOC}"/><rect x="104" y="111" width="92" height="60" fill="${AOC}"/>${kieu==='banhang'?`<rect x="130" y="111" width="40" height="60" fill="#8B4D32"/>`:''}${kieu==='bep'?`<circle cx="140" cy="118" r="1.6" fill="#C9B8A0"/><circle cx="160" cy="118" r="1.6" fill="#C9B8A0"/>`:''}
    ${kieu==='ship'?`<path d="M140 87 l10 9 10 -9" fill="none" stroke="#FFF4E2" stroke-width="2.4"/>`:''}
    ${kieu==='bep'?`<path d="M136 86 L150 100 L164 86" fill="none" stroke="#E2D8CA" stroke-width="1.4"/><path d="M140 88 q10 6 20 0 l-3 6 q-7 3 -14 0Z" fill="#D8433A"/>${[[140,100],[160,100],[140,108],[160,108]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.6" fill="#C9B8A0"/>`).join('')}`:''}
    ${kieu==='banhang'?`<path d="M136 86 L150 96 L164 86" fill="none" stroke="#fff" stroke-width="2"/><path d="M128 112 L132 92 M172 112 L168 92" stroke="#8B4D32" stroke-width="4"/><rect x="130" y="100" width="40" height="12" fill="#8B4D32"/><text x="150" y="109" text-anchor="middle" font-family="Inter,sans-serif" font-size="5.4" font-weight="800" fill="#FFE3A0">JERRY</text>`:''}
    <rect x="144" y="78" width="12" height="9" fill="#D9A07A"/>
    <ellipse cx="120.5" cy="58" rx="4.6" ry="6.4" fill="#E0A880"/><ellipse cx="121.4" cy="58" rx="2.2" ry="3.6" fill="#D4936C"/><ellipse cx="179.5" cy="58" rx="4.6" ry="6.4" fill="#E0A880"/><ellipse cx="178.6" cy="58" rx="2.2" ry="3.6" fill="#D4936C"/>
    ${kieu==='banhang'?`<circle cx="150" cy="13" r="11" fill="#3A2418"/><path d="M140 14 q10 -6 20 0" stroke="#5A3A26" stroke-width="1.2" fill="none"/><rect x="141" y="20" width="18" height="4" rx="2" fill="#D8433A"/>`:''}
    <ellipse cx="150" cy="50" rx="30" ry="32" fill="#E8B48A"/>
    ${kieu==='banhang'?`<path d="M119.6 50 Q118 20 150 18 Q182 20 180.4 50 Q176 34 164 30 Q156 38 136 36 Q124 38 119.6 50Z" fill="#3A2418"/><path d="M150 19 q-6 8 -16 12" stroke="#5A3A26" stroke-width="1" fill="none"/><path d="M121 46 Q124 30 150 28 Q174 29 179 44 Q170 40 162 42 Q156 48 146 47 Q138 52 130 47 Q125 46 121 46Z" fill="#3A2418"/><path d="M146 30 q-4 9 -14 14 M160 31 q-2 8 -10 13" stroke="#5A3A26" stroke-width=".9" fill="none"/>`
     :`<path d="M124 46 q6 7 14 4 q-2 -1 -2 -4 q6 5 14 3 q-2 -1 -2 -4 q8 5 16 2 q-3 -1 -3 -3 q6 3 12 2 q-1 -2 1 -2Z" fill="#2A1A14"/>`}
    ${kieu==='ship'?`<path d="M118 46 a33 35 0 0 1 64 0 q-8 -5 -32 -5 q-24 0 -32 5Z" fill="#E07A2F"/><rect x="118" y="41" width="64" height="5" rx="2.5" fill="#C9661E"/><path d="M134 20 q16 -7 32 0" stroke="#fff" stroke-width="3" opacity=".5" fill="none"/>`:''}
    ${kieu==='bep'?`<path d="M121 44 Q117 60 124 71 Q125 58 127.6 48Z M179 44 Q183 60 176 71 Q175 58 172.4 48Z" fill="#3A2418"/><path d="M146 75.6 q4 1.6 8 0" stroke="#E07A7A" stroke-width="1" fill="none"/>`:''}
    ${kieu==='bep'?`<rect x="122" y="36" width="56" height="10" rx="2" fill="#fff" stroke="#E6DCCF" stroke-width=".6"/><circle cx="130" cy="28" r="11" fill="#fff"/><circle cx="150" cy="22" r="14" fill="#fff"/><circle cx="170" cy="28" r="11" fill="#fff"/><rect x="124" y="26" width="52" height="12" fill="#fff"/><path d="M136 30 v6 M150 28 v8 M164 30 v6" stroke="#EDE5DA" stroke-width="1"/>`:''}
    <g class="chop-mat" style="transform-origin:150px 58px"><ellipse cx="138" cy="58" rx="3.4" ry="4.2" fill="#2A1A14"/><ellipse cx="162" cy="58" rx="3.4" ry="4.2" fill="#2A1A14"/><circle cx="139.2" cy="56.6" r="1.2" fill="#fff"/><circle cx="163.2" cy="56.6" r="1.2" fill="#fff"/></g>
    <path d="M133 52 q5 -2.4 9 0 M158 52 q5 -2.4 9 0" stroke="#2A1A14" stroke-width="1.2" fill="none" stroke-linecap="round"/>
    <ellipse cx="131" cy="67" rx="4.4" ry="2.6" fill="#F29A8A" opacity=".6"/><ellipse cx="169" cy="67" rx="4.4" ry="2.6" fill="#F29A8A" opacity=".6"/>
    <path d="M141 68 q9 9 18 0" fill="#fff" stroke="#8A3A2A" stroke-width="1.4"/>
    ${tay==='thang'?`<g transform="translate(7 0)"><g class="vay-tay" style="transform-origin:190px 108px">
      <path d="M182 171 V112 L192 86 L204 91 L196 112 V171Z" fill="${AOC}"/>
      <g transform="translate(201 73) rotate(18) scale(.88)">
        <rect x="-10" y="-6" width="20" height="20" rx="9" fill="#E8B48A"/>
        ${[-6.6,-2.2,2.2,6.6].map((x,i)=>`<rect x="${x-2.1}" y="${-17+Math.abs(i-1.5)*1.8}" width="4.2" height="14" rx="2.1" fill="#E8B48A"/>`).join('')}
        <rect x="-12.4" y="-5" width="4.6" height="13" rx="2.3" fill="#E8B48A" transform="rotate(-30 -9 6)"/>
        <path d="M-5 9 q5 2.6 10 0" stroke="#C98B65" stroke-width=".9" fill="none"/>
      </g>
      <rect x="190" y="84" width="16" height="7" rx="3.5" fill="${AOT}" transform="rotate(22 198 87.5)"/>
    </g></g>`:`    <g transform="translate(15 2)"><g class="vay-tay" style="transform-origin:189px 106px">
      <path d="M182 171 V112 Q184 98 192 86 L204 91 Q197 101 196 112 V171Z" fill="${AOC}"/><path d="M182 171 V112 Q184 98 192 86" stroke="${AOT}" stroke-width=".8" fill="none" opacity=".6"/>
      <g transform="translate(201 73) rotate(10) scale(.88)">
        <rect x="-10" y="-6" width="20" height="20" rx="9" fill="#E8B48A"/>
        ${[-6.6,-2.2,2.2,6.6].map((x,i)=>`<rect x="${x-2.1}" y="${-17+Math.abs(i-1.5)*1.8}" width="4.2" height="14" rx="2.1" fill="#E8B48A"/>`).join('')}
        <rect x="-12.4" y="-5" width="4.6" height="13" rx="2.3" fill="#E8B48A" transform="rotate(-30 -9 6)"/>
        <path d="M-5 9 q5 2.6 10 0" stroke="#C98B65" stroke-width=".9" fill="none"/>
      </g>
      <rect x="191" y="84" width="16" height="7" rx="3.5" fill="${AOT}" transform="rotate(22 199 87)"/>
    </g></g>`}
   </g>`;
  const s=nen+nguoi;
  return {svg:mo(s,'canh-ship'),cua:null,nen,nguoi};
}
const CSS_PHU=`
.canh .troi{animation:troi linear infinite}
.canh .t-xa{animation-duration:40s}.canh .t-giua{animation-duration:16s}.canh .t-gan{animation-duration:6s}.canh .t-vach{animation-duration:1.1s}
@keyframes troi{from{transform:translateX(0)}to{transform:translateX(-390px)}}
.canh .xe-rung{animation:rung .35s ease-in-out infinite alternate}@keyframes rung{from{transform:translateY(0)}to{transform:translateY(-.7px)}}
.canh .oto-qua{animation:otoqua 6.5s linear infinite;transform:translateX(460px)}.canh .oto-qua.q3{animation-duration:8.4s;animation-delay:3.2s}
.canh .xe-vuot{animation:xevuot 9s linear infinite;transform:translateX(-60px)}.canh .xe-vuot.v2{animation-duration:12s;animation-delay:4.5s}
@keyframes xevuot{0%{transform:translateX(-60px)}55%{transform:translateX(450px)}100%{transform:translateX(450px)}}
@keyframes otoqua{0%{transform:translateX(460px) scaleX(-1)}35%{transform:translateX(-60px) scaleX(-1)}100%{transform:translateX(-60px) scaleX(-1)}}
.canh .giotmua.xien{animation-duration:.4s}
.canh .chop{animation:chop 7s linear infinite}@keyframes chop{0%,88%,92%,96%,100%{opacity:0}89%,94%{opacity:.55}}
.canh .lo{animation:lo 2.4s ease-in-out infinite}@keyframes lo{0%,100%{fill:#F7A23B}50%{fill:#FFC45A}}
.canh .dentha{animation:cay 4s ease-in-out infinite}
.canh .mi{animation:mi 3.4s ease-in-out forwards}
@keyframes mi{0%,8%{transform:translateY(0)}28%,44%{transform:translateY(-54px)}50%{transform:translateY(0)}56%,72%{transform:translateY(-54px)}78%{transform:translateY(-8px)}84%,100%{transform:translateY(-54px)}}
.canh .dongtu{animation:dongtu 3.4s ease-in-out forwards}@keyframes dongtu{0%,30%{transform:scaleX(1)}60%,100%{transform:scaleX(.45)}}
.canh .vay-tay{animation:vay .45s ease-in-out infinite alternate}@keyframes vay{from{transform:rotate(-12deg)}to{transform:rotate(14deg)}}
.canh .chop-mat{animation:chopmat 3s steps(1) infinite;transform-origin:195px 60px}@keyframes chopmat{0%,60%,66%,100%{transform:scaleY(1)}62%{transform:scaleY(.1)}}
.canh .mat-ship{animation:matship 3.2s ease-in-out forwards}@keyframes matship{0%{transform:scale(1.15)}20%{transform:scale(1)}100%{transform:scale(1.03)}}
.canh .chuong.reo{animation:reo .5s ease-in-out 3}@keyframes reo{0%,100%{transform:rotate(0)}50%{transform:rotate(25deg)}}
.canh .co-xe{animation:co .6s ease-in-out infinite}
`;
// ---- Góc máy cận: cốc cà phê + bánh bên cửa sổ nhìn ra phố ----
function canhCuaSo(buoi,ctx){
  const P=BANG[buoi],tt=ctx.tt||'quang',id='cs'+buoi,dem=buoi==='toi',xam=['amu','mua','bao','tuyet'].includes(tt);
  const troi=dem?['#1E2A4A','#3A3C6A']:xam?TROI_XAM[buoi]:[P.t1,P.t2];
  let ng=`<rect width="390" height="112" fill="url(#${id}t)"/>`;
  if(dem&&!xam){ng+=Array.from({length:26},(_,i)=>`<path class="sao" style="animation-delay:${(i*.41)%3}s" d="M${(i*53)%390} ${(i*29)%46+4} m0 -1.6 l.5 1.1 1.1 .5 -1.1 .5 -.5 1.1 -.5 -1.1 -1.1 -.5 1.1 -.5Z" fill="#FFF3DA"/>`).join('');
    ng+=`<circle cx="320" cy="22" r="11" fill="#FFF1C2"/><circle cx="325" cy="18" r="10" fill="${troi[0]}"/><circle cx="318" cy="24" r="22" fill="#FFF1C2" opacity=".08"/>`}
  else if(!xam) ng+=`<circle cx="320" cy="22" r="10" fill="${P.mt}"/><circle cx="320" cy="22" r="20" fill="${P.mt}" opacity=".2"/>`+veMay(120,16,.6,buoi,0,'',0)+veMay(230,10,.45,buoi,0,'may2',0);
  else ng+=veMay(90,12,1,buoi,1,'',0)+veMay(240,14,.9,buoi,1,'may2',0);
  // dãy phố bên kia đường
  [[0,40,52,0],[41,34,44,3],[76,44,58,5],[121,36,46,1],[158,42,60,2],[201,34,42,6],[236,46,56,7],[283,36,48,4],[320,44,62,1],[365,30,44,3]].forEach(([x,w,h,i])=>ng+=`<g transform="translate(0 -14)">${nhaOng(x,w,h,MAU_NHA[i],P,dem,i)}</g>`);
  // dây đèn trang trí
  ng+=`<path d="M0 46 Q50 56 100 46 T200 46 T300 46 T400 46" stroke="#5A4030" stroke-width=".5" fill="none"/>`+Array.from({length:20},(_,i)=>{const x=i*20+10,y=46+Math.sin((x%100)/100*Math.PI)*7;return `<circle class="nhay" style="animation-delay:${(i%5)*.3}s" cx="${x}" cy="${y+1.4}" r="1.3" fill="${['#FFD46A','#FFE9A8','#F6C98A','#FFF1C9'][i%4]}"/>`}).join('');
  // hàng cây + đèn
  for(let i=0;i<4;i++){const x=40+i*100;ng+=`<g transform="translate(${x} 90)"><rect x="-1.6" y="-12" width="3.2" height="12" fill="#6B4630"/><circle cx="0" cy="-18" r="9" fill="${dem?'#2F5A3E':'#4E8E4E'}"/><circle cx="-5" cy="-15" r="5.6" fill="${dem?'#3A6A48':'#5EA25A'}"/><circle cx="5" cy="-20" r="5" fill="${dem?'#447A52':'#6BB25E'}"/></g>
    <rect x="${x+48}" y="62" width="1.6" height="28" fill="#2A1A14"/><rect x="${x+45.6}" y="59" width="6.4" height="3.4" rx="1" fill="#FFE5A0"/>${dem?`<circle cx="${x+48.8}" cy="62" r="12" fill="#FFE08A" opacity=".18"/>`:''}`}
  ng+=`<rect y="90" width="390" height="22" fill="${P.duong}"/><rect y="90" width="390" height="2" fill="${P.le}"/>`;
  // người đi lại, xe qua lại (hai chiều, tốc độ khác nhau)
  const nguoi=(cls,o,lui)=>`<g class="qua-pho ${cls}"><g transform="translate(0 94) scale(${lui?-1.1:1.1} 1.1)">${veNguoi(nguoiNgau(o))}</g></g>`;
  ng+=nguoi('p1')+nguoi('p2',{vay:1,tocdai:1},1)+nguoi('p3')+nguoi('p4',{bong:'#F48FB1'},1);
  ng+=`<g class="qua-pho x1"><g transform="translate(0 108) scale(1.25)">${veXe({mau:'#3F7FB0',thung:0,nguoi:nguoiNgau({mu:'bh',mumau:'#5DA9E9'})})}</g></g>
      <g class="qua-pho x2"><g transform="translate(0 108) scale(-1.2 1.2)">${veDap({nguoi:nguoiNgau()})}</g></g>`;
  if(dem) ng+=Array.from({length:9},(_,i)=>`<circle cx="${(i*47+20)%390}" cy="${50+(i*13)%40}" r="${4+i%3*2}" fill="${['#FFD46A','#F4A6A6','#8FD3F4'][i%3]}" opacity=".16"/>`).join('');
  ng+=lopTT(tt==='bao'?'mua':tt,buoi);
  let s=`<defs><clipPath id="${id}k"><rect x="40" y="6" width="310" height="80" rx="4"/></clipPath>
    <linearGradient id="${id}t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${troi[0]}"/><stop offset="1" stop-color="${troi[1]}"/></linearGradient>
    <linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8B4D32"/><stop offset="1" stop-color="#6E3A24"/></linearGradient></defs>
    <rect width="390" height="112" fill="${dem?'#5A3A2A':'#E9CFAE'}"/>
    <g clip-path="url(#${id}k)"><g style="filter:blur(.55px)">${ng}</g><rect x="40" y="6" width="310" height="80" fill="${dem?'#1E2A4A':'#fff'}" opacity="${dem?.08:.05}"/>
     ${tt==='mua'||tt==='bao'?Array.from({length:14},(_,i)=>`<path class="giotkinh" style="animation-delay:-${i*.7}s" d="M${60+i*21} ${10+(i*17)%40} q-.6 2 0 3.4 q.6 -1.4 0 -3.4Z" fill="#fff" opacity=".6"/>`).join(''):''}
     <path d="M60 6 L120 86 M200 6 L250 86" stroke="#fff" stroke-width="6" opacity=".06"/></g>
    <rect x="36" y="2" width="318" height="88" rx="6" fill="none" stroke="#8B4D32" stroke-width="7"/><path d="M195 6 V86" stroke="#8B4D32" stroke-width="4"/>
    <path d="M44 6 q10 30 2 80 h-6 V6Z M346 6 q-10 30 -2 80 h6 V6Z" fill="#E9C9A0" opacity=".9"/>
    <rect x="0" y="86" width="390" height="26" fill="url(#${id}b)"/><rect x="0" y="86" width="390" height="3" fill="#A86A44"/>`;
  s+=`<g transform="translate(150 98)"><ellipse cx="0" cy="2" rx="26" ry="5" fill="#000" opacity=".15"/><ellipse cx="0" cy="0" rx="24" ry="5" fill="#FFFDF8"/>
      <path d="M-14 -1 L10 -1 L14 -12 L-10 -12Z" fill="#F7E6D2"/><path d="M-10 -12 L14 -12 L12 -16 L-12 -16Z" fill="#F4B7B3"/><path d="M-12 -16 q3 -3 6 0 q3 -3 6 0 q3 -3 6 0 q3 -3 6 0" stroke="#fff" stroke-width="2" fill="none"/><circle cx="1" cy="-19.4" r="2.4" fill="#D8433A"/><path d="M1 -21.6 q1 -2 3 -2.4" stroke="#3F8A45" stroke-width=".8" fill="none"/></g>`;
  s+=`<g transform="translate(232 98)"><ellipse cx="0" cy="2" rx="18" ry="4" fill="#000" opacity=".15"/><ellipse cx="0" cy="0" rx="17" ry="4" fill="#FFFDF8"/>
      <path d="M-11 -24 h22 l-2 22 q-9 4 -18 0Z" fill="#F2B84B"/><path d="M11 -19 q8 0 7 7 q-1 6 -8 6" stroke="#F2B84B" stroke-width="3" fill="none"/>
      <ellipse cx="0" cy="-24" rx="11" ry="2.6" fill="#6B3A22"/><path d="M-4 -24.4 q4 -2 8 0 q-4 1.6 -8 0Z" fill="#E9C9A0" opacity=".9"/>
      <g fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".75"><path class="hoi" d="M-4 -29 q-3 -5 0 -9 q3 -4 0 -9"/><path class="hoi h2" d="M3 -29 q-3 -5 0 -9 q3 -4 0 -9"/></g></g>`;
  // chồng sách
  s+=`<g transform="translate(62 99)"><rect x="-17" y="-5" width="34" height="5" rx="1" fill="#7B5EA7"/><rect x="-17" y="-5" width="3" height="5" fill="#5E4688"/>
      <rect x="-15" y="-10" width="30" height="5" rx="1" fill="#C27A3E"/><rect x="-15" y="-10" width="3" height="5" fill="#9A5A2A"/>
      <rect x="-16" y="-14.4" width="31" height="4.4" rx="1" fill="#4E8A6A" transform="rotate(-4 0 -12)"/><path d="M-10 -12.4 h18" stroke="#E9D9C4" stroke-width=".5" transform="rotate(-4 0 -12)"/>
      <g transform="translate(2 -16.4)"><path d="M-13 0 Q-6 -3.2 0 0 Q6 -3.2 13 0 L13 1.6 Q6 -1.4 0 1.6 Q-6 -1.4 -13 1.6Z" fill="#FFFDF8" stroke="#D9C7B0" stroke-width=".4"/><path d="M0 0 v1.6" stroke="#C9B8A0" stroke-width=".5"/>
       ${[-10,-7,-4].map(x=>`<path d="M${x} ${-.4} h2.4" stroke="#B9A890" stroke-width=".35"/>`).join('')}${[3,6,9].map(x=>`<path d="M${x} ${-.4} h2.4" stroke="#B9A890" stroke-width=".35"/>`).join('')}</g></g>`;
  // lọ hoa thuỷ tinh
  s+=`<g transform="translate(104 98)"><path d="M-4 0 Q-6.6 -6 -3 -10 L-2 -14 H2 L3 -10 Q6.6 -6 4 0Z" fill="#CFE8F0" opacity=".85" stroke="#A9CCD8" stroke-width=".4"/><path d="M-3.6 -4 Q0 -2.6 3.6 -4" stroke="#8FC3D8" stroke-width=".5" fill="none"/>
      <path d="M0 -14 Q-2 -20 -6 -24 M0 -14 Q1 -21 3 -27 M0 -14 Q3 -18 8 -21" stroke="#5E8D55" stroke-width=".9" fill="none"/>
      <path d="M-3 -20 q-3 -1 -4 1 M2 -22 q3 -1 4 1" stroke="#7AB85C" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      ${[[-6,-24,'#F48FB1'],[3,-27,'#FFD46A'],[8,-21,'#F4A6A6']].map(([x,y,c])=>`<g transform="translate(${x} ${y})">${[0,72,144,216,288].map(r=>`<ellipse cx="0" cy="-1.6" rx="1.2" ry="1.8" fill="${c}" transform="rotate(${r})"/>`).join('')}<circle r=".9" fill="#F7C531"/></g>`).join('')}</g>`;
  // chậu sen đá
  s+=`<g transform="translate(278 98)"><path d="M-6 0 h12 l1.4 -7 h-14.8Z" fill="#E9E1D6" stroke="#CDBFAE" stroke-width=".4"/>
      ${[[-4,-9,-30],[4,-9,30],[0,-11,0],[-6,-8,-55],[6,-8,55]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="2.2" ry="3.6" fill="#8CC0A0" stroke="#6E9E82" stroke-width=".3" transform="rotate(${r} ${x} ${y})"/>`).join('')}</g>`;
  // nến (buổi tối)
  if(dem) s+=`<g transform="translate(194 98)"><rect x="-3" y="-7" width="6" height="7" rx="1" fill="#FFF4E2"/><path d="M0 -7 v-1.4" stroke="#5A4030" stroke-width=".4"/><path class="lua" d="M0 -12 q-1.6 2 0 3.6 q1.6 -1.6 0 -3.6Z" fill="#FFC45A"/><circle cx="0" cy="-10" r="9" fill="#FFD98A" opacity=".2"/></g>`;
  // chậu cây treo ở góc cửa sổ
  s+=`<g class="cay" style="transform-origin:72px 0px"><path d="M66 0 L64 12 M78 0 L80 12" stroke="#8A6A4A" stroke-width=".5"/><path d="M62 12 h20 l-2 7 h-16Z" fill="#C2704A"/>
      ${[[64,20,24],[70,22,30],[76,21,27],[81,20,22]].map(([x,y,l])=>`<path d="M${x} ${y-2} q${(x-72)*.4} ${l*.5} ${(x-72)*.2} ${l}" stroke="#4E8A4A" stroke-width=".8" fill="none"/>`+[0,1,2,3].map(k=>`<ellipse cx="${x+(x-72)*.12*k}" cy="${y+k*l/4}" rx="1.8" ry="1.2" fill="${k%2?'#6BB25E':'#5EA25A'}" transform="rotate(${(x-72)*4} ${x} ${y+k*l/4})"/>`).join('')).join('')}</g>`;
  s+=`<g transform="translate(318 100)"><path d="M-16 0 a16 15 0 0 1 32 0Z" fill="#E07A2F"/><rect x="-17" y="-2" width="34" height="3" rx="1.5" fill="#C9661E"/><path d="M-6 -12 q6 -3 12 0" stroke="#fff" stroke-width="2" opacity=".5" fill="none"/></g>`;
  s+=`<g id="lopNg"></g><g id="lopXe"></g><g id="lopFx"></g>`;
  return {svg:mo(s,'cuaso'),cua:null};
}
function canhTay(buoi,ctx){
  // góc từ trên nhìn xuống: tay thợ bánh đưa đĩa lên, tay bán hàng cầm lấy
  const dem=buoi==='toi';
  const vanGo=Array.from({length:8},(_,i)=>`<rect x="0" y="${i*14}" width="390" height="14" fill="${i%2?'#C99A6A':'#C3925F'}"/><path d="M0 ${i*14+13.4} H390" stroke="#A8784A" stroke-width=".6"/>`).join('')+
    Array.from({length:14},(_,i)=>`<path d="M${(i*67)%390} ${(i*23)%112} q14 -1 26 1" stroke="#B48352" stroke-width=".7" fill="none" opacity=".7"/>`).join('');
  const trangTri=`<g opacity=".9"><rect x="22" y="14" width="70" height="46" rx="4" fill="#F4ECE0" transform="rotate(-8 57 37)"/><path d="M26 22 H88 M26 30 H88 M26 38 H88 M26 46 H88" stroke="#E0C9C0" stroke-width="1.2" transform="rotate(-8 57 37)"/>
     <rect x="300" y="20" width="62" height="10" rx="5" fill="#E2C19A" transform="rotate(14 331 25)"/><rect x="292" y="22" width="8" height="6" rx="3" fill="#B98A5A" transform="rotate(14 331 25)"/><rect x="362" y="22" width="8" height="6" rx="3" fill="#B98A5A" transform="rotate(14 331 25)"/>
     ${[[318,74],[332,84],[346,72]].map(([x,y])=>`<path d="M${x} ${y-5} q5 0 5 6 q0 5 -5 6 q-5 -1 -5 -6 q0 -6 5 -6Z" fill="#D8433A"/><path d="M${x-2} ${y-5} l2 -2 2 2" stroke="#3F8A45" stroke-width="1" fill="none"/>`).join('')}
     ${Array.from({length:16},(_,i)=>`<circle cx="${50+(i*37)%90}" cy="${70+(i*13)%34}" r="${.6+i%3*.4}" fill="#FFFDF8" opacity=".7"/>`).join('')}</g>`;
  // bánh nhìn từ trên
  const B={
    gato:`<circle r="10" fill="#FFF6EA"/><circle r="10" fill="none" stroke="#F4B7B3" stroke-width="2"/>${[0,60,120,180,240,300].map(r=>`<circle cx="${7*Math.cos(r*Math.PI/180)}" cy="${7*Math.sin(r*Math.PI/180)}" r="1.8" fill="#FFFFFF" stroke="#F0D8C8" stroke-width=".4"/>`).join('')}<circle r="3.2" fill="#D8433A"/><path d="M-1 -3 l1 -1.6 1 1.6" stroke="#3F8A45" stroke-width=".8" fill="none"/>`,
    crepe:`<path d="M0 -11 L10 7 Q0 11 -10 7Z" fill="#F2C46E"/>${[0,1,2,3].map(i=>`<path d="M${-7.6+i*1.2} ${3-i*3.4} Q0 ${5-i*3.6} ${7.6-i*1.2} ${3-i*3.4}" stroke="#E0A24A" stroke-width=".7" fill="none"/>`).join('')}<path d="M-10 7 Q0 11 10 7" stroke="#C9843A" stroke-width="1.2" fill="none"/><circle cx="0" cy="-2" r="1.6" fill="#FFFDF8"/>`,
    burnt:`<circle r="10" fill="#E8C27A"/><circle r="8" fill="#B5652A"/><circle r="8" fill="url(#bcg)"/>${[[-3,-2,2.6],[3,2,2],[1,-4,1.6],[-2,4,1.4]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.7}" fill="#5A2A12" opacity=".75"/>`).join('')}`,
    mousse:`<circle r="10" fill="#6B2A3A"/><circle r="10" fill="url(#msg2)"/><ellipse cx="-3" cy="-4" rx="3.6" ry="1.6" fill="#fff" opacity=".45" transform="rotate(-30 -3 -4)"/><circle cx="3" cy="3" r="2" fill="#F4B7B3"/><circle cx="0" cy="0" r="10" fill="none" stroke="#4A1A28" stroke-width=".8"/>`,
    tira:`<rect x="-9" y="-9" width="18" height="18" rx="1.6" fill="#8B5A3A"/>${Array.from({length:24},(_,i)=>`<circle cx="${-7+(i*5)%15}" cy="${-7+Math.floor(i/4)*2.6}" r=".55" fill="#4A2A18"/>`).join('')}<path d="M-9 -9 h18" stroke="#F7E6D2" stroke-width="1.2"/>`
  };
  const keys=['gato','crepe','burnt','mousse','tira'];
  const dia=`<g><ellipse cx="0" cy="3" rx="44" ry="42" fill="#000" opacity=".18"/><circle r="42" fill="#FFFDF8"/><circle r="35" fill="none" stroke="#EDE5DA" stroke-width="1.4"/>
     ${keys.map((k,i)=>{const g=-90+i*72,x=21*Math.cos(g*Math.PI/180),y=21*Math.sin(g*Math.PI/180);return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${i*31})">${B[k]}</g>`}).join('')}
     <circle r="5" fill="#F7E6D2"/><path d="M-2.4 0 h4.8 M0 -2.4 v4.8" stroke="#E6C9A8" stroke-width=".8"/></g>`;
  const tay=(ao,coTay,lat)=>`<g transform="${lat?'scale(1.6 -1.6)':'scale(1.6)'}">
     <rect x="-15" y="16" width="30" height="40" rx="6" fill="${ao}"/><rect x="-15" y="14" width="30" height="7" rx="3" fill="${coTay}"/>
     <path d="M-12 18 Q-14 4 -8 -2 Q0 -6 8 -2 Q14 4 12 18Z" fill="#F2C6A0"/>
     ${[-8,-3,2,7].map((x,i)=>`<rect x="${x-2.2}" y="${-10+Math.abs(i-1.5)*1.6}" width="4.4" height="11" rx="2.2" fill="#F2C6A0"/><rect x="${x-1.6}" y="${-9.4+Math.abs(i-1.5)*1.6}" width="3.2" height="2.6" rx="1.2" fill="#F8DCC4"/>`).join('')}
     <rect x="10" y="0" width="5" height="11" rx="2.5" fill="#E8B48A" transform="rotate(32 12 6)"/></g>`;
  const s=`<defs><radialGradient id="bcg" cx=".4" cy=".35"><stop offset="0" stop-color="#D98A3E"/><stop offset="1" stop-color="#8A3E16"/></radialGradient>
     <radialGradient id="msg2" cx=".35" cy=".3"><stop offset="0" stop-color="#A84A62"/><stop offset="1" stop-color="#5A1A2C"/></radialGradient></defs>
   <rect width="390" height="112" fill="#C3925F"/>${vanGo}${trangTri}
   <rect width="390" height="112" fill="${dem?'#1E1410':'#fff'}" opacity="${dem?.22:.04}"/>
   <g class="tay-nhan"><g transform="translate(195 0)">${tay('#F3E3C8','#8B4D32',1)}</g></g>
   <g class="dia-len"><g transform="translate(195 66)">${dia}</g><g class="tay-dua"><g transform="translate(195 114)">${tay('#FFFFFF','#E2D8CA',0)}</g></g></g>
   <g id="lopNg"></g><g id="lopXe"></g><g id="lopFx"></g>`;
  return {svg:mo(s,'tay'),cua:null};
}
const CSS_PHU2=`.canh .dia-len{animation:dialen 5s ease-in-out forwards}@keyframes dialen{0%{transform:translateY(60px)}22%,58%{transform:translateY(8px)}78%,100%{transform:translateY(-14px)}}
.canh .tay-dua{animation:taydua 5s ease-in-out forwards}@keyframes taydua{0%,58%{transform:translateY(0)}86%,100%{transform:translateY(46px)}}
.canh .tay-nhan{animation:taynhan 5s ease-in-out forwards}@keyframes taynhan{0%,24%{transform:translateY(-36px)}46%,58%{transform:translateY(24px)}78%,100%{transform:translateY(2px)}}
.canh .lua{animation:lua .5s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}@keyframes lua{from{transform:scale(1,1)}to{transform:scale(.85,1.12)}}.canh .qua-pho{animation:quapho 9s linear infinite}.canh .p1{animation-duration:11s}.canh .p2{animation-duration:13s;animation-direction:reverse;animation-delay:-4s}.canh .p3{animation-duration:10s;animation-delay:-7s}.canh .p4{animation-duration:12s;animation-direction:reverse;animation-delay:-1s}.canh .x1{animation-duration:4.5s}.canh .x2{animation-duration:7s;animation-direction:reverse;animation-delay:-3s}
@keyframes quapho{from{transform:translateX(-60px)}to{transform:translateX(450px)}}
.canh .hoi{animation:hoi 2.6s ease-in-out infinite}.canh .h2{animation-delay:1.3s}
@keyframes hoi{0%{opacity:0;transform:translateY(4px)}30%{opacity:.8}100%{opacity:0;transform:translateY(-6px)}}
.canh .giotkinh{animation:giotkinh 3.2s linear infinite}@keyframes giotkinh{0%{transform:translateY(0);opacity:0}10%{opacity:.6}100%{transform:translateY(60px);opacity:0}}`;

// ===== BỘ MÁY DIỄN KỊCH BẢN =====
const TOC_DO={ng:42,chay:74,xe:115,bus:75,van:90,oto:130,dap:80,cho:42,meo:36,ga:6,bien:1};
const LOP_XE={xe:1,bus:1,van:1,oto:1,dap:1};

class Vai{
  constructor(st,loai,o,t){this.st=st;this.loai=loai;this.o=o||{};this.t=t||0;this.x=0;this.y=null;this.p={a:1,m:'s'};this.k=[];this.v=TOC_DO[loai]||24}
  _kf(){this.k.push(Object.assign({t:this.t,x:this.x,y:this.y},this.p))}
  tu(x,o){this.x=x;if(o){o=Object.assign({},o);if('y' in o){this.y=o.y;delete o.y}Object.assign(this.p,o)}this._kf();return this}
  den(x,v,y){const ch=this.p.chay;v=v||(ch?TOC_DO.chay:this.v);let d=Math.abs(x-this.x);if(y!=null&&this.y!=null)d=Math.hypot(x-this.x,y-this.y);
    this.p.m=ch?'r':'w';this._kf();this.t+=d/v;this.x=x;if(y!=null)this.y=y;this.p.m='s';this._kf();return this}
  cho(s){this.t+=s;this._kf();return this}
  doi(T){if(T>this.t)this.t=T;this._kf();return this}
  dat(o){o=Object.assign({},o);if('y' in o){this.y=o.y;delete o.y}Object.assign(this.p,o);this._kf();return this}
  an(s=.5){this.st.moCua(this.x,this.t-.45,this.t+s+.45);this.p.a=1;this._kf();this.t+=s;this.p.a=0;this._kf();return this}
  hien(s=.5){this.st.moCua(this.x,this.t-.45,this.t+s+.45);this.p.a=0;this._kf();this.t+=s;this.p.a=1;this._kf();return this}
  cat(tre){this.st.tCat=this.t+(tre==null?.4:tre);return this}
  fx(loai,txt,tre){this.st.fx.push({t:this.t+(tre||0),vai:this,loai,txt});return this}
}
class Truyen{
  constructor(cua){this.cua=cua;this.vai=[];this.fx=[];this.cuaMo=[]}
  them(loai,o,t){const v=new Vai(this,loai,o,t);this.vai.push(v);return v}
  ng(o,t){return this.them('ng',o,t)} xe(o,t){return this.them('xe',o,t)}
  moCua(x,a,b){if(this.cua!=null&&Math.abs(x-this.cua)<18)this.cuaMo.push([a,b])}
  fxAt(t,x,y,loai,txt){this.fx.push({t,x,y,loai,txt})}
  get het(){let m=0;this.vai.forEach(v=>{if(v.o.phu)return;v.k.forEach(k=>{if(k.t>m)m=k.t})});this.fx.forEach(f=>{if(f.t+2>m)m=f.t+2});return m}
}
const xx=(t)=>t; // tiện đọc
const CUA=294;

// ---------- mảnh ghép dùng lại ----------
function layHang(st,c,o){ // shipper đến tiệm lấy bánh rồi chạy đi (sang phải)
  o=o||{};const t0=o.t||0,dau=o.tu||440,dau2=o.di||440;
  const sh=st.xe({nguoi:SHIP},t0).tu(dau).den(332).dat({nguoi:0});
  const p=st.ng(SHIP,sh.t).tu(332,{a:0}).hien(.3).den(CUA).an();
  const tRa=p.t+2.2;
  const nv=st.ng(NV,tRa-.2).tu(304,{a:0}).hien(.4).fx('bong',o.loi||R(['Đơn của em đây!','Giao cẩn thận nhé!','Bánh nóng hổi nè!']));
  p.doi(tRa).dat({cam:'hop'}).hien(.4).fx('bong',R(['Em đi đây ạ!','Có ngay!','Ok chị!']),.3).den(332).dat({cam:''}).an(.25);
  nv.cho(1.6).an();
  sh.doi(p.t).dat({nguoi:1}).cho(.3);const tDi=sh.t;sh.den(dau2);
  return tDi+.8;
}
function giaoTai(st,c,diem,loi){ // chương điểm đến
  loi=loi||{};
  const cua=st.cua,dung=cua-62;
  const sh=st.xe({nguoi:SHIP},0).tu(-40).den(dung).dat({nguoi:0});
  const p=st.ng(SHIP,sh.t).tu(dung,{a:0}).hien(.3).dat({cam:'hop'}).den(cua-27).fx('bong',loi.ship||R(['Bánh Jerry đây ạ!','Giao bánh ạ!','Ship bánh tới rồi!']));
  const kho={chungcu:nguoiNgau({ao:'#7B5EA7',vay:0}),nhaque:{ao:'#8A6A4A',quan:'#3A3A48',toc:'#D8D8D8',da:'#E8B48A',gay:1,tocdai:0},caphe:{ao:'#3E5A4A',quan:'#3A3A48',toc:'#2A1A14',da:'#F2C6A0',tapde:1}}[diem];
  const k=st.ng(Object.assign({giu:1},kho),p.t-.8).tu(cua,{a:0}).hien(.5).den(cua-12,diem==='nhaque'?24:0).dat({f:-1});
  const tGiao=Math.max(p.t,k.t)+.5;
  p.doi(tGiao).dat({cam:''});k.doi(tGiao).dat({cam:'hop'}).fx('bong',loi.khach||{chungcu:'Cảm ơn em nhiều!',nhaque:'Ôi bánh thơm quá cháu ơi!',caphe:'Kịp giờ mở quán rồi!'}[diem]);
  p.cho(2.6).fx(loi.sau?'bong':'tim',loi.sau).cho(loi.sau?2.4:.8).den(dung).an(.25);
  k.cho(3).dat({f:0}).den(cua,diem==='nhaque'?24:0).an();
  if(diem==='nhaque'){[[262,0],[276,1.2],[290,.4]].forEach(([x,d],i)=>st.them('ga',{mau:i%2?'#E9D9C4':'#C9955E',phu:1},0).tu(x).cho(1+d).den(x+6,4).cho(2).den(x-4,4).cho(3).den(x+3,4).cho(4));
    st.ng(nguoiNgau({co:.7,giu:1}),tGiao+1.2).tu(cua,{a:0}).hien(.4).dat({chay:1}).den(cua+30).dat({f:-1}).fx('tim').cho(1.4).dat({f:0}).den(cua).dat({chay:0}).an(.3)}
  if(diem==='caphe') st.ng(nguoiNgau({phu:1}),1).tu(420).den(cua).an();
  sh.doi(p.t).dat({nguoi:1}).cho(.3);const tDi=sh.t;sh.den(440);
  return tDi+.8;
}
function veTiem(st,c){ // shipper chạy về tiệm (từ phải sang), vào lấy đơn tiếp
  const sh=st.xe({nguoi:SHIP},0).tu(440).den(332).dat({nguoi:0});
  const p=st.ng(SHIP,sh.t).tu(332,{a:0}).hien(.3).fx('bong',R(['Về rồi đây!','Giao xong rồi ạ!'])).den(CUA).an();
  st.ng(NV,p.t+.6).tu(304,{a:0}).hien(.4).fx('bong','Còn 2 đơn nữa nhé!').cho(1.6).an();
  st.ng(nguoiNgau({phu:1}),1.2).tu(-20).den(440);
}

// ---------- 15 CHUYỆN HẰNG NGÀY quanh tiệm ----------
const TRUYEN=[];
const them=(id,ten,nhom,chuong,dk,vai)=>TRUYEN.push({id,ten,nhom,chuong,dk,vai});
const TIEP={nhanluong:'luongbay',luongbep:'hettienbep',luongbh:'hettienbh'}; // lương chính → chuyện hài hết tiền
const motCanh=(xay)=>[{canh:'tiem',xay}];

them('caodiem','Giờ cao điểm','ngay',motCanh(st=>{
  st.xe({nguoi:nguoiNgau(),mau:'#3F7FB0',thung:0},0).tu(-40).den(440);
  st.xe({nguoi:nguoiNgau(),mau:'#4E9A6A',thung:0},2).tu(440).den(-40);
  const n1=nguoiNgau({mu:'bh'}),n2=nguoiNgau({mu:'bh',mumau:'#5DA9E9'}),n3=nguoiNgau({mu:'bh',mumau:'#F7C531'});
  const c=st.xe({nguoi:n1,mau:'#C0392B',thung:0},4).tu(-40).den(222).dat({nguoi:0});
  const p1=st.ng(n1,c.t).tu(222,{a:0}).hien(.3).den(CUA).an();
  const d=st.xe({nguoi:n2,mau:'#4E9A6A',thung:0},c.t+.8).tu(-40).den(248).dat({nguoi:0});
  const p2=st.ng(n2,d.t).tu(248,{a:0}).hien(.3).den(CUA).an();
  const e=st.xe({nguoi:n3,mau:'#3F7FB0',thung:0},d.t+.6).tu(440).den(340).dat({nguoi:0});
  const p3=st.ng(n3,e.t).tu(340,{a:0}).hien(.3).den(CUA).an();
  st.ng(nguoiNgau({cam:'tui'}),p3.t+.6).tu(CUA,{a:0}).dat({cam:'tui'}).hien().fx('bong','Bánh ngon lắm!').den(-30);
  p1.doi(p3.t+3.4).dat({cam:'hop'}).hien().den(222).an(.25);c.doi(p1.t).dat({nguoi:1}).cho(.3).den(-40);
  p2.doi(p1.t+1.2).dat({cam:'tui'}).hien().den(248).an(.25);d.doi(p2.t).dat({nguoi:1}).cho(.3).den(-40);
  p3.doi(p2.t+1).dat({cam:'hop'}).hien().den(340).an(.25);e.doi(p3.t).dat({nguoi:1}).cho(.3).den(440);
}));
them('shiplay','Shipper đến lấy hàng','ship',motCanh((st,c)=>{layHang(st,c,{});st.ng(nguoiNgau({phu:1}),3).tu(-20).den(420)}));
them('tuoicay','Mở hàng – tưới cây','ngay',motCanh(st=>{
  const nv=st.ng(NV,0).tu(CUA,{a:0}).hien().dat({cam:'binh'}).fx('bong',R(['Chào ngày mới!','Mở hàng thôi!'])).den(308).fx('giot').cho(1.2).fx('giot').cho(1.2).fx('tim');
  nv.cho(.6).den(CUA).dat({cam:''}).an();
  st.ng(nguoiNgau(),nv.t-1).tu(-20).den(CUA).fx('bong','Chào em!').an();
  st.xe({nguoi:nguoiNgau(),mau:'#3F7FB0',thung:0,phu:1},2).tu(440).den(-40);
}));
them('tapthe','Đi tập thể dục','ngay',motCanh(st=>{
  st.ng(nguoiNgau({ao:'#E05A4E',quan:'#2E2E2E',vay:0,chay:1}),0).tu(440,{chay:1}).den(-30);
  st.ng(nguoiNgau({ao:'#5DA9E9',quan:'#2E2E2E',vay:0}),.8).tu(440,{chay:1}).den(-30);
  const o=st.ng({ao:'#F4EDE2',quan:'#8A7060',toc:'#DADADA',da:'#E8B48A',gay:1,giu:1},4).tu(-20).den(232,28).cho(1).fx('bong','Thơm quá!').cho(1.4).den(420,28);
  st.ng(nguoiNgau({ao:'#7B5EA7',vay:0}),o.t-5).tu(-30,{chay:1}).den(440);
}));
them('xebuyt','Chuyến xe buýt','ngay',motCanh(st=>{
  const b=st.them('bien',{},0).tu(120,{a:0}).hien(.6);
  const p=st.ng(nguoiNgau(),0).tu(-20).den(112).dat({f:1});
  const bus=st.them('bus',{mau:R(['#2E8B7A','#D9822B','#3F7FB0'])},3).tu(470).den(132);const tb=bus.t;
  bus.cho(3.2).den(-80);
  p.doi(tb+.8).an(.4);
  st.ng(nguoiNgau({balo:'#E0A33A'}),tb+1.2).tu(152,{a:0}).hien(.4).fx('bong','Đến tiệm rồi!').den(CUA).an();
  b.doi(bus.t).an(.6);
}));
them('giadinh','Gia đình đi dạo','ngay',motCanh(st=>{
  const bo=st.ng(nguoiNgau({vay:0,tocdai:0}),0).tu(-44),me=st.ng(nguoiNgau({vay:1,tocdai:1}),0).tu(-30),con=st.ng(nguoiNgau({co:.66}),0).tu(-16);
  bo.den(214);me.den(228);con.den(244).fx('bong','Bánh kìa mẹ ơi!').cho(.4).fx('tim');
  const T1=con.t+2;con.doi(T1).den(CUA).an();me.doi(T1+.5).den(CUA).an();bo.doi(T1+1.1).den(CUA).an();
  const T2=bo.t+4;con.doi(T2).hien().fx('tim').den(440);me.doi(T2+.5).hien().den(440);bo.doi(T2+1).dat({cam:'hop'}).hien().den(440);
}));
them('capdoi','Cặp đôi hẹn hò','ngay',motCanh(st=>{
  const a=st.ng(nguoiNgau({vay:0,tocdai:0}),0).tu(-20).den(240),b=st.ng(nguoiNgau({vay:1,tocdai:1}),0).tu(420).den(254);
  const T=Math.max(a.t,b.t);a.doi(T).fx('tim');b.doi(T+.3).fx('tim').fx('bong','Đợi lâu chưa?',.6);
  a.cho(1.6).den(CUA).an();b.cho(1.6).den(CUA).an();
  const T2=Math.max(a.t,b.t)+4;b.doi(T2).dat({cam:'hop'}).hien().den(-30);a.doi(T2+.4).hien().fx('tim',null,.6).den(-16);
}));
them('dachcho','Dắt chó đi dạo','ngay',motCanh(st=>{
  const n=st.ng(nguoiNgau({cam:'day'}),0).tu(-30,{cam:'day'}).den(300);const ch=st.them('cho',{mau:R(['#C98B55','#F4EDE2','#5A4030'])},0).tu(-17).den(313,TOC_DO.ng);
  ch.cho(.4).fx('bong','?').cho(2.4);n.cho(.6);
  const nv=st.ng(NV,n.t).tu(CUA,{a:0}).hien(.4).fx('bong','Bé cún xinh quá!').cho(.6).fx('tim').cho(1.4).an();
  n.doi(nv.t).den(440);ch.doi(nv.t).den(453,TOC_DO.ng);
}));
them('nhaphang','Nhập nguyên liệu','ngay',motCanh(st=>{
  const v=st.them('van',{},0).tu(-60).den(232);
  const tx=st.ng(nguoiNgau({mu:'len',mumau:'#5A6B7A'}),v.t).tu(262,{a:0}).hien(.3).dat({cam:'thung'}).den(CUA).an().dat({cam:''}).cho(1).hien().den(262).an(.3)
    .cho(.5).dat({cam:'thung'}).hien(.3).den(CUA).an().dat({cam:''}).cho(1).hien().fx('bong','Đủ bột rồi nhé!').den(262).an(.3);
  st.ng(NV,tx.t-2).tu(304,{a:0}).hien(.4).fx('bong','Cảm ơn anh!').cho(1.4).an();
  v.doi(tx.t).cho(.4).den(470);
}));
them('khachquen','Bà khách quen','ngay',motCanh(st=>{
  const ba=st.ng({ao:'#B5524A',quan:'#3A3A48',toc:'#DADADA',da:'#E8B48A',tocdai:0,giu:1},0).tu(420).den(CUA,28).an();
  const T=ba.t+3.6;ba.doi(T).dat({cam:'tui'}).hien();
  st.ng(NV,T+.2).tu(306,{a:0}).hien(.4).fx('bong','Bà đi cẩn thận ạ!').cho(1.8).an();
  ba.cho(.4).fx('tim').den(-30,28);
}));
them('xephang','Shipper xếp hàng','ship',motCanh(st=>{
  const ch=[[215,0],[248,1.4],[340,2.8]];let cuoi=0;
  ch.forEach(([x,t0],i)=>{const o=Object.assign({},SHIP,{mumau:['#E07A2F','#3F7FB0','#4E9A6A'][i],ao:['#E07A2F','#3F7FB0','#4E9A6A'][i]});
    const sh=st.xe({nguoi:o,mau:['#C0392B','#3F7FB0','#4E9A6A'][i]},t0).tu(i<2?-40:440).den(x).dat({nguoi:0});
    const p=st.ng(o,sh.t).tu(x,{a:0}).hien(.3).den(CUA).an();
    const tr=Math.max(p.t+1.6,cuoi+1.6);cuoi=tr;
    p.doi(tr).dat({cam:'hop'}).hien().fx('bong',['Đơn 1 ok!','Đơn 2 ok!','Đơn 3 ok!'][i]).den(x).dat({cam:''}).an(.25);
    sh.doi(p.t).dat({nguoi:1}).cho(.3).den(440)});
}));
them('sinhnhat','Mua bánh sinh nhật','ngay',motCanh(st=>{
  const g=st.ng(nguoiNgau({vay:1,tocdai:1,bong:'#E86A8A'}),0).tu(-20).den(CUA).an();
  st.ng(nguoiNgau({bong:'#5DA9E9',co:.7}),0).tu(-36).den(CUA-14).cho(.4).den(CUA).an();
  const T=g.t+4;g.doi(T).dat({cam:'hop'}).hien().fx('not').cho(.4).fx('bong','Chúc mừng sinh nhật!').den(440);
  st.ng(nguoiNgau({bong:'#5DA9E9',co:.7}),T+.5).tu(CUA,{a:0}).hien().fx('tim').den(452);
}));
them('hocsinh','Học sinh tan học','ngay',motCanh(st=>{
  st.them('dap',{nguoi:nguoiNgau()},0).tu(-40).den(440);
  const h=st.ng(nguoiNgau({balo:R(['#E05A4E','#5DA9E9','#F7C531']),co:.82}),2).tu(440).den(240).fx('bong','Bánh su kem!').cho(1).den(CUA).an();
  h.cho(3).dat({cam:'banh'}).hien().fx('bong','Ngon quá!').den(-30);
  st.ng(nguoiNgau({balo:'#7B5EA7',co:.82,phu:1}),5).tu(440).den(-30);
}));
them('quendo','Khách quên đồ','ngay',motCanh(st=>{
  const k=st.ng(nguoiNgau(),0).tu(CUA,{a:0}).hien().den(140);
  const nv=st.ng(NV,k.t+.2).tu(CUA,{a:0}).dat({cam:'tui'}).hien(.3).fx('bong','Anh ơi, quên đồ!').dat({chay:1}).den(158);
  k.doi(nv.t-.6).dat({f:1}).fx('bong','!');
  const T=nv.t+.5;nv.doi(T).dat({cam:''});k.doi(T).dat({cam:'tui'}).fx('bong','Cảm ơn em nhé!').cho(1.6).dat({f:0}).den(-30);
  nv.cho(1).fx('tim').dat({chay:0}).den(CUA).an();
}));
them('danhghen','Cơn ghen bất ngờ','ghen',motCanh(st=>{
  const A=st.ng(nguoiNgau({vay:0,tocdai:0,ao:'#3F7FB0',giu:1}),0).tu(-20).den(236).dat({f:1});
  const B=st.ng({ao:'#FBF3E6',quan:'#4A3A30',toc:'#3A2418',da:'#F2C6A0',tapde:1,tocdai:1,giu:1},A.t-.5).tu(CUA,{a:0}).dat({cam:'hop'}).hien().den(252).dat({f:-1}).fx('bong','Bánh của anh đây ạ!');
  const C=st.ng(nguoiNgau({vay:1,tocdai:1,ao:'#C9708A',giu:1}),B.t+.4).tu(430).den(318).dat({f:-1}).fx('bong','!').cho(.6).fx('bong','Anh đứng với ai đấy hả?!').fx('gian',null,.3);
  const T1=C.t+2.8;C.doi(T1).dat({chay:1}).den(266).dat({chay:0,f:-1}).fx('gian');
  B.doi(C.t-.6).dat({cam:''});A.doi(C.t-.6).dat({cam:'hop',f:1});
  A.doi(C.t+.2).fx('bong','Em ơi, nghe anh nói đã!');
  C.cho(2.6).fx('bong','Giải thích đi!').fx('gian',null,.2);
  B.doi(C.t+2.4).dat({f:1}).fx('bong','Chị ơi, anh ấy đặt bánh sinh nhật cho chị đấy!');
  const T2=B.t+3.6;A.doi(T2).den(258).dat({cam:'',f:1});C.doi(A.t).dat({cam:'hop'}).fx('bong','Ơ… thế à? Em xin lỗi!').fx('tim',null,1.2);
  B.doi(C.t+1).dat({f:0}).den(CUA).an();
  const T3=C.t+3.4;C.doi(T3).dat({f:0}).fx('tim').den(-20);A.doi(T3+.2).dat({f:0}).fx('tim',null,.5).den(-34);
}));
// ----- chuyện riêng ngày mưa -----
them('trumua','Trú mưa trước tiệm','mua',motCanh(st=>{
  const p=st.ng(nguoiNgau({khongO:1}),0).tu(-20,{chay:1}).den(232).dat({chay:0,f:1}).fx('bong','Mưa to quá!');
  const nv=st.ng(Object.assign({},NV,{giu:1}),p.t+1.6).tu(CUA,{a:0}).hien().den(250).fx('bong','Chị cầm ô này!');
  p.doi(nv.t+.6).dat({o:1}).fx('bong','Cảm ơn em!').cho(1.4).fx('tim').dat({f:0}).den(440);
  nv.cho(1).den(CUA).an();
  st.xe({nguoi:nguoiNgau({ao:'#4E9A6A'}),mau:'#3F7FB0',thung:0,phu:1},3).tu(440).den(-40);
}),c=>c.tt==='mua');

// ---------- CHUYỆN ĐỔI CẢNH: GIAO BÁNH ----------
function chuyenGiao(diem,duong){
  return [
    {canh:'tiem',xay:(st,c)=>{st.ng(nguoiNgau({phu:1}),2).tu(-20).den(440);return layHang(st,c,{})}},
    {canh:duong,huong:1,dai:5.2,xay:(st)=>{st.fxAt(2.4,166,82,'not')}},
    {canh:'den',diem,xay:(st,c)=>giaoTai(st,c,diem)},
    {canh:duong,huong:-1,dai:4.2},
    {canh:'tiem',xay:veTiem}
  ];
}
them('giaopho','Giao bánh chung cư thành phố','giao',chuyenGiao('chungcu','pho'));
them('giaoque','Giao bánh về đồng quê','giao',chuyenGiao('nhaque','que'),c=>c.buoi!=='toi');
them('giaocaphe','Giao bánh cho quán cà phê','giao',chuyenGiao('caphe','pho'),c=>c.buoi==='sang'||c.buoi==='trua');
TRUYEN.push({id:'giaobao',ten:'Giao bánh ngày mưa bão',nhom:'giao',tt:'bao',chuong:[
  {canh:'tiem',tt:'mua',xay:(st,c)=>layHang(st,c,{loi:'Mưa to, đi cẩn thận nhé!'})},
  {canh:'pho',huong:1,dai:5.6,xay:st=>st.fxAt(2.6,166,80,'bong','Gió to thật!')},
  {canh:'den',diem:'chungcu',tt:'mua',xay:(st,c)=>giaoTai(st,c,'chungcu')},
  {canh:'pho',huong:-1,dai:4},
  {canh:'tiem',tt:'mua',xay:veTiem}]});

// ---------- CHUYỆN ĐỔI CẢNH: BÊN TRONG TIỆM ----------
them('datbanh','Khách vào tiệm đặt bánh','trong',[
  {canh:'tiem',xay:st=>{st.ng(nguoiNgau({id:'khach'}),0).tu(-20).den(CUA).an().cat(.1);st.xe({nguoi:nguoiNgau(),mau:'#4E9A6A',thung:0,phu:1},1).tu(440).den(-40)}},
  {canh:'trong',xay:st=>{
    const nv=st.ng(Object.assign({sau:1,giu:1},NV),0).tu(250,{f:-1});
    const k=st.ng(nguoiNgau({id:'khach'}),.2).tu(25,{a:0}).hien(.5).den(204).fx('bong','Cho chị bánh kem dâu!');
    nv.doi(k.t+1.4).fx('bong','Dạ có ngay ạ!').cho(.6).den(214,34).dat({f:-1}).cho(.6).dat({cam:'hop'}).cho(.4).den(296,34).dat({f:-1}).fx('bong','Của chị 250k ạ');
    k.doi(nv.t-1.6).den(282);k.doi(nv.t+1).fx('bong','Gửi em nhé!');
    const T=k.t+1.2;nv.doi(T).dat({cam:''});k.doi(T).dat({cam:'hop'}).fx('tim').cho(.8).den(25).an().cat(.1);
    nv.cho(1).fx('bong','Hẹn gặp lại ạ!').den(250,34).dat({f:-1}).cho(1);
  }},
  {canh:'tiem',xay:st=>{st.ng(nguoiNgau({id:'khach'}),0).tu(CUA,{a:0}).dat({cam:'hop'}).hien().fx('not').den(440)}}
]);
them('ralo','Bánh mới ra lò','trong',[
  {canh:'trong',xay:st=>{
    const th=st.ng(Object.assign({sau:1,giu:1},NV),0).tu(228,{f:1}).cho(1).fx('bong','!').cho(.4).dat({cam:'khay'}).fx('bong','Bánh mới ra lò!').cho(.6).den(196,32).dat({f:-1}).cho(.6).dat({cam:''}).fx('tim').cat(1.6).cho(1.2).den(228,32).cho(.8);
    st.ng(Object.assign({sau:1,giu:1},NV,{ao:'#F7E6D2'}),0).tu(300,{f:-1}).cho(th.t);
  }},
  {canh:'tiem',xay:st=>{
    const a=st.ng(nguoiNgau(),0).tu(440).den(312).dat({f:-1}).fx('bong','Thơm quá trời!').cho(1.2).den(CUA).an();
    st.ng(nguoiNgau({co:.7}),.3).tu(452).den(326).cho(1.4).den(CUA).an();
    st.ng(nguoiNgau(),2.4).tu(-20).den(240).fx('bong','Mùi bánh thơm ghê!').cho(.6).den(CUA).an();
  }}
]);

them('caphecuaso','Shipper nghỉ chân bên cửa sổ','ship',[
  {canh:'tiem',xay:st=>{const sh=st.xe({nguoi:SHIP},0).tu(440).den(332).dat({nguoi:0});st.ng(SHIP,sh.t).tu(332,{a:0}).hien(.3).dat({cam:'hop'}).den(CUA).an().cat(.1);st.ng(nguoiNgau({phu:1}),1).tu(-20).den(440)}},
  {canh:'trong',xay:st=>{
    const nv=st.ng(Object.assign({sau:1,giu:1},NV),0).tu(262,{f:-1});
    const p=st.ng(SHIP,0).tu(25,{a:0}).hien(.5).dat({cam:'hop'}).den(236).fx('bong','Bánh khách đặt nè!').cho(.6).dat({cam:''});
    nv.doi(p.t+.4).fx('bong','Anh nghỉ tí, uống cà phê nhé!').cho(1.6).dat({cam:'ly'}).cho(.6);
    p.doi(nv.t).dat({cam:'ly'}).fx('tim').cho(.4).den(84).dat({f:-1}).cat(.6);nv.cho(p.t-nv.t);
  }},
  {canh:'cuaso',dai:6.5,xay:(st,c)=>{st.fxAt(1.6,232,62,'bong',c.tt==='mua'?'Mưa rồi, ngồi thêm chút…':'Thư thái ghê…');st.fxAt(4.2,150,70,'tim')}},
  {canh:'tiem',xay:st=>{const sh=st.xe({nguoi:SHIP},0).tu(332).dat({nguoi:0});const p=st.ng(SHIP,.3).tu(CUA,{a:0}).hien().fx('bong','Chạy đơn tiếp thôi!').den(332).an(.25);sh.doi(p.t).dat({nguoi:1}).cho(.3).den(440)}}
]);
them('motngay','Một ngày của shipper','ship',[
  {canh:'matship',dai:3.6,chuyen:'zoom',tam:[0.5,0.88],xay:st=>st.fxAt(.5,72,44,'bong','Chào cả nhà,|mình là Ship!')},
  {canh:'tiem',xay:st=>{
    const sh=st.xe({nguoi:SHIP},0).tu(-40).den(332).dat({nguoi:0});
    const p=st.ng(SHIP,sh.t).tu(332,{a:0}).hien(.3).fx('bong','Mỗi sáng mình đến tiệm thật sớm!').cho(2.2).den(CUA);
    st.ng(NV,p.t-1.2).tu(304,{a:0}).hien(.4).fx('bong','Chào em! Hôm nay nhiều đơn lắm nha!').cho(2.6).an();
    p.cho(1.6).an().cho(1.4).dat({cam:'hop'}).hien().fx('bong','Đến giờ lấy đơn giao khách rồi!').cho(1.8).den(332).dat({cam:''}).an(.25);
    sh.doi(p.t).dat({nguoi:1}).cho(.3);const tDi=sh.t;sh.den(440);return tDi+1.4}},
  {canh:'pho',huong:1,dai:5.6,xay:st=>st.fxAt(1,175,82,'bong','Đường xa nắng mưa, mình vẫn cố gắng!')},
  {canh:'den',diem:'chungcu',xay:(st,c)=>giaoTai(st,c,'chungcu',{ship:'Bánh của chị đây ạ!',khach:'Tuyệt vời quá đi!',sau:'Bánh đã đến tay khách!'})},
  {canh:'pho',huong:-1,dai:5.4,xay:st=>{st.fxAt(.8,175,82,'bong','Đợi ngày nhận lương là chân ái!');st.fxAt(3.6,180,78,'tim')}},
  {canh:'tiem',xay:st=>{
    const sh=st.xe({nguoi:SHIP},0).tu(440).den(332).dat({nguoi:0});
    st.ng(SHIP,sh.t).tu(332,{a:0}).hien(.3).den(300).fx('bong','Hết đơn rồi! Mai gặp lại nhé!').cho(1.4).fx('tim').cho(1.4).den(CUA).an();
    st.ng(NV,sh.t+1.6).tu(306,{a:0}).hien(.4).fx('bong','Vất vả rồi, nghỉ ngơi nhé!').cho(2.4).an()}}
]);
them('nhanluong','Hôm nay nhận lương!','luong',motCanh(st=>{
  const sh=st.xe({nguoi:SHIP},0).tu(-40).den(330).dat({nguoi:0});
  const p=st.ng(SHIP,sh.t).tu(330,{a:0}).hien(.3).fx('bong','Hôm nay đi làm khỏe ghê!').cho(1.6).dat({chay:1}).den(304).dat({chay:0,f:-1});
  const nv=st.ng(Object.assign({},NV,{giu:1}),p.t-.4).tu(CUA,{a:0}).dat({cam:'phongbi'}).hien().fx('bong','Lương tháng này của em nè!');
  const T=nv.t+2.2;nv.doi(T).dat({cam:''});p.doi(T).dat({cam:'phongbi'}).fx('tim').cho(.8).dat({cam:'tien'}).fx('bong','Một… hai… ba…').cho(2.4).fx('bong','Đúng rồi, đủ cả!').fx('tim',null,.4).fx('tim',null,.9);
  nv.cho(1.4).fx('bong','Vất vả cả tháng rồi!').cho(1.6).an();
  p.cho(2.4).fx('bong','Hôm nay tự thưởng một chiếc bánh ngon!').cho(2.4).dat({cam:''}).den(CUA).an().cho(1.6).dat({cam:'hop'}).hien().fx('bong','Ngon quá trời!').cho(1.6).den(330).dat({cam:''}).an(.25);
  sh.doi(p.t).dat({nguoi:1}).cho(.3).den(440);
}),null,['ship']);
them('luongbay','Lương về, ví… bay','luong',motCanh(st=>{
  const p=st.ng(SHIP,0).tu(CUA,{a:0}).dat({cam:'tien'}).hien().den(262).dat({f:1}).fx('bong','Lương về rồi!').fx('tim',null,.4);
  p.cho(1.8).fx('bong','Trừ tiền xăng…').cho(1.8).fx('bong','…tiền nhà…').cho(1.8).fx('bong','…tiền trà sữa…').cho(1.8).dat({cam:''}).fx('bong','Ơ, hết rồi?!').fx('gian',null,.3);
  const nv=st.ng(Object.assign({},NV,{giu:1}),p.t+.6).tu(CUA,{a:0}).hien().den(282).dat({f:-1}).fx('bong','Haha, mua bánh giảm giá nè!').cho(1.6).dat({cam:'banh'});
  p.doi(nv.t+.4).dat({f:1}).fx('bong','Thôi kệ, vẫn vui!').cho(.6);nv.doi(p.t).dat({cam:''});p.dat({cam:'banh'}).fx('tim').cho(1.6).dat({f:0}).den(-30);
  nv.cho(1.4).dat({f:0}).den(CUA).an();
}),null,['ship']);
// ---------- BẾP & BÁN HÀNG ----------
const NVBH={ao:'#F3E3C8',quan:'#4A3A30',toc:'#3A2418',da:'#F2C6A0',tapde:1,tocdai:0,bui:1,vay:0,giu:1}, QLY={ao:'#5A6B7A',quan:'#3A3A48',toc:'#2A1A14',da:'#E8B48A',giu:1};
them('motngaybep','Một ngày của thợ bánh','bep',[
  {canh:'matbep',dai:3.6,chuyen:'zoom',tam:[0.5,0.88],xay:st=>st.fxAt(.5,72,44,'bong','Xin chào,|mình là thợ bánh!')},
  {canh:'tiem',xay:st=>{
    const bi=st.them('bien',{phu:1},0).tu(120,{a:0}).hien(.4);
    const bus=st.them('bus',{mau:'#2E8B7A',phu:1},.2).tu(470).den(132);const tb=bus.t;bus.cho(2.4).den(-80);
    st.ng(THO,tb+.5).tu(156,{a:0}).hien(.4).fx('bong','5 giờ sáng rồi, vào ca thôi!').cho(1.6).den(CUA).an().cat(.1);bi.doi(bus.t).an(.4)}},
  {canh:'trong',xay:st=>{
    const t=st.ng(Object.assign({sau:1},THO),0).tu(228,{f:1}).fx('bong','Bật lò nướng nào!').cho(2).den(196,34).dat({f:-1}).fx('bong','Nhào bột… nhào… nhào…').cho(2.4)
      .den(228,34).dat({f:1}).cho(.6).dat({cam:'khay'}).fx('bong','Mẻ bánh đầu tiên ra lò!').cho(2.4).den(204,34).dat({f:-1})
      .fx('bong','Hôm nay có mini gato,|crepe và tiramisu!').cho(4);
    st.ng(Object.assign({sau:1},NVBH),t.t).tu(300,{f:-1}).fx('bong','Thơm quá chị ơi!');t.cat(3)}},
  {canh:'tay',dai:5.6,xay:st=>st.fxAt(2.6,310,34,'bong','Bánh ngon đã đến tay bán hàng rồi!')},
  {canh:'tiem',xay:st=>{st.ng(THO,0).tu(CUA,{a:0}).hien().den(270).dat({f:1}).fx('bong','Kết thúc ngày làm việc!').cho(1.8).fx('tim').cho(.4).fx('bong','Mai lại nướng bánh ngon nhé!').cho(2).dat({f:0}).den(-30)}}
]);
them('motngaybh','Một ngày của bạn bán hàng','banhang',[
  {canh:'matbh',dai:3.6,chuyen:'zoom',tam:[0.5,0.88],xay:st=>st.fxAt(.5,72,44,'bong','Xin chào bạn,|mình là bán hàng!')},
  {canh:'tiem',xay:st=>{
    const x=st.them('dap',{nguoi:NVBH},0).tu(-40).den(236).dat({a:0});
    const n=st.ng(NVBH,x.t).tu(240,{a:0}).hien(.3).dat({cam:'choi'}).fx('bong','Việc đầu tiên: giữ tiệm luôn sạch đẹp!').den(214,30).den(262,30).fx('tim').den(232,30).dat({cam:''}).cho(.4).den(CUA).an().cat(.1)}},
  {canh:'trong',xay:st=>{
    const t=st.ng(Object.assign({sau:1},THO),0).tu(228,{f:-1}).dat({cam:'khay'}).fx('bong','Bánh mới ra lò đây em!');
    const n=st.ng(Object.assign({sau:1},NVBH),0).tu(300,{f:-1}).den(250,34).dat({f:1});
    const T=Math.max(t.t,n.t)+2;t.doi(T).dat({cam:''});n.doi(T).dat({cam:'khay'}).fx('bong','Em nhận bánh nhé chị!').cho(1.8).den(286,34).dat({f:-1,cam:'hop'}).fx('bong','Đóng đơn cho khách nào!').cat(2.4)}},
  {canh:'tiem',xay:st=>{
    const sh=st.xe({nguoi:SHIP},0).tu(440).den(332).dat({nguoi:0});
    const n=st.ng(NVBH,.6).tu(CUA,{a:0}).dat({cam:'hop'}).hien().den(310).dat({f:1});
    const p=st.ng(SHIP,sh.t).tu(332,{a:0}).hien(.3).dat({f:-1});
    const T=Math.max(n.t,p.t)+.4;n.doi(T).fx('bong','Đơn này giao gấp nhé anh!');p.doi(T+2.2).dat({cam:'hop'}).fx('bong','Ok, đi liền!');n.doi(T+2.2).dat({cam:''});
    p.cho(1.6).dat({f:0,cam:''}).an(.25);sh.doi(p.t).dat({nguoi:1}).cho(.3).den(440);
    n.doi(p.t).dat({f:1}).fx('bong','Bánh tươi ngon đến tay khách sớm nhất!').cho(2.6).fx('tim').cho(.6).dat({f:0}).den(CUA).an().cat(.2)}},
  {canh:'tiem',xay:st=>{
    const x=st.them('dap',{nguoi:NVBH},0).tu(236,{a:0,f:-1});
    const n=st.ng(NVBH,.3).tu(CUA,{a:0}).hien().fx('bong','Hết ca làm rồi, đi về thôi!').den(240).cho(2.6).dat({f:1}).fx('bong','Thật là một ngày làm việc tuyệt vời!').fx('tim',null,.6).cho(3).an(.2);
    x.doi(n.t).dat({a:1}).cho(.3).den(-40)}}
]);
them('luongbep','Thợ bánh nhận lương','luong',[
  {canh:'trong',xay:st=>{
    const t=st.ng(Object.assign({sau:1},THO),0).tu(228,{f:-1}).fx('bong','Hôm nay mùng 5 nè…');
    const q=st.ng(QLY,.6).tu(25,{a:0}).dat({cam:'phongbi'}).hien(.4).den(196).fx('bong','Lương tháng này của chị đây!');
    const T=q.t+1.8;t.doi(T-.8).den(206,34).dat({f:-1});q.doi(T).dat({cam:''});
    t.doi(T).dat({cam:'tien'}).fx('not').fx('bong','Yeah! Lương về rồi!',.3).cho(2.4).fx('bong','Lương về, bánh nào cũng thơm!').cho(2.4);
    st.ng(Object.assign({sau:1},NVBH),T+.4).tu(300,{f:-1}).fx('tim').fx('bong','Chúc mừng chị!',.6);
    t.fx('bong','Tối nay mua bánh kem tặng mẹ!').fx('tim',null,.6).cat(2.6);q.doi(T+1.4).den(25).an()}},
  {canh:'tiem',xay:st=>{st.ng(Object.assign({},THO,{mu:''}),0).tu(CUA,{a:0}).dat({cam:'hop'}).hien().fx('bong','Về khoe mẹ thôi!').fx('not',null,.6).den(-30)}}
],null,['bep']);
them('hettienbep','Thợ bánh: lương về… rồi đi','luong',motCanh(st=>{
  const t=st.ng(Object.assign({},THO),0).tu(CUA,{a:0}).dat({cam:'tien'}).hien().den(256).dat({f:1})
    .fx('bong','Lương về! Mua xe mới…').cho(2.2).fx('bong','…đi du lịch Đà Lạt…').cho(2.2).fx('bong','…đi spa làm đẹp!').cho(2.2);
  const x=st.xe({nguoi:nguoiNgau({mu:'bh',mumau:'#5DA9E9'}),mau:'#3F7FB0',thung:0},t.t-.6).tu(440).den(290,200).dat({nguoi:0});
  const a=st.ng(nguoiNgau({mu:'bh',mumau:'#5DA9E9',vay:0,tocdai:0}),x.t).tu(290,{a:0}).hien(.2).den(276).dat({f:-1}).fx('bong','Chị ơi! Trả em tiền mượn tháng trước nha!');
  t.doi(a.t+2.4).fx('bong','Ơ… à ừ…').fx('gian',null,.3).cho(1.4);
  const nv=st.ng(NVBH,t.t).tu(CUA,{a:0}).hien().den(304).dat({f:-1}).fx('bong','Chị ơi, góp quỹ sinh nhật cả tiệm nữa nhé!');
  t.doi(nv.t+2.6).dat({cam:''}).fx('bong','…Còn mỗi tiền ăn sáng!').fx('gian',null,.3).cho(2.2);
  nv.doi(t.t).dat({cam:'banh'}).fx('bong','Thôi, ăn bánh mì của tiệm đi chị!').cho(1.8).dat({cam:''});t.doi(nv.t).dat({cam:'banh'}).fx('bong','Tháng sau giàu!').fx('tim',null,.5).cho(2);
  a.doi(t.t-1.6).dat({f:0}).den(290).an(.2);x.doi(a.t).dat({nguoi:1}).den(440,200);
  nv.doi(t.t-.8).dat({f:0}).den(CUA).an();t.dat({f:0}).den(CUA).an();
}),null,['bep']);
them('luongbh','Bán hàng nhận lương','luong',motCanh(st=>{
  const nv=st.ng(NVBH,0).tu(CUA,{a:0}).hien().den(250).dat({f:1});
  const q=st.ng(QLY,.4).tu(-20).dat({cam:'phongbi'}).den(232).fx('bong','Mùng 10 rồi, lương của em nè!');
  const T=q.t+1.6;q.doi(T).dat({cam:''});nv.doi(T).dat({f:-1,cam:'tien'}).fx('tim').cho(.6).fx('bong','Yeah! Lương về rồi!').cho(2);q.doi(T+1).dat({f:1}).den(-30);
  const b1=st.ng(nguoiNgau({vay:1,tocdai:1}),nv.t-1).tu(440).den(272).dat({f:-1}).fx('bong','Đi trà sữa không bà?'),b2=st.ng(nguoiNgau({vay:1,tocdai:1}),nv.t-.8).tu(456).den(288).dat({f:-1});
  nv.doi(b1.t+1.4).dat({f:1}).fx('bong','Đi! Hôm nay tui bao!').cho(.4).fx('tim');b2.doi(nv.t).fx('tim');
  nv.cho(1.6).dat({cam:'',f:0}).den(440);b1.doi(nv.t-2.6).dat({f:0}).den(452);b2.doi(nv.t-2.4).dat({f:0}).den(466);
}),null,['banhang']);

them('hettienbh','Bán hàng: giỏ hàng đầy, ví rỗng','luong',motCanh(st=>{
  const nv=st.ng(NVBH,0).tu(CUA,{a:0}).hien().den(250).dat({f:1,cam:'dt'}).fx('bong','Lương về! Giỏ hàng online đầy rồi…').cho(2.2).fx('bong','Bấm thanh toán hết!').cho(1.6).fx('flash').cho(.6).fx('bong','Ơ, hết lương rồi?!').fx('gian',null,.3);
  const sh=st.xe({nguoi:SHIP,mau:'#C0392B'},nv.t+.4).tu(440).den(320).dat({nguoi:0});
  const p=st.ng(SHIP,sh.t).tu(320,{a:0}).hien(.3).dat({cam:'thung'}).den(270).dat({f:-1}).fx('bong','Hàng của chị đây, 5 đơn ạ!');
  nv.doi(p.t+1.8).dat({cam:'',f:1}).fx('bong','Tháng này ăn bánh trừ cơm thôi!');
  const T=nv.t+2.2;p.doi(T).dat({cam:''});nv.doi(T).dat({cam:'thung'}).fx('tim');p.cho(.8).fx('bong','Haha, chúc chị vui!').cho(1.6).den(320).an(.25);sh.doi(p.t).dat({nguoi:1}).cho(.3).den(440);
  nv.doi(p.t+.4).dat({f:0}).den(CUA).an();
}),null,['banhang']);
// ---------- MỞ MÀN CẬN CẢNH ----------
them('matmeo','Chú mèo ghé tiệm','mo',[
  {canh:'matmeo',dai:3.4,chuyen:'zoom',tam:[0.84,0.92],xay:st=>st.fxAt(1.2,195,14,'bong','Meo meo~')},
  {canh:'tiem',xay:st=>{
    const m=st.them('meo',{mau:'#4A4A50',giu:1},0).tu(322,{y:104,f:-1}).cho(.8).dat({nam:1}).cho(2.6);
    const k=st.ng(nguoiNgau(),.6).tu(CUA,{a:0}).dat({cam:'tui'}).hien().den(-30);
    m.dat({nam:0}).fx('bong','Meo~').cho(1.4);
    const b=st.ng(BEP,m.t).tu(CUA,{a:0}).hien().den(304).dat({f:1}).fx('bong','Mèo con đói à?').cho(2.4);
    m.doi(b.t-.4).fx('bong','Meo!').cho(.4).fx('tim');
    b.cho(.4).fx('bong','Vào đây nào!').cho(1.2).dat({f:0}).den(CUA).an();
    m.doi(b.t-.7).den(CUA,30,104).an(.4).cat(.1);
  }},
  {canh:'trong',xay:st=>{
    const b=st.ng(Object.assign({sau:1},BEP),0).tu(226,{f:-1});
    const m=st.them('meo',{mau:'#4A4A50',giu:1},0).tu(25,{y:104,a:0}).hien(.4).den(180,30,104).cho(.4).fx('nghi','Wow, thật là nhiều bánh ngon quá đi!').cho(1).den(240,24,104).cho(2.4);
    b.doi(m.t-1.8).dat({cam:'banh'}).fx('bong','Cho mèo con miếng bánh nè!').cho(1.8).dat({cam:''});
    m.fx('tim').cho(.6).dat({nam:1}).fx('tim').cho(1.8).dat({nam:0,f:-1}).den(80,30,104).fx('nghi','Lần sau mình sẽ lại đến đây ngắm bánh!').cho(2.6).den(25,30,104).an(.4).cat(.1);
    b.doi(m.t);
  }},
  {canh:'tiem',xay:st=>{st.them('meo',{mau:'#4A4A50'},0).tu(CUA,{y:104,a:0}).hien(.4).fx('bong','Meo~').den(440,36,104);st.ng(BEP,.4).tu(CUA,{a:0}).hien().fx('tim').cho(1.6).an()}}
]);
// ---------- DỊP LỄ ----------
them('ongnoel','Ông già Noel ghé tiệm','noel',motCanh(st=>{
  const ON={ao:'#D8433A',quan:'#D8433A',toc:'#fff',da:'#F2C6A0',mu:'noel',rau:1,giu:1};
  const sh=st.xe({nguoi:Object.assign({},ON),mau:'#D8433A',thung:0},0).tu(440).den(338).dat({nguoi:0});
  const p=st.ng(ON,sh.t).tu(338,{a:0}).hien(.3).fx('bong','Ho ho ho!').den(CUA).an().cho(1.6).dat({cam:'qua'}).hien();
  const me=st.ng(nguoiNgau(),p.t-4).tu(-30).den(248),con=st.ng(nguoiNgau({co:.66}),p.t-4).tu(-16).den(262).dat({f:1});
  p.den(276).dat({cam:''}).fx('bong','Quà cho cháu nè!');con.doi(p.t).dat({cam:'qua'}).fx('tim').fx('not',null,.5);
  me.doi(p.t+2.2).den(440);con.doi(p.t+2.2).dat({f:0}).den(454);
  p.cho(1.2).den(338).an(.25);sh.doi(p.t).dat({nguoi:1}).den(440);
}),c=>c.dip==='noel');
them('hatnoel','Hát mừng Giáng sinh','noel',motCanh(st=>{
  const xs=[212,228,244];xs.forEach((x,i)=>{st.ng(nguoiNgau({mu:'noel'}),i*.5).tu(-30-i*14).den(x).dat({f:1}).cho(.5).fx('not').cho(1).fx('not').cho(1).fx('not').cho(1).fx('bong',i===1?'Merry Christmas!':'♪').cho(2.4).dat({f:0}).den(440)});
  st.ng(NV,5).tu(CUA,{a:0}).hien().fx('tim').cho(.8).fx('bong','Giáng sinh vui vẻ!').cho(2).an();
}),c=>c.dip==='noel');
them('chodao','Chở đào chở quất','tet',motCanh(st=>{
  st.xe({nguoi:nguoiNgau(),cho:'dao',mau:'#3F7FB0'},0).tu(-50).den(450,95);
  st.xe({nguoi:nguoiNgau(),cho:'quat',mau:'#C0392B'},2.4).tu(450).den(-50,95);
  const x=st.xe({nguoi:nguoiNgau(),cho:'dao',mau:'#4E9A6A'},5).tu(-50).den(240,95).dat({nguoi:0});
  st.ng(NV,x.t).tu(CUA,{a:0}).hien().fx('bong','Cành đào đẹp quá!').cho(1.6).an();
  x.cho(2.6).dat({nguoi:1}).den(450,95);
}),c=>c.dip==='tet');
them('chupanhtet','Chụp ảnh ngày Tết','tet',motCanh(st=>{
  const a=st.ng(nguoiNgau({aodai:1,ao:'#E53935',tocdai:1}),0).tu(-20).den(100).dat({f:1}).fx('bong','Chụp chỗ hoa đào!');
  const b=st.ng(nguoiNgau({aodai:1,ao:'#F7C531',tocdai:1}),0).tu(-36).den(136).dat({f:-1,cam:'dt'});
  const T=Math.max(a.t,b.t)+.8;b.doi(T).fx('flash');a.doi(T+.2).fx('tim');b.cho(1.2).fx('flash').cho(.6).dat({cam:''});
  a.doi(b.t+.6).dat({f:0}).den(CUA).an();b.doi(a.t-1.4).dat({f:0}).den(CUA).an();
}),c=>c.dip==='tet');
them('lixi','Lì xì đầu năm','tet',motCanh(st=>{
  const me=st.ng(nguoiNgau({aodai:1,ao:'#E53935'}),0).tu(-30).den(262),con=st.ng(nguoiNgau({co:.66,ao:'#F7C531'}),0).tu(-14).den(278).dat({f:1});
  const nv=st.ng(NV,con.t+.4).tu(CUA,{a:0}).dat({cam:'lixi'}).hien().fx('bong','Chúc mừng năm mới!');
  const T=nv.t+.8;nv.doi(T).dat({cam:''});con.doi(T).dat({cam:'lixi'}).fx('tim').fx('bong','Cháu cảm ơn ạ!',.5);
  me.doi(T+1).den(CUA).an();con.doi(T+1.4).den(CUA).an();nv.doi(T+1.6).an();
}),c=>c.dip==='tet');
them('dieuhanh','Rực rỡ sắc cờ','qk',motCanh(st=>{
  for(let i=0;i<4;i++) st.ng(nguoiNgau({ao:'#DA251D',sao:1,cam:'co'}),i*.9).tu(-20,{cam:'co'}).den(440);
  st.xe({nguoi:nguoiNgau({ao:'#DA251D'}),co:1,mau:'#3F7FB0',thung:0},2).tu(440).den(-40);
  st.xe({nguoi:nguoiNgau({ao:'#DA251D'}),co:1,mau:'#C0392B',thung:0},5).tu(-40).den(440);
  st.ng(NV,4).tu(CUA,{a:0}).hien().fx('bong','Mừng Quốc khánh!').cho(2).an();
}),c=>c.dip==='qk'||c.dip==='304');
them('chupanhco','Chụp ảnh với cờ','qk',motCanh(st=>{
  const a=st.ng(nguoiNgau({ao:'#DA251D',sao:1,cam:'co'}),0).tu(-20,{cam:'co'}).den(232).dat({f:1});
  const b=st.ng(nguoiNgau({ao:'#DA251D',sao:1}),0).tu(-36).den(196).dat({f:1,cam:'dt'});
  const T=Math.max(a.t,b.t)+.6;a.doi(T).dat({f:-1}).fx('bong','Tự hào Việt Nam!');b.doi(T+.8).fx('flash').cho(.6).fx('flash').cho(.4).dat({cam:''}).fx('tim');
  a.doi(b.t+.4).dat({f:0}).den(CUA).an();b.doi(b.t+.4).den(CUA).an();
}),c=>c.dip==='qk'||c.dip==='304');

them('demnguoc','Đếm ngược năm mới','nammoi',motCanh(st=>{
  const xs=[206,222,238,254];xs.forEach((x,i)=>st.ng(nguoiNgau({mu:i%2?'len':''}),i*.4).tu(-30-i*14).den(x).dat({f:1}).cho(4.6).fx('tim').cho(2.6).dat({f:0}).den(440));
  [['3!',2.4],['2!',3.4],['1!',4.4]].forEach(([t,tg])=>st.fxAt(tg,230,74,'bong',t));
  st.fxAt(5.4,230,74,'bong','Chúc mừng năm mới!');st.fxAt(5.4,120,30,'phao');st.fxAt(6,300,22,'phao');st.fxAt(6.6,190,16,'phao');
  st.ng(NV,5.6).tu(CUA,{a:0}).hien().fx('bong','Năm mới phát tài nhé!').cho(2.2).an();
}),c=>c.dip==='nammoi');
// ===== CHỌN BỐI CẢNH THEO NGÀY (dùng khi làm thật) =====
const TET_AL={2027:'2027-02-06',2028:'2028-01-26',2029:'2029-02-13',2030:'2030-02-03',2031:'2031-01-23'};
function dipHomNay(d){
  const ngay=(y,m,dd)=>Math.round((new Date(d.getFullYear(),d.getMonth(),d.getDate())-new Date(y,m-1,dd))/864e5);
  const y=d.getFullYear();
  const t=TET_AL[y];if(t){const [a,m,dd]=t.split('-').map(Number);const k=ngay(a,m,dd);if(k>=-3&&k<=6)return 'tet'} // Tết âm: 10 ngày
  if(d.getMonth()===0&&d.getDate()<=3)return 'nammoi';                       // Tết dương: 1–3/1
  if(Math.abs(ngay(y,12,25))<=3)return 'noel';                                // Noel: 22–28/12
  if(Math.abs(ngay(y,9,2))<=3)return 'qk';                                   // Quốc khánh: 30/8–5/9
  const k=ngay(y,4,30);if(k>=-3&&k<=3)return '304';                           // 30/4–1/5: 27/4–3/5
  return '';
}
function bocTham(w){let r=Math.random()*Object.values(w).reduce((a,b)=>a+b,0);for(const k in w){r-=w[k];if(r<=0)return k}return Object.keys(w)[0]}
// troiThat: kết quả dự báo thật (quang|amu|gio|mua|bao) – null nếu chưa lấy được
function chonBoiCanh(d,troiThat){
  d=d||new Date();const h=d.getHours(),th=d.getMonth()+1;
  const buoi=h>=5&&h<10?'sang':h>=10&&h<14?'trua':h>=14&&h<18?'chieu':'toi';
  const muaThat=th>=2&&th<=4?'xuan':th<=7&&th>=5?'ha':th>=8&&th<=10?'thu':'dong';
  const mua=Math.random()<.6?muaThat:R(['xuan','ha','thu','dong'].filter(x=>x!==muaThat));
  const dip=dipHomNay(d);
  const W={quang:{quang:75,amu:10,gio:8,mua:7},amu:{amu:65,quang:20,gio:10,mua:5},gio:{gio:60,amu:20,quang:20},mua:{mua:75,amu:15,quang:10},bao:{mua:70,gio:20,amu:10}};
  const w=Object.assign({},W[troiThat]||{quang:62,amu:14,gio:12,mua:12});
  if(dip==='noel')w.tuyet=(w.quang||20)*.8;
  return {buoi,mua,dip,tt:bocTham(w),nam:d.getFullYear(),ngay:d.getDate()};
}
// Tỷ lệ theo app (vai): ship | bep | banhang
const TY_LE_VAI={
  ship:   {ship:36,giao:30,trong:8,ghen:4,mo:4,ngay:9,mua:6,luong:2,bep:6,banhang:6},
  bep:    {bep:30,trong:20,ngay:12,ghen:6,mo:6,mua:10,giao:22,ship:4,banhang:4,luong:2},
  banhang:{banhang:30,trong:20,ngay:14,ghen:6,mo:6,mua:10,giao:22,ship:4,bep:4,luong:2}};
const NGAY_LUONG={ship:7,bep:5,banhang:10}; // ±1 ngày: ưu tiên chuyện nhận lương 60%
function chonTruyen(ctx,truoc,chiTiem){
  const vai=ctx.vai||'ship';
  if(chiTiem){
    // Câu chuyện mở đầu mỗi lần mở app (người dùng thường chỉ ở trang chủ vài giây):
    // không trùng câu mở đầu lần trước (nhớ trên máy); ưu tiên "Một ngày của…", dịp lễ, chuyện nghề,
    // nhưng vẫn chừa khoảng 40% cho chuyện đời thường ngẫu nhiên (kể cả drama) để luôn có bất ngờ.
    let cu='';try{cu=localStorage.getItem('jerryCanhDau_'+vai)||''}catch(e){}
    const MN={ship:'motngay',bep:'motngaybep',banhang:'motngaybh'}[vai];
    const hop=TRUYEN.filter(t=>(!t.dk||t.dk(ctx))&&(!t.vai||t.vai.includes(vai))&&t.id!==truoc&&t.id!==cu);
    const mot=hop.filter(t=>t.chuong.length===1), r=Math.random();
    let t=null;
    if(Math.abs((ctx.ngay||0)-NGAY_LUONG[vai])<=1&&Math.random()<.6){const l=hop.filter(t=>t.nhom==='luong'&&TIEP[t.id]);if(l.length)t=R(l)}
    const coDip=!!ctx.dip&&mot.some(t=>t.nhom===ctx.dip), mN=coDip?.48:.30;
    if(!t&&r<.30)t=hop.find(t=>t.id===MN);
    if(!t&&coDip&&r>=.30&&r<.48)t=R(mot.filter(t=>t.nhom===ctx.dip));
    if(!t&&r>=mN&&r<(coDip?.62:.58)){const n=mot.filter(t=>t.nhom===vai||t.nhom==='ship');if(n.length)t=R(n)} // chuyện nghề: của bộ phận + nghề ship (Bếp, Bán hàng cũng thấy)
    if(!t)t=R(mot.filter(t=>t.nhom!=='luong'&&t.nhom!==ctx.dip))||R(mot);
    try{localStorage.setItem('jerryCanhDau_'+vai,t.id)}catch(e){}
    return t;
  }
  const ok=TRUYEN.filter(t=>(!t.dk||t.dk(ctx))&&(!t.vai||t.vai.includes(vai))&&t.id!==truoc);
  const dip=ok.filter(t=>t.nhom===ctx.dip);
  if(Math.abs((ctx.ngay||0)-NGAY_LUONG[vai])<=1&&Math.random()<.6){const l=ok.filter(t=>t.nhom==='luong'&&TIEP[t.id]);if(l.length)return R(l)}
  if(dip.length&&Math.random()<.45)return R(dip);
  const TL=TY_LE_VAI[vai],w={};for(const n in TL)if(ok.some(t=>t.nhom===n))w[n]=TL[n];
  const n=bocTham(w),ds=ok.filter(t=>t.nhom===n),wt={};ds.forEach((t,i)=>wt[i]=/^motngay/.test(t.id)?2:1); // 'Một ngày của…' gấp đôi trong nhóm
  return ds[+bocTham(wt)];
}

// ===== KHUNG CAO (app Bán hàng / Bếp: 390 × 183) =====
// Cảnh gốc 390×112 đặt ở dải giữa (y 46–158); trên nối thêm trời, dưới nối thêm mặt đường cho nút Check-in.
// Cảnh cận mặt / mắt mèo đặt sát đáy (y 71–183), phía trên nối nền.
let _soKhung=0;
// Nút Check-in đè ~31 đơn vị ở đáy → mọi nhân vật, xe cộ, mặt đường chính nằm trên mốc CAO-31.
function dyKhung(ten,CAO){return Math.max(0,(CAO||183)-112-31)}
function kKhung(ten,CAO){return 1}
// Ánh xạ toạ độ cảnh gốc → khung cao: X=(x-vx)*k, Y=(y-vy)*k
function anhXaKhung(ten,CAO){
  if(/^mat/.test(ten)){const k=1.3;return {k,vx:195-195/k,vy:112-CAO/k}}       // cận mặt: to hơn, căn giữa, kéo kín tới đáy
  return {k:1,vx:0,vy:-dyKhung(ten,CAO)};
}
function moRongKhung(svg,ten,c,CAO){
  const m=svg.match(/^<svg class="([^"]*)"[^>]*>([\s\S]*)<\/svg>\s*$/);if(!m)return svg;
  const cls=m[1],than=m[2],dy=dyKhung(ten,CAO),k=kKhung(ten,CAO),hh=112*k,dd=CAO-dy-hh,id='kh'+(++_soKhung);
  const P=BANG[c.buoi],dem=c.buoi==='toi',xam=['amu','mua','tuyet','bao'].includes(c.tt);
  const troi=xam?TROI_XAM[c.buoi][0]:P.t1,ngoai=['tiem','pho','que','den'].includes(ten);
  const que=ten==='que'||(ten==='den'&&c._diem==='nhaque');
  const mau={trong:['#EBCDA8','#C9955E'],cuaso:[dem?'#5A3A2A':'#E9CFAE','#6E3A24'],tay:['#C3925F','#C3925F'],matmeo:[dem?'#3E3A44':'#434045','#4A4A50']}[ten]
    ||(/^mat/.test(ten)?[dem?'#3E2A22':'#8F6E52','#8F6E52']:[troi,que?(dem?'#4A3426':'#C9A070'):P.duong]);
  let tren=`<rect width="390" height="${dy+1}" fill="${mau[0]}"/>`,duoi=''; /* +1: chồng 1 đơn vị, không lộ vệt nối */
  if(ngoai&&dem&&!xam) tren+=[[300,10],[330,30],[372,16],[286,40],[352,6],[230,24],[160,8],[60,20],[110,36],[20,8]].map(([x,y],i)=>`<circle class="sao" style="animation-delay:${(i*.41)%3}s" cx="${x}" cy="${y*dy/46}" r="${i%3?.8:1.2}" fill="#FFF3DA"/>`).join('');
  if(ngoai&&!dem&&!xam&&c.tt!=='gio') tren+=veMay(318,dy*.45+16,.4,c.buoi,0,'may2',0);
  if(ten==='trong') tren+=`<rect width="390" height="7" fill="#8B4D32"/><rect y="7" width="390" height="3" fill="#A86A44"/>${Array.from({length:8},(_,i)=>`<rect x="${i*52+18}" y="0" width="6" height="10" fill="#6E3A24"/>`).join('')}`+[150,236,330].map(x=>`<path d="M${x} 10 V${dy}" stroke="#5A3322" stroke-width=".6"/><rect x="${x-2}" y="9" width="4" height="2" rx="1" fill="#5A3322"/>`).join('');
  if(ten==='tay') tren+=Array.from({length:4},(_,i)=>`<rect y="${i*14}" width="390" height="14" fill="${i%2?'#C99A6A':'#C3925F'}"/>`).join('');
  if(/^mat/.test(ten)) tren+=Array.from({length:7},(_,i)=>`<circle cx="${(i*61+30)%390}" cy="${10+(i*19)%56}" r="${5+i%3*3}" fill="#FFE9B0" opacity=".12"/>`).join('');
  if(dd>0.5){
    duoi=`<rect y="${dy+111}" width="390" height="${dd+1}" fill="${mau[1]}"/>`;
    if(ten==='trong') duoi+=Array.from({length:20},(_,i)=>`<rect x="${i*20+(i%2?0:0)}" y="${dy+112}" width="10" height="${dd}" fill="#B78450"/>`).join('');
    else if(ten==='tay') duoi+=Array.from({length:3},(_,i)=>`<rect y="${dy+112+i*14}" width="390" height="14" fill="${i%2?'#C3925F':'#C99A6A'}"/>`).join('');
    else if(ngoai&&!que){/* mặt đường nối liền, không kẻ vạch */}
    else if(que) duoi+=Array.from({length:12},(_,i)=>`<ellipse cx="${(i*47)%390}" cy="${dy+112+4+(i*7)%(dd-6)}" rx="3" ry="1" fill="#000" opacity=".08"/>`).join('');
  }
  let mua='';
  if(ngoai&&['mua','bao','tuyet'].includes(c.tt)){const tt=c.tt;
    mua=`<g clip-path="url(#${id}t)">${lopTT(tt,c.buoi)}</g>`+(dd>0?`<g clip-path="url(#${id}d)"><g transform="translate(0 ${CAO-112})">${lopTT(tt,c.buoi)}</g></g>`:'')}
  if(/^mat/.test(ten)){const A=anhXaKhung(ten,CAO);
    return `<svg class="${cls} khungcao" viewBox="0 0 390 ${CAO}" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg"><rect width="390" height="${CAO}" fill="${mau[0]}"/>${tren.replace(/^<rect[^>]*>/,'')}<svg x="0" y="0" width="390" height="${CAO}" viewBox="${A.vx} ${A.vy.toFixed(2)} ${(390/A.k).toFixed(2)} ${(CAO/A.k).toFixed(2)}" preserveAspectRatio="none" overflow="hidden">${than}</svg></svg>`}
  return `<svg class="${cls} khungcao" viewBox="0 0 390 ${CAO}" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="${id}t"><rect width="390" height="${dy}"/></clipPath><clipPath id="${id}d"><rect y="${dy+112}" width="390" height="${Math.max(dd,0)}"/></clipPath></defs>${tren}${duoi}<svg x="0" y="${dy}" width="390" height="${hh}" viewBox="0 0 390 112" preserveAspectRatio="xMidYMax slice" overflow="${k>1?'hidden':'visible'}">${than}</svg>${mua}</svg>`;
}

// ===== ĐẠO DIỄN =====
class DaoDien{
  constructor(el,onTen,onCanh,onThoai){this.onThoai=onThoai;this.el=el;this.onTen=onTen||(()=>{});this.onCanh=onCanh||(()=>{});if(getComputedStyle(el).position==='static')el.style.position='relative';el.style.overflow='hidden';
    this.man=document.createElement('div');this.man.style.cssText='position:absolute;inset:0;background:#1A120E;opacity:0;pointer-events:none;transition:opacity .35s;z-index:5';el.appendChild(this.man);
    this.lop=null;this.raf=0;this.hen=0;this.troiHen=0;this.ctx=null;this.truoc=null}
  chay(ctx,id,chiTiem){this.dung();this.ctx=ctx;this.idCo=id||null;this.chiTiem=!!chiTiem;this.tiep(true)}
  dung(){cancelAnimationFrame(this.raf);clearTimeout(this.hen);clearTimeout(this.troiHen)}
  tiep(dau){
    if(this.theoGio&&!dau){const m=chonBoiCanh(new Date(),this.troiThat);this.ctx.buoi=m.buoi}
    const noi=!dau&&TIEP[this.truoc]&&!this.idCo?TRUYEN.find(t=>t.id===TIEP[this.truoc]):null;
    const tr=noi||(this.idCo?TRUYEN.find(t=>t.id===this.idCo):chonTruyen(this.ctx,this.truoc,this.chiTiem));this.chiTiem=false;
    this.tr=tr;this.truoc=tr.id;this.ci=-1;this.onTen(tr);this.chuong(dau);this.henTroi();
  }
  dungCanh(ch,c){
    if(ch.canh==='tiem') return {svg:canhJerry(c.buoi,c),cua:CUA};
    if(ch.canh==='pho') return canhPho(c.buoi,c,ch);
    if(ch.canh==='que') return canhQue(c.buoi,c,ch);
    if(ch.canh==='den') return canhDen(ch.diem,c.buoi,c);
    if(ch.canh==='trong') return canhTrong(c.buoi,c);
    if(ch.canh==='matmeo') return canhMatMeo(c.buoi);
    if(ch.canh==='matship') return canhMatShip(c.buoi);
    if(ch.canh==='matbep') return canhMatNguoi(c.buoi,'bep');
    if(ch.canh==='tay') return canhTay(c.buoi,c);
    if(ch.canh==='matbh') return canhMatNguoi(c.buoi,'banhang');
    if(ch.canh==='cuaso') return canhCuaSo(c.buoi,c);
  }
  chuong(dau){
    const tr=this.tr;this.ci++;
    if(this.ci>=tr.chuong.length){this.hen=setTimeout(()=>this.idCo?this.chay(this.ctx,this.idCo):this.tiep(),1300);return}
    const ch=tr.chuong[this.ci],truocCh=tr.chuong[this.ci-1];
    const c=Object.assign({},this.ctx);if(tr.tt)c.tt=tr.tt;if(ch.tt)c.tt=ch.tt;if(c.tt==='bao'&&ch.canh==='tiem')c.tt='mua';
    const canh=this.dungCanh(ch,c);this.onCanh(ch.canh,c,this.ci);
    const NGUOI_MAT={matship:'ship',matbep:'bep',matbh:'banhang'};
    if((this.cao||112)!==112&&NGUOI_MAT[ch.canh]){const cc=canhMatNguoiCao(c.buoi,NGUOI_MAT[ch.canh],this.cao);canh.svg=cc.svg;this.ax=Object.assign({gioiX:150},AX_MAT_CAO)}
    else if((this.cao||112)!==112){c._diem=ch.diem;canh.svg=moRongKhung(canh.svg,ch.canh,c,this.cao);this.ax=anhXaKhung(ch.canh,this.cao)}else this.ax={k:1,vx:0,vy:0};
    const lop=document.createElement('div');lop.style.cssText='position:absolute;inset:0';lop.innerHTML=canh.svg;
    const cu=this.lop;this.lop=lop;
    const doi=()=>{this.el.insertBefore(lop,this.man);if(cu)cu.remove()};
    if(dau||!cu){doi()}
    else if(truocCh&&truocCh.chuyen==='zoom'){
      let [tx,ty]=truocCh.tam||[.5,.9];if((this.cao||112)!==112){const A=anhXaKhung(truocCh.canh,this.cao);tx=(tx*390-A.vx)*A.k/390;ty=(ty*112-A.vy)*A.k/this.cao}lop.style.transformOrigin=`${tx*100}% ${ty*100}%`;
      this.el.insertBefore(lop,this.man);
      lop.animate([{transform:'scale(3.2)',opacity:0},{transform:'scale(1)',opacity:1}],{duration:1100,easing:'cubic-bezier(.2,.7,.2,1)'});
      cu.animate([{opacity:1},{opacity:0}],{duration:600,fill:'forwards'});setTimeout(()=>cu.remove(),650);
    } else {this.man.style.opacity=1;setTimeout(()=>{doi();this.man.style.opacity=0},360)}
    // dựng truyện
    const st=new Truyen(canh.cua);const kq=ch.xay?ch.xay(st,c):null;
    const cuoi=this.ci===tr.chuong.length-1;
    this.st=st;this.dai=ch.dai||(typeof kq==='number'?kq:(!cuoi&&st.tCat!=null)?st.tCat:st.het+.8);this.c=c;this.dungVai(lop,st,c);
    this.T0=performance.now()+(dau||!cu?0:360);
    const buoc=(now)=>{const T=(now-this.T0)/1000;if(T>=0)this.ve(T);if(T>=this.dai){this.chuong();return}this.raf=requestAnimationFrame(buoc)};
    cancelAnimationFrame(this.raf);this.raf=requestAnimationFrame(buoc);
  }
  dungVai(lop,st,c){
    const q=s=>lop.querySelector(s);const ns='http://www.w3.org/2000/svg';
    this.lopFx=q('#lopFx');this.cuaEl=q('#cuaTiem');this.chuongEl=q('.chuong');this.cuaDangMo=false;
    st.vai.forEach(v=>{
      let o=Object.assign({},v.o);
      if(v.loai==='ng'&&!o.giu&&c.dip){const r=Math.random();
        if(c.dip==='qk'&&r<.55)Object.assign(o,{ao:'#DA251D',sao:1,vay:0});
        if(c.dip==='tet'&&r<.4)Object.assign(o,{aodai:1,ao:R(['#E53935','#F7C531','#F48FB1','#5DA9E9'])});
        if(c.dip==='tet'&&r>.85)o.mu=o.mu||'non';
        if(c.dip==='noel'&&r<.35&&!o.mu)o.mu='noel'}
      if(v.loai==='ng'&&!o.mu&&c.mua==='dong'&&Math.random()<.25)Object.assign(o,{mu:'len',mumau:R(['#7B5EA7','#E05A4E','#3E8E9E'])});
      const g=document.createElementNS(ns,'g');
      const ve={ng:veNguoi,xe:veXe,bus:veBus,van:veVan,oto:veOto,dap:veDap,cho:veCho,meo:veMeo,ga:veGa,bien:veBien}[v.loai];
      g.innerHTML=ve(o);g.style.display='none';
      const cha=(o.sau&&q('#lopSau'))||(LOP_XE[v.loai]?q('#lopXe'):q('#lopNg'));cha.appendChild(g);
      v.g=g;v.oo=o;v.huong=o.f||1;v.camCu=null;v.oCu=null;
      v.c1=g.querySelector('.c1');v.c2=g.querySelector('.c2');v.t1=g.querySelector('.t1');v.t2=g.querySelector('.t2');
      v.camEl=g.querySelector('.cam');v.oEl=g.querySelector('.o');v.ngEl=g.querySelector('.nguoi');v.duoi=g.querySelector('.duoi');v.dau=g.querySelector('.dau');v.mthan=g.querySelector('.mthan');
      v.mua=(c.tt==='mua'||c.tt==='bao')&&v.loai==='ng'&&!o.khongO&&!o.sau&&this.tr.chuong[this.ci].canh!=='trong';
    });
    st.fx.forEach(f=>f.xong=false);
  }
  trangThai(v,T){
    const k=v.k;if(!k.length||T<k[0].t)return null;
    let i=k.length-1;for(let j=0;j<k.length-1;j++){if(T>=k[j].t&&T<k[j+1].t){i=j;break}}
    const a=k[i],b=k[i+1]||a,d=b.t-a.t,u=d>0?(T-a.t)/d:1;
    const x=a.x+(b.x-a.x)*u;const y=a.y!=null?(a.y+((b.y!=null?b.y:a.y)-a.y)*u):null;
    const al=(a.a!=null?a.a:1)+(((b.a!=null?b.a:1))-(a.a!=null?a.a:1))*u;
    return {x,y,al,p:a,dx:b.x-a.x,cuoi:i===k.length-1};
  }
  ve(T){
    const st=this.st;
    st.vai.forEach(v=>{
      const s=this.trangThai(v,T);
      if(!s||s.al<=.01||(s.cuoi&&s.p.a===0)){v.g.style.display='none';return}
      v.g.style.display='';v.g.style.opacity=s.al<.99?s.al:'';
      const p=s.p;
      if(p.f)v.huong=p.f;else if(Math.abs(s.dx)>.01)v.huong=s.dx>0?1:-1;
      const sc=v.oo.co||1;
      const y0=s.y!=null?s.y:v.oo.sau?78:(LOP_XE[v.loai]?(v.loai==='bus'||v.loai==='van'||v.loai==='oto'?112:111):104);
      let bob=0;const di=p.m==='w'||p.m==='r';
      const ph=T*(p.m==='r'?7.5:4.6)*Math.PI;
      if(v.loai==='ng'){
        const goc=di?Math.sin(ph)*(p.m==='r'?34:22):0;
        v.c1.setAttribute('transform',`rotate(${goc} 0 -9)`);v.c2.setAttribute('transform',`rotate(${-goc} 0 -9)`);
        const cam=p.cam||'';
        v.t1.setAttribute('transform',cam?'rotate(-64 0 -16.8)':`rotate(${-goc*.8} 0 -16.8)`);v.t2.setAttribute('transform',`rotate(${goc*.8} 0 -16.8)`);
        if(cam!==v.camCu){v.camEl.innerHTML=DO_CAM[cam]||'';v.camCu=cam}
        const coO=(v.mua||p.o)?1:0;if(coO!==v.oCu){v.oEl.innerHTML=coO?veO(R(['#E05A4E','#3F7FB0','#F7C531','#4E9A6A','#7B5EA7'])):'';v.oCu=coO}
        if(di)bob=-Math.abs(Math.sin(ph))*(p.m==='r'?1.4:.6);
      } else if(v.loai==='cho'||v.loai==='meo'||v.loai==='ga'){
        const goc=di?Math.sin(ph*1.4)*26:0;
        if(v.c1){v.c1.setAttribute('transform',`rotate(${goc} ${v.loai==='cho'?-3.6:-2.6} ${v.loai==='cho'?-4:-3})`);v.c2.setAttribute('transform',`rotate(${-goc} ${v.loai==='cho'?3.4:2.6} ${v.loai==='cho'?-4:-3})`)}
        if(v.duoi)v.duoi.setAttribute('transform',`rotate(${Math.sin(T*(v.loai==='cho'?14:3))*(v.loai==='cho'?28:14)} -5 -5)`);
        if(v.dau&&!di&&v.loai!=='cho')v.dau.setAttribute('transform',`translate(0 ${Math.max(0,Math.sin(T*5))*1.8})`);
        if(v.dau&&v.loai==='cho')v.dau.setAttribute('transform',p.m==='s'?`translate(0 ${Math.max(0,Math.sin(T*6))*1.6})`:'');
        if(v.mthan)v.mthan.setAttribute('transform',p.nam?'translate(0 1.6) scale(1.1 .7)':'');
        if(v.c1&&v.loai==='meo'){v.c1.style.display=v.c2.style.display=p.nam?'none':''}
      } else {
        if(v.ngEl)v.ngEl.style.display=p.nguoi===0?'none':'';
        if(di)bob=Math.sin(T*22)*.25;
      }
      v.g.setAttribute('transform',`translate(${s.x} ${y0+bob}) scale(${v.huong*sc} ${sc})`);
    });
    // cửa
    const mo=st.cuaMo.some(([a,b])=>T>=a&&T<=b);
    if(this.cuaEl&&mo!==this.cuaDangMo){this.cuaEl.classList.toggle('mo',mo);this.cuaDangMo=mo;
      if(mo&&this.chuongEl){this.chuongEl.classList.remove('reo');void this.chuongEl.getBBox();this.chuongEl.classList.add('reo')}}
    // hiệu ứng
    st.fx.forEach(f=>{if(f.xong||T<f.t)return;f.xong=true;
      let x=f.x,y=f.y,sc=1;
      if(f.vai){const s=this.trangThai(f.vai,f.t);if(!s)return;x=s.x;sc=f.vai.oo.co||1;
        y=(s.y!=null?s.y:f.vai.oo.sau?78:(LOP_XE[f.vai.loai]?111:104))-(f.vai.loai==='ng'?(f.vai.oo.mu?35:31)*sc:f.vai.loai==='meo'||f.vai.loai==='cho'?13:34)}
      this.hieuUng(f.loai,f.txt,x,y,f.vai);
    });
  }
  hieuUng(loai,txt,x,y,vai){
    const ns='http://www.w3.org/2000/svg',g=document.createElementNS(ns,'g'),esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
    let h='',bo=2800;
    if(loai==='tim') h=`<g class="fx-len"><path d="M0 0 c-2 -2.6 -5 -1 -3.4 1.4 L0 4.4 L3.4 1.4 C5 -1 2 -2.6 0 0Z" fill="#E8505B"/></g>`;
    else if(loai==='not') h=`<g class="fx-len"><text font-size="7" font-family="sans-serif" fill="#7A3A8A">♪</text></g><g class="fx-len" style="animation-delay:.4s;opacity:0"><text x="5" y="-3" font-size="6" fill="#3F7FB0">♫</text></g>`;
    else if(loai==='zzz') h=`<g class="fx-len"><text font-size="5.6" font-weight="700" font-family="Inter,sans-serif" fill="#8FA3C8">z z</text></g>`;
    else if(loai==='giot'){x+=vai&&vai.huong<0?-10:10;y+=22;h=[0,.25,.5].map((d,i)=>`<circle class="fx-roi" style="animation-delay:${d}s" cx="${i*1.6}" cy="0" r=".9" fill="#5DA9E9"/>`).join('');bo=1600}
    else if(loai==='flash'){g.innerHTML=`<rect class="fx-flash" x="-400" y="-200" width="1200" height="600" fill="#fff"/>`;this.lopFx.appendChild(g);setTimeout(()=>g.remove(),600);return}
    else if(loai==='bongz'&&this.lop){const lop=this.lop;lop.style.transformOrigin=`${x/390*100}% ${(y+2)/112*100}%`;
      lop.animate([{transform:'scale(1)'},{transform:'scale(1.75)',offset:.22},{transform:'scale(1.75)',offset:.82},{transform:'scale(1)'}],{duration:3600,easing:'ease-in-out'});
      if(this.onThoai){{const A=this.ax||{k:1,vx:0,vy:0};this.onThoai(txt,(x-A.vx)*A.k/390,(y-A.vy)*A.k/(this.cao||112),1)}return}loai='bong'}
    else if((loai==='bong'||loai==='nghi')&&this.onThoai){const A=this.ax||{k:1,vx:0,vy:0};let X=(x-A.vx)*A.k;if(A.gioiX)X=Math.min(X,A.gioiX);this.onThoai(txt,X/390,(y-A.vy)*A.k/(this.cao||112),0,loai);return}
    else if(loai==='phao'){const m=R(['#FFD46A','#F48FB1','#8FD3F4','#B5F28A','#FF8A65']);h=`<g class="fx-phao">${Array.from({length:12},(_,i)=>{const a=i/12*Math.PI*2;return `<line x1="0" y1="0" x2="${Math.cos(a)*9}" y2="${Math.sin(a)*9}" stroke="${m}" stroke-width=".9" stroke-linecap="round"/>`}).join('')}<circle r="1.6" fill="#fff"/></g>`;bo=1800}
    else if(loai==='gian') h=`<g class="fx-len"><g transform="translate(5 2)" stroke="#E0463B" stroke-width="1.1" stroke-linecap="round"><path d="M-2.4 -.8 Q-.8 -.8 -.8 -2.4 M2.4 -.8 Q.8 -.8 .8 -2.4 M-2.4 .8 Q-.8 .8 -.8 2.4 M2.4 .8 Q.8 .8 .8 2.4"/></g></g>`;
    else { // bong bóng lời thoại
      const t=loai==='bong'?txt:'!';const w=Math.max(8,[...t].length*2.45+6);
      x=Math.min(388-w/2,Math.max(2+w/2,x));
      h=`<g class="fx-bong"><rect x="${-w/2}" y="-9" width="${w}" height="8" rx="3" fill="#FFFDF8" stroke="#E4D2BE" stroke-width=".4"/><path d="M-1.6 -1.2 L0 1.6 L1.6 -1.2Z" fill="#FFFDF8"/><text x="0" y="-3.6" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="4.4" font-weight="700" fill="#4A2A1A">${esc(t)}</text></g>`;
    }
    g.setAttribute('transform',`translate(${x} ${y})`);g.innerHTML=h;this.lopFx.appendChild(g);setTimeout(()=>g.remove(),bo);
  }
  henTroi(){clearTimeout(this.troiHen);this.troiHen=setTimeout(()=>{this.suKienTroi();this.henTroi()},7000+Math.random()*9000)}
  suKienTroi(){
    const lop=this.lop&&this.lop.querySelector('#lopTroi');if(!lop)return;const c=this.c||this.ctx;const ns='http://www.w3.org/2000/svg';
    if(['mua','bao','tuyet'].includes(c.tt))return;
    const g=document.createElementNS(ns,'g');
    if(c.buoi==='toi'&&(c.dip==='nammoi'||c.dip==='tet')&&Math.random()<.7){this.hieuUng('phao',null,60+Math.random()*270,10+Math.random()*24);return}
    if(c.buoi==='toi'){if(c.tt!=='quang')return;
      g.innerHTML=`<line x1="0" y1="0" x2="16" y2="-6" stroke="#FFF6DA" stroke-width="1" stroke-linecap="round"/><circle r="1.2" fill="#fff"/>`;lop.appendChild(g);
      const x0=120+Math.random()*200;g.animate([{transform:`translate(${x0}px,6px)`,opacity:0},{opacity:1,offset:.2},{transform:`translate(${x0-90}px,40px)`,opacity:0}],{duration:1100,easing:'ease-in'}).onfinish=()=>g.remove();return}
    const n=c.buoi==='chieu'?2+Math.round(Math.random()):3+Math.round(Math.random()*2),trai=c.buoi==='chieu';
    let h='';for(let i=0;i<n;i++){const dx=i*9-(i%2)*4,dy=(i%2?4:0)+i*1.4;h+=`<g transform="translate(${dx} ${dy})"><path class="chim" style="animation-delay:${i*.12}s" d="M-3 0 Q-1.5 -2 0 0 Q1.5 -2 3 0" stroke="${c.buoi==='trua'?'#3A4A5A':'#4A3A30'}" stroke-width=".8" fill="none"/></g>`}
    g.innerHTML=h;lop.appendChild(g);const y0=10+Math.random()*24;
    g.animate([{transform:`translate(${trai?420:-50}px,${y0}px)`},{transform:`translate(${trai?-60:440}px,${y0-8}px)`}],{duration:12000+Math.random()*4000}).onfinish=()=>g.remove();
  }
}
const CSS_DIEN=`.canh.khungcao .may{translate:0 -16px}.canh .fx-phao{animation:phao 1.6s ease-out forwards;transform-box:fill-box;transform-origin:center}@keyframes phao{0%{transform:scale(.1);opacity:1}60%{opacity:1}100%{transform:scale(1.5);opacity:0}}.canh .chim{animation:chim .32s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:center}@keyframes chim{from{transform:scaleY(1)}to{transform:scaleY(-.5)}}`;

// ===== Khung thoại (dùng chung: app gắn bằng ganCanhTiem, bản xem thử, app nào tự vẽ khung thoại cũng gọi được) =====
// thoai: lớp HTML phủ trên cảnh; fx, fy: vị trí người nói (0–1); CAO: 112 hoặc 183; cls: lớp CSS của khung.
// Câu chồng lên câu cũ: câu cũ đã đọc kịp thì tắt; chưa đọc kịp thì xếp câu mới ngay trên câu cũ (trên–dưới); hết chỗ thì đợi câu cũ đọc xong.
function hienThoai(thoai,txt,fx,fy,kieu,CAO,cls){
    CAO=CAO||112;cls=cls||'ct-tt';
    const e=document.createElement('div');e.className=cls+(kieu==='nghi'?' nghi':'');const tach=String(txt).split('|');txt=tach.join(' ');e.textContent=txt;const cu=[...thoai.children].filter(q=>q.classList.contains(cls));thoai.append(e);

    const maxW=thoai.clientWidth*.62;
    if(tach.length>1){e.textContent='';e.append(tach[0],document.createElement('br'),tach.slice(1).join(' '))}
    else if(e.offsetWidth>maxW){const w=txt.split(' ');let tot=null,diem=1e9;   // chia 2 dòng cân nhau, dòng 2 ≥ 2 chữ
      for(let i=1;i<w.length-1;i++){if(w.length-i<2)continue;const a=w.slice(0,i).join(' '),b=w.slice(i).join(' ');const d=Math.abs([...a].length-[...b].length);if(d<diem){diem=d;tot=[a,b]}}
      if(tot){e.textContent='';e.append(tot[0],document.createElement('br'),tot[1])}}
    const W=thoai.clientWidth,H=thoai.clientHeight,ww=e.offsetWidth;const x=fx*W,x2=Math.min(W-ww/2-4,Math.max(ww/2+4,x));
    let top=Math.max(e.offsetHeight+4,fy*H-2);
    if(CAO!==112&&x2-ww/2<250/390*W&&top-e.offsetHeight<60/CAO*H)top=60/CAO*H+e.offsetHeight+2;   // khung thoại không vào vùng lời chào
    // Câu nói chồng lên câu cũ: câu cũ đã đọc kịp (hoặc cùng người nói, câu rất ngắn) thì tắt câu cũ;
    // câu cũ chưa đọc kịp thì đặt câu mới sang bên cạnh, đuôi vẫn chỉ về người nói; hết chỗ thì đợi câu cũ đọc xong mới hiện.
    const now=performance.now(),docKip=t=>1000+[...t].length*55,ms=Math.min(6000,Math.max(2400,1500+[...txt].length*75));
    const dat=(L)=>{e.style.left=L+'px';e.style.top=top+'px';e.style.setProperty('--duoi',Math.min(ww-10,Math.max(10,ww/2+(x-L)))+'px')};
    const hh=e.offsetHeight,chong=(L,q,T)=>{T=T==null?top:T;return !(L+ww/2<q.l-6||L-ww/2>q.r+6||T<q.t-2||T-hh>q.b+2)};
    const song=cu.filter(q0=>!q0.classList.contains('het')).map(q0=>({q0,l:q0.offsetLeft-q0.offsetWidth/2,r:q0.offsetLeft+q0.offsetWidth/2,b:q0.offsetTop,t:q0.offsetTop-q0.offsetHeight,
      xong:now-(q0._t0||0)>=(q0._doc||0)||(Math.abs((q0._ax||-99)-x)<10&&[...(q0._txt||'')].length<=4)}));
    const tat=q=>{q.q0.classList.add('het');setTimeout(()=>q.q0.remove(),380)};
    song.filter(q=>q.xong&&chong(x2,q)).forEach(tat);
    const con=song.filter(q=>!q.xong);
    let L=x2;
    if(con.some(q=>chong(L,q))){
      // 1) xếp lên trên câu cũ nếu còn chỗ (đuôi vẫn đúng người nói); 2) sang bên cạnh, ưu tiên phía người nói
      const tren=Math.min(...con.filter(q=>chong(x2,q)).map(q=>q.t))-4;
      // Chỉ xếp chồng trên–dưới, sát câu cũ (không đặt câu ở góc khác, xa người nói). Không đủ chỗ thì đợi câu cũ đọc xong.
      if(tren-hh>=2&&!(CAO!==112&&x2-ww/2<250/390*W&&tren-hh<60/CAO*H)&&!con.some(q=>chong(x2,q,tren)))top=tren;
      else L=null;
    }
    const hien=()=>{e._t0=performance.now();e._doc=docKip(txt);e._ax=x;e._txt=txt;e.style.visibility='';setTimeout(()=>e.classList.add('het'),ms);setTimeout(()=>e.remove(),ms+400)};
    if(L!=null){dat(L);hien()}
    else{   // không còn chỗ: đợi câu cũ đọc xong
      dat(x2);e.style.visibility='hidden';
      const cho=Math.max(...con.map(q=>(q.q0._t0||0)+(q.q0._doc||0)-now),0);
      setTimeout(()=>{con.forEach(q=>{if(q.q0.isConnected&&!q.q0.classList.contains('het'))tat(q)});hien()},Math.min(cho,2500));
    }
}

// ===== GẮN CẢNH TIỆM VÀO APP (dùng chung Ship / Bếp / Bán hàng) =====
// Cần nạp trước: canh.js, nhanvat.js, canhphu.js, dien.js (đúng thứ tự này).
// Dùng:
//   const canh = ganCanhTiem({
//     khung: document.querySelector('#dai-canh'),   // khối chứa dải cảnh (tỉ lệ 390:112)
//     loiNhac: 'Hà ơi, ngày 19/11 còn chưa chấm công!', // lời nhắc/lời chào ('' = không có)
//     vai: 'banhang',                               // 'ship' | 'bep' | 'banhang'
//     troiThat: null,                               // tuỳ chọn: 'quang'|'amu'|'gio'|'mua'|'bao'
//     cao: 183                                      // tuỳ chọn: khung 390×183 (Bán hàng / Bếp). Mặc định 112 (Ship)
//   });
//   canh.doiLoiNhac('…');   canh.dung();
function ganCanhTiem(o){
  if(!document.getElementById('css-canh-tiem')){
    const st=document.createElement('style');st.id='css-canh-tiem';
    st.textContent=CSS_CANH+CSS_PHU+CSS_PHU2+CSS_DIEN+`
.ct-dai{position:relative;aspect-ratio:390/112;overflow:hidden;cursor:pointer}
.ct-san{position:absolute;inset:0}
.ct-loi{position:absolute;left:16px;top:12px;width:44%;font-size:14.5px;line-height:1.32;font-weight:600;z-index:6;transition:opacity .6s,color .4s;pointer-events:none}
.ct-loi.an{opacity:0}
.ct-loi.phai{left:auto;right:16px;text-align:right;width:40%}
.ct-thoai{position:absolute;inset:0;pointer-events:none;z-index:7}
.ct-tt{position:absolute;transform:translate(-50%,-100%);background:#FFFDF8;color:#3E2216;font:700 12px/1.3 'Be Vietnam Pro',Inter,system-ui,sans-serif;padding:5px 9px;border-radius:10px;box-shadow:0 2px 8px rgba(40,20,10,.25);white-space:nowrap;text-align:center;animation:cttt .25s ease-out}
.ct-tt::after{content:'';position:absolute;left:var(--duoi,50%);bottom:-5px;margin-left:-5px;border:5px solid transparent;border-top-color:#FFFDF8;border-bottom:0}
.ct-tt.nghi{background:#F4F1FF;color:#4A3A6A;font-style:italic;border:1.5px dashed #B9A8E0}
.ct-tt.nghi::after{border:1px solid #B9A8E0;width:6px;height:6px;border-radius:50%;background:#F4F1FF;bottom:-9px;margin-left:-3px}
.ct-tt.het{opacity:0;transition:opacity .35s}
@keyframes cttt{from{opacity:0;transform:translate(-50%,-90%) scale(.85)}to{opacity:1;transform:translate(-50%,-100%) scale(1)}}
@media (prefers-reduced-motion:reduce){.ct-dai *{animation:none!important;transition:none!important}}`;
    document.head.appendChild(st);
  }
  const CAO=o.cao||112;
  const k=o.khung;k.classList.add('ct-dai');k.style.aspectRatio='390/'+CAO;k.innerHTML='<div class="ct-san"></div><div class="ct-thoai"></div><div class="ct-loi"></div>';
  const san=k.querySelector('.ct-san'),thoai=k.querySelector('.ct-thoai'),loi=k.querySelector('.ct-loi');
  loi.textContent=o.loiNhac||'';
  let hen=0;const hienLoi=s=>{if(!loi.textContent)return;loi.classList.remove('an');clearTimeout(hen);hen=setTimeout(()=>loi.classList.add('an'),s*1000)};
  const SANG={trong:1,cuaso:1};
  const dd=new DaoDien(san,()=>{},(canh,c)=>{
    const toiChu=SANG[canh]||(['sang','trua'].includes(c.buoi)&&!/^mat/.test(canh));
    loi.style.color=toiChu?'#3E2216':'#FFF6EC';loi.style.textShadow=toiChu?'0 1px 3px rgba(255,255,255,.7)':'0 1px 3px rgba(0,0,0,.5)';
    const canMat=/^mat/.test(canh);loi.classList.toggle('phai',canMat&&CAO===112);   // khung cao: lời chào luôn ở góc trên trái
    if(canh!=='tiem'&&!canMat){clearTimeout(hen);loi.classList.add('an')}
  },(txt,fx,fy,z,kieu)=>{hienThoai(thoai,txt,fx,fy,kieu,CAO,'ct-tt');
  });
  k.addEventListener('click',()=>hienLoi(10));
  const ctx=chonBoiCanh(new Date(),o.troiThat||null);ctx.vai=o.vai||'ship';
  dd.theoGio=true;dd.troiThat=o.troiThat||null;dd.cao=CAO;
  hienLoi(10);dd.chay(ctx,null,true);   // lượt đầu: chỉ chuyện quanh tiệm, lời nhắc giữ 10 giây
  return {doiLoiNhac:t=>{loi.textContent=t||'';hienLoi(10)},dung:()=>{dd.dung();thoai.innerHTML=''},daoDien:dd,ctx,
    datTroi:t=>{o.troiThat=t;dd.troiThat=t;const c=chonBoiCanh(new Date(),t);ctx.tt=c.tt},
    batLai:()=>{const c=chonBoiCanh(new Date(),o.troiThat||null);c.vai=o.vai||'ship';Object.assign(ctx,c);thoai.innerHTML='';hienLoi(10);dd.chay(ctx,null,true)}};
}
// Lấy thời tiết thật (Open-Meteo, miễn phí, không cần khoá). lat/lon của tiệm.
async function layTroiThat(lat,lon){
  try{const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=weather_code,wind_speed_10m`);const j=await r.json();
    const c=j.current.weather_code,g=j.current.wind_speed_10m;
    if(c>=95||(c>=61&&g>=40))return 'bao';if(c>=51)return 'mua';if(g>=30)return 'gio';if(c>=2)return 'amu';return 'quang';
  }catch(e){return null}
}

