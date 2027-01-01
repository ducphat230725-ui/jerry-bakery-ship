/* Jerry Ship · giao diện (GitHub Pages) · bản 20270102a
   Dữ liệu ở Google Apps Script, gọi qua cổng Api.gs. */
const WEB='https:'+String.fromCharCode(47,47);

const $ = id => document.getElementById(id);
const TEN_VAI_TRO = {shipper:'Shipper', quan_ly:'Quản lý', ke_toan:'Kế toán', lanh_dao:'Ban lãnh đạo'};
/* Bộ nhớ trên máy: lưu cả trong app và gửi bản sao lên "vỏ app" (trang GitHub) để không bị mất khi tắt app */
const PRE=window.JSHIP_PRE||'',KHO={},TREN=(()=>{try{return window.top!==window}catch(e){return true}})();
function luu(k,v){if(v===null||v===undefined)delete KHO[k];else KHO[k]=String(v);try{v===null||v===undefined?localStorage.removeItem(PRE+k):localStorage.setItem(PRE+k,v)}catch(e){}
  if(TREN)try{window.top.postMessage({jship:'luu',k:k,v:v===undefined?null:v},'*')}catch(e){}}
function doc(k){if(k in KHO)return KHO[k];try{const v=localStorage.getItem(PRE+k);if(v!==null)KHO[k]=v;return v}catch(e){return null}}
function layKhoVo(xong){if(!TREN)return xong();let da=false;const fin=()=>{if(da)return;da=true;window.removeEventListener('message',nghe);xong()};
  const nghe=e=>{const m=e.data;if(!m||m.jship!=='het')return;Object.keys(m.kv||{}).forEach(k=>{if(doc(k)===null&&m.kv[k]!=null){KHO[k]=String(m.kv[k]);try{localStorage.setItem(k,m.kv[k])}catch(x){}}});fin()};
  window.addEventListener('message',nghe);try{window.top.postMessage({jship:'xinHet'},'*')}catch(e){}setTimeout(fin,900)}
function loiGon(e){return String(e&&e.message||e).replace(/^(Exception|Error):\s*/,'')}
function hienMan(id){['manDangNhap','manTai','manApp'].forEach(x=>$(x).classList.toggle('an',x!==id))}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
let toastHen;
function baoNhanh(t){const el=$('toast');el.textContent=t;el.classList.add('hien');clearTimeout(toastHen);toastHen=setTimeout(()=>el.classList.remove('hien'),Math.max(1800,Math.min(7000,String(t).length*60)))}
function sapCo(ten){baoNhanh(ten+' sẽ làm ở phần tiếp theo')}

/* ================= ĐĂNG NHẬP ================= */
let pin='';
['1','2','3','4','5','6','7','8','9','','0','Xóa'].forEach(k=>{
  if(!k){$('phim').appendChild(document.createElement('span'));return}
  const b=document.createElement('button'); b.type='button'; b.className='key'; b.textContent=k;
  if(k==='Xóa'){b.style.fontSize='16px'; b.onclick=()=>{pin=pin.slice(0,-1);veCham()}}
  else b.onclick=()=>{if(pin.length<6){pin+=k;veCham(); if(pin.length===6) dangNhap()}};
  $('phim').appendChild(b);
});
function veCham(){[...$('cham').children].forEach((s,i)=>s.classList.toggle('day',i<pin.length)); $('loi').textContent=''}
function baoLoi(t){pin=''; veCham(); $('loi').textContent=t; const c=$('cham'); c.classList.remove('rung'); void c.offsetWidth; c.classList.add('rung')}
let nhomDN=doc('jship_nhom')||'nhan_vien';
function chonNhom(k){nhomDN=k;luu('jship_nhom',k);document.querySelectorAll('.vai').forEach(b=>b.setAttribute('aria-pressed',b.dataset.nhom===k));$('loi').textContent=''}
function maThietBi(){let t=doc('jship_tb');if(!t){t=Math.random().toString(36).slice(2)+Date.now().toString(36);luu('jship_tb',t)}return t}
function dangNhap(){
  const nut=$('nutDN');
  if(pin.length<6){$('loi').textContent='Nhập đủ 6 số mật khẩu.';return}
  nut.disabled=true; nut.textContent='Đang kiểm tra…';
  google.script.run
    .withSuccessHandler(nv=>{nut.disabled=false;nut.textContent='Đăng nhập';pin='';veCham();luu('jship_token',nv.token);taiTrangChu()})
    .withFailureHandler(e=>{nut.disabled=false;nut.textContent='Đăng nhập';baoLoi(loiGon(e))})
    .dangNhapVaiTro(nhomDN,pin,maThietBi());
}
function dangXuat(){
  const t=doc('jship_token'); luu('jship_token',null); luu('jship_D',null);
  if(t) google.script.run.dangXuat(t);
  hienMan('manDangNhap');
}

/* ================= NGÀY THÁNG ================= */
const THU=['CN','T2','T3','T4','T5','T6','T7'];
const THU_DAY=['Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'];
function toD(s){const [y,m,d]=s.split('-').map(Number);return new Date(Date.UTC(y,m-1,d))}
function toS(dt){return dt.toISOString().slice(0,10)}
function cong(s,n){const d=toD(s);d.setUTCDate(d.getUTCDate()+n);return toS(d)}
function thu(s){return toD(s).getUTCDay()}
function dauTuan(s){return cong(s,-((thu(s)+6)%7))}
function dm(s){return +s.slice(8,10)+'/'+ +s.slice(5,7)}
function cuoiThang(t){const [y,m]=t.split('-').map(Number);return toS(new Date(Date.UTC(y,m,0)))}
function thangSau(t){let [y,m]=t.split('-').map(Number);m++;if(m>12){m=1;y++}return y+'-'+String(m).padStart(2,'0')}
function thangTruoc(t){let [y,m]=t.split('-').map(Number);m--;if(m<1){m=12;y--}return y+'-'+String(m).padStart(2,'0')}
function tien(n){return Math.round(n).toLocaleString('vi-VN').replace(/,/g,'.')+'đ'}
let _bdHen=null,_bdCu=-1;
function guiBadge(){clearTimeout(_bdHen);_bdHen=setTimeout(()=>{let n=0;['chuong','soDuyet','soViec','soTinKT','soSQ','soNN'].forEach(id=>{const e=document.getElementById(id);if(e&&!e.classList.contains('an')&&e.offsetParent!==null)n+=parseInt(e.textContent,10)||0});
  if(n===_bdCu)return;_bdCu=n;try{if(window.top!==window)window.top.postMessage({jship:'badge',n},'*');else if(navigator.setAppBadge)(n?navigator.setAppBadge(n):navigator.clearAppBadge()).catch(()=>{})}catch(e){}},400)}
function so2(n){return (Math.round(n*100)/100).toString().replace('.',',')}
function so1(n){return (Math.round(n*10)/10).toString().replace('.',',')}

/* ================= QUY ĐỊNH ================= */
const CA={A:['07:00','11:00'],B:['11:00','15:00'],C:['15:00','19:00']};
function diemMuon(p){return p<=0?0:p<5?1:p<15?3:p<=30?5:10}
function tienMuon(p,coPhep){return (p<5||coPhep)?0:p<15?50000:p<=30?100000:200000}
function laNghi(r){return /nghỉ|off/i.test(r.ca)}
function chuCa(r){if(/ngoài|nghỉ|off/i.test(r.ca))return [];return (r.ca.toUpperCase().match(/[ABC]/g)||[])}
function congDong(r){if(r.cong!=null&&r.cong!=='')return r.cong;return chuCa(r).length*0.5}
function somTru(r){if(!(r.som>0)||r.lyDoSom==='Hết đơn')return 0;const f=0.5*chuCa(r).length;if(r.cong!=null&&r.cong!==''&&+r.cong<f-0.001)return 0;return r.som}
function daDuyet(r){return r.tt==='Đã duyệt'||r.tt==='Duyệt 1 phần'}
function qlChu(rows){const c=rows.filter(r=>!laNghi(r)||r.tt);if(rows.length&&rows.every(daDuyet))return rows.some(r=>r.tt==='Duyệt 1 phần')?['Duyệt 1 phần','#1E5FA8','part']:['✓ Đã duyệt','#1F6B3F','ok'];if(rows.some(r=>r.tt==='Hỏi lại'))return [NGD(1)+' hỏi lại','#8A4B10','hoi'];if(rows.some(r=>r.tt==='Mở khóa'))return ['Chờ gửi lại','#B3261E','mo'];return ['Đang chờ duyệt','#8A4B10','cho']}
function ktXong(r){return laNghi(r)||/^Khớp/.test(r.kt||'')}
function ngayXong(rows){return rows.length>0&&rows.every(r=>daDuyet(r)&&ktXong(r))}
function ngayDaKhoa(rows){return !rows.some(r=>r.tt==='Mở khóa')&&rows.some(r=>daDuyet(r)||/^(Khớp|Hỏi QL|QL xác nhận)/.test(r.kt||''))}
function trong24(l){if(!l)return false;const t=new Date(String(l).replace(' ','T').slice(0,16)+':00+07:00').getTime();return !isNaN(t)&&Date.now()-t<864e5}
function moConHan(s){return trong24((D.moNgay||{})[s])}
function hanMo(s){const l=(D.moNgay||{})[s];if(!l||!trong24(l))return '';return lucVN(new Date(new Date(String(l).replace(' ','T').slice(0,16)+':00+07:00').getTime()+864e5+7*3600e3).toISOString().slice(0,16).replace('T',' '))}
function khoaNgayThang(s){return khoaThang(s.slice(0,7))&&!moConHan(s)}
function gioChotCua(kt){return String(kt||'').replace(/^Giờ chốt (QL|KT):\s*/,'')}
function ktChu(rows){const kt=(rows.find(r=>r.kt&&!laNghi(r))||rows.find(r=>r.kt)||{}).kt||'',mo=rows.some(r=>r.tt==='Mở khóa');
  if(/^Khớp/.test(kt))return ['✓ Khớp ảnh','#1F6B3F'];
  if(/^Giờ chốt/.test(kt))return [mo?'Giờ chốt '+gioChotCua(kt)+' · sửa theo giờ này rồi gửi lại':'Chờ đối chiếu theo giờ chốt '+gioChotCua(kt),'#C2410C'];
  if(/^Hỏi QL/.test(kt))return [(/Thiếu ảnh/.test(kt)?'Thiếu ảnh':'Lệch giờ so với ảnh')+' · đang nhờ quản lý xác nhận','#C2410C'];
  if(/^QL xác nhận/.test(kt))return ['Quản lý đã xác nhận giờ · chờ kế toán khớp','#8A4B10'];
  if(/^Quên ảnh/.test(kt))return ['Chờ đối chiếu · có ghi quên ảnh','#8A4B10'];
  if(rows.length&&rows.every(laNghi))return ['Không cần (ngày nghỉ)','#7A6250'];
  return ['Chờ đối chiếu ảnh','#8A4B10']}
function lk(l){const t=String(l||'');let m=t.match(/^(\d{4})-(\d{1,2})-(\d{1,2})[ T]?(\d{1,2})?:?(\d{2})?/);if(m)return m[1]+'-'+m[2].padStart(2,'0')+'-'+m[3].padStart(2,'0')+' '+(m[4]||'00').padStart(2,'0')+':'+(m[5]||'00');
  m=t.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})[ ,]*(\d{1,2})?:?(\d{2})?/);if(m)return m[3]+'-'+m[2].padStart(2,'0')+'-'+m[1].padStart(2,'0')+' '+(m[4]||'00').padStart(2,'0')+':'+(m[5]||'00');return t}
function khoaThang(t){
  const moc=thangSau(t)+'-03';
  return D.homNay>moc||(D.homNay===moc&&D.gioNay>='12:00');
}

/* ================= DỮ LIỆU ================= */
let D=null, sel=null, tuan=null, minNgay=null, maxNgay=null;
let henTai=null;
function moApp(d){
  if(!d||!d.nv) throw new Error('Máy chủ trả về dữ liệu rỗng');
  D=d; D.nv.vaiTro=String(D.nv.vaiTro||'').trim().toLowerCase(); sel=d.homNay; tuan=dauTuan(sel);
  const cd=d.caiDat||{}; minNgay=(+d.homNay.slice(8)>=(cd.anThangTruoc||10)?d.homNay.slice(0,7):thangTruoc(d.homNay.slice(0,7)))+'-01'; maxNgay=cuoiThang(d.homNay.slice(0,7));
  $('hTen').textContent=d.nv.ten;
  $('hVai').textContent=(TEN_VAI_TRO[d.nv.vaiTro]||d.nv.vaiTro)+' · '+d.nv.ma;
  $('loiChao').textContent=chonLoiChao();
  hangPhu(); hienMan('manApp'); if(LD.laLD()){GT.tp='nhac';LD.batDau()} else chuyenTab(tab);
}
function loiPhien(e){return /phiên|đăng nhập lại|hết hạn/i.test(loiGon(e))}
function luuD(){clearTimeout(luuD.h);luuD.h=setTimeout(()=>{try{luu('jship_D',JSON.stringify({tk:doc('jship_token'),t:Date.now(),d:D},(k,v)=>k==='tuyenShip'?undefined:v))}catch(e){}},1500)}
function docD(){try{const o=JSON.parse(doc('jship_D')||'null');return o&&o.tk===doc('jship_token')&&o.d&&o.d.nv&&Date.now()-o.t<7*864e5?o.d:null}catch(e){return null}}
function ghiCN(t){const e=$('hCN');if(e)e.textContent=t}
function taiTrangChu(){
  clearTimeout(henTai); const c=docD(); let daMo=false;
  if(c){try{moApp(c);daMo=true;ghiCN('↻ Đang cập nhật…')}catch(e){daMo=false}}
  if(!daMo){hienMan('manTai');henTai=setTimeout(()=>baoLoiTai('Tải quá 40 giây chưa xong (mạng chậm hoặc máy chủ lỗi)'),40000)}
  dangLamMoi=true;
  google.script.run
    .withSuccessHandler(d=>{ clearTimeout(henTai); dangLamMoi=false; lanLamMoi=Date.now(); try{
      if(daMo&&D)apDungMoi(d); else moApp(d); luuD(); ghiCN('↻ Cập nhật '+lucMay().slice(11,16)); guiHang(); setTimeout(()=>{try{LCHUC.batDau()}catch(e){}},500);
    }catch(err){ if(!daMo){hienMan('manTai'); baoLoiTai(err.message||String(err));} } })
    .withFailureHandler(e=>{clearTimeout(henTai);dangLamMoi=false;
      if(loiPhien(e)){luu('jship_token',null);luu('jship_D',null);hienMan('manDangNhap');$('loi').textContent=loiGon(e);return}
      if(daMo){ghiCN('⚠ Chưa cập nhật được · chạm để thử lại');return}
      hienMan('manTai');baoLoiTai(loiGon(e)+' · Bấm "Tải lại" để thử lại (không cần đăng nhập lại)')})
    .layTrangChu(doc('jship_token'));
}

function chonLoiChao(){
  const ten=D.nv.ten.trim().split(/\s+/).pop(), h=+D.gioNay.slice(0,2), dd=+D.homNay.slice(8), t=thu(D.homNay);
  const kho={}; (D.loiChao||[]).forEach(x=>{(kho[x.k]=kho[x.k]||[]).push(x.c)});
  const lay=k=>kho[k]&&kho[k].length?kho[k]:null, ngauNhien=a=>a[Math.floor(Math.random()*a.length)];
  let nhom=null, ngay='', so=0;
  if(D.nv.ngaySinh&&D.nv.ngaySinh.slice(5)===D.homNay.slice(5)&&lay('sinhnhat')) nhom='sinhnhat';
  else{
    const dacBiet=[], m=D.homNay.slice(0,7), tr=thangTruoc(m), quet=[m], ds=[];
    if(!khoaThang(tr)) quet.push(tr);
    quet.forEach(mm=>{for(let s=mm+'-01';s<D.homNay&&s.slice(0,7)===mm;s=cong(s,1)){if(thongTinNgay(s).kind==='miss')ds.push(s)}});
    if(ds.length){ds.sort();ngay=dm(ds[ds.length-1]);so=ds.length;dacBiet.push('thieu')}
    if(thongTinNgay(D.homNay).kind==='empty'&&h>=9) dacBiet.push('chuacham');
    if(t===1) dacBiet.push('thu2');
    if(t===0||t===6) dacBiet.push('cuoituan');
    if(dd>=28||dd<=3) dacBiet.push('cuoithang');
    const rows=D.chamCong.filter(r=>r.ngay.slice(0,7)===m&&chuCa(r).length);
    if(new Set(rows.map(r=>r.ngay)).size>=5&&!rows.some(r=>r.muon>0)) dacBiet.push('dunggio');
    const db=dacBiet.filter(lay), buoi=h<5||h>=22?'dem':h<10?'sang':h<13?'trua':h<17?'chieu':'toi';
    const thuong=[buoi,'chung'].filter(lay);
    nhom=db.length&&(Math.random()<0.6||!thuong.length)?ngauNhien(db):(thuong.length?ngauNhien(thuong):null);
  }
  if(!nhom) return 'Chào '+ten+', chúc ca làm suôn sẻ!';
  return ngauNhien(lay(nhom)).replace(/\{ten\}/g,ten).replace(/\{ngay\}/g,ngay).replace(/\{so\}/g,so);
}

function thongTinNgay(s){
  const rows=D.chamCong.filter(r=>r.ngay===s);
  if(s>D.homNay) return {kind:'future'};
  if(rows.length&&rows.every(r=>r.tt==='Mở khóa')){if(khoaNgayThang(s))return {kind:'none',khoaMiss:1,moKhoa:1};return {kind:s===D.homNay?'empty':'miss',st:s===D.homNay?'':'miss',moKhoa:1}}
  if(!rows.length){
    if(leCua(s)) return {kind:'le'};
    if(D.nv.ngayVao&&s<D.nv.ngayVao) return {kind:'none'};
    if(khoaNgayThang(s)) return {kind:'none',khoaMiss:1};
    return {kind:s===D.homNay?'empty':'miss',st:s===D.homNay?'':'miss'};
  }
  const nghi=rows.find(laNghi), ca=rows.filter(r=>chuCa(r).length), ngoai=rows.filter(r=>!laNghi(r)&&!chuCa(r).length);
  const stOf=a=>!a.length?'':a.some(r=>!daDuyet(r)||!ktXong(r))?'wait':a.some(r=>r.tt==='Duyệt 1 phần')?'part':'ok';
  if(nghi&&!ca.length){const st=stOf([nghi,...ngoai]);return {kind:'off',why:'Off · '+(nghi.ghiChu||'Ngày off'),ngoai,st:st==='wait'?'wait':'',duyet:st!=='wait',coNgoai:/có hỗ trợ ngoài ca/i.test(nghi.ghiChu)};}
  return {kind:'work',st:stOf([...ca,...ngoai]),rows:ca,ngoai};
}

/* ================= VẼ ================= */
const DOT={ok:['#6FCF97','#6FCF97'],part:['#5AA9E6','#5AA9E6'],wait:['transparent','#F2C14E'],miss:['#FF6B6B','#FF6B6B']};
const DOTON={ok:['#1F6B3F','#1F6B3F'],part:['#1E5FA8','#1E5FA8'],wait:['transparent','#B45309'],miss:['#D93B2B','#D93B2B']};
const MAU={xam:['#F1E6D7','#5C3A22'],do:['#FDE4E1','#A3231A'],vang:['#FFF1DC','#8A4B10'],xanh:['#DDF1E4','#1F6B3F'],lam:['#E3ECF8','#1E4E8C']};
function chip(t,m,extra){const c=MAU[m];return `<span class="chip" style="background:${c[0]};color:${c[1]};${extra||''}">${t}</span>`}
const ICO_CHO='<svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg>';
const ICO_KHOA='<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path></svg>';

function veTrangChu(){ veDai('dayNgay','toi'); veNoiDung(); }

function khoiCa(x){
  return x.rows.map(r=>{
    const c=chuCa(r), k=[CA[c[0]][0],CA[c[c.length-1]][1]];
    let vt;
    if(r.muon>0) vt=r.coPhep?chip('Muộn '+r.muon+'p · có phép','vang'):chip('Muộn '+r.muon+' phút','do');
    else if(r.vao&&r.vao<k[0]) vt=chip('Đến sớm · không tính OT','xam'); else vt=chip('Đúng giờ','xam');
    const otD=r.otDuyet==null?r.ot:r.otDuyet;
    let rt;
    if(r.som>0) rt=chip('Về sớm '+r.som+' phút','vang');
    else if(r.ot>0) rt=(daDuyet(r)&&otD<r.ot)?chip(otGach(r.ot,otD),'do'):chip('OT '+r.ot+' phút','xanh');
    else rt=chip('Đúng giờ','xam');
    const them=[];
    if(r.som>0&&congDong(r)<0.5*c.length) them.push(chip('Ca không trọn · '+so2(congDong(r))+' công','do'));
    if(r.lyDoSom) them.push(chip(esc(r.lyDoSom),'vang'));
    return `<div style="display:flex;flex-direction:column;gap:6px">
      ${x.rows.length>1||x.ngoai.length?`<div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;color:#5C3A22"><span>Ca ${c.join(' + ')}</span><span style="font-weight:500;color:#7A6250">${k[0]}–${k[1]}</span></div>`:''}
      <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px">
        <div class="gio"><div class="lbl">Giờ vào</div><div style="font-size:21px;font-weight:700;line-height:1.1">${esc(r.vao)}</div>${vt}</div>
        <div class="gio"><div class="lbl">Giờ ra</div><div style="font-size:21px;font-weight:700;line-height:1.1">${esc(r.ra)}</div>${rt}</div>
      </div>${them.length?`<div style="display:flex;flex-wrap:wrap;gap:6px">${them.join('')}</div>`:''}</div>`;
  }).join('');
}

function theNgay(){
  const s=sel, x=thongTinNgay(s), khoa=khoaThang(s.slice(0,7));
  const title=s===D.homNay?'Hôm nay · '+THU_DAY[thu(s)]+' '+dm(s):THU_DAY[thu(s)]+', '+dm(s);
  let sub='', body='';
  if(x.kind==='work'&&x.rows.length){
    const rows=x.rows;
    sub='Ca '+rows.map(r=>r.ca.replace(/\+/g,' + ')).join(' · ')+(x.ngoai.length?' · '+x.ngoai.length+' lần ngoài ca':'');
    const extra=[];
    const coPhep=rows.some(r=>r.coPhep), muon=rows.reduce((a,r)=>a+r.muon,0), ph=tienMuon(muon,coPhep);
    if(ph>0) extra.push(x.st==='wait'?chip('Phạt gợi ý '+tien(ph),'vang'):chip('Phạt '+tien(ph),'do'));
    kpiNgay(s).forEach(k=>extra.push(chipKpi(k)));
    const dxs=D.donXa.filter(d=>d.ngay===s), nhom={};
    dxs.forEach(d=>{const kk=d.ten+(d.tt==='Không duyệt'?'|x':'');nhom[kk]=nhom[kk]||{n:0,t:0,ten:d.ten,x:d.tt==='Không duyệt'};nhom[kk].n++;nhom[kk].t+=d.tien});
    const dxTxt=Object.keys(nhom).map(k=>{const g=nhom[k],t=esc(g.ten)+(g.n>1?' ×'+g.n:'')+' · '+tien(g.t);return g.x?'<s style="opacity:.6">'+t+'</s> <span style="color:#A3231A">không duyệt</span>':t}).join(', ');
    const ktT=ktChu(D.chamCong.filter(r=>r.ngay===s));
    const qlT=qlChu(D.chamCong.filter(r=>r.ngay===s));
    body=`
      ${x.st!=='wait'?chip(ICO_KHOA+(khoa?' Đã khóa sổ, chỉ xem lại':' Đã duyệt · đã khóa'),'xam'):''}
      ${khoiCa(x)}
      ${extra.length?`<div style="display:flex;flex-wrap:wrap;gap:6px">${extra.join('')}</div>`:''}
      ${x.ngoai.map(dongNgoai).join('')}
      ${dxTxt?`<div class="rw"><span style="color:#7A6250">Đơn xa</span><span style="font-weight:600">${dxTxt}</span></div>`:''}
      <div style="display:flex;flex-direction:column;gap:6px;border-top:1px dashed #E8D9C5;padding-top:10px">
        <div class="rw"><span style="color:#7A6250">Kế toán (ảnh Zalo)</span><span style="font-weight:600;color:${ktT[1]}">${ktT[0]}</span></div>
        <div class="rw"><span style="color:#7A6250">${laQL()?'Kế toán (OT, muộn)':'Quản lý (OT, muộn)'}</span><span style="font-weight:600;color:${qlT[1]}">${qlT[0]}</span></div>
      </div>
      ${hopKetQua(D.chamCong.filter(r=>r.ngay===s))}
      ${((khoaNgayThang(s)&&!ngayMoKhoa(s))||x.st!=='wait'||ngayDaKhoa(D.chamCong.filter(r=>r.ngay===s)))?nutMoKhoa(sel)
            :`<a class="btn bp" onclick="moChamCong(sel)">Xem / sửa chấm công</a>`}`;
  } else if(x.kind==='work'){
    sub='Chỉ có hỗ trợ ngoài ca';
    body=`${x.ngoai.map(dongNgoai).join('')}
      <div class="rw" style="border-top:1px dashed #E8D9C5;padding-top:10px"><span style="color:#7A6250">${laQL()?'Kế toán (OT, muộn)':'Quản lý'}</span><span style="font-weight:600;color:${x.st==='ok'?'#1F6B3F':x.st==='part'?'#1E5FA8':'#8A4B10'}">${x.st==='ok'?'✓ Đã duyệt':x.st==='part'?'Duyệt 1 phần':'Đang chờ duyệt'}</span></div>
      ${hopKetQua(x.ngoai)}
      ${((khoaNgayThang(s)&&!ngayMoKhoa(s))||x.st!=='wait'||ngayDaKhoa(D.chamCong.filter(r=>r.ngay===s)))?nutMoKhoa(sel):`<a class="btn bp" onclick="moChamCong(sel)">Xem / sửa chấm công</a>`}`;
  } else if(x.kind==='le'){
    sub='Ngày lễ';
    body=`<div style="padding:16px;border-radius:12px;background:#FFF4D1;border:1px solid #F2C14E;text-align:center;font-size:14px;color:#7A5600;line-height:1.5">${SAO} <strong>Ngày lễ: ${esc(leCua(s).ten)}</strong><br>Đi làm ngày này: công ×${so1(leCua(s).heSo)}.</div>${khoa?'':`<a class="btn bs" onclick="moChamCong(sel)">Chấm công ngày này</a>`}`;
  } else if(x.kind==='miss'){
    sub='Chưa chấm công';
    body=khoaNgayThang(s)?`<div style="padding:12px;border-radius:12px;background:#FFF6F4;border:1px solid #F2B8B0;font-size:13px;color:#7F1D1D;line-height:1.5"><strong>Chưa chấm công ngày này.</strong> Tháng đã khóa sổ. Muốn chấm bù, bấm Xin mở khóa: quản lý và kế toán đồng ý thì bạn được mở vài giờ để chấm (giờ kết thúc ghi trong tin báo).</div>${nutMoKhoa(sel)}`
      :`<div style="padding:12px;border-radius:12px;background:#FFF6F4;border:1px solid #F2B8B0;font-size:13px;color:#7F1D1D;line-height:1.5">${khoa&&hanMo(s)?`<strong>Ngày này đã được mở khóa đến ${hanMo(s)}.</strong> Chấm bù và bấm Gửi trước giờ đó, hết giờ tự khóa lại.`:'<strong>Chưa chấm công ngày này.</strong> Vẫn chấm bù được tới khi khóa tháng (12h mùng 3).'}</div><div style="display:flex;gap:8px"><a class="btn bp" style="flex:1" onclick="moChamCong(sel)">Chấm bù ngày này</a><a class="btn bs" style="flex:1" onclick="moChamCong(sel,'nghi')">Hôm đó tôi nghỉ</a></div>`;
  } else if(x.kind==='empty'){
    sub='Chưa chấm công hôm nay';
    body=`<div style="padding:18px;border-radius:12px;border:1px dashed #D9C4A8;text-align:center;font-size:13px;color:#7A6250">Gửi ảnh check-in vào nhóm Zalo, rồi chấm công tại đây.</div><a class="btn bp" onclick="moChamCong(sel)">Chấm công hôm nay</a>`;
  } else if(x.kind==='off'){
    sub='Ngày nghỉ · '+(x.duyet?'đã duyệt':'chờ duyệt');
    body=`<div style="padding:18px;border-radius:12px;background:#F1E6D7;text-align:center;font-size:14px;color:#5C3A22">${esc(x.why)}</div>${x.ngoai.map(dongNgoai).join('')}
      <div class="rw" style="border-top:1px dashed #E8D9C5;padding-top:10px"><span style="color:#7A6250">${laQL()?'Kế toán (OT, muộn)':'Quản lý'}</span><span style="font-weight:600;color:${x.duyet?'#1F6B3F':'#8A4B10'}">${x.duyet?'✓ Đã duyệt':'Đang chờ duyệt'}</span></div>
      ${((khoaNgayThang(s)&&!ngayMoKhoa(s))||x.duyet||ngayDaKhoa(D.chamCong.filter(r=>r.ngay===s)))?nutMoKhoa(sel):`<a class="btn bs" onclick="moChamCong(sel)">Xem / sửa ngày nghỉ</a>`}`;
  } else if(x.kind==='none'){
    sub=x.moKhoa?'Đã mở khóa nhưng chưa gửi lại':x.khoaMiss?'Không chấm công · đã khóa sổ':'Không có dữ liệu';
    body=`<div style="padding:18px;border-radius:12px;background:#F1E6D7;text-align:center;font-size:13px;color:#5C3A22">${x.moKhoa?'Ngày này đã mở khóa nhưng chưa gửi chấm lại trước khi khóa sổ, nên không tính công.':x.khoaMiss?'Ngày này không chấm công, tháng đã khóa sổ nên không tính công.':'Không có dữ liệu chấm công ngày này.'}</div>${x.khoaMiss?nutMoKhoa(sel):''}`;
  } else {
    sub='Chưa đến ngày';
    body=`<div style="padding:18px;border-radius:12px;border:1px dashed #D9C4A8;text-align:center;font-size:13px;color:#7A6250">Chưa đến ngày.</div>`;
  }
  const le=leCua(s);
  return `<section class="card"><div style="display:flex;align-items:center;gap:8px"><div style="flex:1"><div style="font-size:15px;font-weight:700">${title}</div><div style="font-size:12px;color:#7A6250">${sub}</div></div>${x.kind!=='future'?nutChat(s):''}</div>${le&&x.kind!=='le'?`<div>${chipLe(le)}</div>`:''}${typeof LC!=='undefined'?LC.homNgay(s):''}${body}</section>`;
}

function dongNhac(){
  const ds=[], t=D.homNay.slice(0,7), tr=thangTruoc(t);
  const quet=[t]; if(!khoaThang(tr)) quet.push(tr);
  quet.forEach(m=>{for(let s=m+'-01';s<D.homNay&&s.slice(0,7)===m;s=cong(s,1)){if(thongTinNgay(s).kind==='miss')ds.push(s)}});
  if(!ds.length) return '';
  ds.sort().reverse();
  const s=ds[0];
  return `<a onclick="tuan=dauTuan('${s}');chonNgay('${s}')" style="display:flex;align-items:center;gap:8px;min-height:44px;padding:8px 12px;border-radius:12px;background:#FDE4E1;border:1px solid #F2B8B0;text-decoration:none;color:#7F1D1D;font-size:13px"><span style="width:8px;height:8px;border-radius:50%;background:#E5484D;flex-shrink:0"></span><span style="flex:1"><strong>${THU_DAY[thu(s)]} ${dm(s)} chưa chấm công</strong>${ds.length>1?' · và '+(ds.length-1)+' ngày khác':''}</span><span aria-hidden="true" style="font-size:16px">›</span></a>`;
}

function tongThang(){
  const m=sel.slice(0,7);
  const rows=D.chamCong.filter(r=>r.ngay.slice(0,7)===m&&!laNghi(r));
  const A=rows.filter(daDuyet), P=rows.filter(r=>!daDuyet(r));
  const sum=(a,f)=>a.reduce((x,r)=>x+f(r),0);
  const ngA=new Set(A.filter(r=>chuCa(r).length).map(r=>r.ngay)), ngP=new Set(P.filter(r=>chuCa(r).length).map(r=>r.ngay).filter(n=>!ngA.has(n)));
  let thieu=0; for(let s=m+'-01';s<D.homNay&&s.slice(0,7)===m;s=cong(s,1)){if(thongTinNgay(s).kind==='miss')thieu++}
  const mA=A.filter(r=>r.muon>0), mP=P.filter(r=>r.muon>0);
  const phutA=sum(mA,r=>r.muon), phutP=sum(mP,r=>r.muon), phep=mA.filter(r=>r.coPhep).length;
  const dx=D.donXa.filter(d=>d.ngay.slice(0,7)===m), dxA=sum(dx.filter(d=>d.tt==='Đã duyệt'),d=>d.tien), dxP=sum(dx.filter(d=>d.tt!=='Đã duyệt'),d=>d.tien);
  const T=tk(m);
  const cA=T.congQuyDoi, cP=T.congPQD, otA=T.otA+T.otLe, otP=T.otP+T.otLeP, otTinh=T.otTinh, otUoc=T.otUoc;
  const phA=T.phatA, phP=T.phatP, kpi=T.kpi, kpiUoc=T.kpiUoc, ptP=T.kpiP;
  const cho=t=>`<span class="chip" style="background:#FFF1DC;color:#8A4B10;margin-top:4px">${ICO_CHO} ${t}</span>`;
  const o=(lbl,big,mau,sub,c)=>`<div class="tile"><span class="lbl">${lbl}</span><span class="big" style="color:${mau}">${big}</span><span class="sub">${sub}</span>${c?cho(c):''}</div>`;
  const kChip=k=>k>=1000?(k/1000)+'k':tien(k);
  return `<section style="display:flex;flex-direction:column;gap:10px">
    <div style="display:flex;justify-content:space-between;align-items:center"><h2 class="h2">Tháng ${+m.slice(5)} · đã duyệt</h2><a onclick="thKq=sel.slice(0,7);chuyenTab('kq')" style="display:flex;align-items:center;gap:5px;min-height:36px;padding:0 12px;border-radius:999px;background:#3E2216;color:#FBF3E8;font-size:12.5px;font-weight:600;text-decoration:none"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"></path><circle cx="12" cy="12" r="3"></circle></svg> Xem chi tiết ›</a></div>
    <div style="font-size:11px;color:#7A6250;margin-top:-4px">Số to = đã duyệt · nhãn vàng = đang chờ cộng thêm</div>
    <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px">
      ${o('Tổng công',so1(cA),'#2B1A10','ước tính '+so1(cA+cP)+' công'+(T.congTruU?' · đã trừ '+so2(T.congTruU)+' vì OT không đủ bù muộn/về sớm':''),cP>0?'+'+so1(cP)+' công chờ':'')}
      ${o('Ngày đi làm',ngA.size+' ngày','#2B1A10','ước tính '+(ngA.size+ngP.size)+(thieu?' · '+thieu+' ngày chưa chấm':''),ngP.size?'+'+ngP.size+' ngày chờ':'')}
      ${o('Đi muộn',mA.length?mA.length+' lần · '+phutA+'p':'0 lần',mA.length?'#A3231A':'#2B1A10',phep?phep+' lần có phép':(mA.length?'không lần nào có phép':'đúng giờ cả tháng'),mP.length?'+'+mP.length+' lần · '+phutP+'p chờ':'')}
      ${o('OT được tính',otTinh+' phút','#1F6B3F',otA+' duyệt − '+T.truA+' muộn/về sớm · ước tính '+otUoc,otP?'+'+otP+'p OT chờ':'')}
      ${o('Phạt',tien(phA),phA?'#A3231A':'#2B1A10','ước tính '+tien(phA+phP),phP?'+'+kChip(phP)+' chờ chốt':'')}
      ${o('Đơn xa',tien(dxA),'#2B1A10','ước tính '+tien(dxA+dxP),dxP?'+'+kChip(dxP)+' chờ':'')}
    </div>
    <div class="tile" style="gap:8px">
      <span style="display:flex;align-items:baseline;gap:8px"><span class="lbl">KPI tạm tính</span><span style="font-size:20px;font-weight:700">${kpi}</span><span style="font-size:12px;color:#7A6250">/100${kpiUoc!==kpi?' · ước tính '+kpiUoc:''}</span></span>
      <span style="position:relative;height:12px;border-radius:6px;background:#EFE2D0;display:block">
        <span style="position:absolute;left:0;top:0;height:12px;width:${kpiUoc}%;border-radius:6px 0 0 6px;background:#C27A1E;display:block"></span>
        <span style="position:absolute;left:${kpiUoc}%;top:0;height:12px;width:${Math.max(0,kpi-kpiUoc)}%;background:repeating-linear-gradient(45deg,#E8B36B 0 3px,#F3D3A0 3px 6px);display:block"></span>
        <span style="position:absolute;left:80%;top:-3px;width:2px;height:18px;background:#3E2216;display:block"></span>
        <span style="position:absolute;left:85%;top:-3px;width:2px;height:18px;background:#3E2216;display:block"></span>
      </span>
      <span style="display:flex;justify-content:space-between;font-size:10px;font-weight:600"><span style="color:#A3231A">&lt;80 → 50%</span><span style="color:#8A4B10">80–85 → 80%</span><span style="color:#1F6B3F">&gt;85 → 100%</span></span>
      ${ptP?`<span class="chip" style="background:#FFF1DC;color:#8A4B10">${ICO_CHO} ${ptP>0?'−':'+'}${Math.abs(ptP)} điểm đang chờ${T.dxKpi.length?' · '+T.dxKpi.length+' đề xuất chờ bạn trả lời':''}</span>`:''}
    </div>
  </section>`;
}

function theNhac(){
  const chua=D.tin.filter(x=>x.rieng&&!x.daDoc), t=chua[0];
  if(!t) return '';
  const khen=/KHEN/i.test(t.chuDe||'');
  const ngay=String(t.luc||'').match(/(\d{4})-(\d{2})-(\d{2})/);
  return `<section id="theNhac" style="background:#FFFBF5;border:1.5px solid #F0C98A;border-left:5px solid #C27A1E;border-radius:14px;padding:12px 12px 10px;display:flex;flex-direction:column;gap:6px">
    <div style="display:flex;align-items:center;gap:6px">${khen?chip('LỜI KHEN CHO BẠN','xanh'):chip('NHẮC RIÊNG CHO BẠN','vang')}<span style="flex:1;font-size:11.5px;color:#7A6250;text-align:right">${esc(t.nguoiGui)}${ngay?' · '+ +ngay[3]+'/'+ +ngay[2]:''}</span></div>
    <div style="font-size:13.5px;line-height:1.5;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:5;overflow:hidden">${fmtTin(t.noiDung)}</div>${String(t.noiDung||'').length>160||String(t.noiDung||'').split('\n').length>5?`<a onclick="moTB('ql')" style="font-size:12.5px;font-weight:700;color:#8A4B10;cursor:pointer">Xem đủ ›</a>`:''}
    <div style="display:flex;gap:10px;align-items:center"><button type="button" onclick="docNhac('${esc(t.id)}')" style="min-height:36px;padding:0 14px;border-radius:999px;border:0;background:#3E2216;color:#FBF3E8;font-size:12.5px;font-weight:600;cursor:pointer">Đã đọc</button><a onclick="traLoiTin('${esc(t.id)}')" style="font-size:12.5px;font-weight:600">Trả lời ›</a><a onclick="chuyenTab('toi')" style="margin-left:auto;font-size:11.5px;color:#7A6250">${chua.length>1?'Còn '+(chua.length-1)+' tin mới ở mục Tôi ›':'Tin cũ ở mục Tôi ›'}</a></div>
  </section>`;
}
function docNhac(id){
  const t=D.tin.find(x=>x.id===id); if(t) t.daDoc=true;
  veHienTai(); google.script.run.danhDauDaDoc(doc('jship_token'),id);
}

function sinhNhat(){
  const ns=D.nv.ngaySinh; if(!ns) return null;
  for(let i=0;i<=((D.caiDat||{}).snTruoc||7);i++){const s=cong(D.homNay,i); if(s.slice(5)===ns.slice(5)) return s;}
  return null;
}
function thongBaoNhanh(){
  const the=[];
  const sn=sinhNhat();
  if(sn) the.push({chu:'SINH NHẬT',noi:`<strong>${sn===D.homNay?'Hôm nay':THU_DAY[thu(sn)]+' '+dm(sn)} là sinh nhật bạn!</strong> Công ty tặng bạn một chiếc bánh, báo kế toán hoặc quản lý để chọn bánh.`});
  D.tin.filter(t=>!t.rieng).slice(0,5).forEach(t=>the.push({chu:String(t.chuDe||'TIN').toUpperCase(),noi:fmtTin(t.noiDung),dai:String(t.noiDung||'').length>140||String(t.noiDung||'').split('\n').length>5}));
  const mauChu=c=>c==='SINH NHẬT'?'background:#B45309;color:#FFFFFF':c==='MỚI'?'background:#DDF1E4;color:#1F6B3F':'background:#F1E6D7;color:#5C3A22';
  const ds=the.length?the.map(t=>`<div class="card" style="flex:0 0 250px;scroll-snap-align:start;gap:6px;${t.chu==='SINH NHẬT'?'background:#FFF1DC;border-color:#F0C98A':''}"><span class="chip" style="${mauChu(t.chu)}">${esc(t.chu)}</span><span style="font-size:13px;line-height:1.5;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:5;overflow:hidden">${t.noi}</span>${t.dai?`<a onclick="moTB('ql')" style="font-size:12.5px;font-weight:700;color:#8A4B10;cursor:pointer">Xem đủ ›</a>`:''}</div>`).join('')
    :`<div class="card" style="flex:1;text-align:center;font-size:13px;color:#7A6250">Chưa có thông báo mới.</div>`;
  const cham=the.length>1?`<div id="chamTB" aria-hidden="true" style="display:flex;gap:6px;justify-content:center">${the.map((_,i)=>`<span style="width:${i?6:18}px;height:6px;border-radius:3px;background:${i?'#D9C4A8':'#3E2216'}"></span>`).join('')}</div>`:'';
  return `<section style="display:flex;flex-direction:column;gap:8px">
    <div style="display:flex;justify-content:space-between;align-items:baseline"><h2 class="h2">Thông báo nhanh</h2><a onclick="moTB('ql')" style="font-size:13px;font-weight:600">Xem tất cả ›</a></div>
    <div id="cuonTB" style="display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:4px;margin-right:-16px;padding-right:16px">${ds}</div>${cham}
  </section>`;
}

function veNoiDung(){
  const vc=dsThongBao().filter(n=>n.can), gap=vc.some(n=>n.gap);
  const dxH=vc.length?`<a onclick="moTB('tl')" style="display:flex;align-items:center;gap:8px;min-height:44px;padding:8px 12px;border-radius:12px;background:${gap?'#FDE4E1':'#FFF1DC'};border:1px solid ${gap?'#F2B8B0':'#F0C98A'};text-decoration:none;color:${gap?'#7F1D1D':'#6B3A0C'};font-size:13px"><span style="width:8px;height:8px;border-radius:50%;background:${gap?'#E5484D':'#C27A1E'};flex-shrink:0"></span><span style="flex:1"><strong>${vc.length} việc cần bạn trả lời</strong>${(vc[0].ngan||vc[0].title)?' · '+(vc[0].ngan?esc(vc[0].ngan):String(vc[0].title).replace(/<[^>]*>/g,'')):''}${vc[0].dueNgan?' · '+vc[0].dueNgan:''}</span><span aria-hidden="true" style="font-size:16px">›</span></a>`:'';
  if(D.nv.vaiTro==='lanh_dao'||D.nv.vaiTro==='ke_toan'){$('noiDung').innerHTML=`<section class="card" style="gap:6px;border-left:4px solid #A3231A"><strong style="font-size:15px">Chưa tải được dữ liệu ${D.nv.vaiTro==='ke_toan'?'kế toán':'lãnh đạo'}</strong><div style="font-size:13px;line-height:1.55;color:#5C3A22">Máy chủ chưa gửi dữ liệu cả đội cho tài khoản này (mã lỗi: ${D.duyet?'D1':'D0'}${D.ld?'L1':'L0'}). Kiểm tra lại: đã dán đè <b>TrangChu.gs</b> và <b>QuanLy.gs</b> bản mới, đã <b>Triển khai → Phiên bản mới</b>, rồi đăng xuất và đăng nhập lại.</div></section>`;return}
  if(['ke_toan'].indexOf(D.nv.vaiTro)>=0){$('noiDung').innerHTML=`<section class="card" style="gap:8px;border-left:4px solid #1E4E8C"><strong style="font-size:15px">App Kế toán đang được xây dựng</strong><div style="font-size:13px;line-height:1.5;color:#5C3A22">Hiện bạn xem được thông báo (chuông) và đổi mật khẩu ở mục Tôi. Phần duyệt cho kế toán và báo cáo cho lãnh đạo sẽ có ở bản sau.</div></section>`+thongBaoNhanh();return}
  $('noiDung').innerHTML=theNgay()+(typeof LC!=='undefined'?LC.theHome():'')+dongDuyetNha()+dongNhac()+dxH+tongThang()+theNhac()+thongBaoNhanh();
  const c=$('cuonTB'), ch=$('chamTB');
  if(c&&ch) c.onscroll=()=>{const i=Math.round(c.scrollLeft/260);[...ch.children].forEach((s,j)=>{s.style.width=(j===i?18:6)+'px';s.style.background=j===i?'#3E2216':'#D9C4A8'})};
}

/* ================= DẢI NGÀY (trượt theo tuần, luôn bắt đầu thứ Hai) ================= */
function dsNgay(){const a=[];for(let s=dauTuan(minNgay);s<=maxNgay;s=cong(s,1))a.push(s);return a}
function buoc(el){if(!el.offsetParent)return 0;const c=el.children[0];const w=c?c.getBoundingClientRect().width:0;return w>10?w+4:0}
const DOT_SANG={ok:'#1F6B3F',part:'#1E5FA8',wait:'#C27A1E',miss:'#E5484D'};
function leCua(s){return (D.ngayLe||[]).find(l=>l.ngay===s)||null}
const SAO='<svg aria-hidden="true" width="11" height="11" viewBox="0 0 24 24" fill="#F2C14E" stroke="#B8860B" stroke-width="1.2"><path d="M12 2l3 6.6 7 .8-5.2 4.8 1.4 7L12 17.8 5.8 21.2l1.4-7L2 9.4l7-.8z"/></svg>';
function veDai(id,kieu){
  const el=$(id), ds=dsNgay(); let h='';
  ds.forEach(s=>{
    const t2=thu(s)===1?' t2':'';
    if(s<minNgay){h+=`<span class="${t2}"></span>`;return}
    const x=thongTinNgay(s), on=s===sel, homnay=s===D.homNay, le=leCua(s);
    const sao=le?`<span style="position:absolute;top:2px;right:3px;line-height:0">${SAO}</span>`:'';
    if(kieu==='toi'){
      const dd=x.st?(on?DOTON:DOT)[x.st]:['transparent','transparent'];
      const bg=on?'#FBF3E8':'#6A4329', fg=on?'#3E2216':(x.kind==='future'?'#C9B29A':'#FBF3E8');
      const bd=homnay?'#F2C14E':(on?'#FBF3E8':'transparent');
      h+=`<button type="button" class="ngay${t2}" onclick="chonNgay('${s}')" aria-pressed="${on}" style="position:relative;background:${bg};color:${fg};border-color:${bd}">${sao}<span style="font-size:10px;font-weight:500">${THU[thu(s)]}</span><span style="font-size:16px;font-weight:700;line-height:1">${+s.slice(8)}</span><span class="dot" style="background:${dd[0]};border:2px solid ${dd[1]}"></span></button>`;
    } else {
      const c=x.st?DOT_SANG[x.st]:'transparent';
      const dBg=x.st==='wait'?'transparent':(on&&x.st?'#FBF3E8':c), dBd=on&&x.st?'#FBF3E8':c;
      const bg=on?'#3E2216':'#FFFBF5', fg=on?'#FBF3E8':(x.kind==='future'?'#B8A089':'#2B1A10');
      const bd=on?'#3E2216':(homnay?'#C27A1E':'#E8D9C5');
      h+=`<button type="button" class="${t2}" onclick="chonNgay('${s}')" aria-pressed="${on}" style="position:relative;min-height:46px;border-radius:10px;border:1.5px solid ${bd};background:${bg};color:${fg};cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:0">${sao}<span style="font-size:9px;font-weight:500">${THU[thu(s)]}</span><span style="font-size:14px;font-weight:700;line-height:1">${+s.slice(8)}</span><span class="dot" style="width:7px;height:7px;background:${dBg};border:2px solid ${dBd}"></span></button>`;
    }
  });
  el.innerHTML=h;
  const st=buoc(el); if(st) el.scrollLeft=Math.max(0,ds.indexOf(dauTuan(tuan)))*st;
  if(!el.dataset.gan){
    el.dataset.gan='1'; let hen;
    el.addEventListener('scroll',()=>{clearTimeout(hen);hen=setTimeout(()=>{const st=buoc(el);if(!st)return;const a=dsNgay();const i=Math.min(Math.floor((a.length-1)/7),Math.round(el.scrollLeft/(7*st)));tuan=a[i*7];if(id==='dayNgay')capNhatNhan()},120)});
    ganKeoChuot(el);
  }
  if(id==='dayNgay') capNhatNhan();
}
function capNhatNhan(){
  const giua=cong(tuan,3)>maxNgay?maxNgay:(cong(tuan,3)<minNgay?minNgay:cong(tuan,3));
  const m=(sel>=tuan&&sel<=cong(tuan,6))?sel:giua;
  $('nhanThang').textContent='Tháng '+(+m.slice(5,7))+'/'+m.slice(0,4);
  $('nutHomNay').classList.toggle('an',sel===D.homNay&&D.homNay>=tuan&&D.homNay<=cong(tuan,6));
}
function truotTuan(id,n){const el=$(id),st=buoc(el);if(!st)return;const i=Math.round(el.scrollLeft/(7*st))+n;el.scrollTo({left:Math.max(0,i)*7*st,behavior:'smooth'})}
function ganKeoChuot(el){
  let x0=null,s0=0,keo=false;
  el.addEventListener('mousedown',e=>{x0=e.pageX;s0=el.scrollLeft;keo=false;el.style.scrollSnapType='none'});
  window.addEventListener('mousemove',e=>{if(x0===null)return;const dx=e.pageX-x0;if(Math.abs(dx)>5)keo=true;el.scrollLeft=s0-dx});
  window.addEventListener('mouseup',()=>{if(x0===null)return;x0=null;const st=buoc(el);el.style.scrollSnapType='';if(st)el.scrollTo({left:Math.round(el.scrollLeft/(7*st))*7*st,behavior:'smooth'})});
  el.addEventListener('click',e=>{if(keo){e.stopPropagation();e.preventDefault();keo=false}},true);
}
function chonNgay(s){sel=s;F=null;daLuu=null;veHienTai()}
function veHomNay(){sel=D.homNay;tuan=dauTuan(sel);F=null;veHienTai()}

/* ================= TRAO ĐỔI THEO NGÀY ================= */
let chatNgay=null, dangGuiChat=false;
function traoDoiNgay(s){return (D.traoDoi||[]).filter(t=>t.ngay===s&&t.loai!=='Km')}
function nutChat(s,toi){
  const ds=traoDoiNgay(s), moi=ds.filter(t=>!t.cuaToi&&!t.daDoc).length;
  const co=ds.length>0, mau=co?(toi?'#9FE0B8':'#1F6B3F'):(toi?'#E9D8C4':'#8C735F'), nen=co?(toi?'#2F5A3F':'#DDF1E4'):(toi?'transparent':'#FFFBF5'), vien=co?'transparent':(toi?'#8C6A55':'#D9C4A8');
  return `<button type="button" onclick="event.stopPropagation();${XEM_QL?`moQC('${XEM_QL}','${s}')`:`moChat('${s}')`}" aria-label="Trao đổi ngày ${dm(s)}" style="position:relative;flex-shrink:0;width:36px;height:36px;border-radius:50%;border:1px solid ${vien};background:${nen};color:${mau};display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="${co?'currentColor':'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.6A8 8 0 1 1 21 12z"/></svg>${moi?`<span style="position:absolute;top:-2px;right:-2px;min-width:16px;height:16px;padding:0 3px;border-radius:8px;background:#D93B2B;color:#fff;font-size:10px;font-weight:700;display:flex;align-items:center;justify-content:center;border:2px solid #FFFBF5">${moi}</span>`:''}</button>`;
}
function moChat(s,tl){
  KMC=null;
  if(chatNgay!==s){$('chatO').value='';anhCho=[];veAnhCho()}
  chatNgay=s; chatCD=''; chatTin=tl||''; chatRieng=!!QCM&&(D.nv.vaiTro==='lanh_dao'||D.nv.vaiTro==='ke_toan'); $('chatTieu').textContent=(QCM?tenNV(QCM.ma)+' · ':'Trao đổi · ')+THU_DAY[thu(s)]+' '+dm(s);
  if(chatTin){const m=timTin(chatTin);if(m&&m.chuDe)chatCD=m.chuDe}
    veChat(); $('chatNen').classList.remove('an'); if(tl) setTimeout(()=>$('chatO').focus(),60);
  if(QCM){const ma=QCM.ma;boLuongTD(ma,s).forEach(t=>{if(t.nguoiGui===ma)t.daDocQL=true});google.script.run.docTraoDoiQL(doc('jship_token'),ma,s);demDuyet();return}
  const moi=traoDoiNgay(s).filter(t=>!t.cuaToi&&!t.daDoc);
  if(moi.length){moi.forEach(t=>t.daDoc=true);google.script.run.docTraoDoi(doc('jship_token'),s);veHienTai()}
}
const CHU_DE=[['Giờ làm','#E3ECF8','#1E3A66'],['OT','#DDF1E4','#1F6B3F'],['Muộn/phạt','#FDE4E1','#A3231A'],['KPI','#FFF1DC','#8A4B10'],['Đơn xa','#EFE6F7','#5B3A86'],['Khác','#F1E6D7','#5C3A22']];
let chatCD='';
function mauCD(cd){return CHU_DE.find(x=>x[0]===cd)||CHU_DE[5]}
function nhanCD(cd){if(!cd)return '';const m=mauCD(cd);return `<span style="font-size:10.5px;font-weight:700;padding:1px 7px;border-radius:999px;background:${m[1]};color:${m[2]}">${esc(cd)}</span>`}
function chonCD(cd){chatCD=chatCD===cd?'':cd;veChat()}
function guiChatQL(){
  const nd=$('chatO').value.trim(); if(!nd&&!anhCho.length) return;
  const ma=QCM.ma, ngay=chatNgay, cd=chatCD||'Khác', tin=chatTin||'', anhD=anhCho.slice();
  const rieng=chatRieng;
  chayNen('guiTraoDoiQL',[ma,ngay,nd,cd,anhD.map(a=>({data:a.split(',')[1],mime:'image/jpeg'})),tin,rieng],{lam:()=>{
      D.duyet.traoDoi.push({id:'tam'+Date.now(),ma:ma,ngay:ngay,luc:lucMay(),nguoiGui:tenGuiToi(),noiDung:nd,loai:'',chuDe:cd,anh:anhD,daDocQL:true,traLoi:tin,tin:tin,rieng:rieng});
      $('chatO').value='';anhCho=[];chatTin='';veAnhCho();veChat();demDuyet()},
    hoan:()=>{if(QCM&&QCM.ma===ma&&chatNgay===ngay){if(!$('chatO').value)$('chatO').value=nd;anhCho=anhD;chatTin=tin;veAnhCho();veChat()}},giuMan:true});
}
function timTin(id){if(!id)return null;return (D.traoDoi||[]).find(t=>t.id===id)||((D.tin||[]).find(t=>t.id===id)&&Object.assign({laTin:true},D.tin.find(t=>t.id===id)))||null}
function tenNguoi(t){return t.cuaToi||t.nguoiGui===D.nv.ma?'Bạn':esc(t.nguoiGui||'')}
function nutTL(id){return id&&String(id).indexOf('tam')!==0?`<button type="button" onclick="chonTL('${esc(id)}')" aria-label="Trả lời tin này" title="Trả lời tin này" style="border:0;background:transparent;color:#8A4B10;font-size:12px;font-weight:700;cursor:pointer;padding:0 2px;min-height:24px">↩ Trả lời</button>`:''}
function chonTL(id){chatTin=id;const m=QCM?voiNV(QCM.ma,()=>timTin(id)):timTin(id);if(m&&m.rieng)chatRieng=true;if(m&&m.chuDe&&!chatCD)chatCD=m.chuDe;veChat();$('chatO').focus()}
function khoiTL(id){const m=timTin(id);if(!m)return '';const nd=String(m.noiDung||'').replace(/\n/g,' '), ng=nd.length>70?nd.slice(0,70)+'…':nd;
  return `<div style="border-left:3px solid #C27A1E;background:rgba(194,122,30,.1);border-radius:6px;padding:3px 8px;font-size:12px;line-height:1.4;color:#6B4A2E;margin-bottom:4px">↩ ${m.laTin?(/KHEN/i.test(m.chuDe||'')?'Lời khen':'Nhắc riêng'):tenNguoi(m)}: ${esc(ng)||'(ảnh)'}</div>`}
function suKienNgay(s){
  const lc=typeof LC!=='undefined'?LC.suKien(XEM_QL||D.nv.ma,s):[];
  const rows=D.chamCong.filter(r=>r.ngay===s), su=[]; if(!rows.length) return lc;
  const tl=rows.map(r=>r.taoLuc).filter(Boolean).sort()[0]||'';
  su.push({_k:'su',loai:'cc',luc:tl||s+' 00:00~',rows});
  const kt=(rows.find(r=>r.kt)||{}).kt||'';
  if(kt&&!/^(Quên ảnh|Giờ chốt)/.test(kt)) su.push({_k:'su',loai:'kt',luc:(rows.find(r=>r.ktLuc)||{}).ktLuc||'',kt:kt.replace(/^Hỏi QL · /,'Hỏi quản lý · ').replace(/ · QL đang hỏi shipper$/,' · quản lý đang hỏi shipper'),sau:tl});
  const kqs=traoDoiNgay(s).filter(t=>t.loai==='Kết quả').map(t=>String(t.luc)).sort(), lucD=rows.map(r=>r.lucDuyet).filter(Boolean).sort().pop()||'';
  if(rows.every(daDuyet)&&!kqs.length) su.push({_k:'su',loai:'ql',luc:lucD,rows,sau:tl+'~'});
  if(ngayXong(rows)) su.push({_k:'su',loai:'tong',luc:'9999',rows,lucThat:[kqs.length?kqs[kqs.length-1]:lucD,(rows.find(r=>r.ktLuc)||{}).ktLuc||''].sort().pop()});
  su.forEach(x=>{if(!x.luc)x.luc=(x.sau||s+' 00:00')+'~'});
  su.forEach(x=>{if(x.loai==='tong'&&x.lucThat)x.hien=x.lucThat});
  return su.concat(lc);
}
function theSuKien(t,g2){
  const hop=(mau,dau,noi)=>{const [tt,gio]=String(dau).split(' ⏱ ');return `<div style="align-self:stretch;border:1.5px solid ${mau[0]};background:${mau[1]};border-radius:12px;padding:9px 12px;display:flex;flex-direction:column;gap:3px"><span style="display:flex;gap:8px;align-items:baseline;font-size:11.5px;font-weight:700;color:${mau[2]};letter-spacing:.3px"><span style="flex:1">${tt}</span><span style="font-weight:600;white-space:nowrap;opacity:.85">${gio||''}</span></span>${noi}</div>`};
  if(t.loai==='lc') return hop(t.mau,t.tieu+' ⏱ '+(/23:59$/.test(String(t.luc))?dm(String(t.luc).slice(0,10)):g2),`<span style="font-size:13.5px;line-height:1.45;white-space:pre-line">${t.noi}</span>`);
  if(t.loai==='cc'){const rows=t.rows, ca=rows.filter(r=>chuCa(r).length), ng=rows.filter(r=>!laNghi(r)&&!chuCa(r).length), nghi=rows.find(laNghi), dx=D.donXa.filter(d=>d.ngay===rows[0].ngay), L=[];
    if(nghi&&!ca.length) L.push('Báo nghỉ'+(nghi.ghiChu?': '+esc(nghi.ghiChu):''));
    ca.forEach(r=>L.push('Ca '+esc(r.ca.replace(/\+/g,' + '))+': '+esc(r.vao)+' → '+esc(r.ra)+(r.muon?' · muộn '+r.muon+'p'+(r.phepRaw?' ('+esc(r.phepRaw)+')':''):'')+(r.som?' · về sớm '+r.som+'p'+(r.lyDoSom?' ('+esc(r.lyDoSom)+')':''):'')+(r.ot?' · xin OT '+r.ot+'p':'')));
    ng.forEach(r=>{const n=tachNgoai(r);L.push('Ngoài ca '+esc(r.vao)+'–'+esc(r.ra)+' · '+r.ot+'p · '+esc(n.lyDo)+(n.note?' ('+esc(n.note)+')':''))});
    if(dx.length){const g={};dx.forEach(d=>g[d.ten]=(g[d.ten]||0)+1);L.push('Đơn xa: '+Object.keys(g).map(k=>esc(k)+(g[k]>1?' ×'+g[k]:'')).join(', '))}
    const gc=ca.map(r=>r.ghiChu).filter(String)[0]; if(gc) L.push('<strong>Ghi chú:</strong> '+esc(gc));
    const qa=rows.find(r=>/^Quên ảnh/.test(r.kt||'')); if(qa) L.push(esc(qa.kt));
    const anh=dongAnh(rows);
    return hop(['#D9C4A8','#F6EEE3','#5C3A22'],(laQL()||XEM_QL?'📝 SHIPPER GỬI CHẤM CÔNG':'📝 BẠN GỬI CHẤM CÔNG')+' ⏱ '+g2,L.map(x=>`<span style="font-size:13.5px;line-height:1.45">${x}</span>`).join('')+(anh?'<span style="font-size:12px;font-weight:700;color:#5C3A22;margin-top:2px">Ảnh gửi kèm:</span>'+anh:''));}
  if(t.loai==='kt'){const ok=/^Khớp/.test(t.kt);return hop(ok?['#A8D5B8','#EEF8F1','#1F6B3F']:['#F0C98A','#FFF8EE','#8A4B10'],'🧾 KẾ TOÁN ĐỐI CHIẾU ẢNH ZALO ⏱ '+g2,`<span style="font-size:13.5px;font-weight:700;color:${ok?'#14532D':'#6B3A0C'}">${ok?'✓ ':''}${esc(t.kt)}</span>`)}
  if(t.loai==='ql'){const k=ketQuaDy(t.rows), part=t.rows.some(r=>r.tt==='Duyệt 1 phần');
    const ds=chiTietDuyetCu(t.rows);
    return hop(['#5A86C2','#EEF4FC','#1E4E8C'],'✅ '+NGD(1).toUpperCase()+' DUYỆT ⏱ '+g2,`<span style="font-size:14px;font-weight:800;color:#1E3A66">${part?'Duyệt 1 phần':'Đã duyệt'} · ${ds.length} mục</span>${ds.map(x=>`<span style="font-size:13.5px;color:#1E3A66;${/^✎/.test(x)?'font-weight:700':''}">${x}</span>`).join('')}${k&&k.ly?`<span style="font-size:13px">Lý do: ${esc(k.ly)}</span>`:''}`)}
  if(t.loai==='tong'){const ds=ketQuaNgayChiTiet(t.rows);
    return hop(['#1F6B3F','#EEF8F1','#1F6B3F'],'📊 KẾT QUẢ CUỐI CÙNG NGÀY '+dm(t.rows[0].ngay)+' ⏱ '+g2,ds.map(x=>`<div style="display:flex;gap:10px;font-size:13.5px;line-height:1.45"><span style="width:86px;flex-shrink:0;color:#3F6B4F">${x[0]}</span><strong style="flex:1;color:#14532D">${x[1]}</strong></div>`).join(''))}
  return '';
}
function chiTietDuyetCu(rows){
  const ca=rows.filter(r=>chuCa(r).length), ng=rows.filter(r=>!laNghi(r)&&!chuCa(r).length), L=[], s=rows[0].ngay;
  if(rows.find(laNghi)&&!ca.length) L.push('✓ Ngày nghỉ: xác nhận');
  const muon=ca.reduce((a,r)=>a+(r.muon||0),0);
  if(muon){const cp=ca.some(r=>r.coPhep);L.push('✓ Đi muộn '+muon+'p: '+(cp?'có phép':'không phép'));L.push('✓ Điểm Đúng giờ: trừ '+diemMuon(muon)+' điểm theo quy chế');const ph=tienMuon(muon,cp);if(ph)L.push('✓ Phạt: '+tien(ph)+' theo quy chế')}
  ca.forEach(r=>{if(r.som>0)L.push('✓ Về sớm '+r.som+'p: tính '+so2(congDong(r))+' công')});
  const ot=ca.reduce((a,r)=>a+(r.ot||0),0), od=ca.reduce((a,r)=>a+(r.otDuyet==null?r.ot:r.otDuyet),0);
  if(ot) L.push(od<ot?'✎ OT: tính '+od+'/'+ot+'p':'✓ OT: tính đủ '+ot+'p');
  ng.forEach(r=>{const d=r.otDuyet==null?r.ot:r.otDuyet;L.push(d<r.ot?'✎ Ngoài ca '+esc(r.vao)+'–'+esc(r.ra)+': '+(d?'tính '+d+'/'+r.ot+'p':'không tính'):'✓ Ngoài ca '+esc(r.vao)+'–'+esc(r.ra)+': tính đủ '+r.ot+'p')});
  const dx=D.donXa.filter(d=>d.ngay===s); if(dx.length){const ok=dx.filter(d=>d.tt!=='Không duyệt').length;L.push((ok<dx.length?'✎ ':'✓ ')+'Đơn xa: '+(ok<dx.length?'xác nhận '+ok+'/'+dx.length+' đơn':'xác nhận '+dx.length+' đơn'))}
  if(!L.length) L.push('✓ Giờ làm đúng như khai');
  return L;
}
function ketQuaNgayChiTiet(rows){
  const s=rows[0].ngay, ca=rows.filter(r=>chuCa(r).length), ng=rows.filter(r=>!laNghi(r)&&!chuCa(r).length), le=leCua(s), L=[];
  const cg=ca.reduce((a,r)=>a+congDong(r),0);
  L.push(['Công',ca.length?so2(cg)+' công'+(le?' (×'+so1(le.heSo)+' ngày lễ = '+so2(cg*le.heSo)+')':''):'Ngày nghỉ']);
  const ot=ca.concat(ng).reduce((a,r)=>a+(r.ot||0),0), od=ca.concat(ng).reduce((a,r)=>a+(r.otDuyet==null?r.ot:r.otDuyet),0);
  if(ot) L.push(['OT được tính',od+' phút'+(od<ot?' (xin '+ot+'p)':'')+'']);
  const muon=ca.reduce((a,r)=>a+(r.muon||0),0);
  if(muon){const cp=ca.some(r=>r.coPhep),qc=tienMuon(muon,cp),tt=ca.filter(r=>r.phatTT!=null&&r.phatTT!==''),thuc=tt.length?Math.min(qc,tt.reduce((a,r)=>a+(+r.phatTT),0)):qc, dy=(rows.find(r=>r.duyet&&r.duyet.phat)||{}).duyet;
    L.push(['Đi muộn',muon+' phút · '+(cp?'có phép':'không phép')]);
    const gl=(ca.find(r=>r.lyDoGiam)||{}).lyDoGiam;
    L.push(['Phạt',tien(thuc)+(thuc<qc?' (quy chế '+tien(qc)+', công ty hỗ trợ '+tien(qc-thuc)+(gl?' · '+esc(gl):'')+')':'')+(dy&&dy.phat?' · đề xuất sếp '+(dy.phat.so?'giảm còn '+tien(dy.phat.so):'miễn')+' (chờ quyết)':'')])}
  const kn=kpiNgay(s); if(kn.length) L.push(['KPI',kn.map(k=>(k.diem>0?'+':k.diem<0?'−':'±')+Math.abs(k.diem)+' '+esc(k.tc)+(k.cho?' (chờ)':'')).join(' · ')]);
  const som=ca.reduce((a,r)=>a+(r.som||0),0); if(som) L.push(['Về sớm',som+' phút']);
  const dx=D.donXa.filter(d=>d.ngay===s); if(dx.length){const ok=dx.filter(d=>d.tt!=='Không duyệt');L.push(['Đơn xa',ok.length+' đơn · '+tien(ok.reduce((a,d)=>a+d.tien,0))+(ok.length<dx.length?' ('+(dx.length-ok.length)+' đơn không duyệt)':'')])}
  return L;
}
function conCho(s){
  const rows=D.chamCong.filter(r=>r.ngay===s); if(!rows.length) return '';
  const c=[], kt=(rows.find(r=>r.kt)||{}).kt||'', mo=rows.some(r=>r.tt==='Mở khóa');
  if(mo) c.push((XEM_QL?'Shipper':'Bạn')+' '+(/^Giờ chốt/.test(kt)?'sửa giờ theo giờ chốt '+gioChotCua(kt):'kiểm tra / sửa lại')+' rồi bấm Gửi để duyệt lại');
  else{
    if(!rows.every(ktXong)) c.push(/^Hỏi QL/.test(kt)?'Quản lý xác nhận giờ ('+(/Thiếu ảnh/.test(kt)?'thiếu ảnh':'lệch giờ so với ảnh')+')':/^QL xác nhận/.test(kt)?'Kế toán khớp ảnh (quản lý đã xác nhận giờ)':'Kế toán đối chiếu ảnh Zalo');
    if(!rows.every(daDuyet)){const kq=[...traoDoiNgay(s)].filter(t=>t.loai==='Kết quả').pop(), hoi=kq?String(kq.noiDung).split('\n').filter(x=>/^\?/.test(x)).map(x=>x.replace(/^\?\s*/,'').replace(/: đang hỏi lại$/,'')):[];
      const td0=traoDoiNgay(s), hq0=[...td0].filter(t=>t.loai==='Hỏi').pop(), daTL=hq0&&td0.some(x=>laSP(x)&&String(x.luc)>String(hq0.luc)), ai=XEM_QL?'Shipper':'Bạn', nQL=XEM_QL&&((D.duyet.nv||[]).find(n=>n.ma===XEM_QL)||{}).vaiTro==='quan_ly', ql=XEM_QL?(nQL?(vaiThat()==='ke_toan'?'Bạn (kế toán)':'Kế toán'):(vaiThat()==='quan_ly'?'Bạn':'Quản lý')):NGD(1);
      if(rows.some(r=>r.tt==='Hỏi lại')) c.push(daTL?ql+' chốt mục đang hỏi lại'+(hoi.length?': '+hoi.join(', '):''):ai+' trả lời câu hỏi lại'+(hoi.length?' về '+hoi.join(', '):''));
      else c.push(ql+' duyệt giờ làm, OT, muộn, đơn xa')}
  }
  traoDoiNgay(s).filter(t=>t.loai==='Đề xuất'&&(t.ttDeXuat==='Chờ'||t.ttDeXuat==='Đang trao đổi')).forEach(t=>c.push(t.ttDeXuat==='Chờ'?(XEM_QL?'Shipper':'Bạn')+' đồng ý hoặc phản hồi đề xuất '+(t.diem<0?'trừ ':'cộng ')+Math.abs(t.diem)+' điểm '+t.tieuChi:NGD(1)+' chốt đề xuất '+(t.diem<0?'trừ ':'cộng ')+Math.abs(t.diem)+' điểm '+t.tieuChi));
  const td=traoDoiNgay(s), hq=[...td].filter(t=>t.loai==='Hỏi').pop(); if(hq&&!td.some(x=>laSP(x)&&String(x.luc)>String(hq.luc))&&!c.some(x=>/hỏi lại/.test(x))) c.push((XEM_QL?'Shipper':'Bạn')+' trả lời câu hỏi lại của '+NGD());
  const m=moKhoaDang(s); if(m) c.push(m.ttDeXuat==='Chờ kế toán'?'Kế toán mở khóa ngày này':'Quản lý xem yêu cầu mở khóa');
  if(!c.length&&ngayXong(rows)) return `<div style="align-self:center;font-size:12px;font-weight:600;color:#1F6B3F;background:#DDF1E4;border-radius:999px;padding:4px 12px">✓ Ngày này đã xong mọi bước duyệt</div>`;
  if(!c.length) return '';
  return `<div style="align-self:stretch;border:1.5px dashed #C9AE8C;border-radius:12px;padding:8px 12px;font-size:12.5px;line-height:1.5;color:#6B4A2E"><strong>⏳ Còn chờ:</strong>${c.map(x=>'<br>• '+esc(x)).join('')}</div>`;
}
function trangThaiNgay(s){
  const rows=D.chamCong.filter(r=>r.ngay===s); if(!rows.length) return '';
  const kt=(rows.find(r=>r.kt)||{}).kt||'', kq=[...(D.traoDoi||[])].filter(t=>t.ngay===s&&t.loai==='Kết quả').pop(), dau=kq?String(kq.noiDung).split('\n')[0]:'';
  const mo=rows.some(r=>r.tt==='Mở khóa'), hoi=rows.some(r=>r.tt==='Hỏi lại'), xong=rows.every(daDuyet), part=rows.some(r=>r.tt==='Duyệt 1 phần');
  const ql=mo?['Đã mở khóa · chờ bạn gửi lại','#C2410C']:xong?[part?'Duyệt 1 phần':'✓ Đã duyệt đủ','#1F6B3F']:hoi?[(/^Đã duyệt/.test(dau)?dau+' · ':'')+'đang hỏi lại','#8A4B10']:['Chờ duyệt','#8A4B10'];
  const ktT=ktChu(rows);
  return `<div style="align-self:stretch;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;font-size:12px">${laQL()?'':`<div style="background:#F1E6D7;border-radius:10px;padding:6px 9px"><div style="color:#7A6250">Kế toán (ảnh Zalo)</div><strong style="color:${ktT[1]}">${esc(ktT[0])}</strong></div>`}<div style="background:#F1E6D7;border-radius:10px;padding:6px 9px;${laQL()?'grid-column:span 2':''}"><div style="color:#7A6250">${NGD(1)}</div><strong style="color:${ql[1]}">${esc(ql[0])}</strong></div></div>`;
}
function tinKm(thang,ma){const L=ma?(D.duyet.traoDoi||[]).filter(t=>t.ma===ma):(D.traoDoi||[]);return L.filter(t=>t.loai==='Km'&&t.tieuChi==='Km '+thang).sort((a,b)=>String(a.luc)<String(b.luc)?-1:1)}
let KMC=null;
function moKm(thang,ma){KMC={thang,ma:ma||''};chatNgay='km';chatTin='';$('chatO').value='';anhCho=[];veAnhCho();
  $('chatTieu').textContent='Km '+tenThang(thang).toLowerCase()+(ma?' · '+tenNV(ma):'');veChat();$('chatNen').classList.remove('an');
  const L=tinKm(thang,ma), ngay=(L[0]||{}).ngay;
  if(ma){L.forEach(t=>{if(t.nguoiGui===ma)t.daDocQL=true});if(ngay)google.script.run.docTraoDoiQL(doc('jship_token'),ma,ngay);demDuyet()}
  else{const moi=L.filter(t=>!t.cuaToi&&!t.daDoc);if(moi.length){moi.forEach(t=>t.daDoc=true);google.script.run.docTraoDoi(doc('jship_token'),ngay)}demChuong()}}
function veKmChat(){
  const {thang,ma}=KMC, L=tinKm(thang,ma), rec=ma?(D.duyet.km||[]).find(k=>k.ma===ma&&k.thang===thang):(D.km||[]).find(k=>k.thang===thang);
  $('chatCD').innerHTML='';$('chatTL').classList.add('an');$('chatO').placeholder=ma?'Nhắn '+String(tenNV(ma)).split(' ').pop()+' về km tháng này…':'Nhắn quản lý về km tháng này…';
  const toi=t=>ma?(t.nguoiGui!==ma&&t.nguoiGui!=='Hệ thống'):t.cuaToi;
  const tt=rec?(rec.xacNhan?['✓ Đã xác nhận '+lucVN(rec.xacNhan),'#1F6B3F']:rec.phanHoi?['Đang trao đổi · chưa xác nhận','#8A4B10']:[(ma?'Shipper':'Bạn')+' chưa xác nhận','#8A4B10']):['—','#7A6250'];
  $('chatDs').innerHTML=`<div style="align-self:stretch;border:1.5px solid #B8CDEB;background:#EEF4FC;border-radius:12px;padding:9px 12px;display:flex;flex-direction:column;gap:3px"><span style="display:flex;gap:8px;font-size:11.5px;font-weight:700;color:#1E4E8C"><span style="flex:1">🚗 KM ${tenThang(thang).toUpperCase()}${ma?' · '+esc(tenNV(ma)).toUpperCase():''}</span><span style="font-weight:600">${rec&&rec.guiLuc?'gửi '+lucVN(rec.guiLuc):''}</span></span>
      <span style="font-size:20px;font-weight:800;color:#1E3A66">${rec?dinhDang(rec.km)+' km':'Chưa có km'}</span>${rec?`<span style="font-size:13px;color:#1E3A66">${mocKm(rec.km)}</span>`:''}<span style="font-size:12.5px;font-weight:700;color:${tt[1]}">${tt[0]}</span></div>`
    +(L.length?L.map(t=>{const me=toi(t), g=lucVN(t.luc);return `<div style="display:flex;flex-direction:column;align-items:${me?'flex-end':'flex-start'};gap:2px"><span style="font-size:11px;color:#7A6250">${me?'Bạn':esc(ma?tenNV(ma):t.nguoiGui)} · ${g}</span><div style="max-width:82%;padding:8px 12px;border-radius:14px;font-size:14px;line-height:1.45;white-space:pre-wrap;${me?'background:#3E2216;color:#FBF3E8':/^✓/.test(t.noiDung)?'background:#DDF1E4;color:#14532D;font-weight:700':'background:#F1E6D7;color:#2B1A10'}">${fmtTin(t.noiDung)}</div></div>`}).join('')
      :`<div style="padding:20px 12px;text-align:center;color:#7A6250;font-size:13.5px">Chưa có trao đổi nào về km tháng này.</div>`);
  $('chatGui').disabled=false;$('chatGui').textContent='Gửi';const box=$('chatDs');box.scrollTop=box.scrollHeight;
}
function guiKm(){
  const nd=$('chatO').value.trim(); if(!nd) return; const {thang,ma}=KMC;
  if(ma) chayNen('guiTraoDoiKmQL',[ma,thang,nd],{lam:()=>{D.duyet.traoDoi.push({id:'tam'+Date.now(),ma,ngay:'',luc:lucMay(),nguoiGui:'Quản lý',noiDung:nd,loai:'Km',chuDe:'Km',tieuChi:'Km '+thang,daDocQL:true,anh:[]});$('chatO').value='';veChat()},hoan:()=>{if(!$('chatO').value)$('chatO').value=nd},giuMan:true});
  else chayNen('phanHoiKm',[thang,nd],{lam:()=>{D.traoDoi.push({id:'tam'+Date.now(),ngay:'',luc:lucMay(),nguoiGui:D.nv.ma,noiDung:nd,loai:'Km',chuDe:'Km',tieuChi:'Km '+thang,cuaToi:true,daDoc:true,anh:[]});const k=(D.km||[]).find(x=>x.thang===thang);if(k){k.phanHoi=nd;k.xacNhan=''}$('chatO').value='';veChat();demChuong()},hoan:()=>{if(!$('chatO').value)$('chatO').value=nd},giuMan:true});
}
function veChat(){
  $('nutAnh').style.display=KMC?'none':'';
  if(KMC) return veKmChat();
  if(QCM&&!XEM_QL) return voiNV(QCM.ma,veChat);
  const gioCua=l=>{const m=String(l||'').match(/(\d{1,2}):(\d{2})/);return m?m[1].padStart(2,'0')+':'+m[2]:''};
  const s=chatNgay, ds=suKienNgay(s).concat(traoDoiNgay(s).map(t=>Object.assign({_k:'td'},t))).map((t,i)=>Object.assign(t,{_i:i})).sort((a,b)=>{const x=lk(a.luc),y=lk(b.luc);return x<y?-1:x>y?1:a._i-b._i});
  if(!chatCD){const c=[...ds].reverse().find(t=>t.chuDe&&(XEM_QL||!t.cuaToi)&&t._k==='td'&&t.loai!=='Kết quả');if(c)chatCD=c.chuDe}
  $('chatCD').innerHTML=(QCM&&!KMC&&(vaiThat()==='lanh_dao'||vaiThat()==='quan_ly'||vaiThat()==='ke_toan')?`<button type="button" onclick="chatRieng=!chatRieng;veChat()" aria-pressed="${chatRieng}" style="flex-shrink:0;min-height:32px;padding:0 12px;border-radius:999px;border:1.5px solid ${chatRieng?'#5B3FA0':'#C9B8E4'};background:${chatRieng?'#5B3FA0':'#F1ECFA'};color:${chatRieng?'#fff':'#5B3FA0'};font-size:12.5px;font-weight:700;cursor:pointer;white-space:nowrap">🔒 ${chatRieng?'Nội bộ':'Gửi chung'}</button>`:'')+'<span style="font-size:11.5px;color:#7A6250;align-self:center;white-space:nowrap">Về:</span>'+CHU_DE.map(([cd,bg,fg])=>{const on=chatCD===cd;return `<button type="button" onclick="chonCD('${cd}')" aria-pressed="${on}" style="flex-shrink:0;min-height:32px;padding:0 12px;border-radius:999px;border:1.5px solid ${on?fg:'#E2D3BF'};background:${on?bg:'#fff'};color:${on?fg:'#5C3A22'};font-size:12.5px;font-weight:${on?700:500};cursor:pointer;white-space:nowrap">${on?'✓ ':''}${cd}</button>`}).join('');
  const tlm=timTin(chatTin);
  $('chatTL').innerHTML=tlm?`<div style="flex:1;min-width:0;font-size:12.5px;line-height:1.4;color:#6B4A2E"><strong>↩ Trả lời ${tlm.laTin?(/KHEN/i.test(tlm.chuDe||'')?'lời khen':'tin nhắc'):tenNguoi(tlm)}</strong><div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(String(tlm.noiDung||'').replace(/\n/g,' '))||'(ảnh)'}</div></div><button type="button" onclick="chatTin='';veChat()" aria-label="Bỏ trả lời" style="width:28px;height:28px;border-radius:50%;border:0;background:#F1E6D7;cursor:pointer">✕</button>`:'';
  $('chatTL').classList.toggle('an',!tlm);
  $('chatO').placeholder=tlm?'Viết câu trả lời…':XEM_QL&&chatRieng?'Nhắn nội bộ lãnh đạo · quản lý · kế toán (shipper không thấy)…':XEM_QL?'Nhắn '+String(tenNV(XEM_QL)).split(' ').pop()+' về ngày này…':'Nhắn quản lý / kế toán về ngày này…';
  const ghim=ghimNgay(s);
  const meta=(t,gio)=>`<span style="font-size:11px;color:#7A6250;display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:${t.cuaToi?'flex-end':'flex-start'}">${t.cuaToi?'':nhanCD(t.chuDe)}${tenNguoi(t)} · ${gio}${t.cuaToi?nhanCD(t.chuDe):''}${t.cuaToi?'':nutTL(t.id)}</span>`;
  $('chatDs').innerHTML=(ds.length?ds.map(t=>{const gio=gioCua(t.luc), ngay=chuanNgayJS(String(t.luc||'')), g2=/~$/.test(String(t.luc||''))?'chưa ghi giờ':(gio||'chưa ghi giờ')+(ngay?' · '+dm(ngay):'');
    if(t._k==='su') return theSuKien(t,t.hien?gioCua(t.hien)+' · '+dm(chuanNgayJS(String(t.hien))||s):g2);
    if(t._k==='tin'){const khen=/KHEN/i.test(t.chuDe||'');return `<div style="align-self:stretch;border:1.5px solid ${khen?'#8FD0A8':'#F0C98A'};background:${khen?'#EEF8F1':'#FFF8EE'};border-radius:12px;padding:9px 12px;display:flex;flex-direction:column;gap:3px"><span style="font-size:11.5px;font-weight:700;color:${khen?'#1F6B3F':'#8A4B10'};display:flex;gap:6px;align-items:center">${khen?'👏 LỜI KHEN':'🔔 NHẮC RIÊNG'} · ${esc(t.nguoiGui)} · ${g2}<span style="flex:1"></span>${nutTL(t.id)}</span><span style="font-size:14px;line-height:1.45">${fmtTin(t.noiDung)}</span>${dongAnh([t])}</div>`}
    if(t.loai==='Đề xuất') return theDeXuat(t,gio,ngay);
    if(t.loai==='Kết quả') return theKetQua(t,esc(t.nguoiGui),g2,1);
    if(t.loai==='Xin mở khóa'){const cho=/^Chờ/.test(t.ttDeXuat);return `<div style="align-self:stretch;border:2px solid #EA7A2E;background:#FFF3EA;border-radius:12px;padding:10px 12px;display:flex;flex-direction:column;gap:4px"><span style="font-size:12px;font-weight:800;color:#C2410C;letter-spacing:.3px">🔓 XIN MỞ KHÓA · ${tenNguoi(t)} · ${g2}</span><span style="font-size:14px;line-height:1.45">${fmtTin(t.noiDung)}</span><span style="font-size:12.5px;font-weight:700;color:${cho?'#8A4B10':t.ttDeXuat==='Đã mở khóa'?'#1F6B3F':'#A3231A'}">${cho?(t.ttDeXuat==='Chờ kế toán'?'Quản lý đã đồng ý · chờ kế toán mở khóa':'⏳ Chờ quản lý xem'):t.ttDeXuat==='Đã mở khóa'?'✓ Đã mở khóa':'✗ '+esc(t.ttDeXuat)}</span></div>`}
    if(t.loai==='Mở khóa') return `<div style="align-self:stretch;border:1.5px solid #F0B48A;background:#FFF8F2;border-radius:12px;padding:9px 12px;display:flex;flex-direction:column;gap:3px"><span style="font-size:11.5px;font-weight:700;color:#C2410C">🔓 MỞ KHÓA · ${esc(t.nguoiGui)} · ${g2}</span><span style="font-size:13.5px;line-height:1.45;white-space:pre-line">${fmtTin(t.noiDung)}</span></div>`;
    if(t.rieng) return `<div style="display:flex;flex-direction:column;align-items:${t.cuaToi?'flex-end':'flex-start'};gap:2px"><span style="font-size:10.5px;font-weight:700;color:#5B3FA0">🔒 Nội bộ ${esc(t.nguoiGui||'')} · shipper không thấy</span>${meta(t,g2)}<div style="max-width:82%;padding:8px 12px;border-radius:14px;font-size:14px;line-height:1.45;white-space:pre-wrap;${t.cuaToi?'background:#5B3FA0;color:#fff':'background:#F1ECFA;color:#2B1A10;border:1.5px dashed #8E77C4'}">${fmtTin(t.noiDung)}</div>${veAnhTin(t)}</div>`;
    if(t.loai==='Chốt') return `<div style="align-self:stretch;border:1.5px solid #1F6B3F;background:#EEF8F1;border-radius:12px;padding:10px 12px;display:flex;flex-direction:column;gap:4px"><span style="font-size:11.5px;font-weight:700;color:#1F6B3F;letter-spacing:.3px">✓ ĐÃ CHỐT · ${esc(t.nguoiGui)} · ${g2}</span><span style="font-size:14px;font-weight:600;color:#14532D">${esc(String(t.noiDung).replace(/^Chốt:\s*/,''))}</span><span style="font-size:11.5px;color:#3F6B4F">Kết quả đã ghi vào KPI ngày ${dm(t.ngay)}.</span></div>`;
    return `<div style="display:flex;flex-direction:column;align-items:${t.cuaToi?'flex-end':'flex-start'};gap:2px">${meta(t,g2+(t.loai==='Hỏi'?' · <strong style="color:#8A4B10">hỏi lại</strong>':''))}${t.noiDung||t.traLoi?`<div style="max-width:82%;padding:8px 12px;border-radius:14px;font-size:14px;line-height:1.45;white-space:pre-wrap;${t.cuaToi?'background:#3E2216;color:#FBF3E8;border-bottom-right-radius:4px':t.loai==='Hỏi'?'background:#FFF1DC;color:#2B1A10;border:1px solid #F0C98A;border-bottom-left-radius:4px':'background:#F1E6D7;color:#2B1A10;border-bottom-left-radius:4px'}">${t.traLoi?khoiTL(t.traLoi).replace('color:#6B4A2E',t.cuaToi?'color:#F1DCC4':'color:#6B4A2E'):''}${fmtTin(t.noiDung)}</div>`:''}${veAnhTin(t)}</div>`}).join('')
    :`<div style="padding:28px 12px;text-align:center;color:#7A6250;font-size:13.5px;line-height:1.5">Chưa có trao đổi nào cho ngày này.<br>Chọn chủ đề bên dưới rồi nhắn quản lý.</div>`)+conCho(s);
  $('chatGui').disabled=dangGuiChat; $('chatGui').textContent=dangGuiChat?'…':'Gửi';
  const box=$('chatDs'); box.scrollTop=box.scrollHeight;
}
function theKetQua(t,ten,gio,tl){const L=String(t.noiDung||'').split('\n').filter(String), ly=L.filter(x=>/^Lý do:/.test(x)), ds=L.filter(x=>!/^Lý do:/.test(x));
  return `<div style="align-self:stretch;border:1.5px solid #5A86C2;background:#EEF4FC;border-radius:12px;padding:9px 12px;display:flex;flex-direction:column;gap:3px"><span style="font-size:11.5px;font-weight:700;color:#1E4E8C;letter-spacing:.3px;display:flex;align-items:baseline;gap:8px"><span style="flex:1">✅ ${ten.toUpperCase()} DUYỆT</span><span style="font-weight:600;white-space:nowrap;opacity:.85">${gio}</span></span>${ds.map(x=>/^Đã duyệt/.test(x)?`<span style="font-size:14px;font-weight:800;color:#1E3A66">${esc(x)}</span>`:`<span style="font-size:13.5px;color:${/^\?/.test(x)?'#8A4B10':'#1E3A66'};${/^[✎?]/.test(x)?'font-weight:700':''}">${esc(x)}</span>`).join('')}${ly.map(x=>`<span style="font-size:13px;color:#2B1A10">${esc(x)}</span>`).join('')}${tl?`<div style="align-self:flex-end">${nutTL(t.id)}</div>`:''}</div>`}
function ghimNgay(s){
  const rows=D.chamCong.filter(r=>r.ngay===s), ds=[];
  rows.forEach(r=>{
    if(laNghi(r)){const g=String(r.ghiChu||'').split(' · ').filter(x=>!/có hỗ trợ ngoài ca/i.test(x)).join(' · ');if(g)ds.push('Nghỉ · '+esc(g));return}
    if(!chuCa(r).length){const n=tachNgoai(r);if(n.note)ds.push('Ngoài ca '+esc(r.vao)+'–'+esc(r.ra)+': '+esc(n.note));return}
    if(r.ghiChu&&ds.indexOf('Ghi chú: '+esc(r.ghiChu))<0)ds.push('Ghi chú: '+esc(r.ghiChu));
    if(r.lyDoSom)ds.push('Về sớm '+r.som+'p · '+esc(r.lyDoSom));
    if(r.phepRaw&&r.muon>0)ds.push('Đi muộn '+r.muon+'p · '+esc(r.phepRaw.replace('Báo','đã báo quản lý').replace('30p','30 phút')));
  });
  const qa=rows.find(r=>/^Quên ảnh/.test(r.kt)); if(qa)ds.push(esc(qa.kt));
  return [...new Set(ds)].join('<br>')+dongAnh(rows);
}
function conGio(t){const t0=new Date(String(t.luc).replace(' ','T')+':00+07:00').getTime();if(isNaN(t0))return '';const h=Math.ceil((t0+72*3600e3-Date.now())/3600e3);return h>0?'còn '+h+' giờ':'sắp tự chốt'}
function theDeXuat(t,gio,ngay){
  const am=t.diem<0, cho=t.ttDeXuat==='Chờ', dang=t.ttDeXuat==='Đang trao đổi';
  const nut=cho&&XEM_QL?`<span style="font-size:12px;font-weight:600;color:#8A4B10">Chờ shipper đồng ý hoặc phản hồi · ${conGio(t)}</span>`:cho?`<div style="display:flex;gap:8px;margin-top:4px"><button type="button" onclick="dongYDX('${esc(t.id)}')" style="flex:1;min-height:40px;border-radius:10px;border:0;background:#3E2216;color:#FBF3E8;font-weight:700;cursor:pointer">Đồng ý</button><button type="button" onclick="phanHoiDX()" style="flex:1;min-height:40px;border-radius:10px;border:1.5px solid #3E2216;background:#fff;color:#3E2216;font-weight:700;cursor:pointer">Phản hồi</button></div><span style="font-size:11.5px;color:#8A4B10">${conGio(t)} · không phản hồi thì tự chốt theo đề xuất</span>`
    :`<span style="font-size:12px;font-weight:600;color:${dang?'#8A4B10':'#1F6B3F'}">${dang?'Đang trao đổi · chờ '+NGD()+' chốt':esc(t.ttDeXuat||'Đã chốt')}</span>`;
  return `<div style="align-self:stretch;border:1.5px solid ${am?'#E5A39A':'#9FD3B1'};border-left:5px solid ${am?'#D93B2B':'#1F6B3F'};background:#FFFBF5;border-radius:12px;padding:10px 12px;display:flex;flex-direction:column;gap:4px">
    <div style="display:flex;gap:6px;align-items:center"><span class="chip" style="background:${am?'#FDE4E1':'#DDF1E4'};color:${am?'#A3231A':'#1F6B3F'}">ĐỀ XUẤT ${am?'TRỪ':'CỘNG'} ĐIỂM KPI</span><span style="flex:1;text-align:right;font-size:11.5px;color:#7A6250">${esc(t.nguoiGui)} · ${gio}${ngay?' '+dm(ngay):''}</span></div>
    <strong style="font-size:15px">${esc(t.tieuChi)} ${am?'−':'+'}${Math.abs(t.diem)} điểm · ngày ${dm(t.ngay)}</strong>
    ${t.noiDung?`<span style="font-size:13.5px;line-height:1.45">${fmtTin(t.noiDung)}</span>`:''}${nut}</div>`;
}
function dongYDX(id){
  chayNen('dongYDeXuat',[id],{lam:()=>{const t=(D.traoDoi||[]).find(x=>x.id===id);if(t)t.ttDeXuat='Đã đồng ý';if(chatNgay)veChat();veHienTai();baoNhanh('Đã đồng ý · KPI đã được ghi')},hoan:()=>{if(chatNgay)veChat()}});
}
function phanHoiDX(id){if(id)chatTin=id;chatCD='KPI';veChat();const o=$('chatO');o.focus();if(!o.value)o.placeholder='Viết phản hồi cho quản lý…'}
function deXuatCho(){return (D.traoDoi||[]).filter(t=>t.loai==='Đề xuất'&&t.ttDeXuat==='Chờ')}
let chatTin='';
function dongChat(){const ql=!!QCM||(KMC&&KMC.ma);KMC=null;$('chatNen').classList.add('an');chatNgay=null;chatTin='';anhCho=[];QCM=null;veAnhCho();if(ql&&LD.laLD())LD.ve();else if(ql&&tab==='duyet')veDuyet()}
/* ---- Ảnh trong trao đổi: tối đa 3 ảnh / tin, app tự thu nhỏ (cạnh dài 1280px) cho nhẹ ---- */
const SO_ANH=3; let anhCho=[];
function nhoAnh(file){return new Promise((ok,ko)=>{const fr=new FileReader();fr.onerror=ko;fr.onload=()=>{const im=new Image();im.onerror=ko;im.onload=()=>{const k=Math.min(1,1280/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);ok(c.toDataURL('image/jpeg',0.75))};im.src=fr.result};fr.readAsDataURL(file)})}
async function themAnh(files){
  const ds=[...files].filter(f=>String(f.type).indexOf('image/')===0), con=SO_ANH-anhCho.length;
  if(ds.length>con) baoNhanh('Mỗi tin tối đa '+SO_ANH+' ảnh');
  for(const f of ds.slice(0,Math.max(0,con))){try{anhCho.push(await nhoAnh(f))}catch(e){baoNhanh('Không đọc được 1 ảnh')}}
  veAnhCho();
}
function boAnh(i){anhCho.splice(i,1);veAnhCho()}
function veAnhCho(){
  const el=$('chatAnh'); el.classList.toggle('an',!anhCho.length);
  el.innerHTML=anhCho.map((a,i)=>`<div style="position:relative;width:64px;height:64px;flex-shrink:0"><img src="${a}" alt="Ảnh ${i+1}" style="width:64px;height:64px;object-fit:cover;border-radius:10px;border:1px solid #D9C4A8"><button type="button" onclick="boAnh(${i})" aria-label="Bỏ ảnh ${i+1}" style="position:absolute;top:-7px;right:-7px;width:24px;height:24px;border-radius:50%;border:2px solid #FFFBF5;background:#2B1A10;color:#fff;font-size:11px;line-height:1;cursor:pointer">✕</button></div>`).join('')+`<span style="font-size:11.5px;color:#7A6250">${anhCho.length}/${SO_ANH} ảnh</span>`;
  const n=$('nutAnh'); n.disabled=anhCho.length>=SO_ANH; n.style.opacity=n.disabled?.4:1;
}
/* ---- Ảnh kèm khi chấm công (VD: giấy khám bệnh, ảnh xe hỏng, tin nhắn đã báo quản lý) ---- */
function oAnhCC(){
  const h=F.hinh||[];
  return `<div style="display:flex;flex-direction:column;gap:6px"><span class="sec">Ảnh kèm theo <span style="font-weight:400;color:#7A6250">(nếu có · tối đa ${SO_ANH} ảnh)</span></span>
    <div style="display:flex;gap:10px;flex-wrap:wrap">${h.map((a,i)=>`<div style="position:relative;width:72px;height:72px"><img src="${urlAnh(a,200)}" onclick="moAnh('${/^data:/.test(a)?'':esc(a)}')" alt="Ảnh ${i+1}" style="width:72px;height:72px;object-fit:cover;border-radius:10px;border:1px solid #D9C4A8;background:#F1E6D7"><button type="button" onclick="F.hinh.splice(${i},1);veChamCong()" aria-label="Bỏ ảnh ${i+1}" style="position:absolute;top:-7px;right:-7px;width:24px;height:24px;border-radius:50%;border:2px solid #FFFBF5;background:#2B1A10;color:#fff;font-size:11px;cursor:pointer">✕</button></div>`).join('')}
    ${h.length<SO_ANH?`<button type="button" onclick="$('chonAnhCC').click()" style="width:72px;height:72px;border-radius:10px;border:1.5px dashed #B8A089;background:#FFFBF5;color:#5C3A22;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:11px;font-weight:600;cursor:pointer"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"></path><circle cx="12" cy="13.5" r="3.5"></circle></svg>Thêm ảnh</button>`:''}</div></div>`;
}
async function themAnhCC(files){
  F.hinh=F.hinh||[]; const ds=[...files].filter(f=>String(f.type).indexOf('image/')===0), con=SO_ANH-F.hinh.length;
  if(ds.length>con) baoNhanh('Tối đa '+SO_ANH+' ảnh');
  for(const f of ds.slice(0,Math.max(0,con))){try{F.hinh.push(await nhoAnh(f))}catch(e){baoNhanh('Không đọc được 1 ảnh')}}
  veChamCong();
}
function dongAnh(rows){
  const a=((rows||[]).find(r=>r.anh&&r.anh.length)||{}).anh||[]; if(!a.length) return '';
  return `<div style="font-size:12.5px;color:#7A6250;padding-top:4px">Ảnh kèm theo</div><div style="display:flex;gap:8px;padding-top:4px">${a.map((id,i)=>`<img src="${urlAnh(id,200)}" onerror="anhDuPhong(this,'${esc(id)}',200)" onclick="moAnh('${esc(id)}')" alt="Ảnh ${i+1}" style="width:64px;height:64px;object-fit:cover;border-radius:10px;border:1px solid #E8D9C5;cursor:zoom-in;background:#F1E6D7">`).join('')}</div>`;
}
function anhDuPhong(im,id,w){if(/^data:/.test(id)){im.onerror=null;return}im.onerror=()=>anhMayChu(im,id,w>800);im.src=WEB+'lh3.googleusercontent.com/d/'+id+'=w'+w}
function anhMayChu(im,id,to){im.onerror=null;const C=anhMayChu.c=anhMayChu.c||{},k=id+'|'+(to?1:0);if(C[k]){im.src=C[k];return}google.script.run.withSuccessHandler(u=>{if(u){C[k]=u;im.src=u}}).withFailureHandler(()=>{}).layAnh(doc('jship_token'),id,!!to)}
function anhGon(a){a=(a||[]).filter(x=>x&&!/^tam/.test(x));return a.length?`<span style="display:flex;gap:6px;flex-wrap:wrap;padding-top:4px">${a.map((id,i)=>`<img src="${urlAnh(id,200)}" onerror="anhDuPhong(this,'${esc(id)}',200)" onclick="event.stopPropagation();moAnh('${esc(id)}')" alt="Ảnh ${i+1}" style="width:52px;height:52px;object-fit:cover;border-radius:8px;border:1px solid #D9C4A8;cursor:zoom-in">`).join('')}</span>`:''}
function srcAnh(u,w){return /^(https?:|data:)/.test(String(u))?String(u):urlAnh(u,w)}
function moAnhBatKy(u){if(/^(https?:|data:)/.test(String(u)))window.open(u);else moAnh(u)}
function urlAnh(id,w){return String(id).indexOf('data:')===0?id:WEB+'drive.google.com/thumbnail?id='+encodeURIComponent(id)+'&sz=w'+w}
function veAnhTin(t){
  const a=t.anh||[]; if(!a.length) return '';
  return `<div style="display:flex;gap:6px;max-width:80%;justify-content:${t.cuaToi?'flex-end':'flex-start'}">${a.map((id,i)=>`<img src="${urlAnh(id,400)}" onerror="anhDuPhong(this,'${esc(id)}',400)" onclick="moAnh('${esc(id)}')" alt="Ảnh ${i+1}" loading="lazy" style="width:${a.length===1?160:84}px;height:${a.length===1?160:84}px;object-fit:cover;border-radius:10px;border:1px solid #E8D9C5;cursor:zoom-in;background:#F1E6D7">`).join('')}</div>`;
}
function moAnh(id){if(!id)return;const im=$('xemAnhImg');im.onerror=()=>anhDuPhong(im,id,1600);im.src=urlAnh(id,1600);$('xemAnh').classList.remove('an')}
function guiChat(){
  if(KMC) return guiKm();
  if(QCM) return guiChatQL();
  const nd=$('chatO').value.trim(); if((!nd&&!anhCho.length)||dangGuiChat) return;
  const ngay=chatNgay, cd=chatCD||'Khác', tin=chatTin||'', anhD=anhCho.slice();
  const anh=anhD.map(a=>({data:a.split(',')[1],mime:'image/jpeg'}));
  const tam={id:'tam'+Date.now(),luc:lucMay(),ngay:ngay,nguoiGui:D.nv.ma,noiDung:nd,loai:'',chuDe:cd,tieuChi:'',diem:0,ttDeXuat:'',cuaToi:true,daDoc:true,anh:anhD,tam:true,traLoi:tin};
  D.traoDoi=(D.traoDoi||[]).concat([tam]); $('chatO').value='';anhCho=[];chatTin='';veAnhCho();veChat(); batDongBo(1);
  google.script.run.withSuccessHandler(d=>{batDongBo(-1);if(!dongBo&&d&&d.nv)apDungMoi(d);try{o.xong&&o.xong(d)}catch(e){}})
    .withFailureHandler(e=>{batDongBo(-1);D.traoDoi=D.traoDoi.filter(t=>t!==tam);
      if(chatNgay===ngay){if(!$('chatO').value)$('chatO').value=nd;anhCho=anhD;chatTin=tin;veAnhCho();veChat()} veHienTai(); baoNhanh('Chưa gửi được tin: '+loiGon(e))})
    .guiTraoDoi(doc('jship_token'),ngay,nd,cd,anh,tin);
}
function moKhoaCua(s){return [...(D.traoDoi||[])].filter(t=>t.loai==='Xin mở khóa'&&t.ngay===s).sort((a,b)=>String(a.luc)<String(b.luc)?-1:1).pop()||null}
function moKhoaDang(s){const m=moKhoaCua(s);return m&&(m.ttDeXuat==='Chờ quản lý'||m.ttDeXuat==='Chờ kế toán')?m:null}
function ngayMoKhoa(s){return D.chamCong.some(r=>r.ngay===s&&r.tt==='Mở khóa')}
let XM={ngay:'',ly:'',loi:''};
function xinMoKhoa(s){const m=moKhoaDang(s); if(m){moChat(s);return}
  XM={ngay:s,ly:'',loi:'',anh:[]}; veXM(); $('xmNen').classList.remove('an'); setTimeout(()=>{const o=$('xmO');if(o)o.focus()},50)}
function xinMoLaiQL(ma,s){const m=(D.duyet.traoDoi||[]).find(t=>t.loai==='Xin mở khóa'&&t.ma===ma&&t.ngay===s&&/^Chờ/.test(t.ttDeXuat));if(m){baoNhanh('Ngày này đang chờ kế toán mở khóa');return}
  XM={ngay:s,ma:ma,ly:'',loi:'',anh:[]};veXM();$('xmNen').classList.remove('an');setTimeout(()=>{const o=$('xmO');if(o)o.focus()},50)}
function veXM(){
  const qlTu=laQL()&&!XM.ma, choNV=!!XM.ma;
  $('xmNoi').innerHTML=`<div style="display:flex;align-items:center;gap:8px"><strong style="flex:1;font-size:17px">🔓 ${choNV?'Xin kế toán mở lại · '+esc(tenNV(XM.ma))+' · '+dm(XM.ngay):'Xin mở khóa · '+THU_DAY[thu(XM.ngay)]+' '+dm(XM.ngay)}</strong><button type="button" onclick="$('xmNen').classList.add('an')" aria-label="Đóng" style="width:36px;height:36px;border-radius:50%;border:0;background:#F1E6D7;font-size:16px;cursor:pointer">✕</button></div>
    <div style="display:flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:#5C3A22">${(choNV?['Bạn gửi','Kế toán mở khóa','Shipper sửa & gửi','Bạn duyệt lại']:qlTu?['Bạn gửi','Kế toán mở khóa','Bạn sửa & gửi lại']:['Bạn gửi','Quản lý đồng ý','Kế toán mở khóa','Bạn sửa & gửi lại']).map((t,i,a)=>`<span style="padding:4px 8px;border-radius:999px;background:${i?'#F1E6D7':'#3E2216'};color:${i?'#5C3A22':'#FBF3E8'};white-space:nowrap">${t}</span>${i<a.length-1?'<span aria-hidden="true">›</span>':''}`).join('')}</div>
    <div style="font-size:12.5px;line-height:1.5;color:#7A6250">Khi kế toán mở khóa, mọi kết quả duyệt của ngày này bị hủy. ${choNV?'Shipper nhận thông báo và sửa lại, sau đó bạn duyệt lại. Dùng khi bạn duyệt nhầm.':'Bạn sửa lại rồi gửi, '+(qlTu?'kế toán':'kế toán và quản lý')+' duyệt lại từ đầu.'}</div>
    <label style="display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:700">Lý do cần sửa (bắt buộc)<textarea id="xmO" rows="3" oninput="XM.ly=this.value" placeholder="Ví dụ: khai sai giờ ra 15:25, thực tế 15:45; quên khai 1 đơn xa Bold Eco" style="border-radius:12px;border:1.5px solid #D9C4A8;padding:10px 12px;font:400 14px 'Be Vietnam Pro',system-ui,sans-serif;resize:none">${esc(XM.ly)}</textarea></label>
    <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">${(XM.anh||[]).map((a,i)=>`<span style="position:relative"><img src="${a}" alt="" style="width:56px;height:56px;object-fit:cover;border-radius:8px;border:1px solid #E8D9C5"><button type="button" onclick="XM.anh.splice(${i},1);veXM()" aria-label="Bỏ ảnh" style="position:absolute;top:-6px;right:-6px;width:20px;height:20px;border-radius:50%;border:0;background:#3E2216;color:#fff;font-size:11px;cursor:pointer">✕</button></span>`).join('')}${(XM.anh||[]).length<3?`<label style="display:inline-flex;align-items:center;gap:5px;min-height:36px;padding:0 12px;border-radius:9px;border:1.5px dashed #D9C4A8;color:#5C3A22;font:600 12.5px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer">📷 Thêm ảnh (tối đa 3)<input type="file" accept="image/${'*'}" multiple onchange="xmAnh(this)" style="display:none"></label>`:''}</div>
    ${XM.loi?`<div style="font-size:13px;font-weight:600;color:#B3261E">${XM.loi}</div>`:''}
    <button type="button" class="btn bp" onclick="guiXM()">Gửi yêu cầu mở khóa</button>`;
}
async function xmAnh(el){XM.ly=(($('xmO')||{}).value||XM.ly||'');const fs=[...el.files].slice(0,3-(XM.anh||[]).length);for(const f of fs){try{(XM.anh=XM.anh||[]).push(await nhoAnh(f))}catch(e){}}veXM()}
function guiXM(){
  const ly=String(XM.ly||'').trim(), s=XM.ngay; if(ly.length<5){XM.loi='Ghi rõ lý do cần sửa.';veXM();return}
  const anhGui=(XM.anh||[]).map(a=>({data:a.split(',')[1],mime:'image/jpeg'}));
  $('xmNen').classList.add('an');
  if(XM.ma){const ma=XM.ma;chayNen('guiXinMoKhoaQL',[ma,s,ly,anhGui],{lam:()=>{D.duyet.traoDoi.push({id:'tam'+Date.now(),ma:ma,ngay:s,luc:lucMay(),nguoiGui:'Quản lý',noiDung:ly,loai:'Xin mở khóa',chuDe:'Mở khóa',ttDeXuat:'Chờ kế toán',anh:[],daDocQL:true});
    veHienTai();baoNhanh('Đã xin kế toán mở lại ngày '+dm(s)+' của '+tenNV(ma))},hoan:e=>{XM.loi='Chưa gửi được: '+loiGon(e);veXM();$('xmNen').classList.remove('an')},giuMan:true});return}
  chayNen('guiXinMoKhoa',[s,ly,anhGui],{lam:()=>{D.traoDoi=(D.traoDoi||[]).concat([{id:'tam'+Date.now(),luc:lucMay(),ngay:s,nguoiGui:D.nv.ma,noiDung:ly,loai:'Xin mở khóa',chuDe:'Mở khóa',ttDeXuat:laQL()?'Chờ kế toán':'Chờ quản lý',cuaToi:true,daDoc:true,anh:[]}]);
    veHienTai();baoNhanh('Đã gửi xin mở khóa ngày '+dm(s)+' · chờ '+(laQL()?'kế toán':'quản lý'))},
    hoan:e=>{XM.loi='Chưa gửi được: '+loiGon(e);veXM();$('xmNen').classList.remove('an')},giuMan:true});
}
function nutMoKhoa(s){
  const m=moKhoaDang(s);
  if(m) return `<button type="button" class="btn bs" onclick="moChat('${s}')" style="border-color:#F0C98A;background:#FFF8EE;color:#8A4B10">${ICO_KHOA}&nbsp;Đang xin mở khóa · ${m.ttDeXuat==='Chờ kế toán'?'chờ kế toán':'chờ quản lý'}</button>`;
  return `<button type="button" class="btn bs" onclick="xinMoKhoa('${s}')">${ICO_KHOA}&nbsp;Xin mở khóa</button>`;
}

/* ================= THÔNG BÁO ================= */
let locTB='', tbMoi=new Set(), sxTB='ngay';
const TB_LOAI={dx:['ĐỀ XUẤT KPI','#FDE4E1','#A3231A','#D93B2B'],hoi:['QUẢN LÝ HỎI LẠI','#FFF1DC','#8A4B10','#C27A1E'],nhac:['NHẮC RIÊNG','#FFF1DC','#8A4B10','#C27A1E'],khen:['LỜI KHEN','#DDF1E4','#1F6B3F','#2E8B57'],
  tin:['TIN NHẮN','#E3ECF8','#1E4E8C','#5A86C2'],chot:['ĐÃ CHỐT KPI','#DDF1E4','#1F6B3F','#2E8B57'],duyet:['KẾT QUẢ DUYỆT','#DDF1E4','#1F6B3F','#2E8B57'],sn:['SINH NHẬT','#B45309','#FFFFFF','#B45309'],chung:['THÔNG BÁO CHUNG','#F1E6D7','#5C3A22','#9C8A78'],
  mk:['XIN MỞ KHÓA','#FFE6D5','#C2410C','#EA7A2E'],km:['KM & THƯỞNG','#E3ECF8','#1E4E8C','#5A86C2']};
function gioCon(t){const t0=new Date(String(t.luc).replace(' ','T')+':00+07:00').getTime();return isNaN(t0)?null:(t0+72*3600e3-Date.now())/3600e3}
function chuGioCon(h){if(h==null)return '';if(h<=0)return 'sắp tự chốt';const d=Math.floor(h/24),g=Math.ceil(h-d*24);return 'còn '+(d?d+' ngày ':'')+(g?g+' giờ':'')}
function fmtTin(t){let h=esc(String(t||''));const MAU={'đỏ':'#B42318','xanh':'#1D4ED8','lá':'#1F6B3F','cam':'#C2410C'};
  h=h.replace(new RegExp('\\*\\*([\\s\\S]+?)\\*\\*','g'),'<b>$1</b>').replace(new RegExp('__([\\s\\S]+?)__','g'),'<i>$1</i>');
  Object.keys(MAU).forEach(k=>{h=h.replace(new RegExp('\\['+k+'\\]([\\s\\S]+?)\\[\\'+String.fromCharCode(47)+k+'\\]','g'),'<span style="color:'+MAU[k]+';font-weight:600">$1</span>')});
  return h.replace(new RegExp('\\n','g'),'<br>')}
function boDinhDang(t){return String(t||'').replace(new RegExp('\\*\\*|__|\\[\\'+String.fromCharCode(47)+'?(đỏ|xanh|lá|cam)\\]','g'),'')}
function chenDD(id,a,b){const el=$(id);if(!el)return;const s0=el.selectionStart,s1=el.selectionEnd,v=el.value,chon=v.slice(s0,s1)||'chữ';el.value=v.slice(0,s0)+a+chon+b+v.slice(s1);el.focus();el.setSelectionRange(s0+a.length,s0+a.length+chon.length);el.dispatchEvent(new Event('input'))}
function thanhDD(id){const n=(t,a,b,st)=>`<button type="button" onmousedown="event.preventDefault()" onclick="chenDD('${id}','${a}','${b}')" style="min-width:34px;min-height:30px;padding:0 8px;border-radius:7px;border:1px solid #E2D3BF;background:#FFFBF5;cursor:pointer;font:13px 'Be Vietnam Pro',system-ui,sans-serif;${st}">${t}</button>`;
  return `<div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center">${n('B','**','**','font-weight:800')}${n('I','__','__','font-style:italic')}${n('Đỏ','[đỏ]','[/đỏ]','color:#B42318;font-weight:700')}${n('Xanh','[xanh]','[/xanh]','color:#1D4ED8;font-weight:700')}${n('Lá','[lá]','[/lá]','color:#1F6B3F;font-weight:700')}<span style="font-size:11px;color:#7A6250">Bôi chọn chữ rồi bấm · Enter để xuống dòng</span></div>`}
function lucVN(l){const s=String(l||''),n=chuanNgayJS(s);return (n?dm(n):'')+(s.slice(11,16)?' '+s.slice(11,16):'')}
function kmChoXN(){if(laQL())return null;const k=(D.km||[]).filter(k=>k.tt==='Gửi shipper xem'&&!k.xacNhan&&!k.phanHoi).pop();if(!k)return null;const h=gioConKm(k);return h>0?Object.assign({h},k):null}
function gioConKm(k){const t0=new Date(String(k.guiLuc||'').replace(' ','T')+':00+07:00').getTime();return isNaN(t0)?24:(t0+24*3600e3-Date.now())/3600e3}
function dsThongBao(){
  if(!D) return [];
  const moc=cong(D.homNay,-45), ds=[], td=D.traoDoi||[];
  const them=(loai,o)=>{const L=TB_LOAI[loai];ds.push(Object.assign({loai,tag:L[0],bg:L[1],fg:L[2],accent:L[3],can:false,moi:false,gap:false,due:'',act:'',done:'',link:'',ngay:''},o))};
  const xemTD=s=>`<a onclick="moChat('${s}')" style="font-size:12.5px;font-weight:600">Mở trao đổi ngày ${dm(s)} ›</a>`;
  const dxCho=s=>td.some(x=>x.loai==='Đề xuất'&&x.ngay===s&&(x.ttDeXuat==='Chờ'||x.ttDeXuat==='Đang trao đổi'));
  const xong=s=>{const r=D.chamCong.filter(x=>x.ngay===s);return !dxCho(s)&&!r.some(x=>x.tt==='Hỏi lại')&&(!r.length||ngayXong(r))};
  const coKQ=new Set(td.filter(t=>t.loai==='Kết quả').map(t=>t.ngay));
  const k=kmChoXN(); if(k) them('km',{id:'km'+k.thang,g:'tl',can:true,luc:k.guiLuc||D.homNay,meta:NGD(1)+' · '+lucVN(k.guiLuc),title:'Xác nhận km '+tenThang(k.thang).toLowerCase()+': '+dinhDang(k.km)+' km',text:'Kiểm tra km và thưởng trong mục Kết quả. Sai thì bấm Phản hồi.',gap:k.h<6,due:chuGioCon(k.h)+' để xác nhận. Quá hạn coi như đồng ý.',hanSort:k.h,
    act:`<button type="button" onclick="thKq='${k.thang}';chuyenTab('kq')" class="tb-n tb-n1">Xem & xác nhận</button>`});
  const kmDa=new Set();
  [...td].filter(t=>t.loai==='Km').sort((a,b)=>String(a.luc)<String(b.luc)?1:-1).forEach(t=>{if(kmDa.has(t.tieuChi))return;kmDa.add(t.tieuChi);if(t.cuaToi)return;const th=String(t.tieuChi).replace(/^Km /,''), k0=(D.km||[]).find(x=>x.thang===th);
    them('km',{id:t.id,g:k0&&k0.xacNhan?'dy':'tl',can:!(k0&&k0.xacNhan)&&!t.daDoc,moi:!t.daDoc,luc:t.luc,meta:esc(t.nguoiGui)+' · '+lucVN(t.luc),title:'Km '+tenThang(th).toLowerCase()+': '+NGD()+' trả lời',text:fmtTin(t.noiDung),act:`<button type="button" onclick="moKm('${th}')" class="tb-n tb-n1">Mở trao đổi km</button>`})});
  td.forEach(t=>{
    if(t.loai==='Km') return;
    if(t.loai==='Tự nhận'){if(t.ngay>=moc) them('chot',{id:t.id,ngay:t.ngay,g:/^Chờ/.test(t.ttDeXuat||'Chờ')?'xl':'dy',luc:t.luc,meta:'Bạn tự nhận · '+lucVN(t.luc),tag:'TỰ NHẬN '+(t.diem<0?'TRỪ':'CỘNG')+' KPI',bg:'#E3ECF8',fg:'#1E4E8C',accent:'#5A86C2',title:esc(t.tieuChi)+' '+(t.diem<0?'−':'+')+Math.abs(t.diem)+' điểm · ngày '+dm(t.ngay),text:fmtTin(t.noiDung),done:/^Chờ/.test(t.ttDeXuat||'Chờ')?'Chờ kế toán duyệt':'✓ '+esc(t.ttDeXuat),link:xemTD(t.ngay)});return}
    if(t.loai==='Xin mở khóa'){if(t.ngay<moc&&!/^Chờ/.test(t.ttDeXuat))return;const cho=/^Chờ/.test(t.ttDeXuat);
      them('mk',{id:t.id,ngay:t.ngay,g:cho?'xl':'dy',luc:t.luc,meta:(t.cuaToi?'Bạn gửi':esc(t.nguoiGui)+' gửi')+' · '+lucVN(t.luc),title:'Xin mở khóa ngày '+dm(t.ngay),text:fmtTin(t.noiDung),done:cho?(t.ttDeXuat==='Chờ kế toán'?'Quản lý đã đồng ý · chờ kế toán mở khóa':'Chờ quản lý xem'):t.ttDeXuat==='Đã mở khóa'?'✓ Đã mở khóa · sửa lại rồi gửi':'✗ '+esc(t.ttDeXuat),link:xemTD(t.ngay)});return}
    if(t.cuaToi||(t.ngay&&t.ngay<moc)) return;
    const meta=esc(t.nguoiGui)+' · '+lucVN(t.luc);
    if(t.loai==='Kết quả'){const L=String(t.noiDung||'').split('\n').filter(String), dau=/^Đã duyệt/.test(L[0]||'')?L.shift():'';
      them('duyet',{id:t.id,ngay:t.ngay,g:xong(t.ngay)?'dy':'xl',luc:t.luc,meta,moi:!t.daDoc,tag:dau&&!/(\d+)\/\1/.test(dau)?'DUYỆT TỪNG PHẦN':L.some(x=>/^✎/.test(x))?'DUYỆT 1 PHẦN':'ĐÃ DUYỆT',bg:L.some(x=>/^✎/.test(x))?'#E3ECF8':'#DDF1E4',fg:L.some(x=>/^✎/.test(x))?'#1E4E8C':'#1F6B3F',accent:L.some(x=>/^✎/.test(x))?'#5A86C2':'#2E8B57',
        title:'Ngày '+dm(t.ngay)+(dau?' · '+esc(dau.toLowerCase()):''),text:L.map(x=>/^✎/.test(x)?'<strong>'+esc(x)+'</strong>':esc(x)).join('<br>'),link:xemTD(t.ngay)});return}
    if(t.loai==='Mở khóa'){them('mk',{id:t.id,ngay:t.ngay,g:'dy',luc:t.luc,meta,moi:!t.daDoc,tag:'MỞ KHÓA',title:'Ngày '+dm(t.ngay),text:fmtTin(t.noiDung),link:xemTD(t.ngay)});return}
    if(t.loai==='Đề xuất'){
      const cho=t.ttDeXuat==='Chờ', h=gioCon(t), am=t.diem<0;
      if(!cho&&t.ttDeXuat!=='Đang trao đổi') return;
      them('dx',{id:t.id,ngay:t.ngay,g:cho?'tl':'xl',can:cho,luc:t.luc,meta,tag:'ĐỀ XUẤT '+(am?'TRỪ':'CỘNG')+' KPI',
        title:esc(t.tieuChi)+' '+(am?'−':'+')+Math.abs(t.diem)+' điểm',text:fmtTin(t.noiDung),
        ngan:'Đề xuất '+(am?'trừ':'cộng')+' '+Math.abs(t.diem)+' điểm '+t.tieuChi+' ngày '+dm(t.ngay),
        gap:cho&&h!=null&&h<24,due:cho?chuGioCon(h)+' để phản hồi. Quá hạn coi như đồng ý.':'',dueNgan:chuGioCon(h),hanSort:h,
        act:cho?`<button type="button" onclick="dongYTB('${esc(t.id)}')" class="tb-n tb-n1">Đồng ý</button><button type="button" onclick="moChat('${t.ngay}','${esc(t.id)}');phanHoiDX()" class="tb-n">Phản hồi</button>`:'',
        done:cho?'':'Bạn đã phản hồi · chờ '+NGD()+' chốt',link:xemTD(t.ngay)});
    } else if(t.loai==='Hỏi'){
      const daTL=td.some(x=>x.cuaToi&&x.ngay===t.ngay&&String(x.luc)>String(t.luc));
      if(daTL&&xong(t.ngay)) return;
      them('hoi',{id:t.id,ngay:t.ngay,g:daTL?'xl':'tl',can:!daTL,luc:t.luc,meta,tag:String(t.nguoiGui||NGD(1)).toUpperCase()+' HỎI LẠI',title:t.chuDe?esc(t.chuDe):'Hỏi lại',text:fmtTin(t.noiDung),
        ngan:'Quản lý hỏi lại ngày '+dm(t.ngay),act:daTL?'':`<button type="button" onclick="moChat('${t.ngay}','${esc(t.id)}')" class="tb-n tb-n1">Trả lời</button>`,done:daTL?'Bạn đã trả lời · chờ '+NGD()+' chốt':'',link:xemTD(t.ngay)});
    } else if(t.loai==='Chốt'){
      them('chot',{id:t.id,ngay:t.ngay,g:'dy',luc:t.luc,meta,moi:!t.daDoc,title:esc(t.chuDe||'KPI'),text:esc(String(t.noiDung).replace(/^Chốt:\s*/,'')),link:xemTD(t.ngay)});
    } else {
      them('tin',{id:t.id,ngay:t.ngay,g:xong(t.ngay)?'dy':'xl',luc:t.luc,meta,moi:!t.daDoc,title:t.chuDe?esc(t.chuDe):'Tin nhắn',text:fmtTin(t.noiDung),link:xemTD(t.ngay)});
    }
  });
  if(typeof htDs==='function')htDs().filter(c=>c.moi).forEach(c=>them('nhac',{id:'ht'+c.k,g:'ql',moi:true,luc:c.cuoi.luc,meta:'',title:'',text:'',_ht:1}));
  const sn=sinhNhat(); if(sn) them('sn',{id:'sn',g:'ql',luc:D.homNay+' 00:00',meta:'Hệ thống',title:(sn===D.homNay?'Hôm nay':THU_DAY[thu(sn)]+' '+dm(sn))+' là sinh nhật bạn!',text:'Công ty tặng bạn một chiếc bánh. Báo kế toán hoặc quản lý để chọn bánh.'});
  [...new Set(D.chamCong.filter(r=>r.tt==='Mở khóa'&&r.ngay>=moc).map(r=>r.ngay))].forEach(s=>{const R0=D.chamCong.filter(r=>r.ngay===s),gc=(R0.find(r=>/^Giờ chốt/.test(r.kt||''))||{}).kt;
    them('mk',{id:'gl'+s,ngay:s,g:'tl',can:true,luc:s+' 23:59',meta:'Cần bạn làm',tag:'CẦN GỬI LẠI',title:'Ngày '+dm(s)+': '+(gc?'sửa theo giờ đã chốt':'đã mở khóa'),text:gc?'Giờ chốt: <strong>'+esc(gioChotCua(gc))+'</strong>. Sửa lại chấm công theo giờ này rồi bấm Gửi.':'Kết quả duyệt cũ đã hủy. Mở ngày này, kiểm tra hoặc sửa rồi bấm Gửi (bắt buộc, dù không sửa gì).',
      gap:khoaThang(s.slice(0,7)),due:khoaThang(s.slice(0,7))?'Tháng đã khóa sổ: chỉ được sửa trong số giờ kế toán mở (xem tin báo mở khóa).':'',act:`<button type="button" onclick="moChamCong('${s}')" class="tb-n tb-n1">Mở ngày ${dm(s)}</button>`,link:xemTD(s)})});
  const ngay=[...new Set(D.chamCong.filter(r=>daDuyet(r)&&r.ngay>=moc&&!coKQ.has(r.ngay)&&ngayXong(D.chamCong.filter(x=>x.ngay===r.ngay))).map(r=>r.ngay))];
  ngay.forEach(s=>{
    const rows=D.chamCong.filter(r=>r.ngay===s&&daDuyet(r)), p=[];
    const xin=rows.reduce((a,r)=>a+(r.ot||0),0), duoc=rows.reduce((a,r)=>a+(r.otDuyet==null?r.ot:r.otDuyet),0), le=leCua(s);
    if(xin) p.push(duoc<xin?`OT được tính <strong>${duoc}/${xin} phút</strong>.`:`OT ${duoc} phút được duyệt.`);
    const muon=rows.reduce((a,r)=>a+(r.muon||0),0);
    if(muon){const qc=tienMuon(muon,rows.some(r=>r.coPhep)), tt=rows.filter(r=>r.phatTT!=null&&r.phatTT!=='');const thuc=tt.length?Math.min(qc,tt.reduce((a,r)=>a+(+r.phatTT),0)):qc;
      p.push(`Đi muộn ${muon} phút: phạt chốt <strong>${tien(thuc)}</strong>${thuc<qc?' (quy chế '+tien(qc)+', công ty hỗ trợ '+tien(qc-thuc)+')':''} · −${diemMuon(muon)} điểm Đúng giờ.`)}
    rows.filter(r=>chuCa(r).length&&congDong(r)<0.5*chuCa(r).length-0.001).forEach(r=>p.push(`Ca ${esc(r.ca)} không trọn: tính ${so2(congDong(r))} công.`));
    const kq=D.chamCong.filter(r=>r.ngay===s).every(daDuyet)?ketQuaDy(D.chamCong.filter(r=>r.ngay===s)):null, dc=kq?kq.doi:[];
    if(dc.some(x=>/^(OT|Ngoài ca)/.test(x))&&p.length&&/^OT/.test(p[0])) p.shift();
    if(!p.length&&!dc.length&&!(kq&&kq.ly)) return;
    const part=rows.some(r=>r.tt==='Duyệt 1 phần')||dc.length>0;
    them('duyet',{id:'d'+s,ngay:s,g:'dy',luc:s+' 21:00',meta:NGD(1)+' · ngày '+dm(s),tag:part?'DUYỆT 1 PHẦN':'ĐÃ DUYỆT',bg:part?'#E3ECF8':'#DDF1E4',fg:part?'#1E4E8C':'#1F6B3F',accent:part?'#5A86C2':'#2E8B57',
      title:'Ngày '+dm(s)+': '+(part?'quản lý điều chỉnh':'đã duyệt'),text:(dc.length?dc.map(x=>'✎ <strong>'+esc(x)+'</strong>').join('<br>')+'<br>':'')+(kq&&kq.ly?'Lý do: '+esc(kq.ly)+'<br>':'')+p.join('<br>'),link:xemTD(s)});
  });
  return ds.sort((a,b)=>a.can!==b.can?(a.can?-1:1):a.can?((a.hanSort??999)-(b.hanSort??999)):(String(a.luc)<String(b.luc)?1:-1));
}
function demChuong(){
  const ds=dsThongBao(), n=ds.filter(x=>x.can||x.moi).length;
  $('chuong').textContent=n>9?'9+':n; $('chuong').classList.toggle('an',!n); const cn=$('chamNha'); if(cn) cn.classList.toggle('an',!n||tab==='nha'); guiBadge();
  const ck=$('chamKq'); if(ck) ck.classList.toggle('an',!kmChoXN()||tab==='kq');
}
const NHOM_TB=[['tl','Cần trả lời'],['xl','Đang xử lý'],['dy','Kết quả duyệt'],['ql','Tin nhắn']];
function nhomTB(){return NHOM_TB}
function moTB(loc){
  const all=dsThongBao();
  if(!loc||loc==='ch'){loc=all.some(n=>n.g==='tl')?'tl':all.some(n=>n.g==='ql'&&n.moi)?'ql':all.some(n=>n.g==='dy'&&n.moi)?'dy':all.some(n=>n.g==='xl')?'xl':'dy'}
  locTB=loc; if(typeof HT!=='undefined')HT.mo=''; tbMoi=new Set(all.filter(n=>n.moi).map(n=>n.id));
  chuyenTab('tb');
  D.tin.filter(t=>!t.rieng&&!t.daDoc).forEach(t=>{t.daDoc=true;const h=(D.ht||[]).find(x=>x.id===t.id),M=String(D.nv.ma).toUpperCase();if(h&&(h.doc=h.doc||[]).indexOf(M)<0)h.doc.push(M);google.script.run.danhDauDaDoc(doc('jship_token'),t.id)});
  const ngayDoc=new Set(); (D.traoDoi||[]).forEach(t=>{if(!t.cuaToi&&!t.daDoc&&t.loai!=='Hỏi'&&t.loai!=='Đề xuất'){t.daDoc=true;ngayDoc.add(t.ngay)}});
  ngayDoc.forEach(s=>google.script.run.docTraoDoi(doc('jship_token'),s));
  demChuong();
}
function theTB(n,gon){
  const nb=n.can||tbMoi.has(n.id);
  const noi=`<div style="display:flex;align-items:center;gap:6px"><span class="chip" style="background:${n.bg};color:${n.fg}">${esc(n.tag)}</span>${nb&&!n.can?'<span style="width:8px;height:8px;border-radius:50%;background:#D93B2B"></span>':''}<span style="flex:1;text-align:right;font-size:11.5px;color:#7A6250">${n.meta}</span></div>
      ${n.title?`<strong style="font-size:14.5px;line-height:1.35">${n.title}</strong>`:''}
      ${n.text?`<div style="font-size:13.5px;line-height:1.5">${n.text}</div>`:''}
      ${n.due?`<div style="font-size:12.5px;font-weight:600;color:${n.gap?'#A3231A':'#8A4B10'}">⏱ ${n.due.charAt(0).toUpperCase()+n.due.slice(1)}</div>`:''}
      ${n.act?`<div style="display:flex;gap:8px">${n.act}</div>`:''}
      ${n.done?`<div style="font-size:12.5px;font-weight:600;color:${/^✗/.test(n.done)?'#A3231A':/chờ|Chờ/.test(n.done)?'#8A4B10':'#1F6B3F'}">${n.done}</div>`:''}`;
  if(gon) return `<div style="border-left:4px solid ${n.accent};padding:2px 0 2px 10px;display:flex;flex-direction:column;gap:6px">${noi}</div>`;
  return `<div style="background:${n.gap?'#FFF6F4':nb?'#FFF8EE':'#FFFBF5'};border:1.5px solid ${n.gap?'#F2B8B0':nb?'#F0C98A':'#E8D9C5'};border-left:5px solid ${n.accent};border-radius:14px;padding:11px 12px;display:flex;flex-direction:column;gap:6px">${noi}${n.link?`<div>${n.link}</div>`:''}</div>`;
}
function veTB(){
  const all=dsThongBao();
  if(!locTB||locTB==='ch') locTB='tl';
  const dem=g=>all.filter(n=>n.g===g).length, moi=g=>all.filter(n=>n.g===g&&(n.can||n.moi||tbMoi.has(n.id))).length;
  const GHI={tl:'Việc '+NGD()+' đang chờ bạn: câu hỏi lại'+(laQL()?', đề xuất KPI':', đề xuất KPI, xác nhận km')+'. Trả lời xong việc chuyển sang "Đang xử lý".',xl:'Bạn đã trả lời, chờ '+NGD()+' chốt. Nếu '+NGD()+' hỏi tiếp, việc quay lại "Cần trả lời".',dy:'Kết quả đã chốt, mỗi lần duyệt một thẻ. Duyệt đủ như khai thì không hiện.',ql:'Nhắc nhở, lời khen, thông báo theo từng người gửi. Bấm vào để xem và trả lời. Tin tự xóa sau 45 ngày.'};
  const sx2=locTB==='tl'?['cu','Cũ nhất']:['moi','Mới nhất'], uuMoi=locTB==='xl'||locTB==='dy'; if(veTB._tab!==locTB){veTB._tab=locTB;sxTB=uuMoi?'moi':'ngay'} if(sxTB!=='ngay') sxTB=sx2[0];
  const ds=all.filter(n=>n.g===locTB&&!n._ht);
  if(locTB==='ql'&&HT.mo){$('noiTb').innerHTML=htThread();return}
  let h=`<div style="position:sticky;top:0;z-index:2;background:#F6EBDD;padding:12px 16px 10px;display:flex;flex-direction:column;gap:8px">
    <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;background:#EADCC8;border-radius:12px;padding:3px">${nhomTB().map(([v,l])=>{const on=locTB===v, so=v==='dy'?moi(v):v==='ql'?moi(v):dem(v), do_=moi(v)>0;
      return `<button type="button" onclick="locTB='${v}';HT.mo='';veTB()" aria-pressed="${on}" style="position:relative;min-height:44px;border-radius:10px;border:0;background:${on?'#FFFBF5':'transparent'};color:${on?'#2B1A10':'#5C3A22'};font:700 12px 'Be Vietnam Pro',system-ui,sans-serif;line-height:1.2;cursor:pointer;padding:2px;${on?'box-shadow:0 1px 2px rgba(0,0,0,.08)':''}">${l}${so?`<br><span style="font-size:11.5px;color:${do_?'#A3231A':'#7A6250'}">${do_?'● ':''}${so}${v==='dy'||v==='ql'?' mới':''}</span>`:''}</button>`}).join('')}</div>
    ${locTB!=='ql'?`<div style="display:flex;align-items:center;gap:6px"><span style="flex:1;font-size:12px;color:#7A6250;line-height:1.4">${GHI[locTB]}</span>${(uuMoi?[sx2,['ngay','Theo ngày']]:[['ngay','Theo ngày'],sx2]).map(([k,l])=>{const on=sxTB===k;return `<button type="button" onclick="sxTB='${k}';veTB()" aria-pressed="${on}" style="flex-shrink:0;min-height:32px;padding:0 10px;border-radius:999px;border:1.5px solid ${on?'#3E2216':'#D9C4A8'};background:${on?'#3E2216':'#FFFBF5'};color:${on?'#FBF3E8':'#3E2216'};font-size:12px;font-weight:700;cursor:pointer">${l}</button>`}).join('')}</div>`:`<div style="font-size:12px;color:#7A6250;line-height:1.4">${GHI.ql}</div>`}
  </div>`;
  h+=`<div style="padding:4px 16px 16px;display:flex;flex-direction:column;gap:10px">`;
  if(locTB==='ql') h+=ds.map(n=>theTB(n)).join('')+htList(false);
  else if(!ds.length) h+=`<div class="card" style="text-align:center;font-size:13.5px;color:#7A6250;padding:24px 14px">${{tl:'👏 Không còn việc nào cần bạn trả lời.',xl:'Không có việc nào đang chờ chốt.',dy:'Chưa có kết quả duyệt nào trong 45 ngày.',ql:'Chưa có tin nào.'}[locTB]}</div>`;
  else if(sxTB!=='ngay') h+=ds.slice().sort((a,b)=>(lk(a.luc)<lk(b.luc)?-1:lk(a.luc)>lk(b.luc)?1:0)*(sxTB==='cu'?1:-1)).map(n=>theTB(n)).join('');
  else{
    const le=ds.filter(n=>!n.ngay), ng=[...new Set(ds.filter(n=>n.ngay).map(n=>n.ngay))].sort().reverse();
    h+=le.map(n=>theTB(n)).join('');
    h+=ng.map(s=>{const L=ds.filter(n=>n.ngay===s), gap=L.some(n=>n.gap), cn=L.some(n=>n.can||tbMoi.has(n.id));
      return `<div style="background:${gap?'#FFF6F4':cn?'#FFF8EE':'#FFFBF5'};border:1.5px solid ${gap?'#F2B8B0':cn?'#F0C98A':'#E8D9C5'};border-radius:16px;padding:12px;display:flex;flex-direction:column;gap:12px">
        <div style="display:flex;align-items:center;gap:8px"><div style="flex:1"><strong style="font-size:15.5px">${THU_DAY[thu(s)]} ${dm(s)}</strong><div style="font-size:12px;color:#7A6250">${L.length} việc · bấm 💬 để xem cả trao đổi ngày này</div></div>${nutChat(s)}</div>
        ${L.map(n=>theTB(n,1)).join('<div style="border-top:1px dashed #E2D3BF"></div>')}</div>`}).join('');
  }
  h+=`<p class="ghi">Thông báo cũ hơn 45 ngày tự ẩn. Trao đổi theo ngày vẫn xem được ở Lịch.</p></div>`;
  $('noiTb').innerHTML=h;
}
function dongYTB(id){dongYDX(id)}
function traLoiTin(id){
  const t=D.tin.find(x=>x.id===id); if(t&&!t.daDoc){t.daDoc=true;google.script.run.danhDauDaDoc(doc('jship_token'),id)}
  htMoTin(id);
}

/* ================= DUYỆT (chỉ tài khoản quản lý) ================= */
function NGD(hoa){const t=laQL()?'kế toán':'quản lý';return hoa?t.charAt(0).toUpperCase()+t.slice(1):t}
function laQL(){return !!(D&&D.nv&&D.nv.vaiTro==='quan_ly')}
let DY={tab:'new',sort:'day',nv:'',open:null,dec:{},nums:{},ws:{},qs:{},err:'',nhac:{},dangLuu:false};
const sumDY=(a,f)=>a.reduce((x,r)=>x+f(r),0);
function gioTu(luc){
  const t=new Date(String(luc||'').replace(' ','T')+':00+07:00').getTime(), n=new Date(D.homNay+'T'+(D.gioNay||'12:00')+':00+07:00').getTime();
  return isNaN(t)?0:Math.max(0,(n-t)/3600e3);
}
function chuGioTruoc(h){return h<1?'vừa xong':h<24?Math.round(h)+' giờ trước':Math.round(h/24)+' ngày trước'}
function thuDai(s){return THU_DAY[thu(s)]+' '+dm(s)}
function tomCa(rows){
  const ca=rows.filter(r=>chuCa(r).length), ng=rows.filter(r=>!laNghi(r)&&!chuCa(r).length), nghi=rows.find(laNghi);
  const p=[];
  if(ca.length) p.push('Ca '+ca.map(r=>chuCa(r).join(' + ')).join(', ')+' · '+ca.map(r=>esc(r.vao)+' → '+esc(r.ra)).join(', '));
  if(nghi&&!ca.length) p.push('Báo nghỉ · '+esc(String(nghi.ghiChu||'Ngày off').split(' · ')[0]));
  ng.forEach(r=>p.push('Ngoài ca '+esc(r.vao)+' → '+esc(r.ra)));
  return p.join(' · ');
}
function ktCua(rows){const t=ktChu(rows);return [esc(t[0].replace('có ghi quên ảnh','shipper ghi quên ảnh')),t[1]]}
function taoKhoi(v){
  const rows=v.rows, ca=rows.filter(r=>chuCa(r).length), ng=rows.filter(r=>!laNghi(r)&&!chuCa(r).length), nghi=rows.find(laNghi), K=[];
  if(nghi&&!ca.length){const p=String(nghi.ghiChu||'').split(' · ');K.push({k:'nghi',ten:'Nghỉ',label:'Báo nghỉ · '+esc(p[0]||'Ngày off'),sub:p.slice(1).filter(x=>!/có hỗ trợ ngoài ca/i.test(x)).map(esc).join(' · '),opts:['Xác nhận'],def:0})}
  const muon=sumDY(ca,r=>r.muon||0), coPhep=ca.some(r=>r.coPhep), baoChua=ca.some(r=>r.phepRaw==='Báo chưa đủ 30p');
  if(muon>0){
    K.push({k:'muon',ten:'Đi muộn '+muon+'p',label:'Đi muộn '+muon+' phút'+(coPhep?' · shipper ghi đã báo trước 30 phút':baoChua?' · đã báo nhưng chưa đủ 30 phút':' · không báo'),
      sub:coPhep?'Có phép: không phạt tiền, vẫn trừ '+diemMuon(muon)+' điểm (bạn có thể miễn).':'Phạt gợi ý '+tien(tienMuon(muon,false))+'.',opts:coPhep?['Xác nhận có phép','Không phép']:['Không phép','Có phép'],def:0});
    K.push({k:'diem',ten:'Điểm Đúng giờ',label:'Điểm KPI Đúng giờ',sub:'Quy chế −'+diemMuon(muon)+' điểm. Có thể trừ số khác hoặc miễn.',opts:['Trừ '+diemMuon(muon)+' điểm','Số khác','Miễn trừ'],def:0,num:1,numLabel:'Số điểm trừ:',max:20});
    if(!coPhep&&tienMuon(muon,false)>0) K.push({k:'pen',pen:1,ten:'Phạt',label:'Mức phạt · quy chế '+tien(tienMuon(muon,false)),sub:'Mặc định theo quy chế, kế toán chốt. Biết lý do đáng thông cảm thì đề xuất sếp giảm hoặc miễn.',opts:['Theo quy chế','Đề xuất giảm','Đề xuất miễn phạt'],def:0,num:1,numLabel:'Mức đề xuất (đ):'});
  }
  ca.forEach((r,i)=>{ if(!(r.som>0)||r.lyDoSom!=='Hết đơn') return; const tron=chuCa(r).length*0.5;
    K.push({k:'ve'+i,ten:'Về sớm',label:'Về sớm '+r.som+' phút · lý do Hết đơn',sub:'Hết đơn thật thì không trừ gì. Không phải thì '+r.som+' phút trừ vào OT (OT thiếu thì trừ công).',opts:['Hết đơn thật → không trừ','Không phải → trừ '+r.som+'p'],def:-1,ve:[tron,tron]});
  });;
  const ot=sumDY(ca,r=>r.ot||0);
  if(ot>0) K.push({k:'ot',ten:'OT',label:'OT ra muộn '+ot+' phút',sub:muon?'Phút muộn ('+muon+'p) tự trừ vào OT cuối tháng.':'Shipper xin tính.',opts:['Đồng ý '+ot+'p','Số khác','Không tính'],def:0,num:1,max:ot});
  ng.forEach((r,i)=>{const n=tachNgoai(r);
    K.push({k:'ng'+i,ten:'Ngoài ca',label:'Giờ ngoài ca '+esc(r.vao)+'–'+esc(r.ra)+' · '+r.ot+' phút',sub:[esc(n.lyDo),esc(n.note)].filter(Boolean).join(' · ')+'. Ngoài ca luôn tính OT.',opts:['Đồng ý '+r.ot+'p','Số khác','Không tính'],def:0,num:1,max:r.ot});
    if(/hỗ trợ quán/i.test(n.lyDo)) K.push({k:'hq'+i,ten:'Hỗ trợ quán',label:'Cộng KPI Hỗ trợ quán',sub:'Quy chế +2 điểm mỗi buổi.',opts:['+2 điểm','Không cộng'],def:0});
  });
  const qa=rows.find(r=>/^Quên ảnh/.test(r.kt||''));

  const dx=v.dx.filter(d=>d.tt!=='Đã duyệt');
  if(dx.length){const g={};dx.forEach(d=>g[d.ten]=(g[d.ten]||0)+1);
    K.push({k:'dx',ten:'Đơn xa',label:'Đơn xa '+Object.keys(g).map(t=>esc(t)+(g[t]>1?' ×'+g[t]:'')).join(', ')+' · '+tien(sumDY(dx,d=>d.tien)),sub:'',opts:['Xác nhận','Không xác nhận'],def:0})}
  if(!K.length) K.push({k:'ok',ten:'Ca',label:'Đúng giờ, không có OT hay đơn xa',sub:'Chỉ cần xác nhận.',opts:['Xác nhận'],def:0});
  const hoi=v.dy&&v.dy.hoi; return hoi&&hoi.length?K.filter(b=>hoi.indexOf(b.k)>=0).map(b=>Object.assign(b,{def:-1})):K;
}
function theTag(v){
  const rows=v.rows, ca=rows.filter(r=>chuCa(r).length), T=[], muon=sumDY(ca,r=>r.muon||0), ot=sumDY(ca,r=>r.ot||0);
  if(muon) T.push(chip('Muộn '+muon+'p'+(ca.some(r=>r.coPhep)?' · có phép':' · không báo'),'do'));
  if(ot) T.push(chip('Xin OT '+ot+'p','xanh'));
  ca.filter(r=>r.som>0).forEach(r=>T.push(chip('Về sớm '+r.som+'p'+(r.lyDoSom?' · '+esc(r.lyDoSom):''),'vang')));
  rows.filter(r=>!laNghi(r)&&!chuCa(r).length).forEach(r=>T.push(chip('Ngoài ca · '+esc(tachNgoai(r).lyDo)+' · +'+r.ot+'p','lam')));
  if(rows.some(r=>/^Quên ảnh/.test(r.kt||''))) T.push(chip('Quên ảnh','vang'));
  if(v.dx.length){const g={};v.dx.forEach(d=>g[d.ten]=(g[d.ten]||0)+1);T.push(chip(Object.keys(g).map(t=>esc(t)+(g[t]>1?' ×'+g[t]:'')).join(', ')+' · '+tien(sumDY(v.dx,d=>d.tien)),'xam'))}
  if(rows.some(laNghi)&&!ca.length) T.push(chip('Báo nghỉ','xam'));
  const tre=Math.round((toD(String(v.taoLuc).slice(0,10)||v.ngay)-toD(v.ngay))/864e5); if(tre>=2) T.push(chip('Khai muộn · sau '+tre+' ngày','xam'));
  return T;
}
function dsViecDuyet(){
  const Q=D.duyet; if(!Q) return [];
  const ten={}; Q.nv.forEach(n=>ten[n.ma]=n.ten);
  const m=D.homNay.slice(0,7), tr=thangTruoc(m), giuTr=+D.homNay.slice(8)<=10;
  const nhom={}; Q.chamCong.forEach(r=>{if(r.ma===D.nv.ma||r.ngay.slice(0,7)<tr)return;const k=r.ma+'|'+r.ngay;(nhom[k]=nhom[k]||[]).push(r)});
  const ds=Object.keys(nhom).map(k=>{
    const rows=nhom[k], ma=rows[0].ma, s=rows[0].ngay, td=Q.traoDoi.filter(t=>t.ma===ma&&t.ngay===s&&t.loai!=='Km');
    const hoi=rows.some(r=>r.tt==='Hỏi lại'), moi=rows.some(r=>!daDuyet(r)&&r.tt!=='Hỏi lại'&&r.tt!=='Mở khóa');
    const q=[...td].reverse().find(t=>t.loai==='Hỏi'), rep=q?td.filter(t=>t.nguoiGui===ma&&String(t.luc)>String(q.luc)).pop():null;
    const taoLuc=rows.map(r=>r.taoLuc||'').sort().pop()||s+' 20:00', stage=moi?'new':hoi?'ask':'done';
    const v={id:k,loai:'cong',lucXL:lk(rows.map(r=>r.lucDuyet||'').sort().pop()||''),ma,ten:ten[ma]||ma,ngay:s,rows,dx:Q.donXa.filter(d=>d.ma===ma&&d.ngay===s),stage,taoLuc,
      age:stage==='new'?gioTu(taoLuc):stage==='ask'?gioTu(rep?rep.luc:q?q.luc:taoLuc):0,
      q:q?q.noiDung:'',rep:rep?rep.noiDung:'',repLuc:rep?rep.luc:'',chuDe:q?q.chuDe:'',dy:(rows.find(r=>r.duyet)||{}).duyet||null,chat:td.length>0,chuaDoc:td.some(t=>t.nguoiGui===ma&&!t.daDocQL)};
    v.khoi=taoKhoi(v); v.tags=theTag(v); return v;
  }).filter(v=>!v.rows.some(r=>r.tt==='Mở khóa')&&(v.stage!=='done'||v.ngay.slice(0,7)===m||giuTr));
  Object.keys(nhom).forEach(k=>{const rows=nhom[k],kt=(rows.find(r=>/^Hỏi QL/.test(r.kt||''))||{}).kt;if(!kt||rows.some(r=>r.tt==='Mở khóa'))return;
    const ma=rows[0].ma,s=rows[0].ngay,td=Q.traoDoi.filter(t=>t.ma===ma&&t.ngay===s&&t.loai!=='Km'),hoi=/QL đang hỏi shipper$/.test(kt);
    const q=hoi?[...td].reverse().find(t=>t.loai==='Hỏi'):null,rep=q?td.filter(t=>t.nguoiGui===ma&&String(t.luc)>String(q.luc)).pop():null,luc=(rows.find(r=>r.ktLuc)||{}).ktLuc||s+' 20:00';
    ds.push({id:'xn|'+k,kieu:'xacnhan',loai:'anh',ma,ten:ten[ma]||ma,ngay:s,rows,dx:[],stage:hoi?'ask':'new',taoLuc:luc,age:gioTu(rep?rep.luc:q?q.luc:luc),q:q?q.noiDung:'',rep:rep?rep.noiDung:'',repLuc:rep?rep.luc:'',chuDe:'Giờ làm',kt,
      tieuDe:/Thiếu ảnh/.test(kt)?'Thiếu ảnh · xác nhận giờ':'Lệch giờ ảnh · xác nhận giờ',khoi:[{ten:'Xác nhận giờ'}],chuaDoc:td.some(t=>t.nguoiGui===ma&&!t.daDocQL),tags:[]})});
  Q.traoDoi.filter(t=>t.loai==='Xin mở khóa'&&t.ttDeXuat==='Chờ quản lý').forEach(t=>{
    ds.push({id:'mk|'+t.id,dxId:t.id,kieu:'mokhoa',loai:'mk',ma:t.ma,ten:ten[t.ma]||t.ma,ngay:t.ngay,rows:Q.chamCong.filter(r=>r.ma===t.ma&&r.ngay===t.ngay),dx:[],stage:'new',taoLuc:t.luc,age:gioTu(t.luc),q:'',rep:'',chuDe:'Mở khóa',
      tieuDe:'Xin mở khóa',chuaDoc:false,tags:[chip('🔓 XIN MỞ KHÓA','do')],
      khoi:[{k:'mk',ten:'Mở khóa',label:'Xin mở khóa ngày '+dm(t.ngay),sub:'Lý do: '+fmtTin(t.noiDung)+'. Đồng ý thì chuyển kế toán mở khóa; kết quả duyệt cũ của ngày này sẽ bị hủy để shipper khai lại.'+anhGon(t.anh),opts:['Đồng ý · gửi kế toán','Không đồng ý'],def:-1,khongHoi:1}]});
  });
  Q.traoDoi.filter(t=>t.loai==='Đề xuất'&&(t.ttDeXuat==='Chờ'||t.ttDeXuat==='Đang trao đổi')).forEach(t=>{
    const rep=Q.traoDoi.filter(x=>x.ma===t.ma&&x.ngay===t.ngay&&x.nguoiGui===t.ma&&String(x.luc)>String(t.luc)).pop(), am=t.diem<0, d=Math.abs(t.diem);
    ds.push({id:'kpi|'+t.id,dxId:t.id,kieu:'kpi',loai:'kpi',ma:t.ma,ten:ten[t.ma]||t.ma,ngay:t.ngay,rows:[],dx:[],stage:'ask',age:gioTu(rep?rep.luc:t.luc),
      q:t.noiDung,rep:rep?rep.noiDung:'',repLuc:rep?rep.luc:'',chuDe:'KPI',tieuDe:(am?'Trừ ':'Cộng ')+d+' điểm '+t.tieuChi,
      chuaDoc:Q.traoDoi.some(x=>x.ma===t.ma&&x.ngay===t.ngay&&x.nguoiGui===t.ma&&!x.daDocQL),cho:t.ttDeXuat==='Chờ'?'Chờ shipper đồng ý hoặc phản hồi · '+chuGioCon(gioCon(t))+' (quá hạn tự chốt)':'',tags:[],
      khoi:[{k:'kpi',ten:'KPI',label:(am?'Trừ ':'Cộng ')+d+' điểm '+esc(t.tieuChi),sub:'Chốt luôn không cần chờ hết 72 giờ.',opts:am?['Giữ −'+d,'Số khác','Bỏ trừ']:['Giữ +'+d,'Số khác','Bỏ cộng'],def:-1,kpi:t,num:1,numLabel:am?'Số điểm trừ:':'Số điểm cộng:',max:20}]});
  });
  return ds;
}
function demDuyet(){
  const n=$('navDuyet'); if(!n) return; n.classList.toggle('an',!laQL()); if(!laQL()) return;
  const ds=dsViecDuyet(), so=ds.filter(v=>v.stage==='new'||(v.stage==='ask'&&v.rep)||v.chuaDoc).length+soTinMoiQL()+soKmMoiQL();
  $('soDuyet').textContent=so>99?'99+':so; $('soDuyet').classList.toggle('an',!so); guiBadge();
}
function dongDuyetNha(){
  if(!laQL()) return '';
  const ds=dsViecDuyet(), moi=ds.filter(v=>v.stage==='new'), dang=ds.filter(v=>v.stage==='ask'), qua=moi.filter(v=>v.age>=48).length, tl=dang.filter(v=>v.rep).length;
  if(!moi.length&&!dang.length) return '';
  const gap=qua>0||tl>0;
  return `<a onclick="DY.tab='${moi.length?'new':'ask'}';DY.cc='duyet';chuyenTab('duyet')" style="display:flex;align-items:center;gap:8px;min-height:44px;padding:8px 12px;border-radius:12px;background:${gap?'#FDE4E1':'#FFF1DC'};border:1px solid ${gap?'#F2B8B0':'#F0C98A'};text-decoration:none;color:${gap?'#7F1D1D':'#6B3A0C'};font-size:13px"><span style="width:8px;height:8px;border-radius:50%;background:${gap?'#E5484D':'#C27A1E'};flex-shrink:0"></span><span style="flex:1"><strong>${moi.length} việc chưa xử lý · ${dang.length} đang xử lý</strong>${qua||tl?'<br>'+[qua?qua+' việc chờ quá 48 giờ':'',tl?tl+' shipper vừa trả lời':''].filter(Boolean).join(' · '):''}</span><span aria-hidden="true" style="font-size:16px">›</span></a>`;
}
function chipTuoi(v){
  if(v.stage==='done') return '';
  const h=v.age, t=h>=48?['Chờ '+Math.round(h)+' giờ · quá hạn','do']:h>=24?['Chờ '+Math.round(h)+' giờ','vang']:['Chờ '+(h<1?'dưới 1 giờ':Math.round(h)+' giờ'),'xam'];
  return chip(t[0],t[1],'margin-left:auto;flex-shrink:0');
}
const TOPIC={OT:'xanh','Giờ làm':'lam','Muộn/phạt':'do',KPI:'do','Đơn xa':'xam','Khác':'xam'};
function tomDaDuyet(v){
  const ca=v.rows.filter(r=>chuCa(r).length), p=[], ot=sumDY(v.rows,r=>r.ot||0), od=sumDY(v.rows,r=>r.otDuyet==null?r.ot||0:r.otDuyet), mu=sumDY(ca,r=>r.muon||0);
  if(ca.length) p.push('Ca '+ca.map(r=>chuCa(r).join('+')).join(', '));
  if(ot) p.push(od<ot?'OT '+od+'/'+ot+' phút':'OT '+od+'p');
  if(mu) p.push('Muộn '+mu+'p'+(ca.some(r=>r.coPhep)?' có phép':' không phép'));
  if(v.dx.length) p.push('Đơn xa '+tien(sumDY(v.dx.filter(d=>d.tt==='Đã duyệt'),d=>d.tien)));
  if(v.rows.some(laNghi)&&!ca.length) p.push('Nghỉ');
  return p.join(' · ')||'Đã duyệt';
}
function nhacSP(id){DY.nhac[id]=true;veDuyet();baoNhanh('Đã nhắc lại shipper trả lời')}
function khoaQL(t){return D.nv.vaiTro!=='ke_toan'&&khoaThang(t)&&!trong24(((D.duyet||{}).moThang||{})[t])}
function moDY(id){let v0={};try{v0=dsViecDuyet().find(v=>v.id===id)||{}}catch(e){}if(v0.ngay&&v0.stage!=='done'&&khoaQL(v0.ngay.slice(0,7)))return baoNhanh('Tháng '+(+v0.ngay.slice(5,7))+' đã khóa sổ. Xin kế toán mở tháng để duyệt tiếp');DY.open=id;DY.dec={};DY.nums={};DY.ws={};DY.qs={};DY.err='';veDY();$('dyNen').classList.remove('an')}
function dongDY(){const n=$('dyNen');if(n)n.classList.add('an');DY.open=null}
function chonDY(k,i){DY.dec[k]=i;DY.err='';veDY()}
function demQuyet(v){
  let ok=0,chg=0,ask=0,und=0,pen=0;
  v.khoi.forEach(b=>{const ax=b.opts.length, s=DY.dec[b.k]!==undefined?DY.dec[b.k]:b.def;
    if(s<0)und++; else if(s===ax)ask++; else if(s>0){if(b.pen)pen++;else chg++} else ok++});
  return {ok,chg,ask,und,pen};
}
function veDY(){
  const v=dsViecDuyet().find(x=>x.id===DY.open); if(!v){dongDY();return}
  const kt=ktCua(v.rows), tenNgan=esc(String(v.ten).split(' ').pop());
  $('dyDau').innerHTML=`<div style="flex:1;display:flex;flex-direction:column;gap:2px"><strong style="font-size:16px">${esc(v.ten)} · ${thuDai(v.ngay)}</strong>${v.rows.length?`<span style="font-size:12.5px;color:#5C3A22">${tomCa(v.rows)}</span><span style="font-size:12px;color:${kt[1]}">Kế toán: ${kt[0]}</span>`:''}</div><button type="button" onclick="dongDY()" aria-label="Đóng" style="width:36px;height:36px;border-radius:50%;border:0;background:#F1E6D7;font-size:16px;cursor:pointer;flex-shrink:0">✕</button>`;
  let h='';
  if(v.stage==='ask'){const L=boLuongTD(v.ma,v.ngay);
    h+=`<div style="background:#F6EEE3;border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px"><div style="display:flex;align-items:center"><strong style="font-size:13px;flex:1">Trao đổi ngày ${dm(v.ngay)}</strong><a onclick="moQC('${esc(v.ma)}','${v.ngay}')" style="font-size:12.5px;font-weight:700">Mở đầy đủ & trả lời ›</a></div>${L.slice(-4).map(t=>bongTD(t,v.ma)).join('')}${v.rep?'':'<div style="font-size:12px;color:#8A4B10">Chưa có trả lời. Bạn vẫn có thể chốt luôn.</div>'}</div>`;}
  {const g=ghiChuNgay(v.rows),a=dongAnh(v.rows);if(g||a)h+=`<div style="background:#F1E6D7;border-radius:12px;padding:8px 12px;font-size:12.5px;line-height:1.5;color:#5C3A22"><strong>📌 Shipper ghi lúc chấm công:</strong>${g?'<br>'+g:''}${a}</div>`}
  h+=v.khoi.map(b=>{
    const OP=b.khongHoi?b.opts.concat(['']):b.opts.concat([v.stage==='ask'?'Hỏi tiếp':'Hỏi lại']), ax=OP.length-1, s=DY.dec[b.k]!==undefined?DY.dec[b.k]:b.def, loiW=DY.err&&s>0&&s<ax&&!String(DY.ws[b.k]||'').trim(), loiQ=DY.err&&s===ax&&!String(DY.qs[b.k]||'').trim();
    return `<div class="card" style="gap:8px"><strong style="font-size:14px">${b.label}</strong>${b.sub?`<div style="font-size:12.5px;color:#7A6250;line-height:1.45">${b.sub}</div>`:''}
      <div style="display:flex;flex-wrap:wrap;gap:6px">${OP.map((l,i)=>{if(!l)return '';const on=s===i, hoi=i===ax;return `<button type="button" onclick="chonDY('${b.k}',${i})" aria-pressed="${on}" style="min-height:40px;padding:0 12px;border-radius:10px;border:1.5px solid ${on?(hoi?'#C27A1E':'#3E2216'):'#D9C4A8'};background:${on?(hoi?'#FFF1DC':'#F4ECE2'):'#FFFBF5'};color:${hoi?'#8A4B10':'#2B1A10'};font-size:13px;font-weight:${on?700:500};cursor:pointer">${on?'✓ ':''}${esc(l)}</button>`}).join('')}</div>
      ${b.num&&s===1?`<label style="display:flex;align-items:center;gap:8px;font-size:13px">${b.numLabel||'Số phút tính:'}<input class="o-txt" type="number" inputmode="numeric" min="0" ${b.max?'max="'+b.max+'"':''} value="${esc(DY.nums[b.k]||'')}" oninput="DY.nums['${b.k}']=this.value" style="width:110px;min-height:40px;font-size:15px"></label>`:''}
      ${s>0&&s<ax?`<div style="display:flex;flex-direction:column;gap:4px"><label class="sec">${b.pen?'Lý do gửi sếp (bắt buộc)':'Lý do gửi shipper (bắt buộc)'}</label><textarea rows="2" oninput="DY.ws['${b.k}']=this.value" style="border-radius:10px;border:1.5px solid ${loiW?'#D93B2B':'#D9C4A8'};padding:8px 10px;font:400 13.5px 'Be Vietnam Pro',system-ui,sans-serif;resize:vertical">${esc(DY.ws[b.k]||'')}</textarea><span style="font-size:11.5px;color:#7A6250">${b.pen?'Đề xuất chuyển tới mục Sếp quyết, kế toán cũng thấy trên Google Sheets.':'Duyệt luôn. Shipper đọc lý do trong Thông báo, không cần trả lời.'}</span></div>`:''}
      ${s===ax?`<div style="display:flex;flex-direction:column;gap:4px"><label class="sec">Câu hỏi cho shipper (bắt buộc)</label><textarea rows="2" oninput="DY.qs['${b.k}']=this.value" placeholder="VD: 30 phút sau giờ ca em làm việc gì?" style="border-radius:10px;border:1.5px solid ${loiQ?'#D93B2B':'#D9C4A8'};padding:8px 10px;font:400 13.5px 'Be Vietnam Pro',system-ui,sans-serif;resize:vertical">${esc(DY.qs[b.k]||'')}</textarea><span style="font-size:11.5px;color:#7A6250">Việc chuyển sang "Đang xử lý". Shipper thấy câu hỏi ở mục Cần trả lời, nhãn chủ đề tự gắn.</span></div>`:''}
    </div>`}).join('');
  $('dyNoi').innerHTML=h;
  const c=demQuyet(v);
  $('dyCuoi').innerHTML=`${DY.err?`<div style="font-size:13px;font-weight:600;color:#B3261E">${DY.err}</div>`:''}
    <div style="font-size:12.5px;color:#5C3A22;text-align:center">${c.ok} đồng ý · ${c.chg} điều chỉnh · ${c.ask} hỏi lại${c.pen?' · <strong style="color:#1E4E8C">+ đề xuất phạt gửi sếp</strong>':''}</div>
    <button type="button" class="btn bp" onclick="luuDY()"${DY.dangLuu?' disabled':''}>${DY.dangLuu?'Đang lưu…':c.ask?'Lưu: duyệt '+(c.ok+c.chg+c.pen)+' mục, hỏi lại '+c.ask:'Chốt '+(c.ok+c.chg+c.pen)+' mục'}</button>`;
}
function ghiChuNgay(rows){
  const p=[]; rows.forEach(r=>{if(laNghi(r)||!r.ghiChu)return; if(!chuCa(r).length){const n=tachNgoai(r);if(n.note)p.push('Ngoài ca: '+esc(n.note));return} p.push(esc(r.ghiChu))});
  return [...new Set(p)].join('<br>');
}
function chuDeTu(k){return /^(ot|ng)/.test(k)?'OT':/^(muon|diem|pen)/.test(k)?'Muộn/phạt':k==='dx'?'Đơn xa':k==='kpi'||/^hq/.test(k)?'KPI':'Giờ làm'}
function luuDY(){
  const v=dsViecDuyet().find(x=>x.id===DY.open); if(!v||DY.dangLuu) return;
  const c=demQuyet(v);
  if(c.und){DY.err='Chọn quyết định cho mọi mục.';veDY();return}
  const quyet={}, hoi=[]; let thieu=0;
  v.khoi.forEach(b=>{const ax=b.opts.length, s=DY.dec[b.k]!==undefined?DY.dec[b.k]:b.def;
    if(s===ax){const q=String(DY.qs[b.k]||'').trim(); if(!q)thieu++; hoi.push({k:b.k,ten:b.ten,q});return}
    const ly=String(DY.ws[b.k]||'').trim(); if(s>0&&!ly)thieu++;
    let so=null; if(b.num&&s===1){so=parseInt(DY.nums[b.k],10); if(isNaN(so)||so<0||(b.max&&so>b.max&&!b.pen)){thieu++;so=null}}
    quyet[b.k]={chon:s,nhan:b.opts[s],ten:b.ten,so,ly,ve:b.ve?b.ve[s]:undefined}});
  if(thieu){DY.err='Ghi lý do / câu hỏi / số phút hợp lệ ở các ô còn trống.';veDY();return}
  const doi=Object.values(quyet).filter(q=>q.chon>0);
  const tatCa=Object.assign({},(v.dy&&v.dy.quyet)||{},quyet), dsQ=Object.values(tatCa), tong=dsQ.length+hoi.length;
  const chuQ=q=>quyetChu(q)+(q.ten==='Phạt'&&q.chon>0?' · chờ sếp quyết':'')+(q.ly?' — lý do: '+q.ly:'');
  const dongQ=dsQ.filter(q=>q.chon>0).map(q=>'✎ '+chuQ(q)).concat(dsQ.filter(q=>!(q.chon>0)).map(q=>'✓ '+chuQ(q)));
  const tom=v.kieu==='kpi'||v.kieu==='mokhoa'?'':hoi.length?(dsQ.length?['Đã duyệt '+dsQ.length+'/'+tong+' mục'].concat(dongQ,hoi.map(x=>'? '+x.ten+': đang hỏi lại')).join('\n'):''):['Đã duyệt '+tong+'/'+tong+' mục'].concat(dongQ.length?dongQ:['✓ Duyệt đúng như khai']).join('\n');
  const p={ma:v.ma,ngay:v.ngay,kieu:v.kieu||'ngay',dxId:v.dxId||'',quyet,hoi,chuDe:hoi.length?chuDeTu(hoi[0].k):'',tom,lyTrongTom:true,ly:doi.map(q=>q.ly).filter(Boolean).join(' · ')};
  const moLai={dec:DY.dec,nums:DY.nums,ws:DY.ws,qs:DY.qs,open:DY.open};
  chayNen('luuDuyet',[p],{lam:()=>{
      const Q=D.duyet, luc=lucMay();
      if(v.kieu==='kpi'){const t=Q.traoDoi.find(x=>x.id===v.dxId);if(t)t.ttDeXuat='Đã chốt';}
      else if(v.kieu==='mokhoa'){const t=Q.traoDoi.find(x=>x.id===v.dxId);if(t)t.ttDeXuat=quyet.mk.chon===0?'Chờ kế toán':'Quản lý từ chối';}
      else{const rows=Q.chamCong.filter(r=>r.ma===v.ma&&r.ngay===v.ngay);
        if(hoi.length){rows.forEach(r=>{r.tt='Hỏi lại';r.duyet={hoi:hoi.map(x=>x.k),quyet:Object.assign({},(r.duyet||{}).quyet||{},quyet)}});
          Q.traoDoi.push({id:'tam'+Date.now(),ma:v.ma,ngay:v.ngay,luc:luc,nguoiGui:'Quản lý',noiDung:hoi.map(x=>x.q).join('\n'),loai:'Hỏi',chuDe:p.chuDe||'Giờ làm',anh:[],daDocQL:true});}
        else{rows.forEach(r=>{r.tt=doi.length?'Duyệt 1 phần':'Đã duyệt';r.duyet={tom:p.tom,ly:p.ly,phat:null,quyet:quyet}});
          if(p.ly)Q.traoDoi.push({id:'tam'+Date.now(),ma:v.ma,ngay:v.ngay,luc:luc,nguoiGui:'Quản lý',noiDung:'Duyệt ngày '+dm(v.ngay)+': '+p.ly,loai:'',chuDe:'Giờ làm',anh:[],daDocQL:true});}}
      const ten=v.ten; dongDY();
      if(v.kieu==='mokhoa') baoNhanh(quyet.mk.chon===0?'Đã đồng ý mở khóa · chuyển kế toán':'Đã từ chối mở khóa · shipper nhận lý do');
      else if(hoi.length){DY.tab='ask';baoNhanh('Đã hỏi lại '+ten+' · việc chuyển sang "Đang xử lý"')} else baoNhanh('✓ Đã chốt '+ten+' · '+dm(v.ngay)+(c.pen?' · đề xuất phạt đã gửi sếp':''));
      veHienTai(); demDuyet(); if(laLD())ve()},
    hoan:e=>{if(laLD()){baoNhanh('Chưa lưu được: '+loiGon(e));ve()}if(tab==='duyet'){Object.assign(DY,moLai);DY.err='Chưa lưu được: '+loiGon(e);veHienTai();veDY();$('dyNen').classList.remove('an')}},giuMan:true});
}

/* ---------- App quản lý: khung mục Duyệt + 4 công cụ (theo bản chốt Q1 v6 · Q2 v3 · Q3 v3 · Q4 · Q5 v5) ---------- */
DY.cc='duyet';
const CC_DAU={duyet:['Duyệt',()=>'Quản lý · '+THU_DAY[thu(D.homNay)]+' '+dm(D.homNay)],tin:['Gửi tin · KPI',()=>'Soạn tin · đã gửi · phản hồi (30 ngày)'],
  chua:['Shipper chưa chấm công',()=>tenThang(D.homNay.slice(0,7))+' · tính đến '+dm(D.homNay)],km:['Nhập km tháng',()=>'Quản lý · 3 tháng gần nhất + tháng cũ'],td:['Theo dõi đội ship',()=>'Quản lý · theo tháng, theo người, cả năm'],lich:['Lịch ca',()=>'Xếp ca · đổi ca · đối chiếu thực tế']};
function moCC(k){DY.cc=k;if(tab!=='duyet')chuyenTab('duyet');else{veDuyet();$('tabDuyet').scrollTop=0}}
function dauCC(){
  const d=CC_DAU[DY.cc]; $('hTieuDe').textContent=d[0]; $('hPhu').textContent=d[1]();
  $('hVeDuyet').classList.add('an');
}
function shipperDs(){return D.duyet.nv.filter(n=>n.vaiTro!=='quan_ly'&&n.ma!==D.nv.ma&&!n.ngayNghi)}
function tenNV(ma){const n=D.duyet.nv.find(x=>x.ma===ma);return n?n.ten:ma}
function tkNV(ma,m){
  const Q=D.duyet, bk=[D.chamCong,D.donXa,D.kpi,D.traoDoi,D.km,D.nv];
  try{D.chamCong=Q.chamCong.filter(r=>r.ma===ma);D.donXa=Q.donXa.filter(x=>x.ma===ma);D.kpi=(Q.kpi||[]).filter(k=>k.ma===ma);D.traoDoi=Q.traoDoi.filter(t=>t.ma===ma);
    D.km=(Q.km||[]).filter(k=>k.ma===ma);D.nv=Object.assign({},bk[5],{ngayVao:(Q.nv.find(n=>n.ma===ma)||{}).ngayVao||''});return tk(m)}
  finally{[D.chamCong,D.donXa,D.kpi,D.traoDoi,D.km,D.nv]=bk}
}
function thangChua(){const m=D.homNay.slice(0,7);return +D.homNay.slice(8)<=10?[thangTruoc(m),m]:[m]}
function chuaChamHet(ma,boKhoa){return thangChua().reduce((a,t)=>a.concat(ngayChuaCham(ma,t,boKhoa)),[])}
function ngayChuaCham(ma,m,boKhoa){
  const Q=D.duyet, nv=Q.nv.find(n=>n.ma===ma)||{}, co=new Set(Q.chamCong.filter(r=>r.ma===ma&&r.tt!=='Mở khóa').map(r=>r.ngay)), ds=[];
  if(khoaThang(m)&&!boKhoa) return ds;
  for(let s=m+'-01';s<D.homNay&&s.slice(0,7)===m;s=cong(s,1)){if(!co.has(s)&&!leCua(s)&&!(nv.ngayVao&&s<nv.ngayVao))ds.push(s)}
  return ds;
}
const ICO={duyet:'<path d="M9 11l3 3 8-8"></path><path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9"></path>',lich:'<rect x="3" y="5" width="18" height="16" rx="2"></rect><path d="M3 10h18M8 3v4M16 3v4"></path>',tin:'<path d="M22 2L11 13"></path><path d="M22 2l-7 20-4-9-9-4z"></path>',chua:'<circle cx="12" cy="12" r="9"></circle><path d="M12 7v6M12 16.5v.5"></path>',km:'<path d="M4 20L9 4M20 20L15 4M12 6v2M12 11v2M12 16v2"></path>',td:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"></path><circle cx="12" cy="12" r="3"></circle>'};
function svg(p,w){return `<svg aria-hidden="true" width="${w||22}" height="${w||22}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`}

function menuCC(){const ds=dsViecDuyet(),soChua=shipperDs().filter(n=>chuaChamHet(n.ma).length).length,nDuyet=ds.filter(v=>v.stage==='new').length;
  const CC=[['duyet','Duyệt công',nDuyet,'#2E7D4F','#E8F5ED'],['chua','Chưa chấm',soChua,'#C0392B','#FDECEA']].concat(D.lichCa?[['lich','Lịch ca',LC.soCho(),'#6A4BB0','#F0EBFA']]:[]).concat([['km','Nhập km',soKmMoiQL(),'#0F7C8C','#E4F5F7'],['tin','Gửi tin',soTinMoiQL(),'#2F6FBF','#E8F0FB'],['td','Theo dõi',0,'#C46A10','#FDF1E3']]);
  $('ccBar').innerHTML=`<div style="display:grid;grid-template-columns:repeat(${CC.length},minmax(0,1fr));gap:5px">${CC.map(([k,l,n,c,nen])=>{const on=DY.cc===k;return `<button type="button" onclick="moCC('${k}')" aria-pressed="${on}" style="position:relative;min-height:54px;border-radius:12px;border:${on?'2px solid '+c:'1px solid #E6DACA'};background:${on?nen:'#F8F2EA'};color:${c};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;font:700 10.5px 'Be Vietnam Pro',system-ui,sans-serif;line-height:1.1;cursor:pointer;padding:4px 1px;box-shadow:${on?'none':'0 1px 2px rgba(60,40,20,.06)'}">${svg(ICO[k],19)}<span style="color:${on?c:'#3E2A1C'}">${l}</span>${n?`<span style="position:absolute;top:-6px;right:-3px;min-width:19px;height:19px;border-radius:10px;background:#D93B2B;color:#fff;font-size:10.5px;display:flex;align-items:center;justify-content:center;border:2px solid #FDF9F4;padding:0 3px">${n}</span>`:''}</button>`}).join('')}</div>`}
function veDuyet(){
  if(!D.duyet) return; dauCC(); menuCC();
  if(DY.cc==='lich'){$('noiDuyet').innerHTML=`<div style="padding:12px 12px 16px;display:flex;flex-direction:column;gap:10px">${LC.veO()}</div>`;return}
  if(DY.cc==='tin') return veTin(); if(DY.cc==='chua') return veChua(); if(DY.cc==='km') return veKm(); if(DY.cc==='td') return veTD();
  const ds=dsViecDuyet(), m=D.homNay.slice(0,7), dem=k=>ds.filter(v=>v.stage===k).length;
  const soChua=shipperDs().filter(n=>chuaChamHet(n.ma).length).length;
  const TB=[['new','Chưa xử lý','#A3231A'],['ask','Đang xử lý','#8A4B10'],['done','Đã xử lý','#1F6B3F']];
  let h=`<div style="padding:12px 14px 16px;display:flex;flex-direction:column;gap:10px">`;
  h+=`<div style="display:flex;background:#EADCC8;border-radius:12px;padding:3px;gap:3px">${TB.map(([k,l,c])=>{const on=DY.tab===k;return `<button type="button" onclick="DY.tab='${k}';veDuyet()" aria-pressed="${on}" style="flex:1;min-height:40px;border-radius:10px;border:0;background:${on?'#FFFBF5':'transparent'};color:${on?c:'#5C3A22'};font-size:13px;font-weight:700;cursor:pointer;${on?'box-shadow:0 1px 2px rgba(0,0,0,.08)':''}">${l}${k==='done'?'':' ('+dem(k)+')'}${ds.some(v=>v.stage===k&&v.chuaDoc)?' <span aria-label="có tin mới" style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#D93B2B;vertical-align:middle"></span>':''}</button>`}).join('')}</div>`;
  const ts=thangSau(m);
  h+=`<div style="display:flex;gap:8px;background:#FDE4E1;border:1px solid #F2B8B0;border-radius:12px;padding:9px 12px;font-size:12.5px;line-height:1.45;color:#7F1D1D"><span aria-hidden="true">⏱</span><span><strong>Xử lý xong mọi việc của tháng N chậm nhất 12h ngày 03 tháng N+1.</strong> ${tenThang(m)}: hạn 12h 03/${ts.slice(5)}.</span></div>`;
  const HINT={new:'Việc mới, bạn chưa động vào: duyệt công, xác nhận giờ kế toán hỏi, xin mở khóa, KPI. Hỏi lại thì việc chuyển sang "Đang xử lý".',ask:'Việc đang hỏi lại hoặc chờ shipper phản hồi. Chấm đỏ = shipper vừa trả lời.',done:'Việc bạn đã chốt (tháng này; tháng trước giữ đến hết mùng 10). "Mới nhất" = việc bạn vừa bấm duyệt ở trên cùng. Ngày công của chính bạn do kế toán duyệt.'};
  h+=`<div style="font-size:12.5px;color:#7A6250;line-height:1.45">${HINT[DY.tab]}</div>`;
  const SO=[['day','Theo ngày'],['nv','Theo nhân viên'],['wait',DY.tab==='done'?'Mới nhất':'Chờ lâu nhất']];
  h+=`<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px">${SO.map(([k,l])=>{const on=DY.sort===k;return `<button type="button" onclick="DY.sort='${k}';veDuyet()" aria-pressed="${on}" style="min-height:38px;border-radius:999px;border:1.5px solid ${on?'#3E2216':'#D9C4A8'};background:${on?'#3E2216':'#FFFBF5'};color:${on?'#FBF3E8':'#3E2216'};font-size:12.5px;font-weight:700;cursor:pointer">${l}</button>`}).join('')}</div>`;
  const LO=[['all','Tất cả'],['anh','Đối chiếu ảnh'],['cong','Duyệt công'],['mk','Mở khóa'],['kpi','KPI']], cT=ds.filter(v=>v.stage===DY.tab);
  if(!DY.loai) DY.loai='all';
  h+=`<div style="display:flex;gap:5px;flex-wrap:wrap">${LO.map(([k,l])=>{const n=k==='all'?cT.length:cT.filter(v=>v.loai===k).length,on=DY.loai===k;if(k!=='all'&&!n&&!on)return '';return `<button type="button" onclick="DY.loai='${k}';veDuyet()" aria-pressed="${on}" style="min-height:32px;padding:0 10px;border-radius:8px;border:1.5px solid ${on?'#8A4B10':'#E2D3BF'};background:${on?'#FFF1DC':'#FFFBF5'};color:${on?'#8A4B10':'#5C3A22'};font:700 12px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer">${l}${DY.tab!=='done'||k==='all'?' · '+n:''}</button>`}).join('')}</div>`;
  const trT=thangTruoc(m), moT=(D.duyet.moThang||{})[trT], conTr=ds.filter(v=>v.stage!=='done'&&v.ngay.slice(0,7)===trT).length;
  if(khoaThang(trT)&&conTr){const mo=trong24(moT), xin=(D.duyet.traoDoi||[]).find(t=>t.loai==='Xin mở tháng'&&t.tieuChi===trT&&t.ttDeXuat==='Chờ kế toán');
    h+=mo?`<div style="font-size:12.5px;line-height:1.45;color:#1E4E8C;background:#E3ECF8;border-radius:12px;padding:9px 12px">🔓 Kế toán đã mở ${tenThang(trT).toLowerCase()} đến <b>${lucVN(new Date(new Date(String(moT).replace(' ','T').slice(0,16)+':00+07:00').getTime()+864e5+7*3600e3).toISOString().slice(0,16).replace('T',' '))}</b>, hết giờ tự khóa lại. Làm nốt ${conTr} việc còn dở.</div>`
      :`<div style="display:flex;flex-direction:column;gap:6px;background:#FDE4E1;border:1.5px solid #F2B8B0;border-radius:12px;padding:10px 12px"><span style="font-size:12.5px;line-height:1.45;color:#7F1D1D"><strong>🔒 ${tenThang(trT)} đã khóa sổ (12h 03/${m.slice(5)}) · còn ${conTr} việc chưa xong.</strong> Kế toán chưa thể làm bảng lương khi còn việc dở, và ban lãnh đạo được báo để đánh giá KPI.</span>${xin?'<span class="chip" style="align-self:flex-start;background:#FFE6D5;color:#C2410C">Đã xin mở · chờ kế toán</span>':`<button type="button" class="btn bp sm" onclick="xinMoThang('${trT}',${conTr})">Xin kế toán mở ${tenThang(trT).toLowerCase()} thêm</button>`}</div>`}
  if(DY.sort==='nv') h+=`<select onchange="DY.nv=this.value;veDuyet()" style="min-height:42px;border-radius:10px;border:1px solid #D9C4A8;background:#FFFBF5;font:600 14px 'Be Vietnam Pro',system-ui,sans-serif;padding:0 10px"><option value="">Chọn nhân viên</option>${shipperDs().map(n=>`<option value="${esc(n.ma)}"${DY.nv===n.ma?' selected':''}>${esc(n.ten)}</option>`).join('')}</select>`;
  let L=ds.filter(v=>v.stage===DY.tab&&(DY.loai==='all'||v.loai===DY.loai)); if(DY.sort==='nv'&&DY.nv) L=L.filter(v=>v.ma===DY.nv);
  let nhom;
  if(DY.sort==='day'){const ng=[...new Set(L.map(v=>v.ngay))].sort().reverse();nhom=ng.map(s=>({t:thuDai(s)+(s===D.homNay?' · hôm nay':''),L:L.filter(v=>v.ngay===s).sort((a,b)=>b.age-a.age)}))}
  else if(DY.sort==='nv'){const ns=D.duyet.nv.map(n=>n.ma).filter(x=>L.some(v=>v.ma===x));nhom=ns.map(x=>({t:tenNV(x),L:L.filter(v=>v.ma===x).sort((a,b)=>a.ngay<b.ngay?1:-1)}))}
  else nhom=[{t:'',L:L.slice().sort((a,b)=>DY.tab==='done'?(a.ngay<b.ngay?1:-1):b.age-a.age)}];
  const dauNhom=(t,n)=>`<div style="display:flex;align-items:center;gap:8px;margin-top:2px"><strong style="font-size:13.5px;white-space:nowrap">${esc(t)}</strong><span style="flex:1;height:1px;background:#D9C4A8"></span><span style="font-size:12px;color:#7A6250;white-space:nowrap">${n} việc</span></div>`;
  const thangs=[...new Set(L.map(v=>v.ngay.slice(0,7)))].sort().reverse(), cur=m;
  const veNhom=LL=>{let ng;if(DY.sort==='day'){ng=[...new Set(LL.map(v=>v.ngay))].sort().reverse().map(s=>({t:thuDai(s)+(s===D.homNay?' · hôm nay':''),L:LL.filter(v=>v.ngay===s).sort((a,b)=>b.age-a.age)}))}
    else if(DY.sort==='nv'){ng=D.duyet.nv.map(n=>n.ma).filter(x=>LL.some(v=>v.ma===x)).map(x=>({t:tenNV(x),L:LL.filter(v=>v.ma===x).sort((a,b)=>a.ngay<b.ngay?1:-1)}))}
    else ng=[{t:'',L:LL.slice().sort((a,b)=>DY.tab==='done'?((b.lucXL||b.ngay)>(a.lucXL||a.ngay)?1:-1):b.age-a.age)}];
    return ng.map(g=>(g.t?dauNhom(g.t,g.L.length):'')+g.L.map(theDuyet).join('')).join('')};
  DY.moT=DY.moT||{};
  const khoiThang=t=>{const LL=L.filter(v=>v.ngay.slice(0,7)===t), mo=DY.moT[t]!=null?DY.moT[t]:DY.tab!=='done', han='12h 03/'+thangSau(t).slice(5);
    const vien=DY.tab==='done'?'#D9C4A8':'#F2B8B0';
    return `<div style="display:flex;flex-direction:column;border:1.5px solid ${vien};border-radius:14px;overflow:hidden;background:${DY.tab==='done'?'#F6EEE2':'#FFF6F4'}"><button type="button" onclick="DY.moT['${t}']=${!mo};veDuyet()" aria-expanded="${mo}" style="display:flex;align-items:center;gap:8px;min-height:46px;padding:0 12px;border-radius:0;border:0;${mo?'border-bottom:1.5px solid '+vien+';':''}background:${DY.tab==='done'?'#EADCC8':'#FDE4E1'};color:${DY.tab==='done'?'#3E2216':'#7F1D1D'};font:700 13.5px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer;text-align:left"><span style="flex:1">${tenThang(t)} · ${LL.length} việc ${DY.tab==='done'?'đã xử lý'+(khoaThang(t)?' · đã khóa sổ':''):'còn dở · hạn '+han}</span><span aria-hidden="true">${mo?'▴':'▾'}</span></button>${mo?`<div style="display:flex;flex-direction:column;gap:10px;padding:10px 8px">${veNhom(LL)}</div>`:''}</div>`};
  h+=L.length?(DY.tab==='done'?(thangs.indexOf(cur)>=0?veNhom(L.filter(v=>v.ngay.slice(0,7)===cur)):'')+thangs.filter(t=>t!==cur).map(khoiThang).join('')
      :thangs.filter(t=>t!==cur).map(khoiThang).join('')+(thangs.indexOf(cur)>=0?(thangs.length>1?dauNhom(tenThang(cur)+' · tháng này',L.filter(v=>v.ngay.slice(0,7)===cur).length):'')+veNhom(L.filter(v=>v.ngay.slice(0,7)===cur)):''))
    :`<div class="card" style="text-align:center;color:#7A6250;font-size:13.5px;padding:24px">${DY.tab==='new'?'✓ Không còn việc chưa xử lý':DY.tab==='ask'?'Không có việc đang xử lý':'Chưa có việc đã xử lý'}</div>`;
  h+=`</div>`;
  $('noiDuyet').innerHTML=h;
}
function theDuyet(v){const h0=theDuyet0(v),t=v.ngay.slice(0,7);
  if(v.stage!=='done'&&khoaThang(t)&&!trong24((D.duyet.moThang||{})[t])) return h0.replace(/onclick="(moDY|moXN)\('[^']*'\)"/g,'disabled title="Tháng đã khóa sổ"').replace(/>(Xem &amp; duyệt|Xem & duyệt|Xác nhận giờ|Mở & quyết)</g,'>🔒 Đã khóa sổ<');
  return h0}
function theDuyet0(v){
  if(v.kieu==='xacnhan') return theXN(v);
  const phu=`${THU[thu(v.ngay)]} ${dm(v.ngay)}${v.rows.length?' · '+tomCa(v.rows):''}`;
  const dau=`<div style="display:flex;align-items:flex-start;gap:8px"><div style="flex:1;min-width:0"><strong style="font-size:15px">${esc(v.ten)}</strong><div style="font-size:12px;color:#7A6250">${phu}</div></div>${chipTuoi(v)}</div>`;
  if(v.stage==='new'){const kt=ktCua(v.rows), qh=v.age>=48;
    return `<div class="card" style="gap:7px;padding:12px;border:1.5px solid ${qh?'#F2B8B0':'#E8D9C5'};border-left:4px solid ${qh?'#D93B2B':'#C9AE8C'}">${dau}
      ${v.tags.length?`<div style="display:flex;flex-wrap:wrap;gap:5px">${v.tags.join('')}</div>`:''}
      ${v.chuaDoc?`<a onclick="moQC('${esc(v.ma)}','${v.ngay}')" style="font-size:12.5px;font-weight:700;color:#A3231A;display:inline-flex;align-items:center;gap:6px"><span style="width:8px;height:8px;border-radius:50%;background:#D93B2B"></span>Shipper có tin nhắn · mở trao đổi</a>`:''}
      <div style="display:flex;align-items:center;gap:8px"><span style="flex:1;font-size:12.5px;color:#7A6250">Kế toán: <strong style="color:${kt[1]}">${kt[0]}</strong></span><button type="button" onclick="moDY('${esc(v.id)}')" style="min-height:40px;padding:0 16px;border-radius:10px;border:0;background:#3E2216;color:#FBF3E8;font:700 13.5px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer">Xem & duyệt</button></div></div>`}
  if(v.stage==='ask'){const tl=!!v.rep, tn=esc(String(v.ten).split(' ').pop());
    return `<div class="card" style="gap:7px;padding:12px;border:1.5px solid ${tl?'#F0C98A':'#E8D9C5'};border-left:4px solid #C27A1E">${dau}
      <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">${chip(esc(String(v.chuDe||'Hỏi lại').toUpperCase()),TOPIC[v.chuDe]||'vang')}<strong style="font-size:13px">${esc(v.kieu==='kpi'?v.tieuDe:v.khoi.map(b=>b.ten).join(', '))}</strong></div>
      ${v.q?`<div style="font-size:12.5px;line-height:1.45"><span style="color:#7A6250">Bạn:</span> ${esc(v.q)}</div>`:''}
      ${tl?`<div style="background:#FFF8EE;border:1px solid #F0C98A;border-radius:10px;padding:7px 10px;font-size:12.5px;line-height:1.45"><strong style="color:#8A4B10;display:inline-flex;align-items:center;gap:5px"><span style="width:7px;height:7px;border-radius:50%;background:#D93B2B"></span>${tn} trả lời · ${chuGioTruoc(gioTu(v.repLuc))}:</strong> ${esc(v.rep)}</div>`
        :`<div style="font-size:12px;font-weight:600;color:#8A4B10">${DY.nhac[v.id]?'Đã nhắc lại shipper vừa xong':v.kieu==='kpi'?esc(v.cho||'Shipper đã phản hồi'):'Đã hỏi '+chuGioTruoc(v.age)+' · chưa trả lời'}</div>`}
      <div style="display:flex;gap:6px"><button type="button" onclick="moQC('${esc(v.ma)}','${v.ngay}')" aria-label="Mở trao đổi" style="flex:1;white-space:nowrap;min-height:40px;padding:0 6px;border-radius:10px;border:1.5px solid #D9C4A8;background:#FFFBF5;color:#3E2216;font:700 13px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer">💬 Trao đổi</button>${tl?'':`<button type="button" onclick="nhacSP('${esc(v.id)}')"${DY.nhac[v.id]?' disabled':''} style="flex:1;white-space:nowrap;min-height:40px;padding:0 6px;border-radius:10px;border:1.5px solid #3E2216;background:#FFFBF5;color:#3E2216;font:700 13px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer;opacity:${DY.nhac[v.id]?.5:1}">${DY.nhac[v.id]?'Đã nhắc':'Nhắc lại'}</button>`}<button type="button" onclick="moDY('${esc(v.id)}')" style="flex:1;white-space:nowrap;min-height:40px;padding:0 6px;border-radius:10px;border:0;background:#3E2216;color:#FBF3E8;font:700 13px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer">Quyết định</button></div></div>`}
  const part=v.rows.some(r=>r.tt==='Duyệt 1 phần'), dy=v.dy||{};
  return `<div class="card" style="gap:5px;padding:12px;border-left:4px solid ${part?'#C2410C':'#2E8B57'}">
    <div style="display:flex;align-items:flex-start;gap:8px"><div style="flex:1;min-width:0"><strong style="font-size:14.5px">${esc(v.ten)}</strong><div style="font-size:12px;color:#7A6250">${phu}</div></div><span class="chip" style="background:${part?'#FFE6D5':'#DDF1E4'};color:${part?'#C2410C':'#1F6B3F'}">${part?'Điều chỉnh':'✓ Đã duyệt'}</span></div>
    <div style="font-size:12.5px;color:#2B1A10;white-space:pre-line;line-height:1.5">${esc(dy.tom||tomDaDuyet(v))}</div>
    ${dy.ly?`<div style="font-size:12px;color:#7A6250">Lý do đã gửi: ${esc(dy.ly)}</div>`:''}
    ${dy.phat?`<div style="font-size:12px;font-weight:600;color:#1E4E8C">Đề xuất phạt ${dy.phat.so?tien(dy.phat.so):'miễn'} · chờ sếp quyết</div>`:''}
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">${v.chuaDoc?`<a onclick="moQC('${esc(v.ma)}','${v.ngay}')" style="flex:1;font-size:12.5px;font-weight:700;color:#A3231A;display:inline-flex;align-items:center;gap:6px"><span style="width:8px;height:8px;border-radius:50%;background:#D93B2B"></span>${esc(String(v.ten).split(' ').pop())} vừa nhắn · mở trao đổi</a>`:`<a onclick="moQC('${esc(v.ma)}','${v.ngay}')" style="flex:1;font-size:12.5px;font-weight:700">💬 Xem trao đổi & kết quả duyệt</a>`}
    ${(D.duyet.traoDoi||[]).some(t=>t.loai==='Xin mở khóa'&&t.ma===v.ma&&t.ngay===v.ngay&&/^Chờ/.test(t.ttDeXuat))?'<span class="chip" style="background:#FFE6D5;color:#C2410C">🔓 Chờ kế toán mở lại</span>':`<button type="button" onclick="xinMoLaiQL('${esc(v.ma)}','${v.ngay}')" style="min-height:32px;padding:0 10px;border-radius:999px;border:1px solid #D9C4A8;background:#FFFBF5;color:#5C3A22;font:600 12px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer">🔓 Duyệt nhầm? Xin mở lại</button>`}</div></div>`;
}

function theXN(v){
  const ca=v.rows.filter(r=>chuCa(r).length),ng=v.rows.filter(r=>!laNghi(r)&&!chuCa(r).length),ot=ca.reduce((a,r)=>a+(r.ot||0),0),mu=ca.reduce((a,r)=>a+(r.muon||0),0),thieu=/Thiếu ảnh/.test(v.kt);
  const ktTxt=String(v.kt).replace(/^Hỏi QL · /,'').replace(/ · QL đang hỏi shipper$/,'');
  const ghi=[...new Set(v.rows.map(r=>r.ghiChu).filter(String))].join(' · '), qa=(v.rows.find(r=>/^Quên ảnh/.test(r.kt||''))||{}).kt;
  return `<div class="card" style="gap:7px;padding:12px;border:1.5px solid #F0B48A;border-left:4px solid #C2410C">
    <div style="display:flex;align-items:flex-start;gap:8px"><div style="flex:1;min-width:0"><strong style="font-size:15px">${esc(v.ten)}</strong><div style="font-size:12px;color:#7A6250">${THU[thu(v.ngay)]} ${dm(v.ngay)}</div></div>${chipTuoi(v)}</div>
    <div>${chip(thieu?'🧾 Thiếu ảnh':'🧾 Lệch giờ ảnh','do')}</div>
    <div style="font-size:12.5px;line-height:1.5"><span style="color:#7A6250">Shipper khai:</span> <strong>${tomCa(v.rows)||'—'}</strong>${mu?' · muộn '+mu+'p':''}${ot?' · OT '+ot+'p':''}${ghi?'<br><span style="color:#7A6250">Ghi chú:</span> '+esc(ghi):''}</div>
    <div style="font-size:12.5px;line-height:1.5;background:#FFF3EA;border-radius:9px;padding:6px 9px;color:#8A3B0C"><strong>Kế toán:</strong> ${esc(ktTxt)}</div>
    ${v.stage==='ask'?(v.rep?`<div style="font-size:12.5px;background:#FFF8EE;border:1px solid #F0C98A;border-radius:9px;padding:6px 9px"><strong style="color:#8A4B10">Shipper trả lời:</strong> ${esc(v.rep)}</div>`:`<div style="font-size:12px;font-weight:600;color:#8A4B10">Bạn đã hỏi shipper · chờ trả lời</div>`):''}
    <div style="display:flex;gap:6px"><button type="button" onclick="moQC('${esc(v.ma)}','${v.ngay}')" style="flex:1;min-height:40px;border-radius:10px;border:1.5px solid #D9C4A8;background:#FFFBF5;color:#3E2216;font:700 13px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer">💬 Trao đổi</button><button type="button" onclick="moXN('${esc(v.id)}')" style="flex:2;min-height:40px;border-radius:10px;border:0;background:#3E2216;color:#FBF3E8;font:700 13.5px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer">Xác nhận giờ</button></div></div>`;
}
let XN={};
function moXN(id){const v=dsViecDuyet().find(x=>x.id===id);if(!v)return;const ca=v.rows.filter(r=>chuCa(r).length);
  XN={id,v,chon:'',vao:(ca[0]||v.rows[0]||{}).vao||'',ra:(ca[ca.length-1]||v.rows[0]||{}).ra||'',ly:'',loi:''};veXN();$('xmNen').classList.remove('an')}
function gioAnhKT(kt){const m=String(kt).match(/ảnh ((?:Ca [ABC+ ]+|Ngoài ca): [\s\S]*ra \d{1,2}:\d{2})/);if(m)return m[1];const a=(String(kt).match(/vào (\d{1,2}:\d{2})/)||[])[1],r=(String(kt).match(/ra (\d{1,2}:\d{2})/)||[])[1];return [a?'vào '+a:'',r?'ra '+r:''].filter(String).join(' · ')}
function veXN(){const v=XN.v,kt=String(v.kt),gAnh=gioAnhKT(kt),coAnh=!!gAnh;
  const op=[['khai','Đúng giờ shipper khai','Kế toán sẽ khớp ảnh, ngày công giữ nguyên.'],coAnh?['anh','Theo giờ ảnh kế toán ghi: '+gAnh,'Ngày công trả về shipper sửa theo giờ này rồi gửi lại.']:null,['khac','Giờ khác (bạn nhập)','Ngày công trả về shipper sửa theo giờ bạn chốt.'],['hoi','Hỏi lại shipper','Trao đổi xong thì quay lại chốt giờ.']].filter(Boolean);
  $('xmNoi').innerHTML=`<div style="display:flex;align-items:center;gap:8px"><strong style="flex:1;font-size:17px">Xác nhận giờ · ${esc(v.ten)} · ${dm(v.ngay)}</strong><button type="button" onclick="$('xmNen').classList.add('an')" aria-label="Đóng" style="width:36px;height:36px;border-radius:50%;border:0;background:#F1E6D7;cursor:pointer">✕</button></div>
    <div style="font-size:13px;line-height:1.5"><span style="color:#7A6250">Shipper khai:</span> <strong>${tomCa(v.rows)}</strong><br><span style="color:#7A6250">Kế toán:</span> <strong style="color:#C2410C">${esc(kt.replace(/^Hỏi QL · /,'').replace(/ · QL đang hỏi shipper$/,''))}</strong></div>
    ${op.map(([k,l,g])=>`<button type="button" onclick="XN.chon='${k}';XN.loi='';veXN()" aria-pressed="${XN.chon===k}" style="display:flex;flex-direction:column;align-items:flex-start;gap:2px;text-align:left;padding:9px 12px;border-radius:11px;border:1.5px solid ${XN.chon===k?'#3E2216':'#E2D3BF'};background:${XN.chon===k?'#F4ECE2':'#FFFBF5'};font-family:inherit;cursor:pointer"><strong style="font-size:13.5px;color:#2B1A10">${XN.chon===k?'● ':'○ '}${esc(l)}</strong><span style="font-size:11.5px;color:#7A6250">${g}</span></button>`).join('')}
    ${XN.chon==='khac'?`<div style="display:flex;gap:10px;align-items:center;font-size:13px"><label style="display:flex;align-items:center;gap:5px">Vào <input type="time" value="${esc(XN.vao)}" onchange="XN.vao=this.value" class="o-txt" style="min-height:38px;width:112px"></label><label style="display:flex;align-items:center;gap:5px">Ra <input type="time" value="${esc(XN.ra)}" onchange="XN.ra=this.value" class="o-txt" style="min-height:38px;width:112px"></label></div>`:''}
    ${XN.chon?`<textarea rows="2" oninput="XN.ly=this.value" placeholder="${XN.chon==='hoi'?'Câu hỏi cho shipper (bắt buộc)':'Ghi chú (không bắt buộc), VD: đã gọi xác nhận, vào đúng 07:00'}" style="border-radius:10px;border:1.5px solid #D9C4A8;padding:8px 10px;font:14px 'Be Vietnam Pro',system-ui,sans-serif">${esc(XN.ly)}</textarea>`:''}
    ${XN.loi?`<div style="font-size:13px;font-weight:600;color:#B3261E">${XN.loi}</div>`:''}
    <button type="button" class="btn bp" onclick="guiXN()"${XN.chon?'':' disabled style="opacity:.5"'}>Gửi</button>`}
function guiXN(){const v=XN.v,c=XN.chon,ly=String(XN.ly||'').trim();if(!c)return;
  if(c==='hoi'&&!ly){XN.loi='Ghi câu hỏi cho shipper.';veXN();return}
  if(c==='khac'&&!XN.vao&&!XN.ra){XN.loi='Nhập giờ chốt.';veXN();return}
  const kq={chon:c,vao:XN.vao,ra:XN.ra,ly},rows=D.duyet.chamCong.filter(r=>r.ma===v.ma&&r.ngay===v.ngay),cu=rows.map(r=>[r,r.kt,r.tt]);
  $('xmNen').classList.add('an');
  chayNen('xacNhanGioQL',[v.ma,v.ngay,kq],{lam:()=>{const kt=String(v.kt),gAnh=gioAnhKT(kt);
      if(c==='hoi'){rows.forEach(r=>r.kt=kt.replace(/ · QL đang hỏi shipper$/,'')+' · QL đang hỏi shipper');D.duyet.traoDoi.push({id:'tam'+Date.now(),ma:v.ma,ngay:v.ngay,luc:lucMay(),nguoiGui:'Quản lý',noiDung:ly,loai:'Hỏi',chuDe:'Giờ làm',anh:[],daDocQL:true})}
      else if(c==='khai')rows.forEach(r=>{r.kt='QL xác nhận giờ khai'+(ly?': '+ly:'');r.ktLuc=lucMay()});
      else{const g=c==='anh'?gAnh:[XN.vao?'vào '+XN.vao:'',XN.ra?'ra '+XN.ra:''].filter(String).join(' · ');rows.forEach(r=>{r.tt='Mở khóa';r.kt='Giờ chốt QL: '+g;r.duyet=null;r.otDuyet=null})}
      baoNhanh(c==='hoi'?'Đã hỏi shipper':c==='khai'?'✓ Đã xác nhận giờ khai · kế toán sẽ khớp ảnh':'✓ Đã chốt giờ · ngày công trả về shipper sửa');veHienTai();demDuyet()},
    hoan:e=>{cu.forEach(([r,k,t])=>{r.kt=k;r.tt=t});baoNhanh('Chưa lưu được: '+loiGon(e));veHienTai()},giuMan:true})}
function xinMoThang(t,n){
  $('xmNoi').innerHTML=`<div style="display:flex;align-items:center;gap:8px"><strong style="flex:1;font-size:17px">🔓 Xin kế toán mở ${tenThang(t).toLowerCase()}</strong><button type="button" onclick="$('xmNen').classList.add('an')" aria-label="Đóng" style="width:36px;height:36px;border-radius:50%;border:0;background:#F1E6D7;cursor:pointer">✕</button></div>
    <div style="font-size:12.5px;line-height:1.5;color:#7A6250">Kế toán đồng ý sẽ mở thêm <strong>24, 12 hoặc 6 giờ</strong> để làm nốt việc của ${tenThang(t).toLowerCase()}. Hết 24 giờ tự khóa lại.</div>
    <textarea id="xmtO" rows="3" style="border-radius:10px;border:1.5px solid #D9C4A8;padding:8px 10px;font:14px 'Be Vietnam Pro',system-ui,sans-serif">Còn ${n} việc chưa xử lý xong</textarea>
    <button type="button" class="btn bp" onclick="guiXinMoThang('${t}')">Gửi kế toán</button>`;
  $('xmNen').classList.remove('an')}
function guiXinMoThang(t){const ly=(($('xmtO')||{}).value||'').trim();if(ly.length<5)return baoNhanh('Ghi rõ lý do');$('xmNen').classList.add('an');
  chayNen('guiXinMoThangQL',[t,ly],{lam:()=>{D.duyet.traoDoi.push({id:'tam'+Date.now(),ma:D.nv.ma,ngay:t+'-01',luc:lucMay(),nguoiGui:'Quản lý',noiDung:ly,loai:'Xin mở tháng',tieuChi:t,ttDeXuat:'Chờ kế toán',anh:[]});baoNhanh('Đã xin kế toán mở '+tenThang(t).toLowerCase());veHienTai()},hoan:e=>{baoNhanh('Chưa gửi được: '+loiGon(e))},giuMan:true})}
/* ===== Gửi tin · KPI ===== */
let GT={anhR:{},anhCho:'',tab:'soan',tp:'tru',to:{},ngay:'',tc:'Ý thức',pt:2,nd:'',anh:[],err:'',fl:'all',mo:null,dr:{},daXem:{}};
const GT_TG={tru:['TRỪ ĐIỂM KPI','#FDE4E1','#A3231A','#D93B2B'],cong:['CỘNG ĐIỂM KPI','#DDF1E4','#1F6B3F','#2E8B57'],nhac:['NHẮC NHỞ','#FFF1DC','#8A4B10','#C27A1E'],khen:['LỜI KHEN','#DDF1E4','#1F6B3F','#2E8B57'],chung:['THÔNG BÁO CHUNG','#F1E6D7','#5C3A22','#9C8A78']};
const GT_MA={NHẮC:'nhac',KHEN:'khen',CHUNG:'chung','THÔNG BÁO CHUNG':'chung'};
function nutGT(on,l,f,mau){const m=mau||['#3E2216','#F4ECE2','#2B1A10'];return `<button type="button" onclick="${f}" aria-pressed="${on}" style="min-height:40px;padding:0 12px;border-radius:10px;border:1.5px solid ${on?m[0]:'#D9C4A8'};background:${on?m[1]:'#FFFBF5'};color:${on?m[2]:'#2B1A10'};font:${on?700:600} 13px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer">${l}</button>`}
function phanDoan(ds,cur,f){return `<div style="display:flex;background:#EADCC8;border-radius:12px;padding:3px;gap:3px">${ds.map(([k,l])=>{const on=cur===k;return `<button type="button" onclick="${f}('${k}')" aria-pressed="${on}" style="flex:1;min-height:38px;border-radius:10px;border:0;background:${on?'#FFFBF5':'transparent'};color:${on?'#3E2216':'#5C3A22'};font-size:13px;font-weight:700;cursor:pointer">${l}</button>`}).join('')}</div>`}
function gtSet(o){Object.assign(GT,o);veTin()}
function veTin(){
  if(!GT.ngay) GT.ngay=D.homNay;
  if(GT.tab==='rep') GT.tab='gui';
  const nRep=dsGuiTatCa().filter(t=>t._moi).length, nHT=htMoi();
  if(GT.tab==='ht'&&HT.mo){$('noiDuyet').innerHTML=htThread();return}
  let h=`<div style="padding:12px 14px 16px;display:flex;flex-direction:column;gap:12px">`+phanDoan([['soan','Soạn tin'],['ht','Hội thoại'+(nHT?' · '+nHT:'')],['gui','Đã gửi'+(nRep?' · '+nRep+' mới':'')]],GT.tab,"(k=>{HT.mo='';gtSet({tab:k})})");
  if(GT.tab==='soan') h+=soanTin(); else if(GT.tab==='ht') h+=htList(); else h+=dsTinGui(GT.tab);
  $('noiDuyet').innerHTML=h+'</div>';
}
function soanTin(){
  const KPI=GT.tp==='tru'||GT.tp==='cong', chung=GT.tp==='chung', TG=GT_TG[GT.tp], ds=shipperDs();
  const HINT={tru:'Gắn vào ngày xảy ra. Shipper có 72 giờ để đồng ý hoặc phản hồi.',cong:'Gắn vào ngày. Ghi vào bảng KPI tháng, không cần shipper xác nhận.',nhac:'Hiện ở thẻ "Nhắc riêng" trên trang chủ shipper. Bạn thấy ai đã đọc.',khen:'Hiện ở thẻ "Lời khen" trên trang chủ shipper. Bạn thấy ai đã đọc.',chung:'Hiện ở mục Thông báo nhanh của mọi shipper.'};
  const TOP=[['tru','Trừ điểm KPI'],['cong','Cộng điểm KPI'],['nhac','Nhắc nhở'],['khen','Khen'],['chung','Thông báo chung']].filter(x=>D.nv.vaiTro!=='lanh_dao'||['nhac','khen','chung'].indexOf(x[0])>=0);
  const khoi=(t,b)=>`<div class="card" style="gap:8px"><strong style="font-size:13.5px">${t}</strong>${b}</div>`;
  let h=khoi('1. Chủ đề',`<div style="display:flex;flex-wrap:wrap;gap:6px">${TOP.map(([k,l])=>nutGT(GT.tp===k,l,`gtSet({tp:'${k}',to:${k==='tru'||k==='cong'?'{}':'GT.to'},err:'',tc:'${k==='cong'?'Hỗ trợ quán':'Ý thức'}',pt:2})`,[GT_TG[k][3],GT_TG[k][1],GT_TG[k][2]])).join('')}</div><div style="font-size:12px;color:#7A6250">${HINT[GT.tp]}</div>`);
  const dsGui=chung||KPI?ds.concat([{ma:D.nv.ma,ten:chung?'Bạn':'Bạn (tự nhận)'}]):ds;
  const tenG=n=>{const w=String(n.ten).trim().split(/\s+/),c=w.slice(-1)[0];return dsGui.filter(x=>String(x.ten).trim().split(/\s+/).slice(-1)[0]===c).length>1?w.slice(-2).join(' '):c};
  h+=khoi('2. Gửi cho',`<div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px">${dsGui.map(n=>{const on=chung||!!GT.to[n.ma],ql=n.ma===D.nv.ma&&!chung,f=chung?'':`gtSet({to:${KPI?`{'${n.ma}':!GT.to['${n.ma}']}`:`Object.assign({},GT.to,{'${n.ma}':!GT.to['${n.ma}']})`},err:''})`;
    return `<button type="button" onclick="${f}" aria-pressed="${on}" title="${esc(n.ten)}" style="min-height:34px;padding:0 4px;border-radius:8px;border:1.5px solid ${on?(ql?'#1E4E8C':'#3E2216'):'#D9C4A8'};background:${on?(ql?'#E3ECF8':'#F4ECE2'):'#FFFBF5'};color:${ql?'#1E4E8C':'#2B1A10'};font:${on?700:600} 12px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${on?'✓ ':''}${esc(ql?'Bạn':tenG(n))}</button>`}).join('')}</div>
    ${!KPI&&!chung?(shipperDs().every(n=>GT.to[n.ma])?`<a onclick="gtSet({to:{}})" style="font-size:12.5px;font-weight:600">Bỏ chọn tất cả</a>`:`<a onclick="gtSet({to:Object.fromEntries(shipperDs().map(n=>[n.ma,true]))})" style="font-size:12.5px;font-weight:600">Chọn tất cả</a>`):''}<div style="font-size:12px;color:#7A6250">${GT.to[D.nv.ma]&&KPI?'<strong style="color:#1E4E8C">Tự nhận '+(GT.tp==='tru'?'trừ':'cộng')+' điểm:</strong> không cần chờ 72 giờ. Tin chuyển thẳng <strong>kế toán duyệt</strong> (kế toán đồng ý, điều chỉnh hoặc không duyệt).':KPI?'Trừ / cộng điểm KPI: chọn 1 người, gắn vào 1 ngày. Gửi cho shipper thì hai bên trao đổi; tự nhận thì kế toán duyệt.':chung?'Thông báo chung gửi tất cả shipper và cả bạn (để bạn cũng đọc được).':'Chọn được nhiều người.'}</div>`);
  if(KPI){
    const ngay=[];for(let i=0;i<10;i++){const s=cong(D.homNay,-i);if(!khoaThang(s.slice(0,7)))ngay.push(s)}
    const CR=GT.tp==='cong'?['Hỗ trợ quán','Tiến độ','Chất lượng','Ý thức']:['Tiến độ','Chất lượng','Ý thức'];
    h+=khoi('3. Ngày, tiêu chí & số điểm',`<div style="display:flex;gap:10px;align-items:flex-end"><label style="flex:1;display:flex;flex-direction:column;gap:4px;font-size:12.5px;color:#5C3A22">Ngày xảy ra<select onchange="GT.ngay=this.value;veTin()" style="min-height:44px;border-radius:10px;border:1px solid #D9C4A8;background:#FFFBF5;font:600 15px 'Be Vietnam Pro',system-ui,sans-serif;padding:0 10px">${ngay.map(s=>`<option value="${s}"${GT.ngay===s?' selected':''}>${dm(s)} · ${THU[thu(s)]}</option>`).join('')}</select></label>
      <div style="display:flex;flex-direction:column;gap:4px;font-size:12.5px;color:#5C3A22">Số điểm<div style="display:flex;align-items:center;gap:8px"><button type="button" onclick="gtSet({pt:Math.max(1,GT.pt-1)})" aria-label="Bớt 1 điểm" style="width:44px;height:44px;border-radius:10px;border:1px solid #D9C4A8;background:#FFFBF5;font-size:20px;cursor:pointer">−</button><strong style="min-width:34px;text-align:center;font-size:20px;color:${GT.tp==='tru'?'#A3231A':'#1F6B3F'}">${GT.tp==='tru'?'−':'+'}${GT.pt}</strong><button type="button" onclick="gtSet({pt:Math.min(10,GT.pt+1)})" aria-label="Thêm 1 điểm" style="width:44px;height:44px;border-radius:10px;border:1px solid #D9C4A8;background:#FFFBF5;font-size:20px;cursor:pointer">+</button></div></div></div>
      <div style="display:flex;flex-wrap:wrap;gap:6px">${CR.map(c=>nutGT(GT.tc===c,c,`gtSet({tc:'${c}'})`)).join('')}</div><div style="font-size:12px;color:#7A6250">Đúng giờ do hệ thống tự tính, không trừ tay. Năng suất tính từ km cuối tháng.</div>`);
  }
  h+=khoi((KPI?'4. ':'3. ')+(GT.tp==='tru'?'Lý do trừ điểm':GT.tp==='cong'?'Lý do cộng điểm':'Nội dung'),thanhDD('gtNd')+`<textarea id="gtNd" rows="3" oninput="GT.nd=this.value;$('gtXem').innerHTML=fmtTin(this.value.trim())||'${KPI?'Lý do bạn ghi sẽ hiện ở đây.':'Nội dung bạn viết sẽ hiện ở đây.'}'" placeholder="${GT.tp==='tru'?'VD: Để balo trên ghế khách khi giao đơn Fengca':GT.tp==='khen'?'VD: Cảm ơn em hỗ trợ đơn sỉ cuối tuần':'Viết nội dung…'}" style="border-radius:10px;border:1px solid #D9C4A8;padding:10px 12px;font:400 14px 'Be Vietnam Pro',system-ui,sans-serif;resize:vertical">${esc(GT.nd)}</textarea>
    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">${GT.anh.map((a,i)=>`<div style="position:relative"><img src="${a}" alt="Ảnh ${i+1}" style="width:56px;height:56px;object-fit:cover;border-radius:8px;border:1px solid #D9C4A8"><button type="button" onclick="GT.anh.splice(${i},1);veTin()" aria-label="Bỏ ảnh" style="position:absolute;top:-6px;right:-6px;width:22px;height:22px;border-radius:50%;border:2px solid #FFFBF5;background:#2B1A10;color:#fff;font-size:10px;cursor:pointer">✕</button></div>`).join('')}
    ${GT.anh.length<3?`<button type="button" onclick="$('chonAnhGT').click()" style="min-height:38px;padding:0 12px;border-radius:10px;border:1.5px dashed #C9AE8C;background:#FFFBF5;color:#8A4B10;font:600 13px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer">+ Đính kèm ảnh (tối đa 3)</button>`:''}</div>`);
  const tuNhan=KPI&&GT.to[D.nv.ma];
  const ten=chung?'Tất cả '+(shipperDs().length+1)+' người (gồm bạn)':tuNhan?'Bạn · kế toán xác nhận':shipperDs().filter(n=>GT.to[n.ma]).map(n=>n.ten).join(', ')||'(chưa chọn người nhận)';
  const pvT=KPI?GT.tc+' '+(GT.tp==='tru'?'−':'+')+GT.pt+' điểm · ngày '+dm(GT.ngay):GT.tp==='khen'?'Lời khen':GT.tp==='nhac'?'Nhắc nhở':'Thông báo';
  const pvF=tuNhan?'Tự nhận · chờ kế toán duyệt':GT.tp==='tru'?'Nút: Đồng ý · Phản hồi · còn 72 giờ':GT.tp==='cong'?'Ghi vào KPI '+tenThang(GT.ngay.slice(0,7)).toLowerCase():chung?'Mọi shipper đều thấy':'Nút: Đã đọc · Trả lời';
  h+=`<div style="display:flex;flex-direction:column;gap:6px"><strong style="font-size:13px;color:#5C3A22">Shipper sẽ thấy <span style="font-weight:400">· ${esc(ten)}</span></strong>
    <div style="background:#FFFBF5;border:1.5px solid #E8D9C5;border-left:5px solid ${TG[3]};border-radius:14px;padding:10px 12px;display:flex;flex-direction:column;gap:4px"><div style="display:flex;align-items:center"><span class="chip" style="background:${TG[1]};color:${TG[2]}">${TG[0]}</span><span style="margin-left:auto;font-size:11.5px;color:#7A6250">${tenGuiToi()} · vừa xong</span></div><strong style="font-size:14.5px">${esc(pvT)}</strong><span id="gtXem" style="font-size:13.5px;line-height:1.5">${fmtTin(GT.nd.trim())||(KPI?'Lý do bạn ghi sẽ hiện ở đây.':'Nội dung bạn viết sẽ hiện ở đây.')}</span><span style="font-size:12px;color:#7A6250">${pvF}</span></div></div>`;
  if(GT.err) h+=`<div style="font-size:13px;font-weight:600;color:#B3261E">${GT.err}</div>`;
  h+=`<button type="button" class="btn bp" onclick="guiTinQL()" style="min-height:50px;gap:8px">${svg(ICO.tin,18)} Gửi</button>`;
  return h;
}
async function themAnhGT(files){const ds=GT.anhCho?(GT.anhR[GT.anhCho]=GT.anhR[GT.anhCho]||[]):GT.anh;GT.anhCho='';for(const f of [...files].filter(f=>String(f.type).indexOf('image/')===0).slice(0,3-ds.length)){try{ds.push(await nhoAnh(f))}catch(e){}}veTin()}
function guiTinQL(){
  const KPI=GT.tp==='tru'||GT.tp==='cong', chung=GT.tp==='chung', to=chung?'ALL':KPI&&GT.to[D.nv.ma]?[D.nv.ma]:shipperDs().filter(n=>GT.to[n.ma]).map(n=>n.ma), nd=GT.nd.trim();
  if(!chung&&!to.length) return gtSet({err:'Chọn ít nhất 1 người nhận.'});
  if(!nd) return gtSet({err:KPI?'Ghi lý do để shipper biết vì sao.':'Viết nội dung tin.'});
  const p={tp:GT.tp,guiToi:to,ngay:GT.ngay,tieuChi:GT.tc,diem:GT.tp==='tru'?-GT.pt:GT.pt,noiDung:nd,anh:GT.anh.map(a=>({data:a.split(',')[1],mime:'image/jpeg'}))};
  const gtCu={nd:GT.nd,anh:GT.anh.slice(),to:Object.assign({},GT.to)}, tp=GT.tp;
  chayNen('guiTinQuanLy',[p],{lam:()=>{const Q=D.duyet, luc=lucMay(), ten=chung?'tất cả':to.map(tenNV).join(', '), anhD=GT.anh.slice();
      if(KPI){const tu=to[0]===D.nv.ma;
        to.forEach(ma=>Q.traoDoi.push({id:'tam'+Date.now()+ma,ma:ma,ngay:p.ngay,luc:luc,nguoiGui:'Quản lý',noiDung:nd,loai:tu?'Tự nhận':tp==='tru'?'Đề xuất':'Chốt',tuGuiTin:tp==='cong'&&!tu,
          tieuChi:p.tieuChi,diem:p.diem,ttDeXuat:tu?'Chờ kế toán duyệt':tp==='tru'?'Chờ':'',chuDe:'KPI',anh:anhD,daDocQL:true}));}
      else Q.tinGui=(Q.tinGui||[]).concat([{id:'tam'+Date.now(),luc:luc,chuDe:tp==='nhac'?'NHẮC':tp==='khen'?'KHEN':'THÔNG BÁO CHUNG',noiDung:nd,guiToi:to,docBoi:[],msgs:[],moi:false,anh:anhD}]);
      GT=Object.assign(GT,{nd:'',anh:[],err:'',to:KPI?{}:GT.to});veTin();
      baoNhanh(to[0]===D.nv.ma?'Đã gửi tự nhận '+(tp==='tru'?'trừ':'cộng')+' điểm · chờ kế toán duyệt':tp==='tru'?'Đã gửi đề xuất cho '+ten+' · 72 giờ phản hồi':'Đã gửi cho '+ten)},
    hoan:e=>{GT=Object.assign(GT,gtCu,{tp:tp,err:'Chưa gửi được: '+loiGon(e)});if(tab==='duyet'&&DY.cc==='tin')veTin()},giuMan:true});
}
function tinKPIDaGui(){
  return (D.duyet.traoDoi||[]).filter(t=>t.loai==='Đề xuất'||t.loai==='Tự nhận'||(t.loai==='Chốt'&&t.tuGuiTin)).map(t=>{
    const am=(t.diem||0)<0||(!t.diem&&/Trừ/.test(t.noiDung)), d=Math.abs(t.diem||0);
    const st=t.loai==='Tự nhận'?[t.ttDeXuat||'Chờ kế toán duyệt','#1E4E8C']:t.loai==='Chốt'?['✓ Đã ghi KPI','#1F6B3F']:t.ttDeXuat==='Chờ'?['Chờ shipper · '+chuGioCon(gioCon(t)),'#8A4B10']:t.ttDeXuat==='Đang trao đổi'?['Shipper phản hồi · chờ bạn chốt','#A3231A']:['✓ '+(t.ttDeXuat||'Đã chốt'),'#1F6B3F'];
    const rep=(D.duyet.traoDoi||[]).filter(x=>x.ma===t.ma&&x.ngay===t.ngay&&x.nguoiGui===t.ma&&String(x.luc)>String(t.luc)&&x.loai!=='Km'), chuaDoc=rep.some(x=>!x.daDocQL);
    return {id:t.id,kpi:1,luc:t.luc,ma:t.ma,ngay:t.ngay,tp:am?'tru':'cong',tu:t.loai==='Tự nhận',tieuDe:(t.tieuChi||'KPI')+' '+(am?'−':'+')+d+' điểm · ngày '+dm(t.ngay),noiDung:String(t.noiDung).replace(/^Chốt:\s*/,''),st,
      _moi:chuaDoc||t.ttDeXuat==='Đang trao đổi',_chuDoc:chuaDoc,_luc:rep.length?String(rep[rep.length-1].luc):String(t.luc)};
  });
}
function dsGuiTatCa(){
  return (D.duyet.tinGui||[]).map(t=>Object.assign(t,{_moi:false,_luc:t.msgs&&t.msgs.length?String(t.msgs[t.msgs.length-1].luc):String(t.luc)})).concat(tinKPIDaGui());
}
function dsTinGui(kieu){
  const moi=t=>t._moi;
  let L=dsGuiTatCa().sort((a,b)=>(b._moi?1:0)-(a._moi?1:0)||(a._luc<b._luc?1:-1));
  let h='';
  {const soMoi=L.filter(t=>t._moi).length;
    h+=`<div style="display:flex;align-items:center;gap:8px"><span style="flex:1;font-size:12.5px;color:#7A6250;line-height:1.45">Mọi tin bạn đã gửi. Tin có phản hồi mới tự đẩy lên đầu (giống Zalo), xem rồi thì hết chấm đỏ.</span><button type="button" onclick="gtSet({chuaDoc:!GT.chuaDoc})" aria-pressed="${!!GT.chuaDoc}" style="flex-shrink:0;min-height:34px;padding:0 12px;border-radius:999px;border:1.5px solid ${GT.chuaDoc?'#A3231A':'#D9C4A8'};background:${GT.chuaDoc?'#FDE4E1':'#FFFBF5'};color:${GT.chuaDoc?'#A3231A':'#3E2216'};font-size:12.5px;font-weight:700;cursor:pointer">${GT.chuaDoc?'✓ ':''}Chưa xem${soMoi?' ('+soMoi+')':''}</button></div>`;
    h+=`<div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px">${[['all','Tất cả'],['kpi','KPI'],['nhac','Nhắc'],['khen','Khen'],['chung','Chung']].map(([k,l])=>{const on=GT.fl===k;return `<button type="button" onclick="gtSet({fl:'${k}'})" aria-pressed="${on}" style="min-height:36px;border-radius:999px;border:1.5px solid ${on?'#3E2216':'#D9C4A8'};background:${on?'#3E2216':'#FFFBF5'};color:${on?'#FBF3E8':'#3E2216'};font-size:12.5px;font-weight:700;cursor:pointer">${l}</button>`}).join('')}</div>`;
    if(GT.fl==='kpi') L=L.filter(t=>t.kpi); else if(GT.fl!=='all') L=L.filter(t=>!t.kpi&&GT_MA[t.chuDe]===GT.fl);
    if(GT.chuaDoc) L=L.filter(t=>t._moi);
    L=L.slice(0,45);}
  h+=L.length?L.map(t=>{
    if(t.kpi){const TG=GT_TG[t.tp];
      return `<div class="card" style="gap:6px;padding:12px;border:1.5px solid ${t._moi?'#F0C98A':'#E8D9C5'};border-left:4px solid ${t.tu?'#5A86C2':TG[3]};background:${t._moi?'#FFF8EE':'#FFFBF5'}"><div style="display:flex;align-items:center;gap:6px"><span class="chip" style="background:${t.tu?'#E3ECF8':TG[1]};color:${t.tu?'#1E4E8C':TG[2]}">${t.tu?'TỰ NHẬN '+(t.tp==='tru'?'TRỪ':'CỘNG')+' KPI':TG[0]}</span>${t._chuDoc?'<span style="font-size:11.5px;font-weight:700;color:#D93B2B">● tin mới</span>':''}<span style="font-size:12px;color:#7A6250">${dm(chuanNgayJS(t.luc))}</span><span style="margin-left:auto;font-size:12px;font-weight:700;color:${t.st[1]};text-align:right">${esc(t.st[0])}</span></div>
        <strong style="font-size:14px">Gửi: ${t.tu?'Bạn → kế toán':esc(tenNV(t.ma))} · ${esc(t.tieuDe)}</strong><div style="font-size:13.5px;line-height:1.45">${fmtTin(t.noiDung)}</div>
        ${t.tu?'':`<a onclick="moQC('${esc(t.ma)}','${t.ngay}')" style="font-size:12.5px;font-weight:700">💬 Xem trao đổi ngày ${dm(t.ngay)} ›</a>`}</div>`}
    const k=GT_MA[t.chuDe]||'nhac', TG=GT_TG[k], op=GT.mo===t.id, all=t.guiToi==='ALL', nTo=all?shipperDs().length+1:t.guiToi.length;
    const docTxt=all?t.docBoi.length+'/'+nTo+' đã đọc':(t.docBoi.length?'✓ Đã đọc':'Chưa đọc'), docC=t.docBoi.length>=nTo?'#1F6B3F':'#8A4B10';
    return `<div class="card" style="gap:6px;padding:12px;border:1.5px solid ${moi(t)?'#F0C98A':'#E8D9C5'};border-left:4px solid ${TG[3]};background:${moi(t)?'#FFF8EE':'#FFFBF5'}">
      <div style="display:flex;align-items:center;gap:6px"><span class="chip" style="background:${TG[1]};color:${TG[2]}">${TG[0]}</span><span style="font-size:12px;color:#7A6250">${dm(chuanNgayJS(t.luc))}</span><span style="margin-left:auto;font-size:12px;font-weight:600;color:${docC}">${moi(t)?'<span style="color:#D93B2B">● tin mới</span> ':''}${docTxt}</span></div>
      <strong style="font-size:14px">Gửi: ${all?'Tất cả ('+nTo+' người, gồm bạn)':t.guiToi.map(tenNV).map(esc).join(', ')}</strong>
      <div style="font-size:13.5px;line-height:1.45">${fmtTin(t.noiDung)}</div>
      ${all?'<div style="font-size:12px;color:#7A6250">Thông báo chung chỉ xem, theo dõi ai đã đọc.</div>':`<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center"><span style="font-size:12px;color:#7A6250">💬 Hội thoại:</span>${t.guiToi.map(m=>`<a onclick="GT.tab='ht';htMo('${String(m).toUpperCase()}')" style="font-size:12.5px;font-weight:700">${esc(String(tenNV(m)).split(' ').slice(-2).join(' '))} ›</a>`).join('')}</div>`}</div>`}).join('')
    :`<div class="card" style="text-align:center;color:#7A6250;padding:20px">${GT.chuaDoc?'👏 Không còn phản hồi nào chưa xem.':'Chưa gửi tin nào.'}</div>`;
  return h+`<p class="ghi">Hiện 45 tin gần nhất trong 30 ngày.</p>`;
}
function xemTraLoi(id){GT.daXem[id]=1;const t=(D.duyet.tinGui||[]).find(x=>x.id===id);if(t&&t.moi){t.moi=false;if(String(id).indexOf('tam')!==0)google.script.run.docTraLoiTinQL(doc('jship_token'),id)}demDuyet()}
function soTinMoiQL(){return typeof htMoi==='function'?htMoi():0}
function soKmMoiQL(){return (D.duyet&&D.duyet.traoDoi||[]).filter(t=>t.loai==='Km'&&t.nguoiGui===t.ma&&!t.daDocQL).length}
function traLoiTinQL(id){const t=String(GT.dr[id]||'').trim(), a=(GT.anhR[id]||[]).slice();if(!t&&!a.length)return;
  chayNen('traLoiTinQuanLy',[id,t,a.map(x=>({data:x.split(',')[1],mime:'image/jpeg'}))],{lam:()=>{const tin=(D.duyet.tinGui||[]).find(x=>x.id===id);
      if(tin){tin.msgs=tin.msgs.concat([{who:'QL',luc:lucMay(),text:t,anh:a,docQL:true}]);tin.moi=false}
      GT.dr[id]='';GT.anhR[id]=[];veTin()},
    hoan:()=>{GT.dr[id]=t;GT.anhR[id]=a;if(tab==='duyet'&&DY.cc==='tin')veTin()},giuMan:true})}

/* ===== Chưa chấm công ===== */
/* ===== HỘI THOẠI: nhắc nhở · khen · thông báo (lưu 45 ngày, tách khỏi trao đổi theo ngày) ===== */
const HT_VAI={quan_ly:'Quản lý',ke_toan:'Kế toán',lanh_dao:'Ban lãnh đạo'},HT_KEY={'Quản lý':'quan_ly','Kế toán':'ke_toan','Ban lãnh đạo':'lanh_dao'};
let HT={mo:'',txt:'',anh:[],dang:0};
function htToi(){const v=String(D.nv.vaiTro||'').toLowerCase();return {ma:String(D.nv.ma||'').toUpperCase(),vai:v,ten:HT_VAI[v]||''}}
function htCua(m){const I=htToi();return String(m.tu).toUpperCase()===I.ma||(!!I.ten&&m.tu===I.ten)}
function htNV(){return (D.duyet&&D.duyet.nv)||[]}
function htNhan(cd){cd=String(cd||'').toUpperCase();if(cd==='TRẢ LỜI')return null;return /KHEN/.test(cd)?['Khen','#DDF1E4','#1F6B3F']:/NHẮC/.test(cd)?['Nhắc nhở','#FFF1DC','#8A4B10']:['Thông báo','#E3ECF8','#1E4E8C']}
function htKhoa(m,g){if(g.toi==='ALL')return ['ALL'];if(g.tu==='Hệ thống')return ['HT'];
  const I=htToi(),ql=!!I.ten,ds=htCua(m)?(m.toi==='ALL'?[]:m.toi):[m.tu];
  return [...new Set(ds.map(x=>{const k=String(HT_KEY[x]||x);
    if(!ql)return HT_VAI[k.toLowerCase()]?k.toLowerCase():'';
    if(HT_VAI[k.toLowerCase()])return 'NB';const n=htNV().find(z=>String(z.ma).toUpperCase()===k.toUpperCase());return n&&n.vaiTro!=='shipper'?'NB':k.toUpperCase()}).filter(String))]}
function htTen(k){if(k==='ALL')return 'Cả bộ phận';if(k==='HT')return 'Hệ thống';if(k==='NB')return 'Nội bộ';if(HT_VAI[k])return HT_VAI[k];const n=htNV().find(z=>String(z.ma).toUpperCase()===k);return n?n.ten:k}
function htChu(k){if(k==='ALL')return ['★','#F1E6D7','#5C3A22'];if(k==='HT')return ['⚙','#EDE7DF','#7A6250'];if(k==='NB')return ['NB','#EEE6F8','#5B3FA0'];if(k==='quan_ly')return ['QL','#DDF1E4','#1F6B3F'];if(k==='ke_toan')return ['KT','#E3ECF8','#1E4E8C'];if(k==='lanh_dao')return ['LĐ','#FBE1A1','#7A4A06'];
  const t=htTen(k).trim().split(/\s+/).pop()||'?',M=[['#FBE1A1','#7A4A06'],['#DDF1E4','#1F6B3F'],['#E3ECF8','#1E4E8C'],['#FDE7E4','#A3231A'],['#F1E6D7','#5C3A22']],c=M[[...k].reduce((a,x)=>a+x.charCodeAt(0),0)%M.length];return [t.charAt(0).toUpperCase(),c[0],c[1]]}
function htChiXem(k){return k==='ALL'||k==='HT'}
function htDs(){const ms=(D.ht||[]),byId={},M={},I=htToi();ms.forEach(m=>{if(!m.goc)byId[m.id]=m});
  ms.forEach(m=>{const g=m.goc?byId[m.goc]:m;if(!g)return;htKhoa(m,g).forEach(k=>{(M[k]=M[k]||{k,ms:[]}).ms.push(m)})});
  return Object.values(M).map(c=>{c.ms.sort((a,b)=>String(a.luc)<String(b.luc)?-1:1);c.cuoi=c.ms[c.ms.length-1];c.moi=c.ms.filter(m=>!htCua(m)&&(m.doc||[]).indexOf(I.ma)<0).length;return c})
    .sort((a,b)=>String(a.cuoi.luc)<String(b.cuoi.luc)?1:-1)}
function htMoi(){return htDs().reduce((a,c)=>a+c.moi,0)}
function htGio(l){const s=String(l||'');return s.slice(0,10)===D.homNay?s.slice(11,16):s.slice(8,10)+'/'+s.slice(5,7)}
function htVeLai(){if(typeof tab!=='undefined'&&tab==='tb'){veTB();return}if(typeof LD!=='undefined'&&LD.laLD&&LD.laLD()){LD.ve();return}if(typeof DY!=='undefined'&&DY.cc==='tin'){veTin();return}veHienTai()}
function htMo(k){HT.mo=k;HT.txt='';HT.anh=[];const I=htToi(),c=htDs().find(x=>x.k===k);
  if(c){const ids=c.ms.filter(m=>!htCua(m)&&(m.doc||[]).indexOf(I.ma)<0).map(m=>m.id);
    if(ids.length){ids.forEach(id=>{const m=D.ht.find(x=>x.id===id);if(m)(m.doc=m.doc||[]).push(I.ma);const t=(D.tin||[]).find(x=>x.id===id);if(t)t.daDoc=true});
      google.script.run.withFailureHandler(()=>{}).danhDauDaDocNhieu(doc('jship_token'),ids.filter(id=>String(id).indexOf('tam')!==0))}}
  htVeLai();try{demChuong()}catch(e){}try{if(typeof demDuyet==='function')demDuyet()}catch(e){}try{LD.dem&&LD.dem()}catch(e){}
  setTimeout(()=>{const e=document.getElementById('htCuoi');if(e)e.scrollIntoView({block:'end'})},30)}
function htDong(){HT.mo='';htVeLai()}
function htMoTin(id){const m=(D.ht||[]).find(x=>x.id===id);if(!m){moTB('ql');return}const g=m.goc?D.ht.find(x=>x.id===m.goc)||m:m,k=htKhoa(m,g)[0];locTB='ql';chuyenTab('tb');htMo(k)}
function htList(ghi){const ds=htDs();
  if(!ds.length)return `<div class="card" style="text-align:center;font-size:13px;color:#7A6250;padding:22px 14px">Chưa có tin nào trong 45 ngày.</div>`;
  return `<div class="card" style="gap:0;padding:4px 12px">${ds.map((c,i)=>{const a=htChu(c.k),l=c.cuoi,toi=htCua(l),ai=toi?'Bạn: ':(c.k==='NB'||c.k==='ALL')?esc(HT_KEY[l.tu]?l.tu:String(htTen(String(l.tu).toUpperCase())).split(' ').slice(-2).join(' '))+': ':'';
    return `<div onclick="htMo('${c.k}')" style="display:flex;gap:10px;align-items:center;padding:9px 0;${i?'border-top:1px solid #F0E4D4;':''}cursor:pointer">
      <span style="width:38px;height:38px;flex-shrink:0;border-radius:50%;background:${a[1]};color:${a[2]};display:flex;align-items:center;justify-content:center;font-weight:800;font-size:${a[0].length>1?12:15}px">${a[0]}</span>
      <span style="flex:1;min-width:0;display:flex;flex-direction:column;gap:1px"><span style="display:flex;align-items:baseline;gap:6px"><b style="flex:1;min-width:0;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(htTen(c.k))}</b><span style="font-size:11px;color:${c.moi?'#A3231A':'#9A8470'};flex-shrink:0">${htGio(l.luc)}</span></span>
      <span style="display:flex;align-items:center;gap:6px"><span style="flex:1;min-width:0;font-size:12.5px;color:${c.moi?'#2B1A10':'#7A6250'};${c.moi?'font-weight:600;':''}white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${ai}${esc(String(l.nd||'').replace(/\n/g,' '))||'(ảnh)'}</span>${c.moi?`<span style="min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:#D93B2B;color:#fff;font-size:10.5px;font-weight:700;display:flex;align-items:center;justify-content:center">${c.moi}</span>`:''}</span></span></div>`}).join('')}</div>`+(ghi===false?'':`<div style="font-size:11.5px;color:#7A6250;line-height:1.45;padding:0 2px">Nhắc nhở, lời khen, thông báo. Tin tự xóa sau 45 ngày. Trao đổi theo ngày xem ở Lịch.</div>`)}
function htThread(){const k=HT.mo,c=htDs().find(x=>x.k===k)||{k,ms:[]},I=htToi(),chi=htChiXem(k),nhieu=k==='NB'||k==='ALL';let ngay='';
  const a=htChu(k),byId={};(D.ht||[]).forEach(m=>{if(!m.goc)byId[m.id]=m});
  const cuoiToi=[...c.ms].reverse().find(m=>htCua(m));
  const B=c.ms.map(m=>{const d=String(m.luc).slice(0,10),sep=d!==ngay?`<div style="text-align:center;font-size:10.5px;color:#9A8470;margin:8px 0 2px">${dm(d)} · ${THU_DAY[thu(d)]}</div>`:'';ngay=d;const toi=htCua(m),nh=m.goc?null:htNhan(m.cd);
    let xem='';if(m===cuoiToi){const g=m.goc?byId[m.goc]:m;if(g&&g.toi==='ALL'){const n=(m.doc||[]).filter(x=>x!==I.ma).length;xem=n+' người đã xem'}else{const n=(m.doc||[]).filter(x=>x!==I.ma).length;xem=n?'Đã xem':'Đã gửi'}}
    return sep+`<div style="display:flex;flex-direction:column;align-items:${toi?'flex-end':'flex-start'};gap:2px">
      ${(nhieu&&!toi)||nh?`<span style="display:flex;gap:5px;align-items:center">${nh?`<span style="font-size:10px;font-weight:700;padding:1px 7px;border-radius:999px;background:${nh[1]};color:${nh[2]}">${nh[0]}</span>`:''}${nhieu&&!toi?`<span style="font-size:10.5px;color:#7A6250">${esc(HT_KEY[m.tu]?m.tu:htTen(String(m.tu).toUpperCase()))}</span>`:''}</span>`:''}
      ${m.nd?`<div style="max-width:82%;padding:7px 11px;border-radius:14px;${toi?'background:#3E2216;color:#FBF3E8;border-bottom-right-radius:4px':'background:#FFFBF5;border:1px solid #E8D9C5;border-bottom-left-radius:4px'};font-size:13.5px;line-height:1.45;white-space:pre-wrap;word-break:break-word">${fmtTin(m.nd)}</div>`:''}
      ${(m.anh||[]).length?`<div style="display:flex;gap:4px">${m.anh.map(u=>`<img src="${esc(srcAnh(u,300))}" onerror="anhDuPhong(this,'${/^(https?:|data:)/.test(u)?'data:':esc(u)}',300)" alt="Ảnh" onclick="moAnhBatKy('${esc(u)}')" style="width:64px;height:64px;object-fit:cover;border-radius:8px;border:1px solid #E8D9C5;cursor:pointer">`).join('')}</div>`:''}
      <span style="font-size:10px;color:#9A8470">${String(m.luc).slice(11,16)}${xem?' · '+xem:''}</span></div>`}).join('');
  const goc=[...c.ms].reverse().map(m=>m.goc?byId[m.goc]:m).find(g=>g&&!htCua(g))||[...c.ms].reverse().map(m=>m.goc?byId[m.goc]:m).find(Boolean);
  const coTL=!chi&&goc;
  return `<div style="display:flex;flex-direction:column;min-height:100%">
    <div style="position:sticky;top:0;z-index:3;display:flex;align-items:center;gap:9px;padding:8px 12px;background:#FFFBF5;border-bottom:1px solid #E8D9C5">
      <button type="button" onclick="htDong()" aria-label="Quay lại" style="width:34px;height:36px;border:0;background:transparent;color:#3E2216;font-size:22px;cursor:pointer">‹</button>
      <span style="width:32px;height:32px;border-radius:50%;background:${a[1]};color:${a[2]};display:flex;align-items:center;justify-content:center;font-weight:800;font-size:${a[0].length>1?11:13}px">${a[0]}</span>
      <span style="flex:1;min-width:0"><b style="font-size:14.5px">${esc(htTen(k))}</b><span style="display:block;font-size:11px;color:#7A6250">${k==='NB'?'Lãnh đạo · quản lý · kế toán':chi?'Chỉ xem · tin lưu 45 ngày':'Tin lưu 45 ngày'}</span></span></div>
    <div style="flex:1;padding:8px 12px 12px;display:flex;flex-direction:column;gap:7px">${B||'<div class="sub" style="text-align:center;padding:24px 0">Chưa có tin.</div>'}<span id="htCuoi"></span></div>
    ${coTL?`<div style="position:sticky;bottom:0;background:#F6EBDD;border-top:1px solid #E8D9C5;padding:8px 12px;display:flex;flex-direction:column;gap:6px">
      ${HT.anh.length?`<div style="display:flex;gap:6px">${HT.anh.map((u,i)=>`<span style="position:relative"><img src="${u}" alt="Ảnh ${i+1}" style="width:48px;height:48px;object-fit:cover;border-radius:8px"><button type="button" onclick="HT.anh.splice(${i},1);htVeLai()" aria-label="Bỏ ảnh" style="position:absolute;top:-6px;right:-6px;width:20px;height:20px;border-radius:50%;border:0;background:#3E2216;color:#fff;font-size:11px;cursor:pointer">✕</button></span>`).join('')}</div>`:''}
      <div style="display:flex;gap:6px;align-items:flex-end"><label aria-label="Thêm ảnh" style="width:40px;height:40px;flex-shrink:0;border-radius:10px;border:1px solid #D9C4A8;background:#FFFBF5;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#8A4B10;font-size:17px">＋<input type="file" accept="image/*" multiple onchange="htAnh(this.files)" style="display:none"></label>
      <textarea id="htO" rows="1" class="o-txt" style="flex:1;min-height:40px;max-height:110px;padding:9px 11px;font-size:13.5px;resize:none" placeholder="Trả lời ${esc(k==='NB'&&!htCua(goc)?goc.tu:htTen(k))}…" oninput="HT.txt=this.value">${esc(HT.txt)}</textarea>
      <button type="button" onclick="htGui('${goc.id}')" ${HT.dang?'disabled':''} style="height:40px;padding:0 14px;border-radius:10px;border:0;background:#3E2216;color:#FBF3E8;font:700 13px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer">Gửi</button></div></div>`
    :chi?`<div style="padding:8px 12px 12px;text-align:center;font-size:11.5px;color:#7A6250">${k==='HT'?'Tin tự động của hệ thống, không trả lời.':'Thông báo chung, chỉ xem.'}</div>`
    :`<div style="padding:8px 12px 12px;text-align:center;font-size:11.5px;color:#7A6250">Muốn nhắn người này, soạn tin mới ở mục Soạn.</div>`}</div>`}
async function htAnh(fs){for(const f of [...fs].filter(f=>String(f.type).indexOf('image/')===0).slice(0,3-HT.anh.length)){try{HT.anh.push(await nhoAnh(f))}catch(e){}}htVeLai()}
function htGui(gocId){const nd=String(HT.txt||'').trim(),anh=HT.anh.slice();if(!nd&&!anh.length)return baoNhanh('Viết nội dung trả lời.');
  const k=HT.mo,I=htToi(),g=(D.ht||[]).find(x=>x.id===gocId);if(!g)return;
  const doiTac=k!=='NB'&&I.ten?k:'',toi=htCua(g)?(doiTac&&g.toi!=='ALL'&&g.toi.map(x=>String(x).toUpperCase()).indexOf(doiTac)>=0?[doiTac]:g.toi):[HT_KEY[g.tu]||g.tu];
  chayNen('guiTraLoiTin',[gocId,nd,anh.map(a=>({data:a.split(',')[1],mime:'image/jpeg'})),doiTac],{lam:()=>{D.ht=(D.ht||[]).concat([{id:'tam'+Date.now(),luc:lucMay(),tu:I.ten||I.ma,toi:toi,cd:'TRẢ LỜI',nd:nd,anh:anh,goc:gocId,doc:[I.ma]}]);HT.txt='';HT.anh=[];htVeLai();
    setTimeout(()=>{const e=document.getElementById('htCuoi');if(e)e.scrollIntoView({block:'end'})},30)},hoan:()=>{HT.txt=nd;HT.anh=anh;htVeLai()},giuMan:true})}
const GIO_NHAC_LAI=12;
function nhacInfo(ma){const ls=(D.duyet.nhacLuc||{})[ma]||[], cuoi=ls[ls.length-1], h=cuoi?gioTu(cuoi):99;return {ls,cuoi,coThe:!cuoi||h>=GIO_NHAC_LAI,con:Math.max(1,Math.ceil(GIO_NHAC_LAI-h))}}
function veChua(){
  const m=D.homNay.slice(0,7), ds=shipperDs().map(n=>{const ng=chuaChamHet(n.ma,true), co=D.duyet.chamCong.filter(r=>r.ma===n.ma).map(r=>r.ngay).sort();return {n,ng,cuoi:co[co.length-1]||'',nh:nhacInfo(n.ma)}}).filter(x=>x.ng.length).sort((a,b)=>b.ng.length-a.ng.length);
  const con=ds.filter(x=>x.nh.coThe);
  let h=`<div style="padding:12px 14px 16px;display:flex;flex-direction:column;gap:10px">
    <div style="font-size:12.5px;line-height:1.5;color:#5C3A22;background:#F1E6D7;border-radius:12px;padding:9px 12px">Ngày chưa chấm tính đến hôm nay ${dm(D.homNay)}. ${tenThang(m)} khóa sổ 12h 03/${thangSau(m).slice(5)}. Nhắc = shipper nhận chuông + thẻ nhắc riêng trên trang chủ. Mỗi người nhắc lại được sau ${GIO_NHAC_LAI} giờ; ngoài ra app tự nhắc lúc 20:00 mỗi tối. Ai chấm bù xong tự biến khỏi danh sách.</div>`;
  if(!ds.length) h+=`<div class="card" style="text-align:center;color:#1F6B3F;font-weight:600;padding:24px">✓ Tất cả shipper đã chấm công đủ.</div>`;
  else h+=con.length?`<button type="button" class="btn bp" onclick="nhacCham(${JSON.stringify(con.map(x=>x.n.ma)).replace(/"/g,"'")})">${con.length===ds.length?'Nhắc tất cả':'Nhắc '+con.length+' người chưa nhắc'} (${con.length} người)</button>`:`<div style="font-size:13px;font-weight:600;color:#1F6B3F;text-align:center;background:#DDF1E4;border-radius:12px;padding:10px">✓ Đã nhắc tất cả. Nhắc lại được sau ${Math.min(...ds.map(x=>x.nh.con))} giờ nữa.</div>`;
  h+=ds.map(x=>{const nh=x.nh;return `<div class="card" style="gap:6px;padding:12px;border-left:4px solid #D93B2B">
    <div style="display:flex;align-items:flex-start;gap:8px"><div style="flex:1"><strong style="font-size:15px">${esc(x.n.ten)}</strong><div style="font-size:12px;color:#7A6250">Lần chấm gần nhất: ${x.cuoi?dm(x.cuoi):'chưa có'}</div></div>${chip(x.ng.length+' ngày','do')}</div>
    <div style="display:flex;flex-wrap:wrap;gap:5px">${x.ng.map(s=>khoaThang(s.slice(0,7))?`<span class="chip" title="Tháng đã khóa sổ" style="background:#F1E6D7;border:1px solid #D9C4A8;color:#7A6250">🔒 ${dm(s)} ${THU[thu(s)]}</span>`:`<span class="chip" style="background:#FFFBF5;border:1px solid #F2B8B0;color:#A3231A">${dm(s)} ${THU[thu(s)]}</span>`).join('')}</div>
    <div style="display:flex;align-items:center;gap:8px"><span style="flex:1;font-size:12px;color:${nh.cuoi?'#1F6B3F':'#7A6250'}">${nh.cuoi?'Đã nhắc '+nh.ls.length+' lần · lần cuối '+lucVN(nh.cuoi)+(nh.coThe?'':'<br><span style="color:#7A6250">Nhắc lại được sau '+nh.con+' giờ</span>'):'Chưa nhắc'}</span>${nh.coThe?`<button type="button" onclick="nhacCham(['${x.n.ma}'])" style="min-height:38px;padding:0 16px;border-radius:999px;border:1.5px solid #3E2216;background:#FFFBF5;color:#3E2216;font:700 13px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer">${nh.cuoi?'Nhắc lại':'Nhắc'}</button>`:`<span class="chip" style="background:#DDF1E4;color:#1F6B3F">✓ Đã nhắc</span>`}</div></div>`}).join('');
  $('noiDuyet').innerHTML=h+'</div>';
}
function nhacCham(ds){
  const m=D.homNay.slice(0,7);
  const arg=ds.map(ma=>({ma,ngay:chuaChamHet(ma)})).filter(x=>x.ngay.length);
  chayNen('nhacChamCong',[arg],{lam:()=>{const nl=D.duyet.nhacLuc=D.duyet.nhacLuc||{}, luc=lucMay();ds.forEach(ma=>(nl[ma]=nl[ma]||[]).push(luc));
    if(tab==='duyet')veDuyet();baoNhanh('Đã nhắc '+ds.length+' người chấm bù')}});
}

/* ===== Nhập km tháng ===== */
let KM={m:'',so:{}};
function chonThangCu(m,boQua){let x=D.homNay.slice(0,7);for(let i=0;i<boQua;i++)x=thangTruoc(x);const g={};for(let i=0;i<21;i++){(g[x.slice(0,4)]=g[x.slice(0,4)]||[]).push(x);x=thangTruoc(x)}
  return Object.keys(g).sort().reverse().map(y=>`<optgroup label="Năm ${y}">${g[y].map(t=>`<option value="${t}"${m===t?' selected':''}>Tháng ${+t.slice(5)}/${y}</option>`).join('')}</optgroup>`).join('')}
function nangSuat(avg){return avg>=35?'40 điểm':avg>=30?'30 điểm':avg>=25?'20 điểm':'chưa có mức'}
function mocKm(km){return km>1500?'Mốc 3 · 1.000.000đ':km>1250?'Mốc 2 · 400.000đ':km>=1000?'Mốc 1 · 200.000đ':'Chưa đạt mốc'}
function veKm(){
  const Q=D.duyet, m0=D.homNay.slice(0,7), ba=[thangTruoc(thangTruoc(m0)),thangTruoc(m0),m0]; if(!KM.m) KM.m=m0;
  const m=KM.m, kh=khoaThang(m)&&!trong24((Q.kmMo||{})[m]), st0=(Q.kmTT||{})[m]||'draft', st=kh?'lock':st0==='lock'?(KM.sua===m?'sent':'chot'):st0, SUB={draft:'đang nhập',sent:'chờ chốt',lock:'đã khóa',chot:'đã chốt'};
  const khac=ba.indexOf(m)<0, cu=[];for(let i=3;i<12;i++){let x=m0;for(let j=0;j<i;j++)x=thangTruoc(x);cu.push(x)}
  let h=`<div style="padding:12px 14px 16px;display:flex;flex-direction:column;gap:10px">`;
  h+=`<div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px">${ba.map(x=>{const on=m===x;return `<button type="button" onclick="KM.m='${x}';KM.so={};veKm()" aria-pressed="${on}" style="min-height:48px;border-radius:12px;border:1.5px solid ${on?'#3E2216':'#D9C4A8'};background:${on?'#3E2216':'#FFFBF5'};color:${on?'#FBF3E8':'#2B1A10'};cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;font:700 13px 'Be Vietnam Pro',system-ui,sans-serif">${tenThang(x)}<span style="font-size:10.5px;font-weight:500;opacity:.8">${SUB[khoaThang(x)&&!trong24((Q.kmMo||{})[x])?'lock':((Q.kmTT||{})[x]==='lock'?'chot':(Q.kmTT||{})[x]||'draft')]}</span></button>`}).join('')}
    <select onchange="if(this.value){KM.m=this.value;KM.so={};veKm()}" aria-label="Tháng khác" style="min-height:48px;border-radius:12px;border:1.5px solid ${khac?'#3E2216':'#D9C4A8'};background:${khac?'#3E2216':'#FFFBF5'};color:${khac?'#FBF3E8':'#2B1A10'};font:700 13px 'Be Vietnam Pro',system-ui,sans-serif;padding:0 6px"><option value="">Khác</option>${chonThangCu(m,3)}</select></div>`;
  const lv={draft:0,sent:1,lock:2,chot:2}[st];
  h+=`<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px">${['1 · Nhập km','2 · Shipper xem','3 · Chốt & gửi kế toán'].map((l,i)=>`<div style="display:flex;flex-direction:column;gap:4px"><span style="height:5px;border-radius:3px;background:${i<=lv?(i===2?'#1F6B3F':'#C27A1E'):'#E8D9C5'}"></span><span style="font-size:11px;font-weight:700;color:${i<=lv?'#3E2216':'#9C8A78'}">${l}</span></div>`).join('')}</div>`;
  const NOTE={draft:'Nhập tổng km tháng, cả km của bạn (dòng cuối, kế toán đối chiếu). App tự tính km/ca, điểm Năng suất, mốc thưởng. Bước 1 gửi shipper xem trước.',sent:'Shipper có 24 giờ để xác nhận hoặc phản hồi. Ai phản hồi, nút 💬 cạnh tên người đó hiện số đỏ: bấm để trao đổi. Sửa số ngay tại đây, xong hết thì chốt.',lock:'Km tháng này đã khóa (12h mùng 3 tháng sau). Cần sửa thì xin kế toán mở lại 24 giờ.',chot:'Đã chốt và gửi kế toán. Trước 12h mùng 3 tháng sau vẫn sửa lại được.'};
  h+=`<div style="font-size:12.5px;line-height:1.5;color:#5C3A22;background:#F1E6D7;border-radius:12px;padding:9px 12px">${khac?'Đang xem '+tenThang(m).toLowerCase()+'. ':''}${NOTE[st]}</div>`;
  const nguoi=shipperDs().concat(Q.nv.filter(n=>n.ma===D.nv.ma));
  h+=nguoi.map(n=>{const rec=(Q.km||[]).find(k=>k.ma===n.ma&&k.thang===m), v=KM.so[n.ma]!=null?KM.so[n.ma]:(rec?String(rec.km):''), km=parseFloat(v)||0;
    const ca=Q.chamCong.filter(r=>r.ma===n.ma&&r.ngay.slice(0,7)===m&&daDuyet(r)).reduce((a,r)=>a+chuCa(r).length,0), avg=km&&ca?Math.round(km/ca*10)/10:0, thap=km>0&&avg<25, toi=n.ma===D.nv.ma;
    const tk_=tinKm(m,n.ma), moiKm=tk_.filter(t=>t.nguoiGui===n.ma&&!t.daDocQL).length, hKm=rec?gioConKm(rec):24;
    const ph=st!=='draft'&&!toi&&rec?(rec.xacNhan?['✓ '+esc(String(n.ten).split(' ').pop())+' đã xác nhận · '+lucVN(rec.xacNhan),'#1F6B3F']:rec.phanHoi?['Phản hồi: "'+esc(rec.phanHoi)+'"','#A3231A']:st==='sent'?(hKm>0?['Chưa xác nhận · '+chuGioCon(hKm),'#8A4B10']:['Quá 24 giờ · coi như đồng ý','#1F6B3F']):null):null;
    const nutKm=st!=='draft'&&!toi&&rec?`<button type="button" onclick="moKm('${m}','${n.ma}')" aria-label="Trao đổi km với ${esc(n.ten)}" style="position:relative;flex-shrink:0;min-height:34px;padding:0 12px;border-radius:999px;border:1.5px solid ${moiKm?'#D93B2B':'#D9C4A8'};background:${moiKm?'#FDE4E1':'#FFFBF5'};color:${moiKm?'#A3231A':'#3E2216'};font:700 12.5px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer">💬 ${tk_.length?tk_.length+' tin':'Nhắn'}${moiKm?`<span style="position:absolute;top:-5px;right:-5px;min-width:18px;height:18px;border-radius:9px;background:#D93B2B;color:#fff;font-size:10.5px;display:flex;align-items:center;justify-content:center">${moiKm}</span>`:''}</button>`:'';
    return `<div class="card" style="gap:6px;padding:12px;border:1.5px solid ${thap?'#F2B8B0':'#E8D9C5'}"><div style="display:flex;align-items:center;gap:10px"><div style="flex:1"><strong style="font-size:15px">${esc(n.ten)}${toi?' (bạn)':''}</strong><div style="font-size:12px;color:#7A6250">${ca} ca đã duyệt</div></div>
      ${st==='lock'||st==='chot'?`<strong style="font-size:18px">${km?km.toLocaleString('vi-VN').replace(/,/g,'.'):'—'}</strong>`:`<input type="number" inputmode="numeric" min="0" aria-label="Km tháng của ${esc(n.ten)}" value="${esc(v)}" placeholder="km" oninput="KM.so['${n.ma}']=this.value" onchange="veKm()" style="width:110px;min-height:46px;border-radius:10px;border:1.5px solid #D9C4A8;text-align:right;padding:0 12px;font:700 18px 'Be Vietnam Pro',system-ui,sans-serif">`}<span style="font-size:12.5px;color:#7A6250">km</span></div>
      ${km?`<div style="display:flex;flex-wrap:wrap;gap:5px">${chip(so1(avg)+' km/ca','xam')}${chip('Năng suất '+nangSuat(avg),thap?'do':'xanh')}${chip(mocKm(km),'vang')}</div>`:''}
      ${ph||nutKm?`<div style="display:flex;align-items:center;gap:8px"><span style="flex:1;font-size:12px;font-weight:600;color:${ph?ph[1]:'#7A6250'}">${ph?ph[0]:''}</span>${nutKm}</div>`:''}</div>`}).join('');
  if(st==='draft') h+=`<button type="button" class="btn bp" onclick="luuKm('sent')">Bước 1 · Lưu & gửi shipper xem</button>`;
  else if(st==='sent'){const sp=shipperDs().map(n=>(Q.km||[]).find(k=>k.ma===n.ma&&k.thang===m)).filter(Boolean), xn=sp.filter(k=>k.xacNhan||(!k.phanHoi&&gioConKm(k)<=0)).length, ph=sp.filter(k=>k.phanHoi&&!k.xacNhan).length;
    h+=`<div style="font-size:12.5px;font-weight:700;color:${xn===sp.length?'#1F6B3F':'#8A4B10'};background:${xn===sp.length?'#DDF1E4':'#FFF1DC'};border-radius:10px;padding:8px 12px">${xn}/${sp.length} shipper đã xác nhận${ph?' · '+ph+' người đang phản hồi':''}${xn===sp.length?' · có thể chốt gửi kế toán':''}</div>`;
    h+=`<button type="button" class="btn bs" onclick="luuKm('sent')">Lưu số đã sửa (shipper thấy ngay)</button><button type="button" class="btn bp" onclick="luuKm('lock')">Bước 2 · Chốt & gửi kế toán</button><p class="ghi">Nên chốt khi mọi người đã xác nhận (quá 24 giờ không phản hồi coi như đồng ý). Chốt xong không sửa được nữa.</p>`}
  else if(st==='chot') h+=`<div style="font-size:12.5px;color:#1F6B3F;background:#DDF1E4;border-radius:10px;padding:8px 12px">✓ Đã chốt và gửi kế toán. Vẫn sửa được đến <strong>12h 03/${thangSau(m).slice(5)}</strong>, sau giờ đó tự khóa.</div><button type="button" class="btn bs" onclick="KM.sua='${m}';veKm()">Sửa lại km</button>`;
  else h+=`<div style="font-size:12.5px;color:#7F1D1D;background:#FDE4E1;border-radius:10px;padding:8px 12px">🔒 Km ${tenThang(m).toLowerCase()} đã khóa lúc 12h 03/${thangSau(m).slice(5)}. Cần sửa thì xin kế toán mở lại (được 24 giờ).</div><button type="button" class="btn bs" onclick="luuKm('mo')"${(Q.kmXinMo||{})[m]?' disabled style="opacity:.6"':''}>${(Q.kmXinMo||{})[m]?'Đã xin mở lại · chờ kế toán':'Xin kế toán mở lại'}</button>`;
  $('noiDuyet').innerHTML=h+'</div>';
}
function luuKm(buoc){
  const m=KM.m, so={}; document.querySelectorAll('#noiDuyet input[type=number]').forEach(i=>{});
  Object.keys(KM.so).forEach(k=>{const v=parseFloat(KM.so[k]);if(!isNaN(v))so[k]=v});
  const soCu=Object.assign({},KM.so);
  chayNen('luuKmThang',[m,so,buoc],{lam:()=>{const Q=D.duyet;
      if(buoc==='mo'){Q.kmXinMo=Object.assign({},Q.kmXinMo||{},{[m]:true})}
      else{Q.km=(Q.km||[]).filter(k=>!(k.thang===m&&so[k.ma]!=null)).concat(Object.keys(so).map(ma=>({ma:ma,thang:m,km:so[ma],phanHoi:''})));
        Q.kmTT=Object.assign({},Q.kmTT||{},{[m]:buoc==='lock'?'lock':'sent'})}
      KM.so={};KM.sua='';if(tab==='duyet'&&DY.cc==='km')veKm();
      baoNhanh(buoc==='lock'?'✓ Đã chốt km '+tenThang(m).toLowerCase()+' và gửi kế toán':buoc==='mo'?'Đã gửi kế toán yêu cầu mở lại':'Đã lưu & gửi shipper xem km '+tenThang(m).toLowerCase())},
    hoan:()=>{KM.so=soCu;if(tab==='duyet'&&DY.cc==='km')veKm()},giuMan:true});
}

/* ===== Theo dõi đội ship ===== */
let TD={kieu:'gon',m:'',v:'all',p:'',fl:'all',tp:'all',cp:'',mo:{},met:'cong'};
function veTD(){
  const m0=D.homNay.slice(0,7), ba=[thangTruoc(thangTruoc(m0)),thangTruoc(m0),m0]; if(!TD.m) TD.m=m0;
  const m=TD.m, khac=ba.indexOf(m)<0;
  let h=`<div style="padding:12px 14px 16px;display:flex;flex-direction:column;gap:10px">`;
  h+=`<div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px">${ba.map(x=>{const on=m===x;return `<button type="button" onclick="TD.m='${x}';veTD()" aria-pressed="${on}" style="min-height:42px;border-radius:12px;border:1.5px solid ${on?'#3E2216':'#D9C4A8'};background:${on?'#3E2216':'#FFFBF5'};color:${on?'#FBF3E8':'#2B1A10'};font:700 13px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer">${tenThang(x)}</button>`}).join('')}
    <select onchange="if(this.value){TD.m=this.value;veTD()}" aria-label="Tháng khác" style="min-height:42px;border-radius:12px;border:1.5px solid ${khac?'#3E2216':'#D9C4A8'};background:${khac?'#3E2216':'#FFFBF5'};color:${khac?'#FBF3E8':'#2B1A10'};font:700 13px 'Be Vietnam Pro',system-ui,sans-serif;padding:0 6px"><option value="">Khác</option>${chonThangCu(m,3)}</select></div>`;
  h+=phanDoan([['all','Tổng quan'],['nguoi','Theo người'],['bc','Báo cáo']],TD.v,"(k=>{TD.v=k;veTD()})");
  const nguoi=shipperDs().concat(D.duyet.nv.filter(n=>n.ma===D.nv.ma));
  const co=D.duyet.chamCong.some(r=>r.ngay.slice(0,7)===m);
  TD.tai=TD.tai||{};
  if(!co&&!TD.tai[m]){TD.tai[m]=1;google.script.run.withSuccessHandler(x=>{TD.tai[m]=2;['chamCong','donXa','traoDoi','kpi'].forEach(k=>D.duyet[k]=D.duyet[k].concat(x[k]||[]));if(tab==='duyet'&&DY.cc==='td')veTD()}).withFailureHandler(e=>{TD.tai[m]=2;baoNhanh(loiGon(e))}).layThangQL(doc('jship_token'),m)}
  if(!co&&TD.v!=='trao') h+=`<div class="card" style="text-align:center;color:#7A6250;padding:24px">${TD.tai[m]===1?'Đang tải dữ liệu '+tenThang(m).toLowerCase()+'…':'Chưa có dữ liệu '+tenThang(m).toLowerCase()+'.'}</div>`;
  else if(TD.v==='trao'){TD.v='nguoi';h+=tdNguoi(m,nguoi)}
  else if(TD.v==='all') h+=tdTongQuan(m,nguoi); else if(TD.v==='nguoi') h+=tdNguoi(m,nguoi); else if(TD.v==='trao') h+=tdTrao(m,nguoi); else h+=tdBaoCao(m,nguoi);
  $('noiDuyet').innerHTML=h+'</div>';
}
function theNhanSu(m,nguoi){
  const ds=D.duyet.nv, moi=ds.filter(n=>n.ngayVao&&n.ngayVao.slice(0,7)===m), nghi=ds.filter(n=>n.ngayNghi&&n.ngayNghi.slice(0,7)===m), lam=nguoi.length;
  return `<div style="background:#3E2216;color:#FBF3E8;border-radius:16px;padding:12px;display:flex;flex-direction:column;gap:8px"><div style="display:flex;justify-content:space-between;align-items:center"><strong>Nhân sự ship ${tenThang(m).toLowerCase()}</strong><span style="font-size:12.5px;font-weight:700;color:#F2C14E">Tổng ${ds.length} người</span></div>
    <div style="display:grid;grid-template-columns:1.6fr 1fr 1fr;gap:6px">${[[lam,'đang làm',(lam-1)+' shipper + 1 quản lý','#8EE0AE'],[nghi.length,'đã nghỉ','','#F7A49B'],[moi.length,'mới vào','','#F2C14E']].map(([v,l,s,c])=>`<div style="background:#52301F;border-radius:10px;padding:8px;text-align:center"><div style="font-size:22px;font-weight:700;color:${c}">${v}</div><div style="font-size:11.5px;color:#E9D8C4">${l}</div>${s?`<div style="font-size:10.5px;color:#C9B49D">${s}</div>`:''}</div>`).join('')}</div>
    ${nghi.length||moi.length?`<div style="font-size:11.5px;color:#E9D8C4">${nghi.length?'Đã nghỉ: '+nghi.map(n=>esc(n.ten)).join(', ')+'. ':''}${moi.length?'Mới vào: '+moi.map(n=>esc(n.ten)).join(', '):''}</div>`:''}</div>`;
}
function soLieuTD(m,nguoi){
  const viec=dsViecDuyet();
  return nguoi.map(n=>{const o=tkNV(n.ma,m), mu=o.phat.filter(x=>x.duyet), choMu=o.phat.filter(x=>!x.duyet).length;
    return {n,o,toi:n.ma===D.nv.ma,mu,muTxt:(mu.length?mu.length+' lần · '+sumDY(mu,x=>x.muon)+'p':'0')+(choMu?' · '+choMu+' chờ':''),phut:sumDY(mu,x=>x.muon),
      viec:viec.filter(v=>v.ma===n.ma&&v.stage!=='done'&&v.ngay.slice(0,7)===m).length, tl:viec.some(v=>v.ma===n.ma&&v.stage==='ask'&&v.rep),
      chua:ngayChuaCham(n.ma,m).length, km:((D.duyet.km||[]).find(k=>k.ma===n.ma&&k.thang===m)||{}).km||0}});
}
function tdTongQuan(m,nguoi){
  const S=soLieuTD(m,nguoi), tong=sumDY(S,x=>x.o.congQuyDoi), kpiTB=Math.round(sumDY(S,x=>x.o.kpi)/S.length);
  let h=theNhanSu(m,nguoi);
  h+=`<div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px">${[[so1(tong),'tổng công',1],[kpiTB,'KPI TB'],[sumDY(S,x=>x.viec),'việc dở','#8A4B10'],[sumDY(S,x=>x.chua),'chưa chấm','#A3231A']].map(([v,l,c])=>`<div style="border-radius:12px;padding:8px 4px;text-align:center;background:${c===1?'#3E2216':'#FFFBF5'};border:1px solid ${c===1?'#3E2216':'#E8D9C5'};color:${c===1?'#FBF3E8':c||'#2B1A10'}"><div style="font-size:19px;font-weight:700">${v}</div><div style="font-size:11px;opacity:.85">${l}</div></div>`).join('')}</div>
    <div style="font-size:12px;color:#7A6250">Số đã duyệt. Chạm tên để mở chi tiết, mở được nhiều người cùng lúc để so sánh.</div>`;
  return h+bangGon(S,m);
  h+=S.map((x,i)=>{const o=x.o, kc=o.kpi>85?'#1F6B3F':o.kpi>=80?'#8A4B10':'#A3231A';
    return `<div class="card" onclick="TD.v='nguoi';TD.p='${x.n.ma}';veTD();$('tabDuyet').scrollTop=0" style="gap:6px;padding:12px;position:relative;cursor:pointer"><span style="position:absolute;top:-1px;left:-1px;width:26px;height:26px;border-radius:14px 0 10px 0;background:#3E2216;color:#F2C14E;font-size:12.5px;font-weight:700;display:flex;align-items:center;justify-content:center">${i+1}</span>
      <div style="display:flex;align-items:center;gap:6px;padding-left:24px"><strong style="font-size:15px">${esc(x.n.ten)}</strong>${x.toi?chip('kế toán xác nhận','lam'):''}<span style="margin-left:auto;display:flex;align-items:center;gap:6px">${x.tl?'<span style="width:8px;height:8px;border-radius:50%;background:#D93B2B"></span>':''}<strong style="font-size:16px">${so2(o.congQuyDoi)} công</strong>${o.congPQD?`<span style="font-size:11.5px;color:#8A4B10">+${so2(o.congPQD)} chờ</span>`:''}</span></div>
      <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;font-size:11px;color:#7A6250">${[[o.ngayA,'ngày'],[o.otTinh+'p','OT tính','#1F6B3F'],[x.muTxt,'muộn',x.mu.length?'#A3231A':''],[tien(o.dxA),'đơn xa']].map(([v,l,c])=>`<div><strong style="display:block;font-size:13.5px;color:${c||'#2B1A10'}">${v}</strong>${l}</div>`).join('')}</div>
      <div style="display:flex;align-items:center;gap:8px;font-size:12px;color:#7A6250">KPI<span style="flex:1;height:7px;border-radius:4px;background:#EADCC8;position:relative"><span style="position:absolute;left:0;top:0;bottom:0;width:${o.kpi}%;border-radius:4px;background:${kc}"></span></span><strong style="color:${kc}">${o.kpi}</strong><span>phạt ${o.phat.some(p=>p.duyet&&(p.lyGiam||''))?'':''}${tien(o.phatA)}</span></div>
      ${x.viec||x.chua?`<div style="display:flex;gap:5px;flex-wrap:wrap">${x.viec?chip(x.viec+' việc dở','vang'):''}${x.chua?chip(x.chua+' ngày chưa chấm','do'):''}</div>`:''}</div>`}).join('');
  return h;
}
function bangGon(S,m){
  const mau=k=>k>85?['#DDF1E4','#1F6B3F']:k>=80?['#FFF1DC','#8A4B10']:['#FDE4E1','#A3231A'];
  TD.moS=TD.moS||{};
  const dong=(x,i)=>{const o=x.o, mo=!!TD.moS[x.n.ma], km=mau(o.kpi), canh=[];
    if(x.chua) canh.push(`<span style="color:#A3231A">● ${x.chua} ngày chưa chấm</span>`);
    if(x.viec) canh.push(`<span style="color:#8A4B10">● ${x.viec} việc dở</span>`);
    if(x.tl) canh.push(`<span style="color:#D93B2B">● vừa trả lời</span>`);
    return `<div style="${i?'border-top:1px solid #F0E4D4;':''}">
      <button type="button" onclick="TD.moS['${x.n.ma}']=${!mo};veTD()" aria-expanded="${mo}" style="width:100%;display:flex;align-items:center;gap:10px;padding:11px 12px;border:0;background:${mo?'#F6EEE3':'transparent'};text-align:left;cursor:pointer;font-family:inherit;color:inherit">
        <span style="flex:1;min-width:0"><strong style="display:block;font-size:14.5px">${esc(x.n.ten)}${x.toi?' <span style="font-size:11px;font-weight:600;color:#1E4E8C">· bạn</span>':''}</strong><span style="display:block;font-size:11.5px;font-weight:600;margin-top:2px">${canh.length?canh.join(' &nbsp;'):'<span style="color:#1F6B3F">✓ Ổn</span>'}</span></span>
        <span style="width:62px;text-align:right"><strong style="display:block;font-size:16px">${so2(o.congQuyDoi)}</strong>${o.congPQD?`<span style="font-size:11px;color:#8A4B10">+${so2(o.congPQD)} chờ</span>`:''}</span>
        <span style="width:46px;display:flex;justify-content:flex-end"><span style="min-width:38px;text-align:center;padding:4px 0;border-radius:8px;background:${km[0]};color:${km[1]};font-weight:700;font-size:14px">${o.kpi}</span></span>
        <span aria-hidden="true" style="color:#9C8A78;font-size:12px">${mo?'▴':'▾'}</span></button>
      ${mo?`<div style="padding:0 12px 12px;background:#F6EEE3;display:flex;flex-direction:column;gap:8px"><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;font-size:11px;color:#7A6250;text-align:center">${[[o.ngayA,'ngày làm',''],[o.otTinh+'p','OT tính','#1F6B3F'],[x.phut+'p','phút muộn',x.phut?'#A3231A':''],[x.mu.length+' lần','đi muộn',x.mu.length?'#A3231A':''],[tien(o.phatA),'phạt',''],[tien(o.dxA),'đơn xa','']].map(([v,l,c])=>`<div style="background:#FFFBF5;border-radius:8px;padding:6px 2px"><strong style="display:block;font-size:13px;color:${c||'#2B1A10'}">${v}</strong>${l}</div>`).join('')}</div>
        <div style="display:flex;align-items:center;font-size:12px;color:#5C3A22"><span style="flex:1">${x.km?x.km.toLocaleString('vi-VN').replace(/,/g,'.')+' km · ':''}KPI ${o.kpi}${o.congPQD?' · '+so2(o.congPQD)+' công chờ duyệt':''}${x.toi?' · kế toán xác nhận':''}</span><a onclick="moCTNV('${x.n.ma}','${m}','cong')" style="font-weight:700;margin-right:10px">👁 Tóm tắt</a><a onclick="TD.v='nguoi';TD.p='${x.n.ma}';TD.fl='all';veTD();$('tabDuyet').scrollTop=0" style="font-weight:700">Từng ngày ›</a></div></div>`:''}</div>`};
  const sp=S.filter(x=>!x.toi).sort((a,b)=>(b.chua+b.viec)-(a.chua+a.viec)||b.o.congQuyDoi-a.o.congQuyDoi), ql=S.filter(x=>x.toi);
  return `<div class="card" style="padding:0;overflow:hidden;gap:0"><div style="display:flex;gap:10px;padding:8px 12px;background:#EADCC8;font-size:11px;font-weight:700;color:#5C3A22;letter-spacing:.3px"><span style="flex:1">NHÂN VIÊN · cần để ý xếp trên</span><span style="width:62px;text-align:right">CÔNG</span><span style="width:46px;text-align:right">KPI</span><span style="width:12px"></span></div>${sp.map(dong).join('')}</div>
    ${ql.length?`<div class="card" style="padding:0;overflow:hidden;gap:0">${ql.map(dong).join('')}</div>`:''}
    <div style="font-size:11.5px;color:#7A6250;display:flex;gap:10px;flex-wrap:wrap"><span>KPI:</span><span style="color:#1F6B3F;font-weight:700">■ trên 85</span><span style="color:#8A4B10;font-weight:700">■ 80–85</span><span style="color:#A3231A;font-weight:700">■ dưới 80</span></div>`;
}
function tdNguoi(m,nguoi){
  if(!TD.p) TD.p=nguoi[0].ma;
  const n=nguoi.find(x=>x.ma===TD.p)||nguoi[0], toi=n.ma===D.nv.ma, o=tkNV(n.ma,m), Q=D.duyet;
  const mu=o.phat.filter(x=>x.duyet), km=((Q.km||[]).find(k=>k.ma===n.ma&&k.thang===m)||{}).km;
  let h=`<select onchange="TD.p=this.value;veTD()" aria-label="Chọn nhân viên" style="min-height:44px;border-radius:10px;border:1px solid #D9C4A8;background:#FFFBF5;font:700 14px 'Be Vietnam Pro',system-ui,sans-serif;padding:0 10px">${nguoi.map(x=>`<option value="${x.ma}"${x.ma===n.ma?' selected':''}>${esc(x.ten)}</option>`).join('')}</select>`;
  h+=`<div style="background:#3E2216;color:#FBF3E8;border-radius:16px;padding:12px;display:flex;flex-direction:column;gap:8px"><div style="display:flex;align-items:center;gap:8px"><div style="flex:1;min-width:0;display:flex;align-items:baseline;gap:8px;flex-wrap:wrap"><strong style="font-size:30px">${so2(o.congQuyDoi)}</strong><span style="font-size:12.5px;color:#E9D8C4">công đã duyệt${o.congPQD?' (+'+so2(o.congPQD)+' chờ)':''}</span></div>${nutMat(`moCTNV('${n.ma}','${m}','cong')`,'Chi tiết',1)}</div>
    <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px">${[[o.ngayA,'ngày',0,'cong'],[o.otTinh+'p','OT tính',0,'ot'],[sumDY(mu,x=>x.muon)+'p','đi muộn','#F7A49B','phat'],[tien(o.phatA),'phạt',0,'phat'],[tien(o.dxA),'đơn xa',0,'dx']].map(([v,l,c,k])=>`<div role="button" tabindex="0" onclick="moCTNV('${n.ma}','${m}','${k}')" style="cursor:pointer;background:#52301F;border-radius:8px;padding:6px 2px;text-align:center"><strong style="display:block;font-size:12.5px;color:${c||'#FBF3E8'}">${v}</strong><span style="font-size:10.5px;color:#E9D8C4">${l}</span></div>`).join('')}</div>
    <div style="font-size:12px;color:#E9D8C4">Km: ${km?km.toLocaleString('vi-VN').replace(/,/g,'.')+' km · '+mocKm(km):'Quản lý nhập cuối tháng'}</div>
    <div style="display:flex;flex-wrap:wrap;gap:5px"><span role="button" tabindex="0" onclick="moCTNV('${n.ma}','${m}','kpi')" style="cursor:pointer;font-size:11.5px;font-weight:700;padding:2px 9px;border-radius:999px;background:#F2C14E;color:#3E2216">KPI ${o.kpi}</span>${o.tieuChi.map(t=>`<span style="font-size:11px;padding:2px 8px;border-radius:999px;background:#52301F;color:#E9D8C4">${t.ten} ${t.diem}/${t.max}</span>`).join('')}${o.hoTro?`<span style="font-size:11px;padding:2px 8px;border-radius:999px;background:#52301F;color:#8EE0AE">Hỗ trợ quán +${o.hoTro}</span>`:''}</div>
    ${toi?'<div style="font-size:11.5px;color:#F2C14E;line-height:1.45">Quản lý tự gửi chấm công, không qua bước duyệt quản lý. Kế toán đối chiếu ảnh Zalo và xác nhận cuối. KPI: Đúng giờ, Năng suất tự tính; mục khác do sếp/kế toán ghi.</div>':''}</div>`;
  const ngay=[], cuoi=m===D.homNay.slice(0,7)?D.homNay:cuoiThang(m);
  for(let s=cuoi;s.slice(0,7)===m;s=cong(s,-1)) ngay.push(s);
  const viec=dsViecDuyet().filter(v=>v.ma===n.ma);
  const dong=ngay.map(s=>{const rows=Q.chamCong.filter(r=>r.ma===n.ma&&r.ngay===s), td=Q.traoDoi.filter(t=>t.ma===n.ma&&t.ngay===s), v=viec.find(x=>x.ngay===s&&x.stage!=='done'&&!x.kieu), chua=!rows.length&&ngayChuaCham(n.ma,m,true).indexOf(s)>=0;
    return {s,rows,td,v,chua,off:rows.length&&rows.every(laNghi),moi:td.some(t=>t.nguoiGui===n.ma&&!t.daDocQL)}}).filter(x=>x.rows.length||x.chua);
  const dem={all:dong.length,do:dong.filter(x=>x.v).length,td:dong.filter(x=>x.td.length).length,chua:dong.filter(x=>x.chua).length};
  h+=`<div style="display:flex;flex-wrap:wrap;gap:6px">${[['all','Tất cả ngày'],['do','Còn dở'],['td','Có tin nhắn'],['chua','Chưa chấm']].map(([k,l])=>{const on=TD.fl===k;return `<button type="button" onclick="TD.fl='${k}';veTD()" aria-pressed="${on}" style="min-height:36px;padding:0 12px;border-radius:999px;border:1.5px solid ${on?'#3E2216':'#D9C4A8'};background:${on?'#3E2216':'#FFFBF5'};color:${on?'#FBF3E8':'#3E2216'};font-size:12.5px;font-weight:700;cursor:pointer">${l} ${dem[k]}</button>`}).join('')}</div>`;
  const L=dong.filter(x=>TD.fl==='all'||(TD.fl==='do'&&x.v)||(TD.fl==='td'&&x.td.length)||(TD.fl==='chua'&&x.chua));
  h+=`<div style="font-size:12px;color:#7A6250;line-height:1.45">Từng ngày hiện giống trang Lịch của shipper. Bấm 💬 để xem lịch sử duyệt & trao đổi ngày đó.</div>`;
  h+=L.map(x=>{const the=voiNV(n.ma,()=>theLich(x.s));
    const nut=x.chua&&!khoaThang(m)?`<button type="button" onclick="nhacCham(['${n.ma}'])" style="align-self:flex-start;min-height:34px;padding:0 12px;border-radius:999px;border:1.5px solid #A3231A;background:#FFF6F4;color:#A3231A;font:700 12.5px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer">Nhắc chấm công ›</button>`
      :x.v&&!toi&&khoaQL(x.s.slice(0,7))?`<span style="align-self:flex-start;display:inline-flex;align-items:center;gap:5px;min-height:30px;padding:0 11px;border-radius:999px;background:#EADCC8;color:#5C3A22;font:700 12px 'Be Vietnam Pro',system-ui,sans-serif">🔒 Đã khóa sổ</span>`:x.v&&!toi?`<button type="button" onclick="moDY('${esc(x.v.id)}')" style="align-self:flex-start;min-height:34px;padding:0 12px;border-radius:999px;border:0;background:#3E2216;color:#FBF3E8;font:700 12.5px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer">Xử lý ngay ›</button>`:'';
    return nut?`<div style="display:flex;flex-direction:column;gap:6px">${the}${nut}</div>`:the}).join('')||`<div class="card" style="text-align:center;color:#7A6250;padding:20px">Không có ngày nào.</div>`;
  return h;
}
function tdNguoiCu_(L,n,toi,Q){
  return L.map(x=>{const so=`<div style="width:34px;text-align:center;flex-shrink:0"><strong style="display:block;font-size:17px">${+x.s.slice(8)}</strong><span style="font-size:10.5px;color:#7A6250">${THU[thu(x.s)]}</span></div>`;
    if(x.chua) return `<div class="card" style="flex-direction:row;gap:10px;padding:10px 12px;background:#FFF6F4;border-color:#F2B8B0">${so}<div style="flex:1"><strong style="color:#A3231A">Chưa chấm công</strong><br><a onclick="nhacCham(['${n.ma}'])" style="font-size:12.5px;font-weight:700;color:#A3231A">Nhắc chấm công ›</a></div>${chip('Chưa chấm','do','align-self:flex-start')}</div>`;
    if(x.off) return `<div class="card" style="flex-direction:row;gap:10px;padding:10px 12px;background:#F6EEE3">${so}<div style="flex:1;color:#7A6250;font-weight:600">${esc(String(x.rows[0].ghiChu||'Ngày off').split(' · ').slice(0,2).join(' · ').replace(/^Ngày off$/,'Off · Ngày off'))}</div>${chip('Off','xam','align-self:flex-start')}</div>`;
    const part=x.rows.some(r=>r.tt==='Duyệt 1 phần'), cho=x.rows.some(r=>!daDuyet(r)), hoi=x.rows.some(r=>r.tt==='Hỏi lại');
    const st=hoi?chip('Chờ shipper','vang'):cho?chip(toi?'Chờ kế toán':'Chờ quản lý','vang'):part?chip('Duyệt 1 phần','vang','background:#FFE6D5;color:#C2410C'):chip('✓ Đã duyệt','xanh');
    const vv={rows:x.rows,dx:Q.donXa.filter(d=>d.ma===n.ma&&d.ngay===x.s),taoLuc:x.rows[0].taoLuc||x.s,ngay:x.s};
    const tags=theTag(vv), kp=(Q.kpi||[]).filter(k=>k.ma===n.ma&&k.ngay===x.s).map(k=>chip('KPI '+(k.diem>0?'+':'−')+Math.abs(k.diem)+' · '+esc(k.tieuChi),k.diem>0?'xanh':'do'));
    return `<div class="card" style="flex-direction:row;gap:10px;padding:10px 12px">${so}<div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:5px"><div style="display:flex;gap:6px;align-items:flex-start"><strong style="flex:1;font-size:13.5px">${tomCa(x.rows)}</strong>${st}${x.rows.length?`<button type="button" onclick="event.stopPropagation();moQC('${n.ma}','${x.s}')" aria-label="Xem lịch sử & trao đổi ngày này" style="position:relative;width:32px;height:32px;border-radius:50%;border:1px solid ${x.td.length?'#A8D5B8':'#D9C4A8'};background:${x.td.length?'#DDF1E4':'#FFFBF5'};color:${x.td.length?'#1F6B3F':'#8C735F'};cursor:pointer;flex-shrink:0;display:flex;align-items:center;justify-content:center">${svg('<path d="M21 12a8 8 0 0 1-11.5 7.2L4 21l1.8-5.5A8 8 0 1 1 21 12z"></path>',15)}${x.moi?'<span style="position:absolute;top:-2px;right:-2px;width:9px;height:9px;border-radius:50%;background:#D93B2B"></span>':''}</button>`:''}</div>
      ${tags.length||kp.length?`<div style="display:flex;flex-wrap:wrap;gap:4px">${tags.concat(kp).join('')}</div>`:''}
      ${x.v&&!toi&&khoaQL(x.s.slice(0,7))?`<span style="align-self:flex-start;display:inline-flex;align-items:center;gap:5px;min-height:30px;padding:0 11px;border-radius:999px;background:#EADCC8;color:#5C3A22;font:700 12px 'Be Vietnam Pro',system-ui,sans-serif">🔒 Đã khóa sổ</span>`:x.v&&!toi?`<button type="button" onclick="moDY('${esc(x.v.id)}')" style="align-self:flex-start;min-height:34px;padding:0 12px;border-radius:999px;border:0;background:#3E2216;color:#FBF3E8;font:700 12.5px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer">Xử lý ngay ›</button>`:''}</div></div>`}).join('')||`<div class="card" style="text-align:center;color:#7A6250;padding:20px">Không có ngày nào.</div>`;
  return h;
}
function xemTDNgay(ma,s){moQC(ma,s)}
function tdTrao(m,nguoi){
  const Q=D.duyet, CDS=[['all','Tất cả'],['KPI','KPI'],['OT','OT'],['Muộn/phạt','Đi muộn'],['Giờ làm','Quên ảnh'],['Đơn xa','Đơn xa']];
  let h=`<select onchange="TD.cp=this.value;veTD()" aria-label="Chọn nhân viên" style="min-height:44px;border-radius:10px;border:1px solid #D9C4A8;background:#FFFBF5;font:700 14px 'Be Vietnam Pro',system-ui,sans-serif;padding:0 10px"><option value="">Tất cả nhân viên</option>${nguoi.filter(n=>n.ma!==D.nv.ma).map(n=>`<option value="${n.ma}"${TD.cp===n.ma?' selected':''}>${esc(n.ten)}</option>`).join('')}</select>
    <div style="display:flex;flex-wrap:wrap;gap:6px">${CDS.map(([k,l])=>{const on=TD.tp===k;return `<button type="button" onclick="TD.tp='${k}';veTD()" aria-pressed="${on}" style="min-height:36px;padding:0 12px;border-radius:999px;border:1.5px solid ${on?'#3E2216':'#D9C4A8'};background:${on?'#3E2216':'#FFFBF5'};color:${on?'#FBF3E8':'#3E2216'};font-size:12.5px;font-weight:700;cursor:pointer">${l}</button>`}).join('')}</div>`;
  const nhom={}; Q.traoDoi.filter(t=>String(t.ngay).slice(0,7)===m&&(!TD.cp||t.ma===TD.cp)).forEach(t=>{const k=t.ma+'|'+t.ngay;(nhom[k]=nhom[k]||[]).push(t)});
  let ds=Object.keys(nhom).map(k=>{const L=nhom[k].sort((a,b)=>a.luc<b.luc?-1:1), ma=L[0].ma, s=L[0].ngay, cd=(L.find(t=>t.chuDe&&t.nguoiGui!==ma)||L[0]).chuDe||'Khác';
    const rows=Q.chamCong.filter(r=>r.ma===ma&&r.ngay===s), cuoi=L[L.length-1], dx=L.find(t=>t.loai==='Đề xuất');
    const st=L.some(t=>t.loai==='Chốt')||(rows.length&&rows.every(daDuyet)&&!dx)?['Đã chốt','xanh']:(rows.some(r=>(r.duyet||{}).phat)?['Chờ sếp','vang']:cuoi.nguoiGui===ma?['Mở','vang']:['Chờ shipper','vang']);
    const tieu=dx?dx.tieuChi+' '+(dx.diem<0?'−':'+')+Math.abs(dx.diem)+' điểm':(L.find(t=>t.nguoiGui!==ma)||L[0]).noiDung;
    return {k,ma,s,L,cd,st,cuoi,tieu,moi:cuoi.nguoiGui===ma&&!cuoi.daDocQL}});
  if(TD.tp!=='all') ds=ds.filter(x=>x.cd===TD.tp);
  const ng=[...new Set(ds.map(x=>x.s))].sort().reverse();
  h+=ng.length?ng.map(s=>{const L=ds.filter(x=>x.s===s);return `<div style="display:flex;align-items:center;gap:8px"><strong style="font-size:13px;white-space:nowrap">${thuDai(s)}${s===D.homNay?' · hôm nay':''}</strong><span style="flex:1;height:1px;background:#D9C4A8"></span><span style="font-size:12px;color:#7A6250">${L.length} trao đổi</span></div>`+L.map(x=>{const op=!!TD.mo[x.k], tn=esc(tenNV(x.ma)).split(' ').pop();
    return `<div class="card" style="gap:5px;padding:11px 12px;border:1.5px solid ${x.moi?'#F0C98A':'#E8D9C5'}"><div style="display:flex;align-items:center;gap:6px">${chip(esc(x.cd==='Giờ làm'?'Quên ảnh':x.cd==='Muộn/phạt'?'Đi muộn':x.cd),TOPIC[x.cd]||'xam')}<strong style="font-size:13.5px">${esc(tenNV(x.ma))}</strong><span style="margin-left:auto;display:flex;align-items:center;gap:6px">${x.moi?'<span style="width:8px;height:8px;border-radius:50%;background:#D93B2B"></span>':''}${chip(x.st[0],x.st[1])}</span></div>
      <strong style="font-size:13.5px">${esc(String(x.tieu).replace(/^Chốt:\s*/,'').slice(0,60))}</strong>
      <div style="font-size:12.5px;color:#7A6250;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${x.cuoi.nguoiGui===x.ma?tn:'Bạn'}: ${esc(x.cuoi.noiDung)}</div>
      <a onclick="TD.mo['${x.k}']=${op?0:1};veTD()" style="font-size:12.5px;font-weight:700">${op?'▴ Thu lại':'▾ Đọc trao đổi'}</a>
      ${op?`<div style="display:flex;flex-direction:column;gap:6px;border-top:1px dashed #E8D9C5;padding-top:8px">${x.L.map(t=>{const toi=t.nguoiGui!==x.ma;return `<div style="display:flex;flex-direction:column;align-items:${toi?'flex-end':'flex-start'};gap:2px"><span style="font-size:11px;color:#7A6250">${toi?esc(t.nguoiGui==='Quản lý'?'Bạn':t.nguoiGui):tn} · ${lucVN(t.luc)}</span><span style="max-width:85%;padding:7px 11px;border-radius:12px;font-size:13px;white-space:pre-wrap;background:${t.loai==='Chốt'?'#EEF8F1':toi?'#3E2216':'#F1E6D7'};color:${t.loai==='Chốt'?'#1F6B3F':toi?'#FBF3E8':'#2B1A10'}">${fmtTin(t.noiDung)}</span></div>`}).join('')}
        <a onclick="moQC('${x.ma}','${x.s}')" style="font-size:12.5px;font-weight:700">Mở để trả lời ›</a></div>`:''}</div>`}).join('')}).join('')
    :`<div class="card" style="text-align:center;color:#7A6250;padding:20px">Không có trao đổi nào.</div>`;
  return h;
}
function tdBaoCao(m,nguoi){
  const S=soLieuTD(m,nguoi);
  let h=theNhanSu(m,nguoi)+`<div style="font-size:12px;color:#7A6250">So sánh nhanh ${tenThang(m).toLowerCase()} · số đã duyệt</div>`;
  const MET={cong:['Ngày công','công',x=>x.o.congQuyDoi,v=>so1(v)+' công'],ot:['OT','phút',x=>x.o.otTinh,v=>v+' phút'],muon:['Đi muộn','phút',x=>x.phut,v=>v+' phút'],km:['Km','km',x=>x.km,v=>v?v.toLocaleString('vi-VN').replace(/,/g,'.')+' km':'—'],kpi:['KPI','điểm',x=>x.o.kpi,v=>v+' điểm']};
  const dau=k=>{const f=MET[k][2], s=S.slice().sort((a,b)=>f(b)-f(a));return f(s[0])?s[0]:null};
  const O=[['cong','🏆 Công cao nhất','#1F6B3F','#FFFBF5'],['ot','⏱ OT nhiều nhất','#1F6B3F','#FFFBF5'],['km','🛵 Km nhiều nhất','#1E4E8C','#FFFBF5'],['muon','⚠ Muộn nhiều nhất','#A3231A','#FFF6F4']];
  h+=`<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px">${O.map(([k,t,c,bg])=>{const x=dau(k), on=TD.met===k;return `<button type="button" onclick="TD.met='${k}';veTD()" aria-pressed="${on}" style="text-align:left;border-radius:12px;padding:9px 11px;border:1.5px solid ${on?'#3E2216':k==='muon'?'#F2B8B0':'#E8D9C5'};background:${on?'#F4ECE2':bg};cursor:pointer;font-family:inherit"><div style="font-size:11.5px;font-weight:700;color:${c}">${t}</div><div style="font-size:14.5px;font-weight:700;color:#2B1A10">${x?esc(x.n.ten):'—'}</div><div style="font-size:12px;color:#5C3A22">${x?MET[k][3](MET[k][2](x)):k==='km'?'chưa nhập km tháng này':'không có'}</div></button>`}).join('')}</div>`;
  h+=`<div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px">${Object.keys(MET).map(k=>{const on=TD.met===k;return `<button type="button" onclick="TD.met='${k}';veTD()" aria-pressed="${on}" style="min-height:36px;border-radius:999px;border:1.5px solid ${on?'#3E2216':'#D9C4A8'};background:${on?'#3E2216':'#FFFBF5'};color:${on?'#FBF3E8':'#3E2216'};font-size:12px;font-weight:700;cursor:pointer">${MET[k][0]}</button>`}).join('')}</div>`;
  const M=MET[TD.met], f=M[2], L=S.slice().sort((a,b)=>f(b)-f(a)), max=Math.max(1,...L.map(f)), tb=L.reduce((a,x)=>a+f(x),0)/L.length;
  h+=`<div class="card" style="gap:8px"><div style="display:flex;justify-content:space-between;align-items:baseline"><strong style="font-size:14.5px">${M[0]} (cao → thấp)</strong><span style="font-size:12px;color:#7A6250">TB đội: ${TD.met==='cong'?so1(tb):Math.round(tb)} ${M[1]}</span></div>
    ${L.map((x,i)=>{const v=f(x);return `<div style="display:flex;flex-direction:column;gap:3px"><div style="display:flex;align-items:center;gap:8px;font-size:13.5px"><span style="width:16px;color:#7A6250">${i+1}</span><strong style="flex:1">${esc(x.n.ten)}</strong>${i===0&&v?chip(TD.met==='muon'?'Muộn nhất':'Dẫn đầu',TD.met==='muon'?'do':'xanh'):''}<strong>${M[3](v)}</strong></div><span style="margin-left:24px;height:7px;border-radius:4px;background:#EADCC8;position:relative"><span style="position:absolute;left:0;top:0;bottom:0;width:${v/max*100}%;border-radius:4px;background:${i===0?(TD.met==='muon'?'#A3231A':'#3E2216'):'#C9AE8C'}"></span></span></div>`}).join('')}</div>
    <p class="ghi">Bấm một ô dẫn đầu để xem biểu đồ chỉ tiêu đó. Đi muộn: người đứng đầu là người muộn nhiều phút nhất.</p>`;
  return h;
}
/* ===== Hội thoại theo ngày của 1 shipper (quản lý xem lại & trả lời, có ảnh) ===== */
let QC={ma:'',ngay:'',anh:[],dang:false};
function boLuongTD(ma,s){return (D.duyet.traoDoi||[]).filter(t=>t.ma===ma&&t.ngay===s&&t.loai!=='Km').sort((a,b)=>String(a.luc)<String(b.luc)?-1:1)}
function bongTD(t,ma){
  const sp=t.nguoiGui===ma, ten=sp?esc(String(tenNV(ma)).split(' ').pop()):(t.nguoiGui==='Quản lý'||t.nguoiGui===D.nv.ma?'Bạn':esc(t.nguoiGui));
  const anh=(t.anh||[]).length?`<div style="display:flex;gap:6px;justify-content:${sp?'flex-start':'flex-end'}">${t.anh.map((id,i)=>`<img src="${urlAnh(id,300)}" onerror="anhDuPhong(this,'${/^data:/.test(id)?'data:':esc(id)}',300)" onclick="moAnh('${/^data:/.test(id)?'':esc(id)}')" alt="Ảnh ${i+1}" style="width:${t.anh.length===1?140:76}px;height:${t.anh.length===1?140:76}px;object-fit:cover;border-radius:10px;border:1px solid #E8D9C5;cursor:zoom-in">`).join('')}</div>`:'';
  if(t.loai==='Kết quả') return theKetQua(t,ten,lucVN(t.luc));
  if(t.loai==='Chốt') return `<div style="align-self:stretch;background:#EEF8F1;border:1px solid #BFE3CC;border-radius:12px;padding:8px 10px;font-size:13px;color:#1F6B3F"><strong>✓ ${fmtTin(t.noiDung)}</strong><div style="font-size:11px;color:#5C7A66">${ten} · ${lucVN(t.luc)}</div></div>`;
  if(t.loai==='Đề xuất') return `<div style="align-self:stretch;background:#FFF6F4;border:1px solid #F2B8B0;border-radius:12px;padding:8px 10px;font-size:13px"><strong style="color:#A3231A">Đề xuất ${t.diem<0?'trừ':'cộng'} ${Math.abs(t.diem)} điểm ${esc(t.tieuChi)}</strong> · ${esc(t.ttDeXuat||'')}<div>${fmtTin(t.noiDung)}</div><div style="font-size:11px;color:#7A6250">${ten} · ${lucVN(t.luc)}</div></div>`;
  return `<div style="display:flex;flex-direction:column;align-items:${sp?'flex-start':'flex-end'};gap:3px"><span style="font-size:11px;color:#7A6250">${ten} · ${lucVN(t.luc)}${t.loai==='Hỏi'?' · <strong style="color:#8A4B10">hỏi lại</strong>':''}${t.chuDe?' '+nhanCD(t.chuDe):''}</span>${t.noiDung?`<span style="max-width:85%;padding:8px 12px;border-radius:14px;font-size:13.5px;line-height:1.45;white-space:pre-wrap;background:${sp?'#F1E6D7':'#3E2216'};color:${sp?'#2B1A10':'#FBF3E8'}">${fmtTin(t.noiDung)}</span>`:''}${anh}</div>`;
}
let QCM=null, XEM_QL=null, chatRieng=false;
function vaiThat(){return D.nv.vaiThat||D.nv.vaiTro}
function tenGuiToi(){return ({quan_ly:'Quản lý',lanh_dao:'Ban lãnh đạo',ke_toan:'Kế toán'})[vaiThat()]||'Quản lý'}
function coRieng(){return !!QCM&&(D.nv.vaiTro==='lanh_dao'||D.nv.vaiTro==='quan_ly'||XEM_QL&&tenGuiToi()!=='Quản lý')}
function moQC(ma,s){KMC=null;QC={ma,ngay:s,anh:[],dang:false};if(chatNgay!==s||!QCM||QCM.ma!==ma)$('chatO').value='';QCM={ma};chatNgay=null;moChat(s)}
function voiNV(ma,fn){if(XEM_QL===ma)return fn();const Q=D.duyet,bk=[D.chamCong,D.donXa,D.kpi,D.traoDoi,D.tin,D.nv,D.km],toi=tenGuiToi();
  try{D.chamCong=Q.chamCong.filter(r=>r.ma===ma);D.donXa=Q.donXa.filter(r=>r.ma===ma);D.kpi=(Q.kpi||[]).filter(k=>k.ma===ma);
    D.traoDoi=Q.traoDoi.filter(t=>t.ma===ma).map(t=>Object.assign({},t,{tuSP:t.nguoiGui===ma,cuaToi:t.nguoiGui===toi||t.nguoiGui===bk[5].ma,daDoc:t.nguoiGui===ma?!!t.daDocQL:true,nguoiGui:t.nguoiGui===ma?String(tenNV(ma)):t.nguoiGui,traLoi:t.traLoi||t.tin||''}));
    D.tin=(Q.tinGui||[]).filter(t=>t.guiToi!=='ALL'&&(t.guiToi||[]).indexOf(ma)>=0).map(t=>({id:t.id,luc:t.luc,chuDe:t.chuDe,noiDung:t.noiDung,nguoiGui:'Bạn',rieng:true,anh:t.anh||[]}));
    D.km=(Q.km||[]).filter(k=>k.ma===ma);D.nv=Object.assign({},bk[5],{vaiTro:'shipper',vaiThat:bk[5].vaiTro,ngayVao:(Q.nv.find(n=>n.ma===ma)||{}).ngayVao||''}); XEM_QL=ma; return fn()}
  finally{[D.chamCong,D.donXa,D.kpi,D.traoDoi,D.tin,D.nv,D.km]=bk;XEM_QL=null}}
function laSP(t){return XEM_QL?!!t.tuSP:!!t.cuaToi}
function dongQC(){$('qcNen').classList.add('an');QC.ma='';if(tab==='duyet')veDuyet()}
function veQC(){
  const L=boLuongTD(QC.ma,QC.ngay), rows=D.duyet.chamCong.filter(r=>r.ma===QC.ma&&r.ngay===QC.ngay), ghi=rows.length?ghiChuNgay(rows):'';
  $('qcDau').innerHTML=`<div style="flex:1"><strong style="font-size:16px">${esc(tenNV(QC.ma))} · ${thuDai(QC.ngay)}</strong><div style="font-size:12px;color:#7A6250">${rows.length?tomCa(rows):'Trao đổi theo ngày'}</div></div><button type="button" onclick="dongQC()" aria-label="Đóng" style="width:36px;height:36px;border-radius:50%;border:0;background:#F1E6D7;font-size:16px;cursor:pointer">✕</button>`;
  $('qcDs').innerHTML=(ghi||dongAnh(rows)?`<div style="background:#F1E6D7;border-radius:12px;padding:8px 12px;font-size:12.5px;line-height:1.5;color:#5C3A22"><strong>📌 Shipper ghi lúc chấm công:</strong>${ghi?'<br>'+ghi:''}${dongAnh(rows)}</div>`:'')+(L.length?L.map(t=>bongTD(t,QC.ma)).join(''):'<div style="text-align:center;color:#7A6250;font-size:13px;padding:16px">Chưa có trao đổi nào cho ngày này.</div>');
  $('qcAnh').innerHTML=QC.anh.map((a,i)=>`<div style="position:relative"><img src="${a}" alt="Ảnh ${i+1}" style="width:56px;height:56px;object-fit:cover;border-radius:8px;border:1px solid #D9C4A8"><button type="button" onclick="QC.anh.splice(${i},1);veQC()" aria-label="Bỏ ảnh" style="position:absolute;top:-6px;right:-6px;width:22px;height:22px;border-radius:50%;border:2px solid #FFFBF5;background:#2B1A10;color:#fff;font-size:10px;cursor:pointer">✕</button></div>`).join('');
  $('qcAnh').classList.toggle('an',!QC.anh.length);
  if(!QC.cd){const c=[...L].reverse().find(t=>t.chuDe&&t.loai!=='Kết quả');QC.cd=c?c.chuDe:''}
  $('qcCD').innerHTML='<span style="font-size:11.5px;color:#7A6250;align-self:center;white-space:nowrap">Về:</span>'+CHU_DE.map(([cd,bg,fg])=>{const on=QC.cd===cd;return `<button type="button" onclick="QC.cd=QC.cd==='${cd}'?'':'${cd}';veQC()" aria-pressed="${on}" style="flex-shrink:0;min-height:32px;padding:0 12px;border-radius:999px;border:1.5px solid ${on?fg:'#E2D3BF'};background:${on?bg:'#fff'};color:${on?fg:'#5C3A22'};font-size:12.5px;font-weight:${on?700:500};cursor:pointer;white-space:nowrap">${on?'✓ ':''}${cd}</button>`}).join('');
  setTimeout(()=>{const d=$('qcDs');d.scrollTop=d.scrollHeight},0);
}
async function themAnhQC(files){for(const f of [...files].filter(f=>String(f.type).indexOf('image/')===0).slice(0,3-QC.anh.length)){try{QC.anh.push(await nhoAnh(f))}catch(e){}}veQC()}
function guiQC(){
  const nd=$('qcO').value.trim(); if((!nd&&!QC.anh.length)||QC.dang) return; QC.dang=true;
  const L=boLuongTD(QC.ma,QC.ngay), cd=QC.cd||((L.slice().reverse().find(t=>t.chuDe))||{}).chuDe||'Khác';
  QC.dang=false; const ma=QC.ma, ngay=QC.ngay, anhD=QC.anh.slice();
  chayNen('guiTraoDoiQL',[ma,ngay,nd,cd,anhD.map(a=>({data:a.split(',')[1],mime:'image/jpeg'}))],{lam:()=>{
      D.duyet.traoDoi.push({id:'tam'+Date.now(),ma:ma,ngay:ngay,luc:lucMay(),nguoiGui:'Quản lý',noiDung:nd,loai:'',chuDe:cd,anh:anhD,daDocQL:true});
      QC.anh=[];$('qcO').value='';veQC();demDuyet()},
    hoan:()=>{if(moNen('qcNen')&&QC.ma===ma&&QC.ngay===ngay){if(!$('qcO').value)$('qcO').value=nd;QC.anh=anhD;veQC()}},giuMan:true});
}
/* ================= CHUYỂN MỤC ================= */
let tab='nha';
let tabTruoc='nha';
const TIEU_DE={duyet:['Duyệt','Quản lý',0],tb:['Thông báo','Lưu 45 ngày gần nhất',0],nha:['JERRY SHIP','Chấm công giao hàng',1],cham:['Chấm công','Chọn ngày rồi khai giờ',1],lich:['Lịch chấm công','Xem lại kết quả từng ngày',1],kq:['Kết quả tháng','',2],toi:['Tôi','Hồ sơ · tài khoản lương · quy định',0]};
function chuyenTab(t){
  if(t==='tb'&&tab!=='tb') tabTruoc=tab;
  tab=t;
  $('hLui').classList.toggle('an',t!=='tb'); $('hVeDuyet').classList.add('an');
  document.querySelectorAll('#nav a').forEach(x=>x.classList.toggle('on',x.dataset.tab===t));
  ({nha:'tabNha',cham:'tabCham',lich:'tabLich',kq:'tabKq',toi:'tabToi'});
  [['nha','tabNha'],['cham','tabCham'],['lich','tabLich'],['kq','tabKq'],['toi','tabToi'],['tb','tabTb'],['duyet','tabDuyet']].forEach(([k,id])=>$(id).classList.toggle('an',k!==t));
  const td=TIEU_DE[t]; $('hTieuDe').textContent=td[0];
  $('hPhu').textContent=t==='kq'&&D?D.nv.ten+' · '+D.nv.ma:td[1];
  $('hTieuDe').style.fontSize=t==='nha'?'15px':'18px'; $('hTieuDe').style.letterSpacing=t==='nha'?'.5px':'0';
  $('hLogo').classList.toggle('an',td[2]!==1); $('hNguoi').classList.toggle('an',td[2]!==1); $('hChuong').style.display=td[2]===1?'flex':'none';
  $('hBadge').classList.toggle('an',t!=='kq');
  dongCT(); dongChat(); dongDY(); if($('qcNen'))$('qcNen').classList.add('an'); veHienTai();
  if(t==='duyet'&&D.duyet){$('hTieuDe').textContent=CC_DAU[DY.cc][0];$('hPhu').textContent=CC_DAU[DY.cc][1]();$('hVeDuyet').classList.add('an')}
  const el={nha:'tabNha',cham:'tabCham',lich:'tabLich',kq:'tabKq',toi:'tabToi',tb:'tabTb',duyet:'tabDuyet'}[t]; $(el).scrollTop=0;
}
function veHienTai(){if(!D)return; if(LD.laLD()){if(!LD.dangGo())LD.ve();return} demChuong(); const ct=$('chamToi'); if(ct) ct.classList.add('an'); if(tab==='nha')veTrangChu(); else if(tab==='cham')veChamCong(); else if(tab==='lich')veLich(); else if(tab==='kq')veKetQua(); else if(tab==='toi')veToi(); else if(tab==='tb')veTB(); else if(tab==='duyet')veDuyet(); demDuyet()}
function moChamCong(s,mode){sel=s;tuan=dauTuan(s);F=null;if(mode){taoForm();F.mode=mode}chuyenTab('cham')}
document.querySelectorAll('#nav a').forEach(a=>a.onclick=()=>{if(a.dataset.tab==='duyet')DY.cc='duyet';chuyenTab(a.dataset.tab)});

/* ================= TỰ CẬP NHẬT & LƯU NHANH ================= */
let dongBo=0, dangLamMoi=false, lanLamMoi=Date.now();
function lucMay(){const d=new Date(),p=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+' '+p(d.getHours())+':'+p(d.getMinutes())}
function batDongBo(k){dongBo=Math.max(0,dongBo+k);if(typeof veHang==='function')veHang();else{const el=$('dongBoChip');if(el)el.classList.toggle('an',!dongBo)}}
window.addEventListener('beforeunload',e=>{if(dongBo||(typeof hangDangGui!=='undefined'&&Object.keys(hangDangGui).length)){e.preventDefault();e.returnValue='';}});
function taoDongTam(f){
  const anh=(Fbak_anh(f)), qa=f.quenAnh?'Quên ảnh: '+f.quenAnh:'';
  const c={ngay:f.ngay,tt:'Chờ duyệt',taoLuc:lucMay(),otDuyet:null,phatTT:null,lyDoGiam:'',muon:0,som:0,lyDoSom:'',ot:0,coPhep:false,phepRaw:'',kt:'',vao:'',ra:'',ghiChu:'',anh:[],tam:true};
  const rows=[];
  if(f.mode==='ca') (f.blocks||[]).forEach(b=>{const ph=b.muon>0?(f.phep||''):'';rows.push(Object.assign({},c,{ca:b.ca,vao:b.vao,ra:b.ra,muon:b.muon,som:b.som,lyDoSom:b.lyDoSom||'',ot:b.ot,cong:b.cong,ghiChu:f.ghiChu||'',phepRaw:ph,coPhep:/trước|^x$|^có/i.test(ph),kt:qa,anh:anh}))});
  else rows.push(Object.assign({},c,{ca:'Nghỉ',cong:0,anh:anh,ghiChu:[f.nghi.lyDo,f.nghi.coNgoai?'Có hỗ trợ ngoài ca':'',f.nghi.ghiChu].filter(String).join(' · ')}));
  (f.ngoai||[]).forEach(n=>rows.push(Object.assign({},c,{ca:'Ngoài ca',vao:n.vao,ra:n.ra,ot:n.phut,cong:0,ghiChu:[n.lyDo,n.ghiChu].filter(String).join(' · '),kt:qa})));
  const dx=[]; if(f.mode==='ca'||(f.nghi&&f.nghi.coNgoai))(f.donXa||[]).forEach(d=>{for(let i=0;i<d.n;i++)dx.push({ngay:f.ngay,ten:d.ten,tien:d.gia,tt:'Chờ duyệt'})});
  return {rows:rows,dx:dx};
}
function Fbak_anh(f){return (f.anhCu||[]).concat((f.anhMoi||[]).map(a=>'data:image/jpeg;base64,'+a.data)).slice(0,3)}
function saoD(){try{return structuredClone(D)}catch(e){return JSON.parse(JSON.stringify(D))}}
function chayNen(ham,args,o){
  o=o||{}; const bak=saoD();
  try{o.lam&&o.lam()}catch(e){}
  batDongBo(1);
  google.script.run.withSuccessHandler(d=>{batDongBo(-1);if(!dongBo&&d&&d.nv)apDungMoi(d);try{o.xong&&o.xong(d)}catch(x){}})
    .withFailureHandler(e=>{batDongBo(-1);if(!dongBo)D=bak;try{o.hoan&&o.hoan(e)}catch(x){}
      if(!(o.hoan&&o.giuMan))veHienTai(); if(!o.im)baoNhanh('Chưa lưu được: '+loiGon(e)); if(!dongBo)setTimeout(lamMoiNgam,1500)})
    [ham](doc('jship_token'),...args);
}
function soTB(){try{return dsThongBao().filter(x=>x.can||x.moi).length}catch(e){return 0}}
function dangSoan(){const a=document.activeElement;return !!(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))}
function moNen(id){const el=$(id);return !!(el&&!el.classList.contains('an'))}
function apDungMoi(d,truoc){
  const cu=D; D=d; D.nv.vaiTro=String(D.nv.vaiTro||'').trim().toLowerCase(); hangPhu(); luuD(); ghiCN('↻ Cập nhật '+lucMay().slice(11,16));
  const base=ba_thang(), them=((cu&&cu.daTai)||[]).filter(m=>base.indexOf(m)<0);
  if(them.length){const inM=r=>them.indexOf(String(r.ngay||'').slice(0,7))>=0;
    D.chamCong=D.chamCong.concat(cu.chamCong.filter(inM)); D.donXa=D.donXa.concat(cu.donXa.filter(inM)); D.kpi=D.kpi.concat(cu.kpi.filter(k=>them.indexOf(k.thang)>=0)); D.daTai=base.concat(them);}
  if(typeof TD!=='undefined'&&TD&&TD.tai) TD.tai={};
  demChuong(); if(typeof demDuyet==='function') demDuyet(); const ct=$('chamToi'); if(ct) ct.classList.add('an');
  if(moNen('chatNen')&&chatNgay) veChat();
  if(moNen('qcNen')&&typeof veQC==='function') veQC();
  if(!(dangSoan()||moNen('dyNen')||moNen('ctNen')||(tab==='cham'&&F))) veHienTai();
  if(truoc!=null&&soTB()>truoc) baoNhanh('🔔 Có thông báo mới');
}
function lamMoiNgam(ep){
  if(dangLamMoi&&Date.now()-lanLamMoi>60000)dangLamMoi=false;
  if(!D||dangLamMoi||(dongBo&&!ep)||dangGui||dangGuiChat||document.hidden||!doc('jship_token')) return;
  dangLamMoi=true; const truoc=soTB(); if(ep)ghiCN('↻ Đang cập nhật…');
  google.script.run.withSuccessHandler(d=>{dangLamMoi=false;lanLamMoi=Date.now();if(d&&d.nv&&!dongBo&&!dangGui)apDungMoi(d,truoc)})
    .withFailureHandler(e=>{dangLamMoi=false;lanLamMoi=Date.now();ghiCN('⚠ Chưa cập nhật được · chạm để thử lại');if(loiPhien(e)){luu('jship_token',null);hienMan('manDangNhap')}}).layTrangChu(doc('jship_token'));
}
setInterval(()=>{lamMoiNgam();if(hangDoc().length)guiHang()},30000);
['pageshow','focus','online'].forEach(ev=>window.addEventListener(ev,()=>{if(!D)return;guiHang();if(Date.now()-lanLamMoi>8000)lamMoiNgam()}));
let lucAn=0;
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){lucAn=Date.now();return}
  if(lucAn&&Date.now()-lucAn>180000&&D&&!dongBo&&!(tab==='cham'&&F)&&!dangSoan()){try{dongChat();dongDY();dongCT();if($('qcNen'))$('qcNen').classList.add('an')}catch(e){}sel=D.homNay;tuan=dauTuan(sel);if(LD.laLD())LD.tab('home');else chuyenTab('nha');window.scrollTo(0,0)}
  guiHang();if(Date.now()-lanLamMoi>8000)lamMoiNgam()});

/* ================= CHẤM CÔNG ================= */
let F=null, dangGui=false, daLuu=null;
const KHUNG={A:[420,660],B:[660,900],C:[900,1140]};
const LY_DO_NGOAI=['Hỗ trợ quán','Đơn sỉ','Việc quản lý'];
const ICO_GIO='<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg>';
function toM(t){const p=String(t||'0:0').split(':');return(+p[0]||0)*60+(+p[1]||0)}
function fm(m){return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')}
function so2(n){return String(Math.round(n*100)/100).replace('.',',')}
const LA_IOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function oGio(val,onchange){return `<label class="o-gio"><span class="gio-hien${val?'':' trong'}">${val||'--:--'}</span><input class="fld-an" type="time" value="${val||''}" data-v="${val||''}" data-cb="${esc(onchange)}" aria-label="Chọn giờ" onclick="try{this.showPicker()}catch(e){}" oninput="hienGio(this)" onchange="hienGio(this);if(!LA_IOS)chotGio(this)" onblur="chotGio(this)">${ICO_GIO}</label>`}
function hienGio(el){const h=el.previousElementSibling;if(h){h.textContent=el.value||el.dataset.v||'--:--';h.classList.toggle('trong',!(el.value||el.dataset.v))}}
function chotGio(el){if(!el.isConnected)return;const v=el.value;if(!v){el.value=el.dataset.v||'';hienGio(el);return}if(v===el.dataset.v)return;el.dataset.v=v;try{(new Function(el.dataset.cb)).call(el)}catch(e){baoNhanh('Lỗi chọn giờ: '+e.message)}}
let CG=null;
function moChonGio(b){const v=b.dataset.v||'';CG={cb:b.dataset.cb,h:v?+v.slice(0,2):null,m:v?+v.slice(3,5):null};let n=$('cgNen');if(!n){n=document.createElement('div');n.id='cgNen';n.style.cssText='position:fixed;inset:0;z-index:80;background:rgba(43,26,16,.45);display:flex;align-items:flex-end;justify-content:center';n.onclick=e=>{if(e.target===n)dongChonGio()};document.body.appendChild(n)}n.classList.remove('an');veChonGio(true)}
function dongChonGio(){const n=$('cgNen');if(n)n.classList.add('an');CG=null}
function veChonGio(cuon){if(!CG)return;const n=$('cgNen'),hh=CG.h,mm=CG.m,o=(v,on,k)=>`<button type="button" data-k="${k}" onclick="chonGioO('${k}',${v})" style="display:block;width:100%;min-height:40px;border:0;border-radius:9px;background:${on?'#3E2216':'transparent'};color:${on?'#FBF3E8':'#2B1A10'};font:${on?700:500} 17px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer">${String(v).padStart(2,'0')}</button>`;
  const cot=(k,L,cur)=>`<div id="cg_${k}" style="flex:1;height:220px;overflow-y:auto;border-radius:12px;background:#F6EBDD;padding:4px">${L.map(v=>o(v,v===cur,k)).join('')}</div>`;
  const H=[...Array(24).keys()],M=[...Array(60).keys()];
  n.innerHTML=`<div role="dialog" aria-label="Chọn giờ" style="width:100%;max-width:440px;background:#FFFBF5;border-radius:18px 18px 0 0;padding:14px 14px 20px;box-sizing:border-box;display:flex;flex-direction:column;gap:10px">
   <div style="display:flex;align-items:center"><b style="flex:1;font-size:15px">Chọn giờ</b><span style="font-size:26px;font-weight:700;color:#3E2216;letter-spacing:1px">${hh==null?'--':String(hh).padStart(2,'0')}:${mm==null?'--':String(mm).padStart(2,'0')}</span></div>
   <div style="display:flex;gap:8px;font-size:11.5px;color:#7A6250;text-align:center"><span style="flex:1">Giờ</span><span style="flex:1">Phút</span></div>
   <div style="display:flex;gap:8px">${cot('h',H,hh)}${cot('m',M,mm)}</div>
   <div style="display:flex;gap:8px"><button type="button" class="btn bs" style="flex:1" onclick="dongChonGio()">Hủy</button><button type="button" class="btn bp" style="flex:2;${hh==null?'opacity:.5':''}" ${hh==null?'disabled':''} onclick="xongChonGio()">Xong ${hh==null?'':String(hh).padStart(2,'0')+':'+String(mm==null?0:mm).padStart(2,'0')}</button></div></div>`;
  ['h','m'].forEach(k=>{const c=$('cg_'+k),v=k==='h'?(hh==null?6:hh):(mm==null?0:mm);if(c&&cuon!==false){c.scrollTop=Math.max(0,v*40-80)}else if(c&&CG['s'+k]!=null)c.scrollTop=CG['s'+k]})}
function chonGioO(k,v){['h','m'].forEach(x=>{const c=$('cg_'+x);if(c)CG['s'+x]=c.scrollTop});CG[k]=v;veChonGio(false)}
function xongChonGio(){if(!CG||CG.h==null)return;const v=String(CG.h).padStart(2,'0')+':'+String(CG.m==null?0:CG.m).padStart(2,'0'),cb=CG.cb;dongChonGio();try{(new Function(cb)).call({value:v})}catch(e){baoNhanh('Lỗi chọn giờ: '+e.message)}}
const GHI_CHU_NGOAI='Là lần bạn được gọi lên <strong>hỗ trợ quán</strong> (đi đơn sỉ, phụ quán, việc quản lý giao…) <strong>ngoài giờ ca, không nối liền với ca</strong>. VD: làm ca A xong về, 14h–16h quay lại hỗ trợ. Một ngày có thể nhiều lần; quản lý xác nhận thì được tính OT. <span style="color:#7A6250">Ở lại muộn ngay sau ca là OT của ca → khai ở ô Giờ ra.</span>';

function daGui(){
  const rows=D.chamCong.filter(r=>r.ngay===sel&&!daDuyet(r));
  return {rows, ca:rows.filter(r=>chuCa(r).length), ngoai:rows.filter(r=>!laNghi(r)&&!chuCa(r).length), nghi:rows.find(laNghi),
          dx:D.donXa.filter(d=>d.ngay===sel&&d.tt!=='Đã duyệt')};
}
function tachNgoai(r){const p=String(r.ghiChu||'').split(' · ');let lyDo='Hỗ trợ quán';if(LY_DO_NGOAI.indexOf(p[0])>=0)lyDo=p.shift();return {vao:r.vao,ra:r.ra,lyDo,note:p.join(' · ')}}

function taoForm(){
  const G=daGui();
  F={mode:'ca',S:{A:false,B:false,C:false},times:{},phep:'',anh:false,anhNote:'',er:'',erT:'',ot:false,otMode:'all',otOther:'',
     dx:{},note:'',coNgoai:false,ngoai:[],ngoaiMo:false,reason:'Ngày off',nghiNote:'',loi:'',sua:G.rows.length>0&&!G.rows.every(r=>r.tt==='Mở khóa')};
  if(G.ca.length){
    let otSum=0,raw=0;
    G.ca.forEach(r=>{
      const c=chuCa(r); c.forEach(k=>F.S[k]=true); F.times[c.join('')]={vao:r.vao,ra:r.ra};
      otSum+=r.ot; raw+=Math.max(0,toM(r.ra)-KHUNG[c[c.length-1]][1]);
      if(r.lyDoSom==='Hết đơn')F.er='hetdon'; else if(r.lyDoSom==='Xin phép trước'){F.er='xinphep';F.erT='truoc'} else if(r.lyDoSom==='Xin phép đột xuất'){F.er='xinphep';F.erT='dotxuat'}
      if(r.phepRaw==='Báo trước 30p')F.phep='truoc'; else if(r.phepRaw==='Báo chưa đủ 30p')F.phep='chua';
      if(r.ghiChu)F.note=r.ghiChu;
    });
    if(otSum>0){F.ot=true; if(otSum<raw){F.otMode='other';F.otOther=String(otSum)}}
    G.dx.forEach(d=>{if(D.dsDonXa.some(x=>x.ten===d.ten))F.dx[d.ten]=(F.dx[d.ten]||0)+1});
  }
  const qa=G.rows.find(r=>/^Quên ảnh/.test(r.kt)); if(qa){F.anh=true;F.anhNote=qa.kt.replace(/^Quên ảnh:\s*/,'')}
  F.ngoai=G.ngoai.map(tachNgoai); F.coNgoai=F.ngoai.length>0;
  F.hinh=((G.rows.find(r=>r.anh&&r.anh.length)||{}).anh||[]).slice();
  if(G.nghi&&!G.ca.length){
    F.mode='nghi';
    const p=G.nghi.ghiChu.split(' · ').filter(x=>!/có hỗ trợ ngoài ca/i.test(x));
    if(['Ngày off','Xin nghỉ, đã báo quản lý','Ốm / việc đột xuất'].indexOf(p[0])>=0)F.reason=p.shift();
    F.nghiNote=p.join(' · ');
  }
}

function tinh(){
  const gs=[];let cur=null;
  if(F.mode==='ca')['A','B','C'].forEach(k=>{if(F.S[k]){if(cur){cur.ks.push(k);cur.e=KHUNG[k][1]}else{cur={ks:[k],s:KHUNG[k][0],e:KHUNG[k][1]};gs.push(cur)}}else cur=null});
  let late=0,early=0,ot=0,cg=0,inc=false,bad=false;
  gs.forEach(g=>{
    g.key=g.ks.join(''); if(!F.times[g.key])F.times[g.key]={vao:fm(g.s),ra:fm(g.e)};
    const t=F.times[g.key], v=toM(t.vao), r=toM(t.ra);
    g.v=v; g.r=r; g.l=Math.max(0,v-g.s); g.o=Math.max(0,r-g.e); g.sm=Math.max(0,g.e-r); g.bad=r<=v;
    const act=Math.max(0,Math.min(r,g.e)-g.s); g.full=0.5*g.ks.length;   // đi muộn không trừ công (đã trừ vào OT + phạt), chỉ về sớm mới trừ
    g.inc=false; g.caTT=Math.min(g.full,Math.round(act/240*0.5*20)/20);
    g.cong=g.bad?0:(g.inc?g.caTT:g.full);
    late+=g.l; if(!g.bad){early+=g.sm;ot+=g.o} cg+=g.cong; if(g.inc)inc=true; if(g.bad)bad=true;
  });
  const otXin=F.ot&&ot?(F.otMode==='all'?ot:Math.min(ot,parseInt(F.otOther,10)||0)):0;
  let dxSum=0; if(F.mode==='ca'||F.coNgoai) Object.keys(F.dx).forEach(k=>{const g=D.dsDonXa.find(x=>x.ten===k);if(g)dxSum+=g.gia*F.dx[k]});
  const ng=F.coNgoai?F.ngoai.map((n,i)=>{
    const v=toM(n.vao), r=toM(n.ra); let loi='';
    if(!n.vao||!n.ra) loi=F.thuNgoai?'Chọn đủ giờ bắt đầu và kết thúc.':'';
    else if(r<=v) loi='Giờ kết thúc phải sau giờ bắt đầu.';
    else{
      const g=gs.find(g=>!g.bad&&v<g.r&&r>g.v); if(g) loi='Trùng giờ với Ca '+g.ks.join(' + ')+' ('+F.times[g.key].vao+'–'+F.times[g.key].ra+'). Ở lại liền sau ca khai ở ô Giờ ra (OT).';
      const k=F.ngoai.findIndex((m,j)=>j!==i&&m.vao&&m.ra&&v<toM(m.ra)&&r>toM(m.vao)); if(!loi&&k>=0) loi='Trùng giờ với lần hỗ trợ '+(k+1)+'.';
    }
    return {phut:!loi?r-v:0,loi};
  }):[];
  return {gs,late,early,ot,otXin,cong:cg,inc,bad,dxSum,ng,ngPhut:ng.reduce((a,x)=>a+x.phut,0),phat:late?(F.phep==='truoc'?0:tienMuon(late,false)):0,diem:diemMuon(late)};
}

function nutChon(label,on,onclick,st){return `<button type="button" onclick="${onclick}" aria-pressed="${on}" style="flex:1;min-height:38px;border-radius:9px;border:1.5px solid ${on?'#3E2216':'#D9C4A8'};background:${on?'#F4ECE2':'#FFFBF5'};font-size:12.5px;font-weight:${on?700:500};color:#2B1A10;cursor:pointer;${st||''}">${label}</button>`}
function datF(k,v){F[k]=v;F.loi='';veChamCong()}
function datGio(key,f,v){F.times[key][f]=v;veChamCong()}
function boCa(k){F.S[k]=!F.S[k];veChamCong()}
function soDon(ten,n){if(n>0)F.dx[ten]=n;else delete F.dx[ten];veChamCong()}
function tichNgoai(on){F.coNgoai=on;F.loi='';if(on){if(!F.ngoai.length)F.ngoai.push({vao:'',ra:'',lyDo:'Hỗ trợ quán',note:''});F.ngoaiMo=true}else{F.ngoai=[];F.ngoaiMo=false}veChamCong()}
function themNgoai(){F.ngoai.push({vao:'',ra:'',lyDo:'Hỗ trợ quán',note:''});veChamCong()}
function boNgoai(i){F.ngoai.splice(i,1);if(!F.ngoai.length){F.coNgoai=false;F.ngoaiMo=false}veChamCong()}
function datNgoai(i,k,v){F.ngoai[i][k]=v;veChamCong()}
function luuNgoai(){F.thuNgoai=true;const R=tinh(),i=R.ng.findIndex(x=>x.loi);if(i>=0){F.loi='Ngoài ca lần '+(i+1)+': '+R.ng[i].loi;veChamCong();return}F.ngoaiMo=false;F.loi='';veChamCong()}

const HOP={vang:'background:#FFF1DC;color:#6B3A0C',do:'background:#FDE4E1;color:#7F1D1D',xanh:'background:#DDF1E4;color:#1F6B3F',xam:'background:#F1E6D7;color:#5C3A22',lam:'background:#E3ECF8;color:#1E3A66'};
function hop(m,t){return `<div style="padding:10px 12px;border-radius:12px;font-size:13px;line-height:1.5;${HOP[m]}">${t}</div>`}
function quyetChu(q){
  const n=String(q.nhan||''), so=q.so, t=q.ten||'';
  let x=n;
  if(t==='OT'||t==='Ngoài ca'){x=n==='Số khác'?'tính '+so+'p':n==='Không tính'?'không tính':/^Đồng ý/.test(n)?'tính đủ '+n.replace(/^Đồng ý\s*/,''):n}
  else if(t==='Điểm Đúng giờ'){x=n==='Số khác'?'trừ '+so+' điểm':n}
  else if(t==='Phạt'){x=n+(so!=null&&so!==''?' '+tien(so):'')}
  else if(t==='KPI'){x=n==='Số khác'?so+' điểm':n}
  return t+': '+x;
}
function ketQuaDy(rows){
  if(!rows.length||!rows.every(daDuyet)) return null;
  const dy=(rows.find(r=>r.duyet&&r.duyet.quyet)||{}).duyet;
  if(dy){const qs=Object.values(dy.quyet);return {doi:qs.filter(q=>q.chon>0).map(quyetChu),giu:qs.filter(q=>!(q.chon>0)).map(quyetChu),ly:dy.ly||''}}
  const doi=[];rows.forEach(r=>{const d=r.otDuyet;if(r.ot>0&&d!=null&&d<r.ot)doi.push((chuCa(r).length?'OT':'Ngoài ca '+r.vao+'–'+r.ra)+': '+(d?'tính '+d+'/'+r.ot+'p':'không tính'))});
  return doi.length?{doi,giu:[],ly:''}:null;
}
function hopKetQua(rows,gon){
  const k=ketQuaDy(rows); if(!k||(!k.doi.length&&!k.ly)) return '';
  if(gon) return `<div style="font-size:12px;line-height:1.45;color:#1E3A66;background:#EAF1FB;border-radius:8px;padding:5px 9px">✎ ${k.doi.map(esc).join(' · ')}${k.ly?' · <span style="color:#5C6F8A">Lý do: '+esc(k.ly)+'</span>':''}</div>`;
  return `<div style="background:#EAF1FB;border:1px solid #B8CDEB;border-radius:12px;padding:8px 12px;font-size:12.5px;line-height:1.55;color:#1E3A66"><strong>${NGD(1)} đã duyệt như sau:</strong>${k.doi.map(t=>'<br>✎ <strong>'+esc(t)+'</strong>').join('')}${k.giu.length?'<br><span style="color:#4F6684">✓ Giữ như khai: '+k.giu.map(esc).join(' · ')+'</span>':''}${k.ly?'<br>Lý do: '+esc(k.ly):''}</div>`;
}
function otGach(xin,duoc){return duoc<xin?`OT <s style="opacity:.7">${xin}p</s> → ${duoc?duoc+'p':'không tính'}`:'OT '+xin+'p'}
function dongNgoai(r){const n=tachNgoai(r);return `<div style="display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:10px;background:#E3ECF8;color:#1E3A66;font-size:13px"><span style="flex:1"><strong>Ngoài ca ${esc(r.vao)}–${esc(r.ra)}</strong> · ${esc(n.lyDo)}${n.note?' · '+esc(n.note):''}${daDuyet(r)?'':' <span style="font-size:11px;color:#8A4B10">· chờ duyệt</span>'}</span>${daDuyet(r)&&r.otDuyet!=null&&r.otDuyet<r.ot?`<strong style="white-space:nowrap;text-align:right"><s style="color:#7A8BA6;font-weight:600">+${r.ot}p OT</s><br><span style="color:#A3231A">${r.otDuyet?'tính '+r.otDuyet+'p':'không tính'}</span></strong>`:`<strong style="color:#1F6B3F;white-space:nowrap">+${r.ot}p OT</strong>`}</div>`}
function kpiNgay(s){
  const ds=[], ca=D.chamCong.filter(r=>r.ngay===s&&chuCa(r).length), muon=ca.reduce((a,r)=>a+r.muon,0);
  if(muon>0) ds.push({tc:'Đúng giờ',diem:-diemMuon(muon),ly:'Muộn '+muon+'p',cho:ca.some(r=>!daDuyet(r)),tu:true});
  (D.kpi||[]).filter(k=>k.ngay===s).forEach(k=>{const tu=ds.find(x=>x.tu&&x.tc===k.tieuChi);
    if(tu&&k.tieuChi==='Đúng giờ'&&k.nguon==='Duyệt'){tu.diem+=k.diem;tu.ly=k.ghiChu||tu.ly;return}
    ds.push({tc:k.tieuChi,diem:k.diem,ly:k.ghiChu,cho:false,nguon:k.nguon})});
  return ds;
}
function chipKpi(k){const am=k.diem<0,mien=/miễn/i.test(k.ly||'');return chip('KPI '+(k.diem>0?'+':k.diem<0?'−':'±')+Math.abs(k.diem)+' '+esc(k.tc)+(mien?' · miễn trừ':'')+(k.cho?' · chờ':''),mien?'xanh':am?'do':'xanh')}
function chipLe(le){return le?`<span class="chip" style="background:#FFF4D1;color:#7A5600;border:1px solid #F2C14E">${SAO} Ngày lễ: ${esc(le.ten)} · công ×${so1(le.heSo)}</span>`:''}

function veChamCong(){
  veDai('dayNgayCC','sang');
  const s=sel, x=thongTinNgay(s), khoa=khoaNgayThang(s), le=leCua(s);
  const title=(s===D.homNay?'Hôm nay · ':'')+THU_DAY[thu(s)]+' '+dm(s);
  const rowsNgay=D.chamCong.filter(r=>r.ngay===s), daDuyetHet=rowsNgay.length>0&&ngayDaKhoa(rowsNgay), choDuyet=rowsNgay.length>0&&!daDuyetHet&&!x.moKhoa, xongHet=ngayXong(rowsNgay);
  const ST={mo:['Cần gửi lại','do'],dang:['Đang duyệt · đã khóa','vang'],wait:['Chờ duyệt','vang'],part:['Duyệt 1 phần','lam'],ok:['✓ Đã duyệt','xanh'],miss:['Chưa chấm','do'],empty:['Chưa chấm','do'],future:['Chưa đến','xam'],none:['Không có dữ liệu','xam'],le:['Ngày lễ','vang']};
  let k=x.kind==='off'?(x.st==='wait'?'wait':daDuyetHet?'ok':'wait'):x.kind==='work'?x.st:x.kind;
  if(rowsNgay.some(r=>r.tt==='Mở khóa'))k='mo';else if(daDuyetHet&&!xongHet)k='dang';
  let h=`<div style="display:flex;align-items:center;gap:8px"><div style="flex:1;font-size:17px;font-weight:700">${title}</div>${chip(ST[k][0],ST[k][1])}${x.kind!=='future'?nutChat(s):''}</div>`;
  if(le) h+=`<div>${chipLe(le)}</div>`;
  if(x.kind==='future'){
    h+=`<div style="padding:24px;border-radius:14px;border:1px dashed #D9C4A8;text-align:center;color:#7A6250;font-size:14px">Chưa đến ngày này, chưa chấm công được.</div>`;
  } else if(x.khoaMiss&&!F){
    h+=hop('xam','<strong>Tháng đã khóa sổ (12h mùng 3).</strong> Ngày này chưa chấm nên không tính công. Muốn chấm bù, bấm "Xin mở khóa": quản lý và kế toán đồng ý thì bạn được mở vài giờ để chấm (giờ kết thúc ghi trong tin báo).')+nutMoKhoa(s);
  } else if(((khoa&&!ngayMoKhoa(s))||daDuyetHet)&&!F){
    h+=manKetQua(x,khoa?'khoa':'duyet');
  } else if(choDuyet&&!F){
    h+=manKetQua(x,'cho');
  } else {
    if(!F) taoForm();
    h+=veForm(x,le);
  }
  $('ccNoiDung').innerHTML=h;
}

function manKetQua(x,kieu){
  const s=sel, rows=D.chamCong.filter(r=>r.ngay===s), ca=rows.filter(r=>chuCa(r).length), ng=rows.filter(r=>!laNghi(r)&&!chuCa(r).length), nghi=rows.find(laNghi);
  const taoLuc=(rows.find(r=>r.taoLuc)||{}).taoLuc||'';
  let h='';
  if(kieu==='cho'&&ngayMoKhoa(s)&&daLuu!==s){const gc=(rows.find(r=>/^Giờ chốt/.test(r.kt||''))||{}).kt;h+=hop('do',gc?'<strong>Cần sửa giờ theo giờ đã chốt: '+esc(gioChotCua(gc))+'.</strong> Bấm "Sửa lại", sửa giờ rồi bấm Gửi. Kế toán và '+NGD()+' sẽ duyệt lại.':'<strong>Ngày này đã được mở khóa.</strong> Kết quả duyệt cũ đã hủy. Bấm "Sửa lại", kiểm tra hoặc sửa rồi BẮT BUỘC bấm Gửi, dù không sửa gì'+(khoaThang(s.slice(0,7))&&hanMo(s)?' (được mở đến '+hanMo(s)+')':'')+'.')}
  else if(kieu==='cho'&&daLuu===s) h+=hop('xanh','<strong>Đã gửi, đang chờ duyệt.</strong> '+(laQL()?'Kế toán sẽ duyệt theo bản này.':'Kế toán và quản lý sẽ duyệt theo bản này.')+' Cần sửa thì bấm "Sửa lại".');
  else if(kieu==='cho') h+=hop('vang',`<strong>Đang chờ duyệt.</strong>${taoLuc?' Gửi lúc '+esc(taoLuc.slice(11,16))+' '+dm(chuanNgayJS(taoLuc)||s)+'.':''} Kế toán đối chiếu ảnh Zalo, quản lý duyệt giờ, OT và muộn.`);
  else if(kieu==='duyet'&&ngayXong(rows)) h+=hop('xanh','<strong>Đã duyệt xong.</strong> Kế toán đã khớp ảnh và '+NGD()+' đã duyệt. Nếu thấy sai, bấm "Xin mở khóa" ở cuối trang.');
  else if(kieu==='duyet') h+=hop('vang','<strong>Đang duyệt · đã khóa.</strong> '+(rows.every(daDuyet)?NGD(1)+' đã duyệt, chờ kế toán đối chiếu ảnh Zalo.':'Kế toán đã đối chiếu ảnh, chờ '+NGD()+' duyệt.')+' Ngày này không sửa được nữa; nếu thấy sai, bấm "Xin mở khóa".');
  else h+=hop('xam','<strong>Tháng đã khóa sổ.</strong> Muốn sửa ngày này, bấm "Xin mở khóa" ở cuối trang.');
  if(!rows.length){h+=hop('do','Ngày này không có chấm công.');}
  else{
    const dong=(a,b,mau)=>`<div class="rw" style="padding:2px 0"><span style="color:#7A6250">${a}</span><strong style="text-align:right;${mau?'color:'+mau:''}">${b}</strong></div>`;
    let c='';
    if(nghi&&!ca.length){
      c+=dong('Loại ngày','Nghỉ');
      const p=nghi.ghiChu.split(' · ').filter(t=>!/có hỗ trợ ngoài ca/i.test(t));
      c+=dong('Lý do',esc(p.shift()||'Ngày off')); if(p.length) c+=dong('Ghi chú',esc(p.join(' · '))); c+=dongAnh(rows);
    } else {
      ca.forEach(r=>{c+=dong('Ca '+r.ca.replace(/\+/g,' + '),esc(r.vao)+' → '+esc(r.ra))});
      const cg=ca.reduce((a,r)=>a+congDong(r),0), muon=ca.reduce((a,r)=>a+r.muon,0), ot=ca.reduce((a,r)=>a+(r.otDuyet==null?r.ot:r.otDuyet),0), otXin=ca.reduce((a,r)=>a+(r.ot||0),0), som=ca.reduce((a,r)=>a+r.som,0);
      const le=leCua(s);
      c+=dong('Công',so1(cg)+(le?' <span style="font-weight:600;color:#7A5600">(×'+so1(le.heSo)+' ngày lễ)</span>':''));
      c+=dong('Đi muộn / OT',(muon?'<span style="color:#A3231A">Muộn '+muon+'p'+(ca.some(r=>r.coPhep)?' · có phép':'')+'</span>':'Đúng giờ')+(otXin&&ot<otXin?' · <span style="color:#A3231A">'+otGach(otXin,ot)+'</span>':ot?' · <span style="color:#1F6B3F">OT '+ot+'p</span>':''));
      if(som) c+=dong('Về sớm',som+'p · '+esc(ca.map(r=>r.lyDoSom).filter(String).join(', ')||'—'));
      const ph=tienMuon(muon,ca.some(r=>r.coPhep)); if(ph) c+=dong(kieu==='cho'?'Phạt gợi ý':'Phạt',tien(ph),'#A3231A');
      const kn=kpiNgay(s); if(kn.length) c+=dong('KPI ngày này',kn.map(k=>'<span style="color:'+(k.diem<0&&!/miễn/i.test(k.ly)?'#A3231A':'#1F6B3F')+'">'+(k.diem>0?'+':k.diem<0?'−':'±')+Math.abs(k.diem)+' '+esc(k.tc)+(k.cho?' (chờ)':'')+'</span>').join(' · '));
      const dxs=D.donXa.filter(d=>d.ngay===s), dxOk=dxs.filter(d=>d.tt!=='Không duyệt'), dxX=dxs.filter(d=>d.tt==='Không duyệt');
      c+=dong('Đơn xa',dxs.length?(dxOk.length?dxOk.map(d=>esc(d.ten)).join(', ')+' · '+tien(dxOk.reduce((a,d)=>a+d.tien,0)):'')+(dxX.length?(dxOk.length?'<br>':'')+'<s style="opacity:.6">'+dxX.map(d=>esc(d.ten)).join(', ')+'</s> <span style="color:#A3231A">không duyệt</span>':''):'—');
      const gc=ca.map(r=>r.ghiChu).filter(String)[0]; if(gc) c+=dong('Ghi chú',esc(gc)); c+=dongAnh(rows);
    }
    const ktT=ktChu(rows);
    const qlT=qlChu(rows);
    h+=`<section class="card" style="gap:6px">${kieu!=='cho'?chip(ICO_KHOA+(kieu==='khoa'?' Đã khóa sổ':ngayXong(rows)?' Đã duyệt · đã khóa':' Đã khóa · đang duyệt'),'xam'):''}${c}
      ${ng.length?`<div style="display:flex;flex-direction:column;gap:6px;padding-top:4px">${ng.map(dongNgoai).join('')}</div>`:''}
      <div style="display:flex;flex-direction:column;gap:4px;border-top:1px dashed #E8D9C5;padding-top:8px;margin-top:2px">
        ${(nghi&&!ca.length)?'':dong('Kế toán (ảnh Zalo)',ktT[0],ktT[1])}${dong(laQL()?'Kế toán (OT, muộn)':'Quản lý',qlT[0],qlT[1])}
      </div>${kieu!=='cho'?hopKetQua(rows):''}</section>`;
  }
  if(kieu==='cho') h+=`<button type="button" class="btn bp" onclick="taoForm();daLuu=null;veChamCong()">Sửa lại</button><p style="margin:0;font-size:12px;color:#7A6250">Sửa rồi bấm "Lưu thay đổi" thì bản mới thay bản cũ của cả ngày.</p>`;
  else h+=nutMoKhoa(s)+`<p style="margin:0;font-size:12px;color:#7A6250">Ghi lý do cần sửa. ${laQL()?'Kế toán':'Quản lý đồng ý, kế toán'} mở khóa thì bạn sửa lại được.</p>`;
  return h;
}

function veNgoaiKhoi(R){
  let h=`<section class="card" style="gap:8px;${F.coNgoai?'border-color:#BFD0EC':''}">
    <label class="chk2"><input type="checkbox" ${F.coNgoai?'checked':''} onchange="tichNgoai(this.checked)"><span>Có <strong>hỗ trợ ngoài ca</strong> hôm đó</span></label>`;
  if(!F.coNgoai) return h+`<div style="font-size:12px;line-height:1.5;color:#5C3A22;padding-left:30px">${GHI_CHU_NGOAI}</div></section>`;
  if(!F.ngoaiMo){
    h+=`<div style="display:flex;flex-direction:column;gap:6px">${F.ngoai.map((n,i)=>`<div style="display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:10px;background:#E3ECF8;color:#1E3A66;font-size:13px"><span style="flex:1"><strong>Lần ${i+1}: ${esc(n.vao)}–${esc(n.ra)}</strong> · ${esc(n.lyDo)}${n.note?' · '+esc(n.note):''}</span><strong style="color:#1F6B3F">+${R.ng[i].phut}p</strong></div>`).join('')}</div>
      <button type="button" class="btn bs" style="min-height:40px" onclick="F.ngoaiMo=true;veChamCong()">Sửa giờ ngoài ca</button></section>`;
    return h;
  }
  h+=`<div style="font-size:12px;line-height:1.5;color:#5C3A22;background:#F9F1E6;border-radius:10px;padding:8px 10px">${GHI_CHU_NGOAI}</div>`;
  F.ngoai.forEach((n,i)=>{
    const c=R.ng[i]||{};
    h+=`<div style="display:flex;flex-direction:column;gap:8px;padding:10px;border-radius:12px;background:#F3F7FD;border:1px solid #D6E2F5">
      <div style="display:flex;justify-content:space-between;align-items:center"><strong style="font-size:13px;color:#1E3A66">Lần ${i+1}${c.phut?' · +'+c.phut+'p':''}</strong><button type="button" onclick="boNgoai(${i})" style="min-height:30px;padding:0 10px;border-radius:8px;border:1px solid #E5A39A;background:#fff;color:#A3231A;font-size:12px;font-weight:600;cursor:pointer">✕ Xóa lần này</button></div>
      <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px"><div style="display:flex;flex-direction:column;gap:4px;min-width:0"><label class="sec">Từ</label>${oGio(n.vao,`datNgoai(${i},'vao',this.value)`)}</div><div style="display:flex;flex-direction:column;gap:4px;min-width:0"><label class="sec">Đến</label>${oGio(n.ra,`datNgoai(${i},'ra',this.value)`)}</div></div>
      <div style="display:flex;gap:5px">${LY_DO_NGOAI.map(r=>nutChon(r,n.lyDo===r,`datNgoai(${i},'lyDo','${r}')`)).join('')}</div>
      <input class="o-txt" value="${esc(n.note)}" oninput="F.ngoai[${i}].note=this.value" placeholder="Ghi chú: VD đi đơn sỉ trường Ngôi Sao">
      ${c.loi?`<div style="font-size:12px;line-height:1.45;padding:6px 8px;border-radius:8px;background:#FDE4E1;color:#7F1D1D">${c.loi}</div>`:''}
    </div>`;
  });
  h+=`<button type="button" onclick="themNgoai()" style="min-height:40px;border-radius:10px;border:1.5px dashed #8FA9D6;background:transparent;color:#1E4E8C;font-weight:600;font-size:13px;cursor:pointer">+ Thêm lần hỗ trợ khác</button>
    <button type="button" class="btn" style="min-height:42px;border:0;background:#1E4E8C;color:#fff" onclick="luuNgoai()">Lưu giờ ngoài ca (${R.ngPhut?'+'+R.ngPhut+'p':'…'})</button></section>`;
  return h;
}

function veDonXaKhoi(){let h='';
      const dsDx=D.dsDonXa.map(p=>{const n=F.dx[p.ten]||0,on=n>0;return `<button type="button" onclick="soDon('${esc(p.ten)}',${on?0:1})" aria-pressed="${on}" style="min-height:36px;padding:0 4px;border-radius:9px;border:1.5px solid ${on?'#3E2216':'#D9C4A8'};background:${on?'#F4ECE2':'#FFFBF5'};font-size:12px;font-weight:${on?600:500};color:#2B1A10;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${on?'✓ ':''}${esc(p.ten)} ${p.gia/1000}k${n>1?' ×'+n:''}</button>`}).join('');
      const chon=D.dsDonXa.filter(p=>F.dx[p.ten]).map(p=>({ten:p.ten,gia:p.gia,n:F.dx[p.ten]}));
      h+=`<div style="display:flex;flex-direction:column;gap:6px"><span class="sec">Đơn xa (chạm để chọn, được nhiều)</span>
        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px">${dsDx}</div>
        ${chon.length?`<div style="display:flex;flex-direction:column;gap:4px;background:#FFFBF5;border:1px solid #E8D9C5;border-radius:10px;padding:6px 10px">${chon.map(c=>`<div style="display:flex;align-items:center;gap:8px;font-size:13px"><span style="flex:1">${esc(c.ten)} · ${c.gia/1000}k</span><button type="button" onclick="soDon('${esc(c.ten)}',${c.n-1})" style="width:32px;height:32px;border-radius:8px;border:1px solid #D9C4A8;background:#fff;font-size:16px;cursor:pointer">−</button><span style="min-width:28px;text-align:center;font-weight:700">×${c.n}</span><button type="button" onclick="soDon('${esc(c.ten)}',${c.n+1})" style="width:32px;height:32px;border-radius:8px;border:1px solid #D9C4A8;background:#fff;font-size:16px;cursor:pointer">+</button><strong style="min-width:62px;text-align:right">${tien(c.gia*c.n)}</strong></div>`).join('')}</div>`:''}
        <span style="font-size:11px;color:#7A6250">Thiếu điểm giao? Báo kế toán thêm vào danh sách.</span>
      </div>`;
  return h}
function veForm(x,le){
  const G=daGui(), R=tinh(); let h='';
  if(F.sua) h+=`<div style="display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:12px;background:#FFF1DC;color:#6B3A0C;font-size:13px"><span style="flex:1"><strong>Đang sửa bản đã gửi.</strong> Bấm Lưu thay đổi để thay bản cũ.</span><a onclick="F=null;veChamCong()" style="font-weight:700">Hủy sửa</a></div>`;
  else if(x.moKhoa){const s=sel,gc=(D.chamCong.find(r=>r.ngay===s&&/^Giờ chốt/.test(r.kt||''))||{}).kt;h+=hop('do','<strong>Ngày này đã được mở khóa nên tính như CHƯA CHẤM.</strong> '+(gc?'Sửa giờ theo giờ đã chốt: <strong>'+esc(gioChotCua(gc))+'</strong>. ':'')+'Thông tin lần gửi trước đã điền sẵn bên dưới. Kiểm tra / sửa rồi bấm <strong>Gửi chấm công</strong> (bắt buộc, dù không sửa gì)'+(khoaThang(s.slice(0,7))&&hanMo(s)?'. Được mở đến <strong>'+hanMo(s)+'</strong>, hết giờ tự khóa lại':'')+'.')}
  else if(x.kind==='miss'||x.kind==='empty') h+=hop('do','<strong>'+(x.kind==='empty'?'Hôm nay chưa chấm công.':'Ngày này chưa chấm công.')+'</strong> '+(x.kind==='empty'?'Gửi ảnh check-in vào nhóm Zalo rồi chọn ca đã làm.':'Chấm bù ngay, hoặc chọn "Nghỉ" nếu hôm đó bạn nghỉ.'));
  else if(x.kind==='le') h+=hop('vang','<strong>Ngày lễ: '+esc(le.ten)+'.</strong> Đi làm thì chọn ca để chấm công. Công ngày này được nhân ×'+so1(le.heSo)+'');
  h+=`<div style="display:flex;background:#EBDCC8;border-radius:10px;padding:3px;gap:3px">${[['ca','Theo ca · có đi làm'],['nghi','Nghỉ']].map(m=>`<button type="button" onclick="datF('mode','${m[0]}')" aria-pressed="${F.mode===m[0]}" style="flex:1;min-height:36px;border:0;border-radius:8px;background:${F.mode===m[0]?'#FFFBF5':'transparent'};font-size:13px;font-weight:600;color:#2B1A10;cursor:pointer">${m[1]}</button>`).join('')}</div>`;
  let coNut=true;
  if(F.mode==='ca'){
    h+=`<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">${['A','B','C'].map(c=>{const on=F.S[c];return `<button type="button" onclick="boCa('${c}')" aria-pressed="${on}" style="min-height:54px;border-radius:12px;border:1.5px solid ${on?'#3E2216':'#D9C4A8'};background:${on?'#3E2216':'#FFFBF5'};color:${on?'#FBF3E8':'#2B1A10'};cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center"><span style="font-size:15px;font-weight:700">Ca ${c}</span><span style="font-size:11px">${+fm(KHUNG[c][0]).slice(0,2)}–${+fm(KHUNG[c][1]).slice(0,2)}h</span></button>`}).join('')}</div>`;
    if(!R.gs.length){
      h+=`<div style="padding:18px 14px;border-radius:12px;border:1px dashed #D9C4A8;text-align:center;font-size:13px;color:#7A6250;line-height:1.5">Chạm vào ca bạn đã làm để khai giờ.<br>Hôm đó không đi làm → chọn tab <strong>Nghỉ</strong>.</div>`;
      coNut=false;
    } else {
      R.gs.forEach(g=>{
        const t=F.times[g.key];
        const vt=g.l?chip('Muộn '+g.l+' phút','do'):chip('Đúng giờ','xam');
        const rt=g.o?chip('Ra muộn '+g.o+' phút','xanh'):(g.sm?chip('Ra sớm '+g.sm+' phút','vang'):chip('Đúng giờ','xam'));
        h+=`<section class="card" style="gap:8px">
          <div style="display:flex;justify-content:space-between;font-size:13px"><strong>Ca ${g.ks.join(' + ')}</strong><span style="color:#7A6250">${fm(g.s)}–${fm(g.e)}</span></div>
          <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px">
            <div style="display:flex;flex-direction:column;gap:4px;min-width:0"><label class="sec">Giờ vào (ảnh Zalo)</label>${oGio(t.vao,`datGio('${g.key}','vao',this.value)`)}${vt}</div>
            <div style="display:flex;flex-direction:column;gap:4px;min-width:0"><label class="sec">Giờ ra (ảnh Zalo)</label>${oGio(t.ra,`datGio('${g.key}','ra',this.value)`)}${rt}</div>
          </div>
          ${g.inc?`<div style="font-size:12px;line-height:1.5;padding:8px 10px;border-radius:10px;background:#FDE4E1;color:#7F1D1D">Về sớm ${g.sm} phút (quá 30 phút): ca không trọn. Gợi ý tính ${so2(g.caTT)} công theo giờ thực tế thay vì ${so2(g.full)}. Quản lý và kế toán chốt cách tính.</div>`:''}
          ${g.bad?`<div style="font-size:12px;padding:8px 10px;border-radius:10px;background:#FDE4E1;color:#7F1D1D">Giờ ra phải sau giờ vào. Kiểm tra lại giờ trên ảnh Zalo.</div>`:''}
        </section>`;
      });
      h+=`<section class="card" style="gap:8px;padding:10px 12px"><span class="sec">Đánh dấu</span>
        <label class="chk2"><input type="checkbox" ${F.anh?'checked':''} onchange="datF('anh',this.checked)"><span>Quên gửi ảnh Zalo</span></label>
        ${F.anh?`<div style="display:flex;flex-direction:column;gap:4px;padding-left:30px"><label class="sec">Quên ảnh nào? (bắt buộc)</label><input class="o-txt" value="${esc(F.anhNote)}" oninput="F.anhNote=this.value" placeholder="VD: quên ảnh check-out ca B"></div>`:''}`;
      if(R.late>0) h+=`<div style="border-top:1px solid #F0E4D4;padding-top:8px;display:flex;flex-direction:column;gap:6px">
        <label class="chk2"><input type="checkbox" ${F.phep?'checked':''} onchange="datF('phep',this.checked?'truoc':'')"><span>Đi muộn đã báo ${laQL()?'ban lãnh đạo':'quản lý'} <span style="color:#A3231A;font-weight:600">(${R.late}p)</span></span></label>
        ${F.phep?`<div style="display:flex;gap:6px;padding-left:30px">${nutChon('Báo trước 30 phút',F.phep==='truoc',"datF('phep','truoc')")}${nutChon('Chưa đủ 30 phút',F.phep==='chua',"datF('phep','chua')")}</div><span style="font-size:11px;color:#7A6250;padding-left:30px">${NGD(1)} sẽ kiểm tra lại giờ bạn báo.</span>`:''}</div>`;
      if(R.early>0){
        const goiY=F.er==='hetdon'?'Hết đơn: không trừ gì, vẫn trọn ca. '+NGD(1)+' xác nhận là hết đơn thật.':'Về sớm '+R.early+' phút: vẫn tính trọn ca, nhưng '+R.early+' phút này trừ vào OT cuối tháng. OT không đủ thì phần thiếu trừ vào công (480 phút = 1 công).';
        h+=`<div style="border-top:1px solid #F0E4D4;padding-top:8px;display:flex;flex-direction:column;gap:6px">
        <span style="font-size:13px;font-weight:600">Lý do về sớm <span style="color:#8A4B10">(${R.early}p)</span> <span style="font-size:11px;color:#A3231A;font-weight:600">· bắt buộc</span></span>
        <div style="display:flex;gap:6px">${nutChon('Hết đơn',F.er==='hetdon',"F.erT='';datF('er','hetdon')")}${nutChon('Xin phép về sớm',F.er==='xinphep',"datF('er','xinphep')")}</div>
        ${F.er==='xinphep'?`<div style="display:flex;gap:6px;padding-left:14px">${nutChon('Đã xin trước',F.erT==='truoc',"datF('erT','truoc')")}${nutChon('Đột xuất',F.erT==='dotxuat',"datF('erT','dotxuat')")}</div>`:''}
        ${F.er?`<span style="font-size:11.5px;line-height:1.45;color:#5C3A22;background:#F9F1E6;border-radius:8px;padding:6px 8px">${goiY}</span>`:''}</div>`;
      }
      if(R.ot>0) h+=`<div style="border-top:1px solid #F0E4D4;padding-top:8px;display:flex;flex-direction:column;gap:6px">
        <label class="chk2"><input type="checkbox" ${F.ot?'checked':''} onchange="datF('ot',this.checked)"><span>Tính phần ra muộn là OT <span style="color:#1F6B3F;font-weight:600">(ra muộn ${R.ot}p)</span></span></label>
        ${F.ot?`<div style="display:flex;gap:6px;align-items:center;padding-left:30px">${nutChon('Tất cả '+R.ot+'p',F.otMode==='all',"datF('otMode','all')",'flex:none;padding:0 12px')}${nutChon('Số khác',F.otMode==='other',"datF('otMode','other')",'flex:none;padding:0 12px')}${F.otMode==='other'?`<input type="number" min="0" inputmode="numeric" value="${esc(F.otOther)}" onchange="datF('otOther',this.value)" style="width:64px;min-height:36px;border-radius:9px;border:1px solid #D9C4A8;padding:0 8px;font:600 14px inherit"><span style="font-size:12px;color:#7A6250">phút</span>`:''}</div>`:''}</div>`;
      h+=`</section>`;
      h+=veNgoaiKhoi(R);
      h+=veDonXaKhoi();
      h+=`<div style="display:flex;flex-direction:column;gap:4px"><label class="sec">Ghi chú</label><input class="o-txt" style="min-height:44px;font-size:14px" value="${esc(F.note)}" oninput="F.note=this.value" placeholder="VD: xe hỏng, đã báo quản lý lúc 6h20"></div>`+oAnhCC();
      const erRes=!F.er?'chưa chọn lý do':(F.er==='hetdon'?'hết đơn · trọn ca':(F.erT==='dotxuat'?'xin đột xuất':F.erT==='truoc'?'đã xin trước':'xin phép')+' · trừ vào OT');
      h+=`<section style="background:#3E2216;color:#FBF3E8;border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:8px">
        <div style="font-size:11px;font-weight:700;color:#E9D8C4;letter-spacing:.4px">KẾT QUẢ DỰ KIẾN ${sel===D.homNay?'HÔM NAY':'NGÀY '+dm(sel)}</div>
        <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));text-align:center">
          <div><div style="font-size:16px;font-weight:700">${so2(R.cong)}</div><div style="font-size:10px;color:#E9D8C4">công${le?' (×'+so1(le.heSo)+')':''}</div></div>
          <div><div style="font-size:16px;font-weight:700;color:#FFB4A8">${R.late}p</div><div style="font-size:10px;color:#E9D8C4">muộn</div></div>
          <div><div style="font-size:16px;font-weight:700;color:#9FE0B8">${R.otXin+R.ngPhut}p</div><div style="font-size:10px;color:#E9D8C4">OT xin tính</div></div>
          <div><div style="font-size:16px;font-weight:700">${tien(R.dxSum)}</div><div style="font-size:10px;color:#E9D8C4">đơn xa</div></div>
        </div>
        ${R.ngPhut?`<div style="display:flex;justify-content:space-between;gap:8px;font-size:12.5px"><span>Trong đó hỗ trợ ngoài ca</span><strong style="color:#9FE0B8">+${R.ngPhut}p (${F.ngoai.length} lần)</strong></div>`:''}
        ${R.early>0?`<div style="display:flex;justify-content:space-between;gap:8px;font-size:12.5px"><span>Về sớm ${R.early}p</span><strong style="color:#F7D9A6">${erRes}</strong></div>`:''}
        ${(()=>{const t=(R.late||0)+(F.er!=='hetdon'?(R.early||0):0);return t>0?`<div style="font-size:12px;line-height:1.45;padding:6px 8px;border-radius:8px;background:#5C3A22;color:#FFD5CC">⚠ ${R.late?'Muộn '+R.late+'p':''}${R.late&&F.er!=='hetdon'&&R.early?' + ':''}${F.er!=='hetdon'&&R.early?'về sớm '+R.early+'p':''} = ${t} phút trừ vào OT cuối tháng. OT không đủ thì phần thiếu trừ vào công (480 phút = 1 công).</div>`:''})()}
        <div style="display:flex;justify-content:space-between;gap:8px;font-size:13px;border-top:1px solid #5C3A22;padding-top:8px"><span>Phạt gợi ý (quy chế)</span><strong>${R.late?tien(R.phat)+' · −'+R.diem+' điểm':'Không'}</strong></div>
        <div style="font-size:11px;color:#E9D8C4;line-height:1.5">Phút muộn sẽ trừ vào OT cuối tháng. Mức phạt thực tế do kế toán chốt sau khi trao đổi với lãnh đạo.</div>
      </section>`;
    }
    if(G.nghi&&R.gs.length) h+=hop('do','Ngày này đang báo <strong>nghỉ</strong>. Gửi ca làm sẽ <strong>thay</strong> báo nghỉ.');
  } else {
    const LD=[['Ngày off','Không có ca, nghỉ theo lịch'],['Xin nghỉ, đã báo quản lý','Ghi chú rõ thời điểm báo quản lý'],['Ốm / việc đột xuất','Ghi chú thời điểm nhắn quản lý']];
    h+=`<section class="card"><div class="sec">Hôm đó bạn nghỉ vì</div>
      <div style="display:flex;flex-direction:column;gap:6px">${LD.map(r=>{const on=F.reason===r[0];return `<button type="button" onclick="datF('reason','${r[0]}')" aria-pressed="${on}" style="min-height:48px;border-radius:12px;border:1.5px solid ${on?'#3E2216':'#D9C4A8'};background:${on?'#F4ECE2':'#FFFBF5'};text-align:left;padding:6px 14px;font-size:14px;font-weight:${on?600:500};color:#2B1A10;cursor:pointer">${r[0]}<span style="display:block;font-size:11px;font-weight:400;color:#7A6250">${r[1]}</span></button>`}).join('')}</div>
      <div style="display:flex;flex-direction:column;gap:4px"><label class="sec">Ghi chú (nếu có)</label><input class="o-txt" style="min-height:44px;font-size:14px" value="${esc(F.nghiNote)}" oninput="F.nghiNote=this.value" placeholder="VD: sốt, đã nhắn quản lý lúc 6h15"></div>${oAnhCC()}
    </section>`;
    h+=veNgoaiKhoi(R);
    if(F.coNgoai) h+=veDonXaKhoi();
    if(F.coNgoai) h+=`<section class="card" style="gap:6px;padding:10px 12px"><label class="chk2"><input type="checkbox" ${F.anh?'checked':''} onchange="datF('anh',this.checked)"><span>Quên gửi ảnh Zalo lúc hỗ trợ</span></label>${F.anh?`<input class="o-txt" value="${esc(F.anhNote)}" oninput="F.anhNote=this.value" placeholder="Quên ảnh nào? (bắt buộc)">`:''}</section>`;
    const se=[];
    if(G.ca.length) se.push(G.ca.map(r=>'Ca '+r.ca.replace(/\+/g,' + ')).join(', ')+(G.dx.length?' và '+G.dx.length+' đơn xa':''));
    if(G.ngoai.length&&!F.coNgoai) se.push(G.ngoai.length+' lần ngoài ca đã gửi');
    if(se.length) h+=hop('do','<strong>Xác nhận nghỉ sẽ xóa:</strong> '+esc(se.join('; '))+'.');
  }
  if(F.loi) h+=`<div role="alert" style="padding:10px 12px;border-radius:12px;background:#FDE4E1;color:#A3231A;font-size:13px;font-weight:600">${esc(F.loi)}</div>`;
  const nhan=F.sua?'Lưu thay đổi':(F.mode==='nghi'?'Xác nhận nghỉ ngày này':'Gửi chấm công');
  if(coNut) h+=`<button type="button" onclick="guiChamCong()" ${dangGui?'disabled':''} class="btn" style="min-height:52px;border:0;background:#C27A1E;color:#2B1A10;font-weight:700;font-size:15px">${dangGui?'Đang gửi…':nhan}</button>`;
  return h;
}

function guiChamCong(){
  if(dangGui) return;
  const R=tinh(); let loi='';
  const f={ngay:sel,mode:F.mode};
  if(F.mode==='ca'){
    if(!R.gs.length) loi='Chọn ít nhất 1 ca.';
    else if(R.bad) loi='Ca làm: giờ ra phải sau giờ vào.';
    else if(R.early>0&&(!F.er||(F.er==='xinphep'&&!F.erT))) loi='Chọn lý do về sớm thì mới gửi được.';
    let otCon=R.otXin;
    const lyDo=F.er==='hetdon'?'Hết đơn':F.er==='xinphep'?(F.erT==='truoc'?'Xin phép trước':'Xin phép đột xuất'):'';
    f.blocks=R.gs.map(g=>{const o=Math.min(otCon,g.o);otCon-=o;const t=F.times[g.key];
      return {ca:g.ks.join('+'),vao:t.vao,ra:t.ra,muon:g.l,som:g.sm,lyDoSom:g.sm?lyDo:'',ot:o,cong:Math.round(g.cong*100)/100}});
    f.phep=F.phep==='truoc'?'Báo trước 30p':F.phep==='chua'?'Báo chưa đủ 30p':'';
    f.ghiChu=F.note.trim();
    f.donXa=D.dsDonXa.filter(p=>F.dx[p.ten]).map(p=>({ten:p.ten,gia:p.gia,n:F.dx[p.ten]}));
  } else {f.nghi={lyDo:F.reason,ghiChu:F.nghiNote.trim(),coNgoai:F.coNgoai&&F.ngoai.length>0};
    f.donXa=f.nghi.coNgoai?D.dsDonXa.filter(p=>F.dx[p.ten]).map(p=>({ten:p.ten,gia:p.gia,n:F.dx[p.ten]})):[];}
  if(F.coNgoai) F.thuNgoai=true;
  if(!loi&&F.coNgoai&&(F.ngoaiMo||!F.ngoai.length)) loi='Bạn đã tích "Có hỗ trợ ngoài ca": vui lòng điền giờ và bấm "Lưu giờ ngoài ca" trước.';
  const nl=F.coNgoai?R.ng.findIndex(x=>x.loi):-1; if(!loi&&nl>=0) loi='Ngoài ca lần '+(nl+1)+': '+R.ng[nl].loi;
  if(!loi&&F.anh&&!F.anhNote.trim()) loi='Ghi rõ quên ảnh nào thì mới gửi được.';
  f.quenAnh=F.anh?F.anhNote.trim():'';
  f.anhCu=(F.hinh||[]).filter(a=>!/^data:/.test(a)); f.anhMoi=(F.hinh||[]).filter(a=>/^data:/.test(a)).map(a=>({data:a.split(',')[1],mime:'image/jpeg'}));
  f.ngoai=F.coNgoai?F.ngoai.map((n,i)=>({vao:n.vao,ra:n.ra,phut:R.ng[i].phut,lyDo:n.lyDo,ghiChu:n.note.trim()})):[];
  if(loi){F.loi=loi;veChamCong();return}
  const ngayLuu=sel, Fbak=F, cuCC=D.chamCong.filter(r=>r.ngay===ngayLuu), cuDX=D.donXa.filter(r=>r.ngay===ngayLuu), t=taoDongTam(f);
  D.chamCong=D.chamCong.filter(r=>r.ngay!==ngayLuu).concat(t.rows); D.donXa=D.donXa.filter(r=>r.ngay!==ngayLuu).concat(t.dx);
  F=null; daLuu=ngayLuu; veChamCong(); baoNhanh('Đang lưu lên hệ thống…'); $('tabCham').scrollTop=0;
  const id='H'+Date.now(); hangGhi(hangDoc().filter(x=>!(x.ma===D.nv.ma&&x.ngay===ngayLuu)).concat([{id,ma:D.nv.ma,ngay:ngayLuu,f,luc:Date.now(),nghi:f.mode==='nghi'}]));
  guiMotHang(id,{Fbak,cuCC,cuDX});
}

/* ===== HÀNG CHỜ GỬI: chấm công được giữ trong máy cho tới khi máy chủ báo đã lưu ===== */
let hangDangGui={};
function hangDoc(){try{return JSON.parse(doc('jship_hang')||'[]')}catch(e){return []}}
function hangGhi(a){luu('jship_hang',a.length?JSON.stringify(a):null);veHang()}
function loiTam(e){const m=String((e&&e.message)||e||'');return !m||/network|http|timeout|failed|connection|fetch|unavailable|mạng|quá thời gian|service|try again|internal|lỗi máy chủ|server/i.test(m)}
function hangPhu(){if(!D||!D.nv)return;hangDoc().filter(x=>x.ma===D.nv.ma).forEach(x=>{try{const t=taoDongTam(x.f);t.rows.forEach(r=>{r.dangGui=1});D.chamCong=D.chamCong.filter(r=>r.ngay!==x.ngay).concat(t.rows);D.donXa=D.donXa.filter(r=>r.ngay!==x.ngay).concat(t.dx)}catch(e){}})}
function veHang(){const el=$('dongBoChip');if(!el)return;const q=D&&D.nv?hangDoc().filter(x=>x.ma===D.nv.ma):[];
  if(!q.length){el.onclick=null;el.style.background='#3E2216';el.textContent='Đang lưu lên hệ thống…';el.classList.toggle('an',!dongBo);return}
  const loi=q.some(x=>x.loi),ng=q.map(x=>dm(x.ngay)).join(', ');el.classList.remove('an');el.style.cursor='pointer';
  el.style.background=loi?'#A3231A':'#3E2216';el.textContent=loi?'⚠ Chưa lưu được chấm công '+ng+' · chạm để gửi lại':'⏳ Đang lưu chấm công '+ng+' lên hệ thống… đừng tắt app';el.onclick=()=>guiHang(true)}
function guiHang(ep){if(!D||!D.nv||!doc('jship_token'))return;hangDoc().filter(x=>x.ma===D.nv.ma).forEach(x=>{if(!hangDangGui[x.id]&&(ep||!x.loi||Date.now()-(x.lanThu||0)>20000))guiMotHang(x.id)})}
function guiMotHang(id,ctx){const x=hangDoc().find(y=>y.id===id);if(!x||hangDangGui[id])return;hangDangGui[id]=1;dangGui=true;veHang();
  google.script.run.withSuccessHandler(d=>{delete hangDangGui[id];dangGui=Object.keys(hangDangGui).length>0;hangGhi(hangDoc().filter(y=>y.id!==id));
      baoNhanh('✓ Đã lưu '+(x.nghi?'báo nghỉ':'chấm công')+' ngày '+dm(x.ngay)+' lên hệ thống');if(d&&d.nv)apDungMoi(d)})
    .withFailureHandler(e=>{delete hangDangGui[id];dangGui=Object.keys(hangDangGui).length>0;
      if(!loiTam(e)&&!loiPhien(e)){hangGhi(hangDoc().filter(y=>y.id!==id));
        if(ctx){D.chamCong=D.chamCong.filter(r=>r.ngay!==x.ngay).concat(ctx.cuCC);D.donXa=D.donXa.filter(r=>r.ngay!==x.ngay).concat(ctx.cuDX);sel=x.ngay;tuan=dauTuan(sel);F=ctx.Fbak;F.loi='Chưa lưu được: '+loiGon(e)+' Kiểm tra lại rồi bấm gửi lần nữa.';daLuu=null;chuyenTab('cham')}
        else{D.chamCong=D.chamCong.filter(r=>!(r.ngay===x.ngay&&r.dangGui));veHienTai()}
        baoNhanh('Chưa lưu được ngày '+dm(x.ngay)+': '+loiGon(e));return}
      hangGhi(hangDoc().map(y=>y.id===id?Object.assign(y,{loi:loiGon(e)||'mạng yếu',lanThu:Date.now()}):y))})
    .luuChamCong(doc('jship_token'),x.f)}

/* ================= THÁNG: CHỌN & TẢI THÊM ================= */
let thLich=null, thKq=null, dangTaiThang=false;
function ba_thang(){const t0=D.homNay.slice(0,7),t1=thangTruoc(t0);return [thangTruoc(t1),t1,t0]}
function tenThang(m){return 'Tháng '+(+m.slice(5))+(m.slice(0,4)!==D.homNay.slice(0,4)?'/'+m.slice(0,4):'')}
function daTai(m){return (D.daTai=D.daTai||ba_thang()).indexOf(m)>=0}
function chonThang(loai,m){
  if(daTai(m)){if(loai==='lich')thLich=m;else thKq=m;veHienTai();return}
  if(dangTaiThang)return; dangTaiThang=true; baoNhanh('Đang tải '+tenThang(m).toLowerCase()+'…');
  google.script.run.withSuccessHandler(x=>{dangTaiThang=false;D.chamCong=D.chamCong.concat(x.chamCong);D.donXa=D.donXa.concat(x.donXa);D.kpi=D.kpi.concat(x.kpi);D.daTai.push(m);
      if(loai==='lich')thLich=m;else thKq=m;veHienTai()})
    .withFailureHandler(e=>{dangTaiThang=false;baoNhanh(loiGon(e))}).layThang(doc('jship_token'),m);
}
function thanhThang(loai,m){
  const ds=ba_thang(), cu=ds.indexOf(m)<0;
  const nut=x=>`<button type="button" onclick="chonThang('${loai}','${x}')" aria-pressed="${x===m}" style="flex:1;min-height:44px;border-radius:12px;border:1.5px solid ${x===m?'#3E2216':'#D9C4A8'};background:${x===m?'#3E2216':'#FFFBF5'};color:${x===m?'#FBF3E8':'#2B1A10'};font-size:14px;font-weight:600;cursor:pointer">${tenThang(x)}</button>`;
  return `<div style="background:#FFFBF5;border-bottom:1px solid #E8D9C5;padding:10px 16px 8px;display:flex;flex-direction:column;gap:6px">
    <div style="display:flex;gap:8px">${ds.map(nut).join('')}</div>
    ${cu?`<div style="font-size:12px;color:#5C3A22;background:#F1E6D7;border-radius:8px;padding:6px 10px;display:flex;justify-content:space-between"><span>Đang xem <strong>${tenThang(m)}</strong></span><a onclick="chonThang('${loai}','${D.homNay.slice(0,7)}')" style="font-weight:600">Về tháng này</a></div>`:''}
    <div style="display:flex;justify-content:${loai==='kq'?'space-between':'flex-end'};align-items:center">${loai==='kq'?`<button type="button" onclick="CTNV=null;moCT('ss')" style="display:flex;align-items:center;gap:5px;min-height:32px;padding:0 12px;border-radius:999px;border:0;background:#F2C14E;color:#3E2216;font:700 12.5px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer">${ICO_COT} So sánh 6 tháng</button>`:''}<label style="font-size:12.5px;font-weight:600;color:#8A4B10;text-decoration:underline;cursor:pointer">Xem tháng cũ hơn ›<input type="month" max="${thangTruoc(ds[0])}" onchange="if(!LA_IOS&&this.value)chonThang('${loai}',this.value)" onblur="if(LA_IOS&&this.value)chonThang('${loai}',this.value)" style="position:absolute;opacity:0;width:1px;height:1px"></label></div>
  </div>`;
}

/* ================= THỐNG KÊ 1 THÁNG ================= */
const KPI_MAX=[['Năng suất',40],['Tiến độ',20],['Chất lượng',15],['Đúng giờ',15],['Ý thức',10]];
function tk(m){
  const rows=D.chamCong.filter(r=>r.ngay.slice(0,7)===m&&r.tt!=='Mở khóa'), ca=rows.filter(r=>chuCa(r).length), ng=rows.filter(r=>!laNghi(r)&&!chuCa(r).length);
  const A=ca.filter(daDuyet), P=ca.filter(r=>!daDuyet(r)), nA=ng.filter(daDuyet), nP=ng.filter(r=>!daDuyet(r));
  const sum=(a,f)=>a.reduce((x,r)=>x+f(r),0);
  const o={m, congA:sum(A,congDong), congP:sum(P,congDong)};
  const ngA=new Set(A.map(r=>r.ngay)); o.ngayA=ngA.size; o.ngayP=new Set(P.map(r=>r.ngay).filter(n=>!ngA.has(n))).size;
  o.khongTron=A.filter(r=>congDong(r)<0.5*chuCa(r).length-0.001).length;
  o.ngayNghi=new Set(rows.filter(laNghi).map(r=>r.ngay)).size;
  o.caDem={A:0,B:0,C:0}; A.forEach(r=>chuCa(r).forEach(k=>o.caDem[k]++));
  o.le=[]; A.forEach(r=>{const l=leCua(r.ngay);if(l){let x=o.le.find(y=>y.ngay===r.ngay);if(!x){x={ngay:r.ngay,ten:l.ten,heSo:l.heSo,cong:0};o.le.push(x)}x.cong+=congDong(r)}});
  o.congLe=o.le.reduce((a,x)=>a+x.cong,0); o.congQuyDoi=o.congA+o.le.reduce((a,x)=>a+x.cong*(x.heSo-1),0);
  o.congPQD=sum(P,r=>congDong(r)*(leCua(r.ngay)?leCua(r.ngay).heSo:1)); o.congUoc=o.congQuyDoi+o.congPQD;
  o.thieu=[]; if(!khoaThang(m)) for(let s=m+'-01';s<D.homNay&&s.slice(0,7)===m;s=cong(s,1)){if(thongTinNgay(s).kind==='miss')o.thieu.push(s)}
  o.ngayCho=[...new Set([...P,...nP].map(r=>r.ngay))].sort();
  o.otA=sum([...A,...nA],r=>r.otDuyet==null?r.ot:r.otDuyet); o.otP=sum([...P,...nP],r=>r.ot);
  o.muonA=sum(A,r=>r.muon); o.muonP=sum(P,r=>r.muon);
  o.somA=sum(A,somTru); o.somP=sum(P,somTru);
  o.truA=o.muonA+o.somA; o.truP=o.muonP+o.somP;   // phút muộn + về sớm đột xuất trừ vào OT; OT không đủ thì trừ công (480p = 1 công)
  o.otLe=0;
  o.otTinh=Math.max(0,o.otA+o.otLe-o.truA);
  o.otLeP=0;
  o.otUoc=Math.max(0,o.otA+o.otLe+o.otP+o.otLeP-o.truA-o.truP);
  o.thieuA=Math.max(0,o.truA-o.otA-o.otLe); o.congTru=Math.round(o.thieuA/480*100)/100;
  o.thieuU=Math.max(0,o.truA+o.truP-o.otA-o.otLe-o.otP-o.otLeP); o.congTruU=Math.round(o.thieuU/480*100)/100;
  o.congGoc=o.congQuyDoi; o.congQuyDoi=Math.max(0,o.congQuyDoi-o.congTru); o.congUoc=Math.max(0,o.congGoc+o.congPQD-o.congTruU);
  o.muonDs=A.filter(r=>r.muon>0).sort((a,b)=>a.ngay<b.ngay?1:-1);
  const ngayMuon={}; ca.filter(r=>r.muon>0).forEach(r=>{const k=r.ngay;ngayMuon[k]=ngayMuon[k]||{ngay:k,muon:0,coPhep:false,duyet:true,tt:null,lyGiam:''};ngayMuon[k].muon+=r.muon;ngayMuon[k].coPhep=ngayMuon[k].coPhep||r.coPhep;if(!daDuyet(r))ngayMuon[k].duyet=false;if(r.phatTT!=null&&r.phatTT!==''){ngayMuon[k].tt=(ngayMuon[k].tt||0)+(+r.phatTT);if(r.lyDoGiam)ngayMuon[k].lyGiam=r.lyDoGiam}});
  o.phat=Object.values(ngayMuon).sort((a,b)=>a.ngay<b.ngay?1:-1).map(x=>{const qc=tienMuon(x.muon,x.coPhep);return Object.assign(x,{qc,tien:x.tt!=null?Math.min(qc,x.tt):qc,diem:diemMuon(x.muon)})});
  o.giam=sum(o.phat.filter(x=>x.duyet),x=>x.qc-x.tien);
  o.phatA=sum(o.phat.filter(x=>x.duyet),x=>x.tien); o.phatP=sum(o.phat.filter(x=>!x.duyet),x=>x.tien);
  const dx=D.donXa.filter(d=>d.ngay.slice(0,7)===m), dA=dx.filter(d=>d.tt==='Đã duyệt'), dP=dx.filter(d=>d.tt!=='Đã duyệt');
  o.dx=dx; o.dxA=sum(dA,d=>d.tien); o.dxP=sum(dP,d=>d.tien); o.dxSoA=dA.length; o.dxTen=[...new Set(dA.map(d=>d.ten))]; o.dxSoP=dP.length;
  const lcT=typeof LC!=='undefined'?LC.truThang(XEM_QL||D.nv.ma,m):{kp:[],phatA:0,phatP:0,ds:[]};o.phatA+=lcT.phatA;o.phatP+=lcT.phatP;o.phatLC=lcT.ds;
  const kp=D.kpi.filter(k=>k.thang===m).concat(lcT.kp); o.kpiDs=kp;
  const ptA=sum(o.phat.filter(x=>x.duyet),x=>x.diem), ptP=sum(o.phat.filter(x=>!x.duyet),x=>x.diem);
  const adjDG=sum(kp.filter(k=>/^đúng giờ/i.test(k.tieuChi)),k=>k.diem), dungGio=Math.max(0,Math.min(15,15-ptA+adjDG));
  o.tieuChi=KPI_MAX.map(([ten,max])=>{const adj=sum(kp.filter(k=>k.tieuChi.toLowerCase().indexOf(ten.toLowerCase())===0),k=>k.diem);
    const d=ten==='Đúng giờ'?dungGio:Math.max(0,Math.min(max,max+adj));return {ten,max,diem:d,adj:ten==='Đúng giờ'?-(15-dungGio):adj,ghi:kp.filter(k=>k.tieuChi.toLowerCase().indexOf(ten.toLowerCase())===0)}});
  o.kpiLichSu=[]; const ngayCo=new Set([...ca.map(r=>r.ngay),...kp.filter(k=>k.ngay).map(k=>k.ngay)]);
  [...ngayCo].sort().reverse().forEach(n=>kpiNgay(n).forEach(k=>o.kpiLichSu.push(Object.assign({ngay:n},k))));
  kp.filter(k=>!k.ngay).forEach(k=>o.kpiLichSu.push({ngay:'',tc:k.tieuChi,diem:k.diem,ly:k.ghiChu,cho:false}));
  o.hoTro=sum(kp.filter(k=>/hỗ trợ/i.test(k.tieuChi)),k=>k.diem); o.hoTroBuoi=nA.length+nP.length;
  o.kpi=Math.max(0,Math.min(100,o.tieuChi.reduce((a,t)=>a+t.diem,0)+o.hoTro));
  o.dxKpi=deXuatCho().filter(t=>String(t.ngay).slice(0,7)===m); o.kpiMuonP=Math.min(ptP,dungGio);
  o.kpiUoc=Math.max(0,Math.min(100,o.kpi-o.kpiMuonP+sum(o.dxKpi,t=>+t.diem||0))); o.kpiP=o.kpi-o.kpiUoc;
  o.lanMuon=o.phat.filter(x=>x.duyet).length;
  o.bac=o.kpi>85?1:o.kpi>=80?0.8:0.5;
  const km=(D.km||[]).find(k=>k.thang===m); o.km=km||null;
  if(km){const t=km.km>1500?1000000:km.km>1250?400000:km.km>=1000?200000:0; o.kmThuong=km.thuong!=null?km.thuong:Math.round(t*o.bac); o.kmMoc=t}
  return o;
}
function dinhDang(n){return tien(n).replace('đ','')}

/* ================= LỊCH ================= */
function veLich(){
  if(LICH_LAM&&D.lichCa){$('noiLich').innerHTML=segLich()+LC.veSP();return}
  if(!thLich||!daTai(thLich)) thLich=D.homNay.slice(0,7);
  const m=thLich, o=tk(m), cuoi=cuoiThang(m)<D.homNay?cuoiThang(m):D.homNay;
  let h=(D.lichCa?segLich():'')+thanhThang('lich',m)+`<div style="padding:12px 16px 4px"><div style="display:flex;justify-content:space-between;gap:6px;font-size:12.5px;background:#F1E6D7;border-radius:10px;padding:9px 12px;color:#5C3A22"><span><strong style="color:#2B1A10">${o.ngayA}</strong> ngày đi làm</span><span><strong style="color:#1F6B3F">${so2(o.congQuyDoi)}</strong> công đã duyệt${o.congLe?' (gồm lễ ×2)':''}</span><span><strong style="color:#8A4B10">${so2(o.congPQD)}</strong> công chờ duyệt</span></div></div>`;
  h+=`<div style="padding:8px 16px 16px;display:flex;flex-direction:column;gap:10px">`;
  for(let s=cuoi;s.slice(0,7)===m;s=cong(s,-1)) h+=theLich(s);
  h+=`<p class="ghi" style="margin-top:6px">Chỉ để xem. Muốn sửa hoặc chấm bù, vào mục Chấm công.</p></div>`;
  $('noiLich').innerHTML=h;
}
function theLich(s){const h0=theLich0(s),tg=typeof LC!=='undefined'?LC.tagNgay(XEM_QL||D.nv.ma,s):'';if(!tg)return h0;const k=h0.lastIndexOf('</div></div>');return k<0?h0:h0.slice(0,k)+tg+h0.slice(k)}
function theLich0(s){
  const x=thongTinNgay(s), khoa=khoaThang(s.slice(0,7));
  const trai=`<div style="width:38px;flex-shrink:0;text-align:center"><div style="font-size:21px;font-weight:700;line-height:1.1">${+s.slice(8)}</div><div style="font-size:11px;color:#7A6250">${THU[thu(s)]}</div></div>`;
  const mo=khoa||XEM_QL?'':`onclick="moChamCong('${s}')" style="cursor:pointer;`;
  const vo=(bg,bd,noi)=>`<div ${mo?mo:'style="'}display:flex;gap:10px;padding:12px;border-radius:14px;background:${bg};border:1px solid ${bd}">${trai}<div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:6px">${noi}</div></div>`;
  const dau=(t,c)=>`<div style="display:flex;align-items:flex-start;gap:8px"><div style="flex:1;font-size:14.5px;font-weight:700;line-height:1.35">${t}</div>${c}${x.kind!=='empty'&&!(x.kind==='none'&&!x.khoaMiss)?nutChat(s):''}</div>`;
  const le=leCua(s), leC=le?`<div>${chipLe(le)}</div>`:'';
  if(x.kind==='le') return vo('#FFF8E1','#F2C14E',dau('<span style="color:#7A5600">'+SAO+' Ngày lễ: '+esc(le.ten)+'</span>',chip('Ngày lễ','vang'))+'<div style="font-size:12px;color:#7A5600">Đi làm ngày này: công ×'+so1(le.heSo)+'</div>');
  if(x.kind==='miss') return vo('#FDEDEA','#F2B8B0',dau('<span style="color:#A3231A">Chưa chấm công</span>',chip('Chưa chấm','do')));
  if(x.kind==='none'||x.kind==='empty') return vo('#FFFBF5','#E8D9C5',dau('<span style="color:#7A6250;font-weight:600">'+(x.kind==='empty'?'Hôm nay chưa chấm':x.moKhoa?'Đã mở khóa nhưng chưa gửi lại':x.khoaMiss?'Không chấm công':'Không có dữ liệu')+'</span>',x.khoaMiss?chip('Đã khóa sổ','xam'):'')+(x.moKhoa?'<div style="font-size:12px;color:#7A6250">Tháng đã khóa sổ nên ngày này không tính công. Cần chấm lại thì xin kế toán mở tháng.</div>':''));
  const ngoaiChip=a=>a.map(r=>daDuyet(r)&&r.otDuyet!=null&&r.otDuyet<r.ot?chip('Ngoài ca '+esc(r.vao)+'–'+esc(r.ra)+' · <s>+'+r.ot+'p</s> '+(r.otDuyet?'tính '+r.otDuyet+'p':'không tính'),'do'):chip('Ngoài ca '+esc(r.vao)+'–'+esc(r.ra)+' · +'+r.ot+'p OT'+(daDuyet(r)?'':' · chờ'),'lam')).join('');
  if(x.kind==='off'){const kc=kpiNgay(s).map(chipKpi).join('');return vo('#F1E6D7','#E2D3BF',dau('<span style="color:#5C3A22">'+esc(x.why)+'</span>',x.duyet?chip('Off','xam'):chip('Chờ duyệt','vang'))+leC+((x.ngoai.length||kc)?`<div style="display:flex;flex-wrap:wrap;gap:5px">${ngoaiChip(x.ngoai)}${kc}</div>`:''));}
  const rows=x.rows;
  const gio=rows.length===1?'Ca '+rows[0].ca.replace(/\+/g,' + ')+' · '+esc(rows[0].vao)+' → '+esc(rows[0].ra):rows.length?rows.map(r=>'Ca '+r.ca.replace(/\+/g,' + ')+' '+esc(r.vao)+' → '+esc(r.ra)).join(' · '):'Hỗ trợ ngoài ca';
  const RR=D.chamCong.filter(r=>r.ngay===s),qq=qlChu(RR),ST=!RR.length?'':RR.some(r=>r.tt==='Mở khóa')?chip('Cần gửi lại','do'):x.st==='wait'?(qq[2]==='ok'||qq[2]==='part'?chip('Chờ kế toán đối chiếu','vang'):chip('Chờ '+NGD(),'vang')):({ok:chip('✓ Đã duyệt','xanh'),part:chip('Duyệt 1 phần','lam')}[x.st]||'');
  const c=[], cho=x.st==='wait';
  rows.forEach(r=>{
    if(r.muon>0) c.push(r.coPhep?chip('Muộn '+r.muon+'p · có phép','vang'):chip('Muộn '+r.muon+'p','do'));
    const otD=r.otDuyet==null?r.ot:r.otDuyet;
    const hs='';
    if(r.ot>0) c.push(!daDuyet(r)?chip('OT xin '+r.ot+'p'+hs+' · chờ','xanh'):otD<r.ot?chip(otGach(r.ot,otD),'do'):chip('OT '+r.ot+'p','xanh'));
    if(r.som>0) c.push(chip('Về sớm '+r.som+'p'+(r.lyDoSom?' · '+esc(r.lyDoSom):''),'vang'));
    if(r.som>0&&congDong(r)<0.5*chuCa(r).length) c.push(chip('Ca không trọn · '+so2(congDong(r))+' công','do'));
  });
  if(x.ngoai.length) c.push(ngoaiChip(x.ngoai));
  const dxs=D.donXa.filter(d=>d.ngay===s), nh={}; dxs.forEach(d=>{const kk=d.ten+(d.tt==='Không duyệt'?'|x':'');nh[kk]=nh[kk]||{n:0,t:0,cho:false,ten:d.ten,x:d.tt==='Không duyệt'};nh[kk].n++;nh[kk].t+=d.tien;if(d.tt!=='Đã duyệt')nh[kk].cho=true});
  Object.keys(nh).forEach(k=>{const g=nh[k],t=esc(g.ten)+(g.n>1?' ×'+g.n:'')+' · '+(g.t/1000)+'k';c.push(g.x?chip('<s>'+t+'</s> không duyệt','do'):chip(t+(g.cho?' · chờ':''),'xam'))});
  const muon=rows.reduce((a,r)=>a+r.muon,0), ph=tienMuon(muon,rows.some(r=>r.coPhep));
  if(ph>0) c.push(cho?chip('Phạt gợi ý '+tien(ph),'do'):chip('Phạt '+tien(ph),'do'));
  kpiNgay(s).forEach(k=>c.push(chipKpi(k)));
  const k1=ktChu(RR),ktT=`<strong style="color:${k1[1]}">${/^✓/.test(k1[0])?'✓ khớp ảnh':k1[0]==='Chờ đối chiếu ảnh'?'chờ':esc(k1[0].toLowerCase())}</strong>`;
  const qlT=`<strong style="color:${qq[1]}">${qq[2]==='ok'?'✓ duyệt':qq[2]==='part'?'duyệt 1 phần':qq[2]==='hoi'?'hỏi lại':qq[2]==='mo'?'chờ gửi lại':'chờ'}</strong>`;
  return vo('#FFFBF5','#E8D9C5',dau(gio,ST)+leC+(c.length?`<div style="display:flex;flex-wrap:wrap;gap:5px">${c.join('')}</div>`:'')+`<div style="font-size:12px;color:#7A6250">Kế toán: ${ktT} · ${laQL()?'':'Quản lý: '}${qlT}</div>`+hopKetQua(D.chamCong.filter(r=>r.ngay===s),1));
}

/* ================= KẾT QUẢ ================= */
const ICO_MAT='<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"></path><circle cx="12" cy="12" r="3"></circle></svg>';
function nutMat(fn,chu,toi){return `<button type="button" onclick="${fn}" style="display:flex;align-items:center;gap:6px;min-height:36px;padding:0 ${chu?14:10}px;border-radius:999px;border:1px solid ${toi?'#8C6A55':'#D9C4A8'};background:${toi?'transparent':'#FFFBF5'};color:${toi?'#FBF3E8':'#3E2216'};font-size:13px;font-weight:600;cursor:pointer">${ICO_MAT}${chu||''}</button>`}
function choChip(t){return `<span class="chip" style="background:#FFF1DC;color:#8A4B10">${ICO_CHO} ${t}</span>`}
let KMX={mo:false,nd:''};
function hopXacNhanKm(k){
  if(laQL()||!k||k.tt!=='Gửi shipper xem') return '';
  if(k.xacNhan) return `<div style="font-size:12.5px;font-weight:600;color:#1F6B3F;background:#DDF1E4;border-radius:10px;padding:8px 12px">✓ Bạn đã xác nhận km lúc ${lucVN(k.xacNhan)} · chờ quản lý chốt gửi kế toán.</div>`;
  const h=gioConKm(k);
  const L=tinKm(k.thang), moiQL=L.filter(t=>!t.cuaToi&&!t.daDoc).length;
  if(k.phanHoi) return `<div style="font-size:12.5px;line-height:1.5;color:#8A4B10;background:#FFF1DC;border-radius:10px;padding:8px 12px"><strong>Bạn đã phản hồi:</strong> "${esc(k.phanHoi)}"${moiQL?' · <span style="color:#D93B2B;font-weight:700">● quản lý vừa trả lời</span>':' · chờ quản lý xem lại'}.<div style="display:flex;gap:8px;margin-top:6px"><button type="button" class="tb-n tb-n1" onclick="xacNhanKmUI('${k.thang}')">Đã đúng · xác nhận</button><button type="button" class="tb-n" onclick="moKm('${k.thang}')">💬 Xem trao đổi km</button></div></div>`;
  if(h<=0&&!k.phanHoi) return `<div style="font-size:12.5px;color:#7A6250;background:#F1E6D7;border-radius:10px;padding:8px 12px">Quá hạn xác nhận · coi như bạn đồng ý số km này.</div>`;
  return `<div style="display:flex;flex-direction:column;gap:8px;background:#FFF8EE;border:1.5px solid #F0C98A;border-radius:12px;padding:10px 12px">
    <div style="font-size:13px;line-height:1.5;color:#6B3A0C"><strong>Quản lý đã gửi km tháng này cho bạn xem.</strong> Kiểm tra số km và thưởng. ${h>0?'<span style="color:#A3231A;font-weight:700">⏱ '+chuGioCon(h).replace(/^còn/,'Còn')+'</span> để xác nhận, quá hạn coi như đồng ý.':''}</div>
    <div style="display:flex;gap:8px"><button type="button" class="tb-n tb-n1" onclick="xacNhanKmUI('${k.thang}')">✓ Xác nhận đúng</button><button type="button" class="tb-n" onclick="moKm('${k.thang}')">💬 Phản hồi</button></div></div>`;
}
function xacNhanKmUI(m){chayNen('xacNhanKm',[m],{lam:()=>{const k=(D.km||[]).find(x=>x.thang===m);if(k){k.xacNhan=lucMay();k.phanHoi=''}D.traoDoi.push({id:'tam'+Date.now(),ngay:'',luc:lucMay(),nguoiGui:D.nv.ma,noiDung:'✓ Em xác nhận km tháng này đúng.',loai:'Km',chuDe:'Km',tieuChi:'Km '+m,cuaToi:true,daDoc:true,anh:[]});KMX={mo:false,nd:''};veHienTai();demChuong();baoNhanh('✓ Đã xác nhận km '+tenThang(m).toLowerCase())}})}
function guiPhanHoiKm(m){const nd=String(KMX.nd||'').trim();if(nd.length<3){baoNhanh('Ghi nội dung phản hồi');return}
  chayNen('phanHoiKm',[m,nd],{lam:()=>{const k=(D.km||[]).find(x=>x.thang===m);if(k){k.phanHoi=nd;k.xacNhan=''}KMX={mo:false,nd:''};veHienTai();demChuong();baoNhanh('Đã gửi phản hồi km cho quản lý')}})}
let COD={q:'',loc:'all'};
function theCOD(){
  const L=D.khachCOD||[], vat=L.filter(k=>k.vat).length, moi=L.filter(k=>k.moi).length;
  return `<button type="button" onclick="moCOD()" class="card" style="flex-direction:row;align-items:center;gap:12px;padding:12px 14px;text-align:left;cursor:pointer;font:inherit;color:inherit;width:100%">
    <span aria-hidden="true" style="width:42px;height:42px;border-radius:12px;background:#FFF1DC;display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0">🧾</span>
    <span style="flex:1;min-width:0"><span style="display:block;font-size:16px;font-weight:800">Khách thu COD</span><span style="font-size:12.5px;color:#7A6250">${L.length?L.length+' khách · '+vat+' có VAT'+(moi?' · <strong style="color:#B3261E">'+moi+' khách mới</strong>':''):'Kế toán chưa nhập danh sách'}</span></span>
    <span aria-hidden="true" style="font-size:18px;color:#9C8A78">›</span></button>`;
}
function moCOD(){COD={q:'',loc:'all'};veCOD();$('codNen').classList.remove('an')}
function dongCOD(){$('codNen').classList.add('an')}
function boDau(x){return String(x||'').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase()}
function veCOD(chiDs){
  const L=(D.khachCOD||[]).map((k,i)=>Object.assign({so:i+1},k)), q=boDau(COD.q).trim();
  const loc=L.filter(k=>(COD.loc==='all'||(COD.loc==='vat'?k.vat:COD.loc==='moi'?k.moi:!k.vat))&&(!q||boDau(k.ten+' '+k.ghiChu).indexOf(q)>=0));
  if(!chiDs) $('codDau').innerHTML=`<input id="codTim" type="search" value="${esc(COD.q)}" oninput="COD.q=this.value;veCOD(1)" placeholder="🔍 Tìm tên khách (gõ không dấu cũng được)" aria-label="Tìm khách" style="min-height:44px;border-radius:12px;border:1.5px solid #D9C4A8;padding:0 12px;font:400 15px 'Be Vietnam Pro',system-ui,sans-serif;background:#fff">
    <div style="display:flex;gap:6px;overflow-x:auto;scrollbar-width:none">${[['all','Tất cả',L.length],['vat','Có VAT',L.filter(k=>k.vat).length],['thuong','Thường',L.filter(k=>!k.vat).length],['moi','Mới',L.filter(k=>k.moi).length]].map(([v,l,n])=>{const on=COD.loc===v,red=v==='moi';return `<button type="button" onclick="COD.loc='${v}';veCOD()" aria-pressed="${on}" style="flex-shrink:0;min-height:34px;padding:0 12px;border-radius:999px;border:1.5px solid ${on?(red?'#B3261E':'#3E2216'):(red?'#F2B8B0':'#D9C4A8')};background:${on?(red?'#B3261E':'#3E2216'):(red?'#FDE4E1':'#FFFBF5')};color:${on?'#fff':(red?'#B3261E':'#3E2216')};font-size:12.5px;font-weight:700;cursor:pointer">${l} ${n}</button>`}).join('')}</div>`;
  const o=k=>{const dai=k.ghiChu.length>34;return `<div style="${dai?'grid-column:span 2;':''}position:relative;border-radius:12px;padding:9px 10px;border:1.5px solid ${k.moi?'#E5484D':'#E8D9C5'};background:${k.moi?'#FDECEC':'#fff'};display:flex;flex-direction:column;gap:2px;min-width:0">
      <div style="display:flex;align-items:baseline;gap:6px"><span style="font-size:11px;font-weight:700;color:${k.moi?'#B3261E':'#9C8A78'};flex-shrink:0">${k.so}.</span><strong style="font-size:13.5px;line-height:1.3;color:${k.moi?'#9B1C1C':'#2B1A10'};word-break:break-word">${esc(k.ten)}</strong></div>
      ${k.ghiChu?`<span style="font-size:11.5px;line-height:1.35;color:${k.moi?'#9B1C1C':'#7A6250'}">${esc(k.ghiChu)}</span>`:''}
      ${k.moi||k.vat?`<div style="display:flex;gap:4px;margin-top:2px">${k.moi?'<span style="font-size:10px;font-weight:800;color:#fff;background:#E5484D;border-radius:999px;padding:1px 7px">MỚI</span>':''}${k.vat?'<span style="font-size:10px;font-weight:800;color:#1E4E8C;background:#E3ECF8;border-radius:999px;padding:1px 7px">VAT</span>':''}</div>`:''}</div>`};
  const nhom=(tieu,mau,ds,ghi)=>ds.length?`<div style="display:flex;flex-direction:column;gap:8px"><div style="display:flex;align-items:center;gap:8px"><span style="width:6px;height:18px;border-radius:3px;background:${mau}"></span><strong style="font-size:14px;letter-spacing:.3px">${tieu}</strong><span style="font-size:12px;color:#7A6250">${ds.length} khách</span></div>${ghi?`<div style="font-size:12px;color:#7A6250;line-height:1.4">${ghi}</div>`:''}<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px">${ds.map(o).join('')}</div></div>`:'';
  const moi=loc.filter(k=>k.moi);
  $('codDs').innerHTML=loc.length?(COD.loc==='all'&&!q&&moi.length?`<div style="border:1.5px dashed #E5484D;background:#FFF6F6;border-radius:12px;padding:8px 12px;font-size:12.5px;color:#9B1C1C;line-height:1.45"><strong>🔴 ${moi.length} khách mới thêm:</strong> ${moi.map(k=>esc(k.ten)).join(' · ')}</div>`:'')
      +nhom('XUẤT HÓA ĐƠN VAT','#5A86C2',loc.filter(k=>k.vat),'Khách có lấy hóa đơn VAT.')
      +nhom('KHÁCH THƯỜNG','#C27A1E',loc.filter(k=>!k.vat),'')
      +`<p class="ghi">Khách bôi đỏ là 5 khách mới thêm gần nhất. Danh sách do kế toán cập nhật, nộp tiền COD theo quy định trong mục Quy chế.</p>`
    :`<div style="text-align:center;color:#7A6250;font-size:13.5px;padding:24px">${(D.khachCOD||[]).length?'Không tìm thấy khách nào.':'Kế toán chưa nhập danh sách khách thu COD.'}</div>`;
}
function veKetQua(){
  if(!thKq||!daTai(thKq)) thKq=D.homNay.slice(0,7);
  const m=thKq, o=tk(m), tr=thangTruoc(m), oTr=daTai(tr)?tk(tr):null;
  const ms=+m.slice(5)+'/'+m.slice(0,4);
  $('hBadge').textContent=khoaThang(m)?'Đã khóa sổ':'Dự kiến · chốt 03/'+String(+thangSau(m).slice(5)).padStart(2,'0');
  let h=thanhThang('kq',m)+`<div style="padding:14px 16px 16px;display:flex;flex-direction:column;gap:12px">`;
  h+=`<section style="background:#3E2216;color:#FBF3E8;border-radius:18px;padding:16px;display:flex;flex-direction:column;gap:12px">
    <div style="display:flex;justify-content:space-between;align-items:center"><span style="font-size:12px;font-weight:700;letter-spacing:1px;color:#F2C14E">CÔNG THÁNG ${ms}</span>${nutMat("moCT('cong')",'Chi tiết',true)}</div>
    <div style="display:flex;justify-content:space-between;align-items:flex-end"><div><span style="font-size:44px;font-weight:700;line-height:1">${so2(o.congQuyDoi)}</span> <span style="font-size:16px;color:#E9D8C4">công</span></div>${oTr&&oTr.congA?`<div style="text-align:right;font-size:12px;color:#E9D8C4">${tenThang(tr)}<div style="font-size:15px;font-weight:700;color:#FBF3E8">${so2(oTr.congQuyDoi)} công</div></div>`:''}</div>
    <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;text-align:center">${[[o.ngayA,'ngày đi làm','#FBF3E8'],[o.congTru?'−'+so2(o.congTru):'0','công bị trừ',o.congTru?'#FFB4A8':'#FBF3E8'],[o.ngayNghi,'ngày nghỉ','#FBF3E8']].map(t=>`<div style="background:#52301F;border-radius:10px;padding:8px 4px"><div style="font-size:19px;font-weight:700;color:${t[2]}">${t[0]}</div><div style="font-size:11px;color:#E9D8C4">${t[1]}</div></div>`).join('')}</div>
    <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center">${['A','B','C'].map(k=>`<span class="chip" style="background:#F2C14E;color:#3E2216">Ca ${k} · ${o.caDem[k]}</span>`).join('')}<span style="font-size:12px;color:#E9D8C4">1 ca = 0,5 công</span></div>
    ${o.le.length?`<span class="chip" style="background:#5A4410;color:#FFE7A3">${SAO} Đã gồm ${so2(o.congLe)} công ngày lễ ×${so1(o.le[0].heSo)} (${o.le.map(x=>dm(x.ngay)).join(', ')}) = ${so2(o.congQuyDoi-o.congA+o.congLe)} công</span>`:''}
    ${o.thieu.length?`<span class="chip" style="background:#5C2A20;color:#FFD5CC"><span style="width:7px;height:7px;border-radius:50%;background:#FF6B6B;display:inline-block"></span> ${o.thieu.map(dm).join(', ')} chưa chấm công</span>`:''}
    ${o.congP?`<span class="chip" style="background:#52301F;color:#F7D9A6;border:1px solid #8C6A55">${ICO_CHO} +${so2(o.congPQD)} công chờ duyệt (${o.ngayCho.map(dm).join(', ')}) · ước tính ${so2(o.congUoc)}</span>`:''}
  </section>`;
  h+=`<section class="card" style="gap:12px"><div style="display:flex;justify-content:space-between;align-items:center"><h2 class="h2" style="font-size:16px">OT & đi muộn/về sớm</h2>${nutMat("moCT('ot')",'Chi tiết')}</div>
    <div style="display:flex;align-items:center;gap:6px;text-align:center">
      <div style="flex:1;background:#DDF1E4;border-radius:10px;padding:8px 4px"><div style="font-size:19px;font-weight:700;color:#1F6B3F">${o.otA+o.otLe}p</div><div style="font-size:10.5px;color:#1F6B3F">OT ${NGD()} duyệt${o.otLe?' (gồm ×lễ)':''}</div></div><strong>−</strong>
      <div style="flex:1;background:#FDE4E1;border-radius:10px;padding:8px 4px"><div style="font-size:19px;font-weight:700;color:#A3231A">${o.truA}p</div><div style="font-size:10.5px;color:#A3231A">đi muộn/về sớm đã chốt</div></div><strong>=</strong>
      <div style="flex:1;background:#3E2216;border-radius:10px;padding:8px 4px"><div style="font-size:19px;font-weight:700;color:#F2C14E">${o.otTinh}p</div><div style="font-size:10.5px;color:#E9D8C4">OT được tính</div></div>
    </div>
    ${o.otLe?`<div style="font-size:12.5px;color:#7A5600;background:#FFF4D1;border-radius:8px;padding:6px 10px">${SAO} ${o.le.map(x=>dm(x.ngay)).join(', ')} là ngày lễ: OT ngày đó đã nhân hệ số (+${o.otLe}p).</div>`:''}
    <div style="font-size:13px;color:#5C3A22">${(o.muonDs.length?'Đi muộn <strong>'+o.muonDs.length+' lần</strong>'+(o.muonDs.some(r=>r.coPhep)?' ('+o.muonDs.filter(r=>r.coPhep).length+' có phép)':'')+'.':'Không đi muộn lần nào. 👏')+(o.somA?' Về sớm đột xuất <strong>'+o.somA+' phút</strong>.':'')+(o.congTru?' <span style="color:#A3231A">OT không đủ bù '+o.thieuA+' phút → trừ '+so2(o.congTru)+' công.</span>':'')+(o.muonDs.length||o.somA?' Bấm Chi tiết để xem từng ngày.':'')}</div>
    ${o.otP||o.muonP?choChip((o.otP?'+'+(o.otP+o.otLeP)+'p OT':'')+(o.otP&&o.muonP?' và ':'')+(o.muonP?o.muonP+'p muộn':'')+' chờ '+NGD()+' · ước tính '+o.otUoc+'p'):''}
  </section>`;
  const daChot=o.phat.filter(x=>x.duyet);
  h+=`<section class="card" style="gap:10px"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><h2 class="h2" style="font-size:16px;flex:1">Phạt</h2><span style="font-size:20px;font-weight:700;color:${o.phatA?'#A3231A':'#2B1A10'}">${tien(o.phatA)}</span>${o.phat.length?nutMat("moCT('phat')"):''}</div>
    <div style="font-size:13px;color:#5C3A22">${o.phat.length?(daChot.length?'Đã chốt '+daChot.length+' lần · trừ '+daChot.reduce((a,x)=>a+x.diem,0)+' điểm Đúng giờ':'Chưa có lần nào được chốt'):'Không có lỗi bị phạt trong tháng.'}</div>
    ${o.phat.length?`<div style="border:1px solid #E8D9C5;border-radius:12px;max-height:190px;overflow-y:auto">${o.phat.map((x,i)=>`<div style="display:flex;align-items:center;gap:10px;padding:9px 12px;${i?'border-top:1px solid #F0E4D4':''}${x.duyet?'':';background:#FFF8EE'}"><span style="width:42px;font-size:13px;font-weight:600">${dm(x.ngay)}</span><span style="flex:1"><span style="display:block;font-size:13.5px;font-weight:600">Muộn ${x.muon}p${x.coPhep?' · có phép':''}</span><span style="font-size:11.5px;color:${x.duyet?'#1F6B3F':'#8A4B10'}">${x.duyet?'Đã chốt':'Chờ chốt'} · −${x.diem} điểm</span></span><span style="text-align:right">${x.tien<x.qc?`<span style="display:block;font-size:11.5px;color:#7A6250;text-decoration:line-through">${tien(x.qc)}</span>`:''}<strong>${tien(x.tien)}</strong></span></div>`).join('')}</div>`:''}
    ${o.giam?`<div style="font-size:12.5px;color:#1F6B3F;background:#DDF1E4;border-radius:8px;padding:6px 10px">Công ty giảm cho bạn <strong>${tien(o.giam)}</strong> so với quy chế.</div>`:''}
    ${(o.phatLC||[]).length?`<div style="display:flex;flex-direction:column;gap:4px">${o.phatLC.map(x=>`<div style="display:flex;justify-content:space-between;gap:8px;font-size:13px;background:#FDF0EE;border-radius:8px;padding:6px 10px"><span>Bỏ ca ${dm(x.ngay)}${x.cho?' · <span style="color:#8A4B10">chờ '+(x.cho==='kt'?'kế toán':'sếp')+'</span>':''}</span><b>${tien(x.tien)}</b></div>`).join('')}</div>`:''}
    ${o.phatP?choChip('+'+tien(o.phatP)+' chờ chốt · ước tính '+tien(o.phatA+o.phatP)):''}
  </section>`;
  h+=`<section class="card" style="gap:8px"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><h2 class="h2" style="font-size:16px;flex:1">Đơn xa</h2><span style="font-size:20px;font-weight:700">${tien(o.dxA)}</span>${o.dx.length?nutMat("moCT('dx')"):''}</div>
    <div style="font-size:13px;color:#5C3A22">${o.dxSoA?o.dxSoA+' đơn đã xác nhận':'Chưa có đơn xa được xác nhận.'}</div>
    ${o.dxP?choChip('+'+tien(o.dxP)+' ('+o.dxSoP+' đơn) chờ '+NGD()+' · ước tính '+tien(o.dxA+o.dxP)):''}
  </section>`;
  const bacT=o.bac===1?['Đạt · 100% thưởng','xanh']:o.bac===0.8?['Đạt · 80% thưởng','vang']:['Dưới 80 · 50% thưởng','do'];
  h+=`<section class="card" style="gap:10px"><div style="display:flex;align-items:center;gap:10px"><h2 class="h2" style="font-size:16px;line-height:1.2">Điểm<br>KPI</h2><span style="font-size:30px;font-weight:700">${o.kpi}</span><span style="font-size:12px;color:#7A6250;flex:1">${o.kpiUoc!==o.kpi?'ước tính '+o.kpiUoc:'/100'}</span>${chip(bacT[0],bacT[1])}${nutMat("moCT('kpi')")}</div>${laQL()?'<div style="font-size:12px;color:#1E4E8C;background:#E3ECF8;border-radius:8px;padding:6px 10px">KPI của bạn do lãnh đạo chấm. Đề xuất cộng / trừ gửi về mục Thông báo, bạn Đồng ý hoặc Phản hồi như shipper.</div>':''}
    <span style="position:relative;height:12px;border-radius:6px;background:#EFE2D0;display:block"><span style="position:absolute;left:0;top:0;height:12px;width:${o.kpiUoc}%;border-radius:6px 0 0 6px;background:#C27A1E;display:block"></span><span style="position:absolute;left:${o.kpiUoc}%;top:0;height:12px;width:${Math.max(0,o.kpi-o.kpiUoc)}%;background:repeating-linear-gradient(45deg,#E8B36B 0 3px,#F3D3A0 3px 6px);display:block"></span><span style="position:absolute;left:80%;top:-3px;width:2px;height:18px;background:#3E2216;display:block"></span><span style="position:absolute;left:85%;top:-3px;width:2px;height:18px;background:#3E2216;display:block"></span></span>
    <span style="display:flex;justify-content:space-between;font-size:11px;font-weight:600"><span style="color:#A3231A">Dưới 80 → 50% thưởng</span><span style="color:#8A4B10">80–85 → 80%</span><span style="color:#1F6B3F">Trên 85 → 100%</span></span>
    ${o.tieuChi.map(t=>{const pct=t.diem/t.max*100,mau=pct>=100?'#2E8B57':pct>=70?'#C27A1E':'#D9534F';const ghi=t.ten==='Đúng giờ'?(o.lanMuon?`${t.adj} · ${o.lanMuon} lần`+(o.kpiMuonP?` · −${o.kpiMuonP} chờ`:''):''):t.ten==='Năng suất'&&!o.km?'tạm, chờ km':t.ghi.length?(t.adj>0?'+':'')+t.adj+' · '+t.ghi.map(k=>esc(k.ghiChu||'')).filter(String).slice(0,1).join(''):'';
      return `<div style="display:flex;flex-direction:column;gap:4px"><div style="display:flex;justify-content:space-between;font-size:13.5px"><span><strong>${t.ten}</strong> <span style="font-size:11.5px;color:${t.adj<0?'#A3231A':'#7A6250'}">${ghi}</span></span><strong>${t.diem}/${t.max}</strong></div><span style="height:5px;border-radius:3px;background:#EFE2D0;display:block"><span style="display:block;height:5px;border-radius:3px;width:${pct}%;background:${mau}"></span></span></div>`}).join('')}
    <div style="display:flex;justify-content:space-between;font-size:13.5px"><span><strong>Hỗ trợ quán</strong> <span style="font-size:11.5px;color:#1E4E8C">${o.hoTroBuoi?o.hoTroBuoi+' lần ngoài ca':''}</span></span><strong style="color:#1F6B3F">${o.hoTro?'+'+o.hoTro:'0'}</strong></div>
    ${o.kpiP?choChip((o.kpiP>0?'−':'+')+Math.abs(o.kpiP)+' điểm đang chờ'+(o.dxKpi.length?' ('+o.dxKpi.length+' đề xuất chờ bạn trả lời)':'')+' · ước tính '+o.kpiUoc):''}
  </section>`;
  const kmCu=(D.km||[]).find(k=>k.thang===tr);
  h+=`<section class="card" style="gap:8px"><div style="display:flex;justify-content:space-between;align-items:center"><h2 class="h2" style="font-size:16px">Km & thưởng</h2>${o.km?`<span style="font-size:13px;font-weight:600;color:#1F6B3F">${o.km.tt||'Đã nhập'}</span>`:`<span style="font-size:13px;font-weight:600;color:#8A4B10">Chờ cuối tháng</span>`}</div>
    ${o.km?`<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;text-align:center"><div style="background:#F9F1E6;border-radius:10px;padding:8px"><div style="font-size:19px;font-weight:700">${dinhDang(o.km.km)} km</div><div style="font-size:11px;color:#7A6250">tổng km tháng</div></div><div style="background:#DDF1E4;border-radius:10px;padding:8px"><div style="font-size:19px;font-weight:700;color:#1F6B3F">${tien(o.kmThuong)}</div><div style="font-size:11px;color:#1F6B3F">${o.kmMoc?'thưởng '+tien(o.kmMoc)+' × '+(o.bac*100)+'% KPI':'chưa đủ 1.000 km'}</div></div></div>`
      +hopXacNhanKm(o.km)
      :`<div style="font-size:13px;line-height:1.5;color:#5C3A22;background:#F9F1E6;border-radius:10px;padding:10px 12px">${laQL()?'Bạn nhập km của mình cùng đội cuối tháng (Duyệt › Nhập km), kế toán đối chiếu.':'Quản lý nhập km cuối tháng.'} Khi có km, app tự tính mốc và thưởng tại đây.${kmCu?`<br><span style="color:#7A6250">Tháng trước: ${dinhDang(kmCu.km)} km${kmCu.thuong!=null?' · thưởng '+tien(kmCu.thuong):''}</span>`:''}</div>`}
  </section>`;
  h+=`<p class="ghi">Số tiền là dự kiến theo quy chế. Kế toán chốt và gửi phiếu lương riêng.</p></div>`;
  $('noiKq').innerHTML=h;
}

/* ===== Bảng chi tiết (trượt từ dưới lên) ===== */
let CTNV=null;
function moCTNV(ma,m,loai){CTNV={ma,m};moCT(loai||'cong')}
function moCT(loai){
  if(CTNV&&XEM_QL!==CTNV.ma) return voiNV(CTNV.ma,()=>moCT(loai));
  if(loai==='ss') return moSoSanh();
  const m=CTNV?CTNV.m:thKq, o=tk(m); let tieu='', noi='', tom='';
  const bang=(dau,dong)=>`<table style="width:100%;border-collapse:collapse;font-size:13px"><thead><tr>${dau.map(d=>`<th style="text-align:left;padding:8px 6px;background:#F1E6D7;font-size:12px;color:#5C3A22;position:sticky;top:0">${d}</th>`).join('')}</tr></thead><tbody>${dong.map(r=>`<tr>${r.map(c=>`<td style="padding:8px 6px;border-bottom:1px solid #F0E4D4;vertical-align:top">${c}</td>`).join('')}</tr>`).join('')||`<tr><td colspan="${dau.length}" style="padding:14px;text-align:center;color:#7A6250">Chưa có dữ liệu</td></tr>`}</tbody></table>`;
  const o3=ds=>`<div style="display:grid;grid-template-columns:repeat(${ds.length},minmax(0,1fr));gap:6px;text-align:center">${ds.map(([v,l,k])=>{const c=k==='p'?['#FFF1DC','#8A4B10']:k==='e'?['#3E2216','#F2C14E']:k==='r'?['#FDE4E1','#A3231A']:['#DDF1E4','#1F6B3F'];return `<div style="background:${c[0]};border-radius:10px;padding:7px 4px"><div style="font-size:17px;font-weight:700;color:${c[1]}">${v}</div><div style="font-size:10.5px;color:${k==='e'?'#E9D8C4':c[1]}">${l}</div></div>`}).join('')}</div>`;
  const ghi=t=>t?`<div style="font-size:12px;line-height:1.45;color:#5C3A22">${t}</div>`:'';
  const tt=r=>daDuyet(r)?'<span style="color:#1F6B3F;font-weight:600">'+(r.tt==='Duyệt 1 phần'?'1 phần':'Đã duyệt')+'</span>':'<span style="color:#8A4B10;font-weight:600">Chờ</span>';
  const rows=D.chamCong.filter(r=>r.ngay.slice(0,7)===m&&r.tt!=='Mở khóa').sort((a,b)=>a.ngay<b.ngay?1:-1);   // ngày đã mở khóa = như chưa chấm
  if(loai==='cong'){tieu='Chi tiết công · '+tenThang(m);
    tom=o3([[so2(o.congQuyDoi),'đã duyệt','a'],[so2(o.congPQD),'đang chờ','p'],[so2(o.congUoc),'ước tính','e']])
      +ghi((o.le.length?SAO+' Đã gồm công ngày lễ: '+o.le.map(x=>dm(x.ngay)+' '+so2(x.cong)+' công ×'+so1(x.heSo)+' = '+so2(x.cong*x.heSo)).join(', ')+'.<br>':'')+'Ca A '+o.caDem.A+' · Ca B '+o.caDem.B+' · Ca C '+o.caDem.C+(o.thieu.length?' · <strong style="color:#A3231A">'+o.thieu.length+' ngày chưa chấm</strong>':''));
    noi=bang(['Ngày','Ca','Giờ','Công','Trạng thái'],rows.map(r=>{const le=leCua(r.ngay),c=congDong(r);return [dm(r.ngay)+(le?' '+SAO:''),laNghi(r)?'Nghỉ':esc(r.ca),laNghi(r)?esc(r.ghiChu):esc(r.vao)+'–'+esc(r.ra),chuCa(r).length?(le?so2(c)+' <strong style="color:#7A5600">×'+so1(le.heSo)+'</strong>':so2(c)):'—',tt(r)]}));}
  else if(loai==='ot'){tieu='OT & đi muộn/về sớm · '+tenThang(m);
    tom=o3([[(o.otA+o.otLe)+'p','OT đã duyệt','a'],['−'+o.truA+'p','trừ muộn/về sớm','r'],[o.otTinh+'p','OT được tính','e']])
      +ghi((o.otLe?SAO+' OT ngày lễ đã nhân hệ số (+'+o.otLe+'p). ':'')+(o.otP||o.truP?'<strong style="color:#8A4B10">Đang chờ: +'+(o.otP+o.otLeP)+'p OT, −'+o.truP+'p muộn/về sớm</strong> → ước tính <strong>'+o.otUoc+'p</strong>. ':'Không có mục nào đang chờ. ')+'Phút đi muộn (kể cả có phép) và phút về sớm đột xuất trừ vào OT.'+(o.somA?' Tháng này về sớm '+o.somA+'p.':''))+(o.congTru?`<div style="font-size:12px;line-height:1.45;padding:7px 10px;border-radius:9px;background:#FDE4E1;color:#7F1D1D">⚠ OT không đủ bù: thiếu <b>${o.thieuA} phút</b> → trừ <b>${so2(o.congTru)} công</b> (480 phút = 1 công).</div>`:'');
    noi=bang(['Ngày','Loại','OT','Muộn','Về sớm','Trạng thái'],rows.filter(r=>r.ot>0||r.muon>0||r.som>0).map(r=>[dm(r.ngay),chuCa(r).length?'Ca '+esc(r.ca):'Ngoài ca',r.ot?((r.otDuyet!=null&&r.otDuyet!==r.ot?r.otDuyet+'/'+r.ot+'p':r.ot+'p')):'—',r.muon?r.muon+'p'+(r.coPhep?' (phép)':''):'—',r.som>0?(somTru(r)?r.som+'p':'<span style="color:#7A6250">'+r.som+'p'+(r.lyDoSom==='Hết đơn'?' (hết đơn)':'')+'</span>'):'—',tt(r)]));}
  else if(loai==='phat'){tieu='Đi muộn & phạt · '+tenThang(m);
    tom=o3([[o.phat.filter(x=>x.duyet).length+' lần','đã chốt','a'],[tien(o.phatA),'phạt đã chốt','r'],[tien(o.phatA+o.phatP),'ước tính','e']])
      +ghi((o.phatP?'<strong style="color:#8A4B10">Đang chờ chốt: '+tien(o.phatP)+'.</strong> ':'')+(o.giam?'<strong style="color:#1F6B3F">Công ty đã giảm cho bạn '+tien(o.giam)+'.</strong> ':'')+'Báo trước 30 phút: không phạt tiền, vẫn trừ điểm.');
    noi=bang(['Ngày','Lỗi','Quy chế','Thực tế'],o.phat.map(x=>[dm(x.ngay),'Muộn '+x.muon+'p'+(x.coPhep?' · có phép':'')+'<div style="font-size:11.5px;color:#7A6250">−'+x.diem+' điểm Đúng giờ'+(x.lyGiam?' · '+esc(x.lyGiam):'')+'</div>',x.tien<x.qc?'<span style="text-decoration:line-through;color:#7A6250">'+tien(x.qc)+'</span>':tien(x.qc),x.duyet?'<strong>'+tien(x.tien)+'</strong>':'<span style="color:#8A4B10;font-weight:600">chờ chốt</span>']));}
  else if(loai==='dx'){tieu='Đơn xa · '+tenThang(m);
    tom=o3([[o.dxSoA+' đơn','đã xác nhận','a'],[tien(o.dxP),o.dxSoP+' đơn đang chờ','p'],[tien(o.dxA+o.dxP),'ước tính','e']])
      +ghi('Đã xác nhận '+tien(o.dxA)+'. Giá mỗi điểm do kế toán cập nhật.');
    noi=bang(['Ngày','Điểm','Tiền','Trạng thái'],o.dx.slice().sort((a,b)=>a.ngay<b.ngay?1:-1).map(d=>[dm(d.ngay),esc(d.ten),tien(d.tien),d.tt==='Đã duyệt'?'<span style="color:#1F6B3F;font-weight:600">Đã duyệt</span>':'<span style="color:#8A4B10;font-weight:600">Chờ</span>']));}
  else {tieu='Cộng / trừ KPI · '+tenThang(m);
    tom=o3([[o.kpi,'điểm hiện tại','a'],[(o.kpiP>0?'−':o.kpiP<0?'+':'')+Math.abs(o.kpiP),'đang chờ','p'],[o.kpiUoc,'ước tính','e']])
      +ghi((o.kpiMuonP?'Chờ duyệt đi muộn: −'+o.kpiMuonP+'. ':'')+(o.dxKpi.length?'<strong style="color:#8A4B10">'+o.dxKpi.length+' đề xuất chờ bạn trả lời</strong> (quá 72 giờ tự chốt). ':'')+'Trên 85: 100% thưởng · 80–85: 80% · dưới 80: 50%.');
    const dxR=o.dxKpi.map(t=>[dm(t.ngay),esc(t.tieuChi),'<strong style="color:#8A4B10">'+(t.diem>0?'+':'−')+Math.abs(t.diem)+'</strong>',fmtTin(t.noiDung)+' · <a onclick="dongCT();moChat(\''+t.ngay+'\')" style="color:#8A4B10;font-weight:600">chờ bạn trả lời ›</a>']);
    noi=bang(['Ngày','Tiêu chí','Điểm','Lý do'],dxR.concat(o.kpiLichSu.map(k=>[k.ngay?dm(k.ngay):'—',esc(k.tc),'<strong style="color:'+(k.diem<0?'#A3231A':'#1F6B3F')+'">'+(k.diem>0?'+':k.diem<0?'−':'±')+Math.abs(k.diem)+'</strong>',esc(k.ly||'')+(k.cho?' · chờ':'')+(k.nguon==='Trao đổi'?' · <span style="color:#1E4E8C">chốt qua trao đổi</span>':'')])));}
  tom=tabCT(loai)+tom;
  if(CTNV){tieu=String(tenNV(CTNV.ma))+' · '+tieu.replace(/ · .*$/,'')+' · '+tenThang(m);const doi=x=>x.replace(/cho bạn/g,'cho shipper').replace(/chờ bạn/g,'chờ shipper').replace(/Bạn /g,'Shipper ');tom=doi(tom);noi=doi(noi)}
  $('ctTieu').textContent=tieu; $('ctTom').innerHTML=tom; $('ctNoi').innerHTML=noi; $('ctNoi').scrollTop=0; $('ctNen').classList.remove('an');
}
function tabCT(loai){const TAB=[['cong','Công'],['ot','OT'],['phat','Phạt'],['dx','Đơn xa'],['kpi','KPI'],['ss','6 tháng']];
  return `<div style="display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:3px;background:#EADCC8;border-radius:10px;padding:3px">${TAB.map(([k,l])=>{const on=k===loai;return `<button type="button" onclick="moCT('${k}')" aria-pressed="${on}" style="min-height:36px;border:0;border-radius:8px;background:${on?'#FFFBF5':'transparent'};color:${on?'#2B1A10':'#5C3A22'};font:700 ${k==='ss'?'11':'12'}px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer;${on?'box-shadow:0 1px 2px rgba(0,0,0,.08)':''}${k==='ss'&&!on?';color:#8A4B10':''}">${l}</button>`}).join('')}</div>`}

/* ===== So sánh 6 tháng gần nhất (shipper tự xem · quản lý xem từng người) ===== */
const ICO_COT='<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 20V11M12 20V4M19 20v-6"></path></svg>';
let SS_CHI='cong'; const SS_DL={};
const SS_DS=[['cong','Công',['#DDF1E4','#1F6B3F']],['ot','OT',['#E3ECF8','#1E4E8C']],['muon','Đi muộn',['#FDE4E1','#A3231A']],['phat','Phạt',['#FDE4E1','#A3231A']],['kpi','KPI',['#DDF1E4','#1F6B3F']],['km','Km',['#FFF1DC','#8A4B10']]];
function thang6(){const out=[];let x=D.homNay.slice(0,7);for(let i=0;i<6;i++){out.unshift(x);x=thangTruoc(x)}const vao=String(D.nv.ngayVao||'').slice(0,7);return out.filter(m=>!vao||m>=vao)}
function ssCho(){$('ctTieu').textContent=(CTNV?tenNV(CTNV.ma)+' · ':'')+'So sánh 6 tháng';$('ctTom').innerHTML=tabCT('ss');$('ctNoi').innerHTML='<p class="ghi" style="padding:24px">Đang tải số liệu 6 tháng…</p>';$('ctNen').classList.remove('an')}
function moSoSanh(){
  const ds=thang6(), ma=CTNV?CTNV.ma:null;
  if(ma){if(!SS_DL[ma]){ssCho();const ct=CTNV;google.script.run.withSuccessHandler(x=>{SS_DL[ma]=x;if(CTNV===ct)moCT('ss')}).withFailureHandler(e=>{$('ctNoi').innerHTML='<p class="ghi" style="padding:24px;color:#A3231A">'+esc(loiGon(e))+'</p>'}).layNhieuThangNV(doc('jship_token'),ma,ds);return}
    const L=SS_DL[ma],bk=[D.chamCong,D.donXa,D.kpi,D.km];D.chamCong=L.chamCong;D.donXa=L.donXa;D.kpi=L.kpi;D.km=L.km;
    try{return veSoSanh(ds)}finally{D.chamCong=bk[0];D.donXa=bk[1];D.kpi=bk[2];D.km=bk[3]}}
  const thieu=ds.filter(m=>!daTai(m));
  if(thieu.length){ssCho();google.script.run.withSuccessHandler(x=>{D.chamCong=D.chamCong.concat(x.chamCong);D.donXa=D.donXa.concat(x.donXa);D.kpi=D.kpi.concat(x.kpi);(x.km||[]).forEach(k=>{if(!(D.km||[]).some(z=>z.thang===k.thang))(D.km=D.km||[]).push(k)});thieu.forEach(m=>D.daTai.push(m));moCT('ss')})
    .withFailureHandler(e=>{$('ctNoi').innerHTML='<p class="ghi" style="padding:24px;color:#A3231A">'+esc(loiGon(e))+'</p>'}).layNhieuThang(doc('jship_token'),thieu);return}
  return veSoSanh(ds);
}
function chonSS(k){SS_CHI=k;moCT('ss')}
function veSoSanh(ds){
  const A=ds.map(m=>{const o=tk(m);return {m,o,v:{cong:o.congQuyDoi,ot:o.otTinh,muon:o.muonA,phat:o.phatA,kpi:o.kpi,km:o.km?o.km.km:0}}});
  const c=SS_DS.find(x=>x[0]===SS_CHI), mx=Math.max(1,...A.map(a=>a.v[SS_CHI])), m0=D.homNay.slice(0,7);
  const nhanV=(k,v)=>k==='cong'?so1(v):k==='phat'?(v>=1000?Math.round(v/1000)+'k':v):k==='km'?dinhDang(v):k==='kpi'?v:v+'p';
  const chon=`<div style="display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:2px;background:#F1E6D7;border-radius:9px;padding:2px">${SS_DS.map(([k,l])=>{const on=k===SS_CHI;return `<button type="button" onclick="chonSS('${k}')" aria-pressed="${on}" style="min-height:28px;border:0;border-radius:7px;background:${on?'#3E2216':'transparent'};color:${on?'#FBF3E8':'#5C3A22'};font:700 11px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer;padding:0;white-space:nowrap">${l==='Đi muộn'?'Muộn':l}</button>`}).join('')}</div>`;
  const cot=`<div style="display:flex;gap:6px;height:108px;align-items:flex-end;padding:0 2px">${A.map(a=>{const v=a.v[SS_CHI],nay=a.m===m0;return `<button type="button" onclick="dongCT();${CTNV?'':`chonThang('kq','${a.m}')`}" style="flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;gap:4px;justify-content:flex-end;border:0;background:transparent;cursor:pointer;font-family:inherit;padding:0"><span style="font-size:10px;font-weight:700;color:#5C3A22">${nhanV(SS_CHI,v)}</span><span style="width:100%;height:${Math.max(3,v/mx*74)}px;border-radius:4px 4px 1px 1px;background:${nay?'#F2C14E':'#8C6A55'}"></span><span style="font-size:10px;color:#7A6250">T${+a.m.slice(5)}</span></button>`}).join('')}</div>`;
  const tb=A.reduce((x,a)=>x+a.v[SS_CHI],0)/A.length, cao=A.slice().sort((x,y)=>y.v[SS_CHI]-x.v[SS_CHI])[0];
  const ghi=`<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;text-align:center"><div style="background:#F9F1E6;border-radius:9px;padding:5px 4px"><div style="font-size:15px;font-weight:700;color:#2B1A10">${nhanV(SS_CHI,SS_CHI==='cong'?Math.round(tb*10)/10:Math.round(tb))}</div><div style="font-size:10px;color:#7A6250">trung bình / tháng</div></div><div style="background:#3E2216;border-radius:9px;padding:5px 4px"><div style="font-size:15px;font-weight:700;color:#F2C14E">${tenThang(cao.m)}</div><div style="font-size:10.5px;color:#E9D8C4">${SS_CHI==='muon'||SS_CHI==='phat'?'nhiều nhất':'cao nhất'}</div></div></div>`;
  $('ctTieu').textContent=(CTNV?tenNV(CTNV.ma)+' · ':'')+'So sánh '+A.length+' tháng gần nhất';
  $('ctTom').innerHTML=tabCT('ss')+chon+cot+ghi+`<div style="font-size:11.5px;color:#7A6250">Cột vàng: tháng này, chưa đủ ngày.${CTNV?'':' Bấm cột để mở tháng đó.'}</div>`;
  const th=t=>`<th style="text-align:right;padding:8px 5px;background:#F1E6D7;font-size:11.5px;color:#5C3A22;position:sticky;top:0">${t}</th>`;
  $('ctNoi').innerHTML=`<table style="width:100%;border-collapse:collapse;font-size:12.5px"><thead><tr><th style="text-align:left;padding:8px 6px;background:#F1E6D7;font-size:11.5px;color:#5C3A22;position:sticky;top:0">Tháng</th>${['Công','OT','Muộn','Phạt','Đơn xa','KPI','Km'].map(th).join('')}</tr></thead><tbody>${A.slice().reverse().map(a=>`<tr${a.m===m0?' style="background:#FFF8E6"':''}><td style="padding:8px 6px;border-bottom:1px solid #F0E4D4;font-weight:700">T${+a.m.slice(5)}${a.m.slice(0,4)!==m0.slice(0,4)?'/'+a.m.slice(2,4):''}</td>${[so2(a.o.congQuyDoi),'<span style="color:#1E4E8C">'+a.o.otTinh+'p</span>',a.o.lanMuon?'<span style="color:#A3231A">'+a.o.lanMuon+' lần</span>':'0',a.o.phatA?'<span style="color:#A3231A">'+Math.round(a.o.phatA/1000)+'k</span>':'0',a.o.dxA?Math.round(a.o.dxA/1000)+'k':'0',a.o.kpi,a.o.km?dinhDang(a.o.km.km):'—'].map(v=>`<td style="padding:8px 5px;border-bottom:1px solid #F0E4D4;text-align:right;white-space:nowrap">${v}</td>`).join('')}</tr>`).join('')}</tbody></table><p class="ghi" style="padding:10px 6px">Chỉ tính phần đã duyệt. Km có khi quản lý nhập cuối tháng.</p>`;
  $('ctNoi').scrollTop=0; $('ctNen').classList.remove('an');
}
function dongCT(){$('ctNen').classList.add('an');CTNV=null}

/* ================= TÔI ================= */
let moQD='ca', formSTK=false, formSua=false, dangGuiToi=false;
const GHI_LE={'Giỗ Tổ Hùng Vương':'10/3 âm lịch'};
function tomTatLe(){
  const g={}, thuTu=[];
  (D.ngayLe||[]).forEach(l=>{const k=l.loai||l.ten; if(!g[k]){g[k]={ten:k,heSo:l.heSo,nam:{}};thuTu.push(k)} const y=l.ngay.slice(0,4); g[k].nam[y]=(g[k].nam[y]||0)+1});
  const TT=['Tết Dương lịch','Tết Âm lịch','Giỗ Tổ Hùng Vương','Ngày Chiến thắng 30/4','Quốc tế Lao động 1/5','Quốc khánh','Ngày Văn hóa Việt Nam'];
  thuTu.sort((a,b)=>(TT.indexOf(a)+1||99)-(TT.indexOf(b)+1||99));
  return thuTu.map(k=>{const x=g[k], n=Math.max(...Object.values(x.nam));
    return {ten:x.ten,heSo:x.heSo,chu:[GHI_LE[k],n>1?n+' ngày':''].filter(Boolean).join(' · ')}});
}
function veToi(){
  const n=D.nv, ngayVN=s=>s?s.slice(8)+'/'+s.slice(5,7)+'/'+s.slice(0,4):'—';
  const dong=(a,b,toi)=>`<div style="display:flex;justify-content:space-between;gap:10px;padding:9px 12px;font-size:14px;${toi?'border-top:1px solid #5C3A22':'border-top:1px solid #F0E4D4'}"><span style="color:${toi?'#E9D8C4':'#7A6250'}">${a}</span><strong style="text-align:right">${b?esc(b):'<span style="font-weight:500;opacity:.6">chưa có</span>'}</strong></div>`;
  let h=`<div style="padding:14px 16px 16px;display:flex;flex-direction:column;gap:12px">`;
  const ldr=D.nv.vaiTro==='lanh_dao'||D.nv.vaiTro==='ke_toan'; if(!ldr){
  h+=`<section style="background:#3E2216;color:#FBF3E8;border-radius:18px;padding:16px;display:flex;flex-direction:column;gap:12px">
    <div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start"><div><div style="font-size:21px;font-weight:700">${esc(n.ten)}</div><div style="font-size:12.5px;color:#E9D8C4">${esc(n.ma)} · ${TEN_VAI_TRO[n.vaiTro]||n.vaiTro}${n.ngayVao?' · vào làm '+ngayVN(n.ngayVao):''}</div></div><span class="chip" style="background:#52301F;color:#F2C14E;border:1px solid #8C6A55;white-space:nowrap;flex-shrink:0">${ICO_KHOA} Kế toán quản lý</span></div>
    <div style="background:#52301F;border-radius:12px;overflow:hidden">${dong('Ngày sinh',n.ngaySinh?ngayVN(n.ngaySinh):'',true).replace('border-top:1px solid #5C3A22','')}${dong('Số điện thoại',n.sdt,true)}${dong('CCCD',n.cccd,true)}${dong('Địa chỉ',n.diaChi,true)}</div>
    ${n.yeuCauSua?`<div style="font-size:12px;background:#52301F;border-radius:10px;padding:8px 10px;color:#F7D9A6">Đã báo sửa: ${esc(n.yeuCauSua)}. Chờ kế toán cập nhật.</div>`:''}
    ${formSua?`<div style="display:flex;flex-direction:column;gap:8px;background:#FFFBF5;color:#2B1A10;border-radius:12px;padding:12px">
        <label class="sec">Mục bị sai</label><select id="suaMuc" class="o-txt">${['Họ tên','Ngày sinh','Số điện thoại','CCCD','Địa chỉ','Ngày vào làm','Khác'].map(x=>`<option>${x}</option>`).join('')}</select>
        <label class="sec">Thông tin đúng</label><input id="suaVal" class="o-txt" placeholder="VD: 21/12/1998">
        <div style="display:flex;gap:8px"><button type="button" class="btn bp" style="flex:1" onclick="guiSua()">${dangGuiToi?'Đang gửi…':'Gửi kế toán'}</button><button type="button" class="btn bs" style="flex:1" onclick="formSua=false;veToi()">Thôi</button></div></div>`
      :`<button type="button" onclick="formSua=true;veToi()" style="min-height:44px;border-radius:12px;border:1px solid #8C6A55;background:transparent;color:#FBF3E8;font-size:14px;font-weight:600;cursor:pointer">Thông tin bị sai? Báo kế toán sửa</button>`}
  </section>`;
  const stkT=n.stkMoi?['Chờ kế toán kiểm tra','vang']:['Đang dùng','xanh'];
  h+=`<section class="card" style="gap:0;padding:14px 14px 12px"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><h2 class="h2" style="font-size:16px">Tài khoản nhận lương</h2>${chip(stkT[0],stkT[1])}</div>
    ${[['Ngân hàng',n.nganHang],['Số tài khoản',n.stk],['Chủ tài khoản',n.chuTK]].map(([a,b])=>`<div style="display:flex;justify-content:space-between;padding:9px 0;border-top:1px solid #F0E4D4;font-size:14px"><span style="color:#7A6250">${a}</span><strong>${b?esc(b):'<span style="font-weight:500;color:#B8A089">chưa có</span>'}</strong></div>`).join('')}
    ${n.stkMoi?`<div style="font-size:12.5px;background:#FFF1DC;color:#6B3A0C;border-radius:10px;padding:8px 10px;margin-top:6px">Tài khoản mới đã gửi: <strong>${esc(n.stkMoi)}</strong></div>`:''}
    <div style="font-size:12.5px;line-height:1.5;color:#5C3A22;background:#F9F1E6;border-radius:10px;padding:9px 12px;margin:8px 0 10px">Nếu kế toán kịp duyệt trước khi ban lãnh đạo khóa bảng lương tháng hiện tại (thường từ mùng 5 đến mùng 7) → nhận lương tháng đó vào tài khoản mới.<br>Nếu kế toán không kịp duyệt trước khi bảng lương bị khóa → tài khoản mới áp dụng từ kỳ lương sau.</div>
    ${formSTK?`<div style="display:flex;flex-direction:column;gap:8px"><input id="stkNH" class="o-txt" placeholder="Ngân hàng (VD: MB Bank)"><input id="stkSo" class="o-txt" inputmode="numeric" placeholder="Số tài khoản"><input id="stkChu" class="o-txt" placeholder="Chủ tài khoản (không dấu)" style="text-transform:uppercase">
        <div style="display:flex;gap:8px"><button type="button" class="btn bp" style="flex:1" onclick="guiSTK()">${dangGuiToi?'Đang gửi…':'Gửi kế toán kiểm tra'}</button><button type="button" class="btn bs" style="flex:1" onclick="formSTK=false;veToi()">Thôi</button></div></div>`
      :`<button type="button" class="btn bs" onclick="formSTK=true;veToi()">Đổi số tài khoản</button>`}
  </section>`;
  h+=theCOD();
  {const n=typeof htMoi==='function'?htMoi():0;
  h+=`<section class="card" onclick="moTB('ql')" style="flex-direction:row;align-items:center;gap:10px;cursor:pointer"><span style="width:36px;height:36px;border-radius:10px;background:#FFF1DC;color:#8A4B10;display:flex;align-items:center;justify-content:center;font-size:17px">💬</span><span style="flex:1"><b style="font-size:14.5px">Tin nhắn</b><span style="display:block;font-size:12px;color:#7A6250">Nhắc nhở, lời khen, thông báo · lưu 45 ngày</span></span>${n?`<span style="min-width:20px;height:20px;padding:0 6px;border-radius:10px;background:#D93B2B;color:#fff;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center">${n}</span>`:''}<span style="color:#8A4B10;font-weight:700">›</span></section>`;}
  }
  const muc=(k,t,noi)=>`<div style="border-top:1px solid #F0E4D4"><button type="button" onclick="moQD=moQD==='${k}'?'':'${k}';veToi()" style="width:100%;display:flex;justify-content:space-between;align-items:center;min-height:50px;border:0;background:transparent;font-size:15px;font-weight:600;color:#2B1A10;cursor:pointer;padding:0">${t}<span style="font-size:12px;transform:rotate(${moQD===k?180:0}deg)">▼</span></button>${moQD===k?`<div style="padding:0 0 12px;display:flex;flex-direction:column;gap:6px;font-size:14px;line-height:1.55">${noi}</div>`:''}</div>`;
  const hang=(a,b)=>`<div style="display:flex;justify-content:space-between;gap:10px"><span>${a}</span><strong style="text-align:right">${b}</strong></div>`;
  const nhomDx={}; D.dsDonXa.forEach(p=>{(nhomDx[p.gia]=nhomDx[p.gia]||[]).push(p.ten)});
  const pdf=(D.caiDat||{}).linkPdf;
  h+=`<section class="card" style="gap:0;padding:14px 14px 4px"><h2 class="h2" style="font-size:16px;margin-bottom:8px">Quy định shipper</h2>
    ${muc('ca','Giờ ca & cách tính công',hang('Ca A','07:00 – 11:00')+hang('Ca B','11:00 – 15:00')+hang('Ca C','15:00 – 19:00')+'<div>Mỗi ca 4 tiếng = 0,5 công. Làm 2 ca = 1 công.</div><div>Đi muộn hoặc về sớm vì việc đột xuất: vẫn tính trọn ca (0,5 công). Số phút muộn và về sớm trừ vào OT cuối tháng. OT không đủ thì phần thiếu trừ vào công (480 phút = 1 công). Đi muộn còn phạt theo mức bên dưới.</div><div>Về sớm vì hết đơn: quản lý xác nhận thì không trừ gì.</div>')}
    ${muc('muon','Đi muộn & xin phép',hang('Dưới 5 phút','−1 điểm KPI')+hang('5 – 14 phút','50.000đ · −3 điểm KPI')+hang('15 – 30 phút','100.000đ · −5 điểm KPI')+hang('Trên 30 phút, không lý do','200.000đ · −10 điểm KPI')+'<div>Báo quản lý hoặc ban lãnh đạo trước giờ vào ca 30 phút: không phạt tiền, vẫn trừ điểm KPI. Quản lý có thể miễn trừ điểm khi duyệt.</div><div>Điểm Đúng giờ tối đa 15. Trừ hết thì dừng ở 0, không trừ sang mục khác. Tiền phạt vẫn tính theo từng lần.</div><div>Phút đi muộn được trừ vào OT cuối tháng, kể cả lần có phép.</div>')}
    ${muc('ot','OT (làm thêm giờ)','<div>Ra muộn sau giờ hết ca: tính OT phần thời gian ra muộn. Bạn chọn tính tất cả hoặc số phút khác, quản lý duyệt (đồng ý hết, một phần hoặc không).</div><div>Đến sớm trước giờ ca: không tính OT. Được gọi lên hỗ trợ quán, đơn sỉ ngoài giờ ca: khai ở mục "Ngoài ca", được tính OT khi quản lý xác nhận.</div>')}
    ${muc('dx','Đơn xa',Object.keys(nhomDx).sort((a,b)=>b-a).map(g=>hang(nhomDx[g].map(esc).join(' · '),tien(+g))).join('')+'<div style="font-size:12.5px;color:#7A6250">Danh sách do kế toán cập nhật.</div>')}
    ${muc('kpi','Thang điểm KPI (100 điểm)',hang('Năng suất ship đơn (km/ca)','40')+hang('Tiến độ ship đơn','20')+hang('Chất lượng bánh đến tay khách','15')+hang('Đúng giờ (hệ thống tự tính)','15')+hang('Ý thức trong ca','10')+hang('Hỗ trợ quán (đơn sỉ ngoài giờ)','+2/buổi')+'<div>KPI trên 85: 100% thưởng · 80 – 85: 80% · dưới 80: 50%.</div>')}
    ${muc('km','Phụ cấp xăng & thưởng km','<div><strong>Thưởng theo tổng km trong tháng:</strong></div>'+hang('1.000 – 1.250 km','200.000đ')+hang('Trên 1.250 – 1.500 km','400.000đ')+hang('Trên 1.500 km','1.000.000đ')+'<div><strong>Nhân với % theo điểm KPI:</strong></div>'+hang('KPI trên 85','100%')+hang('KPI 80 – 85','80%')+hang('KPI dưới 80','50%')+'<div>Ví dụ: 1.480 km, KPI 82 → 400.000đ × 80% = <strong>320.000đ</strong>.</div><div>Phụ cấp xăng theo số ngày làm và km trung bình mỗi ca, xem chi tiết trong quy chế.</div>')}
    ${muc('le','Ngày lễ & hệ số',tomTatLe().map(l=>hang(esc(l.ten)+(l.chu?' <span style="color:#7A6250;font-size:12.5px">('+l.chu+')</span>':''),'×'+so1(l.heSo))).join('')+'<div>Đi làm vào ngày lễ: <strong>công</strong> của ngày đó được nhân theo hệ số trong bảng, theo quy định công ty. Trên lịch, ngày lễ có biểu tượng ngôi sao.</div>')}
    ${muc('lichca','Lịch ca: đăng ký, đổi ca, chấm công',hang('Mở đăng ký tuần sau','sáng thứ 5')+hang('Hạn đăng ký','hết thứ 6')+hang('Quản lý xếp & chốt','thứ 7')+hang('Xem lịch tuần sau','chủ nhật')+'<div>Đăng ký trong mục Lịch → Lịch đăng ký → Tuần sau. Chọn được nhiều ca/ngày, sửa được đến hết hạn. Quên đăng ký: bấm <strong>Xin đăng ký bổ sung</strong>, quản lý quyết.</div><div><strong>Xin nghỉ / đổi ca:</strong> báo trước ít nhất 1 ngày (tính đến giờ vào ca). Có người nhận làm thay: người đó bấm đồng ý rồi quản lý duyệt, lịch tự đổi. Chưa có người thay: quản lý xếp người khác. Quản lý duyệt thì ca đó bạn nghỉ. Muốn <strong>làm bù</strong>: tích "Bạn muốn làm bù ca khác trong tuần?" rồi chọn ca còn lại trong tuần (kể cả ca khác cùng ngày); quản lý trả lời riêng việc làm bù, đồng ý thì lịch tự thêm ca bù, ca bù đã đủ người thì quản lý có thể không đồng ý. Báo sát giờ: quản lý có thể trừ 1 điểm KPI Ý thức.</div><div><strong>Chấm công:</strong> chậm nhất 3 ngày sau ngày làm. Quá 3 ngày tính chấm muộn, quản lý xét trừ 0,5 điểm KPI Ý thức mỗi lần.</div><div><strong>Bỏ ca:</strong> có lịch mà chấm nghỉ, làm ca khác không xin đổi, hoặc đến khóa sổ vẫn chưa chấm: trừ 5 điểm KPI Ý thức, phạt 200.000đ. Quản lý giảm hoặc miễn phải ghi lý do; phạt khác quy chế do kế toán xác nhận và sếp quyết. Thực tế có đi làm, được mở khóa và chấm bổ sung thì không tính bỏ ca, chỉ tính chấm muộn.</div><div><strong>Trực nhật:</strong> theo lịch quản lý xếp hằng tuần, xem ở trang chủ.</div>')}
    ${muc('chot','Duyệt, khóa sổ & lương',hang('Phản hồi khi bị trừ / không duyệt','trong 72 giờ')+hang('Khóa sổ tháng','12h mùng 3')+hang('Bảng lương xong','mùng 5')+hang('Trả lương','mùng 7')+'<div>Quá hạn không phản hồi coi như đồng ý. Sau khóa sổ, ngày chưa chấm chỉ còn khai bổ sung qua kế toán.</div>')}
  </section>`;
  const TL=(D.taiLieu&&D.taiLieu.length)?D.taiLieu:(pdf?[{ten:'Quy chế ship đầy đủ',link:pdf,ngay:(D.caiDat||{}).ngayPdf||''}]:[]);
  const icoPdf=`<span style="width:38px;height:38px;border-radius:10px;background:#FDE4E1;color:#A3231A;display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"></path><path d="M14 3v5h5M9 13h6M9 17h6"></path></svg></span>`;
  h+=`<section class="card" style="gap:4px;padding:12px 14px"><div style="display:flex;align-items:center;gap:8px;padding-bottom:6px"><h2 class="h2" style="font-size:16px;flex:1">Quy chế & tài liệu (PDF)</h2><span style="font-size:12px;color:#7A6250">${TL.length} file</span></div>
    ${TL.length?TL.map((t,i)=>`<a href="${esc(t.link)}" target="_blank" rel="noopener" style="display:flex;align-items:center;gap:12px;min-height:56px;padding:8px 0;${i?'border-top:1px solid #F0E4D4;':''}text-decoration:none;color:#2B1A10">${icoPdf}<span style="flex:1;min-width:0"><span style="display:block;font-size:14.5px;font-weight:700">${esc(t.ten)}</span>${t.ngay?`<span style="font-size:12px;color:#7A6250">Cập nhật ${esc(t.ngay)}</span>`:''}</span><span aria-hidden="true" style="font-size:18px;color:#9C8A78">›</span></a>`).join('')
      :'<div style="font-size:13px;color:#7A6250;padding:6px 0">Kế toán chưa gắn file nào.</div>'}</section>
    ${ldr?theCOD():''}<section class="card" style="gap:10px"><div style="display:flex;align-items:center;gap:8px"><h2 class="h2" style="font-size:16px;flex:1">${D.nv.vaiTro==='ke_toan'?'Tài khoản &amp; mật khẩu':'Mật khẩu đăng nhập'}</h2>${moMK?'':`<button type="button" onclick="moMK=true;veToi()" style="min-height:38px;padding:0 14px;border-radius:999px;border:1.5px solid #3E2216;background:#FFFBF5;color:#3E2216;font:700 13px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer">Đổi mật khẩu</button>`}</div>
      ${moMK?`<div style="display:flex;flex-direction:column;gap:8px">${[['mkCu','Mật khẩu hiện tại'],['mkMoi','Mật khẩu mới (6 số)'],['mkLai','Nhập lại mật khẩu mới']].map(([id,l])=>`<label style="display:flex;flex-direction:column;gap:4px;font-size:12.5px;font-weight:600;color:#5C3A22">${l}<input id="${id}" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="${id==='mkCu'?'current-password':'new-password'}" class="o-txt" style="min-height:46px;font-size:20px;letter-spacing:6px"></label>`).join('')}
        <div style="font-size:12px;color:#7A6250">Không dùng dãy dễ đoán như 123456, 000000 hay ngày sinh. Mật khẩu mới được lưu ngay vào file quản lý.</div>
        <div id="mkLoi" style="font-size:13px;font-weight:600;color:#B3261E"></div>
        <div style="display:flex;gap:8px"><button type="button" class="btn bs" style="flex:1" onclick="moMK=false;veToi()">Hủy</button><button type="button" class="btn bp" style="flex:1" onclick="doiMK()">Lưu mật khẩu</button></div></div>`
      :'<div style="font-size:12.5px;color:#7A6250">6 số. Quên mật khẩu, nhờ kế toán đặt lại.</div>'}${D.nv.vaiTro==='ke_toan'&&typeof CMK!=='undefined'?CMK.the():''}${D.nv.vaiTro==='ke_toan'&&typeof LXKT!=='undefined'?LXKT.the():''}</section>
    <button type="button" class="btn" style="min-height:50px;border-radius:14px;border:1.5px solid #D9C4A8;background:#FFFBF5;color:#A3231A;font-weight:700;font-size:15px" onclick="dangXuat()">Đăng xuất</button>
  </div>`;
  $('noiToi').innerHTML=h;
}
function chuanNgayJS(s){let m=s.match(/(\d{4})-(\d{1,2})-(\d{1,2})/);if(m)return m[1]+'-'+m[2].padStart(2,'0')+'-'+m[3].padStart(2,'0');m=s.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);if(m)return m[3]+'-'+m[2].padStart(2,'0')+'-'+m[1].padStart(2,'0');return ''}
function guiToi(ham,args,xong){
  if(dangGuiToi)return; dangGuiToi=true; veToi();
  google.script.run.withSuccessHandler(d=>{dangGuiToi=false;D=d;xong();veToi();})
    .withFailureHandler(e=>{dangGuiToi=false;veToi();baoNhanh(loiGon(e))})[ham](doc('jship_token'),...args);
}
function guiSTK(){const nh=$('stkNH').value.trim(),so=$('stkSo').value.replace(/\D/g,''),chu=$('stkChu').value.trim();
  if(!nh||so.length<6){baoNhanh('Nhập đủ ngân hàng và số tài khoản');return}
  guiToi('doiTaiKhoan',[nh,so,chu],()=>{formSTK=false;baoNhanh('Đã gửi kế toán kiểm tra')})}
let moMK=false;
function doiMK(){
  const cu=$('mkCu').value.trim(), moi=$('mkMoi').value.trim(), lai=$('mkLai').value.trim(), loi=t=>{$('mkLoi').textContent=t};
  if(!/^\d{6}$/.test(cu)) return loi('Nhập mật khẩu hiện tại (6 số).');
  if(!/^\d{6}$/.test(moi)) return loi('Mật khẩu mới phải đủ 6 số.');
  if(moi!==lai) return loi('Hai lần nhập mật khẩu mới chưa khớp.');
  if(moi===cu) return loi('Mật khẩu mới phải khác mật khẩu cũ.');
  loi('');
  google.script.run.withSuccessHandler(()=>{moMK=false;veToi();baoNhanh('✓ Đã đổi mật khẩu')}).withFailureHandler(e=>loi(loiGon(e))).doiMatKhau(doc('jship_token'),cu,moi);
}
function guiSua(){const muc=$('suaMuc').value,v=$('suaVal').value.trim();
  if(!v){baoNhanh('Ghi thông tin đúng cần sửa');return}
  guiToi('baoSuaHoSo',[muc,v],()=>{formSua=false;baoNhanh('Đã báo kế toán')})}

/* ================= KHỞI ĐỘNG ================= */
setTimeout(()=>layKhoVo(()=>{chonNhom(nhomDN);if(doc('jship_token')) taiTrangChu(); else hienMan('manDangNhap');}),0);
/* ================= APP LÃNH ĐẠO ================= */
/* ===== LỊCH CA: đăng ký ca · xếp ca · đổi ca · so sánh với chấm công ===== */
const LC=(()=>{
const MAU={A:['#F2C14E','#4A2F00','#FCEFC7'],B:['#4FB286','#fff','#D8F0E4'],C:['#5B73C9','#fff','#DEE4F7']};
const GIO={A:'7–11',B:'11–15',C:'15–19'},BD={A:7,B:11,C:15},TH=['T2','T3','T4','T5','T6','T7','CN'],ABC=['A','B','C'];
const TT={da:['✓ đã chấm','#1F6B3F','#E3F1E8'],muon:['✓ chấm muộn','#8A4B10','#FFF1DC'],chua:['chưa chấm','#7A6250','#EFE6D9'],chuaMuon:['chưa chấm','#7A6250','#EFE6D9'],bo:['bỏ ca','#fff','#B42318'],khac:['làm ca khác','#A3231A','#FDE4E1']};
const st={kt:{},tab:'nay',dk:null,sheet:null,m:'',qt:'nay',ngay:'',so:2,can:null,xem:'nguoi',yl:'cho',nhom:{nghi:true,bo:true,dkbs:true},mo:'',qd:null,ldNgay:false,ldTuan:false,xemKQ:false,tx:0};
document.head.insertAdjacentHTML('beforeend',`<style>
.lcK{background:#FFFBF5;border:1px solid #E8D9C5;border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:8px}
.lcT{font-size:14.5px;font-weight:800;color:#2B1A10}.lcSub{font-size:11px;color:#7A6250;line-height:1.45}
.lcSeg{display:flex;background:#F0E6D8;border-radius:11px;padding:3px;gap:3px}.lcSeg button{flex:1;min-height:34px;border:0;border-radius:8px;background:transparent;font-weight:700;font-size:12.5px;font-family:inherit;color:#5C3A22;cursor:pointer;white-space:nowrap}.lcSeg button.on{background:#FFFBF5;color:#2B1A10;box-shadow:0 1px 2px rgba(0,0,0,.08)}
.lcB{min-height:40px;border-radius:11px;border:0;font-weight:800;font-size:13.5px;font-family:inherit;cursor:pointer;padding:0 14px}.lcBp{background:#3E2216;color:#fff}.lcBs{background:#FFFBF5;border:1.5px solid #D9C4A8;color:#3E2216}.lcBd{background:#B42318;color:#fff}.lcB:disabled{opacity:.5;cursor:default}
.lcP{border:1.5px solid #E2D3BF;background:#FFFBF5;border-radius:999px;padding:4px 11px;font-weight:700;font-size:12px;font-family:inherit;color:#3E2216;cursor:pointer;white-space:nowrap}.lcP.on{background:#3E2216;border-color:#3E2216;color:#fff}
.lcH{font-size:10.5px;color:#9A8470;font-weight:800;text-align:center;line-height:1.15}.lcH i{font-style:normal;font-weight:600;font-size:9.5px}
.lcR{display:grid;grid-template-columns:38px 44px 44px 44px minmax(0,1fr);column-gap:6px;align-items:center;padding:8px 10px;border-radius:10px}
.lcR+.lcR{border-top:1px solid #F3E9DC}.lcR.hn{background:#FBE1A1;border-top-color:transparent}.lcR.hn+.lcR{border-top-color:transparent}
.lcD{line-height:1.1}.lcD b{display:block;font-size:11px;color:#9A8470;font-weight:700}.lcD span{font-size:15.5px;font-weight:800;color:#2B1A10}.lcR.hn .lcD b{color:#7A4A06}
.lcC{height:26px;border-radius:7px;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800}.lcC0{background:#F5EFE6}
.lcX{display:flex;align-items:center;gap:6px;min-width:0}.lcX .g{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px;align-items:flex-start}
.lcS{font-size:10.5px;font-weight:700;padding:2px 7px;border-radius:999px;white-space:nowrap;display:inline-block}
.lcMu{display:inline-block;font-size:9.5px;font-weight:800;color:#7A5600;background:#FBE7A1;border-radius:5px;padding:0 6px;margin-left:3px}
.lcN{font-size:11px;line-height:1.35;color:#8A4B10}.lcN.xanh{color:#3E56A8;font-weight:700}
.lcL{font-size:11px;font-weight:700;color:#8A4B10;text-decoration:underline;text-underline-offset:3px;white-space:nowrap;background:none;border:0;padding:4px 0;font-family:inherit;cursor:pointer}
.lcLeg{display:flex;flex-direction:column;gap:5px;padding:0 4px}.lcLeg div{display:flex;gap:7px;font-size:11.5px;line-height:1.45;color:#5C3A22}.lcLeg div>span:first-child{flex-shrink:0;color:#B8A48C}
.lcNg{display:grid;grid-template-columns:70px repeat(7,minmax(0,1fr)) 24px;gap:3px;align-items:center}
.lcNg>b{font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lcNgH>span{text-align:center;line-height:1.1;border-radius:7px;padding:2px 0}.lcNgH b{display:block;font-size:12px;color:#5C3A22}.lcNgH i{font-style:normal;font-size:9.5px;color:#9A8470}.lcNgH .hn{background:#FBE1A1}
.lcMini{display:flex;flex-direction:column;gap:2px;height:36px}.lcMini i{flex:1;border-radius:5px;font-style:normal;font-size:10px;font-weight:800;display:flex;align-items:center;justify-content:center}
.lcM{display:grid;grid-template-columns:22px repeat(7,minmax(0,1fr));gap:4px;align-items:stretch}
.lcM .c{border-radius:9px;min-height:44px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:15px;font-weight:800;line-height:1.05;border:0;font-family:inherit;cursor:pointer;padding:2px 0}.lcM .c small{font-size:9.5px;font-weight:700;margin-top:2px}
.lcDu{background:#E3F1E8;color:#1F6B3F}.lcThieu{background:#FDE4E1;color:#A3231A;box-shadow:inset 0 0 0 1.5px #F2A49A}.lcThua{background:#FFF1D6;color:#8A4B10}
.lcAr{width:24px;min-height:52px;border:0;background:transparent;color:#8C6A55;font-size:24px;font-weight:700;cursor:pointer;padding:0}
.lcNm{display:inline-flex;align-items:center;gap:4px;border-radius:999px;padding:3px 9px;background:#F7F2EA;font-size:12.5px;font-weight:600;color:#2B1A10}
.lcNm s{text-decoration:none;font-size:10.5px;font-weight:700}
.lcGrp{border:1.5px solid #E8D9C5;border-radius:14px;overflow:hidden;background:#FFFBF5}
.lcGrpH{width:100%;display:flex;align-items:center;gap:8px;min-height:44px;padding:0 12px;border:0;background:#EBDCC6;font-weight:800;font-size:13.5px;font-family:inherit;color:#2B1A10;cursor:pointer;text-align:left}
.lcGrpB{display:flex;flex-direction:column}.lcIt{padding:10px 12px;display:flex;flex-direction:column;gap:6px}.lcIt+.lcIt{border-top:1px solid #F0E4D4}
.lcBadge{min-width:22px;height:22px;border-radius:11px;background:#B42318;color:#fff;font-size:11.5px;display:inline-flex;align-items:center;justify-content:center;padding:0 6px}
.lcPan{background:#F7F0E6;border-radius:11px;padding:10px;display:flex;flex-direction:column;gap:8px}
.lcOp{display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:10px;border:1.5px solid #E2D3BF;background:#FFFBF5;font-weight:600;font-size:13px;font-family:inherit;color:#2B1A10;cursor:pointer;text-align:left}.lcOp.on{border-color:#3E2216;background:#FFF}
.lcRow{display:flex;align-items:center;gap:8px;padding:7px 0;border-top:1px solid #F0E4D4;font-size:13px}
#lcSh{position:fixed;inset:0;z-index:50;background:rgba(43,26,16,.45);display:flex;align-items:flex-end;justify-content:center}
#lcSh>div{background:#FFFBF5;width:100%;max-width:480px;border-radius:18px 18px 0 0;padding:16px 14px 22px;display:flex;flex-direction:column;gap:10px;max-height:86vh;overflow:auto}
.lcTb{width:100%;border-collapse:collapse;font-size:12.5px}.lcTb th{font-size:10.5px;color:#9A8470;font-weight:700;padding:5px 3px;text-align:center;border-bottom:1px solid #E8D9C5}.lcTb td{padding:8px 3px;border-top:1px solid #F0E4D4;text-align:center}.lcTb th:first-child,.lcTb td:first-child{text-align:left}
.lcKQ{display:grid;grid-template-columns:58px 50px 50px minmax(0,1fr);gap:6px;align-items:center;padding:7px 4px;border-top:1px solid #F0E4D4;font-size:12px}
</style>`);
/* ---------- dữ liệu ---------- */
const L=()=>D.lichCa||{tuan:{},yc:[],boCa:{},nv:[]};
const NVs=()=>L().nv||[];
const nvCua=ma=>NVs().find(x=>x.ma===ma);
function ten(ma){const n=nvCua(ma);if(!n)return ma||'';const w=String(n.ten).trim().split(/\s+/),c=w[w.length-1];const trung=NVs().some(x=>x.ma!==ma&&String(x.ten).trim().split(/\s+/).pop()===c);return trung&&w.length>1?w.slice(-2).join(' '):c}
const tenDu=ma=>{const n=nvCua(ma);return n?n.ten:ma};
const toi=()=>D.nv.ma;
const laSua=()=>D.nv.vaiTro==='quan_ly';
const tNay=()=>dauTuan(D.homNay), tSau=()=>cong(dauTuan(D.homNay),7);
const tXep=()=>{const g=L().giaLap,d=thu(D.homNay);return (g?g==='truoc':d>=1&&d<=3)?tNay():tSau()};
const T=w=>{const t=L().tuan[w]||{};return !laSua()&&!t.chot&&t.cu?Object.assign({},t,{xep:t.cu.xep,tn:t.cu.tn,chot:t.cu.chot}):t};
const iCua=d=>(thu(d)+6)%7;
const thuN=d=>TH[iCua(d)]+' '+dm(d);
function xepTu(w){const t=T(w);if(t.xep)return t.xep;const o={};Object.keys(t.dk||{}).forEach(ma=>o[ma]=(t.dk[ma].c||[]).map(v=>v==='N'?'':v));return o}
const caCua=(w,ma,i)=>((xepTu(w)[ma]||[])[i]||'');
function rows(ma,ngay){const q=D.duyet&&D.duyet.chamCong,src=q&&q.some(r=>r.ma===ma)?q:(ma===toi()?D.chamCong:[]);return src.filter(r=>(!r.ma||r.ma===ma)&&r.ngay===ngay&&r.tt!=='Mở khóa')}
const lam=(ma,ngay)=>[...new Set(rows(ma,ngay).flatMap(chuCa))].sort().join('');
const tre=(a,b)=>Math.round((toD(b)-toD(a))/864e5);
function tt(ma,ngay,ca){if(ngay>D.homNay)return '';const R=rows(ma,ngay),l=lam(ma,ngay);
  if(l.includes(ca)){const g=R.filter(r=>chuCa(r).includes(ca)).map(r=>String(r.taoLuc||ngay).slice(0,10)).sort()[0]||ngay;return tre(ngay,g)>3?'muon':'da'}
  if(R.some(laNghi))return 'bo'; if(l)return 'khac';
  if(ngay===D.homNay)return 'chua';
  const d=tre(ngay,D.homNay);return d<=3?'chua':(khoaThang(ngay.slice(0,7))?'bo':'chuaMuon')}
function ttNgay(ma,ngay,lich){if(ngay>D.homNay||!lich)return '';const k=lich.split('').map(c=>tt(ma,ngay,c));for(const x of ['bo','khac','chuaMuon','chua','muon'])if(k.includes(x))return x;return 'da'}
const pha=()=>{if(T(tSau()).chot)return 'chot';const g=L().giaLap;if(g)return g;const d=thu(D.homNay);return d>=1&&d<=3?'truoc':d===4||d===5?'mo':'dong'};
function conGio(d,ca){const n=new Date();return (toD(d)-toD(D.homNay))/36e5+BD[ca]-(n.getHours()+n.getMinutes()/60)}
const gioChu=h=>h<=0?'đã qua giờ vào ca':(h>=24?Math.floor(h/24)+' ngày '+(Math.floor(h%24)?Math.floor(h%24)+' giờ':''):Math.max(1,Math.floor(h))+' giờ').trim();
const lucChu=l=>l?String(l).slice(11,16)+' '+dm(String(l).slice(0,10)):'';
const chipCa=(c,o)=>o==='gach'?`<span class="lcC" title="chưa làm" style="background:${MAU[c][2]};color:${MAU[c][0]};background-image:linear-gradient(to top right,transparent 45%,#A3231A 46%,#A3231A 54%,transparent 55%)">${c}</span>`:`<span class="lcC" style="background:${MAU[c][0]};color:${MAU[c][1]}">${c}</span>`;
const nhoCa=(c,w)=>`<span style="display:inline-flex;align-items:center;justify-content:center;width:${w||17}px;height:${w||17}px;border-radius:5px;background:${MAU[c][0]};color:${MAU[c][1]};font-size:10px;font-weight:800">${c}</span>`;
const chipS=k=>k?`<span class="lcS" style="color:${TT[k][1]};background:${TT[k][2]}">${TT[k][0]}</span>${k==='chuaMuon'?'<span class="lcMu">muộn</span>':''}`:'';
const ycCua=(ma,ngay)=>L().yc.filter(y=>y.loai==='nghi'&&y.ngay===ngay&&(y.ma===ma||y.thay===ma||y.qlThay===ma));
const tnCua=(w,i)=>(T(w).tn||[])[i]||'';
function goi(ham,args,lam_,ok){try{lam_&&lam_()}catch(e){console.log(e)}ve();chayNen(ham,args,{lam:()=>{},xong:()=>{if(ok)baoNhanh(ok);ve()},hoan:e=>{baoNhanh('Chưa lưu được: '+loiGon(e));ve()},giuMan:true})}
function veLai(){ve()}
/* ---------- bảng tuần của 1 người ---------- */
function ghiYC(y,ma){const ca='Ca '+y.ca;if(y.ma===ma){
    if(y.tt==='cho_thay')return ca+': xin nghỉ · chờ '+ten(y.thay)+' đồng ý';
    if(y.tt==='dang')return ca+': quản lý đang xếp người thay';
    if(y.tt==='ok')return y.thay?ca+': đã đổi · '+ten(y.thay)+' làm thay':ca+': đã duyệt nghỉ';
    if(y.tt==='tu')return ca+': quản lý không duyệt nghỉ';
    if(y.thayTT==='ok')return ca+': '+ten(y.thay)+' đã nhận · chờ quản lý duyệt';
    if(y.thayTT==='tu')return ca+': '+ten(y.thayCu)+' không nhận · đã báo quản lý';
    return ca+': xin nghỉ · chờ quản lý'}
  if(y.tt==='ok')return ca+': làm thay '+ten(y.ma);
  if(y.tt==='cho'&&y.thayTT==='ok'&&y.thay===ma)return ca+': nhận làm thay '+ten(y.ma)+' · chờ duyệt';
  return ''}
function bangToi(w,ma,bam){const nay=D.homNay;
  let h=`<div class="lcR" style="padding-top:0;padding-bottom:4px"><span></span>${ABC.map(c=>`<span class="lcH" style="white-space:nowrap">${c} <i>${GIO[c]}</i></span>`).join('')}<span></span></div>`;
  for(let i=0;i<7;i++){const d=cong(w,i),v=caCua(w,ma,i),l=d<=nay?lam(ma,d):'',them=l.split('').filter(c=>!v.includes(c)),k=v?ttNgay(ma,d,v):'',ys=ycCua(ma,d);
    const gi=[];if(k)gi.push(`<span>${chipS(k)}</span>`);
    if(them.length)gi.push(`<span class="lcN xanh">+${them.join(', ')} làm thêm</span>`);
    ys.map(y=>ghiYC(y,ma)).filter(Boolean).forEach(x=>gi.push(`<span class="lcN">${esc(x)}</span>`));
    if(tnCua(w,i)===ma)gi.push('<span class="lcN" style="color:#5C3A22">🧹 trực nhật</span>');
    if(d===nay&&v){const n=new Date(),p=n.getHours()*60+n.getMinutes(),cur=v.split('').find(c=>p>=BD[c]*60&&p<(BD[c]+4)*60);if(cur){const con=(BD[cur]+4)*60-p;gi.unshift(`<span class="lcN" style="font-weight:700;color:#7A4A06">Ca ${cur} đang diễn ra · còn ${Math.floor(con/60)?Math.floor(con/60)+' giờ ':''}${con%60} phút</span>`)}}
    const dangXin=ys.some(y=>y.ma===ma&&['cho','cho_thay','dang'].includes(y.tt));
    const link=bam&&v&&!dangXin&&(d>nay||(d===nay&&v.split('').some(c=>conGio(d,c)>0)))?`<button class="lcL" onclick="LC.xin('${d}')">Xin nghỉ ›</button>`:'';
    h+=`<div class="lcR${d===nay?' hn':''}"><div class="lcD"><b>${TH[i]}</b><span>${+d.slice(8)}</span></div>${ABC.map(c=>v.includes(c)?chipCa(c,d<nay&&!l.includes(c)?'gach':''):'<span class="lcC lcC0"></span>').join('')}<div class="lcX"><div class="g">${gi.join('')}</div>${link}</div></div>`}
  return `<div style="display:flex;flex-direction:column">${h}</div>`}
const LUAT=`<div class="lcLeg"><div><span>●</span><span>Chạm <b>Xin nghỉ</b> để xin nghỉ hoặc đổi ca. Yêu cầu báo trước ít nhất 1 ngày; báo sát giờ quản lý có thể xét trừ KPI.</span></div><div><span>●</span><span>Chấm công chậm nhất trong 3 ngày. Quá 3 ngày tính <b>chấm muộn</b>: trừ 0,5 điểm KPI Ý thức trong ca.</span></div><div><span>●</span><span>Có ca mà chấm nghỉ, hoặc đến ngày khóa sổ vẫn chưa chấm: tính <b>bỏ ca</b>, trừ 5 điểm KPI và phạt 200.000đ. Nếu thực tế có đi làm, được mở khóa và chấm bổ sung thì không tính bỏ ca, chỉ tính chấm muộn (trừ 0,5 điểm).</span></div></div>`;
/* ---------- thẻ trang chủ ---------- */
function lichTuanToi(w,ma){const t=T(w);if(t.chot)return {chot:1,v:i=>caCua(w,ma,i)};const dk=(t.dk||{})[ma];if(dk)return {chot:0,v:i=>{const x=(dk.c||[])[i]||'';return x==='N'?'':x}};return null}
function theHome(){if(!D.lichCa)return '';const ma=toi(),chon=(typeof sel!=='undefined'&&sel)||D.homNay,w=dauTuan(chon),lt=lichTuanToi(w,ma),nho=nhoToi().length;
  if(!lt&&!nho)return '';if(!lt)return `<section class="card" style="padding:12px;cursor:pointer" onclick="LC.moLich()"><div style="font-size:12.5px;font-weight:700;color:#8A4B10">🔔 Có ${nho} yêu cầu nhờ bạn làm thay · bấm để trả lời</div></section>`;
  const ps=pha(),i0=iCua(chon),hom=lt.v(i0),tn=lt.chot?(T(w).tn||[]).map((m,i)=>m===ma?i:-1).filter(i=>i>=0):[];
  const cells=TH.map((t,i)=>{const d=cong(w,i),v=lt.v(i),hn=d===chon;return `<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;padding:5px 0 6px;border-radius:10px;${hn?'background:#FBE1A1':''}${d===D.homNay&&!hn?';box-shadow:inset 0 0 0 1.5px #E0A526':''}"><span style="font-size:10px;color:${hn?'#7A4A06':'#9A8470'};font-weight:700">${t}</span><span style="font-size:13px;font-weight:800">${+d.slice(8)}</span><span style="display:flex;flex-direction:column;gap:2px;width:24px;margin-top:1px">${ABC.map(c=>`<span style="height:6px;border-radius:3px;background:${v.includes(c)?MAU[c][0]:(hn?'#F5D990':'#F1E8DC')}"></span>`).join('')}</span></div>`}).join('');
  const tieu=w===tNay()?'Lịch làm tuần này':'Lịch làm tuần '+dm(w)+'–'+dm(cong(w,6));
  return `<section class="card" style="gap:8px;padding:12px;cursor:pointer" onclick="LC.moLich()"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><strong style="font-size:14.5px;white-space:nowrap">${tieu}</strong><span style="font-size:12px;font-weight:700;color:#8A4B10;text-align:right">${lt.chot?(ps==='mo'&&!(T(tSau()).dk||{})[ma]?'Đăng ký tuần sau ›':'Xem ›'):'<span style="color:#8C6A55;font-weight:600">đã đăng ký · chờ quản lý chốt</span>'}</span></div>${nho?`<div style="font-size:12.5px;font-weight:700;color:#8A4B10;background:#FFF1DC;border-radius:9px;padding:6px 10px">🔔 Có ${nho} yêu cầu nhờ bạn làm thay · bấm để trả lời</div>`:''}
  <div style="display:flex;gap:3px;${lt.chot?'':'opacity:.75'}">${cells}</div>
  <div style="display:flex;gap:12px;font-size:10.5px;color:#7A6250">${ABC.map(c=>`<span style="display:inline-flex;align-items:center;gap:4px"><i style="width:10px;height:6px;border-radius:2px;background:${MAU[c][0]}"></i>Ca ${c} ${GIO[c]}</span>`).join('')}</div>
  <div style="font-size:12.5px;color:#5C3A22;border-top:1px solid #F0E4D4;padding-top:7px;display:flex;flex-direction:column;gap:3px"><span>${chon===D.homNay?'Hôm nay':thuN(chon)}: ${hom?hom.split('').map(c=>`<b>Ca ${c}</b> ${GIO[c]}`).join(' · '):'không có ca'}</span><span>🧹 Trực nhật: ${!lt.chot?'quản lý xếp khi chốt lịch':tn.length?`<b>${tn.map(i=>thuN(cong(w,i))).join(', ')}</b>`:'tuần này bạn không trực'}</span>${(()=>{const g=String((((T(w).dk||{})[ma])||{}).ghi||'').trim();return g?`<span>📝 Ghi chú của bạn: <i style="font-style:normal;color:#2B1A10">${esc(g)}</i></span>`:''})()}</div></section>`}
/* ---------- SHIPPER / QL: tab Lịch đăng ký ---------- */
const nhoToi=()=>L().yc.filter(y=>(y.thay===toi()&&y.tt==='cho_thay')||(y.qlThay===toi()&&y.tt==='dang'));
function veSP(){const ma=toi();let h=`<div class="lcSeg">${[['nay','Tuần này'],['sau','Tuần sau'+(pha()==='mo'&&!(T(tSau()).dk||{})[ma]?' ●':'')],['kq','Kết quả']].map(([k,t])=>`<button class="${st.tab===k?'on':''}" onclick="LC.tab('${k}')">${t}</button>`).join('')}</div>`;
  if(st.tab==='nay')nhoToi().forEach(y=>{const tuQL=y.tt==='dang';h+=`<div class="lcK" style="border-color:#F0C98A;background:#FFF8EA;gap:6px"><div class="lcT" style="font-size:13.5px">🔔 ${tuQL?'Quản lý nhờ bạn làm thay '+esc(ten(y.ma)):esc(ten(y.ma))+' nhờ bạn làm thay'}</div><div style="display:flex;gap:6px;align-items:center;font-size:13px">${thuN(y.ngay)} · ${nhoCa(y.ca)} <b>Ca ${y.ca}</b> ${GIO[y.ca]}</div>${y.ly&&!tuQL?`<div class="lcSub">Lý do: ${esc(y.ly)}</div>`:''}<div style="display:flex;gap:6px"><button class="lcB lcBs" style="flex:1" onclick="LC.thay('${y.id}',0)">Không nhận</button><button class="lcB lcBp" style="flex:1" onclick="LC.thay('${y.id}',1)">Đồng ý làm thay</button></div></div>`});
  if(st.tab==='nay')L().yc.filter(y=>y.ma===ma&&y.thayTT==='tu'&&!y.daBiet&&y.tt!=='cho').forEach(y=>{const ok=y.tt==='ok';h+=`<div class="lcK" style="border-color:${ok?'#A8D5B8':'#F0C98A'};background:${ok?'#F3FAF5':'#FFF8EA'};gap:6px"><div class="lcT" style="font-size:13.5px;color:${ok?'#1F6B3F':'#8A4B10'}">${ok?'✓ Quản lý đã duyệt nghỉ':y.tt==='dang'?'Quản lý đang xếp người thay':'Quản lý không duyệt nghỉ'}</div><div class="lcSub" style="color:#5C3A22">${thuN(y.ngay)} · Ca ${y.ca}. ${esc(ten(y.thayCu))} không nhận làm thay, ${ok?(y.thay?esc(ten(y.thay))+' làm thay. Bạn không cần nhờ người khác nữa.':'quản lý cho nghỉ không cần người thay. Bạn không cần nhờ người khác nữa.'):y.tt==='dang'?'quản lý đã nhờ '+esc(ten(y.qlThay))+', bạn không cần nhờ nữa.':'bạn vẫn làm ca này như lịch.'}</div><button class="lcB lcBs" onclick="LC.daBiet('${y.id}')">Đã hiểu</button></div>`});
  if(st.tab==='nay')L().yc.filter(y=>y.ma===ma&&y.thayTT==='tu'&&!y.daBiet&&y.tt==='cho').forEach(y=>{h+=`<div class="lcK" style="border-color:#F2B8B0;background:#FFF6F4;gap:6px"><div class="lcT" style="font-size:13.5px;color:#A3231A">${esc(ten(y.thayCu))} không nhận làm thay</div><div class="lcSub" style="color:#5C3A22">${thuN(y.ngay)} · Ca ${y.ca}. ${laSua()?'Bạn chọn người khác, hoặc xác nhận nghỉ không cần người thay.':'Đã báo quản lý. Bạn có thể nhờ người khác, hoặc để quản lý xếp.'}</div><div style="display:flex;gap:6px">${laSua()?`<button class="lcB lcBs" style="flex:1" onclick="LC.duyet('${y.id}','ok',{khongThay:1})">Nghỉ, không cần thay</button>`:`<button class="lcB lcBs" style="flex:1" onclick="LC.daBiet('${y.id}')">Đã hiểu</button>`}<button class="lcB lcBp" style="flex:1" onclick="LC.nhoKhac('${y.id}')">Nhờ người khác</button></div></div>`});
  if(st.tab==='nay'){const w=tNay();h+=T(w).chot?`<div class="lcK" style="padding:12px 6px 8px;gap:4px"><div class="lcT" style="padding:0 10px 4px">Tuần ${dm(w)}–${dm(cong(w,6))}</div>${bangToi(w,ma,1)}</div>${LUAT}`:`<div class="lcK" style="align-items:center;padding:22px"><div class="lcSub">Tuần này chưa có lịch.</div></div>`}
  else if(st.tab==='sau')h+=veSau(ma);
  else h+=veKQ(ma,{ms:ba().slice().reverse(),chat:'toi'});
  return `<div style="padding:10px 12px 18px;display:flex;flex-direction:column;gap:10px">${h}${giaLap()}</div>`}
function veSau(ma){const w=tSau(),t=T(w),ps=pha(),dk=(t.dk||{})[ma],moBS=(t.mo||{})[ma],tu=cong(w,-4),den=cong(w,-3),khoang=dm(w)+'–'+dm(cong(w,6));
  if(ps==='chot'&&st.xemKQ)return `<div class="lcK" style="padding:12px 6px 8px;gap:4px"><div style="display:flex;align-items:center;padding:0 10px 4px"><span class="lcT" style="flex:1">Lịch tuần ${khoang}</span><button class="lcP" onclick="LC.xemKQ(0)">‹ Bản đăng ký</button></div>${bangToi(w,ma,1)}</div>${LUAT}`;
  const sua=(ps==='mo'||moBS)&&(!dk||(st.dk&&st.dk.w===w&&st.dk.sua));
  if(sua&&(!st.dk||st.dk.w!==w))st.dk={w,c:dk?dk.c.slice():['','','','','','',''],ghi:dk?dk.ghi||'':'',sua:true};
  const c=sua?st.dk.c:(dk?dk.c:['','','','','','','']),n=c.join('').replace(/N/g,'').length;
  const conH=(toD(den)-toD(D.homNay))/36e5+24-(new Date().getHours());
  let note,mau='#FFF1DC;color:#6B3A0C';
  if(ps==='truoc'){note=`🗓 Mở đăng ký từ sáng <b>thứ 5 (${dm(tu)})</b> đến hết <b>thứ 6 (${dm(den)})</b>. Thứ 7 quản lý xếp lịch, chủ nhật bạn xem được kết quả.`;mau='#F1E6D7;color:#5C3A22'}
  else if(ps==='chot'){note=`✓ Quản lý đã chốt lịch tuần ${khoang} lúc ${lucChu(t.chot)}.`;mau='#E3F1E8;color:#1F6B3F'}
  else if(sua)note=`⏳ <b>Hạn đăng ký: hết thứ 6 (${dm(den)})</b>${ps==='mo'?' · còn '+gioChu(conH):''}. Chạm vào ca để chọn, chạm lần nữa để bỏ. Chọn được nhiều ca/ngày.`;
  else if(ps==='mo'&&dk){note=`✓ Đã gửi lúc ${lucChu(dk.luc)}. Sửa được đến hết thứ 6 (${dm(den)}).`;mau='#E3F1E8;color:#1F6B3F'}
  else note=dk?'⏳ Đã hết hạn đăng ký · quản lý đang xếp lịch tuần '+khoang+'.':'Bạn chưa đăng ký tuần '+khoang+'. Đã hết hạn, xin quản lý cho đăng ký bổ sung.';
  let h=`<div style="border-radius:12px;padding:10px 12px;font-size:12.5px;line-height:1.5;background:${mau}">${note}</div>`;
  h+=`<div class="lcK" style="padding:12px 10px">${bangDK(w,c,sua,ps==='truoc')}</div>`;
  if(sua)h+=`<input class="o-txt" style="min-height:40px;font-size:13px" placeholder="Ghi chú cho quản lý (không bắt buộc)" value="${esc(st.dk.ghi)}" oninput="LC.dkGhi(this.value)">`;
  else if(dk&&dk.ghi)h+=`<div class="lcSub" style="padding:0 4px">📝 ${esc(dk.ghi)}</div>`;
  const truoc=(xepTu(tNay())[ma]||[]).join('').length;
  h+=`<div class="lcK" style="flex-direction:row;align-items:flex-end;justify-content:space-between;padding:10px 14px"><div><div class="lcSub">Bạn đăng ký</div><div><b style="font-size:21px">${n} ca</b> <span class="lcSub">· ${so2(n/2)} công</span></div></div><div style="text-align:right"><div class="lcSub">Tuần này làm</div><b style="font-size:21px">${truoc} ca</b></div></div>`;
  if(ps==='truoc')h+=`<button class="lcB lcBp" disabled>Chưa mở đăng ký</button>`;
  else if(ps==='chot')h+=`<button class="lcB lcBp" onclick="LC.xemKQ(1)">✓ Đã có kết quả · Xem lịch tuần ${khoang} ›</button>`;
  else if(sua)h+=`<div style="display:flex;gap:6px">${dk?`<button class="lcB lcBs" onclick="LC.dkHuy()">Hủy</button>`:''}<button class="lcB lcBp" style="flex:1" ${n||c.some(v=>v==='N')?'':'disabled'} onclick="LC.dkGui()">${dk?'Lưu thay đổi':'Gửi đăng ký'}</button></div>`;
  else if(ps==='mo'&&dk)h+=`<button class="lcB lcBs" onclick="LC.dkSua()">Sửa đăng ký</button>`;
  else if(dk)h+=`<button class="lcB lcBp" disabled>Đã gửi · chờ quản lý xếp lịch</button>`;
  else h+=L().yc.some(y=>y.loai==='dkbs'&&y.ma===ma&&y.tuan===w&&y.tt==='cho')?`<button class="lcB lcBs" disabled>Đã xin đăng ký bổ sung · chờ quản lý</button>`:`<button class="lcB lcBp" onclick="LC.dkbs()">Xin đăng ký bổ sung</button>`;
  return h}
function bangDK(w,c,bam,mo){let h=`<div style="display:grid;grid-template-columns:46px repeat(3,minmax(0,1fr)) minmax(0,.85fr);gap:7px 6px;align-items:center;${mo?'opacity:.45;pointer-events:none':''}"><span></span>${ABC.map(k=>`<span class="lcH" style="font-size:11px;color:#5C3A22">${k} <i style="font-size:10.5px;color:#9A8470">${GIO[k]}</i></span>`).join('')}<span class="lcH" style="font-size:11px;color:#5C3A22">Nghỉ</span>`;
  for(let i=0;i<7;i++){const v=c[i]||'',d=cong(w,i);
    h+=`<div style="line-height:1.15"><b style="display:block;font-size:13.5px;${i===6?'color:#B42318':''}">${TH[i]}</b><span style="font-size:10.5px;color:#9A8470">${dm(d)}</span></div>`+ABC.map(k=>{const on=v.includes(k);return `<button ${bam?`onclick="LC.dk(${i},'${k}')"`:'disabled'} style="height:38px;border-radius:10px;border:${on?'0':'1.5px dashed #E4D6C3'};background:${on?MAU[k][0]:'transparent'};color:${on?MAU[k][1]:'#CDBDA8'};font-weight:800;font-size:13px;font-family:inherit;cursor:${bam?'pointer':'default'};padding:0">${on?'✓ ':''}${k}</button>`}).join('')+`<button ${bam?`onclick="LC.dk(${i},'N')"`:'disabled'} style="height:38px;border-radius:10px;border:${v==='N'?'0':'1.5px dashed #E4D6C3'};background:${v==='N'?'#BCAA96':'transparent'};color:${v==='N'?'#fff':'#CDBDA8'};font-weight:700;font-size:12.5px;font-family:inherit;cursor:${bam?'pointer':'default'};padding:0">${v==='N'?'Nghỉ':'—'}</button>`}
  return h+'</div>'}
/* ---------- kết quả lịch & thực tế 1 người ---------- */
function soLieu(ma,m){let lich=0,dung=0,muon=0,bo=0,them=0,cm=0,chua=0;const ds=[];
  Object.keys(L().tuan).forEach(w=>{if(!T(w).chot&&w>tNay())return;for(let i=0;i<7;i++){const d=cong(w,i);if(d.slice(0,7)!==m||d>D.homNay)continue;const v=caCua(w,ma,i),l=lam(ma,d),th=l.split('').filter(c=>!v.includes(c));
    if(!v&&!l)continue;const ks=v.split('').map(c=>tt(ma,d,c));lich+=v.length;ks.forEach(k=>{if(k==='da'||k==='muon')dung++;if(k==='muon')muon++;if(k==='bo'||k==='khac')bo++;if(k==='chuaMuon')cm++;if(k==='chua')chua++});them+=th.length;ds.push({d,v,l,k:v?ttNgay(ma,d,v):'',th:th.join(''),nghi:rows(ma,d).some(laNghi)})}});
  const tinh=lich-chua;return {lich,dung,muon,bo,them,cm,chua,ds:ds.sort((a,b)=>a.d<b.d?1:-1),pt:tinh>0?Math.round(dung/tinh*100):100}}
const mauPT=p=>p>=95?'#1F6B3F':p>=85?'#8A4B10':'#B42318';
function truBo(ma,m){const qd=L().boCa||{};return Object.keys(qd).filter(k=>k.startsWith(ma+'|')&&k.split('|')[1].slice(0,7)===m&&qd[k].kq==='tru').reduce((a,k)=>a+(+qd[k].diem||0),0)}
const qdMuon=(ma,m,kq)=>{const q=L().muon||{};return Object.keys(q).filter(k=>k.startsWith(ma+'|')&&k.split('|')[1].slice(0,7)===m&&q[k].kq===kq).length};
const truMuon=(ma,m)=>qdMuon(ma,m,'tru'),mienMuon=(ma,m)=>qdMuon(ma,m,'mien');
function veKQ(ma,o){const ms=o.ms;if(!st.m||ms.indexOf(st.m)<0)st.m=ms[0];const m=st.m,s=soLieu(ma,m),tb=truBo(ma,m);
  const ngC=o.chat==='toi'?d=>`moChat('${d}')`:d=>`moQC('${ma}','${d}')`;
  return `${ms.length>1?`<div style="display:flex;gap:6px">${ms.map(x=>`<button class="lcP${m===x?' on':''}" onclick="LC.thang('${x}')">${tenThang(x)}</button>`).join('')}</div>`:''}
  <div class="lcK" style="gap:10px"><div style="display:flex;justify-content:space-between;align-items:center"><span class="lcT">${o.chat==='toi'?'Lịch & thực tế của bạn':esc(tenDu(ma))} · ${tenThang(m)}</span><b style="font-size:22px;color:${mauPT(s.pt)}">${s.pt}%</b></div>
  <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;text-align:center">${[[s.lich,'ca theo lịch','#2B1A10'],[s.dung,'làm đúng','#1F6B3F'],['+'+s.them,'làm thêm','#3E56A8'],[s.bo,'bỏ ca',s.bo?'#B42318':'#2B1A10']].map(([a,b,c])=>`<div style="background:#F7F0E6;border-radius:10px;padding:6px 0"><b style="font-size:17px;color:${c}">${a}</b><div style="font-size:10.5px;color:#7A6250">${b}</div></div>`).join('')}</div>
  ${s.muon||tb||s.cm?`<div class="lcSub" style="background:#FFF6E6;border-radius:9px;padding:6px 10px;color:#6B3A0C">KPI Ý thức: ${[s.muon?`chấm muộn ${s.muon} lần${truMuon(ma,m)?` → <b>−${so2(truMuon(ma,m)*.5)}đ</b>`:''}${s.muon-truMuon(ma,m)-mienMuon(ma,m)>0?' · '+(s.muon-truMuon(ma,m)-mienMuon(ma,m))+' lần chờ quản lý xét':''}`:'',tb?`bỏ ca → <b>−${tb}đ</b>`:'',s.cm?`${s.cm} ca quá 3 ngày chưa chấm`:''].filter(Boolean).join(' · ')}</div>`:''}
  <div><div class="lcKQ" style="border-top:0;padding-top:0;font-size:10.5px;color:#9A8470;font-weight:700"><span>Ngày</span><span>Đã chấm</span><span>Đăng ký</span><span>Ghi chú</span></div>
  ${s.ds.map(x=>{const notes=[];if(x.k)notes.push(chipS(x.k));if(x.th)notes.push(`<span class="lcN xanh">+${x.th.split('').join(', ')} làm thêm</span>`);
    return `<div class="lcKQ" onclick="${ngC(x.d)}" style="cursor:pointer"><span style="white-space:nowrap"><b>${TH[iCua(x.d)]}</b> ${dm(x.d)}</span><span style="display:flex;gap:2px">${x.l?x.l.split('').map(c=>nhoCa(c)).join(''):`<span class="lcSub">${x.nghi?'Nghỉ':'–'}</span>`}</span><span style="display:flex;gap:2px">${x.v?x.v.split('').map(c=>nhoCa(c)).join(''):'<span class="lcSub">–</span>'}</span><span style="display:flex;flex-wrap:wrap;gap:3px;align-items:center">${notes.join('')}<span style="margin-left:auto;color:#C8B8A4">💬</span></span></div>`}).join('')||'<div class="lcSub" style="padding:8px 4px">Chưa có ngày nào.</div>'}</div>
  <div class="lcSub">Chạm 1 ngày để mở trao đổi: thấy ca đã đăng ký, ca đã chấm và mọi thao tác trong ngày.</div></div>`}
/* ---------- xin nghỉ / đổi ca ---------- */
function soO(w,i,c){const xp=xepTu(w);return [Object.keys(xp).filter(m=>(xp[m][i]||'').includes(c)).length,+((T(w).can||{})[i+c])||0]}
function buChu(b){return b&&b.ngay?thuN(b.ngay)+' · ca '+b.ca+' '+GIO[b.ca]:''}
function veXin(){const x=st.sheet,ma=toi(),w=dauTuan(x.d),v=caCua(w,ma,iCua(x.d)),cas=x.cas||[],gio=conGio(x.d,cas[0]||v[0]),ql=laSua(),sua=!!x.id;
  const khac=NVs().filter(n=>n.ma!==ma),bus=x.bus||[],toiDa=Math.max(1,cas.length);
  const hang=[];if(x.coBu)for(let k=0;k<7;k++){const d=cong(w,k);if(d<D.homNay)continue;const co=caCua(w,ma,k);
    hang.push(`<div class="lcRow" style="gap:6px"><span style="width:58px;font-size:12.5px"><b>${TH[k]}</b> ${dm(d)}</span>${ABC.map(c=>{const da=co.includes(c),on=bus.some(b=>b.ngay===d&&b.ca===c),[a,b]=soO(w,k,c),du=b&&a>=b;
      return `<button class="lcP" ${da?'disabled':''} onclick="LC.buT('${d}','${c}')" style="flex:1;padding:5px 2px;display:flex;flex-direction:column;align-items:center;gap:1px;line-height:1.15;${da?'opacity:.35;border-style:dashed':on?`background:${MAU[c][0]};border-color:${MAU[c][0]};color:${c==='A'?'#4A2F00':'#fff'}`:''}"><b style="font-size:12.5px">${c}</b><span style="font-size:10px">${da?'đang làm':b?a+'/'+b+(du?' đủ':' thiếu '+(b-a)):a+' người'}</span></button>`}).join('')}</div>`)}
  const duBu=bus.filter(b=>{const [a,c]=soO(w,iCua(b.ngay),b.ca);return c&&a>=c});
  return `<div style="display:flex;justify-content:space-between;align-items:center"><span class="lcT" style="font-size:16px">Xin nghỉ / đổi ca</span><button class="lcP" onclick="LC.dong()" style="padding:4px 10px">✕</button></div>
  <div class="lcSub" style="font-weight:700;color:#2B1A10">Ca xin nghỉ · ${thuN(x.d)}${sua?'':' <span style="font-weight:400">(chọn 1 hoặc nhiều ca)</span>'}</div>
  <div style="display:flex;gap:6px;flex-wrap:wrap">${v.split('').map(c=>{const on=cas.includes(c);return `<button class="lcP" ${sua?'disabled':''} onclick="LC.caT('${c}')" style="padding:6px 12px;${on?`background:${MAU[c][2]};border-color:${MAU[c][0]};color:#2B1A10`:''}">${on?'✓ ':''}${c} ${GIO[c]}</button>`}).join('')}</div>
  <div class="lcSub" style="font-weight:700;color:#2B1A10">Người làm thay</div>
  <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap"><label class="lcP${x.thay&&x.thay!=='-'?' on':''}" style="position:relative;padding:6px 12px">${x.thay&&x.thay!=='-'?esc(ten(x.thay)):'Chọn bạn'} ▾<select onchange="LC.xs('thay',this.value)" style="position:absolute;inset:0;opacity:0;cursor:pointer"><option value="">Chọn bạn…</option>${khac.map(n=>`<option value="${n.ma}" ${x.thay===n.ma?'selected':''}>${esc(tenDu(n.ma))}</option>`).join('')}</select></label><button class="lcP${x.thay==='-'?' on':''}" style="padding:6px 12px" onclick="LC.xs('thay','-')">${ql?'Không cần người thay':'Chưa tìm được · nhờ QL xếp'}</button></div>
  ${x.thay&&x.thay!=='-'?`<div class="lcSub">${esc(ten(x.thay))} bấm <b>Đồng ý làm thay</b> trên app thì ${ql?'lịch tự đổi':'yêu cầu mới tới quản lý duyệt'}.</div>`:''}
  <button class="lcOp${x.coBu?' on':''}" onclick="LC.xs('coBu',${!x.coBu})">${x.coBu?'☑':'☐'} Bạn muốn làm bù ca khác trong tuần?</button>
  ${x.coBu?`<div class="lcSub">Chọn ${toiDa>1?'tối đa '+toiDa+' ca':'1 ca'} còn lại trong tuần ${dm(w)}–${dm(cong(w,6))} (kể cả ca khác cùng ngày). Số trong ô: đã xếp / cần.</div>
  <div style="background:#FFFBF5;border:1px solid #E8D9C5;border-radius:12px;padding:2px 10px">${hang.join('')||'<div class="lcSub" style="padding:8px 0">Tuần này không còn ngày nào.</div>'}</div>
  ${duBu.length?`<div class="lcSub" style="border-radius:9px;padding:7px 10px;background:#FFF1DC;color:#8A4B10">⚠ ${duBu.map(b=>'Ca '+b.ca+' '+thuN(b.ngay)).join(', ')} đã đủ người, quản lý có thể không đồng ý cho làm bù.</div>`:''}`:''}
  <input class="o-txt" style="min-height:40px;font-size:13px" placeholder="Lý do (bắt buộc)" value="${esc(x.ly||'')}" oninput="LC.xs('ly',this.value,1)">
  <div class="lcSub" style="border-radius:9px;padding:7px 10px;${gio>=24?'background:#E3F1E8;color:#1F6B3F':'background:#FFF1DC;color:#8A4B10'}">${gio>=24?'✓ Báo trước '+gioChu(gio)+' · đúng quy định (≥ 1 ngày)':'⚠ Báo trước '+gioChu(gio)+' · sát giờ (dưới 1 ngày), quản lý có thể xét trừ KPI'}</div>
  ${x.coBu&&bus.length?`<div class="lcSub" style="border-radius:9px;padding:7px 10px;background:#E3ECF8;color:#1E4E8C">↔ Quản lý trả lời riêng: có cho nghỉ ca ${cas.join(', ')||'…'} không, và có cho làm bù ${bus.map(b=>'ca '+b.ca+' '+thuN(b.ngay)).join(', ')} không.</div>`:''}
  <button class="lcB lcBp" onclick="LC.xinGui()">${ql?(x.thay&&x.thay!=='-'?'Gửi '+esc(ten(x.thay))+' xác nhận':'Xác nhận nghỉ'):'Gửi'}</button>`}
/* ---------- QUẢN LÝ ---------- */
function soCho(){return L().yc.filter(y=>y.tt==='cho'&&!y.tuQL).length+boCaCho().filter(x=>!x.q).length+muonCho().filter(x=>!x.q).length}
function veO(){const n=soCho(),nd=L().yc.filter(y=>y.tt==='dang'||y.tt==='cho_thay').length+boCaCho().filter(x=>x.q).length;
  const tabs=[['nay','Tuần này'],['sau','Xếp tuần sau'],['yc','Yêu cầu'+(n?' ('+n+')':'')],['tt','Thực tế']];
  let h=`<div class="lcSeg">${tabs.map(([k,t])=>`<button class="${st.qt===k?'on':''}" onclick="LC.qt('${k}')">${t}</button>`).join('')}</div>`;
  h+=st.qt==='nay'?oNay():st.qt==='sau'?oSau():st.qt==='yc'?oYC(nd):oTT();
  return h+giaLap()}
function nguoiNgay(w,i){const by={A:[],B:[],C:[]},xp=xepTu(w),d=cong(w,i);Object.keys(xp).forEach(ma=>(xp[ma][i]||'').split('').forEach(c=>by[c]&&by[c].push(ma)));
  NVs().forEach(n=>{if(d>D.homNay)return;const v=(xp[n.ma]||[])[i]||'';lam(n.ma,d).split('').forEach(c=>{if(!v.includes(c)&&by[c])by[c].push('+'+n.ma)})});return by}
function tagNg(m0,c,d){const p=m0[0]==='+',m=p?m0.slice(1):m0,k=p?'':tt(m,d,c),y=L().yc.find(z=>z.thay===m&&z.ngay===d&&z.ca===c&&z.tt==='ok');
  const z=p?['#E6ECFB','#3E56A8','+ làm thêm']:k==='da'?['#E7F5EC','#1F6B3F','✓']:k==='muon'?['#FFF2DE','#8A4B10','✓ muộn']:k==='bo'||k==='khac'?['#FDE7E4','#B42318','bỏ ca']:k==='chuaMuon'?['#FFF5D9','#8A5A00','chưa chấm · muộn']:k==='chua'?['#F4EFE8','#8C7864','chưa chấm']:['#F7F2EA','',''],s=z[2]?`<s style="color:${z[1]}">${z[2]}</s>`:'';
  return `<span class="lcNm" style="background:${z[0]}">${esc(ten(m))}${y?` <s style="color:#8A4B10">⇄ ${esc(ten(y.ma))}</s>`:''}${s?' '+s:''}</span>`}
const ghiBox=w=>{const gs=ghiTuan(w);return gs.length?`<div style="background:#FBF5EC;border-radius:9px;padding:7px 10px;display:flex;flex-direction:column;gap:3px"><span style="font-size:11px;font-weight:700;color:#8C6A55">📝 Ghi chú đăng ký tuần ${dm(w)}–${dm(cong(w,6))}</span>${gs.map(x=>`<span style="font-size:12.5px;color:#5C3A22;line-height:1.4"><b style="color:#2B1A10">${esc(ten(x.ma))}:</b> ${esc(x.g)}</span>`).join('')}</div>`:''};
const ghiTuan=w=>{const dk=T(w).dk||{};return NVs().filter(n=>dk[n.ma]&&String(dk[n.ma].ghi||'').trim()).map(n=>({ma:n.ma,g:dk[n.ma].ghi}))};
function oNgay(d){const w=dauTuan(d),i=iCua(d),by=nguoiNgay(w,i),tn=tnCua(w,i),xp=xepTu(w);
  const nghi=NVs().filter(n=>!n.ql&&!(xp[n.ma]||[])[i]&&!lam(n.ma,d)).map(n=>ten(n.ma));
  return ABC.map(c=>`<div style="display:flex;gap:9px;align-items:flex-start"><span style="width:40px;height:36px;flex-shrink:0;border-radius:9px;background:${MAU[c][0]};color:${MAU[c][1]};display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.05"><b style="font-size:14px">${c}</b><span style="font-size:9px;font-weight:600">${GIO[c]}</span></span><div style="display:flex;flex-wrap:wrap;gap:5px;padding-top:5px">${by[c].map(m=>tagNg(m,c,d)).join('')||'<span class="lcSub">chưa xếp ai</span>'}</div></div>`).join('')
  +`<div class="lcSub" style="border-top:1px solid #F0E4D4;padding-top:7px">🧹 Trực nhật: <b style="color:#2B1A10">${tn?esc(ten(tn)):'chưa xếp'}</b>${nghi.length?' · Nghỉ: '+nghi.map(esc).join(', '):''}</div>`+ghiBox(w)}
function tuanThang(m){const y_=+m.slice(0,4),mo_=+m.slice(5,7),cuoi=new Date(Date.UTC(y_,mo_,0)).toISOString().slice(0,10),ws=[];for(let x=dauTuan(m+'-01');x<=cuoi;x=cong(x,7))ws.push(x);return ws}
function ngayTrong(w,m){if(w===dauTuan(D.homNay)&&D.homNay.slice(0,7)===m)return D.homNay;for(let j=0;j<7;j++){const d=cong(w,j);if(d.slice(0,7)===m)return d}return w}
function oNay(){if(!st.ngay)st.ngay=D.homNay;if(!st.thangN)st.thangN=st.ngay.slice(0,7);const m=st.thangN,ws=tuanThang(m);
  if(ws.indexOf(dauTuan(st.ngay))<0)st.ngay=ngayTrong(ws[0],m);
  const d=st.ngay,w=dauTuan(d);st.wkIdx=ws.indexOf(w);setTimeout(()=>{const wk=$('lcWk');if(wk&&wk.clientWidth)wk.scrollLeft=st.wkIdx*wk.clientWidth},0);
  const slide=x=>`<div style="flex:0 0 100%;scroll-snap-align:start;display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px">${TH.map((t,j)=>{const dd=cong(x,j),on=dd===d,hn=dd===D.homNay,ngoai=dd.slice(0,7)!==m;return `<button onclick="LC.ngay('${dd}')" style="border:${hn&&!on?'2px solid #E0A526':'2px solid transparent'};border-radius:11px;min-height:48px;background:${on?'#3E2216':'#F5EEE4'};color:${on?'#fff':'#2B1A10'};font-family:inherit;cursor:pointer;padding:0;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:${ngoai&&!on?.45:1}"><span style="font-size:10px;opacity:.8;${j===6&&!on?'color:#B42318':''}">${t}</span><b style="font-size:15px">${+dd.slice(8)}</b></button>`}).join('')}</div>`;
  return `<div class="lcK" style="padding:9px 6px 7px;gap:6px"><div style="display:flex;align-items:center;padding:0 8px;min-height:26px"><b style="flex:1;font-size:13.5px">Tháng ${+m.slice(5)}/${m.slice(0,4)}</b>${d!==D.homNay?`<button class="lcP" style="padding:3px 10px" onclick="LC.homNay()">Về hôm nay</button>`:'<span class="lcSub">hôm nay</span>'}</div>
   <div style="display:flex;align-items:center;gap:1px"><button class="lcAr" style="width:18px;min-height:44px;font-size:19px" onclick="LC.tuan(-1)" aria-label="Tuần trước">‹</button><div id="lcWk" onscroll="LC.cuon(this)" style="flex:1;min-width:0;display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch">${ws.map(slide).join('')}</div><button class="lcAr" style="width:18px;min-height:44px;font-size:19px" onclick="LC.tuan(1)" aria-label="Tuần sau">›</button></div>
   <div style="display:flex;justify-content:center;gap:5px">${ws.map((x,k)=>`<span style="width:${k===st.wkIdx?14:5}px;height:5px;border-radius:3px;background:${k===st.wkIdx?'#8C6A55':'#E2D3BF'}"></span>`).join('')}</div></div>
  <div class="lcK" style="gap:9px"><div class="lcT">${THU_DAY[thu(d)]} ${dm(d)}${d===D.homNay?' · hôm nay':''}</div>${T(w).chot||Object.keys(xepTu(w)).length?oNgay(d):'<div class="lcSub">Tuần này chưa có lịch.</div>'}</div>
  <div class="lcK" style="gap:9px"><div style="display:flex;justify-content:space-between;align-items:center"><span class="lcT">Cả tuần ${dm(w)}–${dm(cong(w,6))}</span><span style="display:flex;gap:5px"><button class="lcP" onclick="LC.sao('${w}')">📋 Sao chép</button><button class="lcP" onclick="LC.anh('${w}')">🖼 Ảnh</button></span></div>
  <div class="lcSeg" style="padding:2px"><button class="${st.xem==='ca'?'on':''}" onclick="LC.xem('ca')">Theo ca</button><button class="${st.xem==='nguoi'?'on':''}" onclick="LC.xem('nguoi')">Theo người</button></div>${st.xem==='ca'?theoCa(w):bangNguoi(w,xepTu(w),{tn:1})}</div>`}
function theoCa(w){const tn=T(w).tn||[];return TH.map((t,i)=>{const by=nguoiNgay(w,i),d=cong(w,i);return `<div style="display:flex;gap:10px;padding:8px 6px;border-top:1px solid #F0E4D4;${d===D.homNay?'background:#FBE1A1;border-radius:9px;border-top-color:transparent':''}"><span style="width:40px;flex-shrink:0;line-height:1.15"><b style="font-size:13px;${i===6?'color:#B42318':''}">${t}</b><div class="lcSub">${dm(d)}</div></span><div style="display:flex;flex-direction:column;gap:3px;flex:1;font-size:12.5px">${ABC.map(c=>`<div style="display:flex;gap:6px;align-items:center">${nhoCa(c)}<span>${by[c].filter(m=>m[0]!=='+').map(m=>esc(ten(m))).join(', ')||'<span class="lcSub">—</span>'}</span></div>`).join('')}${tn[i]?`<div class="lcSub">🧹 ${esc(ten(tn[i]))}</div>`:''}</div></div>`}).join('')}
function mini(v){return `<span class="lcMini">${v?v.split('').map(c=>`<i style="background:${MAU[c][2]};color:${MAU[c][1]==='#fff'?MAU[c][0]:'#7A5600'};box-shadow:inset 0 0 0 1px ${MAU[c][0]}55">${c}</i>`).join(''):'<i style="background:#F5EFE6"></i>'}</span>`}
function bangNguoi(w,xp,o){o=o||{};const t=T(w),tn=t.tn||[];
  const ds=NVs();
  let h=`<div class="lcNg lcNgH"><span></span>${TH.map((x,i)=>{const d=cong(w,i);return `<span class="${d===D.homNay?'hn':''}"><b style="${i===6?'color:#B42318':''}">${x}</b><i>${+d.slice(8)}</i></span>`}).join('')}<span style="font-size:10px;color:#9A8470;font-weight:700">ca</span></div>`;
  h+=ds.map(n=>{const v=xp[n.ma]||[],tong=v.join('').length,chua=o.sua&&!((t.dk||{})[n.ma])&&!tong;
    return `<div class="lcNg" style="padding:3px 0;border-top:1px solid #F3EADF"><b style="${chua?'color:#B42318':''}">${esc(ten(n.ma))}${(((t.dk||{})[n.ma])||{}).ghi&&o.sua?' 📝':''}</b>${[0,1,2,3,4,5,6].map(i=>chua?'<span style="height:36px;border-radius:5px;border:1.5px dashed #F2A49A"></span>':mini(v[i]||'')).join('')}<b style="text-align:center;font-size:13.5px;${chua?'color:#B42318':''}">${chua?'—':tong}</b></div>`}).join('');
  if(o.tn&&tn.some(Boolean))h+=`<div class="lcNg" style="padding:5px 0 2px;border-top:1.5px solid #E8D9C5"><b style="font-size:11px;color:#5C3A22">🧹 Trực nhật</b>${[0,1,2,3,4,5,6].map(i=>`<span style="text-align:center;font-size:9.5px;font-weight:700;color:#5C3A22;line-height:1.15;white-space:nowrap;overflow:hidden;letter-spacing:-.2px">${tn[i]?esc(ten(tn[i])):'·'}</span>`).join('')}<span></span></div>`;
  return h+`<div style="display:flex;gap:12px;flex-wrap:wrap;font-size:10.5px;color:#7A6250;margin-top:4px">${ABC.map(c=>`<span style="display:inline-flex;gap:4px;align-items:center">${nhoCa(c,14)} ${GIO[c]}</span>`).join('')}<span>· trống = nghỉ</span></div>`}
/* xếp tuần sau */
function oSau(){const w=tXep(),t=T(w),ps=w===tNay()?'chot':pha(),khoa=!!t.chot,can=st.can||(t.can||{}),canChot=(t.canChot||khoa)&&!st.can,khoang=dm(w)+'–'+dm(cong(w,6));
  let h='';
  h+=canChot?`<div class="lcK" style="flex-direction:row;align-items:center;gap:8px;padding:9px 12px"><span style="flex:1;font-size:12.5px">✓ <b>Số người dự kiến</b> tuần ${khoang} đã lưu</span>${khoa?'':'<button class="lcP" onclick="LC.canSua()">Sửa</button>'}</div>`
    :`<div class="lcK" style="gap:8px"><div class="lcT">Số người dự kiến mỗi ca · tuần ${khoang}</div><div style="display:flex;align-items:center;gap:8px"><span class="lcSub" style="flex:1">Chọn số người rồi chạm liền các ô cần số đó</span><button class="lcP" onclick="LC.so(-1)">−</button><b style="font-size:19px;width:22px;text-align:center">${st.so}</b><button class="lcP" onclick="LC.so(1)">＋</button></div>
    <div class="lcM">${dauM(w)}${ABC.map(c=>hangM(c)+TH.map((x,i)=>{const n=can[i+c];return `<button class="c" onclick="LC.canO('${i}${c}')" style="min-height:38px;background:${n?MAU[c][2]:'#F5EEE4'};color:${n?'#2B1A10':'#C9B8A4'}">${n||'·'}</button>`}).join('')).join('')}</div>
    <div style="display:flex;gap:6px"><button class="lcB lcBs" onclick="LC.canChep()">Chép tuần này</button><button class="lcB lcBp" style="flex:1" onclick="LC.canLuu()">Lưu số người dự kiến</button></div></div>`;
  const xp=xepTu(w),cnt=(i,c)=>Object.keys(xp).filter(m=>(xp[m][i]||'').includes(c)).length,mo=ps==='truoc'||ps==='mo';
  let du=0,th=0,tu=0;for(let i=0;i<7;i++)for(const c of ABC){const a=cnt(i,c),b=+can[i+c]||0;if(!b&&!a)continue;a<b?th+=b-a:a>b?tu+=a-b:du++}
  const ship=NVs(),chuaDK=ship.filter(n=>!(t.dk||{})[n.ma]&&!(xp[n.ma]||[]).join(''));
  if(mo)h+=`<div style="border-radius:12px;padding:10px 12px;font-size:12.5px;line-height:1.5;background:#F1E6D7;color:#5C3A22">🗓 Shipper đăng ký từ sáng <b>thứ 5 (${dm(cong(w,-4))})</b> đến hết <b>thứ 6 (${dm(cong(w,-3))})</b>. Từ <b>thứ 7 (${dm(cong(w,-2))})</b> bảng mở ra để bạn xếp và chốt.${ps==='mo'?`<br>Đã gửi <b>${ship.length-chuaDK.length}/${ship.length}</b> (gồm cả quản lý)${chuaDK.length?' · chưa: '+chuaDK.map(n=>esc(ten(n.ma))).join(', '):''}`:''}</div>`;
  else{h+=`<div class="lcK" style="flex-direction:row;padding:10px 2px;gap:0">${[[`${ship.length-chuaDK.length}<span style="font-size:13px;color:#9A8470">/${ship.length}</span>`,'đã đăng ký','#2B1A10'],[du,'ca đủ người','#1F6B3F'],[th,'lượt thiếu','#B42318'],[tu,'lượt thừa','#8A4B10']].map(([a,b,c],j)=>`<div style="flex:1;text-align:center;${j<3?'border-right:1px solid #F0E4D4':''}"><b style="font-size:22px;color:${c}">${a}</b><div style="font-size:10.5px;color:#7A6250">${b}</div></div>`).join('')}</div>`;
    if(chuaDK.length)h+=`<div class="lcSub" style="color:#A3231A;padding:0 4px">⚠ Chưa đăng ký: <b>${chuaDK.map(n=>esc(ten(n.ma))).join(', ')}</b></div>`}
  h+=`<div class="lcK" style="gap:8px;${mo?'opacity:.45;pointer-events:none':''}"><div style="display:flex;justify-content:space-between;align-items:baseline"><span class="lcT">Tuần ${khoang}</span>${t.chot?'<span class="lcS" style="color:#1F6B3F;background:#E3F1E8">✓ đã chốt</span>':'<span class="lcSub">đã xếp / cần</span>'}</div>
    <div class="lcM">${dauM(w)}${ABC.map(c=>hangM(c)+TH.map((x,i)=>{const a=cnt(i,c),b=+can[i+c]||0,k=!b&&!a?'':a<b?'lcThieu':a>b?'lcThua':'lcDu';return `<button class="c ${k}" ${khoa?'disabled':''} onclick="LC.o(${i},'${c}')" style="${k?'':'background:#F5EEE4;color:#C9B8A4'}"><span>${a}<span style="font-size:11px;font-weight:600;opacity:.65">/${b}</span></span><small style="font-weight:500">${!k?'':a<b?'thiếu '+(b-a):a>b?'thừa '+(a-b):'đủ'}</small></button>`}).join('')).join('')}</div>
    <div class="lcSub">${khoa?'🔒 Đã chốt: bấm <b>Mở lại</b> ở cuối trang nếu cần sửa.':'Chạm ô để xem ai, thêm / bớt người.'}</div></div>`;
  h+=`<div class="lcK" style="gap:8px;${mo?'opacity:.45;pointer-events:none':''}"><div style="display:flex;justify-content:space-between;align-items:center"><span class="lcT">Theo người</span><span style="display:flex;gap:5px"><button class="lcP" onclick="LC.sao('${w}')">📋</button><button class="lcP" onclick="LC.anh('${w}')">🖼</button></span></div>${bangNguoi(w,xp,{sua:1})}${ghiBox(w)}</div>`;
  const tn=t.tn||[];
  h+=`<div class="lcK" style="gap:8px;${mo?'opacity:.45;pointer-events:none':''}"><div class="lcT">🧹 Lịch trực nhật</div><div style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px">${TH.map((x,i)=>`<button ${khoa?'disabled':''} onclick="LC.tnMo(${i})" style="min-height:50px;border-radius:10px;border:${tn[i]?'0':'1.5px dashed #D9C4A8'};background:${tn[i]?'#F1E6D7':'transparent'};font-family:inherit;cursor:pointer;padding:2px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px"><span style="font-size:10px;color:#9A8470;font-weight:700">${x} ${+cong(w,i).slice(8)}</span><b style="font-size:11.5px;color:${tn[i]?'#2B1A10':'#B8A48C'};line-height:1.1">${tn[i]?esc(ten(tn[i])):'+ chọn'}</b></button>`).join('')}</div><div class="lcSub">Cả đội thấy ngày trực của mình ở trang chủ và trong ảnh lịch tuần. Có làm hay không do quản lý tự theo dõi.</div></div>`;
  if(w===tNay())h=`<div style="border-radius:12px;padding:9px 12px;font-size:12px;line-height:1.5;background:#F1E6D7;color:#5C3A22">Tuần ${khoang} đang chạy. Bảng này giữ đến hết thứ 4 để sửa khi cần (bấm Mở lại). Từ thứ 5 chuyển sang xếp tuần sau.</div>`+h;
  if(!mo)h+=t.chot?`<div class="lcK" style="flex-direction:row;align-items:center;gap:8px;border-color:#A8D5B8;background:#F3FAF5"><span style="flex:1;font-size:12.5px;color:#1F6B3F"><b>✓ Đã chốt</b> ${lucChu(t.chot)} · cả đội đã thấy lịch</span><button class="lcP" onclick="LC.chot(0)">Mở lại</button></div>`:t.cu?`<div class="lcK" style="gap:8px;border-color:#F0C98A;background:#FFF8EA"><div style="font-size:12.5px;line-height:1.45;color:#8A4B10"><b>🔓 Đang mở lại để sửa</b> · cả đội vẫn thấy lịch đã chốt lúc ${lucChu(t.cu.chot)} cho đến khi bạn chốt lại.</div><div style="display:flex;gap:6px"><button class="lcB lcBs" style="padding:0 14px" onclick="LC.huyMo()">Hủy</button><button class="lcB lcBp" style="flex:1" onclick="LC.chot(1)">Chốt lại · gửi cả đội</button></div></div>`:`<button class="lcB lcBp" onclick="LC.chot(1)">Chốt lịch tuần ${khoang} · gửi cả đội</button>`;
  return h}
const dauM=w=>'<span></span>'+TH.map((x,i)=>`<span class="lcH" style="${i===6?'color:#B42318':''}">${x}<br><i>${+cong(w,i).slice(8)}</i></span>`).join('');
const hangM=c=>`<span style="display:flex;align-items:center;justify-content:center">${nhoCa(c,20)}</span>`;
function veO1(){const x=st.sheet,w=tXep(),t=T(w),dk=t.dk||{},cs=x.ds,c=x.c,i=x.i,b=+((t.can||{})[i+c])||0,d=cong(w,i);
  const xp=xepTu(w),tong=ma=>(xp[ma]||[]).join('').length;
  const ngoai=NVs().filter(n=>cs.indexOf(n.ma)<0).map(n=>{const v=((dk[n.ma]||{}).c||[])[i]||'';return {n,v,so:tong(n.ma)}}).sort((a,b)=>a.so-b.so||(b.v.includes(c)?1:0)-(a.v.includes(c)?1:0));
  const lbl=(v,ql)=>v.includes(c)?`<span style="color:#1F6B3F;font-weight:700">ĐK ca ${c}</span>`:v==='N'?'<span style="color:#A3231A">ĐK nghỉ</span>':v?'ĐK ca '+v.split('').join('+'):ql?'quản lý':'chưa ĐK hôm đó';
  const k=cs.length<b?'lcThieu':cs.length>b?'lcThua':'lcDu';
  return `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span class="lcT" style="font-size:16px;display:flex;align-items:center;gap:7px">${thuN(d)} · ${nhoCa(c,22)} Ca ${c}</span><span class="lcS ${k}" style="font-size:12px">${cs.length}/${b} ${cs.length<b?'thiếu '+(b-cs.length):cs.length>b?'thừa '+(cs.length-b):'đủ'}</span></div>
  <div class="lcSub" style="font-weight:700;color:#2B1A10">Đang xếp · chạm để bỏ</div><div style="display:flex;gap:6px;flex-wrap:wrap">${cs.map(m=>`<button class="lcP" style="background:${MAU[c][2]};border-color:${MAU[c][0]};padding:6px 12px" onclick="LC.oDoi('${m}')">${esc(ten(m))} ✕</button>`).join('')||'<span class="lcSub">Chưa có ai</span>'}</div>
  <div class="lcSub" style="font-weight:700;color:#2B1A10">Thêm người · ít ca nhất tuần lên trước</div><div>${ngoai.map(o=>`<div class="lcRow"><b style="flex:1">${esc(ten(o.n.ma))}${o.n.ma===toi()?' (bạn)':''}</b><span class="lcSub" style="width:96px">${lbl(o.v,o.n.ql)}</span><span class="lcSub" style="width:40px;text-align:right">${o.so} ca</span><button class="lcP" onclick="LC.oDoi('${o.n.ma}')">＋</button></div>`).join('')}</div>
  <div style="display:flex;gap:6px"><button class="lcB lcBs" onclick="LC.oGoc()">↺ Theo đăng ký</button><button class="lcB lcBs" style="flex:1" onclick="LC.dong()">Hủy</button><button class="lcB lcBp" style="flex:1" onclick="LC.oXong()">Xong</button></div>`}
function veTN(){const x=st.sheet,w=tXep(),xp=xepTu(w),d=cong(w,x.i),cur=tnCua(w,x.i);
  const ds=NVs().map(n=>({n,v:(xp[n.ma]||[])[x.i]||'',so:(T(w).tn||[]).filter(m=>m===n.ma).length})).sort((a,b)=>(b.v?1:0)-(a.v?1:0)||a.so-b.so);
  return `<div style="display:flex;justify-content:space-between;align-items:center"><span class="lcT" style="font-size:16px">🧹 Trực nhật · ${thuN(d)}</span><button class="lcP" onclick="LC.dong()">✕</button></div><div class="lcSub">Người có ca hôm đó lên trước.</div>
  <div>${ds.map(o=>`<div class="lcRow"><b style="flex:1">${esc(ten(o.n.ma))}</b><span style="display:flex;gap:2px;width:60px">${o.v?o.v.split('').map(c=>nhoCa(c)).join(''):'<span class="lcSub">nghỉ</span>'}</span><span class="lcSub" style="width:58px;text-align:right">${o.so?'trực '+o.so+' ngày':''}</span><button class="lcP${cur===o.n.ma?' on':''}" onclick="LC.tnChon('${o.n.ma}')">${cur===o.n.ma?'✓ chọn':'Chọn'}</button></div>`).join('')}</div>
  ${cur?`<button class="lcB lcBs" onclick="LC.tnChon('')">Bỏ trực nhật ngày này</button>`:''}`}
/* yêu cầu */
function boCaCho(){const out=[],qd=L().boCa||{},m0=D.homNay.slice(0,7),ms=[m0,thangTruoc(m0)];
  Object.keys(L().tuan).forEach(w=>{for(let i=0;i<7;i++){const d=cong(w,i);if(d>=D.homNay||ms.indexOf(d.slice(0,7))<0)continue;
    NVs().forEach(n=>{const v=caCua(w,n.ma,i);if(!v)return;const k=ttNgay(n.ma,d,v);if(k!=='bo'&&k!=='khac')return;const key=n.ma+'|'+d,q=qd[key];if(q&&q.kq!=='hoi')return;
      const bo=v.split('').filter(c=>{const x=tt(n.ma,d,c);return x==='bo'||x==='khac'}).join('');
      out.push({key,ma:n.ma,d,v,bo,k,q,ly:rows(n.ma,d).some(laNghi)?'Có lịch ca '+bo+' nhưng chấm Nghỉ':k==='khac'?'Có lịch ca '+bo+' nhưng chấm ca '+lam(n.ma,d)+', không xin đổi':'Có lịch ca '+bo+' nhưng đến khóa sổ vẫn không chấm công'})})}});
  return out}
function muonCho(){const out=[],qd=L().muon||{},m0=D.homNay.slice(0,7),ms=[m0,thangTruoc(m0)];
  Object.keys(L().tuan).forEach(w=>{for(let i=0;i<7;i++){const d=cong(w,i);if(d>=D.homNay||ms.indexOf(d.slice(0,7))<0)continue;
    NVs().forEach(n=>{const v=caCua(w,n.ma,i);if(!v)return;const cs=v.split('').filter(c=>tt(n.ma,d,c)==='muon');if(!cs.length)return;const key=n.ma+'|'+d,q=qd[key];if(q&&q.kq!=='hoi')return;
      const g=rows(n.ma,d).map(r=>String(r.taoLuc||d).slice(0,10)).sort()[0]||d;out.push({key,ma:n.ma,d,cs:cs.join(''),tre:tre(d,g),g,q})})}});
  return out}
function theMuon(x,vung){const lan=x.q;return `<div class="lcIt"><div style="display:flex;gap:7px;align-items:center"><b style="font-size:13.5px;flex:1;display:flex;align-items:center;gap:6px;flex-wrap:wrap">${thuN(x.d)} · ${x.cs.split('').map(c=>nhoCa(c)).join('')} · ${esc(ten(x.ma))}</b><span class="lcS" style="color:#8A4B10;background:#FFF1DC">chấm muộn</span></div><div class="lcSub">🤖 Hệ thống: chấm công ngày ${dm(x.g)}, sau ${x.tre} ngày (hạn 3 ngày). Quy chế: trừ 0,5 điểm KPI Ý thức.</div>${lan&&lan.kq==='hoi'?`<div class="lcSub" style="color:#8A4B10">Đã hỏi lại ${lucChu(lan.luc)} · chờ ${esc(ten(x.ma))} trả lời</div>`:''}
  <div style="display:flex;gap:6px"><button class="lcP" style="padding:6px 11px" onclick="moQC('${x.ma}','${x.d}')">💬</button>${vung==='cho'?`<button class="lcB lcBs" style="flex:1;min-height:36px;padding:0 6px" onclick="LC.muonQd('${x.key}','hoi')">Hỏi lại</button>`:''}<button class="lcB lcBs" style="flex:1;min-height:36px;padding:0 6px" onclick="LC.muonQd('${x.key}','mien')">Không trừ</button><button class="lcB lcBp" style="flex:1.2;min-height:36px;padding:0 6px" onclick="LC.muonQd('${x.key}','tru')">Trừ 0,5đ</button></div></div>`}
function nguoiThay(y){const w=dauTuan(y.ngay),i=iCua(y.ngay),xp=xepTu(w);
  return NVs().filter(n=>n.ma!==y.ma).map(n=>({n,v:(xp[n.ma]||[])[i]||'',so:(xp[n.ma]||[]).join('').length})).sort((a,b)=>(a.v.includes(y.ca)?1:0)-(b.v.includes(y.ca)?1:0)||a.so-b.so)}
function theYC(y,vung){const mo=st.mo===y.id,q=st.qd||{},bt=y.loai==='nghi'?(toD(y.ngay)-toD(String(y.luc).slice(0,10)))/36e5+BD[y.ca]-((+String(y.luc).slice(11,13)||0)+(+String(y.luc).slice(14,16)||0)/60):99;
  const ch=[];
  if(y.loai==='dkbs')ch.push(`<span class="lcS" style="color:#5C3A22;background:#F1E6D7">xin đăng ký bổ sung tuần ${dm(y.tuan)}</span>`);
  else{
    if(y.tt==='cho_thay')ch.push(`<span class="lcS" style="color:#8A4B10;background:#FFF1DC">chờ ${esc(ten(y.thay))} trả lời</span>`);
    else if(y.tt==='dang')ch.push(`<span class="lcS" style="color:#8A4B10;background:#FFF1DC">bạn đã nhờ ${esc(ten(y.qlThay))} · chờ trả lời</span>`);
    else if(y.thay&&y.thayTT==='ok')ch.push(`<span class="lcS" style="color:#1F6B3F;background:#E3F1E8">✓ ${esc(ten(y.thay))} đồng ý làm thay</span>`);
    else if(y.thayTT==='tu')ch.push(`<span class="lcS" style="color:#A3231A;background:#FDE4E1">✕ ${esc(ten(y.thayCu))} không nhận</span>`);
    else if(y.tt==='cho'||y.tt==='ok')ch.push(`<span class="lcS" style="color:#7A6250;background:#EFE6D9">${y.tt==='ok'&&y.khongThay?'không cần người thay':'chưa có người thay'}</span>`);
    ch.push(`<span class="lcS" style="${bt>=24?'color:#1F6B3F;background:#E3F1E8':'color:#8A4B10;background:#FFF1DC'}">${bt>=24?'báo trước '+gioChu(bt):'⚠ sát giờ · '+gioChu(bt)}</span>`);
    if(y.bu&&y.bu.ngay){const [a,b]=soO(dauTuan(y.bu.ngay),iCua(y.bu.ngay),y.bu.ca);ch.unshift(y.buTu?`<span class="lcS" style="color:#A3231A;background:#FDE4E1">✕ không cho làm bù ${buChu(y.bu)}</span>`:`<span class="lcS" style="color:#1E4E8C;background:#E3ECF8">↔ ${y.tt==='ok'?'✓ ':'xin '}làm bù ${buChu(y.bu)}</span>`);if(y.tt!=='ok'&&y.tt!=='tu'&&!y.buTu)ch.push(`<span class="lcS" style="${!b?'color:#5C3A22;background:#F1E6D7':a>=b?'color:#A3231A;background:#FDE4E1':'color:#1F6B3F;background:#E3F1E8'}">ca bù ${b?a+'/'+b+(a>=b?' đã đủ':' còn thiếu '+(b-a)):'đang có '+a+' người'}</span>`)}}
  let h=`<div class="lcIt"><div style="display:flex;gap:7px;align-items:center"><b style="font-size:13.5px;flex:1;display:flex;align-items:center;gap:6px;flex-wrap:wrap">${y.loai==='nghi'?thuN(y.ngay)+' · '+nhoCa(y.ca)+' Ca '+y.ca+' ·':''} ${esc(ten(y.ma))}${y.tuQL?' · quản lý':''}</b></div><div style="display:flex;gap:4px;flex-wrap:wrap">${ch.join('')}</div>${y.ly?`<div class="lcSub">📝 ${esc(y.ly)}</div>`:''}`;
  if(vung==='cho'){
    if(!mo)h+=`<div style="display:flex;gap:6px"><button class="lcP" style="padding:6px 11px" onclick="moQC('${y.ma}','${y.ngay}')">💬</button><button class="lcB lcBs" style="flex:1;min-height:36px" onclick="LC.duyet('${y.id}','tu')">Từ chối</button><button class="lcB lcBp" style="flex:1.4;min-height:36px" onclick="LC.moYC('${y.id}')">${y.loai==='dkbs'?'Cho đăng ký':'Duyệt'}</button></div>`;
    else if(y.loai==='dkbs')h+=`<div class="lcPan"><div class="lcSub">Mở lại bảng đăng ký tuần ${dm(y.tuan)} cho ${esc(ten(y.ma))}. Đăng ký xong bạn xếp như bình thường.</div><div style="display:flex;gap:6px"><button class="lcB lcBs" style="flex:1" onclick="LC.moYC('')">Hủy</button><button class="lcB lcBp" style="flex:1.4" onclick="LC.duyet('${y.id}','ok')">Cho đăng ký</button></div></div>`;
    else{const coThay=y.thay&&y.thayTT==='ok',sat=bt<24;
      h+=`<div class="lcPan">${y.bu&&y.bu.ngay?`<div style="font-size:13px;font-weight:700">1. Cho làm bù ca ${y.bu.ca} ${thuN(y.bu.ngay)}?</div><div style="display:flex;gap:6px"><button class="lcOp${q.bu===1?' on':''}" style="flex:1" onclick="LC.qd('bu',1)">${q.bu===1?'●':'○'} Đồng ý</button><button class="lcOp${q.bu===0?' on':''}" style="flex:1" onclick="LC.qd('bu',0)">${q.bu===0?'●':'○'} Không đồng ý</button></div><div class="lcSub">Không đồng ý thì chỉ cho nghỉ, không thêm ca bù.</div>`:''}${coThay?`<div style="font-size:13px">${y.bu&&y.bu.ngay?'<b>2.</b> ':''}Ca nghỉ: <b>${esc(ten(y.thay))}</b> làm ca ${y.ca} thay <b>${esc(ten(y.ma))}</b>. Lịch hai bạn tự đổi.</div>`
        :`<div style="font-size:13px;font-weight:700">${y.bu&&y.bu.ngay?'2. ':''}Ca ${y.ca} ${thuN(y.ngay)} có cần người thay?</div>
        <button class="lcOp${q.chon==='khong'?' on':''}" onclick="LC.qd('chon','khong')">${q.chon==='khong'?'●':'○'} Không cần người thay</button>
        <button class="lcOp${q.chon==='xep'?' on':''}" onclick="LC.qd('chon','xep')">${q.chon==='xep'?'●':'○'} Xếp người thay</button>
        ${q.chon==='xep'?`<div style="background:#FFFBF5;border-radius:10px;padding:2px 10px">${nguoiThay(y).map(o=>`<div class="lcRow" style="cursor:pointer" onclick="LC.qd('ma','${o.n.ma}')"><span style="width:16px">${q.ma===o.n.ma?'●':'○'}</span><b style="flex:1">${esc(ten(o.n.ma))}${o.n.ma===toi()?' (bạn)':''}</b><span class="lcSub" style="width:104px">${o.v?(o.v.includes(y.ca)?'<span style="color:#A3231A">đang làm ca '+y.ca+'</span>':'hôm đó làm ca '+o.v.split('').join('+')):'hôm đó rảnh'}</span><span class="lcSub" style="width:36px;text-align:right">${o.so} ca</span></div>`).join('')}</div><div class="lcSub">${q.ma&&q.ma!==toi()?esc(ten(q.ma))+' bấm đồng ý trên app thì mới xong. Không nhận thì việc quay lại đây để bạn chọn người khác.':'Chọn chính bạn thì xong ngay.'}</div>`:''}`}
        ${sat?`<button class="lcOp${q.tru?' on':''}" onclick="LC.qd('tru',${!q.tru})">${q.tru?'☑':'☐'} Báo sát giờ: trừ 1 điểm KPI Ý thức</button>`:''}
        <div style="display:flex;gap:6px"><button class="lcB lcBs" style="flex:1" onclick="LC.moYC('')">Hủy</button><button class="lcB lcBp" style="flex:1.6" onclick="LC.duyetXong('${y.id}')">${coThay?'Duyệt':q.chon==='xep'&&q.ma&&q.ma!==toi()?'Gửi '+esc(ten(q.ma))+' xác nhận':'Xác nhận'}</button></div></div>`}}
  else if(vung==='dang'){h+=`<div style="display:flex;gap:6px;align-items:center"><button class="lcP" style="padding:6px 11px" onclick="moQC('${y.ma}','${y.ngay}')">💬 Trao đổi</button>${y.tt==='dang'?`<button class="lcP" onclick="LC.doiNguoi('${y.id}')">Chọn người khác</button>`:''}</div>`;
    if(typeof demoVai==='function'){const ai=y.tt==='dang'?y.qlThay:y.thay;h+=`<div style="display:flex;gap:5px;flex-wrap:wrap"><button class="lcP" style="border-style:dashed" onclick="LC.thay('${y.id}',1,'${ai}')">(bản thử) ${esc(ten(ai))} đồng ý</button><button class="lcP" style="border-style:dashed" onclick="LC.thay('${y.id}',0,'${ai}')">(bản thử) ${esc(ten(ai))} không nhận</button></div>`}}
  else h+=`<div style="display:flex;gap:6px;align-items:center"><span class="lcSub" style="flex:1;color:${y.tt==='ok'?'#1F6B3F':'#A3231A'}">${y.tt==='ok'?'✓ Đã duyệt'+(y.loai==='nghi'?(y.thay?' · '+esc(ten(y.thay))+' làm thay':' · không cần người thay'):'')+(y.tru?' · trừ 1đ KPI':''):'✕ Đã từ chối'} · ${lucChu(y.qlLuc||y.luc)}</span><button class="lcP" onclick="moQC('${y.ma}','${y.ngay}')">💬</button>${nutSua('yc',y.id,y.tru,y.xinMo)}</div>${y.tru?veXM('yc',y.id,y.xinMo):''}`;
  return h+'</div>'}
function theBo(x,vung){const mo=st.mo===x.key,q=st.qd||{},lan=x.q;
  let h=`<div class="lcIt"><div style="display:flex;gap:7px;align-items:center"><b style="font-size:13.5px;flex:1;display:flex;align-items:center;gap:6px;flex-wrap:wrap">${thuN(x.d)} · ${x.bo.split('').map(c=>nhoCa(c)).join('')} · ${esc(ten(x.ma))}</b><span class="lcS" style="color:#fff;background:#B42318">${x.k==='khac'?'làm ca khác':'bỏ ca'}</span></div><div class="lcSub">🤖 Hệ thống: ${esc(x.ly)}</div>${lan&&lan.kq==='hoi'?`<div class="lcSub" style="color:#8A4B10">Đã hỏi lại ${lucChu(lan.luc)} · chờ ${esc(ten(x.ma))} trả lời</div>`:''}`;
  if(!mo)return h+`<div style="display:flex;gap:6px"><button class="lcP" style="padding:6px 11px" onclick="moQC('${x.ma}','${x.d}')">💬</button>${vung==='cho'?`<button class="lcB lcBs" style="flex:1;min-height:36px" onclick="LC.hoiBo('${x.key}')">Hỏi lại</button>`:''}<button class="lcB lcBp" style="flex:1.4;min-height:36px" onclick="LC.moYC('${x.key}')">Quyết định</button></div></div>`;
  const op=(k,v,t)=>`<button class="lcP${q[k]===v?' on':''}" style="padding:6px 11px" onclick="LC.qd('${k}','${v}')">${t}</button>`;
  const phatKhac=q.phat!=='200000',giam=phatKhac||q.diem!=='5';
  return h+`<div class="lcPan"><div style="font-size:12.5px;font-weight:700">Trừ KPI Ý thức</div><div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center">${op('diem','5','−5đ · quy chế')}${op('diem','khac','Số khác')}${q.diem==='khac'?`<input type="number" min="0" max="20" class="o-txt" style="width:64px;min-height:34px" value="${esc(q.diemK||'')}" oninput="LC.qd('diemK',this.value,1)" placeholder="đ">`:''}${op('diem','0','Miễn')}</div>
    <div style="font-size:12.5px;font-weight:700">Phạt tiền</div><div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center">${op('phat','200000','200.000đ · quy chế')}${op('phat','khac','Số khác')}${q.phat==='khac'?`<input type="number" min="0" step="10000" class="o-txt" style="width:96px;min-height:34px" value="${esc(q.phatK||'')}" oninput="LC.qd('phatK',this.value,1)" placeholder="đồng">`:''}${op('phat','0','Miễn')}</div>
    ${giam?`<textarea class="o-txt" rows="2" style="font-size:13px" placeholder="Lý do giảm / miễn (bắt buộc)" oninput="LC.qd('ly',this.value,1)">${esc(q.ly||'')}</textarea>`:''}
    ${phatKhac?'<div class="lcSub" style="color:#1E4E8C">Phạt khác quy chế: kế toán đọc và xác nhận, rồi sếp quyết (giống miễn trừ thường).</div>':''}
    <div style="display:flex;gap:6px"><button class="lcB lcBs" style="flex:1" onclick="LC.moYC('')">Hủy</button><button class="lcB lcBp" style="flex:1.6" onclick="LC.boChot('${x.key}')">Chốt quyết định</button></div></div></div>`}
function nutSua(loai,k,kpi,xm){if(!kpi)return `<button class="lcP" onclick="LC.suaYC('${k}')">Sửa</button>`;if(xm&&xm.tt==='cho')return `<button class="lcP" disabled style="opacity:.5">Đã xin · chờ KT</button>`;return `<button class="lcP" onclick="LC.xinMo('${loai}','${k}')">${xm&&xm.tt==='tu'?'Xin lại':'Xin mở lại'}</button>`}
function veXM(loai,k,xm){const m=st.xm&&st.xm.k===k;if(m)return `<div class="lcPan" style="margin-top:6px"><textarea class="o-txt" rows="2" style="font-size:13px" placeholder="Lý do muốn sửa (bắt buộc) · kế toán đọc rồi quyết" oninput="LC.xmGhi(this.value)">${esc(st.xm.ly||'')}</textarea><div style="display:flex;gap:6px"><button class="lcB lcBs" style="flex:1" onclick="LC.xinMo('','')">Hủy</button><button class="lcB lcBp" style="flex:1.6" onclick="LC.xmGui()">Gửi kế toán</button></div></div>`;
  if(!xm)return '';return `<div class="lcSub" style="margin-top:4px;color:${xm.tt==='tu'?'#A3231A':'#1E4E8C'}">${xm.tt==='cho'?'⏳ Đã xin mở lại '+lucChu(xm.luc)+' · chờ kế toán':'✕ Kế toán không đồng ý mở lại'+(xm.yk?': '+esc(xm.yk):'')}</div>`}
function oYC(nd){const Y=L().yc.slice().sort((a,b)=>a.ngay<b.ngay?-1:1),bo=boCaCho(),mu=muonCho(),muC=mu.filter(x=>!x.q),muD=mu.filter(x=>x.q);
  const ch=Y.filter(y=>y.tt==='cho'&&!y.tuQL),dang=Y.filter(y=>y.tt==='dang'||y.tt==='cho_thay'),boC=bo.filter(x=>!x.q),boD=bo.filter(x=>x.q);
  const tu30=cong(D.homNay,-30),xong=Y.filter(y=>(y.tt==='ok'||y.tt==='tu')&&String(y.qlLuc||y.luc).slice(0,10)>=tu30).reverse();
  const qd=L().boCa||{},bx=Object.keys(qd).filter(k=>qd[k].kq!=='hoi'&&String(qd[k].luc).slice(0,10)>=tu30).map(k=>({k,ma:k.split('|')[0],d:k.split('|')[1],q:qd[k]}));
  let h=`<div class="lcSeg">${[['cho','Cần xử lý',ch.length+boC.length+muC.length],['dang','Đang xử lý',dang.length+boD.length+muD.length],['xong','Đã xử lý',0]].map(([k,t,n])=>`<button class="${st.yl===k?'on':''}" onclick="LC.yl('${k}')">${t}${n?' ('+n+')':''}</button>`).join('')}</div>`;
  const nhom=(k,t,items,hint)=>{if(!items.length)return '';const mo=st.nhom[k]!==false;return `<div class="lcGrp"><button class="lcGrpH" onclick="LC.nhom('${k}')"><span style="font-size:10px;transform:rotate(${mo?90:0}deg);width:10px">▶</span><span style="flex:1">${t}</span><span class="lcBadge" style="${k==='xong'?'background:#8C6A55':''}">${items.length}</span></button>${mo?`<div class="lcGrpB">${items.join('')}${hint?`<div class="lcSub" style="padding:8px 12px 10px;border-top:1px solid #F0E4D4;background:#F7F0E6;font-size:10.5px">${hint}</div>`:''}</div>`:''}</div>`};
  if(st.yl==='cho'){h+=nhom('nghi','Xin nghỉ · đổi ca',ch.filter(y=>y.loai==='nghi').map(y=>theYC(y,'cho')),'Đã có người đồng ý làm thay: bấm Duyệt là lịch hai bạn tự đổi. Chưa có người thay: bấm Duyệt rồi chọn <b>Không cần người thay</b>, hoặc <b>Xếp người thay</b>. Người được xếp bấm đồng ý thì xong; không nhận thì việc quay lại đây để bạn chọn người khác hoặc chọn chính bạn.')
    +nhom('bo','Bỏ ca',boC.map(x=>theBo(x,'cho')),'Hệ thống tự phát hiện: có lịch mà chấm nghỉ, làm ca khác không xin đổi, hoặc đến khóa sổ vẫn không chấm. Nhân viên xin mở khóa và chấm lại đúng thì mục bỏ ca tự hủy. Quy chế: trừ 5 điểm KPI, phạt 200.000đ; phạt khác quy chế gửi sếp quyết.')
    +nhom('muon','Chấm muộn',muC.map(x=>theMuon(x,'cho')),'Hệ thống tự phát hiện ca chấm công sau quá 3 ngày. Quy chế trừ 0,5 điểm KPI Ý thức mỗi lần; bạn quyết trừ hoặc không trừ. Ngày nào bị tính bỏ ca rồi thì không tính chấm muộn nữa.')
    +nhom('dkbs','Xin đăng ký bổ sung',ch.filter(y=>y.loai==='dkbs').map(y=>theYC(y,'cho')),'');
    if(!ch.length&&!boC.length&&!muC.length)h+=`<div class="lcK" style="align-items:center;padding:22px"><div class="lcSub">✓ Không còn việc cần xử lý.</div></div>`}
  else if(st.yl==='dang'){h+=nhom('dang1','Chờ người làm thay trả lời',dang.map(y=>theYC(y,'dang')),'Người được nhờ bấm đồng ý thì việc tự chuyển: có quản lý duyệt sẵn thì xong luôn, shipper tự nhờ thì sang Cần xử lý để bạn duyệt.')+nhom('dang2','Bỏ ca · đang hỏi lại',boD.map(x=>theBo(x,'dang')),'')+nhom('dang3','Chấm muộn · đang hỏi lại',muD.map(x=>theMuon(x,'dang')),'');
    if(!dang.length&&!boD.length&&!muD.length)h+=`<div class="lcK" style="align-items:center;padding:22px"><div class="lcSub">Không có việc đang xử lý.</div></div>`}
  else{h+=`<div class="lcSub" style="padding:0 4px">Việc đã xử lý trong 30 ngày gần nhất. Việc không dính KPI / phạt: bấm <b>Sửa</b> là mở lại. Việc có trừ KPI hoặc phạt tiền: bấm <b>Xin mở lại</b>, kế toán đồng ý thì mới sửa được.</div>`;
    h+=nhom('x1','Xin nghỉ · đổi ca',xong.map(y=>theYC(y,'xong')),'')+nhom('x2','Bỏ ca',bx.map(b=>`<div class="lcIt"><div style="display:flex;gap:6px;align-items:center"><b style="font-size:13.5px;flex:1">${thuN(b.d)} · ${esc(ten(b.ma))} · bỏ ca</b></div><div style="display:flex;gap:6px;align-items:center"><span class="lcSub" style="flex:1;color:${b.q.kq==='tru'?'#A3231A':'#1F6B3F'}">${(b.q.kq==='tru'?['−'+b.q.diem+'đ KPI',b.q.phat?'phạt '+tien(+b.q.phat):'miễn phạt'].join(' · '):'Chấp nhận · không trừ')+(b.q.cho==='kt'?' · chờ kế toán → sếp':b.q.cho==='sep'?' · chờ sếp':'')} · ${lucChu(b.q.luc)}</span><button class="lcP" onclick="moQC('${b.ma}','${b.d}')">💬</button>${nutSua('bo',b.k,1,b.q.xinMo)}</div>${veXM('bo',b.k,b.q.xinMo)}</div>`),'');
    const mq=L().muon||{},mx=Object.keys(mq).filter(k=>mq[k].kq!=='hoi'&&String(mq[k].luc).slice(0,10)>=tu30);
    h+=nhom('x3','Chấm muộn',mx.map(k=>{const [ma,d]=k.split('|'),q=mq[k];return `<div class="lcIt"><div style="display:flex;gap:6px;align-items:center"><span style="font-size:13.5px;flex:1"><b>${thuN(d)} · ${esc(ten(ma))}</b> · chấm muộn</span></div><div style="display:flex;gap:6px;align-items:center"><span class="lcSub" style="flex:1;color:${q.kq==='tru'?'#A3231A':'#1F6B3F'}">${q.kq==='tru'?'−0,5đ KPI Ý thức':'Không trừ'} · ${lucChu(q.luc)}</span><button class="lcP" onclick="moQC('${ma}','${d}')">💬</button>${nutSua('muon',k,1,q.xinMo)}</div>${veXM('muon',k,q.xinMo)}</div>`}),'');
    if(!xong.length&&!bx.length&&!mx.length)h+=`<div class="lcK" style="align-items:center;padding:22px"><div class="lcSub">Chưa có.</div></div>`}
  return h}
/* thực tế */
function ba(){const m0=D.homNay.slice(0,7),m1=thangTruoc(m0);return [thangTruoc(m1),m1,m0]}
function tongThang(m){const ds=NVs().map(n=>({n,s:soLieu(n.ma,m)}));const t=ds.reduce((a,x)=>({l:a.l+x.s.lich,d:a.d+x.s.dung,b:a.b+x.s.bo,th:a.th+x.s.them,m:a.m+x.s.muon,c:a.c+x.s.chua}),{l:0,d:0,b:0,th:0,m:0,c:0});t.pt=t.l-t.c>0?Math.round(t.d/(t.l-t.c)*100):100;return {ds,t}}
function bangTT(m,moNguoi){const {ds,t}=tongThang(m);
  return `<div class="lcK" style="gap:8px"><div style="display:flex;justify-content:space-between;align-items:center"><span class="lcT">${tenThang(m)} · tuân thủ lịch</span><b style="font-size:24px;color:${mauPT(t.pt)}">${t.pt}%</b></div>
  <div style="height:9px;border-radius:99px;background:#EADCC8;display:flex;overflow:hidden">${t.l?`<span style="width:${(t.d-t.m)/t.l*100}%;background:#4FB286"></span><span style="width:${t.m/t.l*100}%;background:#F2C14E"></span><span style="width:${t.b/t.l*100}%;background:#B42318"></span>`:''}</div>
  <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;text-align:center">${[[t.l,'ca theo lịch','#2B1A10'],[t.d,'làm đúng','#1F6B3F'],[t.m,'chấm muộn','#8A4B10'],[t.b,'bỏ ca','#B42318'],['+'+t.th,'làm thêm','#3E56A8']].map(([a,b,c])=>`<div><b style="font-size:16px;color:${c}">${a}</b><div style="font-size:10px;color:#7A6250;line-height:1.2">${b}</div></div>`).join('')}</div></div>
  <div class="lcK" style="padding:6px 10px"><table class="lcTb"><tr><th>Người</th><th>Lịch</th><th>Thực tế</th><th>Muộn</th><th>Bỏ ca</th><th style="text-align:right">Tuân thủ</th></tr>${ds.map(({n,s})=>`<tr onclick="${moNguoi(n.ma)}" style="cursor:pointer"><td><b>${esc(n.ten)}</b></td><td>${s.lich}</td><td>${s.dung}${s.them?` <span style="color:#3E56A8;font-size:10.5px;font-weight:700">+${s.them}</span>`:''}</td><td style="${s.muon?'color:#8A4B10;font-weight:800':'color:#C8B8A4'}">${s.muon||'–'}</td><td style="${s.bo?'color:#B42318;font-weight:800':'color:#C8B8A4'}">${s.bo||'–'}</td><td style="text-align:right;white-space:nowrap"><span style="display:inline-block;width:34px;height:6px;border-radius:3px;background:#EADCC8;vertical-align:middle;overflow:hidden"><span style="display:block;height:100%;width:${s.pt}%;background:${s.pt>=95?'#4FB286':s.pt>=85?'#F2C14E':'#B42318'}"></span></span> <b style="color:${mauPT(s.pt)}">${s.pt}%</b></td></tr>`).join('')}</table></div>
  <div class="lcSub" style="padding:0 4px">Chạm tên để xem từng ngày (giống màn Kết quả của người đó), chạm ngày để mở trao đổi.</div>`}
function bangSS(){const ms=ba(),T3=ms.map(tongThang);
  let h=`<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px">${T3.map((x,j)=>`<div class="lcK" style="padding:9px;gap:4px;align-items:center;text-align:center"><span class="lcSub" style="font-weight:700">${tenThang(ms[j])}</span><b style="font-size:20px;color:${mauPT(x.t.pt)}">${x.t.pt}%</b><span style="font-size:10.5px;color:#7A6250"><b style="color:#B42318">${x.t.b}</b> bỏ · <b style="color:#8A4B10">${x.t.m}</b> muộn</span></div>`).join('')}</div>`;
  const arr=(a,b)=>b>a?'<b style="color:#1F6B3F">↑</b>':b<a?'<b style="color:#B42318">↓</b>':'<span style="color:#B8A48C">→</span>';
  h+=`<div class="lcK" style="padding:6px 10px"><table class="lcTb"><tr><th>Người</th>${ms.map(m=>`<th>T${+m.slice(5)}</th>`).join('')}<th>Xu hướng</th></tr>${NVs().map(n=>{const s=ms.map(m=>soLieu(n.ma,m));return `<tr><td><b>${esc(ten(n.ma))}</b></td>${s.map(x=>`<td><b style="color:${mauPT(x.pt)}">${x.lich?x.pt+'%':'–'}</b>${x.bo||x.muon?`<div style="font-size:10px;line-height:1.2">${x.bo?`<span style="color:#B42318">${x.bo} bỏ</span>`:''}${x.bo&&x.muon?' · ':''}${x.muon?`<span style="color:#8A4B10">${x.muon} muộn</span>`:''}</div>`:''}</td>`).join('')}<td>${arr(s[0].pt,s[1].pt)} ${arr(s[1].pt,s[2].pt)}</td></tr>`}).join('')}<tr style="background:#F7F0E6"><td><b>Cả đội</b></td>${T3.map(x=>`<td><b>${x.t.pt}%</b></td>`).join('')}<td></td></tr></table></div>
  <div class="lcSub" style="padding:0 4px">Tỷ lệ tuân thủ = ca làm đúng lịch ÷ ca theo lịch (không tính ca còn trong 3 ngày chưa chấm). Mũi tên: so tháng trước → tháng sau.</div>`;
  return h}
function oTT(){const ms=ba();if(st.m!=='ss'&&ms.indexOf(st.m)<0)st.m=ms[2];
  return `<div style="display:flex;gap:5px;flex-wrap:wrap">${ms.map(m=>`<button class="lcP${st.m===m?' on':''}" onclick="LC.thang('${m}')">${tenThang(m)}</button>`).join('')}<button class="lcP${st.m==='ss'?' on':''}" onclick="LC.thang('ss')">So sánh 3 tháng</button></div>`+(st.m==='ss'?bangSS():bangTT(st.m,ma=>`LC.nguoi('${ma}','${st.m}')`))}
/* ---------- trừ KPI / phạt đưa vào bảng tháng ---------- */
function truThang(ma,m){const o={kp:[],phatA:0,phatP:0,ds:[]};if(!D.lichCa)return o;const qd=L().boCa||{},mq=L().muon||{};
  Object.keys(qd).forEach(k=>{const [a,d]=k.split('|'),q=qd[k];if(a!==ma||d.slice(0,7)!==m||(q.kq!=='tru'&&q.kq!=='chap'))return;const v=caCua(dauTuan(d),ma,iCua(d)),x=v?ttNgay(ma,d,v):'';if(x!=='bo'&&x!=='khac')return;
    if(+q.diem)o.kp.push({thang:m,tieuChi:'Ý thức',diem:-q.diem,ghiChu:'Bỏ ca '+dm(d)+(q.ly?' · '+q.ly:''),ngay:'',nguon:'Lịch ca'});
    const t=+q.phat||0;if(q.cho)o.phatP+=t;else o.phatA+=t;if(t||q.cho)o.ds.push({ngay:d,tien:t,cho:q.cho||''})});
  Object.keys(mq).forEach(k=>{const [a,d]=k.split('|');if(a!==ma||d.slice(0,7)!==m||mq[k].kq!=='tru')return;const v=caCua(dauTuan(d),ma,iCua(d));if(!v||!v.split('').some(c=>tt(ma,d,c)==='muon'))return;o.kp.push({thang:m,tieuChi:'Ý thức',diem:-0.5,ghiChu:'Chấm công muộn ngày '+dm(d),ngay:'',nguon:'Lịch ca'})});
  L().yc.forEach(y=>{if(y.ma===ma&&y.tru&&y.tt==='ok'&&String(y.ngay).slice(0,7)===m)o.kp.push({thang:m,tieuChi:'Ý thức',diem:-1,ghiChu:'Xin nghỉ sát giờ '+dm(y.ngay),ngay:'',nguon:'Lịch ca'})});
  return o}
function choDuyet(cho){const qd=L().boCa||{};return Object.keys(qd).filter(k=>qd[k].cho===cho&&(qd[k].kq==='tru'||qd[k].kq==='chap')).map(k=>({k,ma:k.split('|')[0],d:k.split('|')[1],q:qd[k]})).sort((a,b)=>a.d<b.d?-1:1)}
function theDuyet(x,vai){const q=x.q,cu=st.kt[x.k]||{};return `<div class="lcIt" style="background:#FFFBF5;border:1.5px solid #E8D9C5;border-radius:12px;margin-bottom:6px"><div style="display:flex;gap:6px;align-items:center"><b style="font-size:13.5px;flex:1">${thuN(x.d)} · ${esc(tenDu(x.ma))} · bỏ ca</b><span class="lcS" style="color:#1E4E8C;background:#E3ECF8">${vai==='kt'?'chờ kế toán':'chờ sếp'}</span></div>
  <div style="font-size:12.5px;line-height:1.5">Quy chế: −5đ KPI · phạt 200.000đ<br>Quản lý đề xuất: <b>${+q.diem?'−'+q.diem+'đ KPI':'không trừ KPI'} · ${+q.phat?'phạt '+tien(+q.phat):'miễn phạt'}</b></div>${q.ly?`<div class="lcSub">📝 Lý do: ${esc(q.ly)}</div>`:''}${q.ktYK?`<div class="lcSub" style="color:#1E4E8C">Kế toán: ${esc(q.ktYK)}</div>`:''}
  ${vai==='kt'?`<input class="o-txt" style="min-height:38px;font-size:13px" placeholder="Ý kiến cho sếp (không bắt buộc)" value="${esc(cu.yk||'')}" oninput="LC.ktGhi('${x.k}',this.value)"><div style="display:flex;gap:6px"><button class="lcP" style="padding:6px 11px" onclick="moQC('${x.ma}','${x.d}')">💬</button><button class="lcB lcBp" style="flex:1;min-height:36px" onclick="LC.ktXN('${x.k}')">Xác nhận · gửi sếp</button></div>`
  :`<div style="display:flex;gap:5px;flex-wrap:wrap"><button class="lcP" style="padding:6px 11px" onclick="moQC('${x.ma}','${x.d}')">💬</button><button class="lcB lcBs" style="flex:1;min-height:36px;padding:0 6px" onclick="LC.sepQd('${x.k}','qc')">Giữ quy chế 200.000đ</button><button class="lcB lcBp" style="flex:1.2;min-height:36px;padding:0 6px" onclick="LC.sepQd('${x.k}','ql')">Theo quản lý${+q.phat?' '+tien(+q.phat):' · miễn'}</button></div><div style="display:flex;gap:6px;align-items:center"><input type="number" min="0" step="10000" class="o-txt" style="flex:1;min-height:36px" placeholder="Số khác (đồng)" value="${esc(cu.tien||'')}" oninput="LC.ktGhi('${x.k}',this.value,'tien')"><button class="lcB lcBs" style="min-height:36px" onclick="LC.sepQd('${x.k}','khac')">Chốt số khác</button></div>`}</div>`}
function dsXinMo(){const o=[],b=L().boCa||{},m=L().muon||{};L().yc.forEach(y=>{if(y.xinMo&&y.xinMo.tt==='cho')o.push({loai:'yc',k:y.id,ma:y.ma,d:y.ngay,xm:y.xinMo,mo:'Xin nghỉ ca '+y.ca+' đã duyệt'+(y.thay?' · '+ten(y.thay)+' làm thay':'')+' · trừ 1đ KPI (báo sát giờ)'})});
  Object.keys(b).forEach(k=>{const q=b[k];if(q.xinMo&&q.xinMo.tt==='cho')o.push({loai:'bo',k,ma:k.split('|')[0],d:k.split('|')[1],xm:q.xinMo,mo:'Bỏ ca · '+(+q.diem?'−'+q.diem+'đ KPI':'không trừ KPI')+' · '+(+q.phat?'phạt '+tien(+q.phat):'miễn phạt')})});
  Object.keys(m).forEach(k=>{const q=m[k];if(q.xinMo&&q.xinMo.tt==='cho')o.push({loai:'muon',k,ma:k.split('|')[0],d:k.split('|')[1],xm:q.xinMo,mo:'Chấm muộn · '+(q.kq==='tru'?'−0,5đ KPI':'không trừ')})});return o}
function ktViec(){if(!D.lichCa)return '';const ds=choDuyet('kt'),xm=dsXinMo();if(!ds.length&&!xm.length)return '';const tieu=(t,n,g)=>`<div style="display:flex;align-items:center;gap:6px;margin:2px 0 6px"><span style="width:5px;height:16px;border-radius:3px;background:#6A4BB0"></span><b style="font-size:13px">${t}</b><span style="font-size:11.5px;color:#7A6250">${n} việc · ${g}</span></div>`;
  return (xm.length?`<div>${tieu('Lịch ca · quản lý xin mở lại',xm.length,'liên quan KPI / phạt')}${xm.map(x=>`<div class="lcIt" style="background:#FFFBF5;border:1.5px solid #E8D9C5;border-radius:12px;margin-bottom:6px"><b style="font-size:13.5px">${thuN(x.d)} · ${esc(tenDu(x.ma))}</b><div style="font-size:12.5px">Đang chốt: ${esc(x.mo)}</div><div class="lcSub">📝 Quản lý muốn sửa vì: ${esc(x.xm.ly)}</div><input class="o-txt" style="min-height:36px;font-size:13px" placeholder="Ý kiến (khi không đồng ý)" oninput="LC.ktGhi('${x.k}',this.value)"><div style="display:flex;gap:6px"><button class="lcP" style="padding:6px 11px" onclick="moQC('${x.ma}','${x.d}')">💬</button><button class="lcB lcBs" style="flex:1;min-height:36px" onclick="LC.ktMo('${x.loai}','${x.k}',0)">Không đồng ý</button><button class="lcB lcBp" style="flex:1.2;min-height:36px" onclick="LC.ktMo('${x.loai}','${x.k}',1)">Đồng ý mở lại</button></div></div>`).join('')}</div>`:'')+(!ds.length?'':`<div style="display:flex;flex-direction:column;gap:0"><div style="display:flex;align-items:center;gap:6px;margin:2px 0 6px"><span style="width:5px;height:16px;border-radius:3px;background:#6A4BB0"></span><b style="font-size:13px">Bỏ ca · giảm / miễn phạt</b><span style="font-size:11.5px;color:#7A6250">${ds.length} việc · kế toán xác nhận rồi gửi sếp</span></div>${ds.map(x=>theDuyet(x,'kt')).join('')}</div>`)}
function viecKT(){if(!D.lichCa)return [];const V=[];
  choDuyet('kt').forEach(x=>{const q=x.q;V.push({k:'bo',id:x.k,ma:x.ma,ngay:x.d,luc:q.luc||x.d,t:'Bỏ ca · '+tenDu(x.ma)+' · '+thuN(x.d),s:'Quy chế −5đ KPI · phạt 200.000đ → quản lý đề xuất '+(+q.diem?'−'+q.diem+'đ KPI':'không trừ KPI')+', '+(+q.phat?'phạt '+tien(+q.phat):'miễn phạt')+(q.ly?' · "'+q.ly+'"':'')})});
  dsXinMo().forEach(x=>V.push({k:'xm',id:x.k,loai:x.loai,ma:x.ma,ngay:x.d,luc:x.xm.luc||x.d,t:'Xin mở lại · '+tenDu(x.ma)+' · '+thuN(x.d),s:'Đang chốt: '+x.mo+' · quản lý muốn sửa vì: "'+x.xm.ly+'"'}));
  return V}
function sepViec(){if(!D.lichCa)return '';const ds=choDuyet('sep');if(!ds.length)return '';return `<div style="display:flex;flex-direction:column"><div style="display:flex;align-items:center;gap:6px;margin:2px 0 6px"><span style="width:5px;height:16px;border-radius:3px;background:#6A4BB0"></span><b style="font-size:13px">Bỏ ca · phạt khác quy chế</b><span style="font-size:11.5px;color:#7A6250">${ds.length} việc</span></div>${ds.map(x=>theDuyet(x,'sep')).join('')}</div>`}
/* ---------- lãnh đạo / kế toán ---------- */
function homNgay(d){if(!D.lichCa)return '';const w=dauTuan(d),t=T(w),lt=lichTuanToi(w,toi());if(!lt&&!(laSua()&&t.chot))return '';const i=iCua(d),v=lt?lt.v(i):'',tn=t.chot&&tnCua(w,i)===toi();
  let h=`<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;font-size:12.5px;color:#5C3A22;background:#F7F0E6;border-radius:10px;padding:7px 10px"><span>🗓 ${lt&&!lt.chot?'Đã đăng ký':'Lịch đăng ký'}:</span>${v?v.split('').map(c=>`<span style="display:inline-flex;align-items:center;gap:4px">${nhoCa(c,16)} <b>${GIO[c]}</b></span>`).join(''):'<b>không có ca</b>'}${tn?'<span>· 🧹 trực nhật</span>':''}${lt&&!lt.chot?'<span style="color:#8C6A55">· chờ quản lý chốt</span>':''}</div>`;
  if(laSua()&&t.chot)h+=`<div style="display:flex;flex-direction:column"><div style="font-size:11.5px;color:#7A6250;font-weight:700;margin:2px 0 0">Cả đội ngày ${dm(d)}</div>${ngayNho(d)}</div>`;
  return h}
function ldNgay(d){if(!D.lichCa)return '';const w=dauTuan(d);if(!Object.keys(xepTu(w)).length)return '';return `<div style="border-top:1px solid #F0E4D4;margin-top:4px;padding-top:6px"><div style="font-size:12px;font-weight:700;color:#5C3A22">🗓 Lịch đăng ký ngày ${dm(d)}</div>${ngayNho(d)}${ghiBox(w)?'<div style="margin-top:6px">'+ghiBox(w)+'</div>':''}</div>`;}
function ngayNho(d){const w=dauTuan(d),i=iCua(d),by=nguoiNgay(w,i),tn=tnCua(w,i);
  const mk=(m0,c)=>{const p=m0[0]==='+',m=p?m0.slice(1):m0,k=p?'':tt(m,d,c),z=p?['#3E56A8','+thêm']:k==='da'?['#1F6B3F','✓']:k==='muon'?['#8A4B10','✓ muộn']:k==='bo'||k==='khac'?['#B42318','bỏ ca']:k==='chuaMuon'?['#A3231A','chưa chấm']:k==='chua'?['#9A8470','chưa chấm']:['',''];return `<span style="white-space:nowrap">${esc(ten(m))}${z[1]?` <span style="font-size:10.5px;color:${z[0]}">${z[1]}</span>`:''}</span>`};
  return ABC.map(c=>`<div style="display:flex;gap:8px;align-items:baseline;padding:5px 0;border-bottom:1px solid #F3EADF;font-size:13px;color:#2B1A10"><span style="display:inline-flex;align-items:center;gap:5px;width:66px;flex-shrink:0;font-size:12px;color:#5C3A22">${nhoCa(c,16)} ${GIO[c]}</span><span style="display:flex;flex-wrap:wrap;gap:2px 10px">${by[c].map(m=>mk(m,c)).join('')||'<span style="color:#B8A48C">—</span>'}</span></div>`).join('')+`<div style="font-size:11.5px;color:#7A6250;padding-top:5px">🧹 Trực nhật: ${tn?esc(ten(tn)):'—'}</div>`}
function ldTuan(d){if(!D.lichCa)return '';const w=dauTuan(d);if(!T(w).chot)return '';
  return `<section class="card" style="gap:0;padding:0;overflow:hidden"><button type="button" onclick="LC.ldMo('ldTuan')" style="display:flex;align-items:center;gap:8px;padding:11px 12px;border:0;background:transparent;font-family:inherit;color:#2B1A10;cursor:pointer;text-align:left;width:100%"><span style="flex:1"><b style="font-size:14px">Lịch đăng ký ca · tuần ${dm(w)}–${dm(cong(w,6))}</b><span style="display:block;font-size:11.5px;color:#7A6250">Ai làm ca nào từng ngày · trực nhật</span></span><span style="font-size:10px;color:#8C6A55;transform:rotate(${st.ldTuan?90:0}deg)">▶</span></button>${st.ldTuan?`<div style="padding:0 10px 12px;display:flex;flex-direction:column;gap:6px">${bangNguoi(w,xepTu(w),{tn:1})}</div>`:''}</section>`}
function nsLC(m){if(!D.lichCa)return '';return bangTT(m,ma=>`LD.nguoiLC('${ma}','${m}')`)}
function nsTom(m){if(!D.lichCa)return '';const t=tongThang(m).t;return `${t.pt}% làm đúng lịch · ${t.b} bỏ ca · ${t.m} chấm muộn · +${t.th} làm thêm`}
function kqNguoi(ma,m){st.m=m;return veKQ(ma,{ms:[m],chat:'ql'})}
/* ---------- trao đổi theo ngày: dòng sự kiện lịch ca ---------- */
function suKien(ma,s){if(!D.lichCa)return [];const out=[],w=dauTuan(s),i=iCua(s),t=T(w),v=caCua(w,ma,i),mau=['#C9BCEB','#F4F0FB','#4B3A8C'];
  const yc=L().yc.filter(y=>y.loai==='nghi'&&y.ngay===s&&(y.ma===ma||y.thay===ma||y.qlThay===ma||y.thayCu===ma));
  const goc=(((t.dk||{})[ma]||{}).c||[])[i];
  let lich=v;yc.forEach(y=>{if(y.ma===ma&&y.tt==='ok'&&!lich.includes(y.ca))lich=(lich+y.ca).split('').sort().join('');if(y.thay===ma&&y.tt==='ok')lich=lich.replace(y.ca,'')});
  if(t.chot&&(lich||goc)){out.push({_k:'su',loai:'lc',mau,luc:t.chot,tieu:'📅 LỊCH ĐÃ CHỐT',noi:lich?lich.split('').map(c=>'Ca '+c+' · '+GIO[c]).join('\n')+(tnCua(w,i)===ma?'\n🧹 Trực nhật':''):'Không có ca'+(goc&&goc!=='N'?' (đã đăng ký ca '+goc+')':'')})}
  yc.forEach(y=>{const toiXin=y.ma===ma;
    out.push({_k:'su',loai:'lc',mau:['#F0C98A','#FFF8EA','#8A4B10'],luc:y.luc,tieu:toiXin?'🙋 XIN NGHỈ CA '+y.ca:'🙋 '+ten(y.ma).toUpperCase()+' XIN NGHỈ CA '+y.ca,noi:esc(y.nho?'Nhờ '+ten(y.nho)+' làm thay':(y.tuQL?'Không cần người thay':'Chưa có người thay · nhờ quản lý xếp'))+(y.ly?'\nLý do: '+esc(y.ly):'')+(y.bu&&y.bu.ngay?'\nXin làm bù: ca '+y.bu.ca+' '+thuN(y.bu.ngay):'')});
    if(y.thayLuc&&(y.thayCu||y.thay))out.push({_k:'su',loai:'lc',mau:y.thayTT==='tu'?['#F2B8B0','#FFF6F4','#A3231A']:['#A8D5B8','#F3FAF5','#1F6B3F'],luc:y.thayLuc,tieu:y.thayTT==='tu'?'✕ '+ten(y.thayCu).toUpperCase()+' KHÔNG NHẬN':'✓ '+ten(y.thay).toUpperCase()+' ĐỒNG Ý LÀM THAY',noi:'Ca '+y.ca+' '+thuN(y.ngay)});
    if(y.qlLuc)out.push({_k:'su',loai:'lc',mau:y.tt==='tu'?['#F2B8B0','#FFF6F4','#A3231A']:['#5A86C2','#EEF4FC','#1E4E8C'],luc:y.qlLuc,tieu:y.tuQL?'✓ QUẢN LÝ TỰ XÁC NHẬN':y.tt==='tu'?'✕ QUẢN LÝ KHÔNG DUYỆT':y.tt==='dang'?'QUẢN LÝ ĐANG XẾP NGƯỜI THAY':'✓ QUẢN LÝ DUYỆT',noi:(y.tt==='tu'?'Giữ nguyên lịch Ca '+y.ca:y.tt==='dang'?'Đã nhờ '+ten(y.qlThay)+' làm thay · chờ trả lời':y.thay?'Ca '+y.ca+' chuyển cho '+ten(y.thay)+(y.tru?'\nBáo sát giờ: trừ 1 điểm KPI Ý thức':''):'Nghỉ ca '+y.ca+', không cần người thay'+(y.tru?'\nBáo sát giờ: trừ 1 điểm KPI Ý thức':''))+(y.bu&&y.bu.ngay&&y.tt!=='tu'?(y.buTu?'\nKhông đồng ý làm bù ca '+y.bu.ca+' '+thuN(y.bu.ngay):'\nĐồng ý làm bù ca '+y.bu.ca+' '+thuN(y.bu.ngay)):'')})});
  const q=(L().boCa||{})[ma+'|'+s],k=v?ttNgay(ma,s,v):'';
  if(k==='bo'||k==='khac'||q){out.push({_k:'su',loai:'lc',mau:['#F2B8B0','#FFF6F4','#A3231A'],luc:(q&&q.phatLuc)||s+' 23:59',tieu:'🤖 HỆ THỐNG: BỎ CA',noi:rows(ma,s).some(laNghi)?'Có lịch ca '+v+' nhưng chấm Nghỉ':k==='khac'?'Có lịch ca '+v+' nhưng chấm ca '+lam(ma,s)+', không xin đổi':'Có lịch ca '+v+' nhưng không chấm công'});
    if(q&&q.kq!=='hoi')out.push({_k:'su',loai:'lc',mau:q.kq==='tru'?['#F2B8B0','#FFF6F4','#A3231A']:['#A8D5B8','#F3FAF5','#1F6B3F'],luc:q.luc,tieu:'QUẢN LÝ QUYẾT BỎ CA',noi:(+q.diem?'Trừ '+q.diem+' điểm KPI Ý thức':'Không trừ KPI')+' · '+(+q.phat?'phạt '+tien(+q.phat):'miễn phạt')+(q.ly?'\nLý do: '+esc(q.ly):'')+(q.cho==='kt'?'\nChờ kế toán xác nhận → sếp quyết':q.cho==='sep'?'\nKế toán đã xác nhận'+(q.ktYK?': '+esc(q.ktYK):'')+' · chờ sếp quyết':'')})}
  const qm=(L().muon||{})[ma+'|'+s];if(v&&v.split('').some(c=>tt(ma,s,c)==='muon')){const g=rows(ma,s).map(r=>String(r.taoLuc||s)).sort()[0]||s;out.push({_k:'su',loai:'lc',mau:['#F0C98A','#FFF8EA','#8A4B10'],luc:g,tieu:'🤖 HỆ THỐNG: CHẤM MUỘN',noi:'Chấm công sau '+tre(s,g.slice(0,10))+' ngày (hạn 3 ngày)'});
    if(qm&&qm.kq!=='hoi')out.push({_k:'su',loai:'lc',mau:qm.kq==='tru'?['#F2B8B0','#FFF6F4','#A3231A']:['#A8D5B8','#F3FAF5','#1F6B3F'],luc:qm.luc,tieu:'QUẢN LÝ QUYẾT CHẤM MUỘN',noi:qm.kq==='tru'?'Trừ 0,5 điểm KPI Ý thức':'Không trừ'})}
  if(q&&q.sepLuc)out.push({_k:'su',loai:'lc',mau:['#5A86C2','#EEF4FC','#1E4E8C'],luc:q.sepLuc,tieu:'SẾP QUYẾT BỎ CA',noi:+q.phat?'Phạt '+tien(+q.phat):'Miễn phạt'});
  return out}
function tagNgay(ma,s){if(!D.lichCa||s>=D.homNay)return '';const w=dauTuan(s),v=caCua(w,ma,iCua(s));if(!v)return '';const k=ttNgay(ma,s,v);if(k!=='bo'&&k!=='khac')return '';const q=(L().boCa||{})[ma+'|'+s];if(q&&q.kq==='chap')return '';
  return `<div style="display:flex;flex-wrap:wrap;gap:5px;align-items:center"><span class="lcS" style="color:#fff;background:#B42318">Bỏ ca ${v}</span><span style="font-size:11.5px;color:#A3231A">${q&&q.kq==='tru'?'trừ '+q.diem+'đ KPI · '+(+q.phat?'phạt '+tien(+q.phat):'miễn phạt'):'chờ quản lý xét'}</span></div>`}
/* ---------- sao chép / ảnh ---------- */
function vanBan(w){const xp=xepTu(w),tn=T(w).tn||[];return 'LỊCH LÀM TUẦN '+dm(w)+'–'+dm(cong(w,6))+'\n'+TH.map((t,i)=>{const by={A:[],B:[],C:[]};Object.keys(xp).forEach(m=>(xp[m][i]||'').split('').forEach(c=>by[c].push(ten(m))));return '\n'+t+' '+dm(cong(w,i))+'\n'+ABC.map(c=>'  Ca '+c+' ('+GIO[c]+'): '+(by[c].join(', ')||'—')).join('\n')+(tn[i]?'\n  Trực nhật: '+ten(tn[i]):'')}).join('\n')}
function veAnh(w){const xp=xepTu(w),tn=T(w).tn||[],ds=NVs().filter(n=>(xp[n.ma]||[]).join('')),cv=document.createElement('canvas'),s=2,W=820,rh=46,top=104,coTN=tn.some(Boolean),H=top+ds.length*rh+(coTN?rh:0)+48;cv.width=W*s;cv.height=H*s;const g=cv.getContext('2d');g.scale(s,s);
  const F=(w_,z)=>w_+' '+z+'px "Be Vietnam Pro",sans-serif',x0=140,cw=(W-x0)/7;
  g.fillStyle='#FFFBF5';g.fillRect(0,0,W,H);g.fillStyle='#3E2216';g.fillRect(0,0,W,52);g.fillStyle='#fff';g.font=F(800,21);g.textBaseline='middle';g.fillText('LỊCH LÀM TUẦN '+dm(w)+' – '+dm(cong(w,6)),18,27);
  g.fillStyle='#F1E6D7';g.fillRect(0,52,W,top-52);
  TH.forEach((t,i)=>{g.textAlign='center';g.fillStyle=i===6?'#B42318':'#2B1A10';g.font=F(800,15);g.fillText(t,x0+cw*i+cw/2,70);g.fillStyle='#7A6250';g.font=F(600,12);g.fillText(dm(cong(w,i)),x0+cw*i+cw/2,90)});
  const rr=(x,y,ww,hh,r)=>{g.beginPath();if(g.roundRect)g.roundRect(x,y,ww,hh,r);else g.rect(x,y,ww,hh);g.fill()};
  ds.forEach((n,r)=>{const y=top+r*rh;g.fillStyle=r%2?'#FBF6EE':'#FFFBF5';g.fillRect(0,y,W,rh);g.textAlign='left';g.fillStyle='#2B1A10';g.font=F(700,15);g.fillText(ten(n.ma),16,y+rh/2);
    const v=xp[n.ma]||[];for(let i=0;i<7;i++){const cs=(v[i]||'').split('').filter(Boolean),bh=(rh-10-(cs.length-1)*3)/Math.max(1,cs.length);cs.forEach((c,k)=>{const by=y+5+k*(bh+3);g.fillStyle=MAU[c][0];rr(x0+cw*i+6,by,cw-12,bh,5);g.fillStyle=MAU[c][1];g.textAlign='center';g.font=F(800,cs.length>2?10:12);g.fillText(c,x0+cw*i+cw/2,by+bh/2+.5)})}});
  if(coTN){const y=top+ds.length*rh;g.fillStyle='#F1E6D7';g.fillRect(0,y,W,rh);g.textAlign='left';g.fillStyle='#5C3A22';g.font=F(700,14);g.fillText('Trực nhật',16,y+rh/2);tn.forEach((m,i)=>{if(!m)return;g.textAlign='center';g.fillStyle='#2B1A10';g.font=F(700,13);g.fillText(ten(m),x0+cw*i+cw/2,y+rh/2)})}
  const yEnd=top+ds.length*rh+(coTN?rh:0);g.strokeStyle='#D9C4A8';g.lineWidth=1;
  for(let i=0;i<=7;i++){const x=Math.round(x0+cw*i)+.5;g.beginPath();g.moveTo(x,52);g.lineTo(x,yEnd);g.stroke()}
  for(let r=0;r<=ds.length+(coTN?1:0);r++){const y=top+r*rh+.5;g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}
  g.strokeRect(.5,52.5,W-1,yEnd-52);
  g.textAlign='left';g.font=F(600,12.5);let lx=16;const ly=H-22;ABC.forEach(c=>{g.fillStyle=MAU[c][0];rr(lx,ly-7,16,14,3);g.fillStyle='#5C3A22';g.fillText('Ca '+c+' '+GIO[c],lx+22,ly);lx+=120});g.fillText('· ô trống = nghỉ',lx,ly);
  return cv.toDataURL('image/png')}
function giaLap(){if(typeof demoVai!=='function')return '';const g=L().giaLap||'';return `<div style="border:1.5px dashed #C9AE8C;border-radius:12px;padding:8px 10px;display:flex;flex-direction:column;gap:6px"><span class="lcSub"><b>Bản thử · giả lập thời gian tuần sau</b> (app thật tự đổi theo ngày)</span><div style="display:flex;gap:5px;flex-wrap:wrap">${[['truoc','T2–T4: chưa mở'],['mo','T5–T6: đang mở'],['dong','T7: quản lý xếp']].map(([k,t])=>`<button class="lcP${(g||pha())===k&&!T(tSau()).chot?' on':''}" onclick="LC.gl('${k}')">${t}</button>`).join('')}</div></div>`}
/* ---------- khung & điều khiển ---------- */
function ve(){const ld=typeof LD!=='undefined'&&LD.laLD&&LD.laLD()&&$('tabLD')&&!$('tabLD').classList.contains('an');
  if(ld)LD.ve();else{if(typeof tab!=='undefined'&&tab==='duyet'&&typeof DY!=='undefined'&&DY.cc==='lich'&&typeof veDuyet==='function')veDuyet();
  if(typeof tab!=='undefined'&&tab==='lich'&&LICH_LAM&&$('noiLich'))$('noiLich').innerHTML=segLich()+veSP();
  if(typeof tab!=='undefined'&&tab==='nha'&&typeof veHienTai==='function'&&!st.sheet)try{veHienTai()}catch(e){}}
  const wk=$('lcWk');if(wk&&st.wkIdx>=0)wk.scrollLeft=st.wkIdx*wk.clientWidth;
  const sh=$('lcSh');if(st.sheet){const k=st.sheet.k,html=k==='xin'?veXin():k==='o'?veO1():k==='tn'?veTN():k==='kq'?`<div style="display:flex;justify-content:flex-end"><button class="lcP" onclick="LC.dong()">✕</button></div>`+veKQ(st.sheet.ma,{ms:[st.sheet.m],chat:'ql'}):k==='anh'?`<div style="display:flex;justify-content:space-between;align-items:center"><span class="lcT">Ảnh lịch tuần</span><button class="lcP" onclick="LC.dong()">✕</button></div><img src="${st.sheet.src}" alt="Lịch làm tuần" style="width:100%;border-radius:10px;border:1px solid #E8D9C5"><div class="lcSub">Điện thoại: nhấn giữ ảnh → Lưu / Chia sẻ Zalo. Máy tính: bấm Tải về rồi in.</div><a class="lcB lcBp" style="display:flex;align-items:center;justify-content:center;text-decoration:none" href="${st.sheet.src}" download="lich-lam-${st.sheet.w}.png">Tải ảnh về</a>`:'';
    if(!sh){const e=document.createElement('div');e.id='lcSh';e.onclick=ev=>{if(ev.target===e)LC.dong()};document.body.appendChild(e)}$('lcSh').innerHTML='<div>'+html+'</div>'}else if(sh)sh.remove()}
function capXep(w){const t=L().tuan[w]=L().tuan[w]||{};if(!t.xep)t.xep=JSON.parse(JSON.stringify(xepTu(w)));return t.xep}
function apDoi(y,ok){const w=dauTuan(y.ngay),i=iCua(y.ngay),xp=capXep(w),z=['','','','','','',''];const a=xp[y.ma]=xp[y.ma]||z.slice();
  if(y.bu&&y.bu.ngay&&!y.buTu){const j=iCua(y.bu.ngay);const them=(s,c)=>(s||'').includes(c)?s:((s||'')+c).split('').sort().join(''),bo=(s,c)=>(s||'').replace(c,'');a[j]=ok?them(a[j],y.bu.ca):bo(a[j],y.bu.ca)}
  if(ok){a[i]=(a[i]||'').replace(y.ca,'');if(y.thay){const b=xp[y.thay]=xp[y.thay]||z.slice();if(!(b[i]||'').includes(y.ca))b[i]=((b[i]||'')+y.ca).split('').sort().join('')}}
  else{if(!(a[i]||'').includes(y.ca))a[i]=((a[i]||'')+y.ca).split('').sort().join('');if(y.thay){const b=xp[y.thay]||z.slice();b[i]=(b[i]||'').replace(y.ca,'')}}}
const API={homNgay,theHome,veSP,ve,veO,soCho,truThang,ktViec,viecKT,sepViec,ldNgay,ldTuan,nsLC,nsTom,kqNguoi,suKien,tagNgay,
  moLich(){LICH_LAM=true;st.tab=nhoToi().length?'nay':(pha()==='mo'&&!(T(tSau()).dk||{})[toi()]?'sau':'nay');chuyenTab('lich')},
  mo(){if(typeof moCC==='function'&&laSua())return moCC('lich');st.ldTuan=true;ve()},
  tab(k){st.tab=k;st.xemKQ=false;ve()},qt(k){st.qt=k;st.mo='';ve()},thang(m){st.m=m;ve()},xem(k){st.xem=k;ve()},yl(k){st.yl=k;st.mo='';ve()},nhom(k){st.nhom[k]=st.nhom[k]===false;ve()},
  ldMo(k){st[k]=!st[k];ve()},xemKQ(b){st.xemKQ=!!b;ve()},
  homNay(){st.ngay=D.homNay;st.thangN=D.homNay.slice(0,7);ve()},
  ngay(d){st.ngay=d;ve()},
  cuon(el){clearTimeout(st.tc);st.tc=setTimeout(()=>{if(!el.isConnected||!el.clientWidth)return;const k=Math.round(el.scrollLeft/el.clientWidth);if(k===st.wkIdx)return;const ws=tuanThang(st.thangN);if(ws[k]){st.ngay=ngayTrong(ws[k],st.thangN);ve()}},120)},
  tuan(n){const m=st.thangN,ws=tuanThang(m),k=ws.indexOf(dauTuan(st.ngay))+n;if(k>=0&&k<ws.length){st.ngay=ngayTrong(ws[k],m);return ve()}
    const [y,mo]=m.split('-').map(Number),m2=new Date(Date.UTC(y,mo-1+n,1)).toISOString().slice(0,7),ws2=tuanThang(m2),w0=dauTuan(st.ngay);let w=n>0?ws2.find(x=>x>w0):ws2.slice().reverse().find(x=>x<w0);if(!w)w=n>0?ws2[0]:ws2[ws2.length-1];
    if(!L().tuan[w])return baoNhanh(n>0?'Chưa có lịch tuần sau':'Không còn lịch cũ hơn');st.thangN=m2;st.ngay=ngayTrong(w,m2);ve()},
  sw(e,k){const x=(e.changedTouches||e.touches||[{}])[0].clientX||0;if(!k){st.tx=x;return}const dx=x-st.tx;if(Math.abs(dx)>50)API.tuan(dx<0?1:-1)},
  dk(i,k){let v=st.dk.c[i]||'';if(k==='N')v=v==='N'?'':'N';else{v=v.replace('N','');v=v.includes(k)?v.replace(k,''):(v+k).split('').sort().join('')}st.dk.c[i]=v;ve()},
  dkGhi(v){st.dk.ghi=v},dkSua(){const w=tSau(),dk=(T(w).dk||{})[toi()];st.dk={w,c:dk.c.slice(),ghi:dk.ghi||'',sua:true};ve()},dkHuy(){st.dk=null;ve()},
  dkGui(){const w=tSau(),c=st.dk.c.slice(),g=st.dk.ghi;goi('lcLuuDK',[w,c,g],()=>{const t=L().tuan[w]=L().tuan[w]||{};(t.dk=t.dk||{})[toi()]={c,ghi:g,luc:lucMay()};st.dk=null},'Đã gửi đăng ký')},
  dkbs(){goi('lcXin',[{loai:'dkbs',tuan:tSau()}],()=>L().yc.push({id:'tam'+Date.now(),loai:'dkbs',ma:toi(),tuan:tSau(),ngay:tSau(),ly:'Xin đăng ký bổ sung tuần '+dm(tSau()),luc:lucMay(),tt:'cho'}),'Đã gửi quản lý')},
  xin(d){const v=caCua(dauTuan(d),toi(),iCua(d));st.sheet={k:'xin',d,cas:v?[v[0]]:[],thay:'',ly:'',coBu:false,bus:[]};ve()},
  caT(c){const x=st.sheet,a=x.cas||[];x.cas=a.includes(c)?a.filter(z=>z!==c):a.concat(c).sort();if((x.bus||[]).length>Math.max(1,x.cas.length))x.bus=x.bus.slice(0,Math.max(1,x.cas.length));ve()},
  buT(d,c){const x=st.sheet,a=x.bus||[],i=a.findIndex(b=>b.ngay===d&&b.ca===c),toiDa=Math.max(1,(x.cas||[]).length);if(i>=0)a.splice(i,1);else{if(a.length>=toiDa)a.shift();a.push({ngay:d,ca:c})}x.bus=a;ve()},
  nhoKhac(id){const y=L().yc.find(z=>z.id===id);st.sheet={k:'xin',d:y.ngay,cas:[y.ca],thay:'',ly:y.ly,id,coBu:!!(y.bu&&y.bu.ngay),bus:y.bu&&y.bu.ngay?[y.bu]:[]};ve()},
  daBiet(id){goi('lcDaBiet',[id],()=>{L().yc.find(z=>z.id===id).daBiet=true})},
  xs(k,v,im){st.sheet[k]=v;if(!im)ve()},dong(){st.sheet=null;ve()},
  xinGui(){const x=st.sheet,cas=x.cas||[];if(!cas.length)return baoNhanh('Chọn ca xin nghỉ');if(x.coBu&&!(x.bus||[]).length)return baoNhanh('Chọn ca làm bù, hoặc bỏ tích "làm bù"');if(!x.thay)return baoNhanh(laSua()?'Chọn người làm thay, hoặc "Không cần người thay"':'Chọn người làm thay, hoặc "Chưa tìm được"');if(!String(x.ly||'').trim())return baoNhanh('Ghi lý do');
    const th=x.thay==='-'?'':x.thay,ql=laSua(),bus=x.coBu?(x.bus||[]):[],ds=cas.map((c,i)=>({ca:c,bu:bus[i]||null})),o={loai:'nghi',ngay:x.d,ds,thay:th,ly:x.ly,id:x.id||'',tuQL:ql};
    goi('lcXin',[o],()=>{ds.forEach((d,k)=>{let y=k===0&&x.id&&L().yc.find(z=>z.id===x.id);if(!y){y={id:'tam'+Date.now()+k,ma:toi()};L().yc.push(y)}Object.assign(y,{loai:'nghi',ngay:x.d,ca:d.ca,bu:d.bu,buTu:0,thay:th,nho:th,thayCu:'',ly:x.ly,luc:lucMay(),thayTT:th?'cho':'',tt:th?'cho_thay':(ql?'ok':'cho'),tuQL:ql,daBiet:false,khongThay:ql&&!th});if(ql&&!th){y.qlLuc=lucMay();apDoi(y,1)}});st.sheet=null},th?'Đã gửi · chờ '+ten(th)+' đồng ý':ql?'Đã xác nhận nghỉ · lịch đã cập nhật':'Đã gửi quản lý')},
  thay(id,ok,demo){const y=L().yc.find(z=>z.id===id),ai=demo||toi();goi('lcTraLoiThay',[id,!!ok,demo||''],()=>{y.thayLuc=lucMay();
      if(y.tt==='dang'){if(ok){y.thay=ai;y.thayTT='ok';y.tt='ok';apDoi(y,1)}else{y.thayTT='tu';y.thayCu=ai;y.thay='';y.qlThay='';y.tt='cho'}}
      else if(ok){y.thay=ai;y.thayTT='ok';if(y.tuQL){y.tt='ok';y.qlLuc=lucMay();apDoi(y,1)}else y.tt='cho'}
      else{y.thayTT='tu';y.thayCu=ai;y.thay='';y.tt='cho';y.daBiet=false}},
    ok?(demo?'Đã giả lập: '+ten(ai)+' đồng ý':'Đã đồng ý làm thay'):(demo?'Đã giả lập: '+ten(ai)+' không nhận':'Đã báo không nhận'))},
  moYC(id){st.mo=id;st.qd={chon:'',ma:'',tru:false,diem:'5',phat:'200000'};ve()},
  qd(k,v,im){st.qd[k]=v;if(!im)ve()},
  duyetXong(id){const y=L().yc.find(z=>z.id===id),q=st.qd||{},cb=!!(y.bu&&y.bu.ngay),bo=cb?{buOk:q.bu}:{};
    if(cb&&q.bu!==1&&q.bu!==0)return baoNhanh('Chọn có cho làm bù hay không');
    if(y.thay&&y.thayTT==='ok')return API.duyet(id,'ok',Object.assign({tru:q.tru},bo));
    if(!q.chon)return baoNhanh('Chọn: không cần người thay, hoặc xếp người thay');
    if(q.chon==='khong')return API.duyet(id,'ok',Object.assign({khongThay:1,tru:q.tru},bo));
    if(!q.ma)return baoNhanh('Chọn người làm thay');
    if(q.ma===toi())return API.duyet(id,'ok',Object.assign({thay:q.ma,tru:q.tru},bo));
    goi('lcDuyet',[id,'dang',Object.assign({thay:q.ma,tru:q.tru},bo)],()=>{y.tt='dang';y.qlThay=q.ma;y.qlLuc=lucMay();y.tru=q.tru?1:0;if(cb)y.buTu=q.bu?0:1;st.mo=''},'Đã gửi '+ten(q.ma)+' · chờ trả lời')},
  duyet(id,kq,o){o=o||{};const y=L().yc.find(z=>z.id===id);goi('lcDuyet',[id,kq,o],()=>{y.tt=kq;y.qlLuc=lucMay();if(o.buOk!==undefined&&y.bu)y.buTu=o.buOk?0:1;if(o.tru)y.tru=1;if(o.khongThay){y.khongThay=1;y.thay=''}if(o.thay){y.thay=o.thay;y.thayTT='ok'}
      if(kq==='ok'&&y.loai==='nghi')apDoi(y,1);if(kq==='ok'&&y.loai==='dkbs'){const t=L().tuan[y.tuan]=L().tuan[y.tuan]||{};(t.mo=t.mo||{})[y.ma]=true}st.mo=''},kq==='ok'?'Đã duyệt · lịch đã cập nhật':'Đã từ chối')},
  doiNguoi(id){const y=L().yc.find(z=>z.id===id);goi('lcDuyet',[id,'cho',{}],()=>{y.tt='cho';y.qlThay='';st.yl='cho';st.mo=id;st.qd={chon:'xep',ma:''}})},
  suaYC(id){const y=L().yc.find(z=>z.id===id);goi('lcSuaYC',[id],()=>{if(y.tt==='ok'&&y.loai==='nghi')apDoi(y,0);y.tt='cho';y.qlLuc='';if(y.khongThay){y.khongThay=0}st.yl='cho';st.mo=''},'Đã mở lại · quyết định lại ở Cần xử lý')},
  hoiBo(key){const [ma,d]=key.split('|');goi('lcBoCa',[key,{kq:'hoi'}],()=>{(L().boCa=L().boCa||{})[key]={kq:'hoi',luc:lucMay()}},'Đã chuyển sang Đang xử lý');setTimeout(()=>moQC(ma,d),50)},
  boChot(key){const q=st.qd||{},diem=q.diem==='khac'?+q.diemK||0:+q.diem,phat=q.phat==='khac'?+q.phatK||0:+q.phat,kq=diem||phat?'tru':'chap',ly=String(q.ly||'').trim(),khac=phat!==200000;
    if((khac||diem!==5)&&!ly)return baoNhanh('Ghi lý do giảm / miễn');
    goi('lcBoCa',[key,{kq,diem,phat,ly,cho:khac?'kt':''}],()=>{(L().boCa=L().boCa||{})[key]={kq,diem,phat,ly,cho:khac?'kt':'',luc:lucMay()};st.mo=''},khac?'Đã chốt · gửi kế toán xác nhận, rồi sếp quyết':'Đã chốt · báo nhân viên')},
  bo(key,kq){goi('lcBoCa',[key,{kq:''}],()=>{delete (L().boCa||{})[key];st.yl='cho'},'Đã mở lại để quyết')},
  muonQd(key,kq){const [ma,d]=key.split('|');goi('lcMuon',[key,{kq}],()=>{const q=L().muon=L().muon||{};if(!kq)delete q[key];else q[key]={kq,luc:lucMay()}},kq==='tru'?'Đã trừ 0,5đ KPI Ý thức':kq==='mien'?'Đã chốt không trừ':kq==='hoi'?'Đã chuyển sang Đang xử lý':'Đã mở lại để quyết');if(kq==='hoi')setTimeout(()=>moQC(ma,d),50)},
  xinMo(loai,k){st.xm=k?{loai,k,ly:''}:null;ve()},xmGhi(v){st.xm.ly=v},
  xmGui(){const x=st.xm,ly=String(x.ly||'').trim();if(!ly)return baoNhanh('Ghi lý do muốn sửa');const xm={ly,luc:lucMay(),tt:'cho'};
    goi('lcXinMo',[x.loai,x.k,ly],()=>{if(x.loai==='yc')L().yc.find(y=>y.id===x.k).xinMo=xm;else (x.loai==='bo'?L().boCa:L().muon)[x.k].xinMo=xm;st.xm=null},'Đã gửi kế toán')},
  ktMo(loai,k,ok){const yk=(st.kt[k]||{}).yk||'';goi('lcKTMo',[loai,k,!!ok,yk],()=>{if(loai==='yc'){const y=L().yc.find(z=>z.id===k);if(ok){if(y.tt==='ok'&&y.loai==='nghi')apDoi(y,0);y.tt='cho';y.tru=0;y.qlLuc='';delete y.xinMo}else y.xinMo=Object.assign(y.xinMo,{tt:'tu',yk})}
      else{const M=loai==='bo'?L().boCa:L().muon;if(ok)delete M[k];else M[k].xinMo=Object.assign(M[k].xinMo,{tt:'tu',yk})}},ok?'Đã mở lại · quản lý quyết lại':'Đã báo quản lý')},
  ktGhi(k,v,f){st.kt[k]=st.kt[k]||{};st.kt[k][f||'yk']=v},
  ktXN(k){const yk=(st.kt[k]||{}).yk||'';goi('lcKT',[k,yk],()=>{const q=L().boCa[k];q.cho='sep';q.ktYK=yk;q.ktLuc=lucMay()},'Đã xác nhận · gửi sếp')},
  sepQd(k,kq){const q=L().boCa[k],t=kq==='qc'?200000:kq==='ql'?+q.phat||0:+((st.kt[k]||{}).tien);if(kq==='khac'&&!(t>=0&&String((st.kt[k]||{}).tien||'')!==''))return baoNhanh('Nhập số tiền');goi('lcSep',[k,kq,t],()=>{q.cho='';q.phat=t;q.sepKq=kq;q.sepLuc=lucMay();if(!t&&!+q.diem)q.kq='chap';else q.kq='tru'},'Đã quyết · '+(t?'phạt '+tien(t):'miễn phạt'))},
  so(n){st.so=Math.max(0,Math.min(9,st.so+n));ve()},canO(k){if(!st.can)st.can=Object.assign({},T(tSau()).can||{});st.can[k]=st.so;ve()},
  canChep(){const w=tNay(),xp=xepTu(w),o={};for(let i=0;i<7;i++)for(const c of ABC)o[i+c]=Object.keys(xp).filter(m=>(xp[m][i]||'').includes(c)).length;st.can=Object.assign({},T(tXep()).can||{},o);ve()},
  canSua(){st.can=Object.assign({},T(tXep()).can||{});ve()},
  canLuu(){const w=tXep(),c=Object.assign({},st.can||T(w).can||{});goi('lcCan',[w,c],()=>{const t=L().tuan[w]=L().tuan[w]||{};t.can=c;t.canChot=true;st.can=null},'Đã lưu số người dự kiến')},
  o(i,c){if(T(tXep()).chot)return baoNhanh('Đã chốt, bấm Mở lại để sửa');const w=tXep(),xp=xepTu(w);st.sheet={k:'o',i,c,ds:Object.keys(xp).filter(m=>(xp[m][i]||'').includes(c))};ve()},
  oDoi(ma){const a=st.sheet.ds,j=a.indexOf(ma);j<0?a.push(ma):a.splice(j,1);ve()},
  oGoc(){const x=st.sheet,dk=T(tXep()).dk||{};x.ds=Object.keys(dk).filter(m=>((dk[m].c||[])[x.i]||'').includes(x.c));ve()},
  oXong(){const x=st.sheet,w=tXep(),xp=JSON.parse(JSON.stringify(xepTu(w)));NVs().forEach(n=>{const a=xp[n.ma]=xp[n.ma]||['','','','','','',''];let v=(a[x.i]||'').replace(x.c,'');if(x.ds.indexOf(n.ma)>=0)v=(v+x.c).split('').sort().join('');a[x.i]=v});
    goi('lcLuuXep',[w,xp],()=>{const t=L().tuan[w]=L().tuan[w]||{};t.xep=xp;st.sheet=null})},
  tnMo(i){if(T(tXep()).chot)return baoNhanh('Đã chốt, bấm Mở lại để sửa');st.sheet={k:'tn',i};ve()},
  tnChon(ma){const w=tXep(),tn=(T(w).tn||['','','','','','','']).slice();tn[st.sheet.i]=ma;goi('lcTrucNhat',[w,tn],()=>{(L().tuan[w]=L().tuan[w]||{}).tn=tn;st.sheet=null})},
  chot(b){const w=tXep(),xp=b?xepTu(w):null;goi('lcChot',b?[w,true,xp]:[w,false],()=>{const t=L().tuan[w]=L().tuan[w]||{};if(b){if(xp)t.xep=xp;t.chot=lucMay();delete t.cu}else{if(t.chot)t.cu={xep:JSON.parse(JSON.stringify(xepTu(w))),tn:(t.tn||[]).slice(),chot:t.chot};t.chot=''}},b?'Đã chốt · cả đội đã nhận lịch':'Đã mở lại để sửa')},
  huyMo(){const w=tXep();goi('lcHuyMo',[w],()=>{const t=L().tuan[w];if(t&&t.cu){t.xep=t.cu.xep;t.tn=t.cu.tn;t.chot=t.cu.chot;delete t.cu}st.sheet=null},'Đã hủy · giữ lịch đã chốt trước đó')},
  nguoi(ma,m){st.sheet={k:'kq',ma,m};ve()},
  sao(w){const t=vanBan(w);try{navigator.clipboard.writeText(t).then(()=>baoNhanh('Đã chép · dán vào Zalo được'),()=>{throw 0})}catch(e){const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(x){}a.remove();baoNhanh('Đã chép · dán vào Zalo được')}},
  anh(w){st.sheet={k:'anh',w,src:veAnh(w)};ve()},
  gl(k){goi('lcGiaLap',[k],()=>{L().giaLap=k;const t=T(tSau());if(t.chot)t.chot='';st.dk=null;st.xemKQ=false})}};
return API})();
let LICH_LAM=false;
function segLich(){return `<div style="padding:10px 12px 0"><div class="lcSeg"><button class="${LICH_LAM?'':'on'}" onclick="LICH_LAM=false;veLich()">Lịch công</button><button class="${LICH_LAM?'on':''}" onclick="LICH_LAM=true;veLich()">Lịch đăng ký</button></div></div>`}
const LD=(()=>{
const S={tab:'home',tuan:null,chonNgay:null,mode:'thang',thang:null,nam:null,pthang:{},mo:{bang:true,luong:false,bc:false,nthang:true,nxh:false,nbang:false},chiT:'Thu nhập',chiN:'Thu nhập',chiP:'Thu nhập',ptab:'ngay',kq:'cong',ma:null,moL:{},moLP:false,dc:{m:null,tt:'cho',ma:'',mo:null,sua:null},viec:{tab:'cho',da:[],gy:null,ma:'',mo:{}},chot:{m:null,tt:{}},nn:{tab:'soan',loai:'nhac',toi:[],anh:[],txt:'',ma:null,g:null,rep:'',repAnh:[]},sq:{tab:'cho',xem:'loai',mo:null,hoi:null},extra:[],dangTai:false};
const NAU='#3E2216',NAU2='#52301F',VANG='#F2C14E',KEM='#FBF3E8',DO='#A3231A',XANHD='#1F6B3F',LAM='#1E4E8C',CAM='#8A4B10',NEN='#F9F1E6';
const MAU={xanh:['#DDF1E4','#1F6B3F'],vang:['#FFF1DC','#8A4B10'],do:['#FDE4E1','#A3231A'],lam:['#E3ECF8','#1E4E8C'],xam:['#F1E6D7','#5C3A22'],tim:['#EEE8F8','#5B3FA0']};
const IC={img:'<rect x="3" y="5" width="18" height="14" rx="2"></rect><circle cx="9" cy="10" r="1.8"></circle><path d="M21 16l-5-5-8 8"></path>',sun:'<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"></path>',users:'<circle cx="9" cy="8" r="3.5"></circle><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"></path><path d="M16 4.5a3.2 3.2 0 0 1 0 6.2M18 14.8c2 .7 3.2 2.4 3.6 5.2"></path>',gavel:'<path d="M14 4l6 6M11 7l6 6M8 10l6-6M3 21l8-8"></path>',bell:'<path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"></path><path d="M10 20a2 2 0 0 0 4 0"></path>',book:'<path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"></path><path d="M20 4h-5a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h6z"></path>',back:'<path d="M15 5l-7 7 7 7"></path>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path>',x:'<path d="M6 6l12 12M18 6L6 18"></path>',trophy:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"></path><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"></path>',clock:'<circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path>',road:'<path d="M5 21l4-18M19 21l-4-18M12 5v2M12 11v2M12 17v2"></path>',alert:'<path d="M12 3l10 18H2z"></path><path d="M12 10v4M12 17v.5"></path>'};
const ic=(n,s)=>`<svg aria-hidden="true" width="${s||22}" height="${s||22}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${IC[n]}</svg>`;
const ch=(t,m,x)=>`<span class="chip" style="background:${MAU[m][0]};color:${MAU[m][1]};${x||''}">${t}</span>`;
const so=n=>so1(Math.round(n*10)/10), km=n=>dinhDang(Math.round(n||0)), tr=n=>so1(Math.round(n/1e5)/10)+' tr';
const o=(v,t,mau)=>`<div style="background:${NEN};border-radius:9px;padding:6px 3px;text-align:center;min-width:0"><div style="font-size:15px;font-weight:700;color:${mau||'#2B1A10'};line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${v}</div><div style="font-size:10px;color:#7A6250">${t}</div></div>`;
const od=(v,t,mau)=>`<div style="background:${NAU2};border-radius:9px;padding:6px 3px;text-align:center"><div style="font-size:16px;font-weight:700;color:${mau||KEM};line-height:1.25">${v}</div><div style="font-size:10px;color:#E9D8C4">${t}</div></div>`;
const luoi=(a,n)=>`<div style="display:grid;grid-template-columns:repeat(${n||a.length},minmax(0,1fr));gap:5px">${a.join('')}</div>`;
const nhan=t=>`<span style="font-size:11px;font-weight:700;letter-spacing:1px;color:${VANG}">${t}</span>`;
const the=(i,x)=>`<section class="card" style="gap:8px;padding:12px;${x||''}">${i}</section>`;
const tieu=(t,p)=>`<div style="display:flex;align-items:center;gap:8px"><h2 class="h2" style="flex:1;font-size:14.5px">${t}</h2>${p||''}</div>`;
const pd=(ds,cur,fn,nho)=>`<div style="display:grid;grid-template-columns:repeat(${ds.length},minmax(0,1fr));gap:2px;background:#EADCC8;border-radius:10px;padding:3px">${ds.map(([k,l])=>{const on=k===cur;return `<button type="button" onclick="LD.${fn}('${k}')" aria-pressed="${on}" style="min-height:${nho?30:34}px;border:0;border-radius:8px;background:${on?'#FFFBF5':'transparent'};color:${on?'#2B1A10':'#5C3A22'};font:700 ${nho?11:12}px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer;padding:0 2px;white-space:nowrap;${on?'box-shadow:0 1px 2px rgba(0,0,0,.08)':''}">${l}</button>`}).join('')}</div>`;
const CHI_DS=[['Thu nhập','Thu nhập'],['Ngày công','Công'],['OT','OT'],['Đi muộn','Muộn'],['Km','Km'],['KPI','KPI']];
const CHI={'Thu nhập':x=>x.luong,'Ngày công':x=>x.cong,'OT':x=>x.otTinh,'Đi muộn':x=>x.muonP,'Km':x=>x.km,'KPI':x=>x.kpi};
const DV={'Thu nhập':v=>tien(v),'Ngày công':v=>so(v)+' công','OT':v=>v+' phút','Đi muộn':v=>v+' phút','Km':v=>km(v)+' km','KPI':v=>v+' điểm'};
const kpiO=k=>{const c=k>85?MAU.xanh:k>=80?MAU.vang:MAU.do;return `<span style="display:inline-block;min-width:26px;padding:2px 4px;border-radius:6px;background:${c[0]};color:${c[1]};font-weight:700;font-size:11.5px;text-align:center">${k}</span>`};
const tang=d=>d==null?'':`<span style="font-size:11px;font-weight:700;color:${d>=0?XANHD:DO}">${d>=0?'▲':'▼'} ${Math.abs(d)}%</span>`;
function soBox(k,t,tom,than){const mo=S.mo[k];return `<section class="card" style="gap:0;padding:0;overflow:hidden"><button type="button" onclick="LD.mo('${k}')" aria-expanded="${mo}" style="display:flex;align-items:center;gap:8px;padding:10px 12px;border:0;background:transparent;font-family:inherit;color:#2B1A10;cursor:pointer;text-align:left;width:100%"><span style="flex:1;min-width:0"><b style="display:block;font-size:14px">${t}</b><span style="font-size:11.5px;color:#7A6250">${tom}</span></span><span style="font-size:11px;color:#5C3A22;transform:rotate(${mo?180:0}deg)">▼</span></button>${mo?`<div style="padding:10px 12px 12px;display:flex;flex-direction:column;gap:8px;border-top:1px solid #F0E4D4">${than}</div>`:''}</section>`}

/* ---------- dữ liệu ---------- */
const Q=()=>D.duyet;
const NV=()=>Q().nv;
const ten=ma=>{const n=NV().find(x=>x.ma===ma);return n?n.ten:({ke_toan:'Kế toán',lanh_dao:'Ban lãnh đạo',quan_ly:'Quản lý'}[ma]||ma||'Cả đội')};
const thangNay=()=>D.homNay.slice(0,7);
function dsThangAll(){const out=[];let t=((D.ld&&D.ld.thangDau)||thangNay());if(t>thangNay())t=thangNay();for(let i=0;i<120&&t<=thangNay();i++){out.push(t);t=thangSau(t)}return out}
function dsThang(ma){const a=dsThangAll();if(!ma)return a;const n=NV().find(x=>x.ma===ma)||{};return a.filter(t=>(!n.ngayVao||t>=n.ngayVao.slice(0,7))&&(!n.ngayNghi||t<=n.ngayNghi.slice(0,7)))}
function thangNg(ma){const ds=dsThang(ma);const t=S.pthang[ma]||S.thang;return ds.indexOf(t)>=0?t:ds[ds.length-1]}
function nvTrong(t){return NV().filter(n=>(!n.ngayVao||n.ngayVao<=cuoiThang(t))&&(!n.ngayNghi||n.ngayNghi>=t+'-01'))}
function coThang(m){return (Q()._thang||[]).indexOf(m)>=0}
function ghep(x,ms){const q=Q();['chamCong','donXa','kpi'].forEach(k=>q[k]=q[k].concat((x[k]||[]).filter(r=>ms.indexOf(String(r.ngay||r.thang||'').slice(0,7))>=0)));
  (x.km||[]).forEach(k=>{if(!q.km.some(z=>z.ma===k.ma&&z.thang===k.thang))q.km.push(k)});
  (x.traoDoi||[]).forEach(t=>{if(!q.traoDoi.some(z=>z.id===t.id))q.traoDoi.push(t)});
  (x.nv||[]).forEach(n=>{if(!q.nv.some(z=>z.ma===n.ma))q.nv.push(n)});q._thang=(q._thang||[]).concat(ms)}
function canThang(ds){const thieu=ds.filter(m=>!coThang(m));if(!thieu.length)return true;
  if(!S.dangTai){S.dangTai=true;google.script.run.withSuccessHandler(x=>{S.dangTai=false;S.extra.push({x,ms:thieu});ghep(x,thieu);ve()}).withFailureHandler(e=>{S.dangTai=false;baoNhanh(loiGon(e))}).layThangLD(doc('jship_token'),thieu)}
  return false}
const dangTaiH=()=>the('<div style="text-align:center;padding:22px;color:#7A6250;font-size:13px">Đang tải số liệu…</div>');
function tkL(ma,m){return voiNV(ma,()=>{const x=tk(m),rows=D.chamCong.filter(r=>r.ngay.slice(0,7)===m&&r.tt!=='Mở khóa'),CD=D.caiDat||{},daChot=khoaThang(m);
  const r={cong:x.congUoc,congA:x.congQuyDoi,ngay:x.ngayA+x.ngayP,nghi:x.ngayNghi,otLan:rows.filter(r=>r.ot>0).length,otP:x.otA+x.otP,otTinh:x.otUoc,muonLan:x.phat.length,muonP:x.muonA+x.muonP,somP:x.somA+x.somP,truP:x.truA+x.truP,congTru:x.congTruU,thieu:x.thieuU,
    km:x.km?x.km.km:0,dx:x.dxA+x.dxP,phat:x.phatA+x.phatP,kpi:x.kpi,cho:x.ngayCho.length,caDem:x.caDem,daChot};
  const LT=(D.ld&&D.ld.luong)||{},C=LT.cd||{},sv=(k,d)=>C[k]!=null?C[k]:d,cc0=sv('cong',26);let lc=0,lcT='';
  ((LT.hs||{})[String(ma||'').toUpperCase()]||[]).forEach(a=>{if(a[0]<=m&&a[0]>=lcT){lc=a[1];lcT=a[0]}});
  r.lc=lc;r.coLuong=lc>0||(CD.luongCong||0)>0;
  r.lCong=lc?Math.round(lc/cc0*r.cong):Math.round(r.cong*(CD.luongCong||0));r.lOT=Math.round(r.otTinh*sv('ot',CD.otPhut||500));
  r.soCa=(x.caDem.A||0)+(x.caDem.B||0)+(x.caDem.C||0);r.kmCa=r.soCa&&r.km?Math.round(r.km/r.soCa*10)/10:null;
  r.hsX=r.kmCa==null?1:r.kmCa<sv('km1',30)?sv('hs0',0.5):r.kmCa<=sv('km2',35)?sv('hs1',1):r.kmCa<=sv('km3',40)?sv('hs2',1.2):sv('hs3',1.5);
  {const xN=sv('xangNgay',CD.xangNgay||50000);r.xang=Math.round((r.ngay>=cc0?sv('xangDu',1500000)+(m>='2026-12'?(r.ngay-cc0)*xN:0):r.ngay*xN)*r.hsX)}
  r.thuongKm=x.km?(x.kmThuong||0):null;const tay=((LT.tay||{})[m]||{})[String(ma||'').toUpperCase()]||{};r.tk=+tay.tk||0;r.cod=+tay.cod||0;r.pk=+tay.pk||0;r.ghiTay=tay.ghi||'';r.luong=r.lCong+r.lOT+r.xang+r.dx-r.phat+(r.thuongKm||0)+r.tk-r.cod-r.pk;return r})}
function tong(L,k){return L.reduce((a,x)=>a+(x.s?x.s[k]:x[k])||0,0)}
function luongCT(r){const kh=[['Lương theo công',so(r.cong)+' công'+(r.congTru?' (đã trừ '+so2(r.congTru)+' công vì OT không đủ bù '+r.thieu+'p muộn/về sớm)':'')+(r.lc?' · lương chốt '+tien(r.lc):' · đơn giá tạm'),r.lCong],['OT',r.otTinh+'p được tính',r.lOT],['Phụ cấp xăng',r.ngay+' ngày'+(r.kmCa==null?' · chưa có km, tạm ×1':' · '+so1(r.kmCa)+' km/ca ×'+so1(r.hsX)),r.xang],['Đơn xa','',r.dx],['Phạt',r.muonLan+' lần muộn',-r.phat],['Thưởng km',km(r.km)+' km',r.thuongKm]].concat(r.tk?[['Thưởng khác','kế toán điền',r.tk]]:[],r.cod?[['Phạt nộp COD muộn','kế toán điền',-r.cod]]:[],r.pk?[['Phạt khác',r.ghiTay?r.ghiTay:'kế toán điền',-r.pk]]:[],[['Thưởng KPI','KPI '+r.kpi,null]]);
  return kh.map(([a,g,v])=>`<div style="display:flex;align-items:baseline;gap:6px;font-size:12px;padding:4px 0;border-bottom:1px dashed #E8D9C5"><span style="flex:1">${a}${g?' <span style="color:#7A6250;font-size:11px">· '+g+'</span>':''}</span><b style="color:${v!=null&&v<0?DO:'#2B1A10'}">${v==null?'— <span style="font-weight:500;color:#7A6250;font-size:11px">'+(a==='Thưởng KPI'?'theo bảng lương':'chưa nhập km')+'</span>':(v<0?'−':'')+tien(Math.abs(v))}</b></div>`).join('')+`<div style="display:flex;justify-content:space-between;font-size:12.5px;padding:5px 0"><b>${r.daChot?'Đã gồm thưởng km':'Tạm tính'}</b><b style="color:${CAM}">${tien(r.luong)}</b></div>`+(r.coLuong?'':'<div style="font-size:11px;color:#A3231A;padding-bottom:4px">Chưa có lương chốt của người này: kế toán điền cột Lương chốt ở trang Hồ sơ lương (file Lương) thì app tự lấy. Tạm thời lương theo công đang là 0.</div>')}
function xepHang(rows,chi,link){const f=CHI[chi];const a=rows.filter(r=>r.s).map(r=>Object.assign({},r,{v:f(r.s)})).sort((x,y)=>y.v-x.v);const mx=Math.max(1,...a.map(x=>x.v));const tb=a.reduce((s,x)=>s+x.v,0)/(a.length||1);
  return `<div style="display:flex;justify-content:space-between;font-size:11px;color:#7A6250"><span>${chi==='Đi muộn'?'Nhiều → ít':'Cao → thấp'}</span><span>TB đội ${DV[chi](chi==='Ngày công'?Math.round(tb*10)/10:Math.round(tb))}</span></div>`+a.map((x,i)=>`<div onclick="${link(x)}" style="display:grid;grid-template-columns:16px 1fr auto;gap:2px 8px;align-items:center;cursor:pointer;font-size:12.5px"><b style="color:#7A6250">${i+1}</b><span>${esc(x.ten)}</span><b>${DV[chi](x.v)}</b><span></span><span style="grid-column:2/4;height:5px;border-radius:3px;background:#F0E4D4"><span style="display:block;height:5px;border-radius:3px;width:${Math.max(3,x.v/mx*100)}%;background:${i===0?'#C27A1E':'#8C6A55'}"></span></span></div>`).join('')}
function cot(vals,h,mau,nhanF,onF){const mx=Math.max(1,...vals.map(v=>v.v||0));return `<div style="display:flex;gap:4px;height:${h}px;align-items:flex-end">${vals.map(x=>`<button type="button" ${x.v!=null?`onclick="${onF(x)}"`:'disabled'} style="flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;gap:2px;justify-content:flex-end;border:0;background:transparent;cursor:${x.v!=null?'pointer':'default'};font-family:inherit;padding:0"><span style="font-size:9.5px;color:${mau.t};white-space:nowrap">${x.v!=null?nhanF(x.v):''}</span><span style="width:100%;height:${x.v!=null?Math.max(3,x.v/mx*(h-30)):3}px;border-radius:4px 4px 1px 1px;background:${x.v==null?mau.r:(x.nay?'#F0B860':mau.c)}"></span><span style="font-size:9.5px;color:${mau.t}">${x.l}</span></button>`).join('')}</div>`}
const FM={'Thu nhập':'luong','Ngày công':'cong','OT':'otTinh','Đi muộn':'muonP','Km':'km','KPI':'kpi'};
const nhanCot=f=>v=>f==='luong'?so1(Math.round(v/1e5)/10):f==='cong'?so(v):v>=10000?Math.round(v/1000)+'k':v;

/* ---------- sheet trượt ---------- */
function sheet(html){dongBanh();const el=document.createElement('div');el.id='ldBanh';el.style.cssText='position:absolute;inset:0;background:rgba(43,26,16,.45);z-index:25;display:flex;align-items:flex-end';el.innerHTML=html;el.onclick=e=>{if(e.target===el)dongBanh()};$('manApp').appendChild(el)}
function dongBanh(){const b=$('ldBanh');if(b)b.remove()}
function moBanh(loai,ma){const thang=loai!=='nam';const ds=thang?dsThang(ma):[...new Set(dsThangAll().map(t=>+t.slice(0,4)))];const cur=thang?(ma?thangNg(ma):S.thang):S.nam;
  sheet(`<div style="width:100%;background:#FFFBF5;border-radius:20px 20px 0 0;padding:14px 16px 18px;display:flex;flex-direction:column;gap:10px"><div style="display:flex;align-items:center"><b style="flex:1;font-size:15px">${thang?'Chọn tháng':'Chọn năm'}</b><span style="font-size:11.5px;color:#7A6250">${thang&&ma?'Từ tháng vào làm':'Trượt lên / xuống'}</span></div>
  <div style="position:relative;height:180px"><div style="position:absolute;left:0;right:0;top:68px;height:44px;border-radius:12px;background:#F3E7D6;pointer-events:none"></div><ul id="ldBanhDs" style="position:relative;list-style:none;margin:0;padding:68px 0;height:180px;box-sizing:border-box;overflow-y:scroll;scroll-snap-type:y mandatory">${ds.map(x=>`<li style="height:44px;display:flex;align-items:center;justify-content:center;scroll-snap-align:center;font-size:17px;font-weight:600">${thang?'Tháng '+String(x).slice(5)+' / '+String(x).slice(0,4):'Năm '+x}</li>`).join('')}</ul></div>
  <div style="display:flex;gap:8px"><button type="button" class="btn bs" style="flex:1" onclick="LD.dongBanh()">Hủy</button><button type="button" class="btn bp" style="flex:2" onclick="LD.xongBanh('${loai}','${ma||''}')">Xong</button></div></div>`);
  const ul=$('ldBanhDs');ul.scrollTop=Math.max(0,ds.findIndex(x=>String(x)===String(cur)))*44;ul.onclick=e=>{const li=e.target.closest('li');if(li)ul.scrollTo({top:[...ul.children].indexOf(li)*44,behavior:'smooth'})};S._ds=ds}
function xongBanh(loai,ma){const ul=$('ldBanhDs');const v=S._ds[Math.max(0,Math.min(S._ds.length-1,Math.round(ul.scrollTop/44)))];if(loai==='nam')S.nam=v;else if(ma)S.pthang[ma]=v;else S.thang=v;dongBanh();ve()}

/* ---------- việc chờ ---------- */
function nhomNgay(rows){const g={};rows.forEach(r=>{const k=r.ma+'|'+r.ngay;(g[k]=g[k]||{ma:r.ma,ngay:r.ngay,rows:[]}).rows.push(r)});return Object.values(g).sort((a,b)=>a.ngay<b.ngay?-1:1)}
function viecCho(){const q=Q(),cc=q.chamCong.filter(r=>r.ngay<D.homNay||r.ngay===D.homNay);
  const ql=nhomNgay(cc.filter(r=>!daDuyet(r)&&r.tt!=='Mở khóa'&&!laNVQL(r.ma))).map(x=>[esc(ten(x.ma))+' · '+dm(x.ngay),'Chấm công chờ quản lý duyệt',`moQC('${x.ma}','${x.ngay}')`])
    .concat(nhomNgay(cc.filter(r=>/^Hỏi QL/.test(r.kt||'')&&r.tt!=='Mở khóa')).map(x=>[esc(ten(x.ma))+' · '+dm(x.ngay),'Kế toán nhờ xác nhận giờ',`moQC('${x.ma}','${x.ngay}')`]));
  const kt=nhomNgay(cc.filter(r=>!laNghi(r)&&r.tt!=='Mở khóa'&&!/^(Khớp|Hỏi QL|Lệch)/.test(r.kt||''))).map(x=>[esc(ten(x.ma))+' · '+dm(x.ngay),'Chưa đối chiếu ảnh Zalo',`moQC('${x.ma}','${x.ngay}')`])
    .concat(nhomNgay(cc.filter(r=>laNVQL(r.ma)&&!daDuyet(r)&&r.tt!=='Mở khóa')).map(x=>[esc(ten(x.ma))+' · '+dm(x.ngay),'Ngày công quản lý · kế toán duyệt',`moQC('${x.ma}','${x.ngay}')`]))
    .concat(q.traoDoi.filter(t=>t.loai==='Xin mở khóa'&&t.ttDeXuat==='Chờ kế toán').map(t=>[esc(ten(t.ma))+' · '+dm(t.ngay),'Xin mở khóa · quản lý đã đồng ý',`moQC('${t.ma}','${t.ngay}')`]))
    .concat(q.traoDoi.filter(t=>t.loai==='Tự nhận'&&/Chờ kế toán/.test(t.ttDeXuat)).map(t=>[esc(ten(t.ma))+' · '+dm(t.ngay),'Quản lý tự nhận KPI '+(t.diem>0?'+':'')+t.diem,`moQC('${t.ma}','${t.ngay}')`]))
    .concat(((D.ld||{}).hoSo||[]).map(h=>[esc(h.ten),h.loai,'']))
    .concat(Object.keys(q.kmXinMo||{}).map(t=>['Km tháng '+t.slice(5)+'/'+t.slice(0,4),'Quản lý xin mở lại km','']));
  return {ld:dsSQ().filter(x=>!x.da).map(x=>[esc(ten(x.ma))+' · '+dm(x.ngay),'Phạt tiền · quản lý đề xuất '+(x.de?tien(x.de):'miễn'),"LD.tab('sq')"]),kt,ql}}
function moViec(k){const V=viecCho(),T={ld:'Chờ anh/chị quyết',kt:'Kế toán chưa xử lý',ql:'Quản lý chưa duyệt'},L=V[k];
  sheet(`<div style="width:100%;max-height:78%;background:#FFFBF5;border-radius:20px 20px 0 0;padding:14px 16px 18px;display:flex;flex-direction:column;gap:8px"><div style="display:flex;align-items:center;gap:8px"><b style="flex:1;font-size:15px">${T[k]} · ${L.length}</b><button type="button" onclick="LD.dongBanh()" aria-label="Đóng" style="width:36px;height:36px;border:0;background:#F3E7D6;border-radius:18px;cursor:pointer;color:#2B1A10">${ic('x',16)}</button></div>
  <div style="overflow-y:auto">${L.length?L.map(([t,s,h])=>`<div ${h?`onclick="LD.dongBanh();${h}"`:''} style="display:flex;align-items:center;gap:8px;padding:9px 2px;border-top:1px solid #F0E4D4;cursor:${h?'pointer':'default'}"><span style="flex:1"><b style="font-size:13px;display:block">${t}</b><span style="font-size:11.5px;color:#7A6250">${s}</span></span>${h?'›':''}</div>`).join(''):'<div style="padding:16px;text-align:center;color:#7A6250">Không có việc nào.</div>'}</div></div>`)}

/* ---------- HÔM NAY ---------- */
function khoangLich(){const d=+D.homNay.slice(8),t=thangNay(),tu=(d<=10?thangTruoc(t):t)+'-01';return {tu,den:cuoiThang(t)}}
function caNgay(d){const ca={A:[],B:[],C:[],nghi:[],chua:[]};NV().filter(n=>(!n.ngayVao||n.ngayVao<=d)&&(!n.ngayNghi||n.ngayNghi>=d)).forEach(n=>{const rows=Q().chamCong.filter(r=>r.ma===n.ma&&r.ngay===d);
  if(!rows.length){ca.chua.push(n.ten);return}if(rows.every(laNghi)){ca.nghi.push(n.ten);return}const s=new Set();rows.forEach(r=>chuCa(r).forEach(k=>s.add(k)));s.forEach(k=>ca[k].push(n.ten))});return ca}
/* Nhãn tháng trên thanh trượt ngày: theo ngày đang chọn nếu ngày đó nằm trong tuần đang xem, không thì theo ngày giữa tuần */
function nhanThangLD(t){const g=(S.chonNgay&&S.chonNgay>=t&&S.chonNgay<=cong(t,6))?S.chonNgay:cong(t,3);return 'Tháng '+(+g.slice(5,7))+'/'+g.slice(0,4)}
function manHome(){const K=khoangLich(),k2=cong(dauTuan(D.homNay),13);if(k2>K.den)K.den=k2;if(!S.tuan)S.tuan=dauTuan(D.homNay);if(!S.chonNgay)S.chonNgay=D.homNay;const ngay=[];for(let x=dauTuan(K.tu);x<=cong(dauTuan(K.den),6);x=cong(x,1))ngay.push(x);
  const tuan=ngay.map(s=>{const t2=thu(s)===1?' class="t2"':'';if(s<K.tu||s>K.den)return `<span${t2}></span>`;const on=s===S.chonNgay,tl=s>D.homNay;return `<button type="button"${t2} onclick="LD.chonNgay('${s}')" aria-pressed="${on}" style="position:relative;min-height:50px;border-radius:12px;border:2px solid ${s===D.homNay?VANG:(on?KEM:'transparent')};background:${on?KEM:'#6A4329'};color:${on?NAU:(tl?'#B89B80':KEM)};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;font-family:inherit;cursor:pointer;padding:0"><span style="font-size:10px">${THU[thu(s)]}</span><span style="font-size:15px;font-weight:700">${+s.slice(8)}</span>${leCua(s)?`<span style="position:absolute;top:2px;right:3px;line-height:0">${SAO}</span>`:''}</button>`}).join('');
  const d=S.chonNgay,ca=caNgay(d),m0=thangNay(),m=d.slice(0,7),L=nvTrong(m).map(n=>tkL(n.ma,m)),sum=k=>L.reduce((a,x)=>a+(x[k]||0),0),V=viecCho();
  const dong=(k,t,c,rong)=>`<div style="display:flex;gap:8px;font-size:12.5px;padding:5px 0;border-top:1px solid #F0E4D4"><b style="width:92px;flex-shrink:0;white-space:nowrap;color:${c||'#2B1A10'}">${t} · ${ca[k].length}</b><span style="flex:1;color:${k==='chua'?DO:'#5C3A22'}">${ca[k].map(esc).join(', ')||rong||'—'}</span></div>`;
  const tr_=thangTruoc(m);
  return `<div style="background:${NAU2};color:${KEM};padding:10px 12px 14px;border-radius:0 0 22px 22px;display:flex;flex-direction:column;gap:6px">
  <div id="choCanhLD" style="margin:-10px -12px 0;border-radius:0;overflow:hidden"></div><div class="ldChao" style="padding:2px 4px 0;font-size:16px;font-weight:600">${esc($('loiChao').textContent||'Chào anh/chị, chúc một ngày tốt lành!')}</div>
  <div style="display:flex;align-items:center;padding:0 4px;min-height:28px"><b id="ldThang" style="flex:1;font-size:13px;font-weight:800">${nhanThangLD(S.tuan)}</b>${S.chonNgay!==D.homNay||S.tuan!==dauTuan(D.homNay)?`<button type="button" onclick="LD.veHomNay()" style="min-height:26px;padding:0 10px;border-radius:13px;border:1px solid #E9D8C4;background:transparent;color:${KEM};font:600 11px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer">Về hôm nay</button>`:''}</div>
  <div style="display:flex;align-items:center;gap:4px"><button type="button" aria-label="Tuần trước" onclick="LD.truot(-1)" style="width:22px;min-height:50px;border:0;background:transparent;color:${KEM};font-size:24px;font-weight:700;cursor:pointer;padding:0">‹</button><div id="ldTuan" class="dai">${tuan}</div><button type="button" aria-label="Tuần sau" onclick="LD.truot(1)" style="width:22px;min-height:50px;border:0;background:transparent;color:${KEM};font-size:24px;font-weight:700;cursor:pointer;padding:0">›</button></div></div>
  <div style="padding:10px 12px 16px;display:flex;flex-direction:column;gap:10px">
  ${the(tieu('Đi làm '+(d===D.homNay?'hôm nay · ':'')+THU_DAY[thu(d)]+' '+dm(d),(leCua(d)?ch('★ '+esc(leCua(d).ten),'vang'):''))+(d>D.homNay?`<div style="font-size:12.5px;color:#7A6250;padding:4px 0">Chưa đến ngày · xem lịch đăng ký bên dưới.</div>`:`<div>${dong('A','Ca A')}${dong('B','Ca B')}${dong('C','Ca C')}${dong('nghi','Nghỉ','#7A6250')}${dong('chua','Chưa chấm',DO,'Tất cả đã chấm ✓')}</div>`)+(typeof LC!=='undefined'?LC.ldNgay(d):''),'gap:4px')}
  ${typeof LC!=='undefined'?LC.ldTuan(d):''}
  ${the(tieu('Việc đang chờ','<span style="font-size:11.5px;color:#7A6250">bấm để xem</span>')+`<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px">${(laKT()?[['kt','chờ kế toán',DO],['ld','chờ lãnh đạo',CAM],['ql','chờ quản lý',CAM]]:[['ld','chờ lãnh đạo',DO],['kt','chờ kế toán',CAM],['ql','chờ quản lý',CAM]]).map(([k,t,c])=>`<button type="button" onclick="LD.moViec('${k}')" style="border:0;border-radius:9px;background:${NEN};padding:6px 3px;cursor:pointer;font-family:inherit"><b style="display:block;font-size:16px;color:${c}">${V[k].length}</b><span style="font-size:10px;color:#7A6250">${t} ›</span></button>`).join('')}</div>
   ${laKT()?`<div style="display:flex;gap:6px"><button type="button" onclick="LD.tab('dc')" style="flex:1;display:flex;align-items:center;gap:8px;padding:9px 12px;border-radius:11px;background:${NAU};color:${KEM};border:0;font-family:inherit;text-align:left;cursor:pointer"><span style="flex:1"><b style="display:block;font-size:13px">${soChuaDC()} ngày</b><span style="font-size:11px;color:#F7D9A6">chưa đối chiếu ảnh</span></span>›</button><button type="button" onclick="LD.tab('viec')" style="flex:1;display:flex;align-items:center;gap:8px;padding:9px 12px;border-radius:11px;background:${NAU};color:${KEM};border:0;font-family:inherit;text-align:left;cursor:pointer"><span style="flex:1"><b style="display:block;font-size:13px">${soViec()} việc</b><span style="font-size:11px;color:#F7D9A6">yêu cầu chờ kế toán</span></span>›</button></div>`:`<button type="button" onclick="LD.tab('sq')" style="display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:11px;background:${NAU};color:${KEM};border:0;font-family:inherit;text-align:left;cursor:pointer"><span style="flex:1"><b style="display:block;font-size:13px">${V.ld.length} việc cần anh/chị quyết</b><span style="font-size:11px;color:#F7D9A6">${V.ld.length?V.ld.length+' đề xuất phạt (giảm / miễn)':'Không còn việc chờ'}</span></span>›</button>`}
   <div style="font-size:11.5px;line-height:1.45;color:#9B1C1C;background:#FDECEC;border:1px solid #F2B8B0;border-radius:10px;padding:7px 10px"><b>Sếp phản hồi chậm nhất 12h ngày 03 tháng sau</b> (việc tháng ${+m.slice(5)}: hạn 12h 03/${thangSau(m).slice(5)}). Kế toán vẫn làm và gửi bảng lương; anh/chị quyết xong việc của mình mới duyệt được bảng lương, số liệu tự cập nhật khi duyệt.</div>`)}
  ${canhBaoQL()}
  ${the(tieu('Tạm tính cả đội · tháng '+(+m.slice(5)),ch('chốt lương 05/'+thangSau(m).slice(5),'vang'))+`<div style="display:flex;align-items:center;background:${NAU};color:${KEM};border-radius:11px;padding:8px 12px"><span style="flex:1;font-size:11.5px;color:#E9D8C4;line-height:1.35">Tổng lương tạm tính<br>${L.length} nhân sự trong tháng</span><b style="font-size:19px;color:#F0B860">${tien(sum('luong'))}</b></div>
   ${luoi([o(so(sum('cong')),'tổng công · '+sum('ngay')+' ngày'),o(km(sum('otTinh'))+'p','OT được tính<br><span style="font-size:9.5px">(đã trừ '+sum('muonP')+'p muộn)</span>'),o(sum('muonLan')+' lần · '+sum('muonP')+'p','đi muộn',DO),o(tien(sum('phat')),'phạt',DO),o(tien(sum('dx')),'đơn xa'),o(km(sum('km')),'km')],3)}
   <div style="display:flex;align-items:center;font-size:11.5px;color:#7A6250"><span style="flex:1"><b>Tạm tính gồm cả công đã duyệt (${so2(sum('congA'))} công) và đang chờ duyệt (${so2(Math.max(0,sum('cong')-sum('congA')))} công)</b>, theo giờ shipper khai; quản lý/kế toán duyệt đổi gì thì số tự cập nhật. ${sum('thuongKm')?'Đã gồm thưởng km.':'Chưa gồm thưởng km (chưa nhập km).'} Chọn ngày tháng khác ở thanh trên để xem tháng đó.</span><a onclick="LD.moThang('${m}')" style="font-weight:700">Chi tiết ›</a></div>`)}
  ${the(tieu('Cần để ý tháng '+(+m.slice(5)),'<span style="font-size:11.5px;color:#7A6250">hệ thống tự nhận xét</span>')+`<div style="font-size:12.5px;line-height:1.6">${canDeY(m).join('<br>')||'Chưa có gì đáng chú ý.'}</div>`)}
  ${hoatDong()}</div>`}
function canhBaoQL(){const tr=thangTruoc(thangNay());if(!khoaThang(tr))return '';const q=Q();
  const con=nhomNgay(q.chamCong.filter(r=>r.ngay.slice(0,7)===tr&&!laNVQL(r.ma)&&!laNghi(r)&&r.tt!=='Mở khóa'&&(!daDuyet(r)||/^Hỏi QL/.test(r.kt||'')))).length;
  if(!con)return '';const mo=trong24((q.moThang||{})[tr]);
  return `<div style="font-size:12.5px;line-height:1.45;color:#7F1D1D;background:#FDE4E1;border:1.5px solid #F2B8B0;border-radius:12px;padding:9px 12px">⚠ <b>Quản lý còn ${con} ngày công tháng ${+tr.slice(5)} chưa xử lý</b> dù đã quá hạn khóa sổ (12h 03/${thangNay().slice(5)})${mo?' · đang được kế toán mở thêm':''}. Kế toán chưa thể chốt bảng lương khi còn việc dở${laKT()?'':'; anh/chị có thể tính vào KPI quản lý'}.</div>`}
function canDeY(m){const L=nvTrong(m).map(n=>Object.assign({},n,{s:tkL(n.ma,m)}));const out=[];
  L.filter(x=>x.s.muonLan>=3).forEach(x=>out.push(`• <b>${esc(x.ten)}</b> đi muộn ${x.s.muonLan} lần (${x.s.muonP} phút)`));
  L.filter(x=>x.s.kpi<82).forEach(x=>out.push(`• <b>${esc(x.ten)}</b> KPI ${x.s.kpi}${x.s.kpi<80?', dưới mốc 80':', sát mốc 80'}`));
  L.filter(x=>x.ngayVao&&x.ngayVao.slice(0,7)===m).forEach(x=>out.push(`• <b>${esc(x.ten)}</b> mới vào làm ${dm(x.ngayVao)}`));
  const top=L.slice().sort((a,b)=>b.s.cong-a.s.cong)[0];if(top&&top.s.cong>0)out.push(`• <b>${esc(top.ten)}</b> dẫn đầu công (${so(top.s.cong)} công)`);return out.slice(0,6)}
function hoatDong(){const q=Q(),ds=[];
  q.traoDoi.filter(t=>t.rieng&&t.nguoiGui!==tenGuiToi()).forEach(t=>ds.push({tag:'Nội bộ',m:'tim',t:fmtTin(t.noiDung),ai:esc(ten(t.ma))+' · '+dm(t.ngay),luc:t.luc,moi:!laKT()&&!t.daDocQL,h:`moQC('${t.ma}','${t.ngay}')`}));
  htDs().filter(c=>c.moi).forEach(c=>ds.push({tag:'Tin nhắn',m:'vang',t:esc(String(c.cuoi.nd||'').slice(0,120)),ai:esc(htTen(c.k)),luc:String(c.cuoi.luc),moi:true,h:`LD.nnT('${c.k}')`}));
  ds.sort((a,b)=>String(a.luc)<String(b.luc)?1:-1);const moi=ds.filter(x=>x.moi).length;
  return the(tieu('Hoạt động mới',moi?ch(moi+' mới','do'):'')+`<div style="max-height:230px;overflow-y:auto">${ds.length?ds.slice(0,20).map(x=>`<div onclick="${x.h}" style="display:flex;gap:8px;align-items:center;padding:7px 0;border-top:1px solid #F0E4D4;cursor:pointer"><span style="flex:1;min-width:0"><span style="display:flex;gap:6px;align-items:center">${ch((x.m==='tim'?ic('lock',9)+' ':'')+x.tag,x.m,'font-size:10px;padding:1px 7px')}${x.moi?'<span style="width:7px;height:7px;border-radius:4px;background:#D93B2B"></span>':''}<span style="margin-left:auto;font-size:11px;color:#7A6250">${x.ai}</span></span><span style="display:block;font-size:12.5px;font-weight:${x.moi?700:500};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px">${x.t}</span></span>›</div>`).join(''):'<div style="padding:10px 0;color:#7A6250;font-size:12.5px">Chưa có hoạt động mới.</div>'}</div>`,'gap:4px')}

/* ---------- NHÂN SỰ ---------- */
function manNS(){if(!S.thang)S.thang=thangNay();if(!S.nam)S.nam=+D.homNay.slice(0,4);
  return `<div style="padding:10px 12px 16px;display:flex;flex-direction:column;gap:10px"><div style="display:flex;gap:6px;align-items:center"><div style="flex:1">${pd([['thang','Theo tháng'],['nam','Cả năm']],S.mode,'doiMode')}</div><button type="button" onclick="LD.moBanh('${S.mode}')" style="min-height:40px;padding:0 12px;border-radius:10px;border:0;background:${NAU};color:${KEM};font:700 12.5px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer">${S.mode==='thang'?'Tháng '+S.thang.slice(5)+'/'+S.thang.slice(0,4):'Năm '+S.nam} ▾</button></div>${S.mode==='thang'?nsThang():nsNam()}</div>`}
function nsThang(){const t=S.thang,tr_=dsThangAll()[dsThangAll().indexOf(t)-1];if(!canThang(tr_?[t,tr_]:[t]))return dangTaiH();
  const ds=nvTrong(t),ok=ds.map(n=>Object.assign({},n,{s:tkL(n.ma,t)})),sum=k=>ok.reduce((a,x)=>a+(x.s[k]||0),0),tl=!khoaThang(t);
  const ship=ds.filter(n=>n.vaiTro==='shipper').length,ql=ds.length-ship,moi=ds.filter(n=>n.ngayVao&&n.ngayVao.slice(0,7)===t).length,nghi=ds.filter(n=>n.ngayNghi&&n.ngayNghi.slice(0,7)===t).length;
  const lt=tr_?nvTrong(tr_).reduce((a,n)=>a+tkL(n.ma,tr_).luong,0):0,pc=lt?Math.round((sum('luong')-lt)/lt*100):null;
  const dau_=the(tieu('Nhân sự tháng '+t.slice(5)+'/'+t.slice(0,4),tl?ch('đang chạy','vang'):ch('đã chốt','xanh'))+luoi([od(ds.length,ship+' ship + '+ql+' QL',VANG),o(moi,'mới vào',moi?XANHD:''),o(nghi,'đã nghỉ',nghi?DO:''),o(sum('cho'),'ngày chờ duyệt',sum('cho')?CAM:'')],4));
  const bang=`<div style="overflow-x:auto;margin:0 -4px"><table style="width:100%;min-width:340px;border-collapse:collapse;font-size:12px"><tr style="color:#7A6250;font-size:10.5px">${['Người','Ngày','Công','OT<br>lần·p','Muộn<br>lần·p','Km','KPI','Chờ'].map((h,i)=>`<th style="text-align:${i?'right':'left'};padding:5px 3px;border-bottom:1px solid #E8D9C5;font-weight:600">${h}</th>`).join('')}</tr>${ok.map(r=>`<tr onclick="LD.nguoi('${r.ma}','${t}')" style="cursor:pointer">${[`<b>${esc(r.ten)}</b><br><span style="font-size:11px;color:#7A6250">${esc(r.ma)}${r.vaiTro!=='shipper'?' · QL':''}${r.ngayVao&&r.ngayVao.slice(0,7)===t?' · <b style="color:'+XANHD+'">mới</b>':''}${r.ngayNghi&&r.ngayNghi.slice(0,7)===t?' · <b style="color:'+DO+'">nghỉ '+dm(r.ngayNghi)+'</b>':''}</span>`,r.s.ngay,'<b>'+so(r.s.cong)+'</b>',r.s.otLan+'·'+r.s.otP,`<span style="color:${r.s.muonLan?DO:'#7A6250'}">${r.s.muonLan}·${r.s.muonP}</span>`,km(r.s.km),kpiO(r.s.kpi),r.s.cho?`<b style="color:${CAM}">${r.s.cho}</b>`:'<span style="color:#B8A089">—</span>'].map((c,i)=>`<td style="padding:7px 3px;border-bottom:1px solid #F0E4D4;text-align:${i?'right':'left'}">${c}</td>`).join('')}</tr>`).join('')}</table></div><div style="font-size:11.5px;color:#7A6250">Bấm một người để xem chi tiết. KPI: ${kpiO(90)} trên 85 · ${kpiO(82)} 80–85 · ${kpiO(75)} dưới 80</div>`;
  const Lk=[['Lương theo công',sum('lCong')],['OT',sum('lOT')],['Phụ cấp xăng',sum('xang')],['Đơn xa',sum('dx')],['Thưởng km',tl?null:sum('thuongKm')],['Phạt',-sum('phat')]].concat(sum('tk')?[['Thưởng khác (kế toán điền)',sum('tk')]]:[],sum('cod')+sum('pk')?[['Phạt COD + phạt khác (kế toán điền)',-(sum('cod')+sum('pk'))]]:[]);
  const luong=`${Lk.map(([a,v])=>`<div style="display:flex;justify-content:space-between;font-size:12px;padding:5px 0;border-bottom:1px solid #F0E4D4"><span style="color:#7A6250">${a}</span><b style="color:${v!=null&&v<0?DO:'#2B1A10'}">${v==null?'cuối tháng':(v<0?'−':'')+tien(Math.abs(v))}</b></div>`).join('')}
  <div style="font-size:11.5px;font-weight:700;color:#5C3A22;margin-top:4px">Từng người · bấm ▸ để xem các khoản</div>${ok.map(r=>{const sp=tr_&&dsThang(r.ma).indexOf(tr_)>=0?tkL(r.ma,tr_):null,d=sp&&sp.luong?Math.round((r.s.luong-sp.luong)/sp.luong*100):null,mo=S.moL[r.ma];
   return `<div style="border-top:1px solid #F0E4D4"><button type="button" onclick="LD.moL('${r.ma}')" aria-expanded="${!!mo}" style="width:100%;display:flex;align-items:center;gap:8px;padding:7px 0;border:0;background:transparent;font:500 12.5px 'Be Vietnam Pro',system-ui,sans-serif;color:#2B1A10;cursor:pointer;text-align:left"><span style="font-size:10px;color:#8C6A55;transform:rotate(${mo?90:0}deg);width:10px">▶</span><span style="flex:1">${esc(r.ten)}</span>${d==null?'<span style="font-size:11px;color:#7A6250">tháng đầu</span>':tang(d)}<b style="min-width:96px;text-align:right;font-size:14px">${tien(r.s.luong)}</b></button>${mo?`<div style="background:${NEN};border-radius:9px;padding:4px 10px;margin:0 0 8px 18px">${luongCT(r.s)}<a onclick="LD.nguoi('${r.ma}','${t}')" style="font-size:11.5px;font-weight:700">Xem chi tiết ${esc(r.ten)} ›</a></div>`:''}</div>`}).join('')}
  <div style="font-size:11.5px;color:#7A6250;line-height:1.45">${tl?'Tạm tính đến '+dm(D.homNay)+': gồm cả công đã duyệt và đang chờ duyệt (theo giờ shipper khai), tính theo lương chốt ở Hồ sơ lương và Cài đặt lương (giống bảng lương), gồm thưởng km nếu đã nhập km. Đã gồm thưởng khác, phạt COD, phạt khác kế toán điền trong bảng lương (app cập nhật sau khoảng 5 phút).':'Đã chốt, gồm thưởng km theo % KPI.'} Số chính thức là số trong bảng lương.${(D.caiDat||{}).linkBangLuong?` <a href="${esc(D.caiDat.linkBangLuong)}" target="_blank" rel="noopener" style="font-weight:700">Mở bảng lương (Sheets) ›</a>`:''}</div>`;
  const top=(k,lbl,dv,m,i)=>{const a=ok.slice().sort((x,y)=>y.s[k]-x.s[k])[0];if(!a)return '';return `<div onclick="LD.nguoi('${a.ma}','${t}')" style="background:#FFFBF5;border:1px solid #E8D9C5;border-radius:10px;padding:8px;cursor:pointer;display:flex;gap:8px;align-items:center"><span style="width:32px;height:32px;border-radius:9px;background:${MAU[m][0]};color:${MAU[m][1]};display:flex;align-items:center;justify-content:center;flex-shrink:0">${ic(i,17)}</span><span style="min-width:0;display:flex;flex-direction:column;gap:1px">${ch(lbl,m,'font-size:9.5px;padding:0 6px;align-self:flex-start')}<b style="font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(a.ten)}</b><span style="font-size:11px;color:#7A6250">${dv(a.s[k])}</span></span></div>`};
  const bc=`${luoi([top('cong','Công cao nhất',v=>so(v)+' công','xanh','trophy'),top('otTinh','OT nhiều nhất',v=>v+' phút','lam','clock'),top('km','Km nhiều nhất',v=>km(v)+' km','vang','road'),top('muonP','Muộn nhiều nhất',v=>v+' phút','do','alert')],2)}${pd(CHI_DS,S.chiT,'chiT',true)}${xepHang(ok,S.chiT,x=>`LD.nguoi('${x.ma}','${t}')`)}`;
  return dau_+soBox('bang','Bảng gọn từng người',`${sum('ngay')} ngày · ${so(sum('cong'))} công · OT ${sum('otLan')} lần ${km(sum('otP'))}p · muộn ${sum('muonLan')} lần ${sum('muonP')}p · ${km(sum('km'))} km`,bang)
   +soBox('luong',tl?'Lương tạm tính':'Lương đã chốt',`<span style="display:flex;align-items:center;gap:8px;margin-top:4px;flex-wrap:wrap"><b style="background:${NAU};color:#F0B860;font-size:16px;border-radius:9px;padding:4px 10px">${tien(sum('luong'))}</b>${pc!=null?tang(pc)+' <span>so T'+(+tr_.slice(5))+'</span>':''}${tl?'<span>· chưa gồm thưởng km</span>':''}</span>`,luong)
   +soBox('bc','Báo cáo so sánh tháng','Ai cao nhất · xếp hạng theo chỉ tiêu',bc)
   +(D.lichCa?soBox('lc','Lịch đăng ký & thực tế',LC.nsTom(t),`<div style="display:flex;flex-direction:column;gap:8px;padding-top:4px">${LC.nsLC(t)}</div>`):'')}
function nsNam(){const y=S.nam,ms=dsThangAll().filter(t=>+t.slice(0,4)===y);if(!canThang(ms))return dangTaiH();
  const M=ms.map(t=>{const L=nvTrong(t).map(n=>tkL(n.ma,t)),s=k=>L.reduce((a,x)=>a+(x[k]||0),0);return {t,n:L.length,luong:s('luong'),cong:s('cong'),otTinh:s('otTinh'),muonP:s('muonP'),muonLan:s('muonLan'),km:s('km'),kpi:L.length?Math.round(s('kpi')/L.length):0,dx:s('dx'),phat:s('phat'),thuongKm:s('thuongKm')}});
  const tg=k=>M.reduce((s,x)=>s+x[k],0),v12=f=>[...Array(12)].map((_,i)=>{const t=y+'-'+String(i+1).padStart(2,'0'),x=M.find(z=>z.t===t);return {l:'T'+(i+1),v:x?x[f]:null,t,nay:t===thangNay()}});
  const P=NV().map(n=>{const a=ms.filter(t=>dsThang(n.ma).indexOf(t)>=0).map(t=>tkL(n.ma,t));if(!a.length)return Object.assign({},n);const s=k=>a.reduce((x,z)=>x+(z[k]||0),0);return Object.assign({},n,{s:{luong:s('luong'),cong:s('cong'),otTinh:s('otTinh'),muonP:s('muonP'),km:s('km'),kpi:Math.round(s('kpi')/a.length),thang:a.length}})});
  const f=FM[S.chiN],moT=x=>`LD.moThang('${x.t}')`;
  return `<section style="background:${NAU};color:${KEM};border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:8px"><div style="display:flex;align-items:center;justify-content:space-between">${nhan('TỔNG LƯƠNG NĂM '+y)}${ms.indexOf(thangNay())>=0?'<span class="chip" style="background:#F0B860;color:#2B1A10">T'+(+thangNay().slice(5))+' tạm tính</span>':''}</div>
  <div style="display:flex;align-items:baseline;gap:8px"><b style="font-size:24px">${so1(Math.round(tg('luong')/1e5)/10)} triệu</b><span style="font-size:11px;color:#E9D8C4">gồm cả nhân sự đã nghỉ</span></div>
  ${luoi([od(tr(tg('thuongKm')),'thưởng km','#9BE3B4'),od(tr(tg('phat')),'phạt','#FFB4A8'),od(tr(tg('dx')),'đơn xa')],3)}
  ${cot(v12('luong'),96,{c:'#A88A72',r:'#5C3E2C',t:'#E9D8C4'},v=>Math.round(v/1e6),moT)}
  <div style="font-size:11px;color:#E9D8C4">Cột = từng tháng (triệu) · bấm để mở tháng</div></section>
  ${luoi([o(so(tg('cong')),'tổng công'),o(km(tg('otTinh'))+'p','OT được tính'),o(tg('muonLan')+' lần','đi muộn · '+km(tg('muonP'))+'p',DO),o(km(tg('km')),'km')],4)}
  ${soBox('nthang','So sánh 12 tháng','Chỉ tiêu: '+S.chiN+' · cả đội',`${pd(CHI_DS,S.chiN,'chiN',true)}${cot(v12(f),110,{c:'#8C6A55',r:'#EFE2D0',t:'#7A6250'},nhanCot(f),moT)}
   <div style="overflow-x:auto;margin:0 -4px"><table style="width:100%;min-width:340px;border-collapse:collapse;font-size:12px"><tr style="color:#7A6250;font-size:10.5px">${['Tháng','Người','Công','OT p','Muộn','Km','KPI','Lương'].map((h,i)=>`<th style="text-align:${i?'right':'left'};padding:5px 3px;border-bottom:1px solid #E8D9C5">${h}</th>`).join('')}</tr>${M.map(x=>`<tr onclick="LD.moThang('${x.t}')" style="cursor:pointer">${['<b>T'+(+x.t.slice(5))+'</b>',x.n,so(x.cong),km(x.otTinh),`<span style="color:${DO}">${x.muonLan}</span>`,km(x.km),x.kpi,'<b>'+tr(x.luong)+'</b>'].map((c,i)=>`<td style="padding:7px 3px;border-bottom:1px solid #F0E4D4;text-align:${i?'right':'left'}">${c}</td>`).join('')}</tr>`).join('')}</table></div>`)}
  ${soBox('nxh','Xếp hạng cả năm theo người','Chỉ tiêu: '+S.chiP,`${pd(CHI_DS,S.chiP,'chiP',true)}${xepHang(P,S.chiP,x=>`LD.nguoi('${x.ma}','')`)}`)}
  ${soBox('nbang','Bảng gọn cả năm từng người','Công, OT, muộn, km, KPI trung bình, thu nhập',`<div style="overflow-x:auto;margin:0 -4px"><table style="width:100%;min-width:340px;border-collapse:collapse;font-size:12px"><tr style="color:#7A6250;font-size:10.5px">${['Người','Th','Công','OT p','Muộn p','Km','KPI','Thu nhập'].map((h,i)=>`<th style="text-align:${i?'right':'left'};padding:5px 3px;border-bottom:1px solid #E8D9C5">${h}</th>`).join('')}</tr>${P.filter(p=>p.s).map(p=>`<tr onclick="LD.nguoi('${p.ma}','')" style="cursor:pointer">${['<b>'+esc(p.ten)+'</b>'+(p.ngayNghi?'<br><span style="font-size:11px;color:'+DO+'">đã nghỉ</span>':''),p.s.thang,so(p.s.cong),km(p.s.otTinh),`<span style="color:${DO}">${p.s.muonP}</span>`,km(p.s.km),p.s.kpi,'<b>'+tr(p.s.luong)+'</b>'].map((c,i)=>`<td style="padding:7px 3px;border-bottom:1px solid #F0E4D4;text-align:${i?'right':'left'}">${c}</td>`).join('')}</tr>`).join('')}</table></div>`)}`}

/* ---------- MỘT NGƯỜI ---------- */
function chup(ma,m,loai){const sc=$('ctNoi').scrollTop;CTNV={ma,m};moCT(loai);const h=$('ctTom').innerHTML+`<div class="card" style="padding:0;overflow:hidden">${$('ctNoi').innerHTML}</div>`;dongCT();return h.replace(/moCT\(/g,'LD.ct(').replace(/chonSS\(/g,'LD.ss(').replace(/dongCT\(\);/g,'')}
function manNguoi(){const ma=S.ma,n=NV().find(x=>x.ma===ma);if(!n)return '';const t=thangNg(ma);const ds=dsThang(ma),tr_=ds[ds.indexOf(t)-1];
  const can=S.ptab==='kq'&&S.kq==='ss'?ds.slice(-6):(tr_?[t,tr_]:[t]);if(!canThang(can))return dauNguoi(n)+'<div style="padding:12px">'+dangTaiH()+'</div>';
  const s=tkL(ma,t),sT=tr_?tkL(ma,tr_):null;
  const hero=`<section style="background:${NAU};color:${KEM};border-radius:16px;padding:12px 14px;display:flex;flex-direction:column;gap:9px">
  <div style="display:flex;justify-content:space-between;align-items:center">${nhan('CÔNG THÁNG '+t.slice(5)+'/'+t.slice(0,4))}<button type="button" onclick="LD.moBanh('thang','${ma}')" style="min-height:30px;padding:0 10px;border-radius:15px;border:1px solid #8C6A55;background:transparent;color:${KEM};font:600 12px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer">Đổi tháng ▾</button></div>
  <div style="display:flex;justify-content:space-between;align-items:flex-end"><div><span style="font-size:34px;font-weight:700;line-height:1">${so(s.cong)}</span> <span style="font-size:14px;color:#E9D8C4">công</span></div>${sT?`<div style="text-align:right;font-size:11px;color:#E9D8C4">Tháng ${+tr_.slice(5)}<div style="font-size:13.5px;font-weight:700;color:${KEM}">${so(sT.cong)} công</div></div>`:''}</div>
  ${luoi([od(s.ngay,'ngày đi làm'),od(s.nghi,'ngày nghỉ'),od(s.cho,'ngày đang chờ',s.cho?VANG:KEM)],3)}
  <div style="display:flex;flex-wrap:wrap;gap:5px;align-items:center">${['A','B','C'].map(k=>`<span class="chip" style="background:${VANG};color:${NAU}">Ca ${k} · ${s.caDem[k]}</span>`).join('')}<span style="font-size:11.5px;color:#E9D8C4">1 ca = 0,5 công</span></div>
  <button type="button" onclick="LD.moLP()" aria-expanded="${S.moLP}" style="display:flex;justify-content:space-between;align-items:center;gap:8px;border:0;border-top:1px solid #5C3A22;background:transparent;padding:8px 0 0;font-family:inherit;color:${KEM};cursor:pointer;text-align:left"><span style="flex:1;font-size:11.5px;color:#E9D8C4">${s.daChot?'Lương (đã gồm thưởng km)':'Lương tạm tính · chưa gồm thưởng km'}</span><b style="font-size:16px;color:#F0B860">${tien(s.luong)}</b><span style="width:24px;height:24px;border-radius:12px;background:${NAU2};display:flex;align-items:center;justify-content:center;font-size:10px;transform:rotate(${S.moLP?180:0}deg)">▼</span></button>
  ${S.moLP?`<div style="background:#FFFBF5;color:#2B1A10;border-radius:10px;padding:4px 10px">${luongCT(s)}</div>`:''}</section>
  <section class="card" style="gap:8px;padding:12px"><div style="display:flex;align-items:center;gap:5px;text-align:center"><div style="flex:1;background:#DDF1E4;border-radius:9px;padding:6px 2px"><div style="font-size:15px;font-weight:700;color:${XANHD}">${s.otP}p</div><div style="font-size:10px;color:${XANHD}">OT</div></div><b>−</b><div style="flex:1;background:#FDE4E1;border-radius:9px;padding:6px 2px"><div style="font-size:15px;font-weight:700;color:${DO}">${s.truP}p</div><div style="font-size:10px;color:${DO}">muộn ${s.muonLan} lần${s.somP?' · về sớm':''}</div></div><b>=</b><div style="flex:1;background:${NAU};border-radius:9px;padding:6px 2px"><div style="font-size:15px;font-weight:700;color:${VANG}">${s.otTinh}p</div><div style="font-size:10px;color:#E9D8C4">OT được tính</div></div></div>
  <div style="display:flex;justify-content:space-between;font-size:12px;color:#5C3A22"><span>KPI <b style="color:${s.kpi<80?DO:'#2B1A10'}">${s.kpi}</b></span><span>${km(s.km)} km</span><span>Đơn xa <b>${tien(s.dx)}</b></span><span>Phạt <b style="color:${s.phat?DO:'#2B1A10'}">${tien(s.phat)}</b></span></div>${s.congTru?`<div style="font-size:11.5px;color:${DO}">⚠ OT không đủ bù ${s.thieu} phút muộn/về sớm → trừ ${so2(s.congTru)} công</div>`:''}</section>`;
  let body='';
  if(S.ptab==='lc')body=LC.kqNguoi(ma,t);
  else if(S.ptab==='ngay'){const den=cuoiThang(t)<D.homNay?cuoiThang(t):D.homNay,tu=n.ngayVao&&n.ngayVao>t+'-01'?n.ngayVao:t+'-01';body=voiNV(ma,()=>{let h='';for(let d=den;d>=tu;d=cong(d,-1))h+=theLich(d);return h})||'<div style="font-size:12.5px;color:#7A6250">Chưa có ngày làm.</div>'}
  else{if(S.kq==='ss'){delete SS_DL[ma];SS_DL[ma]={chamCong:Q().chamCong.filter(r=>r.ma===ma),donXa:Q().donXa.filter(r=>r.ma===ma),kpi:(Q().kpi||[]).filter(k=>k.ma===ma),km:(Q().km||[]).filter(k=>k.ma===ma)}}body=chup(ma,t,S.kq)}
  return dauNguoi(n)+`<div style="padding:10px 12px 16px;display:flex;flex-direction:column;gap:10px">${hero}${pd([['ngay','Hàng ngày']].concat(D.lichCa?[['lc','Lịch ca']]:[]).concat([['kq','Kết quả']]),S.ptab,'ptab')}${body}</div>`}
function dauNguoi(n){return `<div style="background:${NAU};color:${KEM};padding:4px 14px 12px;display:flex;flex-direction:column;gap:8px;border-radius:0 0 18px 18px"><div style="display:flex;align-items:center;gap:10px"><button type="button" onclick="LD.tab('ns')" aria-label="Quay lại" style="color:${KEM};display:flex;width:26px;height:40px;align-items:center;border:0;background:transparent;padding:0;cursor:pointer">${ic('back')}</button><span style="width:42px;height:42px;border-radius:21px;background:#F0B860;color:${NAU};display:flex;align-items:center;justify-content:center;font-weight:700;font-size:17px;flex-shrink:0">${esc(String(n.ten).trim().split(/\s+/).pop().charAt(0).toUpperCase())}</span><div style="flex:1;min-width:0"><div style="font-size:16px;font-weight:700">${esc(n.ten)}</div><div style="font-size:11px;color:#E9D8C4">${esc(n.ma)} · ${n.vaiTro==='shipper'?'Shipper':'Quản lý'}${n.ngayVao?' · vào làm '+dm(n.ngayVao)+'/'+n.ngayVao.slice(0,4):''}${n.ngayNghi?' · nghỉ '+dm(n.ngayNghi):''}</div></div></div>
  <div style="display:flex;gap:5px;flex-wrap:wrap">${[['SĐT',n.sdt],['Sinh',n.ngaySinh?dm(n.ngaySinh)+'/'+n.ngaySinh.slice(0,4):''],['TK',[n.nganHang,n.stk].filter(String).join(' · ')]].filter(x=>x[1]).map(([a,b])=>`<span style="font-size:11px;background:${NAU2};border-radius:999px;padding:3px 9px;color:#E9D8C4">${a} <b style="color:${KEM}">${esc(b)}</b></span>`).join('')}</div></div>`}

/* ---------- SẾP QUYẾT ---------- */
function hanSQ(ngay){return '12h 03/'+thangSau(ngay.slice(0,7)).slice(5)}
function dsSQ(){const g=nhomNgay(Q().chamCong.filter(r=>(r.duyet&&r.duyet.phat)||r.deXuatPhat!=null));
  return g.map(x=>{const r0=x.rows.find(r=>r.duyet&&r.duyet.phat)||x.rows[0],ph=(r0.duyet&&r0.duyet.phat)||{so:r0.deXuatPhat,ly:r0.lyDoDeXuatPhat};const muon=x.rows.reduce((a,r)=>a+(r.muon||0),0),phep=x.rows.some(r=>r.coPhep);
    const sq=x.rows.find(r=>r.sepQuyet);const rieng=Q().traoDoi.filter(t=>t.ma===x.ma&&t.ngay===x.ngay&&t.rieng).sort((a,b)=>String(a.luc)<String(b.luc)?-1:1);const cuoi=rieng[rieng.length-1];
    return {ma:x.ma,ngay:x.ngay,muon,phep,goc:tienMuon(muon,phep),de:+ph.so||0,ly:ph.ly||'',kt:r0.kt||'',ykKT:(x.rows.find(r=>r.ykKT)||{}).ykKT||'',gui:(r0.duyet&&r0.duyet.luc)||r0.lucDuyet||'',da:sq?{kq:sq.sepQuyet,luc:sq.sepLuc||''}:null,rieng,hoi:cuoi?(cuoi.nguoiGui==='Ban lãnh đạo'?'cho':'tl'):null}})}
function theSQ(x){const mo=S.sq.mo===x.ma+x.ngay,k=x.ma+'|'+x.ngay;
  const nut=(t,c,cls)=>`<button type="button" class="btn ${cls} sm" style="flex:1;padding:0 4px;font-size:12px" onclick="${c}">${t}</button>`;
  return `<section class="card" style="gap:7px;padding:11px 12px"><div style="display:flex;align-items:center;gap:6px">${ch('Phạt tiền','do','font-size:10px;padding:1px 7px')}<b style="flex:1;font-size:13px">${esc(ten(x.ma))} · ${dm(x.ngay)}</b><span style="font-size:11px;color:#7A6250">${x.gui?'gửi '+lucVN(x.gui):''}</span></div>
  <div style="font-size:12.5px">Muộn ${x.muon} phút${x.phep?', có phép':', không phép'}</div>
  <div style="display:grid;grid-template-columns:1fr auto 1fr;gap:6px;align-items:center;text-align:center">${o(tien(x.goc),'theo quy chế',DO)}<b style="color:#8C6A55">→</b>${o(x.de?tien(x.de):'Miễn phạt','quản lý đề xuất',XANHD)}</div>
  <div style="font-size:11.5px;color:#7A6250">Điểm KPI Đúng giờ vẫn trừ ${diemMuon(x.muon)} điểm (không đổi theo tiền phạt).</div>
  <div style="font-size:12px;line-height:1.45;background:${NEN};border-radius:9px;padding:7px 9px"><b>Quản lý:</b> ${esc(x.ly)||'—'}<br><b>Kế toán:</b> ${esc(x.kt)||'chưa đối chiếu'}${x.ykKT?'<br><b>Kế toán góp ý:</b> '+esc(x.ykKT):''}</div>
  ${x.rieng.length?`<div style="display:flex;flex-direction:column;gap:4px;border-left:3px solid #8E77C4;padding:2px 0 2px 8px">${x.rieng.slice(-4).map(m=>`<div style="font-size:12px"><span style="color:#5B3FA0;font-weight:700">${ic('lock',10)} ${m.nguoiGui==='Quản lý'?'Quản lý':'Anh/chị'}</span> <span style="font-size:11px;color:#7A6250">${lucVN(m.luc)}</span><br>${esc(m.noiDung)}</div>`).join('')}</div>`:''}
  ${x.hoi==='tl'?ch('✉ Đã có trả lời nội bộ · xem rồi quyết','tim','align-self:flex-start'):''}${x.hoi==='cho'?ch('Đang chờ quản lý trả lời…','tim','align-self:flex-start'):''}
  ${S.sq.hoi===k?`<div style="display:flex;gap:6px;background:#F1ECFA;border:1px dashed #8E77C4;border-radius:9px;padding:7px"><input id="ldHoi" class="o-txt" placeholder="Hỏi riêng quản lý (shipper không thấy)…" style="min-height:38px;flex:1"><button type="button" class="btn sm" style="background:#5B3FA0;color:#fff;border:0" onclick="LD.guiHoi('${x.ma}','${x.ngay}')">Gửi</button><button type="button" class="btn bs sm" onclick="LD.hoi('')">✕</button></div>`:''}
  ${x.hoi==='cho'?'':`<div style="display:flex;gap:5px">${nut('Đồng ý',`LD.quyet('${x.ma}','${x.ngay}','dong')`,'bg')}${nut('Miễn phạt',`LD.quyet('${x.ma}','${x.ngay}','mien')`,'bs')}${nut('Giữ phạt',`LD.quyet('${x.ma}','${x.ngay}','giu')`,'br')}${nut('Số khác',`LD.moKhac('${k}')`,'bs')}</div>`}
  ${mo?`<div style="display:flex;gap:6px;align-items:center;background:#FFF8E6;border:1px solid #F0C98A;border-radius:9px;padding:7px"><span style="font-size:12px;font-weight:600">Phạt</span><input id="ldKhac" class="o-txt" inputmode="numeric" placeholder="số tiền, VD 30000" style="min-height:38px;flex:1"><button type="button" class="btn bp sm" onclick="LD.quyet('${x.ma}','${x.ngay}','khac')">Lưu</button><button type="button" class="btn bs sm" onclick="LD.moKhac('')">✕</button></div>`:''}
  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:11.5px">${x.hoi==='cho'||S.sq.hoi===k?'<span></span>':`<button type="button" onclick="LD.hoi('${k}')" style="min-height:30px;padding:0 10px;border-radius:999px;border:1.5px solid #8E77C4;background:#F1ECFA;color:#5B3FA0;font:700 11.5px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer">${ic('lock',10)} Hỏi quản lý</button>`}<a onclick="moQC('${x.ma}','${x.ngay}')" style="font-weight:700">Trao đổi ngày này ›</a><span style="color:${DO};font-weight:600">hạn ${hanSQ(x.ngay)}</span></div></section>`}
function dsSQK(){const q=Q();return q.traoDoi.filter(t=>(t.loai==='Tự nhận'&&/^Chờ (kế toán|sếp)/.test(t.ttDeXuat||''))||(t.loai==='Đề xuất'&&t.ttDeXuat==='Đang trao đổi')).map(t=>{const p=t.loai==='Đề xuất'?q.traoDoi.filter(x=>x.ma===t.ma&&x.ngay===t.ngay&&x.nguoiGui===t.ma&&String(x.luc)>String(t.luc)).pop():null;return {id:t.id,ma:t.ma,ngay:t.ngay,tn:t.loai==='Tự nhận',diem:t.diem,tc:t.tieuChi||'',nd:t.noiDung||'',sp:p?p.noiDung:'',yk:t.ykKT||''}}).sort((a,b)=>a.ngay<b.ngay?-1:1)}
function thieuChot(m){const q=Q(),cc=q.chamCong.filter(r=>r.ngay.slice(0,7)===m&&r.tt!=='Mở khóa'&&!laNghi(r)),G=nhomNgay(cc);const dc=G.filter(g=>ttKT(g.rows)!=='khop').length,ql=nhomNgay(cc.filter(r=>!daDuyet(r))).length,ph=dsSQ().filter(x=>x.ngay.slice(0,7)===m&&!x.da).length,kp=dsSQK().filter(x=>x.ngay.slice(0,7)===m).length,kmT=(q.kmTT||{})[m],kmN=((D.ld||{}).kmNhan||{})[m],vt=dsViec().filter(v=>v.ngay&&v.ngay.slice(0,7)===m&&v.k!=='gy'&&v.k!=='qh').length;return {kt:[dc?'đối chiếu ảnh '+dc+' ngày':'',ql?'duyệt công '+ql+' ngày':'',kmT!=='lock'?'km tháng chưa chốt':!kmN?'kế toán chưa nhận km':'',vt?vt+' việc tồn của kế toán':''].filter(String),sep:[ph?'phạt '+ph+' việc':'',kp?'KPI '+kp+' việc':''].filter(String)}}
function hashBC(m){const dl=duLieuBaoCao(m);dl.rows.forEach(r=>{delete r.t.somP});const t='bc2|'+JSON.stringify(dl);let h=5381;for(let i=0;i<t.length;i++)h=(h*33+t.charCodeAt(i))|0;return String(h>>>0)}
function dsSQL(hoi){const c=(D.ld||{}).chot||{};return Object.keys(c).filter(m=>((c[m].gui&&!c[m].duyet)||c[m].xinMo)&&(!!c[m].dangHoi&&!c[m].xinMo)===!!hoi).map(m=>Object.assign({m},c[m]))}
function theSQK(x){const mo=S.sq.mo==='K'+x.id,dau=(x.diem>0?'+':'')+x.diem;const nut=(t,c,cls)=>`<button type="button" class="btn ${cls} sm" style="flex:1;padding:0 4px;font-size:12px" onclick="${c}">${t}</button>`;
  return the(`<div style="display:flex;gap:6px;align-items:center">${ch('KPI','lam','font-size:10px;padding:1px 7px')}<b style="font-size:13.5px">${esc(ten(x.ma))} · ${dm(x.ngay)}</b><span style="margin-left:auto;font-size:13px;font-weight:700;color:${x.diem<0?DO:XANHD}">${dau} ${esc(x.tc)}</span></div>
   <div style="font-size:12px;line-height:1.45;background:${NEN};border-radius:9px;padding:7px 9px">${x.tn?'<b>Quản lý tự nhận:</b> ':'<b>Quản lý:</b> '}${esc(x.nd)}${x.sp?'<br><b>Shipper không đồng ý:</b> '+esc(x.sp):''}<br><b>Kế toán góp ý:</b> ${esc(x.yk)||'chưa có'}</div>
   ${mo?`<div style="display:flex;gap:6px"><input id="ldKhacK" type="number" class="o-txt" style="flex:1;min-height:36px" placeholder="Số điểm (VD: -1)">${nut('Chốt',`LD.quyetK('${x.id}','khac')`,'bp')}${nut('Hủy',`LD.moKhac('')`,'bs')}</div>`:`<div style="display:flex;gap:6px">${nut(x.tn?'Đồng ý '+dau:'Giữ '+dau,`LD.quyetK('${x.id}','dong')`,'bg')}${nut(x.tn?'Không duyệt':'Bỏ trừ điểm',`LD.quyetK('${x.id}','bo')`,'br')}${nut('Số khác',`LD.moKhac('K${x.id}')`,'bs')}${nut('Trao đổi',`moQC('${x.ma}','${x.ngay}')`,'bs')}</div>`}`,'gap:7px')}
function theSQL(x){if(x.xinMo)return the(`<div style="display:flex;gap:6px;align-items:center">${ch('Mở khóa','vang','font-size:10px;padding:1px 7px')}<b style="font-size:13.5px">Xin mở khóa bảng lương tháng ${+x.m.slice(5)}</b></div><div style="font-size:12.5px;background:${NEN};border-radius:9px;padding:7px 9px"><b>Kế toán:</b> ${esc(x.xinMo)}</div><div style="display:flex;gap:6px"><button type="button" class="btn bg sm" style="flex:2" onclick="LD.moBL('${x.m}',true)">Đồng ý mở khóa</button><button type="button" class="btn bs sm" style="flex:1" onclick="LD.moBL('${x.m}',false)">Không</button></div>`,'gap:7px');return the(`<div style="display:flex;gap:6px;align-items:center">${ch('Bảng lương','xanh','font-size:10px;padding:1px 7px')}<b style="font-size:13.5px">Bảng lương tháng ${+x.m.slice(5)}</b><span class="sub" style="margin-left:auto">kế toán gửi ${esc(x.gui)}</span></div>
   ${x.url?`<a class="btn bs sm" style="text-decoration:none" href="${esc(x.url)}" target="_blank" rel="noopener" ${x.urlCC?`onclick="window.open('${esc(x.urlCC)}','_blank')"`:''}>Mở bảng chấm công & bảng lương ↗</a>`:''}${x.dangHoi===2?`<div style="font-size:12px;font-weight:700;color:#1F6B3F">✓ Kế toán đã trả lời · xem Trao đổi</div>`:x.dangHoi===1?`<div style="font-size:12px;color:#8A4B10">⏳ Đã hỏi kế toán · chờ trả lời</div>`:''}${(()=>{const t=thieuChot(x.m).sep;return t.length?`<div style="font-size:12px;line-height:1.45;color:#9B1C1C;background:#FDECEC;border-radius:9px;padding:7px 10px"><b>Anh/chị còn chưa quyết:</b> ${t.map(esc).join(' · ')}. Quyết xong ở các mục bên dưới mới duyệt được.</div>`:''})()}
   ${S.sq.mo==='L'+x.m?`<div style="display:flex;gap:6px"><input id="tdBL" class="o-txt" style="flex:1;min-height:36px" placeholder="Hỏi kế toán (chỉ hỏi, không trả bảng về)…"><button type="button" class="btn bp sm" onclick="LD.S.sq.mo=null;LD.guiTD('${x.m}')">Gửi</button><button type="button" class="btn bs sm" onclick="LD.moKhac('')">Hủy</button></div>`
     :S.sq.mo==='T'+x.m?`<div style="display:flex;flex-direction:column;gap:6px;background:#FDECEC;border-radius:9px;padding:7px"><div style="font-size:11.5px;color:#9B1C1C">Trả lại: bảng về kế toán, kế toán xem lại / sửa rồi gửi lại.</div><div style="display:flex;gap:6px"><input id="ldHoiL" class="o-txt" style="flex:1;min-height:36px" placeholder="Lý do trả lại / cần sửa gì…"><button type="button" class="btn br sm" onclick="LD.duyetL('${x.m}',false)">Trả lại</button><button type="button" class="btn bs sm" onclick="LD.moKhac('')">Hủy</button></div></div>`
     :`<div style="display:flex;gap:6px"><button type="button" class="btn bg sm" style="flex:2" onclick="LD.duyetL('${x.m}',true)">Duyệt bảng lương</button><button type="button" class="btn bs sm" style="flex:1" onclick="LD.moKhac('L${x.m}')">Hỏi kế toán</button><button type="button" class="btn br sm" style="flex:1" onclick="LD.moKhac('T${x.m}')">Trả lại</button></div>`}
   <div style="display:flex">${nutTD(x.m,x)}</div>${S.td===x.m?khungTD(x.m,x,'sep'):''}`,'gap:7px')}
function quyetK(id,chon,sua){let x=dsSQK().find(y=>y.id===id);if(!x&&sua){const t=Q().traoDoi.find(y=>y.id===id);if(t)x={id,diem:t.diem,tn:t.loai==='Tự nhận'}}if(!x)return;let d=x.diem;if(chon==='bo')d=0;if(chon==='khac'){const i=$('ldKhacK');if(!i||i.value==='')return baoNhanh('Nhập số điểm');d=+i.value}
  const kq=chon==='dong'?(x.tn?'Sếp đồng ý':'Sếp giữ đề xuất'):chon==='bo'?(x.tn?'Sếp không duyệt':'Sếp bỏ trừ điểm'):'Sếp chốt '+(d>0?'+':'')+d+' điểm';S.sq.mo=null;S.sq.sua=null;
  chayNen('quyetKpiSep',[id,kq,d,!!sua],{lam:()=>{const t=Q().traoDoi.find(y=>y.id===id);if(t)t.ttDeXuat=kq;ve();baoNhanh(sua?'Đã sửa quyết định KPI':'Đã quyết KPI')},hoan:e=>{baoNhanh('Chưa lưu được: '+loiGon(e));ve()}})}
function moBL(m,ok){chayNen('quyetMoBangLuong',[m,ok],{lam:()=>{const c=((D.ld||{}).chot||{})[m];if(c){c.xinMo='';if(ok){c.duyet='';c.gui='';c.dien=''}}ve();baoNhanh(ok?'Đã mở khóa bảng lương':'Đã từ chối')},hoan:()=>ve()})}
function duyetL(m,ok){const g=ok?'':(($('ldHoiL')||{}).value||'').trim();if(!ok&&!g)return baoNhanh('Ghi lý do trả lại');if(ok){const t=thieuChot(m).sep;if(t.length)return baoNhanh('Anh/chị còn việc chưa quyết: '+t.join(' · '))}S.sq.mo=null;
  chayNen('quyetBangLuong',[m,ok,g,ok?duLieuBaoCao(m):null],{lam:()=>{const c=((D.ld||{}).chot||{})[m];if(c){if(ok)c.duyet=lucMay();else{c.gui='';c.traLai=g;c.dangHoi=0}}ve();baoNhanh(ok?'Đang cập nhật số liệu cuối vào bảng rồi khóa…':'Đã trả lại kế toán')},hoan:e=>{baoNhanh('Chưa duyệt được: '+loiGon(e));const c=((D.ld||{}).chot||{})[m];if(c&&ok)c.duyet='';ve()}})}
function manSQ(){const K=dsSQK(),BL=dsSQL(),BLH=dsSQL(1),A=dsSQ(),T=A.filter(x=>!x.da),C=T.filter(x=>x.hoi!=='cho').sort((a,b)=>(b.hoi==='tl')-(a.hoi==='tl')||(a.ngay<b.ngay?-1:1)),H=T.filter(x=>x.hoi==='cho');
  const moc=cong(D.homNay,-45),Da=A.filter(x=>x.da&&String(x.da.luc||D.homNay).slice(0,10)>=moc).sort((a,b)=>String(a.da.luc)<String(b.da.luc)?1:-1);let than='';
  const sec=(c,t,n)=>`<div style="display:flex;align-items:center;gap:6px;margin-top:2px"><span style="width:5px;height:16px;border-radius:3px;background:${c}"></span><b style="font-size:13px">${t}</b><span style="font-size:11.5px;color:#7A6250">${n} việc</span></div>`;
  if(S.sq.tab==='cho'){if(!C.length&&!K.length&&!BL.length)than=the('<div style="text-align:center;padding:18px;color:#7A6250">Không còn việc nào chờ anh/chị ✓</div>');
    else if(!C.length)than='';
    else if(S.sq.xem==='loai')than=`<div style="display:flex;align-items:center;gap:6px;margin-top:2px"><span style="width:5px;height:16px;border-radius:3px;background:${DO}"></span><b style="font-size:13px">Phạt tiền</b><span style="font-size:11.5px;color:#7A6250">${C.length} việc · cũ nhất trước</span></div>`+C.map(theSQ).join('');
    else than=[...new Set(C.map(x=>x.ma))].map(m=>`<div style="display:flex;align-items:center;gap:6px;margin-top:2px"><b style="font-size:13px">${esc(ten(m))}</b><span style="font-size:11.5px;color:#7A6250">${C.filter(x=>x.ma===m).length} việc</span><a onclick="LD.nguoi('${m}','')" style="margin-left:auto;font-size:11.5px;font-weight:700">Xem người ›</a></div>`+C.filter(x=>x.ma===m).map(theSQ).join('')).join('');
    if(BL.length)than=sec(XANHD,'Bảng lương',BL.length)+BL.map(theSQL).join('')+than;if(K.length)than+=sec(LAM,'KPI',K.length)+K.map(theSQK).join('')}
  else if(S.sq.tab==='hoi')than=(BLH.length?sec(XANHD,'Bảng lương · đang hỏi kế toán',BLH.length)+'<div style="font-size:11.5px;color:#7A6250">Hỏi chỉ là trao đổi, bảng vẫn ở chỗ anh/chị. Đọc trả lời rồi bấm Duyệt hoặc Trả lại ngay tại đây.</div>'+BLH.map(theSQL).join(''):'')+(H.length?'<div style="font-size:11.5px;color:#7A6250">Anh/chị đã hỏi quản lý, đang chờ trả lời. Khi quản lý trả lời, việc tự quay về Chờ quyết và nằm trên cùng.</div>'+H.map(theSQ).join(''):'')||the('<div style="text-align:center;padding:18px;color:#7A6250">Không có việc nào đang hỏi.</div>');
  else{const DaK=Q().traoDoi.filter(t=>['Tự nhận','Đề xuất'].indexOf(t.loai)>=0&&/^Sếp/.test(t.ttDeXuat||'')&&String(t.luc).slice(0,10)>=moc).map(t=>({kpi:1,k:'K'+t.id,id:t.id,ma:t.ma,ngay:t.ngay,diem:+t.diem||0,tn:t.loai==='Tự nhận',tc:t.tieuChi||'',kq:t.ttDeXuat,luc:t.luc}));
    const L=Da.map(x=>Object.assign({},x,{k:'P'+x.ma+x.ngay,kq:x.da.kq,luc:x.da.luc})).concat(DaK).sort((a,b)=>String(a.luc)<String(b.luc)?1:-1);
    const nut=(t,c,cls)=>`<button type="button" class="btn ${cls} sm" style="flex:1;padding:0 4px;font-size:12px" onclick="${c}">${t}</button>`;
    const sua=x=>x.kpi?`<div style="display:flex;flex-direction:column;gap:6px;background:#FFF8E6;border:1px solid #F0C98A;border-radius:9px;padding:7px;margin-top:6px"><div style="display:flex;gap:5px">${nut((x.tn?'Đồng ý ':'Giữ ')+(x.diem>0?'+':'')+x.diem,`LD.quyetK('${x.id}','dong',1)`,'bg')}${nut(x.tn?'Không duyệt':'Bỏ trừ điểm',`LD.quyetK('${x.id}','bo',1)`,'br')}</div><div style="display:flex;gap:6px"><input id="ldKhacK" type="number" class="o-txt" style="flex:1;min-height:36px" placeholder="Số điểm khác (VD: -1)">${nut('Lưu',`LD.quyetK('${x.id}','khac',1)`,'bp')}${nut('Hủy',`LD.sqSua('')`,'bs')}</div></div>`
      :`<div style="display:flex;flex-direction:column;gap:6px;background:#FFF8E6;border:1px solid #F0C98A;border-radius:9px;padding:7px;margin-top:6px"><div style="font-size:11.5px;color:#7A6250">Quy chế ${tien(x.goc)} · quản lý đề xuất ${x.de?tien(x.de):'miễn phạt'}</div><div style="display:flex;gap:5px">${nut('Theo đề xuất',`LD.quyet('${x.ma}','${x.ngay}','dong',1)`,'bg')}${nut('Miễn phạt',`LD.quyet('${x.ma}','${x.ngay}','mien',1)`,'bs')}${nut('Giữ phạt',`LD.quyet('${x.ma}','${x.ngay}','giu',1)`,'br')}</div><div style="display:flex;gap:6px"><input id="ldKhac" class="o-txt" inputmode="numeric" placeholder="Số khác, VD 30000" style="flex:1;min-height:36px">${nut('Lưu',`LD.quyet('${x.ma}','${x.ngay}','khac',1)`,'bp')}${nut('Hủy',`LD.sqSua('')`,'bs')}</div></div>`;
    than=the((L.length?L.map(x=>`<div style="padding:7px 0;border-top:1px solid #F0E4D4"><div style="display:flex;gap:8px;align-items:flex-start">${x.kpi?ch('KPI','lam','font-size:10px;padding:1px 7px;flex-shrink:0'):ch('Phạt tiền','do','font-size:10px;padding:1px 7px;flex-shrink:0')}<span style="flex:1;font-size:12.5px"><b>${esc(ten(x.ma))}</b> · ${x.kpi?esc(x.tc)+' '+(x.diem>0?'+':'')+x.diem:'muộn '+x.muon+'p'} ${dm(x.ngay)}<br><span style="color:${/Giữ|không duyệt|Trừ|-/.test(x.kq)?DO:XANHD};font-weight:700">${esc(x.kq)}</span></span><span style="display:flex;flex-direction:column;align-items:flex-end;gap:4px"><span style="font-size:11px;color:#7A6250;white-space:nowrap">${x.luc?lucVN(x.luc):''}</span>${S.sq.sua===x.k?'':`<span style="display:flex;gap:4px"><button type="button" onclick="moQC('${x.ma}','${x.ngay}')" style="min-height:28px;padding:0 9px;border-radius:8px;border:1px solid #E8D9C5;background:#FFFBF5;color:#5C3A22;font:600 11.5px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer">Xem</button><button type="button" onclick="LD.sqSua('${x.k}')" style="min-height:28px;padding:0 9px;border-radius:8px;border:1px solid #E8D9C5;background:#FFFBF5;color:#5C3A22;font:600 11.5px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer">Sửa</button></span>`}</span></div>${S.sq.sua===x.k?sua(x):''}</div>`).join(''):'<div style="padding:10px 0;color:#7A6250">Chưa có việc đã quyết.</div>')+'<div style="font-size:11.5px;color:#7A6250">Hiện việc đã quyết trong 45 ngày gần nhất. Bấm Sửa để đổi quyết định (được đến khi bảng lương tháng đó duyệt); quản lý, kế toán và shipper được báo.</div>','gap:0')}
  return `<div style="padding:10px 12px 16px;display:flex;flex-direction:column;gap:10px">${the(tieu('Chờ anh/chị quyết · '+(T.length+K.length+BL.length),'<span style="font-size:11.5px;color:#7A6250">'+[T.length?T.length+' phạt':'',K.length?K.length+' KPI':'',BL.length?'bảng lương':''].filter(String).join(' · ')+'</span>')+`<div style="font-size:11.5px;line-height:1.45;color:#9B1C1C;background:#FDECEC;border:1px solid #F2B8B0;border-radius:10px;padding:7px 10px"><b>Sếp phản hồi chậm nhất 12h ngày 03 tháng sau.</b> Kế toán vẫn làm và gửi bảng lương; anh/chị quyết xong việc của mình mới duyệt được bảng lương, số liệu tự cập nhật khi duyệt.</div>`)}
  ${pd([['cho','Chờ quyết ('+(C.length+K.length+BL.length)+')'],['hoi','Đang hỏi ('+(H.length+BLH.length)+')'],['da','Đã quyết']],S.sq.tab,'sqTab')}
  ${S.sq.tab==='cho'&&C.length?`<div style="display:flex;align-items:center;gap:6px"><span style="flex:1;font-size:11.5px;color:#7A6250">Xếp theo</span><div style="width:190px">${pd([['loai','Loại việc'],['nguoi','Từng người']],S.sq.xem,'sqXem',true)}</div></div>`:''}${S.sq.tab==='cho'&&typeof LC!=='undefined'?LC.sepViec():''}${than}</div>`}
function quyet(ma,ngay,chon,sua){const x=dsSQ().find(y=>y.ma===ma&&y.ngay===ngay);if(!x)return;let so_=null;
  if(chon==='khac'){const i=$('ldKhac');if(!i||i.value==='')return baoNhanh('Nhập số tiền trước đã');so_=+String(i.value).replace(/\D/g,'')}
  const tien_=chon==='dong'?x.de:chon==='mien'?0:chon==='giu'?x.goc:so_;const kq={dong:'Đồng ý đề xuất: '+(x.de?tien(x.de):'miễn phạt'),mien:'Miễn phạt',giu:'Giữ phạt '+tien(x.goc),khac:'Số khác: '+tien(so_)}[chon];
  S.sq.mo=null;S.sq.sua=null;chayNen('quyetPhatSep',[ma,ngay,kq,tien_,!!sua],{lam:()=>{Q().chamCong.filter(r=>r.ma===ma&&r.ngay===ngay).forEach((r,i)=>{if(!i){r.sepQuyet=kq;r.sepLuc=lucMay();r.phatTT=tien_}});Q().traoDoi.push({id:'tam'+Date.now(),ma,ngay,luc:lucMay(),nguoiGui:'Ban lãnh đạo',noiDung:'Sếp quyết phạt ngày '+dm(ngay)+': '+kq,loai:'',chuDe:'Muộn/phạt',anh:[],daDocQL:true});ve();baoNhanh(sua?'Đã sửa quyết định · mọi người được báo':'Đã quyết · quản lý, kế toán và shipper được báo')},hoan:e=>{baoNhanh('Chưa lưu được: '+loiGon(e));ve()}})}
function guiHoi(ma,ngay){const i=$('ldHoi');const nd=i?i.value.trim():'';if(!nd)return;S.sq.hoi=null;
  chayNen('guiTraoDoiQL',[ma,ngay,nd,'Muộn/phạt',[],'',true],{lam:()=>{Q().traoDoi.push({id:'tam'+Date.now(),ma,ngay,luc:lucMay(),nguoiGui:'Ban lãnh đạo',noiDung:nd,loai:'',chuDe:'Muộn/phạt',anh:[],daDocQL:true,rieng:true});S.sq.tab='hoi';ve();baoNhanh('Đã hỏi riêng quản lý · việc chuyển sang Đang hỏi')},hoan:()=>ve()})}

/* ---------- KHUNG ---------- */
const TAB_LD={home:['Hôm nay','Tổng quan đội ship'],ns:['Nhân sự','Theo tháng: chi tiết · Cả năm: tổng quát'],ng:['Nhân sự','Chi tiết từng người'],sq:['Sếp quyết','Việc cần anh/chị quyết'],dc:['Đối chiếu','Đối chiếu ảnh chấm công trên Zalo'],viec:['Việc','Việc chờ kế toán xử lý'],chot:['Chốt tháng','Bảng công & bảng lương'],tin:['Tin','Hộp thư · gửi thông báo'],nn:['Nhắc nhở','Nhắc nhở · lời khen · thông báo chung'],qd:['Quy định','Giống bản shipper và quản lý đang thấy']};
/* ---------- NHẮC NHỞ ---------- */
const NN_LOAI={nhac:['Nhắc nhở','vang','NHẮC'],khen:['Lời khen','xanh','KHEN'],chung:['Thông báo','lam','THÔNG BÁO CHUNG']};
const loaiTin=cd=>/KHEN/i.test(cd)?'khen':/NHẮC/i.test(cd)?'nhac':'chung';
const gioNN=l=>{const g=String(l||'');return g.slice(8,10)+'/'+g.slice(5,7)+' '+g.slice(11,16)};
const chuDau=ma=>String(ten(ma)).trim().split(/\s+/).pop().charAt(0).toUpperCase();
const anhNho=(a,x)=>(a||[]).map(u=>`<img src="${esc(srcAnh(u,200))}" onerror="anhDuPhong(this,'${/^(https?:|data:)/.test(u)?'data:':esc(u)}',200)" alt="Ảnh" onclick="event.stopPropagation();moAnhBatKy('${esc(u)}')" style="width:${x||64}px;height:${x||64}px;object-fit:cover;border-radius:8px;border:1px solid #E8D9C5;cursor:pointer">`).join('');
function dsNhanNN(){const N=NV().filter(n=>!n.ngayNghi&&n.ma!==D.nv.ma);return [['all','Cả đội']].concat(N.filter(n=>n.vaiTro==='quan_ly').map(n=>[n.ma,'Quản lý']),N.filter(n=>n.vaiTro!=='quan_ly'&&n.vaiTro!=='lanh_dao'&&n.vaiTro!=='ke_toan').map(n=>[n.ma,n.ten.trim().split(/\s+/).slice(-2).join(' ')]))}
function hoiThoai(){const M={},RK={'Quản lý':'quan_ly','Kế toán':'ke_toan','Ban lãnh đạo':'lanh_dao'},K=x=>RK[x]||x;
  (Q().tinGui||[]).forEach(t=>{if(t.guiToi==='ALL')return;const k=loaiTin(t.chuDe);
    if(t.nhan){const key=t.tu,c=M[key]=M[key]||{ma:key,tin:[]};c.tin.push({ai:key,loai:k,txt:t.noiDung,luc:String(t.luc),anh:t.anh,id:t.id,moi:!t.daDoc});(t.msgs||[]).forEach(m=>c.tin.push({ai:m.who==='QL'?'ld':key,txt:m.text,luc:String(m.luc),anh:m.anh,id:t.id,moi:m.who!=='QL'&&!m.docQL}));return}
    t.guiToi.forEach(ma=>{(M[ma]=M[ma]||{ma,tin:[]}).tin.push({ai:'ld',loai:k,txt:t.noiDung,luc:String(t.luc),anh:t.anh,id:t.id})});
    let cuoi=t.guiToi[0];(t.msgs||[]).forEach(m=>{if(m.who!=='QL'){const w=K(m.who);cuoi=w;(M[w]=M[w]||{ma:w,tin:[]}).tin.push({ai:w,txt:m.text,luc:String(m.luc),anh:m.anh,id:t.id,moi:!m.docQL})}
      else (M[cuoi]=M[cuoi]||{ma:cuoi,tin:[]}).tin.push({ai:'ld',txt:m.text,luc:String(m.luc),anh:m.anh,id:t.id})})});
  return Object.values(M).map(c=>{c.tin.sort((a,b)=>a.luc<b.luc?-1:1);c.moi=c.tin.filter(x=>x.moi).length;c.cuoi=c.tin[c.tin.length-1];return c})}
function soNN(){return htMoi()}
function demNN(){const n=soNN(),b=$('soNN');if(b){b.textContent=n;b.classList.toggle('an',!n)}guiBadge()}
function oAnhNN(ds,kho){return `<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap"><label class="btn bs sm" style="cursor:pointer;gap:4px;font-weight:600">${ic('img',15)} Thêm ảnh<input type="file" accept="image/*" multiple onchange="LD.anhNN(this,'${kho}')" style="display:none"></label>${ds.map((a,i)=>`<span style="position:relative"><img src="${a}" alt="Ảnh ${i+1}" style="width:44px;height:44px;object-fit:cover;border-radius:8px;border:1px solid #E8D9C5"><button type="button" aria-label="Bỏ ảnh" onclick="LD.boAnhNN('${kho}',${i})" style="position:absolute;top:-6px;right:-6px;width:18px;height:18px;border-radius:9px;border:0;background:#2B1A10;color:#fff;font-size:10px;cursor:pointer;padding:0">✕</button></span>`).join('')}<span class="sub">${ds.length?ds.length+'/3 ảnh':'tối đa 3 ảnh'}</span></div>`}
function nutTron(on,l,f,x){return `<button type="button" onclick="${f}" aria-pressed="${on}" style="min-height:${x?28:30}px;padding:0 ${x?9:11}px;border-radius:999px;border:1.5px solid ${on?NAU:'#E8D9C5'};background:${on?NAU:'#FFFBF5'};color:${on?KEM:x?'#5C3A22':'#2B1A10'};font:600 ${x?11.5:12.5}px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer">${l}</button>`}
function manNN(){const n=S.nn;if(n.tab==='nhan')n.tab='soan';if(HT.mo)return htThread();if(n.g)return manNNG(n.g);
  const moc7=cong(D.homNay,-6),all=hoiThoai().sort((a,b)=>a.cuoi.luc<b.cuoi.luc?1:-1),ds=all.filter(c=>c.cuoi.luc.slice(0,10)>=moc7||c.moi),an=all.length-ds.length;
  const pd=`<div style="display:flex;background:#EADCC8;border-radius:12px;padding:3px;gap:3px">${[['soan','Soạn tin'],['gui','Đã gửi']].map(([k,l])=>`<button type="button" onclick="LD.nnTab('${k}')" style="flex:1;min-height:36px;border-radius:9px;border:0;background:${n.tab===k?'#FFFBF5':'transparent'};color:#2B1A10;font:${n.tab===k?700:600} 13px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer;${n.tab===k?'box-shadow:0 1px 3px rgba(62,34,22,.15)':''}">${l}</button>`).join('')}</div>`;
  if(n.tab==='nhan')return `<div style="padding:10px 12px;display:flex;flex-direction:column;gap:10px">${pd}${manHopThu()}</div>`;
  if(n.tab==='gui'){const N=NV().filter(x=>!x.ngayNghi&&x.ma!==D.nv.ma).length,toiM=String(D.nv.ma).toUpperCase();
    const L=(Q().tinGui||[]).filter(t=>!t.nhan).slice().sort((a,b)=>String(a.luc)<String(b.luc)?1:-1);
    return `<div style="padding:10px 12px;display:flex;flex-direction:column;gap:10px">${pd}`+the(tieu('Đã gửi · 45 ngày',`<span class="sub">${L.length} tin</span>`)+(L.length?L.map(t=>{const k=loaiTin(t.chuDe),all=t.guiToi==='ALL',tong=all?N:t.guiToi.length,xem=(t.docBoi||[]).filter(m=>String(m).toUpperCase()!==toiM).length,tl=(t.msgs||[]).filter(m=>m.who!=='QL').length;
      return `<div onclick="LD.nnG('${t.id}')" style="display:flex;flex-direction:column;gap:3px;padding:8px 0;border-top:1px solid #F0E4D4;cursor:pointer"><span style="display:flex;gap:6px;align-items:center">${ch(NN_LOAI[k][0],NN_LOAI[k][1],'font-size:10px;padding:1px 7px')}<b style="font-size:12.5px;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">→ ${all?'Cả đội':t.guiToi.map(m=>esc(ten(m))).join(', ')}</b><span class="sub" style="margin-left:auto;flex-shrink:0">${gioNN(t.luc)}</span></span><span style="font-size:12px;color:#5C3A22;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${(t.anh||[]).length?'📷 ':''}${esc(boDinhDang(t.noiDung))}</span><span style="font-size:11px;color:${xem>=tong?XANHD:CAM};font-weight:600">${Math.min(xem,tong)}/${tong} đã xem${tl?' · '+tl+' trả lời':''}</span></div>`}).join(''):'<div class="sub" style="padding:8px 0">Chưa gửi tin nào trong 45 ngày.</div>'),'gap:2px')+'</div>'}
  const L=NN_LOAI[n.loai],soan=the(`<div style="display:flex;gap:5px">${Object.keys(NN_LOAI).map(k=>nutTron(n.loai===k,NN_LOAI[k][0],`LD.nnLoai('${k}')`)).join('')}</div>
    <div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center"><span class="sub">Gửi tới:</span>${dsNhanNN().map(([m,l])=>{const on=n.toi.indexOf(m)>=0;return nutTron(on,(on?'✓ ':'')+esc(l),`LD.togToi('${m}')`,1)}).join('')}</div>
    ${thanhDD('nnTxt')}<textarea id="nnTxt" class="o-txt" style="min-height:70px;padding:9px 10px;resize:vertical" placeholder="Nội dung…" oninput="LD.S.nn.txt=this.value">${esc(n.txt)}</textarea>${oAnhNN(n.anh,'soan')}
    <button type="button" class="btn bp" onclick="LD.guiNN()">Gửi ${L[0].toLowerCase()}</button>`);
  const list=`<div style="display:flex;flex-direction:column;gap:6px"><b style="font-size:13px;color:#5C3A22;padding:0 2px">Hội thoại${htMoi()?' · '+htMoi()+' chưa đọc':''}</b>${htList()}</div>`;
  return `<div style="padding:10px 12px;display:flex;flex-direction:column;gap:10px">${pd}${soan}${list}</div>`}
function dauNN(t,p,phai){return `<div style="display:flex;align-items:center;gap:8px;padding:8px 12px;background:#FFFBF5;border-bottom:1px solid #E8D9C5;position:sticky;top:0;z-index:2"><button type="button" onclick="LD.nnVe()" aria-label="Quay lại" style="width:34px;height:36px;border:0;background:transparent;color:${NAU};cursor:pointer;display:flex;align-items:center;justify-content:center">${ic('back',20)}</button><div style="flex:1;min-width:0"><div style="font-size:14.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${t}</div><div class="sub">${p}</div></div>${phai||''}</div>`}
function manNNT(ma){const c=hoiThoai().find(x=>x.ma===ma)||{ma,tin:[]};let ngay='';
  const tin=(Q().tinGui||[]).filter(t=>t.guiToi!=='ALL'&&t.guiToi.indexOf(ma)>=0).sort((a,b)=>(a.guiToi.length===1?0:1)-(b.guiToi.length===1?0:1)||(String(a.luc)<String(b.luc)?1:-1))[0];
  const B=c.tin.map(m=>{const d=m.luc.slice(0,10),sep=d!==ngay?`<div style="text-align:center;font-size:10.5px;color:#7A6250;margin:6px 0 2px">${dm(d)} · ${THU[thu(d)]}</div>`:'';ngay=d;const ld=m.ai==='ld';
    return sep+`<div style="display:flex;flex-direction:column;align-items:${ld?'flex-end':'flex-start'};gap:3px">${m.loai?ch(NN_LOAI[m.loai][0],NN_LOAI[m.loai][1],'font-size:9.5px;padding:0 6px'):''}${m.txt?`<div style="max-width:80%;padding:7px 11px;border-radius:14px;${ld?`background:${NAU};color:${KEM};border-bottom-right-radius:4px`:'background:#FFFBF5;border:1px solid #E8D9C5;border-bottom-left-radius:4px'};font-size:13px;line-height:1.45;white-space:pre-wrap">${esc(m.txt)}</div>`:''}${(m.anh||[]).length?`<div style="display:flex;gap:4px">${anhNho(m.anh)}</div>`:''}<span style="font-size:10px;color:#7A6250">${ld?'Bạn':esc(ten(m.ai).split(' ').pop())} · ${m.luc.slice(11,16)}</span></div>`}).join('');
  return dauNN(esc(ten(ma)),'Tin nhắn riêng · cũ → mới',`<button type="button" onclick="LD.nguoi('${ma}','')" style="border:0;background:transparent;color:${CAM};font:700 12px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer">Hồ sơ ›</button>`)
   +`<div style="padding:10px 12px;display:flex;flex-direction:column;gap:6px">${B||'<div class="sub" style="text-align:center;padding:20px 0">Chưa có tin nào với người này.</div>'}</div>`
   +(tin?`<div style="position:sticky;bottom:0;background:${NEN};border-top:1px solid #E8D9C5;padding:8px 12px;display:flex;flex-direction:column;gap:6px">${S.nn.repAnh.length?oAnhNN(S.nn.repAnh,'rep'):''}<div style="display:flex;gap:6px"><label aria-label="Thêm ảnh" style="width:40px;min-height:40px;flex-shrink:0;border-radius:10px;border:1px solid #D9C4A8;background:#FFFBF5;color:${NAU};display:flex;align-items:center;justify-content:center;cursor:pointer">${ic('img',18)}<input type="file" accept="image/*" multiple onchange="LD.anhNN(this,'rep')" style="display:none"></label><input id="nnRep" class="o-txt" style="flex:1;font-size:14px" placeholder="Trả lời ${esc(ten(ma).split(' ').pop())}…" value="${esc(S.nn.rep)}" oninput="LD.S.nn.rep=this.value"><button type="button" onclick="LD.repNN('${tin.id}')" style="min-width:58px;border-radius:10px;border:0;background:${NAU};color:${KEM};font-weight:700;cursor:pointer">Gửi</button></div></div>`
     :`<div class="sub" style="padding:8px 12px;text-align:center">Muốn nhắn người này, soạn tin mới ở mục Soạn tin.</div>`)}
function manNNG(id){const t=(Q().tinGui||[]).find(x=>String(x.id)===String(id));if(!t){S.nn.g=null;return manNN()}
  const all=t.guiToi==='ALL',k=loaiTin(t.chuDe),doc=(t.docBoi||[]).map(m=>String(m).toUpperCase()),nhan=all?NV().filter(x=>!x.ngayNghi&&x.ma!==D.nv.ma):t.guiToi.map(m=>NV().find(x=>x.ma===m)||{ma:m,ten:m}),xem=nhan.filter(x=>doc.indexOf(String(x.ma).toUpperCase())>=0).length;
  return dauNN(NN_LOAI[k][0]+' → '+(all?'Cả đội':esc(t.guiToi.map(ten).join(', '))),'Gửi '+gioNN(t.luc))+`<div style="padding:10px 12px;display:flex;flex-direction:column;gap:10px">`
   +the(`${ch(NN_LOAI[k][0],NN_LOAI[k][1])}<div style="font-size:13.5px;line-height:1.5;white-space:pre-wrap">${fmtTin(t.noiDung)}</div>${(t.anh||[]).length?`<div style="display:flex;gap:6px;flex-wrap:wrap">${anhNho(t.anh,72)}</div>`:''}`)
   +the(tieu('Người nhận',`<span class="sub">${xem}/${nhan.length} đã xem</span>`)+nhan.map(x=>{const da=doc.indexOf(String(x.ma).toUpperCase())>=0,tl=(t.msgs||[]).filter(m=>m.who===x.ma).length;return `<div ${all?'':`onclick="LD.nnT('${x.ma}')"`} style="display:flex;align-items:center;gap:8px;padding:7px 0;border-top:1px solid #F0E4D4;font-size:12.5px;${all?'':'cursor:pointer'}"><span style="flex:1">${esc(x.ten)}${tl?` <span class="sub">· ${tl} trả lời</span>`:''}</span><span style="color:${da?XANHD:CAM};font-weight:600">${da?'✓ đã xem':'chưa xem'}</span>${all?'':'›'}</div>`}).join('')+(all?'<div class="sub">Thông báo chung không có trao đổi, chỉ theo dõi ai đã xem.</div>':''),'gap:2px')+'</div>'}
async function anhNN(inp,kho){const ds=kho==='rep'?S.nn.repAnh:S.nn.anh;for(const f of [...inp.files].filter(f=>String(f.type).indexOf('image/')===0).slice(0,3-ds.length)){try{ds.push(await nhoAnh(f))}catch(e){}}inp.value='';ve()}
function guiNN(){const n=S.nn,txt=String(n.txt||'').trim();if(!n.toi.length)return baoNhanh('Chọn người nhận');if(!txt)return baoNhanh('Viết nội dung tin');
  const all=n.toi.indexOf('all')>=0,to=all?'ALL':n.toi.slice(),anh=n.anh.slice(),tp=n.loai;
  const p={tp,guiToi:to,noiDung:txt,anh:anh.map(a=>({data:a.split(',')[1],mime:'image/jpeg'}))};
  chayNen('guiTinQuanLy',[p],{lam:()=>{Q().tinGui=(Q().tinGui||[]).concat([{id:'tam'+Date.now(),luc:lucMay(),chuDe:NN_LOAI[tp][2],noiDung:txt,guiToi:to,docBoi:[],msgs:[],moi:false,anh}]);n.txt='';n.anh=[];ve();baoNhanh('Đã gửi '+NN_LOAI[tp][0].toLowerCase())},
    hoan:e=>{n.txt=txt;n.anh=anh;baoNhanh('Chưa gửi được: '+loiGon(e));if(S.tab==='nn')ve()},giuMan:true})}
function repNN(id){const n=S.nn,t=String(n.rep||'').trim(),a=n.repAnh.slice();if(!t&&!a.length)return;
  chayNen('traLoiTinQuanLy',[id,t,a.map(x=>({data:x.split(',')[1],mime:'image/jpeg'}))],{lam:()=>{const tin=(Q().tinGui||[]).find(x=>x.id===id);if(tin){tin.msgs=(tin.msgs||[]).concat([{who:'QL',luc:lucMay(),text:t,anh:a,docQL:true}]);tin.moi=false}n.rep='';n.repAnh=[];ve();setTimeout(()=>{$('tabLD').scrollTop=1e6},30)},
    hoan:()=>{n.rep=t;n.repAnh=a;if(S.tab==='nn')ve()},giuMan:true})}
function docNN(ma){const RK={'Quản lý':'quan_ly','Kế toán':'ke_toan','Ban lãnh đạo':'lanh_dao'};(Q().tinGui||[]).forEach(t=>{let co=false;if(t.nhan&&t.tu===ma&&!t.daDoc){t.daDoc=true;try{google.script.run.danhDauDaDoc(doc('jship_token'),t.id)}catch(e){}}(t.msgs||[]).forEach(m=>{if((RK[m.who]||m.who)===ma&&!m.docQL){m.docQL=true;co=true}});if(co){t.moi=false;if(String(t.id).indexOf('tam')!==0)try{google.script.run.docTraLoiTinQL(doc('jship_token'),t.id)}catch(e){}}})}
/* ---------- KẾ TOÁN: ĐỐI CHIẾU ẢNH ---------- */
const laKT=()=>D.nv.vaiTro==='ke_toan';
function ttKT(rows){if(rows.some(r=>r.tt==='Mở khóa'))return 'hoi';const v=rows.map(r=>String(r.kt||''));if(v.length&&v.every(x=>/^Khớp/.test(x)))return 'khop';if(v.some(x=>/^(Hỏi QL|Lệch)/.test(x)))return 'hoi';return 'cho'}
function dcThang(){const m0=thangNay();return +D.homNay.slice(8)<=10?[thangTruoc(m0),m0]:[m0]}
function laNVQL(ma){const n=(Q().nv||[]).find(x=>x.ma===ma);return !!(n&&n.vaiTro==='quan_ly')}
function dsDC(){const q=Q(),f=S.dc;return nhomNgay(q.chamCong.filter(r=>r.ngay<=D.homNay&&!laNghi(r)&&r.ngay.slice(0,7)===f.m&&(!f.ma||r.ma===f.ma))).map(g=>Object.assign(g,{tt:ttKT(g.rows)}))}
function soChuaDC(){const ms=dcThang();return nhomNgay(Q().chamCong.filter(r=>r.ngay<=D.homNay&&!laNghi(r)&&ms.indexOf(r.ngay.slice(0,7))>=0)).filter(g=>ttKT(g.rows)==='cho').length}
function manDC(){const f=S.dc,ms=dcThang();if(!f.m||ms.indexOf(f.m)<0)f.m=ms[0];if(!f.loai)f.loai='thieu';if(f.tt==='lech')f.tt='hoi';
  const all=dsDC(),dem={cho:0,hoi:0,khop:0};all.forEach(g=>dem[g.tt]++);const L=all.filter(g=>g.tt===f.tt).sort((a,b)=>a.ngay<b.ngay?-1:a.ngay>b.ngay?1:(ten(a.ma)<ten(b.ma)?-1:1));
  const soXN=all.filter(g=>g.tt==='cho'&&g.rows.some(r=>/^QL xác nhận/.test(r.kt||''))).length;
  const chipM=t=>{const con=nhomNgay(Q().chamCong.filter(r=>r.ngay<=D.homNay&&!laNghi(r)&&r.ngay.slice(0,7)===t)).filter(g=>ttKT(g.rows)==='cho').length;return `<button type="button" onclick="LD.dcM('${t}')" style="flex:1;min-height:36px;border-radius:9px;border:1.5px solid ${f.m===t?NAU:'#E8D9C5'};background:${f.m===t?NAU:'#FFFBF5'};color:${f.m===t?KEM:'#2B1A10'};font:700 12.5px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer">Tháng ${+t.slice(5)} <span style="font-weight:600;color:${f.m===t?'#F0B860':(con?DO:XANHD)}">· ${con?'còn '+con+' công chưa đối chiếu':'đã đối chiếu hết ✓'}</span></button>`};
  const nvs=[...new Set(Q().chamCong.map(r=>r.ma))].map(ma=>[ma,ten(ma)]).sort((a,b)=>a[1]<b[1]?-1:1);
  const tabs=`<div style="display:flex;background:#EADCC8;border-radius:11px;padding:3px;gap:3px">${[['cho','Chưa đối chiếu',DO],['hoi','Đang hỏi quản lý',CAM],['khop','Đã khớp',XANHD]].map(([k,l,c])=>`<button type="button" onclick="LD.dcTT('${k}')" style="flex:1;min-height:34px;border-radius:8px;border:0;background:${f.tt===k?'#FFFBF5':'transparent'};color:#2B1A10;font:${f.tt===k?700:600} 12px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer">${l} <b style="color:${c}">${dem[k]}</b></button>`).join('')}</div>`;
  const motNguoi=!!f.ma;let ngay='';
  const B='min-height:32px;padding:0 9px;border-radius:8px;font:700 12px \'Be Vietnam Pro\',system-ui,sans-serif;cursor:pointer';
  const rows=L.map(g=>{const k=g.ma+'|'+g.ngay,r0=g.rows[0],rl=g.rows[g.rows.length-1],muon=g.rows.reduce((a,r)=>a+(r.muon||0),0),ot=g.rows.reduce((a,r)=>a+(r.ot||0),0),ca=[...new Set(g.rows.map(r=>/ngoài/i.test(r.ca)?'Ngoài ca':'Ca '+String(r.ca).replace(/^Ca\s*/i,'')))].join(' + ');
    const kt=g.rows.map(r=>r.kt).find(x=>x)||'',xn=/^QL xác nhận/.test(kt),qlNgay=laNVQL(g.ma),moK=g.rows.some(r=>r.tt==='Mở khóa'),mo=f.mo===k,sua=f.sua===k,ghi=[...new Set(g.rows.map(r=>r.ghiChu).filter(String))].join(' · ');
    const sep=!motNguoi&&g.ngay!==ngay?`<div style="font-size:11.5px;font-weight:700;color:${NAU};background:#F3E7D6;border-radius:7px;padding:4px 8px;margin-top:8px">${THU_DAY[thu(g.ngay)]} ${dm(g.ngay)}</div>`:'';ngay=g.ngay;

    const choDuyetQL=qlNgay&&g.tt==='khop'&&!g.rows.every(daDuyet);
    const tdN=(Q().traoDoi||[]).filter(t=>t.ma===g.ma&&t.ngay===g.ngay),moiN=tdN.some(t=>t.nguoiGui===g.ma&&!t.daDocQL);
    const nutXem=`<button type="button" onclick="moQC('${g.ma}','${g.ngay}')" style="${B};position:relative;font-weight:600;border:1px solid #E8D9C5;background:#FFFBF5;color:#5C3A22">Xem</button>`;
    let nut;
    if(g.tt==='cho'||sua||(g.tt==='hoi'&&/^Lệch/.test(kt)&&!moK)) nut=`<button type="button" onclick="LD.dcMo('${k}')" style="${B};height:30px;min-height:30px;border:1.5px solid #E5A79F;background:#FFFBF5;color:${DO}">${qlNgay?'Sai giờ':'Hỏi QL'}</button><button type="button" onclick="LD.dcKhop('${g.ma}','${g.ngay}')" style="${B};height:30px;min-height:30px;border:0;background:${XANHD};color:#fff">✓ Khớp</button>`;
    else if(g.tt==='hoi') nut='';
    else if(qlNgay&&g.rows.every(daDuyet)) nut=`<span style="font-size:11.5px;font-weight:700;color:${XANHD}">✓ Khớp · đã duyệt</span>${nutXem}<button type="button" onclick="LD.dcMo('${k}')" style="${B};font-weight:600;border:1px solid #E8D9C5;background:#FFFBF5;color:#5C3A22">Duyệt lại</button>`;
    else nut=(choDuyetQL?`<button type="button" onclick="moDY('${k}')" style="${B};border:0;background:${NAU};color:${KEM}">Duyệt công</button>`:`<span style="font-size:11.5px;font-weight:700;color:${XANHD}">✓ Khớp</span>`)+nutXem+`<button type="button" onclick="LD.dcSua('${k}')" style="${B};font-weight:600;border:1px solid #E8D9C5;background:#FFFBF5;color:#5C3A22">Sửa</button>`;
    const dsGio=g.rows.filter(r=>!laNghi(r)),gioIn=dsGio.length>1?dsGio.map((r,i)=>`<div class="dcCa" data-ca="${esc(chuCa(r).length?'Ca '+r.ca:'Ngoài ca')}" data-vao="${esc(r.vao||'')}" data-ra="${esc(r.ra||'')}" style="display:flex;gap:6px;align-items:center;font-size:12px;flex-wrap:wrap"><b style="min-width:58px">${esc(chuCa(r).length?'Ca '+r.ca:'Ngoài ca')}</b><label style="display:flex;align-items:center;gap:4px">Vào <input type="time" class="o-txt dcV" style="min-height:34px;width:104px" value="${esc(r.vao||'')}"></label><label style="display:flex;align-items:center;gap:4px">Ra <input type="time" class="o-txt dcR" style="min-height:34px;width:104px" value="${esc(r.ra||'')}"></label></div>`).join('')+'<div style="font-size:11px;color:#7A6250">Sửa giờ ca nào lệch; ca không sửa coi như khớp.</div>':`<div style="display:flex;gap:8px;align-items:center;font-size:12px"><label style="display:flex;align-items:center;gap:4px">Vào <input id="dcVao" type="time" class="o-txt" style="min-height:34px;width:112px" value="${esc(r0.vao||'')}"></label><label style="display:flex;align-items:center;gap:4px">Ra <input id="dcRa" type="time" class="o-txt" style="min-height:34px;width:112px" value="${esc(rl.ra||'')}"></label></div>`;
    const seg=`<div style="display:flex;gap:5px">${[['thieu','Thiếu ảnh check-in/out'],['lech','Lệch giờ khai với ảnh']].map(([x,l])=>`<button type="button" onclick="LD.dcLoai('${x}')" style="${B};flex:1;border:1.5px solid ${f.loai===x?DO:'#E8D9C5'};background:${f.loai===x?'#FDE4E1':'#FFFBF5'};color:${f.loai===x?DO:'#5C3A22'}">${l}</button>`).join('')}</div>`;
    const form=!mo?'':qlNgay&&g.tt==='khop'&&g.rows.every(daDuyet)?`<div style="display:flex;flex-direction:column;gap:6px;background:#F4ECE2;border-radius:9px;padding:8px;margin-top:6px"><div style="font-size:11.5px;color:#7A6250">Mở lại phần duyệt công (giữ dấu khớp ảnh). Việc quay lại mục "Ngày công quản lý" để bạn duyệt lại; quản lý nhận tin báo.</div><input id="dcGhi" class="o-txt" style="min-height:36px" placeholder="Lý do duyệt lại (VD: tính nhầm OT)"><div style="display:flex;gap:6px"><button type="button" class="btn bs sm" style="flex:1" onclick="LD.dcMo('')">Hủy</button><button type="button" class="btn bp sm" style="flex:2" onclick="LD.dcDuyetLai('${g.ma}','${g.ngay}')">Mở lại để duyệt lại</button></div></div>`:qlNgay?`<div style="display:flex;flex-direction:column;gap:6px;background:#FDF3F1;border-radius:9px;padding:8px;margin-top:6px"><div style="font-size:11.5px;color:#7A6250">Ngày công của quản lý: kế toán chốt giờ theo ảnh Zalo, ngày công trả về quản lý sửa lại.</div>${gioIn}<input id="dcGhi" class="o-txt" style="min-height:36px" placeholder="Ghi chú (VD: ảnh vào ca lúc 07:20)"><div style="display:flex;gap:6px"><button type="button" class="btn bs sm" style="flex:1" onclick="LD.dcMo('')">Hủy</button><button type="button" class="btn bp sm" style="flex:2" onclick="LD.dcHoi('${g.ma}','${g.ngay}','traQL')">Trả quản lý sửa theo giờ này</button></div></div>`
      :`<div style="display:flex;flex-direction:column;gap:6px;background:#FDF3F1;border-radius:9px;padding:8px;margin-top:6px"><div style="font-size:11.5px;color:#7A6250">Chưa khớp được → nhờ quản lý xác nhận giờ. Quản lý trả lời xong sẽ quay lại đây.</div>${seg}${f.loai==='lech'?'<div style="font-size:11.5px;color:#7A6250">Ghi giờ theo ảnh Zalo:</div>'+gioIn:''}<input id="dcGhi" class="o-txt" style="min-height:36px" placeholder="${f.loai==='lech'?'Ghi chú (không bắt buộc)':'Thiếu ảnh nào? VD: check-in sáng'}"><div style="display:flex;gap:6px"><button type="button" class="btn bs sm" style="flex:1" onclick="LD.dcMo('')">Hủy</button><button type="button" class="btn bp sm" style="flex:2" onclick="LD.dcHoi('${g.ma}','${g.ngay}','')">Gửi quản lý xác nhận</button></div></div>`;
    const cR=g.rows.filter(r=>chuCa(r).length),nR=g.rows.filter(r=>!laNghi(r)&&!chuCa(r).length),dxs=(Q().donXa||[]).filter(d=>d.ma===g.ma&&d.ngay===g.ngay);
    const ct=cR.map(r=>`<div>Ca ${esc(String(r.ca).replace(/\+/g,' + '))}: <b>${esc(r.vao||'?')} → ${esc(r.ra||'?')}</b>${r.muon?` · <span style="color:${DO}">muộn ${r.muon}p${r.phepRaw?' ('+esc(r.phepRaw)+')':''}</span>`:''}${r.som?` · về sớm ${r.som}p${r.lyDoSom?' ('+esc(r.lyDoSom)+')':''}`:''}${r.ot?` · OT ${r.ot}p`:''}</div>`).join('')
      +nR.map(r=>{const n=tachNgoai(r);return `<div>Ngoài ca: <b>${esc(r.vao||'?')} → ${esc(r.ra||'?')}</b> · ${r.ot||0}p · ${esc(n.lyDo)}${n.note?' ('+esc(n.note)+')':''}</div>`}).join('')
      +(dxs.length?`<div>Đơn xa: ${esc([...new Set(dxs.map(d=>d.ten))].join(', '))}</div>`:'')
      +(new Set(cR.map(r=>String(r.ca).replace(/\s/g,''))).size<cR.length?`<div style="color:${DO};font-weight:700">⚠ Trùng ca: cùng một ca có 2 dòng, công/OT có thể bị tính 2 lần. Báo người phụ trách dọn trùng trước khi khớp.</div>`:'');
    const dong1=motNguoi?`<b>${THU[thu(g.ngay)]} ${dm(g.ngay)}</b>${qlNgay?` · <span style="color:${LAM};font-weight:700">quản lý</span>`:''}`:`<b>${esc(ten(g.ma))}</b>${qlNgay?` · <span style="color:${LAM};font-weight:700">quản lý</span>`:''}`;
    const dong2=`<div style="font-size:12px;line-height:1.5;color:#3E2216">${ct}</div>`;
    const ktDong=/^Quên ảnh/.test(kt)?`<span style="color:${LAM}">${esc(kt)}</span>`:/^Giờ chốt/.test(kt)?`<span style="color:${CAM}">${moK?'Đã chốt giờ '+esc(gioChotCua(kt))+' · chờ shipper sửa và gửi lại':'Shipper đã sửa theo giờ chốt '+esc(gioChotCua(kt))+' · đối chiếu lại'}</span>`
      :xn?`<span style="color:${XANHD};font-weight:700">Quản lý xác nhận giờ khai${esc(kt.replace(/^QL xác nhận giờ khai/,''))} → bấm Khớp</span>`:/^Hỏi QL/.test(kt)?`<span style="color:${CAM}">${esc(kt.replace(/^Hỏi QL · /,'Đã hỏi quản lý: ').replace(/ · QL đang hỏi shipper$/,' · quản lý đang hỏi shipper'))}</span>`:/^Lệch/.test(kt)?`<span style="color:${CAM}">${esc(kt)}</span>`:'';
    const dong3=[ghi?'📝 '+esc(ghi):'',ktDong].filter(String).join('<br>');
    return sep+`<div style="padding:7px 0;border-top:${sep?'0':'1px solid #F0E4D4'}"><div style="display:flex;align-items:center;gap:8px"><div style="flex:1;min-width:0;font-size:13px;line-height:1.45"><div style="display:flex;align-items:center;gap:6px"><span style="flex:1;min-width:0">${dong1}</span>${g.tt==='khop'&&!sua?'':(()=>{const td=(Q().traoDoi||[]).filter(t=>t.ma===g.ma&&t.ngay===g.ngay),moi=td.some(t=>t.nguoiGui===g.ma&&!t.daDocQL);return `<button type="button" onclick="moQC('${g.ma}','${g.ngay}')" aria-label="Trao đổi" style="position:relative;width:32px;height:30px;border-radius:8px;border:1px solid #E8D9C5;background:#FFFBF5;font-size:14px;cursor:pointer;flex-shrink:0">💬${td.length?`<span style="position:absolute;top:-6px;right:-6px;min-width:16px;height:16px;border-radius:8px;background:${moi?DO:'#8C7B6B'};color:#fff;font:700 10px/16px system-ui;padding:0 3px">${td.length}</span>`:''}</button>`})()}${nut}</div>${dong2}${dong3?`<div style="font-size:11.5px;color:#7A6250">${dong3}</div>`:''}</div></div>${form}</div>`}).join('');
  return `<div style="padding:10px 12px 16px;display:flex;flex-direction:column;gap:8px">
   <div style="display:flex;gap:5px">${ms.map(chipM).join('')}</div>
   <select onchange="LD.dcNV(this.value)" class="o-txt" style="min-height:36px;font-size:12.5px"><option value="">Tất cả nhân viên · xếp theo ngày</option>${nvs.map(([m,t])=>`<option value="${m}"${f.ma===m?' selected':''}>${esc(t)}</option>`).join('')}</select>
   ${tabs}
   ${soXN&&f.tt!=='cho'?`<div style="font-size:11.5px;color:${XANHD};background:#DDF1E4;border-radius:9px;padding:6px 10px">${soXN} ngày quản lý đã xác nhận giờ · chờ bạn bấm Khớp ở "Chưa đối chiếu".</div>`:''}
   ${the((motNguoi?`<div style="font-size:14px;font-weight:700;padding:6px 0 2px">${esc(ten(f.ma))}</div>`:'')+(L.length?rows:`<div style="padding:16px 0;text-align:center;color:#7A6250;font-size:12.5px">${f.tt==='cho'?'✓ Tháng '+(+f.m.slice(5))+' đã đối chiếu hết.':'Không có ngày nào.'}</div>`)+`<div class="sub" style="padding-top:8px">Khớp = giờ khai đúng ảnh Zalo (hoặc ghi chú đã giải thích đủ). Không khớp được → Hỏi QL. Ngày công của quản lý: khớp ảnh rồi bấm "Duyệt công". Tháng trước hiện đến hết mùng 10.</div>`,'gap:0;padding:4px 12px 10px')}</div>`}
function dcGhi(ma,ngay,kq,giaTri){const k=ma+'|'+ngay,cu=Q().chamCong.filter(r=>r.ma===ma&&r.ngay===ngay).map(r=>[r,r.kt]);
  chayNen('ktDoiChieu',[ma,ngay,kq],{lam:()=>{cu.forEach(([r])=>{r.kt=giaTri;r.ktLuc=lucMay()});if(S.dc.mo===k)S.dc.mo=null;if(S.dc.sua===k)S.dc.sua=null;ve()},hoan:e=>{cu.forEach(([r,v])=>r.kt=v);baoNhanh('Chưa lưu được: '+loiGon(e));if(S.tab==='dc')ve()},giuMan:true})}
/* ---------- KẾ TOÁN v2 ---------- */
const NAV_KT=[['home','Hôm nay','<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"></path>'],['dc','Đối chiếu','<rect x="3" y="4" width="18" height="16" rx="2"></rect><circle cx="9" cy="10" r="2"></circle><path d="M21 16l-5-5-8 9"></path>','soSQ'],['viec','Việc','<path d="M9 6h11M9 12h11M9 18h11"></path><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"></path>','soViec'],['ns','Nhân sự','<circle cx="9" cy="8" r="3.5"></circle><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"></path><path d="M16 4.5a3.2 3.2 0 0 1 0 6.2M18 14.8c2 .7 3.2 2.4 3.6 5.2"></path>'],['chot','Chốt tháng','<rect x="4" y="3" width="16" height="18" rx="2"></rect><path d="M4 9h16M4 15h16M10 3v18"></path>'],['qd','Quy định','<path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"></path><path d="M20 4h-5a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h6z"></path>']];
let NAV_GOC='';
const badge=id=>`<span id="${id}" class="an" style="position:absolute;top:4px;left:calc(50% + 6px);min-width:17px;height:17px;padding:0 4px;box-sizing:border-box;border-radius:9px;background:#D93B2B;color:#fff;font-size:10px;font-weight:700;display:flex;align-items:center;justify-content:center"></span>`;
function dungNav(){const n=$('navLD');if(!NAV_GOC)NAV_GOC=n.innerHTML;
  if(laKT())n.innerHTML=NAV_KT.map(([k,l,p,b])=>`<a data-ld="${k}" style="position:relative"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>${b?badge(b):''}${l}</a>`).join('');else n.innerHTML=NAV_GOC;
  n.querySelectorAll('a').forEach(a=>a.onclick=()=>tab_(a.dataset.ld));
  let h=$('ktIcon');if(!h){h=document.createElement('div');h.id='ktIcon';h.style.cssText='display:flex;gap:2px';$('hNguoi').after(h)}
  h.innerHTML=laKT()?`<button type="button" onclick="LD.tab('tin')" aria-label="Tin" style="position:relative;width:38px;height:40px;border:0;background:transparent;color:${KEM};cursor:pointer;display:flex;align-items:center;justify-content:center"><svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"></path><path d="M10 20a2 2 0 0 0 4 0"></path></svg><span id="soTinKT" class="an" style="position:absolute;top:3px;right:2px;min-width:16px;height:16px;padding:0 4px;box-sizing:border-box;border-radius:8px;background:#D93B2B;color:#fff;font-size:10px;font-weight:700;display:flex;align-items:center;justify-content:center"></span></button>`:'';h.classList.toggle('an',!laKT())}
/* Việc của kế toán */
function dsViec(){const q=Q(),V=[];
  q.traoDoi.filter(t=>t.loai==='Xin mở khóa'&&t.ttDeXuat==='Chờ kế toán').forEach(t=>{const qlXin=t.nguoiGui!==t.ma;V.push({k:'mk',id:t.id,ma:t.ma,ngay:t.ngay,luc:t.luc,anh:t.anh,t:'Xin mở khóa · '+ten(t.ma)+' · '+dm(t.ngay)+(qlXin?' · do quản lý xin':''),s:'"'+t.noiDung+'" · '+(qlXin?(laNVQL(t.ma)?'quản lý xin mở ngày công của chính mình':'quản lý muốn sửa ngày đã duyệt'):'shipper xin, quản lý đã đồng ý')+(khoaThang(t.ngay.slice(0,7))?' · tháng đã khóa: chọn số giờ mở':'')})});
  q.traoDoi.filter(t=>t.loai==='Xin mở tháng'&&t.ttDeXuat==='Chờ kế toán').forEach(t=>V.push({k:'mk',id:t.id,thangMo:t.tieuChi,luc:t.luc,lanMo:q.traoDoi.filter(y=>y.loai==='Xin mở tháng'&&y.tieuChi===t.tieuChi&&y.ttDeXuat==='Đã mở khóa').length,t:'Quản lý xin mở '+tenThang(t.tieuChi).toLowerCase()+' thêm'+(q.traoDoi.some(y=>y.loai==='Xin mở tháng'&&y.tieuChi===t.tieuChi&&y.ttDeXuat==='Đã mở khóa')?' (lần '+(q.traoDoi.filter(y=>y.loai==='Xin mở tháng'&&y.tieuChi===t.tieuChi&&y.ttDeXuat==='Đã mở khóa').length+1)+')':''),s:'"'+t.noiDung+'" · còn '+q.chamCong.filter(r=>r.ngay.slice(0,7)===t.tieuChi&&!daDuyet(r)&&r.tt!=='Mở khóa'&&!laNVQL(r.ma)).length+' dòng công chưa duyệt'}));
  nhomNgay(q.chamCong.filter(r=>laNVQL(r.ma)&&r.ngay<=D.homNay&&r.tt!=='Mở khóa'&&!daDuyet(r)&&dcThang().indexOf(r.ngay.slice(0,7))>=0)).forEach(g=>{const ok=g.rows.every(ktXong);V.push({k:'qlc',id:'qlc'+g.ma+g.ngay,ma:g.ma,ngay:g.ngay,luc:g.ngay,ok,t:'Ngày công quản lý · '+THU[thu(g.ngay)]+' '+dm(g.ngay),s:(ok?'Đã khớp ảnh · bấm Duyệt công (muộn, OT, đơn xa…)':'Khớp ảnh trước ở mục Đối chiếu, sau đó duyệt công')})});
  ((D.ld||{}).hoSo||[]).forEach((h,i)=>V.push({k:'hs',id:'hs'+i,ma:h.ma,stk:h.stk,idx:h.idx||0,t:(h.stk?'Đổi số tài khoản · ':(h.loai||'Sửa hồ sơ')+' · ')+h.ten,s:(h.noiDung||h.loai)+(h.luc?' · gửi '+h.luc:''),luc:h.luc||''}));
  q.traoDoi.filter(t=>t.loai==='Tự nhận'&&/^Chờ (kế toán|sếp)/.test(t.ttDeXuat||'')&&!t.ykKT).forEach(t=>V.push({k:'gy',lo:'KPI tự nhận',id:t.id,ma:t.ma,ngay:t.ngay,luc:t.luc,diem:t.diem,t:'Quản lý tự nhận KPI '+(t.diem>0?'+':'')+t.diem+' · '+(t.tieuChi||'')+' · '+dm(t.ngay),s:'"'+t.noiDung+'"'}));
  q.traoDoi.filter(t=>t.loai==='Đề xuất'&&t.ttDeXuat==='Đang trao đổi'&&!t.ykKT).forEach(t=>{const p=q.traoDoi.filter(x=>x.ma===t.ma&&x.ngay===t.ngay&&x.nguoiGui===t.ma&&String(x.luc)>String(t.luc)).pop();V.push({k:'gy',lo:'KPI tranh chấp',id:t.id,ma:t.ma,ngay:t.ngay,luc:t.luc,diem:t.diem,t:'KPI '+(t.diem>0?'+':'')+t.diem+' '+(t.tieuChi||'')+' · '+ten(t.ma)+' · '+dm(t.ngay),s:'Quản lý: "'+t.noiDung+'"'+(p?' · Shipper không đồng ý: "'+p.noiDung+'"':' · shipper không đồng ý')})});
  dsSQ().filter(x=>!x.da&&!x.ykKT).forEach(x=>V.push({k:'gy',lo:'Phạt tiền',id:x.ma+'|'+x.ngay,ma:x.ma,ngay:x.ngay,luc:x.gui,x,t:'Đề xuất phạt · '+ten(x.ma)+' · '+dm(x.ngay),s:'Muộn '+x.muon+'p · quy chế '+tien(x.goc)+' → quản lý đề xuất '+(x.de?tien(x.de):'miễn')+(x.ly?' · "'+x.ly+'"':'')}));
  Object.keys(q.kmXinMo||{}).forEach(t=>V.push({k:'km',id:'km'+t,thang:t,xin:1,t:'Km tháng '+(+t.slice(5))+' · quản lý xin mở lại',s:'Quản lý muốn sửa km đã chốt',luc:''}));
  Object.keys(q.kmTT||{}).filter(t=>q.kmTT[t]==='lock'&&!(q.kmXinMo||{})[t]&&!((D.ld||{}).kmNhan||{})[t]&&t>=thangTruoc(thangNay())).forEach(t=>{const L=(q.km||[]).filter(k=>k.thang===t),tong=L.reduce((a,k)=>a+(+k.km||0),0);V.push({k:'km',id:'kmc'+t,thang:t,t:'Km tháng '+(+t.slice(5))+' · quản lý đã chốt',s:(L.length?L.length+' người · tổng '+km(tong)+' km · ':'')+'shipper đã xác nhận hết',luc:''})});
  /* bỏ: sếp quá hạn không còn chuyển kế toán chốt; bảng lương chờ sếp quyết xong mới duyệt được */
  if(typeof LC!=='undefined'&&LC.viecKT)LC.viecKT().forEach(v=>V.push(v));
  return V}
const NHOM_VIEC={qh:['Sếp quá hạn · kế toán chốt','do'],mk:['Xin mở khóa','do'],bo:['Bỏ ca · giảm / miễn phạt','tim'],xm:['Lịch ca · quản lý xin mở lại','tim'],qlc:['Ngày công quản lý · kế toán duyệt','lam'],gy:['Góp ý đề xuất · phạt & KPI · trước khi sếp quyết','vang'],km:['Km tháng','xanh'],hs:['Hồ sơ · số tài khoản','xam']};
function manViec(){const f=S.viec,V0=dsViec(),V=V0.filter(v=>!f.ma||v.ma===f.ma).sort((a,b)=>String(a.ngay||a.luc||'')<String(b.ngay||b.luc||'')?-1:1);
  const nut=(t,c,cls)=>`<button type="button" class="btn ${cls} sm" style="flex:1;padding:0 4px" onclick="${c}">${t}</button>`,xem=v=>nut('Trao đổi',`moQC('${v.ma}','${v.ngay}')`,'bs');
  const gy=v=>`<div style="display:flex;flex-direction:column;gap:6px;width:100%"><textarea id="ktGY" rows="2" class="o-txt" style="min-height:44px;padding:8px 10px;font:14px 'Be Vietnam Pro',system-ui,sans-serif" placeholder="Góp ý cho sếp (VD: lần 3 trong tháng, nên giữ)">${esc(S.viec.gyTxt||'')}</textarea>
    <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">${(S.viec.gyAnh||[]).map((a,i)=>`<span style="position:relative"><img src="${a}" style="width:52px;height:52px;object-fit:cover;border-radius:8px;border:1px solid #E8D9C5"><button type="button" onclick="LD.gyXoaAnh(${i})" aria-label="Bỏ ảnh" style="position:absolute;top:-6px;right:-6px;width:20px;height:20px;border-radius:50%;border:0;background:#3E2216;color:#fff;font-size:11px;cursor:pointer">✕</button></span>`).join('')}${(S.viec.gyAnh||[]).length<3?`<label style="display:inline-flex;align-items:center;gap:5px;min-height:34px;padding:0 10px;border-radius:8px;border:1.5px dashed #D9C4A8;color:#5C3A22;font:600 12px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer">📷 Thêm ảnh<input type="file" accept="image/*" multiple onchange="LD.gyAnh(this)" style="display:none"></label>`:''}</div>
    <div style="display:flex;gap:6px">${nut('Hủy',"LD.viecGY('')",'bs')}${nut('Gửi sếp',`LD.viecGopY('${v.id}')`,'bp')}</div></div>`;
  const yk=(v,ph,gui)=>`<div style="display:flex;flex-direction:column;gap:6px;width:100%"><textarea id="ktGY" rows="2" class="o-txt" style="min-height:44px;padding:8px 10px;font:14px 'Be Vietnam Pro',system-ui,sans-serif" placeholder="${ph}"></textarea><div style="display:flex;gap:6px">${nut('Hủy',"LD.viecGY('')",'bs')}${nut(gui[0],"LC.ktGhi('"+v.id+"',($('ktGY')||{}).value||'');"+gui[1]+";LD.viecGY('')",'bp')}</div></div>`;
  const ACT={bo:v=>f.gy===v.id?yk(v,'Ý kiến cho sếp (VD: lần 2 trong tháng, nên giữ)',['Gửi sếp',`LC.ktXN('${v.id}')`]):nut('Gửi sếp',`LC.ktXN('${v.id}')`,'bp')+nut('Thêm ý kiến',`LD.viecGY('${v.id}')`,'bs')+xem(v),
    xm:v=>f.gy===v.id?yk(v,'Lý do không đồng ý (quản lý sẽ thấy)',['Không đồng ý',`LC.ktMo('${v.loai}','${v.id}',0)`]):nut('Đồng ý mở lại',`LC.ktMo('${v.loai}','${v.id}',1)`,'bg')+nut('Không đồng ý',`LD.viecGY('${v.id}')`,'br')+xem(v),
    mk:v=>v.thangMo?[24,12,6].map(g=>nut('Mở '+g+'h',`LD.viecXong('${v.id}','Đã mở ${tenThang(v.thangMo).toLowerCase()} ${g} giờ',${g})`,g===(v.lanMo?12:24)?'bg':'bs')).join('')+nut('Từ chối',`LD.viecXong('${v.id}','Từ chối mở tháng')`,'br'):(khoaThang(v.ngay.slice(0,7))?[12,6,3].map(g=>nut('Mở '+g+'h',`LD.viecXong('${v.id}','Đã mở khóa ngày ${dm(v.ngay)} ${g} giờ',${g})`,g===6?'bg':'bs')).join(''):nut('Mở khóa',`LD.viecXong('${v.id}','Đã mở khóa ngày ${dm(v.ngay)}')`,'bg'))+nut('Từ chối',`LD.viecXong('${v.id}','Từ chối mở khóa')`,'br')+xem(v),
    qlc:v=>v.ok?nut('Duyệt công',`moDY('${v.ma}|${v.ngay}')`,'bp')+xem(v):nut('Đi tới Đối chiếu',`LD.tab('dc')`,'bs'),
    hs:v=>nut(v.stk?'Đồng ý, ghi vào hồ sơ':'Đồng ý, sửa hồ sơ',`LD.viecXong('${v.id}','Đã cập nhật hồ sơ')`,'bg')+nut('Từ chối',`LD.viecXong('${v.id}','Từ chối')`,'br'),
    gy:v=>f.gy===v.id?gy(v):v.lo==='Phạt tiền'?nut('Đồng ý',`LD.viecGopY('${v.id}','Đồng ý đề xuất của quản lý')`,'bg')+nut('Giữ quy chế',`LD.viecGopY('${v.id}','Nên giữ phạt theo quy chế')`,'br')+nut('Góp ý khác',`LD.viecGY('${v.id}')`,'bs')+xem(v):v.lo==='KPI tranh chấp'?nut('Theo quản lý',`LD.viecGopY('${v.id}','Nên giữ theo đề xuất của quản lý')`,'bg')+nut('Theo shipper',`LD.viecGopY('${v.id}','Nên bỏ trừ điểm theo ý shipper')`,'br')+nut('Góp ý khác',`LD.viecGY('${v.id}')`,'bs')+xem(v):nut('Đồng ý',`LD.viecGopY('${v.id}','Kế toán đồng ý')`,'bg')+nut('Góp ý khác',`LD.viecGY('${v.id}')`,'bs')+xem(v),
    km:v=>v.xin?nut('Mở lại cho quản lý',`LD.viecXong('${v.id}','Đã mở lại km')`,'bg')+nut('Giữ đã chốt',`LD.viecXong('${v.id}','Giữ km đã chốt')`,'bs'):nut('Dùng để tính lương',`LD.viecXong('${v.id}','Nhận km tháng ${+v.thang.slice(5)} để tính lương')`,'bg')+nut('Mở lại cho quản lý',`LD.viecXong('${v.id}','Đã mở lại km')`,'bs'),
    qh:v=>nut('Chốt theo quy chế '+tien(v.x.goc),`LD.viecXong('${v.id}','Chốt theo quy chế')`,'bp')+xem(v)};
  const tabs=`<div style="display:flex;background:#EADCC8;border-radius:11px;padding:3px;gap:3px">${[['cho','Cần xử lý · '+V0.length],['da','Đã xử lý · 45 ngày']].map(([k,l])=>`<button type="button" onclick="LD.viecTab('${k}')" style="flex:1;min-height:34px;border-radius:8px;border:0;background:${f.tab===k?'#FFFBF5':'transparent'};font:${f.tab===k?700:600} 12.5px 'Be Vietnam Pro',system-ui,sans-serif;color:#2B1A10;cursor:pointer">${l}</button>`).join('')}</div>`;
  const nvs=[...new Set(V0.map(v=>v.ma).filter(Boolean))];
  const loc=`<select onchange="LD.viecNV(this.value)" class="o-txt" style="min-height:36px;font-size:12.5px"><option value="">Tất cả nhân viên · xếp theo thời gian (cũ → mới)</option>${nvs.map(m=>`<option value="${m}"${f.ma===m?' selected':''}>${esc(ten(m))}</option>`).join('')}</select>`;
  const DA=((D.ld||{}).daXuLy||[]).concat(f.da.filter(d=>!((D.ld||{}).daXuLy||[]).some(x=>x.luc>=d.luc.slice(0,16))).map(d=>({t:d.t,kq:d.kq,luc:d.luc.slice(0,16)}))).sort((a,b)=>a.luc<b.luc?-1:1);
  const NHOM_DA=[['','Tất cả',()=>1],['mk','Mở khóa',t=>/^Mở (khóa|tháng)/.test(t)],['ql','Công quản lý',t=>/quản lý$/.test(t)&&!/^Mở tháng/.test(t)],['gy','Góp ý phạt/KPI',t=>/^Góp ý/.test(t)],['hs','Hồ sơ',t=>/^Hồ sơ/.test(t)],['khac','Khác',t=>!/^Mở (khóa|tháng)|quản lý$|^Góp ý|^Hồ sơ/.test(t)]];
  const locDa=NHOM_DA.find(x=>x[0]===(f.loc||''))||NHOM_DA[0],DAL=DA.filter(d=>locDa[2](String(d.t)));
  const chipDa=`<div style="display:flex;gap:6px;overflow-x:auto;padding:2px 0 6px;scrollbar-width:none">${NHOM_DA.map(([k,l,fn])=>{const n=DA.filter(d=>fn(String(d.t))).length,on=(f.loc||'')===k;return n||!k?`<button type="button" onclick="LD.viecLoc('${k}')" aria-pressed="${on}" style="flex-shrink:0;min-height:32px;padding:0 11px;border-radius:999px;border:1.5px solid ${on?'#3E2216':'#E8D9C5'};background:${on?'#3E2216':'#FFFBF5'};color:${on?'#fff':'#5C3A22'};font:600 12px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer;white-space:nowrap">${l} · ${n}</button>`:''}).join('')}</div>`;
  if(f.tab==='da')return `<div style="padding:10px 12px 16px;display:flex;flex-direction:column;gap:10px">${tabs}${the(tieu('Đã xử lý · 45 ngày','<span class="sub">'+DAL.length+' việc</span>')+chipDa+(DAL.length?DAL.slice().reverse().map(d=>`${(()=>{const mm=String(d.kq).match(/\b([A-Z]{2,}\d+) (\d{4}-\d{2}-\d{2})/),kq=mm?String(d.kq).replace(mm[0],ten(mm[1])+' · '+dm(mm[2])):d.kq;return `<div style="padding:7px 0;border-top:1px solid #F0E4D4;font-size:12.5px;display:flex;gap:8px;align-items:center"><div style="flex:1;min-width:0"><b>${esc(d.t)}</b><div class="sub">${esc(kq)} · ${d.luc.slice(8,10)}/${d.luc.slice(5,7)} ${d.luc.slice(11,16)}</div></div>${mm?`<button type="button" onclick="moQC('${mm[1]}','${mm[2]}')" style="min-height:30px;padding:0 10px;border-radius:8px;border:1px solid #E8D9C5;background:#FFFBF5;color:#5C3A22;font:600 12px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer">Xem</button>`:''}</div>`})()}`).join(''):'<div class="sub" style="padding:8px 0">Chưa có việc nào.</div>'),'gap:2px')}</div>`;
  const m0=thangNay(),han=+D.homNay.slice(8)<=3?thangTruoc(m0):m0,dc=soChuaDC();
  const nhom=Object.keys(NHOM_VIEC).map(k=>{const L=V.filter(v=>v.k===k);if(!L.length)return '';const mo=f.mo[k]!==false;
    return the(`<button type="button" onclick="LD.viecMo('${k}')" aria-expanded="${mo}" style="display:flex;align-items:center;gap:8px;width:100%;border:0;background:transparent;padding:0;font-family:inherit;cursor:pointer;text-align:left"><b style="flex:1;font-size:14px;color:#2B1A10">${NHOM_VIEC[k][0]}</b>${ch(L.length,NHOM_VIEC[k][1])}<span style="color:#7A6250;font-size:14px;transform:rotate(${mo?180:0}deg)">▾</span></button>`+(mo?L.map(v=>`<div style="padding:8px 0;border-top:1px solid #F0E4D4;display:flex;flex-direction:column;gap:6px"><div>${v.lo?ch(v.lo,v.lo==='Phạt tiền'?'do':'lam','font-size:10px;padding:1px 7px;margin-right:4px'):''}<b style="font-size:13px">${esc(v.t)}</b><div style="font-size:12px;color:#5C3A22;line-height:1.4">${esc(v.s)}</div>${v.anh?anhGon(v.anh):''}</div><div style="display:flex;gap:6px;flex-wrap:wrap">${ACT[k](v)}</div></div>`).join(''):''),'gap:6px')}).join('');
  return `<div style="padding:10px 12px 16px;display:flex;flex-direction:column;gap:10px">${tabs}
   <div style="font-size:12px;line-height:1.45;color:#8A4B10;background:#FFF1DC;border-radius:10px;padding:7px 10px">⏰ Việc và đối chiếu của <b>tháng ${+han.slice(5)}</b> phải xong trước <b>12h 03/${thangSau(han).slice(5)}</b> (khóa sổ).</div>
   ${loc}
   <button type="button" onclick="LD.tab('dc')" style="display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:11px;background:${NAU};color:${KEM};border:0;font-family:inherit;text-align:left;cursor:pointer"><span style="flex:1"><b style="display:block;font-size:13px">Đối chiếu ảnh · còn ${dc} công</b><span style="font-size:11px;color:#F7D9A6">Việc hằng ngày, làm ở mục Đối chiếu</span></span>›</button>
   ${nhom||the('<div style="text-align:center;padding:14px;color:#1F6B3F;font-weight:600">✓ Không còn việc nào chờ kế toán.</div>')}</div>`}
function lucLuiMay(h){const d=new Date(Date.now()+7*3600000-h*3600000);return d.toISOString().slice(0,16).replace('T',' ')}
function viecXong(id,kq,gio){const v=dsViec().find(x=>x.id===id);if(!v)return;const q=Q(),tc=/Từ chối|Giữ km/.test(kq);let ham,args,lam;
  if(v.k==='mk'&&v.thangMo){ham='ktMoKhoa';args=[id,!tc,gio||24];lam=()=>{const t=q.traoDoi.find(x=>x.id===id);if(t)t.ttDeXuat=tc?'Kế toán từ chối':'Đã mở khóa';if(!tc)(q.moThang=q.moThang||{})[v.thangMo]=lucLuiMay(24-(gio||24))}}
  else if(v.k==='mk'){ham='ktMoKhoa';args=[id,!tc,gio||24];lam=()=>{const t=q.traoDoi.find(x=>x.id===id);if(t)t.ttDeXuat=tc?'Kế toán từ chối':'Đã mở khóa';if(!tc)q.chamCong.filter(r=>r.ma===v.ma&&r.ngay===v.ngay).forEach(r=>{r.tt='Mở khóa';r.kt='';r.duyet=null});q.traoDoi.push({id:'tam'+Date.now(),ma:v.ma,ngay:v.ngay,luc:lucMay(),nguoiGui:'Kế toán',loai:'',chuDe:'Mở khóa',noiDung:(tc?'🔒 Kế toán từ chối mở khóa ngày ':'🔓 Kế toán đã mở khóa ngày ')+dm(v.ngay)+(tc?'':'. Em vào chấm lại nhé.'),anh:[],daDocQL:true})}}
  else if(v.k==='hs'){ham='ktHoSo';args=[v.ma,v.stk?'stk':'hs',!tc,v.idx];lam=()=>{D.ld.hoSo=(D.ld.hoSo||[]).filter((h,i)=>'hs'+i!==v.id)}}
  else if(v.k==='km'){const hd=v.xin?(tc?'giu':'molai'):(/mở lại/.test(kq)?'molai':'nhan');ham='ktKm';args=[v.thang,hd];lam=()=>{if(hd==='nhan')(D.ld.kmNhan=D.ld.kmNhan||{})[v.thang]=lucMay();else{delete (q.kmXinMo||{})[v.thang];if(hd==='molai')q.kmTT[v.thang]='open'}}}
  else if(v.k==='qh'){ham='ktChotQuyChe';args=[v.ma,v.ngay];lam=()=>q.chamCong.filter(r=>r.ma===v.ma&&r.ngay===v.ngay).forEach((r,i)=>{if(!i){r.sepQuyet='Kế toán chốt theo quy chế (sếp quá hạn)';r.sepLuc=lucMay();r.phatTT=v.x.goc}})}
  chayNen(ham,args,{lam:()=>{lam();S.viec.da.push({t:v.t,kq,luc:lucMay()});baoNhanh('✓ '+kq);ve()},hoan:e=>{baoNhanh('Chưa lưu được: '+loiGon(e));if(S.tab==='viec')ve()},giuMan:true})}
function viecGopY(id,txt){const yk=txt||(($('ktGY')||{}).value||'').trim();if(!yk)return baoNhanh('Ghi góp ý');const v=dsViec().find(x=>x.id===id);if(!v)return;const q=Q(),phat=v.lo==='Phạt tiền',anh=txt?[]:(S.viec.gyAnh||[]);S.viec.gy=null;S.viec.gyAnh=[];S.viec.gyTxt='';
  chayNen('ktGopY',[phat?'phat':'kpi',id,yk,anh.map(a=>({data:a.split(',')[1],mime:'image/jpeg'}))],{lam:()=>{if(phat)q.chamCong.filter(r=>r.ma===v.ma&&r.ngay===v.ngay).forEach(r=>r.ykKT=yk);else{const t=q.traoDoi.find(x=>x.id===id);if(t){t.ykKT=yk;if(t.loai==='Tự nhận')t.ttDeXuat='Chờ sếp duyệt'}}S.viec.da.push({t:v.t,kq:'Góp ý: '+yk,luc:lucMay()});baoNhanh('✓ Đã gửi góp ý · sếp thấy trong mục Sếp quyết');ve()},hoan:e=>{baoNhanh('Chưa lưu được: '+loiGon(e));if(S.tab==='viec')ve()},giuMan:true})}
function soViec(){return dsViec().length}
/* Chốt tháng */
function manChot(){const m0=thangNay(),ms=[thangTruoc(m0),m0];if(!S.chot.m)S.chot.m=+D.homNay.slice(8)<=5?ms[0]:m0;const m=S.chot.m,q=Q();
  const cc=q.chamCong.filter(r=>r.ngay.slice(0,7)===m&&r.ngay<=D.homNay&&r.tt!=='Mở khóa'),qlCho=nhomNgay(cc.filter(r=>!daDuyet(r)&&!laNghi(r))).length,dcCho=nhomNgay(cc.filter(r=>!laNghi(r))).filter(g=>ttKT(g.rows)!=='khop').length;
  const kmT=(q.kmTT||{})[m],sq=dsSQ().filter(x=>x.ngay.slice(0,7)===m&&!x.da).length+dsSQK().filter(x=>x.ngay.slice(0,7)===m).length,vt=dsViec().filter(v=>v.ngay&&v.ngay.slice(0,7)===m).length,chua=nvTrong(m).reduce((a,n)=>a+ngayChuaCham(n.ma,m,true).length,0);
  const st=((D.ld||{}).chot||{})[m]||{};
  const B=[['Shipper chấm đủ ngày công',chua?chua+' ngày chưa chấm':'',!chua],['Đối chiếu ảnh hết',dcCho?'kế toán còn '+dcCho+' công':'',!dcCho],['Duyệt hết ngày công',qlCho?'quản lý còn '+qlCho+' ngày'+(khoaThang(m)&&!trong24((q.moThang||{})[m])?' · đã khóa sổ, cần mở tháng':''):'',!qlCho],['Km tháng đã chốt',kmT==='lock'?(((D.ld||{}).kmNhan||{})[m]?((q.kmTu||{})[m]?'tự chốt đến hạn':''):'chờ kế toán nhận'+((q.kmTu||{})[m]?' · tự chốt đến hạn':'')):kmT==='sent'?'chờ shipper xác nhận':'quản lý chưa nhập',kmT==='lock'],['Phạt & KPI sếp quyết xong',sq?sq+' việc chờ sếp':'',!sq],['Việc tồn của kế toán',vt?vt+' việc':'',!vt],['Tạo bảng công & bảng lương (Google Sheets)',st.tao?'đã tạo '+st.tao:'',!!st.tao],['Kiểm tra bảng lương · điền nội dung còn thiếu',st.dien?'xong '+st.dien:'COD, lương chốt…',!!st.dien],['Gửi sếp duyệt bảng lương',st.gui?'đã gửi '+st.gui:'',!!st.gui]];
  const du6=B.slice(0,6).every(b=>b[2]);
  const L=nvTrong(m).map(n=>Object.assign({},n,{s:tkL(n.ma,m)}));
  return `<div style="padding:10px 12px 16px;display:flex;flex-direction:column;gap:10px">
   <div style="display:flex;gap:5px">${ms.map(t=>`<button type="button" onclick="LD.chotM('${t}')" style="flex:1;min-height:34px;border-radius:9px;border:1.5px solid ${m===t?NAU:'#E8D9C5'};background:${m===t?NAU:'#FFFBF5'};color:${m===t?KEM:'#2B1A10'};font:700 12.5px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer">Tháng ${+t.slice(5)}${khoaThang(t)?' · đã khóa sổ':''}</button>`).join('')}</div>
   ${the(`<div style="display:flex;align-items:center;gap:8px"><div style="flex:1;font-size:12.5px;line-height:1.4"><b>Hồ sơ lương · lương chốt từng người</b><div class="sub">Điền một lần, app lấy để tạm tính lương sát bảng lương.</div></div>${S.hsUrl?`<a href="${esc(S.hsUrl)}" target="_blank" rel="noopener" class="btn bp sm" style="text-decoration:none;padding:0 12px">Mở file ›</a>`:`<button type="button" class="btn bs sm" style="padding:0 12px" onclick="LD.moHS()">${S.hsDang?'Đang mở…':'Mở Hồ sơ lương'}</button>`}</div>`,'padding:10px 12px')}
   ${the(tieu('Các bước chốt tháng '+(+m.slice(5)),`<span class="sub">khóa sổ 12h 03/${thangSau(m).slice(5)} · lương 05/${thangSau(m).slice(5)}</span>`)+B.map(([t,g,ok],i)=>`<div style="display:flex;gap:10px;align-items:center;padding:6px 0;border-top:1px solid #F0E4D4"><span style="width:22px;height:22px;border-radius:11px;background:${ok?XANHD:'#C9AE8C'};color:#fff;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0">${ok?'✓':i+1}</span><span style="flex:1;font-size:12.5px">${t}</span><span style="font-size:11px;color:${ok?XANHD:CAM};font-weight:600">${g||(ok?'xong':'')}</span></div>`).join(''),'gap:2px')}
   ${st.traLai&&!st.gui&&!st.duyet?`<div style="font-size:12px;color:#9B1C1C;background:#FDECEC;border-radius:9px;padding:7px 10px"><b>Sếp trả lại:</b> ${esc(st.traLai)}<br><span style="color:#7A6250">Xem lại; cần sửa số liệu thì bấm 8 · Mở lại kiểm tra, xong rồi gửi lại.</span></div>`:''}${st.duyet?`<div style="font-size:12px;color:#1F6B3F;background:#E3F1E7;border-radius:9px;padding:7px 10px;display:flex;flex-direction:column;gap:6px"><span><b>🔒 Sếp đã duyệt ${esc(st.duyet)} · bảng lương đã khóa</b>, không sửa được trên Sheets.</span>${st.xinMo?`<span style="color:#8A4B10">⏳ Đã xin mở khóa: ${esc(st.xinMo)} · chờ sếp</span>`:S.chot.xm?`<div style="display:flex;gap:6px"><input id="ktXM" class="o-txt" style="flex:1;min-height:34px" placeholder="Lý do cần sửa (VD: sai phạt COD của Văn B)"><button type="button" class="btn bp sm" onclick="LD.xinMoBL()">Gửi sếp</button></div>`:`<button type="button" class="btn bs sm" onclick="LD.S.chot.xm=1;LD.ve()">Phát hiện sai? Xin mở khóa để sửa</button>`}</div>`:''}${st.moLai&&!st.duyet?`<div style="font-size:12px;color:#8A4B10;background:#FFF1DC;border-radius:9px;padding:7px 10px">🔓 ${esc(st.moLai)} · sửa xong bấm Cập nhật lại số liệu rồi gửi duyệt lại.</div>`:''}
   ${(()=>{if(st.duyet)return '';const T=thieuChot(m),kt=T.kt,sp=T.sep;
     if(laKT()&&st.tao&&!st.dien&&!S.chot.cn){const h=hashBC(m);if(h!==st.hash&&h!==S.chot.loi){S.chot.cn=1;setTimeout(()=>chotBuoc('tao',h),0)}}
     const ghi=[];if(!st.dien){if(kt.length)ghi.push('<b>Chưa bấm Kiểm tra xong được, còn:</b> '+kt.map(esc).join(' · '));ghi.push(chua?'Shipper còn '+chua+' ngày chưa chấm (không tính công, không chặn)':'✓ Shipper đã chấm đủ ngày công');ghi.push(sp.length?'Sếp còn '+sp.map(esc).join(' · ')+' (không chặn, ghi chú khi gửi sếp)':'✓ Sếp không còn việc chờ quyết')}
     const n8=st.dien?`<button type="button" class="btn bs sm" style="flex:1" onclick="LD.chotBuoc('dien')">8 · Mở lại kiểm tra</button>`:`<button type="button" class="btn bs sm" style="flex:1;${st.tao&&!kt.length?'':'opacity:.55'}" ${st.tao?'':'disabled'} onclick="LD.chotBuoc('dien')">8 · Đã kiểm tra xong</button>`;
     return `${ghi.length?`<div style="font-size:11.5px;line-height:1.5;color:#8A4B10;background:#FFF1DC;border-radius:9px;padding:6px 10px">${ghi.join('<br>')}</div>`:''}
   ${st.url?`<div style="display:flex;gap:6px"><a class="btn bp sm" style="flex:1;text-decoration:none" href="${esc(st.urlCC||st.url)}" target="_blank" rel="noopener">7 · Xem bảng công ↗</a><a class="btn bp sm" style="flex:1;text-decoration:none" href="${esc(st.url)}" target="_blank" rel="noopener">Xem bảng lương ↗</a></div>
   <div style="display:flex">${n8}</div>`:`<div style="display:flex;gap:6px"><button type="button" class="btn bp sm" style="flex:1" onclick="LD.chotBuoc('tao')">7 · Tạo bảng công & lương</button>${n8}</div>`}
   ${st.tao&&(st.dien||st.duyet)?`<div style="font-size:11px;color:#7A6250">Bảng có mẫu mới (VD thêm cột Phút về sớm)? <button type="button" onclick="LD.lamMoiMau()" style="border:0;background:none;padding:0;color:#5C3A22;font:700 11px 'Be Vietnam Pro',system-ui,sans-serif;text-decoration:underline;cursor:pointer">Làm mới mẫu bảng</button> · số liệu giữ nguyên như lúc chốt.</div>`:''}
   ${st.tao?`<div style="font-size:11px;color:#7A6250;line-height:1.5">${st.namCC||st.namL?`Tổng hợp năm: ${st.namCC?`<a href="${esc(st.namCC)}" target="_blank" rel="noopener" style="color:#5C3A22;font-weight:600">Chấm công ↗</a>`:''}${st.namL?` · <a href="${esc(st.namL)}" target="_blank" rel="noopener" style="color:#5C3A22;font-weight:600">Lương & phiếu lương ↗</a>`:''}<br>`:''}${st.dien?'🔒 Đã kiểm tra xong '+esc(st.dien)+' · số liệu đã chốt, không tự thay đổi nữa.':(S.chot.cn?'↻ Đang cập nhật số liệu vào 2 bảng…':'↻ Số liệu tự cập nhật khi có thay đổi'+(st.capNhat?' · lần cuối '+esc(st.capNhat):'')+` · <button type="button" onclick="LD.chotBuoc('tao')" style="border:0;background:none;padding:0;color:#5C3A22;font:700 11px 'Be Vietnam Pro',system-ui,sans-serif;text-decoration:underline;cursor:pointer">Cập nhật ngay</button>`)}</div>`:''}
   ${st.gui?`<div style="display:flex;gap:6px"><button type="button" class="btn bp" disabled style="flex:1;opacity:.55">9 · Đã gửi sếp ${esc(st.gui)} · chờ duyệt</button>${nutTD(m,st)}</div>${st.dangHoi===1?`<div style="font-size:11.5px;color:#9B1C1C;font-weight:700">💬 Sếp đang hỏi · bấm Trao đổi để trả lời</div>`:''}${st.choSep?`<div style="font-size:11px;color:#8A4B10">Sếp còn: ${esc(st.choSep)}</div>`:''}`:`<div style="display:flex;gap:6px"><button type="button" class="btn bp" style="flex:1;${st.dien?'':'opacity:.5'}" onclick="LD.chotBuoc('gui')" ${st.dien?'':'disabled'}>9 · ${st.traLai?'Gửi lại sếp duyệt':'Gửi sếp duyệt bảng lương'}</button>${nutTD(m,st)}</div>`}${S.td===m?khungTD(m,st,'kt'):''}`})()}
   ${the(tieu('Tạm tính từng người','<span class="sub">chỉ xem · sửa trong Sheets</span>')+`<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:11.5px;min-width:340px"><tr style="color:#7A6250;font-size:10.5px">${['Người','Công','OT tính','Phạt','Đơn xa','Km','Tạm tính'].map((h,i)=>`<th style="text-align:${i?'right':'left'};font-weight:600;padding:4px 3px;border-bottom:1px solid #E8D9C5">${h}</th>`).join('')}</tr>${L.map(x=>`<tr onclick="LD.nguoi('${x.ma}','${m}')" style="cursor:pointer"><td style="padding:6px 3px;border-bottom:1px solid #F0E4D4"><b>${esc(x.vaiTro==='quan_ly'?'Quản lý':x.ten.split(' ').slice(-2).join(' '))}</b></td>${[so(x.s.cong),x.s.otTinh+'p',(x.s.phat+x.s.cod+x.s.pk)?Math.round((x.s.phat+x.s.cod+x.s.pk)/1000)+'k':'0',x.s.dx?Math.round(x.s.dx/1000)+'k':'0',km(x.s.km),x.s.coLuong?tr(x.s.luong):'—'].map(v=>`<td style="text-align:right;padding:6px 3px;border-bottom:1px solid #F0E4D4">${v}</td>`).join('')}</tr>`).join('')}</table></div><div class="sub">Đã gồm thưởng khác, phạt COD, phạt khác kế toán điền trong Google Sheets (sửa trong Sheets, app cập nhật sau khoảng 5 phút).</div>`,'gap:6px')}</div>`}
function nutTD(m,st){const n=(st.td||[]).filter(x=>!x.he).length;if(!(st.td||[]).length)return '';return `<button type="button" class="btn bs sm" style="padding:0 12px;position:relative" onclick="LD.moTD('${m}')">💬 Trao đổi${n?' ('+n+')':''}${st.dangHoi===(laKT()?1:2)?'<span style="position:absolute;top:-4px;right:-4px;width:10px;height:10px;border-radius:5px;background:#D93B2B"></span>':''}</button>`}
function khungTD(m,st,vai){const td=st.td||[];const coTL=vai==='kt'?!!st.gui&&!st.duyet:!!st.gui&&!st.duyet;
  return the(`<div style="display:flex;align-items:center"><b style="flex:1;font-size:13.5px">💬 Trao đổi bảng lương tháng ${+m.slice(5)}</b><button type="button" class="btn bs sm" style="padding:0 10px" onclick="LD.moTD('')">Đóng</button></div>
   <div style="display:flex;flex-direction:column;gap:6px">${td.map(x=>{const toi=(x.ai==='kt')===laKT();return x.he?`<div style="text-align:center;font-size:11px;color:#7A6250">${esc(x.nd)} · ${lucVN(x.luc)}</div>`:`<div style="display:flex;flex-direction:column;align-items:${toi?'flex-end':'flex-start'};gap:2px"><div style="max-width:85%;padding:7px 11px;border-radius:14px;${toi?`background:${NAU};color:${KEM}`:'background:#FFFBF5;border:1px solid #E8D9C5'};font-size:13px;line-height:1.45;white-space:pre-wrap">${esc(x.nd)}</div><span style="font-size:10px;color:#7A6250">${x.ai==='kt'?'Kế toán':'Ban lãnh đạo'} · ${lucVN(x.luc)}</span></div>`}).join('')||'<div class="sub">Chưa có trao đổi.</div>'}</div>
   ${coTL?`<div style="display:flex;gap:6px"><input id="tdBL" class="o-txt" style="flex:1;min-height:38px" placeholder="${vai==='kt'?'Trả lời sếp…':'Hỏi kế toán…'}"><button type="button" class="btn bp sm" onclick="LD.guiTD('${m}')">Gửi</button></div>`:''}`,'gap:8px;border-color:#C9BCEB')}
function guiTD(m){const i=$('tdBL'),nd=((i||{}).value||'').trim();if(!nd)return baoNhanh('Viết nội dung');const kt=laKT();
  chayNen(kt?'traLoiBangLuong':'hoiBangLuong',[m,nd],{lam:()=>{const c=((D.ld||{}).chot||{})[m];if(c){(c.td=c.td||[]).push({ai:kt?'kt':'sep',nd,luc:lucMay(),he:0});c.dangHoi=kt?(c.dangHoi?2:0):1}if(!kt)S.sq.tab='hoi';ve();baoNhanh(kt?'Đã trả lời sếp':'Đã gửi câu hỏi · việc nằm ở Đang hỏi')},hoan:e=>{baoNhanh('Chưa gửi được: '+loiGon(e));ve()}})}
function duLieuBaoCao(m){const N=+cuoiThang(m).slice(8),q=Q();
  return {soNgay:N,rows:nvTrong(m).map(n=>{const x=tkL(n.ma,m),cc=q.chamCong.filter(r=>r.ma===n.ma&&r.ngay.slice(0,7)===m&&r.tt!=='Mở khóa'),d=[];
    for(let i=1;i<=N;i++){const ng=m+'-'+String(i).padStart(2,'0'),R=cc.filter(r=>r.ngay===ng);
      if(!R.length){d.push({c:ng<=D.homNay?'–':''});continue}
      const nghi=R.find(laNghi);if(nghi&&R.every(laNghi)){const g=String(nghi.ghiChu||'');d.push({c:/Xin nghỉ/i.test(g)?'P':/Ốm|đột xuất/i.test(g)?'Đ':'O',gc:g});continue}
      const ca=[...new Set(R.flatMap(chuCa))].sort().join(''),ngoai=R.some(r=>/ngoài/i.test(r.ca)),lam=R.filter(r=>!laNghi(r)).sort((a,b)=>String(a.vao)<String(b.vao)?-1:1);
      d.push({c:(ca||'')+(ngoai?'+':''),m:R.reduce((a,r)=>a+(r.muon||0),0),v:(lam[0]||{}).vao||'',r:(lam[lam.length-1]||{}).ra||'',o:R.reduce((a,r)=>a+(r.ot||0),0),cho:R.some(r=>!laNghi(r)&&!daDuyet(r))?1:0,lech:R.some(r=>/^Lệch/.test(String(r.kt||'')))?1:0,gc:[...new Set(R.map(r=>r.ghiChu).filter(String))].join(' · ')})}
    const soCa=cc.reduce((a,r)=>a+chuCa(r).length,0),ngD=d.filter(z=>/[ABC+]/.test(z.c)).length;
    return {ma:n.ma,ten:n.ten,d,t:{ngay:ngD,soCa,cong:x.cong,otTinh:x.otTinh,muonP:x.muonP||0,muonLan:x.muonLan||0,congTru:x.congTru||0,thieu:x.thieu||0,somP:x.somP||0,nghiP:d.filter(z=>z.c==='P').length,nghiD:d.filter(z=>z.c==='Đ').length,donXa:x.dx||0,km:x.km||0,phat:x.phat||0,kpi:x.kpi&&typeof x.kpi==='object'?(x.kpi.diem==null?'':x.kpi.diem):(x.kpi==null?'':x.kpi)}}})}}
function xinMoBL(){const m=S.chot.m,g=(($('ktXM')||{}).value||'').trim();if(!g)return baoNhanh('Ghi lý do cần sửa');S.chot.xm=0;
  chayNen('ktXinMoBangLuong',[m,g],{lam:()=>{const c=((D.ld||{}).chot||{})[m];if(c)c.xinMo=g;ve();baoNhanh('Đã gửi sếp xin mở khóa')},hoan:()=>ve()})}
function lamMoiMau(){const m=S.chot.m;chayNen('lamMoiMauBang',[m,duLieuBaoCao(m),hashBC(m)],{lam:()=>baoNhanh('Đang làm mới mẫu 2 bảng…'),xong:()=>{baoNhanh('Đã làm mới mẫu bảng tháng '+(+m.slice(5)));if(S.tab==='chot')ve()},hoan:e=>{baoNhanh(loiGon(e));if(S.tab==='chot')ve()}})}
function chotBuoc(k,tu){const m=S.chot.m;
  if(k==='dien'&&!(((D.ld||{}).chot||{})[m]||{}).dien){const t=thieuChot(m).kt;if(t.length)return baoNhanh('Còn: '+t.join(' · '))}
  if(k==='dien'&&(((D.ld||{}).chot||{})[m]||{}).gui&&S.chot.rut!==m){S.chot.rut=m;setTimeout(()=>{if(S.chot.rut===m)S.chot.rut=''},5000);return baoNhanh('Bảng đang chờ sếp duyệt. Bấm Mở lại kiểm tra lần nữa để rút về cập nhật')}S.chot.rut='';
  const rows=k==='tao'||k==='dien'?duLieuBaoCao(m):null,h=rows?hashBC(m):'';
  chayNen('ktChotThang',[m,k,rows,h],{im:!!tu,lam:()=>{},hoan:e=>{S.chot.cn=0;if(tu)S.chot.loi=tu;if(!tu)baoNhanh('Chưa làm được: '+loiGon(e));if(S.tab==='chot')ve()},xong:d=>{S.chot.cn=0;const c=(((D.ld||{}).chot||{})[m])||{};if(tu){if(S.tab==='chot')ve();return}baoNhanh(k==='tao'?'Đã tạo bảng chấm công & bảng lương tháng '+(+m.slice(5)):k==='gui'?'Đã gửi sếp duyệt bảng lương':c.dien?'Đã kiểm tra xong · số liệu đã chốt':'Đã mở lại · số liệu tự cập nhật');if(S.tab==='chot')ve()}})}
/* Tin của kế toán: hộp thư nhận */
function manHopThu(){const L=(D.tin||[]).slice().sort((a,b)=>String(a.luc)<String(b.luc)?1:-1);
  return the(tieu('Tin gửi tới bạn · 45 ngày',L.some(t=>!t.daDoc)?ch(L.filter(t=>!t.daDoc).length+' mới','do'):'')+(L.length?L.map(t=>{const k=loaiTin(t.chuDe||'');return `<div onclick="LD.docTinKT('${t.id}')" style="padding:8px 0;border-top:1px solid #F0E4D4;cursor:pointer"><div style="display:flex;gap:6px;align-items:center">${ch(NN_LOAI[k]?NN_LOAI[k][0]:esc(t.chuDe||'Tin'),NN_LOAI[k]?NN_LOAI[k][1]:'xam','font-size:10px;padding:1px 7px')}<b style="font-size:12.5px">${esc(t.nguoiGui||'')}</b>${t.daDoc?'':'<span style="width:7px;height:7px;border-radius:4px;background:#D93B2B"></span>'}<span class="sub" style="margin-left:auto">${gioNN(t.luc)}</span></div><div style="font-size:12.5px;margin-top:3px;font-weight:${t.daDoc?400:600}">${fmtTin(t.noiDung)}</div></div>`}).join(''):'<div class="sub" style="padding:8px 0">Chưa có tin nào.</div>'),'gap:2px')}
function demKT(){guiBadge();if(!laKT())return;const v=soViec(),b=$('soViec');if(b){b.textContent=v;b.classList.toggle('an',!v)}const n=soNN(),c=$('soTinKT');if(c){c.textContent=n;c.classList.toggle('an',!n)}}
function laLD(){return !!(D&&D.nv&&(D.nv.vaiTro==='lanh_dao'||D.nv.vaiTro==='ke_toan')&&D.duyet)}
function batDau(){$('nav').classList.add('an');$('navLD').classList.remove('an');dungNav();const kt=laKT();if(kt&&(S.tab==='sq'||S.tab==='nn'))S.tab='home';if(!kt&&['dc','viec','chot','tin'].indexOf(S.tab)>=0)S.tab='home';tab_(S.tab||'home')}
function tab_(k){S.tab=k;dongBanh();try{dongChat();dongCT()}catch(e){}
  const t=TAB_LD[k];$('hTieuDe').textContent=t[0];$('hPhu').textContent=t[1];$('hTieuDe').style.fontSize='18px';$('hTieuDe').style.letterSpacing='0';$('hLogo').classList.add('an');$('hNguoi').classList.remove('an');$('hChuong').style.display='none';$('hLui').classList.add('an');$('hVeDuyet').classList.add('an');$('hBadge').classList.add('an');
  document.querySelectorAll('#navLD a').forEach(a=>a.classList.toggle('on',a.dataset.ld===(k==='ng'?'ns':k)));
  const hien=k==='qd'?'tabToi':'tabLD';['tabNha','tabCham','tabLich','tabKq','tabToi','tabTb','tabDuyet','tabLD'].forEach(id=>$(id).classList.toggle('an',id!==hien));
  ve();$(hien).scrollTop=0}
function ve(){if(!laLD())return;if(!Q()._ldGhep){S.extra.forEach(e=>ghep(e.x,e.ms));Q()._ldGhep=1}
  const k=S.tab;if(k==='qd'){demNN();demKT();return veToi()}
  const el=$('tabLD'),sc=el.scrollTop;el.innerHTML=k==='home'?manHome():k==='ns'?manNS():k==='ng'?manNguoi():k==='sq'?manSQ():k==='dc'?manDC():k==='viec'?manViec():k==='chot'?manChot():(k==='nn'||k==='tin')?manNN():'';el.scrollTop=sc;demSQ();demNN();demKT();ganVuotLD()}
function ganVuotLD(){const el=$('ldTuan');if(!el)return;const K=khoangLich(),goc=dauTuan(K.tu),st=buoc(el);
  if(st){const i=Math.round((new Date(S.tuan+'T12:00:00')-new Date(goc+'T12:00:00'))/864e5);el.scrollLeft=Math.max(0,i)*st}
  let hen;el.addEventListener('scroll',()=>{clearTimeout(hen);hen=setTimeout(()=>{const st=buoc(el);if(!st)return;const w=Math.round(el.scrollLeft/(7*st));S.tuan=cong(goc,w*7);const nh=$('ldThang');if(nh)nh.textContent=nhanThangLD(S.tuan)},120)});ganKeoChuot(el)}
function truotTuanLD(n){const el=$('ldTuan'),st=el&&buoc(el);if(!st)return;const i=Math.round(el.scrollLeft/(7*st))+n;el.scrollTo({left:Math.max(0,i)*7*st,behavior:'smooth'})}
function demSQ(){guiBadge();const n=laKT()?soChuaDC():dsSQ().filter(x=>!x.da&&x.hoi!=='cho').length+dsSQK().length+dsSQL().length,b=$('soSQ');if(b){b.textContent=n;b.classList.toggle('an',!n)}}
function dangGo(){const a=document.activeElement;return a&&$('tabLD').contains(a)&&/INPUT|TEXTAREA/.test(a.tagName)}
return {S,ve,batDau,laLD,laKT,dangGo,tab:tab_,
  dcM:m=>{S.dc.m=m;S.dc.mo=null;ve()},dcTT:k=>{S.dc.tt=k;S.dc.mo=null;S.dc.sua=null;ve();$('tabLD').scrollTop=0},dcNV:m=>{S.dc.ma=m;ve()},dcMo:k=>{S.dc.mo=k||null;ve();if(k)setTimeout(()=>{const i=$('dcGhi');if(i)i.focus()},30)},dcSua:k=>{S.dc.sua=S.dc.sua===k?null:k;S.dc.mo=null;ve()},
  truot:n=>truotTuanLD(n),moHS:()=>{if(S.hsDang)return;S.hsDang=1;ve();google.script.run.withSuccessHandler(u=>{S.hsDang=0;S.hsUrl=u;ve()}).withFailureHandler(e=>{S.hsDang=0;baoNhanh('Chưa mở được: '+loiGon(e));ve()}).ktMoHoSoLuong(doc('jship_token'))},dcKhop:(ma,ngay)=>dcGhi(ma,ngay,{loai:'khop'},'Khớp ảnh'),duLieuBaoCao,xinMoBL,viecTab:k=>{S.viec.tab=k;ve()},viecNV:m=>{S.viec.ma=m;ve()},viecLoc:k=>{S.viec.loc=k;ve()},viecMo:k=>{S.viec.mo[k]=S.viec.mo[k]===false;ve()},moTinKT:id=>{S.nn.tab='nhan';tab_('tin');LD.docTinKT(id)},viecXong,viecGopY,viecGY:id=>{S.viec.gy=id||null;S.viec.gyAnh=[];S.viec.gyTxt='';ve()},chotM:m=>{S.chot.m=m;ve()},chotBuoc,docTinKT:id=>{const t=(D.tin||[]).find(x=>String(x.id)===String(id));if(t&&!t.daDoc){t.daDoc=true;try{google.script.run.danhDauDaDoc(doc('jship_token'),id)}catch(e){}}ve()},sqSua:k=>{S.sq.sua=k||null;ve()},dcLoai:x=>{S.dc.loai=x;ve()},gyAnh:async el=>{S.viec.gyTxt=(($('ktGY')||{}).value||'');const fs=[...el.files].slice(0,3-(S.viec.gyAnh||[]).length);for(const f of fs){try{(S.viec.gyAnh=S.viec.gyAnh||[]).push(await nhoAnh(f))}catch(e){}}ve()},gyXoaAnh:i=>{S.viec.gyTxt=(($('ktGY')||{}).value||'');S.viec.gyAnh.splice(i,1);ve()},dcDuyetLai:(ma,ngay)=>{const ly=(($('dcGhi')||{}).value||'').trim();if(ly.length<3)return baoNhanh('Ghi lý do duyệt lại');const cu=Q().chamCong.filter(r=>r.ma===ma&&r.ngay===ngay).map(x=>[x,x.tt,x.duyet]);
    chayNen('ktDuyetLaiQL',[ma,ngay,ly],{lam:()=>{cu.forEach(([x])=>{x.tt='Chờ duyệt';x.duyet=null});S.dc.mo=null;baoNhanh('Đã mở lại · vào Việc → Ngày công quản lý để duyệt lại');ve()},hoan:e=>{cu.forEach(([x,t,d])=>{x.tt=t;x.duyet=d});baoNhanh('Chưa lưu được: '+loiGon(e));ve()},giuMan:true})},dcHoi:(ma,ngay,loai)=>{loai=loai||S.dc.loai||'thieu';const v=($('dcVao')||{}).value||'',r=($('dcRa')||{}).value||'',g=(($('dcGhi')||{}).value||'').trim(),caD=[...document.querySelectorAll('#tabLD .dcCa')],caDoi=caD.filter(d=>d.querySelector('.dcV').value!==d.dataset.vao||d.querySelector('.dcR').value!==d.dataset.ra),gioNhieu=caD.length?(caDoi.length?caDoi:caD).map(d=>d.dataset.ca+': vào '+d.querySelector('.dcV').value+' · ra '+d.querySelector('.dcR').value).join(' | '):'',gio=gioNhieu||[v?'vào '+v:'',r?'ra '+r:''].filter(String).join(' · ');
    if(loai!=='thieu'&&!gio)return baoNhanh('Ghi giờ theo ảnh Zalo');
    if(loai==='traQL'){const cu=Q().chamCong.filter(r=>r.ma===ma&&r.ngay===ngay).map(x=>[x,x.kt,x.tt]);chayNen('ktDoiChieu',[ma,ngay,{loai,vao:v,ra:r,gio:gioNhieu,ghiChu:g}],{lam:()=>{cu.forEach(([x])=>{x.tt='Mở khóa';x.kt='Giờ chốt KT: '+gio;x.duyet=null});S.dc.mo=null;baoNhanh('Đã trả quản lý sửa theo giờ '+gio);ve()},hoan:e=>{cu.forEach(([x,k,t])=>{x.kt=k;x.tt=t});baoNhanh('Chưa lưu được: '+loiGon(e));ve()},giuMan:true});return}
    dcGhi(ma,ngay,{loai,vao:v,ra:r,gio:gioNhieu,ghiChu:g},loai==='thieu'?'Hỏi QL · Thiếu ảnh'+(g?': '+g:''):'Hỏi QL · Lệch giờ · ảnh '+gio+(g?' · '+g:''))},dongBanh,xongBanh,moBanh,moViec,
  mo:k=>{S.mo[k]=!S.mo[k];ve()},moL:m=>{S.moL[m]=!S.moL[m];ve()},moLP:()=>{S.moLP=!S.moLP;ve()},
  chonNgay:s=>{S.chonNgay=s;ve()},tuan:n=>{S.tuan=cong(S.tuan,n);ve()},veHomNay:()=>{S.tuan=dauTuan(D.homNay);S.chonNgay=D.homNay;ve()},
  doiMode:k=>{S.mode=k;ve()},chiT:k=>{S.chiT=k;ve()},chiN:k=>{S.chiN=k;ve()},chiP:k=>{S.chiP=k;ve()},
  moThang:t=>{S.thang=t;S.mode='thang';tab_('ns')},nguoi:(ma,t)=>{S.ma=ma;if(t)S.pthang[ma]=t;S.ptab='ngay';S.moLP=false;tab_('ng')},nguoiLC:(ma,t)=>{S.ma=ma;if(t)S.pthang[ma]=t;S.ptab='lc';S.moLP=false;tab_('ng')},
  ptab:k=>{S.ptab=k;ve()},ct:k=>{S.kq=k;ve()},ss:k=>{SS_CHI=k;S.kq='ss';ve()},
  moTD:m=>{S.td=m||'';ve()},lamMoiMau,guiTD,sqTab:k=>{S.sq.tab=k;ve()},sqXem:k=>{S.sq.xem=k;ve()},hoi:k=>{S.sq.hoi=k||null;ve();setTimeout(()=>{const i=$('ldHoi');if(i)i.focus()},30)},moKhac:k=>{S.sq.mo=k?k.replace('|',''):null;ve()},quyet,guiHoi,quyetK,duyetL,moBL,guiNN,repNN,anhNN,
  boAnhNN:(k,i)=>{(k==='rep'?S.nn.repAnh:S.nn.anh).splice(i,1);ve()},nnTab:k=>{S.nn.tab=k;S.nn.ma=null;S.nn.g=null;HT.mo='';ve()},nnLoai:k=>{S.nn.loai=k;ve()},
  togToi:m=>{const n=S.nn;if(m==='all')n.toi=n.toi.indexOf('all')>=0?[]:['all'];else{n.toi=n.toi.filter(x=>x!=='all');const i=n.toi.indexOf(m);i>=0?n.toi.splice(i,1):n.toi.push(m)}ve()},
  nnT:k=>{const n=htNV().find(z=>z.ma===k),key=n&&n.vaiTro!=='shipper'?'NB':(['NB','ALL','HT'].indexOf(k)>=0?k:String(k).toUpperCase());S.nn.g=null;S.nn.tab='soan';const t=laKT()?'tin':'nn';if(S.tab!==t)tab_(t);htMo(key)},
  nnG:id=>{S.nn.g=id;ve();$('tabLD').scrollTop=0},nnVe:()=>{if(S.nn.ma&&S.nn.g){S.nn.ma=null}else{S.nn.ma=null;S.nn.g=null}ve()}};
})();
document.querySelectorAll('#navLD a').forEach(a=>a.onclick=()=>LD.tab(a.dataset.ld));


/* ===== LỜI CHÚC: sinh nhật · ngày lễ · Tết · lì xì · quẻ (giống app Bán hàng) =====
   - Chỉ shipper và quản lý. Tự mở khi vào app, mỗi dịp 1 lần, chỉ đúng ngày. Riêng Tết: lần mở app đầu tiên từ mùng 1 đến rằm tháng Giêng.
   - Trùng ngày: sinh nhật trước, bấm "Cảm ơn Jerry" rồi đến ngày lễ / Tết.
   - Lì xì do máy chủ bốc (lxMoBao), mỗi người 1 lần mỗi năm.
   - Bắt buộc điền ngày sinh + số điện thoại nếu còn trống (hsDienLanDau). */
const LCHUC=(()=>{
/* Nội dung dùng chung cho cả 3 app (Ship, Bán hàng, Bếp). Bản thật: để trong Google Sheet, kế toán sửa được. */
const ND={
/* Lời chào: ngắn, viết thường, vừa 1 dòng. {t} = tên */
chao:['chúc {t} một ca thật suôn sẻ nhé','hôm nay mình cùng làm thật vui nha','{t} ơi, uống ngụm nước rồi bắt đầu nào','một ngày mới, một mẻ bánh mới','cười lên một cái, khách sắp tới rồi','chậm mà chắc, làm từng việc một','hôm nay {t} xinh lắm đó','ca này nhẹ nhàng thôi nha','chúc {t} gặp toàn khách dễ thương','thở sâu, mọi việc sẽ ổn thôi','cảm ơn {t} đã có mặt hôm nay','ăn sáng chưa đó {t}?','hôm nay mình làm tốt hơn hôm qua nhé','bánh ngon nhất là bánh làm bằng tâm','một chút ngọt ngào cho ngày dài','{t} ơi, nhớ khởi động nhẹ tay chân','đồng đội ơi, mình cùng cố lên','tủ bánh đẹp là khách vui','chúc ca hôm nay không có đơn sót','hôm nay trời đẹp, lòng cũng đẹp','nhẹ tay với kem, mạnh tay với nụ cười','mỗi đơn hàng là một lời cảm ơn','chúc {t} về sớm, ngủ ngon','làm xong việc nhớ khen mình một câu','có khó khăn cứ nhắn quản lý nhé','một nụ cười bằng mười thang thuốc bổ','ca này mình đi chậm mà chắc','{t} là mảnh ghép quan trọng của jerry','chúc {t} một ngày nhiều năng lượng','sẵn sàng đón khách chưa nè?','thơm mùi bơ chưa ta?','hôm nay thử chào khách thật to nha','đừng quên chụp ảnh khu vệ sinh nhé','ngồi nghỉ 1 phút cũng được mà','mình tự hào về {t} lắm đó','chúc một ca không vội, không vấp','bàn giao kỹ, ca sau cảm ơn','jerry thơm hơn khi có {t}','gói đơn thật xinh, khách nhớ mãi','chúc {t} bình an cả ngày'],
chaoBep:['lò đã nóng chưa {t}?','mẻ đầu tiên thơm chưa nè?','tạp dề đẹp chưa {t} ơi?','chúc bếp hôm nay không cháy mẻ nào'],
/* Câu chúc trên ảnh bìa */
anh:['Chúc ca làm thật vui!','Bánh ngon từ tay bạn','Hôm nay cũng cố lên nha','Cười lên, khách đang tới','Một ngày thơm mùi bơ','Cảm ơn bạn đã đúng giờ','Ca này nhẹ nhàng thôi','Jerry thương bạn','Mỗi chiếc bánh một nụ cười','Nghỉ tay uống nước nhé','Đồng đội tuyệt vời','Bánh mới ra lò!','Một chút ngọt cho hôm nay','Làm từng việc một thôi','Khách khen bánh đẹp kìa','Hôm nay là ngày đẹp trời','Bạn làm tốt lắm','Ngọt ngào như kem tươi','Ca này chắc chắn suôn sẻ','Tủ bánh xinh quá trời','Hít thở sâu nào','Sớm mai tươi tắn','Mỗi đơn là một lời cảm ơn','Cùng nhau là vui','Thơm lừng cả góc phố','Bạn là ngôi sao hôm nay','Nhẹ tay, khéo léo','Jerry có bạn thật may','Làm xong khen mình nhé','Chúc về nhà sớm!'],
fonts:["'Dancing Script',cursive","'Pacifico',cursive","'Patrick Hand',cursive","'Comfortaa',sans-serif","'Lobster',cursive","'Be Vietnam Pro',sans-serif"],
/* Sinh nhật: 20 lời chúc, mỗi câu 2–3 dòng. {t} = tên */
sn:['Chúc {t} tuổi mới thật nhiều sức khỏe, luôn cười tươi như mỗi sáng mở cửa tiệm. Cảm ơn bạn đã cùng Jerry đi qua thêm một năm thật đẹp!',
'Sinh nhật vui vẻ nhé {t}! Mong tuổi mới của bạn ngọt ngào như chiếc bánh kem đẹp nhất trong tủ, và mọi điều ước hôm nay đều thành sự thật.',
'Chúc {t} tuổi mới bình an, công việc thuận lợi, gia đình luôn ấm áp. Cả nhà Jerry rất vui vì có bạn ở đây.',
'Thêm một tuổi là thêm một năm trưởng thành. Chúc {t} luôn tự tin, vững vàng và gặp thật nhiều người tốt trên đường mình đi.',
'Hôm nay {t} là nhân vật chính! Chúc bạn một ngày thật vui, được yêu thương thật nhiều và có thật nhiều bánh ngon.',
'Chúc {t} một năm mới của riêng mình thật rực rỡ: sức khỏe dồi dào, tiền vào đều đặn, niềm vui đến mỗi ngày.',
'Cảm ơn {t} vì những ca làm chăm chỉ và nụ cười dành cho khách. Chúc bạn tuổi mới hạnh phúc và mọi dự định đều suôn sẻ.',
'Chúc mừng sinh nhật {t}! Mong bạn luôn giữ được sự nhiệt tình, sự dễ thương và luôn được mọi người yêu quý như bây giờ.',
'Tuổi mới chúc {t} học thêm được nhiều điều hay, làm được nhiều việc mình thích và có thật nhiều kỷ niệm đáng nhớ.',
'Chúc {t} một sinh nhật ấm áp bên những người thương. Một năm mới ngọt như bơ, thơm như bánh mới ra lò.',
'Mong {t} tuổi mới luôn mạnh khỏe, bình tĩnh trước mọi việc và vui vẻ với từng điều nhỏ bé mỗi ngày.',
'Sinh nhật vui nhé {t}! Chúc bạn có một năm thật nhiều may mắn, công việc tiến bộ và trái tim lúc nào cũng nhẹ nhàng.',
'Chúc {t} tuổi mới xinh hơn, giỏi hơn và hạnh phúc hơn. Jerry luôn sẵn sàng đồng hành cùng bạn.',
'Gửi {t} cả một mẻ lời chúc thơm lừng: sức khỏe, bình an, niềm vui và thật nhiều thành công trong tuổi mới.',
'Chúc {t} mỗi ngày trong tuổi mới đều có lý do để mỉm cười. Cảm ơn bạn đã là một mảnh ghép quan trọng của Jerry.',
'Một tuổi mới đầy năng lượng nhé {t}! Mong mọi cố gắng của bạn đều được đền đáp xứng đáng.',
'Chúc {t} sinh nhật thật đáng nhớ, tuổi mới gặp nhiều điều tốt lành và luôn được bao quanh bởi những người thương mình.',
'Chúc {t} luôn giữ sức khỏe, giữ nụ cười và giữ được những ước mơ của mình. Tuổi mới cứ bước tiếp thật tự tin nhé!',
'Cả nhà Jerry chúc {t} tuổi mới an yên, gia đình mạnh khỏe và có thật nhiều chuyến đi vui vẻ trong năm nay.',
'Happy birthday {t}! Chúc bạn một năm thật rực rỡ như pháo hoa đêm nay và ngọt ngào như chiếc bánh này.'],
/* Ngày lễ: ngày dương (d) hoặc âm lịch (am, app tự đổi sang dương mỗi năm). Mỗi ngày 2 cảnh động, mở ngẫu nhiên. Bản thật để trong Google Sheet */
le:[
{k:'1-1',d:'1/1',t:'Chúc mừng năm mới 2027',c:'Chào năm mới! Chúc cả nhà Jerry một năm bình an, nhiều sức khỏe, công việc thuận lợi và thật nhiều niềm vui bên người thân.',s:['so2027','dongho']},
{k:'2-14',d:'14/2',t:'Valentine 14/2',c:'Chúc mọi người một ngày Valentine ngọt ngào như chiếc bánh đẹp nhất của Jerry. Yêu thương nhiều và được yêu thương nhiều nhé!',s:['timbay','doiban']},
{k:'3-8',d:'8/3',t:'Ngày Quốc tế Phụ nữ 8/3',c:'Chúc các bạn nữ của Jerry luôn xinh đẹp, tự tin và hạnh phúc. Cảm ơn các bạn đã làm cho mỗi ca làm thêm dịu dàng.',s:['aodaihoa','hopqua']},
{k:'gioto',am:[10,3],d:'10/3 âm',t:'Giỗ Tổ Hùng Vương',c:'Uống nước nhớ nguồn. Cùng tưởng nhớ các Vua Hùng đã có công dựng nước. Chúc cả nhà Jerry ngày nghỉ an lành bên gia đình.',s:['trongdong','banhchungday']},
{k:'4-30',d:'30/4',t:'Mừng ngày Thống nhất 30/4',c:'Chào mừng ngày Giải phóng miền Nam, thống nhất đất nước. Chúc cả nhà Jerry một kỳ nghỉ lễ vui vẻ, đi lại an toàn.',s:['co','doanco']},
{k:'5-1',d:'1/5',t:'Ngày Quốc tế Lao động 1/5',c:'Cảm ơn mỗi người đã chăm chỉ làm việc mỗi ngày: bếp, bán hàng, giao hàng. Chúc mọi người ngày lễ vui và được nghỉ ngơi thật đủ.',s:['banhrang','nguoilaodong']},
{k:'6-1',d:'1/6',t:'Ngày Quốc tế Thiếu nhi 1/6',c:'Chúc ai cũng giữ được trái tim trẻ thơ. Chúc các bé nhà Jerry một ngày thật vui, nhiều quà và nhiều bánh ngọt.',s:['bong','dieu']},
{k:'doanngo',am:[5,5],d:'5/5 âm',t:'Tết Đoan Ngọ',c:'Tết diệt sâu bọ: ăn chút hoa quả, cơm rượu nếp cho khỏe người. Chúc cả nhà Jerry mạnh khỏe, mát mẻ cả mùa hè.',s:['traicay','comruou']},
{k:'vulan',am:[15,7],d:'15/7 âm',t:'Lễ Vu Lan báo hiếu',c:'Mùa Vu Lan, nhớ gọi điện hoặc về thăm bố mẹ nhé. Chúc gia đình mọi người luôn bình an, khỏe mạnh.',s:['hoahong','sen']},
{k:'trungthu',am:[15,8],d:'15/8 âm',t:'Tết Trung thu',c:'Trăng rằm tháng Tám tròn đầy. Chúc cả nhà Jerry một mùa Trung thu ấm áp, đoàn viên và thật nhiều bánh ngon.',s:['dendongsao','banhtrungthu']},
{k:'9-2',d:'2/9',t:'Mừng Quốc khánh 2/9',c:'Chào mừng ngày Quốc khánh nước Cộng hòa Xã hội Chủ nghĩa Việt Nam. Chúc cả nhà Jerry kỳ nghỉ lễ vui vẻ, đi lại an toàn.',s:['co','doanco']},
{k:'10-20',d:'20/10',t:'Ngày Phụ nữ Việt Nam 20/10',c:'Chúc các bạn nữ Jerry luôn rạng rỡ, khỏe mạnh và được yêu thương. Cảm ơn các bạn đã chăm chút từng chiếc bánh, từng đơn hàng.',s:['aodaihoa','hopqua']},
{k:'11-20',d:'20/11',t:'Ngày Nhà giáo Việt Nam 20/11',c:'Tri ân những người đã dạy ta nghề, dạy ta làm người, kể cả những anh chị đã kèm cặp ở Jerry. Chúc thầy cô luôn mạnh khỏe.',s:['thuyen','sachbut']},
{k:'11-24',d:'24/11',t:'Ngày Văn hóa Việt Nam 24/11',c:'Cùng gìn giữ những nét đẹp văn hóa Việt: tà áo dài, nón lá, chiếc bánh truyền thống. Chúc cả nhà Jerry một ngày thật ý nghĩa.',s:['trongdong','nonla']},
{k:'12-24',d:'24/12',t:'Giáng sinh an lành',c:'Chúc cả nhà Jerry một mùa Giáng sinh ấm áp, ngọt ngào và thật nhiều niềm vui bên những người thương.',s:['thong','nguoituyet']}],
/* Tết: 6 bao lì xì xáo ngẫu nhiên. Quà riêng của bộ phận kế toán, không vào bảng lương. Kế toán đặt số suất từng mức trong Google Sheet; hết suất thì bao đó thành lời chúc */
quota:[{v:50000,con:2},{v:20000,con:5},{v:10000,con:10}],
bao:[{k:'tien',v:50000},{k:'tien',v:20000},{k:'tien',v:10000},{k:'chuc',t:'Năm mới vạn sự như ý, sức khỏe dồi dào, tiền vào như nước!'},{k:'om',t:'Bạn nhận được một cái ôm thật chặt từ cả nhà Jerry 🤗 Năm mới thật ấm áp nhé!'},{k:'chuc',t:'Lộc đầu năm: bạn sẽ có một năm làm việc thuận lợi, đồng đội dễ thương, khách vui vẻ.'}],
tetChuc:['Chúc mừng năm mới! Tấn tài tấn lộc, an khang thịnh vượng, vạn sự như ý!','Năm Đinh Mùi phúc lộc đầy nhà, sức khỏe dồi dào, tiền vào như nước!','Xuân sang phú quý, Tết đến an khang. Chúc cả nhà Jerry một năm bình an, sung túc!'],
chi:['Thân','Dậu','Tuất','Hợi','Tý','Sửu','Dần','Mão','Thìn','Tỵ','Ngọ','Mùi']
};

/* Đổi âm lịch ↔ dương lịch (thuật toán Hồ Ngọc Đức, múi giờ +7). Dùng để tự tìm ngày Tết, Giỗ Tổ, Đoan Ngọ, Vu Lan, Trung thu mỗi năm. */
const AL=(()=>{const PI=Math.PI,INT=Math.floor,TZ=7;
function jd(dd,mm,yy){const a=INT((14-mm)/12),y=yy+4800-a,m=mm+12*a-3;let j=dd+INT((153*m+2)/5)+365*y+INT(y/4)-INT(y/100)+INT(y/400)-32045;if(j<2299161)j=dd+INT((153*m+2)/5)+365*y+INT(y/4)-32083;return j}
function fromJd(j){let a,b,c;if(j>2299160){a=j+32044;b=INT((4*a+3)/146097);c=a-INT(b*146097/4)}else{b=0;c=j+32082}const d=INT((4*c+3)/1461),e=c-INT(1461*d/4),m=INT((5*e+2)/153);return[e-INT((153*m+2)/5)+1,m+3-12*INT(m/10),b*100+d-4800+INT(m/10)]}
function newMoon(k){const T=k/1236.85,T2=T*T,T3=T2*T,dr=PI/180;let Jd1=2415020.75933+29.53058868*k+0.0001178*T2-0.000000155*T3;Jd1+=0.00033*Math.sin((166.56+132.87*T-0.009173*T2)*dr);const M=359.2242+29.10535608*k-0.0000333*T2-0.00000347*T3,Mpr=306.0253+385.81691806*k+0.0107306*T2+0.00001236*T3,F=21.2964+390.67050646*k-0.0016528*T2-0.00000239*T3;let C1=(0.1734-0.000393*T)*Math.sin(M*dr)+0.0021*Math.sin(2*dr*M)-0.4068*Math.sin(Mpr*dr)+0.0161*Math.sin(dr*2*Mpr)-0.0004*Math.sin(dr*3*Mpr)+0.0104*Math.sin(dr*2*F)-0.0051*Math.sin(dr*(M+Mpr))-0.0074*Math.sin(dr*(M-Mpr))+0.0004*Math.sin(dr*(2*F+M))-0.0004*Math.sin(dr*(2*F-M))-0.0006*Math.sin(dr*(2*F+Mpr))+0.0010*Math.sin(dr*(2*F-Mpr))+0.0005*Math.sin(dr*(2*Mpr+M));const deltat=T<-11?0.001+0.000839*T+0.0002261*T2-0.00000845*T3-0.000000081*T*T3:-0.000278+0.000265*T+0.000262*T2;return Jd1+C1-deltat}
function nm(k){return INT(newMoon(k)+0.5+TZ/24)}
function sunLong(j){const T=(j-2451545.5-TZ/24)/36525,T2=T*T,dr=PI/180,M=357.52910+35999.05030*T-0.0001559*T2-0.00000048*T*T2,L0=280.46645+36000.76983*T+0.0003032*T2;let DL=(1.914600-0.004817*T-0.000014*T2)*Math.sin(dr*M)+(0.019993-0.000101*T)*Math.sin(dr*2*M)+0.000290*Math.sin(dr*3*M);let L=(L0+DL)*dr;L=L-PI*2*INT(L/(PI*2));return INT(L/PI*6)}
function m11(yy){const off=jd(31,12,yy)-2415021;const k=INT(off/29.530588853);let n=nm(k);if(sunLong(n)>=9)n=nm(k-1);return n}
function leapOff(a11){const k=INT((a11-2415021.076998695)/29.530588853+0.5);let last=0,i=1,arc=sunLong(nm(k+i));do{last=arc;i++;arc=sunLong(nm(k+i))}while(arc!=last&&i<14);return i-1}
function toSolar(ld,lm,ly,leap){let a11,b11;if(lm<11){a11=m11(ly-1);b11=m11(ly)}else{a11=m11(ly);b11=m11(ly+1)}const k=INT(0.5+(a11-2415021.076998695)/29.530588853);let off=lm-11;if(off<0)off+=12;if(b11-a11>365){const lo=leapOff(a11);let lpm=lo-2;if(lpm<0)lpm+=12;if(leap&&lm!=lpm)return null;if(leap||off>=lo)off+=1}const ms=nm(k+off);return fromJd(ms+ld-1)}
return{toSolar}})();

/* Quẻ đầu năm Đinh Mùi 2027 theo tuổi. Viết theo hướng tốt nhưng có lời khuyên thật, không tung hô.
   Căn cứ dân gian: năm Mùi — tuổi Mùi gặp năm tuổi; Sửu xung; Tuất, Tý dễ va chạm nhỏ; Mão, Hợi tam hợp; Ngọ lục hợp; các tuổi còn lại bình ổn. Chỉ để vui đầu năm. */
const QUE={
gioi:{'Tý':'Năm Mùi với tuổi Tý có chút "hại" nhẹ: dễ gặp chuyện thị phi nhỏ. Nói ít, làm chắc là qua.','Sửu':'Tuổi Sửu xung với năm Mùi: năm nhiều thay đổi. Thay đổi đúng lúc lại thành cơ hội, chỉ cần cẩn thận đi lại.','Dần':'Năm Mùi khá yên với tuổi Dần: không có biến lớn, hợp làm đều tay và tích lũy.','Mão':'Tuổi Mão tam hợp với năm Mùi: năm thuận, được người giúp. Đừng chủ quan là ổn.','Thìn':'Năm Mùi bình ổn với tuổi Thìn: hợp học thêm, thử sức việc mới ở mức vừa phải.','Tỵ':'Năm Mùi khá thuận với tuổi Tỵ: tiền bạc ổn, cần chú ý nghỉ ngơi.','Ngọ':'Tuổi Ngọ lục hợp với năm Mùi: dễ gặp quý nhân, các mối quan hệ đều tốt lên.','Mùi':'Tuổi Mùi gặp năm tuổi: nên giữ nhịp ổn định, việc lớn thì bàn kỹ. Giữ được bình tĩnh thì năm tuổi lại là năm vững vàng.','Thân':'Năm Mùi bình ổn với tuổi Thân: xoay xở tốt, tài lộc tăng dần về cuối năm.','Dậu':'Năm Mùi khá yên với tuổi Dậu: chăm chỉ được ghi nhận, sức khỏe cần để ý giấc ngủ.','Tuất':'Tuổi Tuất có chút "hình" với năm Mùi: dễ hiểu lầm trong lời nói. Giữ lời hứa và nói rõ ràng là yên.','Hợi':'Tuổi Hợi tam hợp với năm Mùi: năm nhẹ nhàng, có lộc từ chính sự tử tế của mình.'},
ds:{
'Tý':[{ten:'Quẻ Trung Bình · Nước Chảy Đá Mòn',cv:'Việc không nhanh nhưng đều. Ghi chép cẩn thận, tránh tranh luận khi đang vội.',tc:'Tình cảm cần lắng nghe hơn là phân bua. Một tin nhắn hỏi han đúng lúc giữ được nhiều điều.',gd:'Gia đình bình yên, có dịp giúp đỡ người thân một việc nhỏ.'},{ten:'Quẻ Tiểu Cát · Đèn Nhỏ Sáng Lâu',cv:'Có người tin giao thêm việc vào giữa năm. Nhận việc vừa sức, làm cho tròn.',tc:'Duyên đến từ người quen cũ. Đừng vội, cứ để mọi thứ tự nhiên.',gd:'Bố mẹ cần bạn để ý sức khỏe hơn. Về thăm nhà đều đặn.'},{ten:'Quẻ Bình An · Gió Lặng Thuyền Êm',cv:'Tránh nghe chuyện bên lề, tập trung việc của mình là được khen.',tc:'Người thương hiểu bạn hơn khi bạn nói thật lòng.',gd:'Nhà cửa yên ổn, cuối năm có tin vui nhỏ.'}],
'Sửu':[{ten:'Quẻ Biến Cát · Đổi Gió Sang Mùa',cv:'Có thay đổi về ca làm hoặc vị trí. Thay đổi này giúp bạn học thêm, đừng ngại.',tc:'Tình cảm có lúc chòng chành, nhưng qua được là bền hơn.',gd:'Đi lại nhiều, nhớ cẩn thận xe cộ. Gia đình luôn là chỗ dựa.'},{ten:'Quẻ Trung Cát · Cầu Mới Qua Sông',cv:'Nửa đầu năm vất vả, nửa sau nhẹ hẳn. Kiên nhẫn là chìa khóa.',tc:'Người độc thân dễ gặp ai đó trong một chuyến đi.',gd:'Có việc cần cả nhà bàn bạc, bàn kỹ thì êm.'},{ten:'Quẻ An Tĩnh · Trâu Về Chuồng Ấm',cv:'Làm chắc việc quen trước rồi mới nhận việc mới.',tc:'Bớt cáu một chút, tình cảm sẽ ngọt hơn nhiều.',gd:'Sức khỏe gia đình ổn, nên dành ngày nghỉ ở nhà nhiều hơn.'}],
'Dần':[{ten:'Quẻ Thượng Bình · Rừng Xanh Gió Mát',cv:'Năm làm đều tay, tích lũy kỹ năng. Cuối năm nhìn lại sẽ thấy mình tiến xa.',tc:'Tình cảm yên ả, hợp những buổi hẹn giản dị.',gd:'Anh chị em hỗ trợ nhau, có việc nhà được giải quyết êm.'},{ten:'Quẻ Cát Tường · Hổ Nhỏ Học Săn',cv:'Học thêm một việc mới ở chỗ làm sẽ có ích về sau.',tc:'Duyên đến khi bạn bớt nghĩ ngợi.',gd:'Có dịp đi chơi cả nhà, nên đi.'},{ten:'Quẻ Bình An · Nắng Sớm Đầu Non',cv:'Đúng giờ, đủ ca là nền tảng tốt nhất năm nay.',tc:'Quan tâm bằng hành động nhỏ hơn lời nói.',gd:'Nhà bình yên, tiết kiệm được một khoản.'}],
'Mão':[{ten:'Quẻ Đại Cát · Hoa Đào Gặp Nắng',cv:'Năm thuận, làm nhóm rất hợp. Đồng đội tốt chính là lộc lớn.',tc:'Có người âm thầm quý mến. Mở lòng thêm một chút sẽ thấy điều bất ngờ.',gd:'Nhà có người đi xa trở về, sum họp vui vẻ.'},{ten:'Quẻ Thượng Cát · Mai Nở Đầu Xuân',cv:'Được tin giao việc mới sớm. Chăm chỉ ba tháng đầu năm thì cả năm nhẹ nhàng.',tc:'Tình cảm ấm dần như nắng xuân.',gd:'Gia đình êm ấm, có tin vui vào giữa năm.'},{ten:'Quẻ Cát · Trăng Sáng Sân Nhà',cv:'Thuận lợi nhưng đừng chủ quan: kiểm tra kỹ trước khi bàn giao.',tc:'Hẹn hò nhẹ nhàng, nói chuyện nhiều hơn nhắn tin.',gd:'Bố mẹ vui vì bạn trưởng thành hơn.'}],
'Thìn':[{ten:'Quẻ Hanh Thông · Đèn Sáng Đường Xa',cv:'Mục tiêu rõ thì đi nhanh. Giữa năm có cơ hội học thêm, nên nắm lấy.',tc:'Tình cảm bền vì cả hai cùng cố gắng.',gd:'Việc lớn trong nhà được giải quyết êm đẹp.'},{ten:'Quẻ Trung Cát · Rồng Nghỉ Đầm Sen',cv:'Thử việc mới ở mức vừa phải, đừng ôm nhiều cùng lúc.',tc:'Người thương cần bạn dành thời gian hơn là quà.',gd:'Nhà cửa ổn, nên sửa sang một góc nhỏ cho gọn.'},{ten:'Quẻ Bình Cát · Mây Lành Cuối Núi',cv:'Năm học hỏi nhiều hơn là bứt phá. Học được gì thì ghi lại.',tc:'Duyên lành đến từ bạn bè.',gd:'Gia đình khỏe, có dịp đoàn tụ.'}],
'Tỵ':[{ten:'Quẻ Phúc Lộc · Bánh Thơm Đầy Tủ',cv:'Khéo tay được khen, có thêm thu nhập từ sự chăm chỉ.',tc:'Ngọt ngào nhưng cần kiên nhẫn. Một lời xin lỗi đúng lúc giữ được điều quý.',gd:'Bữa cơm tối đông vui, nhà thêm tiếng cười.'},{ten:'Quẻ Cát · Suối Trong Đầu Hạ',cv:'Tiền bạc ổn, chi tiêu có kế hoạch thì cuối năm dư dả.',tc:'Tình cảm rõ ràng, chân thành.',gd:'Nhớ nghỉ ngơi đủ, đừng thức khuya nhiều.'},{ten:'Quẻ Bình An · Lá Non Sau Mưa',cv:'Để ý chi tiết sẽ được tin tưởng hơn.',tc:'Bớt giữ trong lòng, nói ra sẽ nhẹ.',gd:'Gia đình yên vui, có thể đón thêm thành viên nhỏ (thú cưng cũng tính!).'}],
'Ngọ':[{ten:'Quẻ Đại An · Thuyền Xuôi Gió Thuận',cv:'Gặp quý nhân ở chỗ làm. Đừng ngại hỏi, càng hỏi càng giỏi.',tc:'Duyên đến từ chỗ quen thuộc.',gd:'Bố mẹ khỏe, nhà cửa yên.'},{ten:'Quẻ Kiết Tường · Ngựa Hồng Gặp Cỏ',cv:'Các mối quan hệ tốt lên, phối hợp ca suôn sẻ.',tc:'Tình cảm vui vẻ, có kỷ niệm đẹp giữa năm.',gd:'Có dịp đi chơi xa cùng gia đình.'},{ten:'Quẻ Như Ý · Trăng Rằm Vẹn Tròn',cv:'Mạnh dạn đề xuất ý tưởng, được lắng nghe.',tc:'Gặp đúng người, đúng lúc.',gd:'Nhà có dịp sắm sửa đồ mới.'}],
'Mùi':[{ten:'Quẻ Bình Ổn · Đất Lành Chim Đậu',cv:'Năm tuổi nên giữ nhịp quen, việc lớn bàn kỹ với quản lý trước khi làm.',tc:'Tình cảm cần sự bình tĩnh. Đừng quyết định lúc đang buồn.',gd:'Gia đình là chỗ dựa vững nhất năm nay.'},{ten:'Quẻ Trung Cát · Dê Vàng Gặp Xuân',cv:'Năm tuổi nhưng là năm "đổi vận tốt" nếu bạn chăm chỉ và đúng giờ.',tc:'Người thương ở bên khi bạn cần. Hãy trân trọng.',gd:'Nhớ đi khám sức khỏe định kỳ cho mình và bố mẹ.'},{ten:'Quẻ An Lành · Mưa Thuận Gió Hòa',cv:'Không vội mà chắc, làm đều mỗi ngày là đủ.',tc:'Bình yên là hạnh phúc, dành thời gian lắng nghe nhau.',gd:'Nên cùng gia đình đi một chuyến nhẹ nhàng.'}],
'Thân':[{ten:'Quẻ Vượng Tài · Lúa Chín Đầy Đồng',cv:'Chăm chỉ có thưởng. Tài lộc tăng dần về cuối năm.',tc:'Ai đang chờ đợi sẽ nhận được câu trả lời vui.',gd:'Tiết kiệm được một khoản cho gia đình.'},{ten:'Quẻ Cát · Khỉ Nhỏ Hái Quả',cv:'Xoay xở giỏi, xử lý tình huống khó ở quầy rất ổn.',tc:'Vui vẻ nhưng nhớ giữ lời hứa.',gd:'Anh em trong nhà gắn bó hơn.'},{ten:'Quẻ Bình Cát · Gió Đông Đưa Lộc',cv:'Học thêm kỹ năng mới, năm sau dùng được ngay.',tc:'Tình cảm ổn định, hợp lên kế hoạch dài.',gd:'Nhà cửa yên, có thể sửa sang một chút.'}],
'Dậu':[{ten:'Quẻ Cát · Gà Gáy Sáng Sớm',cv:'Chu đáo, đúng giờ nên được tin tưởng giao việc quan trọng.',tc:'Tình cảm nhẹ nhàng, ít sóng gió.',gd:'Để ý giấc ngủ và sức khỏe của chính mình.'},{ten:'Quẻ Bình An · Vườn Nhỏ Ra Hoa',cv:'Năm tích lũy, làm tốt việc nhỏ sẽ thành việc lớn.',tc:'Cười nhiều thì duyên càng đẹp.',gd:'Gia đình vui khi bạn về đều.'},{ten:'Quẻ Trung Cát · Lông Mới Óng Ánh',cv:'Có cơ hội thử vai trò mới. Chuẩn bị kỹ rồi hẵng nhận.',tc:'Người thương cần sự chắc chắn từ bạn.',gd:'Bữa cơm nhà ấm áp, ít lo toan.'}],
'Tuất':[{ten:'Quẻ Trung Bình · Giữ Cửa Giữ Lời',cv:'Dễ hiểu lầm trong lời nói. Nhắn rõ ràng, giữ đúng hẹn là yên.',tc:'Tình cảm cần tin tưởng. Hỏi thẳng thay vì đoán.',gd:'Gia đình ủng hộ bạn hết lòng.'},{ten:'Quẻ Tiểu Cát · Chó Nhỏ Về Nhà',cv:'Được đồng đội quý và giúp đỡ hết lòng.',tc:'Có người quan tâm âm thầm.',gd:'Nhà có tin vui nhỏ cuối năm.'},{ten:'Quẻ Bình An · Đường Quen Bước Vững',cv:'Làm đúng quy trình, tránh làm tắt là năm êm.',tc:'Bớt nóng một chút, mọi chuyện sẽ dễ thương hơn.',gd:'Nên dành ngày nghỉ cho gia đình.'}],
'Hợi':[{ten:'Quẻ Đại Cát · Phúc Đến Cửa Nhà',cv:'Năm nhẹ nhàng, có lộc từ chính sự tử tế của mình.',tc:'Duyên lành, người thương chân thành.',gd:'Gia đình đoàn tụ nhiều dịp.'},{ten:'Quẻ Thượng Cát · Sen Nở Đầy Ao',cv:'Được ghi nhận vì chăm chỉ, cuối năm có thể được thưởng.',tc:'Tình cảm ngọt ngào, ít giận hờn.',gd:'Bố mẹ khỏe, nhà cửa vui.'},{ten:'Quẻ Cát · Mưa Xuân Thấm Đất',cv:'Đừng ôm việc một mình, nhờ đồng đội sẽ nhanh hơn.',tc:'Mở lòng thì sẽ gặp người hợp.',gd:'Nhà thêm tiếng cười, có dịp sắm Tết đủ đầy.'}]}};
/* Can chi, mệnh (nạp âm) theo năm âm lịch, và quan hệ ngũ hành với năm Đinh Mùi 2027 (Thiên Hà Thủy) */
QUE.can=['Giáp','Ất','Bính','Đinh','Mậu','Kỷ','Canh','Tân','Nhâm','Quý'];
QUE.chi12=['Tý','Sửu','Dần','Mão','Thìn','Tỵ','Ngọ','Mùi','Thân','Dậu','Tuất','Hợi'];
QUE.napam=['Hải Trung Kim','Lư Trung Hỏa','Đại Lâm Mộc','Lộ Bàng Thổ','Kiếm Phong Kim','Sơn Đầu Hỏa','Giản Hạ Thủy','Thành Đầu Thổ','Bạch Lạp Kim','Dương Liễu Mộc','Tuyền Trung Thủy','Ốc Thượng Thổ','Tích Lịch Hỏa','Tùng Bách Mộc','Trường Lưu Thủy','Sa Trung Kim','Sơn Hạ Hỏa','Bình Địa Mộc','Bích Thượng Thổ','Kim Bạch Kim','Phú Đăng Hỏa','Thiên Hà Thủy','Đại Trạch Thổ','Thoa Xuyến Kim','Tang Đố Mộc','Đại Khê Thủy','Sa Trung Thổ','Thiên Thượng Hỏa','Thạch Lựu Mộc','Đại Hải Thủy'];
QUE.hanh={'Thủy':'Mệnh Thủy gặp năm Thủy: bình hòa, cùng nhịp với năm. Hợp giữ việc quen và làm đều tay.','Mộc':'Mệnh Mộc gặp năm Thủy: được năm "sinh" (Thủy dưỡng Mộc). Dễ được nâng đỡ, hợp học thêm và phát triển.','Kim':'Mệnh Kim gặp năm Thủy: mình "sinh" cho năm (Kim sinh Thủy). Hay phải cho đi công sức, đổi lại được quý mến và tin cậy.','Thổ':'Mệnh Thổ gặp năm Thủy: mình "khắc" năm (Thổ chế Thủy). Làm chủ được việc nhưng vất vả hơn, nên chia việc cho đồng đội.','Hỏa':'Mệnh Hỏa gặp năm Thủy: năm "khắc" mình (Thủy chế Hỏa). Nên chậm mà chắc, giữ sức khỏe, tránh nóng vội.'};
QUE.tuoiAm=function(d,m,y){const t=AL.toSolar(1,1,y,0);const before=t&&(m<t[1]||(m===t[1]&&d<t[0]));const ly=before?y-1:y;const i=((ly-4)%60+60)%60;return{nam:ly,can:QUE.can[i%10],chi:QUE.chi12[i%12],mang:QUE.napam[Math.floor(i/2)],truocTet:before}};
/* Thần số học (Pythagoras): số chủ đạo = cộng mọi chữ số ngày sinh, rút gọn (giữ 11, 22); năm cá nhân 2027 = ngày + tháng sinh + 2027, rút gọn 1–9 */
QUE.rut=(n,giu)=>{while(n>9&&!(giu&&(n===11||n===22))){n=String(n).split('').reduce((a,b)=>a+ +b,0)}return n};
QUE.soChuDao=(d,m,y)=>QUE.rut((''+d+m+y).split('').reduce((a,b)=>a+ +b,0),true);
QUE.namCaNhan=(d,m,nam)=>QUE.rut((''+d+m+nam).split('').reduce((a,b)=>a+ +b,0),false);
QUE.scd={2:'Số 2: tinh tế, giỏi phối hợp, hợp làm nhóm.',3:'Số 3: vui vẻ, giao tiếp tốt, mang năng lượng cho người khác.',4:'Số 4: chắc chắn, kỷ luật, làm việc có trình tự.',5:'Số 5: linh hoạt, thích cái mới, xoay xở nhanh.',6:'Số 6: chu đáo, giàu trách nhiệm, hay lo cho người khác.',7:'Số 7: thích tìm hiểu, cẩn thận, hay tự học.',8:'Số 8: quyết đoán, có tố chất quản lý, giỏi việc tiền bạc.',9:'Số 9: rộng lượng, giàu lòng tốt, nhìn việc bao quát.',10:'Số 10: chủ động, tự lập, dám bắt đầu việc mới.',11:'Số 11: nhạy cảm, trực giác tốt, truyền cảm hứng cho người khác.',22:'Số 22/4: thực tế, kiên trì, xây được nền móng lâu dài.'};
QUE.ncn={1:'Năm cá nhân số 1: năm khởi đầu. Hợp bắt đầu thói quen tốt, nhận việc mới.',2:'Năm cá nhân số 2: năm hợp tác. Kiên nhẫn, lắng nghe, việc sẽ tự đến.',3:'Năm cá nhân số 3: năm giao tiếp, vui vẻ. Dễ được khen, nhớ giữ tập trung.',4:'Năm cá nhân số 4: năm xây nền. Làm đều tay, đúng giờ, tiết kiệm.',5:'Năm cá nhân số 5: năm thay đổi. Có thể đổi ca, đổi việc, cứ mở lòng thử.',6:'Năm cá nhân số 6: năm gia đình, trách nhiệm. Dành thời gian cho người thân.',7:'Năm cá nhân số 7: năm học hỏi, nhìn lại mình. Hợp học thêm kỹ năng.',8:'Năm cá nhân số 8: năm thu hoạch. Công sức dễ được ghi nhận bằng tiền thưởng.',9:'Năm cá nhân số 9: năm khép lại chu kỳ. Dọn dẹp việc cũ, chuẩn bị cho năm mới.'};

/* Cảnh động cho Sinh nhật, Ngày lễ, Tết (SVG + CSS trong v4.css). Dùng chung 3 app. Khung 300×170. */
const FX=(()=>{
const V=(vb)=>'<svg viewBox="'+(vb||'0 0 300 170')+'" width="100%" aria-hidden="true" class="fxs">';
const SK='#F1C9A5',HAIR='#3B2418',PANT='#4A3426';
/* người đứng, chân tại (0,0), cao ~96. o: ao (màu áo), aodai, toc ('dai'|'ngan'|'buoi'), tay ('xuong'|'len'|'om'|'vay'|'cam'), nam */
function nguoi(o){o=o||{};const ao=o.ao||'#E86F5A';let h='';
 const head='<circle cx="0" cy="-84" r="11.5" fill="'+SK+'"/>'+(o.toc==='dai'?'<path d="M-12-86c0-14 7-19 12-19s12 5 12 19v18c-3 2-5 2-6 0v-17c-2-4-10-4-12 0v17c-1 2-3 2-6 0z" fill="'+HAIR+'"/>':o.toc==='buoi'?'<path d="M-12-86c0-13 7-18 12-18s12 5 12 18c-4-6-8-8-12-8s-8 2-12 8z" fill="'+HAIR+'"/><circle cx="0" cy="-104" r="6" fill="'+HAIR+'"/>':'<path d="M-12-86c0-13 7-18 12-18s12 5 12 18c-4-6-8-8-12-8s-8 2-12 8z" fill="'+HAIR+'"/>')+'<circle cx="-4" cy="-84" r="1.6" fill="#3B2418"/><circle cx="4.5" cy="-84" r="1.6" fill="#3B2418"/><path d="M-4-78q4 3 8 0" stroke="#3B2418" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="-7" cy="-80" r="2" fill="#F4A3A3" opacity=".6"/><circle cx="8" cy="-80" r="2" fill="#F4A3A3" opacity=".6"/>';
 const legs='<g class="chan"><rect x="-9" y="-26" width="7" height="26" rx="3" fill="'+(o.aodai?'#FFFFFF':PANT)+'"/><rect x="2" y="-26" width="7" height="26" rx="3" fill="'+(o.aodai?'#FFFFFF':PANT)+'"/></g>';
 const body=o.aodai?'<path d="M-12-71h24l3 30-3 26h-9l-3-22-3 22h-9l-3-26z" fill="'+ao+'"/><path d="M-5-71 0-64 5-71" stroke="#fff" stroke-width="1.4" fill="none"/>':'<rect x="-13" y="-71" width="26" height="40" rx="8" fill="'+ao+'"/>';
 const arm=(d)=>'<path d="'+d+'" stroke="'+(o.aodai?ao:SK)+'" stroke-width="6" fill="none" stroke-linecap="round"/>';
 const t=o.tay||'xuong';
 const arms=t==='len'?arm('M-11-66l-8 26')+'<g class="vaytay">'+arm('M11-66l10-28')+'</g>':t==='om'?arm('M-11-66l12 18')+arm('M11-66l12 18'):t==='vay'?arm('M-11-66l-8 26')+'<g class="vaytay">'+arm('M11-66l14-20')+'</g>':t==='cam'?arm('M-11-66l-8 26')+arm('M11-66l12 6'):arm('M-11-66l-7 27')+arm('M11-66l7 27');
 return legs+body+arms+head+(o.item||'')}
const at=(x,y,s,inner,cls)=>'<g'+(cls?' class="'+cls+'"':'')+'><g transform="translate('+x+' '+y+') scale('+(s||1)+')">'+inner+'</g></g>';
/* pháo hoa nổ tại chỗ */
const bum=(x,y,c,d)=>'<g transform="translate('+x+' '+y+')"><g class="bum" style="animation-delay:'+(d||0)+'s">'+Array.from({length:12},(_,i)=>'<path d="M0-8v-14" stroke="'+c+'" stroke-width="3" stroke-linecap="round" transform="rotate('+i*30+')"/>').join('')+'<circle r="3" fill="'+c+'"/></g></g>';
/* kim tuyến rơi */
const kimtuyen=(n,d)=>{const C=['#F2C14E','#E5372A','#4FB286','#5B73C9','#E86FA0','#F7A04B'];let h='';for(let i=0;i<n;i++){h+='<rect class="roi" x="'+(8+i*(284/n))+'" y="-12" width="5" height="9" rx="1" fill="'+C[i%6]+'" style="animation-delay:'+((d||0)+(i%5)*.35)+'s;animation-duration:'+(2.2+(i%3)*.5)+'s"/>'}return h};
/* bánh kem 3 tầng có trang trí */
function banh3(){return '<g><rect x="-62" y="2" width="124" height="34" rx="8" fill="#F7C6D4"/><path d="M-62 8c6 8 10 8 14 0s10 9 15 0 10 9 15 0 10 9 15 0 10 9 15 0 10 9 15 0 10 9 15 0 6 6 9 0V4h-124z" fill="#fff"/>'+[-46,-26,-6,14,34,52].map(x=>'<circle cx="'+x+'" cy="24" r="3.4" fill="#E5372A"/><path d="M'+(x-1)+' 20.5l1-3 1 3" stroke="#4FB286" stroke-width="1.5"/>').join('')+'<rect x="-46" y="-30" width="92" height="33" rx="8" fill="#FBE3B5"/><path d="M-46-24c5 7 9 7 12 0s9 8 13 0 9 8 13 0 9 8 13 0 9 8 13 0 9 8 13 0 6 6 9 0v-6h-92z" fill="#fff"/>'+[-30,-10,10,30].map(x=>'<circle cx="'+x+'" cy="-10" r="4" fill="#5B73C9"/><circle cx="'+(x+3)+'" cy="-12" r="1.3" fill="#fff"/>').join('')+'<rect x="-30" y="-58" width="60" height="30" rx="8" fill="#CFE6F7"/><path d="M-30-52c4 6 7 6 10 0s7 7 10 0 7 7 10 0 7 7 10 0 7 7 10 0 5 5 8 0v-6h-58z" fill="#fff"/><circle cx="-14" cy="-40" r="3" fill="#F2C14E"/><circle cx="0" cy="-40" r="3" fill="#E86FA0"/><circle cx="14" cy="-40" r="3" fill="#F2C14E"/><rect x="-2.5" y="-82" width="5" height="25" rx="2" fill="#E5372A"/><path d="M-2.5-77h5M-2.5-70h5M-2.5-63h5" stroke="#fff" stroke-width="1.4"/><g class="lua"><path d="M0-98c7 8 7 13 0 15-7-2-7-7 0-15z" fill="#F7A33D"/><path d="M0-92c3 4 3 7 0 8-3-1-3-4 0-8z" fill="#FFE08A"/></g><rect x="-74" y="36" width="148" height="7" rx="3.5" fill="#C98F68"/></g>'}
const qua=(c,r)=>'<g><rect x="-16" y="-14" width="32" height="28" rx="3" fill="'+c+'"/><rect x="-19" y="-20" width="38" height="9" rx="2" fill="'+c+'"/><rect x="-3" y="-20" width="6" height="34" fill="'+r+'"/><path d="M0-20c-8-12-16-6-10-1M0-20c8-12 16-6 10-1" stroke="'+r+'" stroke-width="3" fill="none"/></g>';
/* cờ đỏ sao vàng, sao ở chính giữa */
function co(w){const h=w*2/3,R=h*0.3,cx=w/2,cy=h/2;let p='';for(let i=0;i<10;i++){const r=i%2?R*0.382:R,a=-Math.PI/2+i*Math.PI/5;p+=(i?'L':'M')+(cx+r*Math.cos(a)).toFixed(1)+' '+(cy+r*Math.sin(a)).toFixed(1)}return '<g class="co"><rect width="'+w+'" height="'+h+'" fill="#DA251D"/><path d="'+p+'z" fill="#FFDE00"/></g>'}
const tim=(s,c)=>'<path transform="scale('+s+')" d="M0 6C-10-2-14-8-14-12c0-6 5-9 9-9 3 0 5 2 5 4 0-2 2-4 5-4 4 0 9 3 9 9 0 4-4 10-14 18z" fill="'+(c||'#E5372A')+'"/>';
const tuyet=()=>'<g class="tuyet">'+Array.from({length:16},(_,i)=>'<circle cx="'+(10+i*18.5)+'" cy="'+(-10-(i%4)*40)+'" r="'+(i%3?2:3)+'" fill="#fff"/>').join('')+'</g>';
const dao=(x,y,s)=>'<g transform="translate('+x+' '+y+') scale('+(s||1)+')"><path d="M-14 0h28l-4 22h-20z" fill="#C0392B"/><rect x="-16" y="-3" width="32" height="5" rx="2" fill="#E5A23A"/><path d="M0-2C-2-20 2-36-4-54M0-26c10-6 14-14 18-24M-2-40c-10-4-16-10-20-18" stroke="#6B4226" stroke-width="3.5" fill="none" stroke-linecap="round"/>'+[[-4,-56],[18,-52],[-22,-58],[8,-44],[-12,-46],[24,-40],[-26,-46],[2,-62],[14,-60],[-16,-34],[10,-32]].map((p,i)=>'<g class="nhay" style="animation-delay:'+(i%4)*.25+'s"><circle cx="'+p[0]+'" cy="'+p[1]+'" r="5.5" fill="'+(i%3?'#F7A6C0':'#F48FB1')+'"/><circle cx="'+p[0]+'" cy="'+p[1]+'" r="1.8" fill="#F2C14E"/></g>').join('')+'</g>';
const S={
/* ===== sinh nhật ===== */
banhTang:V('0 0 300 165')+bum(40,40,'#F2C14E',.4)+bum(260,46,'#E86FA0',1)+bum(60,110,'#4FB286',1.6)+bum(244,112,'#5B73C9',.8)+'<g transform="translate(150 118)"><g class="tang t1"><rect x="-62" y="2" width="124" height="34" rx="8" fill="#F7C6D4"/><path d="M-62 8c6 8 10 8 14 0s10 9 15 0 10 9 15 0 10 9 15 0 10 9 15 0 10 9 15 0 10 9 15 0 6 6 9 0V4h-124z" fill="#fff"/>'+[-46,-26,-6,14,34,52].map(x=>'<circle cx="'+x+'" cy="24" r="3.4" fill="#E5372A"/>').join('')+'<rect x="-74" y="36" width="148" height="7" rx="3.5" fill="#C98F68"/></g><g class="tang t2"><rect x="-46" y="-30" width="92" height="33" rx="8" fill="#FBE3B5"/><path d="M-46-24c5 7 9 7 12 0s9 8 13 0 9 8 13 0 9 8 13 0 9 8 13 0 9 8 13 0 6 6 9 0v-6h-92z" fill="#fff"/>'+[-30,-10,10,30].map(x=>'<circle cx="'+x+'" cy="-10" r="4" fill="#5B73C9"/>').join('')+'</g><g class="tang t3"><rect x="-30" y="-58" width="60" height="30" rx="8" fill="#CFE6F7"/><path d="M-30-52c4 6 7 6 10 0s7 7 10 0 7 7 10 0 7 7 10 0 7 7 10 0 5 5 8 0v-6h-58z" fill="#fff"/><circle cx="-14" cy="-40" r="3" fill="#F2C14E"/><circle cx="0" cy="-40" r="3" fill="#E86FA0"/><circle cx="14" cy="-40" r="3" fill="#F2C14E"/></g><g class="tang t4"><rect x="-2.5" y="-82" width="5" height="25" rx="2" fill="#E5372A"/><g class="lua"><path d="M0-98c7 8 7 13 0 15-7-2-7-7 0-15z" fill="#F7A33D"/><path d="M0-92c3 4 3 7 0 8-3-1-3-4 0-8z" fill="#FFE08A"/></g></g></g></svg>',
nguoiBung:V('0 0 300 165')+'<rect x="92" y="122" width="116" height="8" rx="4" fill="#A86F45"/><rect x="102" y="130" width="6" height="34" fill="#A86F45"/><rect x="192" y="130" width="6" height="34" fill="#A86F45"/><g class="bb-banh"><g transform="translate(150 95) scale(.62)">'+banh3()+'</g></g><g class="bb-nguoi">'+at(100,164,1,nguoi({ao:'#4FB286',toc:'buoi',tay:'om'}))+'</g><g class="bb-ban1">'+at(232,164,.95,nguoi({ao:'#5B73C9',tay:'len'}))+'</g><g class="bb-ban2">'+at(270,164,.9,nguoi({ao:'#F7A04B',toc:'dai',tay:'vay'}))+'</g><g class="bb-kt">'+kimtuyen(22,0)+'</g></svg>',
banhTrai:V('0 0 300 165')+'<g class="truot"><g transform="translate(150 118)">'+banh3()+'</g></g><g class="no h1" style="transform-origin:50px 140px">'+at(50,140,1.2,qua('#E86FA0','#FFE08A'))+'</g><g class="no h2" style="transform-origin:250px 140px">'+at(250,140,1.2,qua('#5B73C9','#F2C14E'))+'</g><g class="no h3" style="transform-origin:62px 104px">'+at(62,104,.8,qua('#4FB286','#fff'))+'</g>'+bum(40,40,'#F2C14E',1.4)+bum(258,36,'#E5372A',1.8)+kimtuyen(18,1.2)+'</svg>',
/* ===== ngày lễ ===== */
so2027:V()+bum(40,36,'#F2C14E',1)+bum(260,40,'#E86FA0',1.4)+bum(150,24,'#4FB286',1.8)+['2','0','2','7'].map((c,i)=>'<text class="nay n'+i+'" x="'+(66+i*56)+'" y="138" font-size="84" font-weight="800" text-anchor="middle" fill="'+['#F2C14E','#E86F5A','#4FB286','#5B73C9'][i]+'" stroke="#fff" stroke-width="3" paint-order="stroke" font-family="Be Vietnam Pro,sans-serif">'+c+'</text>').join('')+'</svg>',
dongho:V()+bum(46,44,'#F2C14E',2.2)+bum(254,40,'#E5372A',2.5)+'<g transform="translate(150 92)"><circle r="68" fill="#FFFBF5" stroke="#3E2216" stroke-width="7"/>'+Array.from({length:12},(_,i)=>'<rect x="-2" y="-62" width="4" height="'+(i%3?8:13)+'" fill="#3E2216" transform="rotate('+i*30+')"/>').join('')+'<g class="kim-gio"><rect x="-3" y="-38" width="6" height="40" rx="3" fill="#3E2216"/></g><g class="kim-phut"><rect x="-1.5" y="-56" width="3" height="58" rx="1.5" fill="#E5372A"/></g><circle r="6" fill="#3E2216"/><text y="34" text-anchor="middle" font-size="14" font-weight="700" fill="#5A3B2C" font-family="Be Vietnam Pro">00:00</text></g></svg>',
timbay:V()+Array.from({length:9},(_,i)=>'<g class="bay" style="animation-delay:'+(i*.25)+'s;animation-duration:2.6s"><g transform="translate('+(30+i*30)+' '+(70+(i%3)*30)+')">'+tim(1+(i%3)*.4,['#E5372A','#F48FB1','#E86FA0'][i%3])+'</g></g>').join('')+'</svg>',
doiban:V()+at(110,166,1.05,nguoi({ao:'#5B73C9',tay:'cam'}))+at(190,166,1.05,nguoi({ao:'#E86FA0',toc:'dai',tay:'cam'}))+'<g transform="translate(150 96)"><g class="nhip">'+tim(2.2)+'</g></g>'+kimtuyen(14,.6)+'</svg>',
aodaihoa:V()+'<g class="dibo">'+at(150,168,1.25,nguoi({ao:'#E86FA0',aodai:true,toc:'dai',tay:'om',item:'<g transform="translate(20 -54)"><path d="M-4 6 4-14h8z" fill="#4FB286"/>'+[[0,-18,'#E5372A'],[10,-22,'#F2C14E'],[-8,-24,'#F48FB1'],[4,-30,'#fff']].map(f=>'<circle cx="'+f[0]+'" cy="'+f[1]+'" r="6" fill="'+f[2]+'"/>').join('')+'</g>'}))+'</g>'+Array.from({length:10},(_,i)=>'<ellipse class="roi" cx="'+(20+i*28)+'" cy="-10" rx="4" ry="6" fill="#F7A6C0" style="animation-delay:'+(i*.3)+'s;animation-duration:3.4s"/>').join('')+'</svg>',
hopqua:V()+'<g transform="translate(150 150)"><rect x="-50" y="-60" width="100" height="60" rx="6" fill="#E86FA0"/><rect x="-8" y="-60" width="16" height="60" fill="#FFE08A"/><g class="nap"><rect x="-56" y="-76" width="112" height="18" rx="4" fill="#F48FB1"/><rect x="-8" y="-76" width="16" height="18" fill="#FFE08A"/></g></g>'+[[-50,'#E5372A'],[-20,'#F2C14E'],[10,'#fff'],[40,'#E86F5A']].map((f,i)=>'<g class="bay" style="animation-delay:'+(.8+i*.2)+'s"><g transform="translate('+(150+f[0])+' 60)">'+[0,72,144,216,288].map(a=>'<ellipse cy="-8" rx="6" ry="9" fill="'+f[1]+'" transform="rotate('+a+')"/>').join('')+'<circle r="4" fill="#F2C14E"/></g></g>').join('')+'<g class="bay" style="animation-delay:1.6s"><g transform="translate(150 40)">'+tim(1.3)+'</g></g></svg>',
trongdong:V()+'<g transform="translate(150 86)"><circle r="78" fill="#B7853A"/><g class="quay" style="animation-duration:14s">'+[70,56,42].map(r=>'<circle r="'+r+'" fill="none" stroke="#7A5226" stroke-width="2"/>').join('')+Array.from({length:14},(_,i)=>'<path d="M0-12 4 0-4 0z" fill="#7A5226" transform="rotate('+i*360/14+') translate(0 -18) scale(1.8)"/>').join('')+Array.from({length:10},(_,i)=>'<path d="M-6 0q6-8 12 0" stroke="#7A5226" stroke-width="2" fill="none" transform="rotate('+i*36+') translate(0 -63)"/>').join('')+Array.from({length:16},(_,i)=>'<circle r="2.5" fill="#7A5226" transform="rotate('+i*22.5+') translate(0 -49)"/>').join('')+'</g><circle r="16" fill="#D9A85A"/></g></svg>',
banhchungday:V()+'<rect x="40" y="132" width="220" height="10" rx="5" fill="#A86F45"/><g transform="translate(110 130)"><rect x="-34" y="-50" width="68" height="50" rx="4" fill="#3E8E4A"/><path d="M-34-25h68M0-50v50" stroke="#F2E2B8" stroke-width="3"/></g><g transform="translate(196 130)"><ellipse cx="0" cy="-16" rx="30" ry="16" fill="#FBF6EC"/><ellipse cx="0" cy="-20" rx="24" ry="9" fill="#fff"/></g><rect x="148" y="40" width="4" height="40" fill="#C0392B"/><rect x="140" y="80" width="20" height="10" rx="3" fill="#B7853A"/><g class="khoi"><path d="M150 40q-8-10 0-18t0-18" stroke="#ddd" stroke-width="3" fill="none"/></g><text x="150" y="162" text-anchor="middle" font-size="12" fill="#7A5226" font-weight="700" font-family="Be Vietnam Pro">Uống nước nhớ nguồn</text></svg>',
co:V('0 0 300 170')+'<rect x="56" y="10" width="7" height="158" rx="3" fill="#8B5E3C"/><circle cx="59.5" cy="10" r="6" fill="#F2C14E"/><g transform="translate(63 18)">'+co(186)+'</g></svg>',
doanco:V()+bum(60,30,'#F2C14E',1.2)+bum(240,26,'#E5372A',1.7)+['#F7F2EA','#F2C14E','#F7F2EA'].map((c,i)=>'<g class="dibo" style="animation-delay:'+(i*.3)+'s">'+at(70+i*80,168,1,nguoi({ao:c,toc:i===1?'dai':'ngan',tay:'cam',item:'<rect x="21" y="-110" width="3" height="58" fill="#8B5E3C"/><g transform="translate(24 -110)">'+co(46)+'</g>'}))+'</g>').join('')+'</svg>',
banhrang:V()+'<g class="quay" style="transform-origin:110px 88px;transform-box:view-box">'+Array.from({length:10},(_,i)=>'<rect x="102" y="26" width="16" height="20" rx="3" fill="#5B73C9" transform="rotate('+i*36+' 110 88)"/>').join('')+'<circle cx="110" cy="88" r="50" fill="#5B73C9"/><circle cx="110" cy="88" r="18" fill="#FFFBF5"/></g><g class="quay q2" style="transform-origin:196px 116px;transform-box:view-box">'+Array.from({length:8},(_,i)=>'<rect x="189" y="72" width="14" height="16" rx="3" fill="#F2C14E" transform="rotate('+i*45+' 196 116)"/>').join('')+'<circle cx="196" cy="116" r="34" fill="#F2C14E"/><circle cx="196" cy="116" r="12" fill="#FFFBF5"/></g><g class="quay" style="transform-origin:212px 46px;transform-box:view-box;animation-duration:3s">'+Array.from({length:6},(_,i)=>'<rect x="207" y="22" width="10" height="12" rx="2" fill="#E86F5A" transform="rotate('+i*60+' 212 46)"/>').join('')+'<circle cx="212" cy="46" r="18" fill="#E86F5A"/><circle cx="212" cy="46" r="6" fill="#FFFBF5"/></g></svg>',
nguoilaodong:V()+at(70,168,1,nguoi({ao:'#FFFBF5',tay:'len',item:'<path d="M-14-102h28l-3-14c-4-7-18-7-22 0z" fill="#fff" stroke="#ddd"/>'}))+at(150,168,1.05,nguoi({ao:'#F2C14E',tay:'om',item:'<rect x="4" y="-62" width="28" height="22" rx="3" fill="#C98F68"/>'}))+at(230,168,1,nguoi({ao:'#E86FA0',toc:'dai',tay:'vay'}))+bum(150,26,'#5B73C9',1)+'</svg>',
bong:V()+[[60,'#E5372A'],[110,'#F2C14E'],[160,'#4FB286'],[210,'#5B73C9'],[250,'#E86FA0']].map((b,i)=>'<g class="bay" style="animation-delay:'+(i*.25)+'s"><path d="M'+b[0]+' 92q-6 36 4 76" stroke="#7A6250" fill="none"/><ellipse cx="'+b[0]+'" cy="64" rx="22" ry="27" fill="'+b[1]+'"/><ellipse cx="'+(b[0]-7)+'" cy="54" rx="5" ry="8" fill="#fff" opacity=".4"/><path d="M'+(b[0]-4)+' 91h8l-4 5z" fill="'+b[1]+'"/></g>').join('')+'</svg>',
dieu:V()+'<g class="dieu"><path d="M200 18 236 62 200 106 164 62z" fill="#E86F5A"/><path d="M200 18v88M164 62h72" stroke="#fff" stroke-width="2"/><path d="M200 106q-20 26 10 44" stroke="#5B73C9" stroke-width="3" fill="none"/></g><path d="M86 110 200 106" stroke="#7A6250" stroke-width="1"/>'+at(80,168,1.1,nguoi({ao:'#F2C14E',tay:'len'}))+'</svg>',
traicay:V()+'<g transform="translate(150 150)"><path d="M-80-40h160l-16 40h-128z" fill="#C98F68"/><path d="M-80-40h160" stroke="#8B5E3C" stroke-width="5"/>'+[[-56,-50,'#B5221A'],[-34,-58,'#E5372A'],[-12,-52,'#B5221A'],[10,-60,'#7A1E4A'],[32,-52,'#E5372A'],[54,-56,'#B5221A'],[-44,-72,'#F7A04B'],[22,-76,'#F2C14E'],[-8,-80,'#7A1E4A']].map((f,i)=>'<g class="nay" style="animation-delay:'+(i*.12)+'s"><circle cx="'+f[0]+'" cy="'+f[1]+'" r="12" fill="'+f[2]+'"/><circle cx="'+(f[0]-4)+'" cy="'+(f[1]-4)+'" r="3" fill="#fff" opacity=".35"/></g>').join('')+'</g><text x="150" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#7A3A10" font-family="Be Vietnam Pro">Tết Đoan Ngọ · 5/5 âm</text></svg>',
comruou:V()+'<g transform="translate(150 140)"><path d="M-70-30h140c0 30-30 50-70 50s-70-20-70-50z" fill="#fff" stroke="#5B73C9" stroke-width="4"/><path d="M-60-30h120" stroke="#5B73C9" stroke-width="3"/>'+Array.from({length:14},(_,i)=>'<ellipse cx="'+(-54+i*8.3)+'" cy="'+(-34-(i%3)*3)+'" rx="5" ry="3.5" fill="#F3E6C4"/>').join('')+'</g><g class="khoi"><path d="M120 88q-8-12 0-22t0-22M150 84q-8-12 0-22t0-22M180 88q-8-12 0-22t0-22" stroke="#E8D9C5" stroke-width="3" fill="none"/></g></svg>',
hoahong:V()+'<g class="moc" style="transform-origin:150px 168px;transform-box:view-box"><path d="M150 168V80" stroke="#3E8E4A" stroke-width="5"/><path d="M150 130q-24-6-30-20 20-2 30 12zM150 112q22-8 28-22-20 0-28 14z" fill="#4FB286"/></g><g class="no" style="transform-origin:150px 66px;transform-box:view-box;animation-delay:.8s"><circle cx="150" cy="66" r="30" fill="#C0392B"/><path d="M150 66c-16-4-16-22 0-24 16 2 16 20 0 24zM150 66c-20 6-24-12-18-20M150 66c20 6 24-12 18-20" stroke="#8E1F16" stroke-width="3" fill="none"/></g><text x="150" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#8E1F16" font-family="Be Vietnam Pro">Bông hồng cài áo</text></svg>',
sen:V()+'<path d="M0 150q40-10 80 0t80 0 80 0 60 0V170H0z" fill="#9FD3E8"/><g class="no" style="transform-origin:150px 140px;transform-box:view-box">'+[-60,-30,0,30,60].map((a,i)=>'<ellipse cx="150" cy="104" rx="15" ry="38" fill="'+(i%2?'#F48FB1':'#F7A6C0')+'" transform="rotate('+a+' 150 140)"/>').join('')+'<circle cx="150" cy="132" r="10" fill="#F2C14E"/></g><g class="troi"><g transform="translate(60 146)"><path d="M-12 0h24l-4-14h-16z" fill="#F2C14E"/><path d="M0-14c4-6 4-9 0-12-4 3-4 6 0 12z" fill="#F7A33D"/></g></g><g class="troi" style="animation-delay:1s"><g transform="translate(244 148)"><path d="M-12 0h24l-4-14h-16z" fill="#F2C14E"/><path d="M0-14c4-6 4-9 0-12-4 3-4 6 0 12z" fill="#F7A33D"/></g></g></svg>',
dendongsao:V()+'<circle cx="240" cy="44" r="26" fill="#FFE9A8"/><path d="M60 10 150 50" stroke="#8B5E3C" stroke-width="2"/><g class="quay" style="transform-origin:150px 96px;transform-box:view-box;animation-duration:6s"><path d="M150 46 162 82 200 82 170 104 181 140 150 118 119 140 130 104 100 82 138 82z" fill="#E5372A" stroke="#F2C14E" stroke-width="4"/></g><circle cx="150" cy="96" r="8" fill="#F2C14E"/></svg>',
banhtrungthu:V()+'<g class="moc" style="transform-origin:236px 50px;transform-box:view-box"><circle cx="236" cy="50" r="30" fill="#FFE9A8"/></g><g transform="translate(130 126)"><g class="nay"><circle r="40" fill="#D9A85A"/><circle r="31" fill="none" stroke="#B7853A" stroke-width="3"/>'+Array.from({length:12},(_,i)=>'<circle r="4" fill="#B7853A" transform="rotate('+i*30+') translate(0 -36)"/>').join('')+'<text y="6" text-anchor="middle" font-size="18" fill="#8B5E3C" font-weight="700">福</text></g></g><g class="lac" style="transform-origin:236px 90px;transform-box:view-box"><path d="M236 90v20" stroke="#8B5E3C" stroke-width="2"/><ellipse cx="236" cy="128" rx="16" ry="20" fill="#E5372A"/><path d="M226 112h20M226 144h20" stroke="#F2C14E" stroke-width="3"/></g></svg>',
thuyen:V()+'<path d="M0 132q25-10 50 0t50 0 50 0 50 0 50 0 50 0V170H0z" fill="#9FD3E8"/><g class="troi" style="animation-duration:3s"><path d="M80 126h150l-24 22h-104z" fill="#A86F45"/>'+at(184,128,.7,nguoi({ao:'#5B73C9',tay:'cam',item:'<path d="M22-58 38 10" stroke="#6B4226" stroke-width="4"/>'}))+at(124,128,.6,nguoi({ao:'#F2C14E',toc:'dai'}))+'</g><text x="150" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#1E4E8C" font-family="Be Vietnam Pro">Cảm ơn người lái đò</text></svg>',
sachbut:V()+'<g transform="translate(150 120)"><path d="M0-50c-30-10-60-10-80 0v80c20-10 50-10 80 0z" fill="#FFFBF5" stroke="#C9B49E" stroke-width="3"/><path d="M0-50c30-10 60-10 80 0v80c-20-10-50-10-80 0z" fill="#FFFBF5" stroke="#C9B49E" stroke-width="3"/><path d="M-66-30h50M-66-16h50M-66-2h40M14-30h50M14-16h50" stroke="#C9B49E" stroke-width="3"/></g><g class="but"><rect x="200" y="40" width="9" height="74" rx="3" fill="#5B73C9" transform="rotate(32 204 77)"/></g><g class="nay" style="animation-delay:.6s"><circle cx="96" cy="58" r="14" fill="#E5372A"/><path d="M96 44q4-8 10-8" stroke="#4FB286" stroke-width="3" fill="none"/></g>'+'<text x="150" y="30" text-anchor="middle" font-size="16" font-weight="800" fill="#5A3B2C" font-family="Be Vietnam Pro" class="nay">Tri ân thầy cô</text></svg>',
nonla:V()+'<path d="M30 20h240" stroke="#8B5E3C" stroke-width="2"/>'+[[60,'#E5372A'],[110,'#F2C14E'],[190,'#4FB286'],[240,'#E86F5A']].map((l,i)=>'<g class="lac" style="transform-origin:'+l[0]+'px 20px;transform-box:view-box;animation-delay:'+(i*.3)+'s"><path d="M'+l[0]+' 20v14" stroke="#8B5E3C"/><ellipse cx="'+l[0]+'" cy="48" rx="13" ry="15" fill="'+l[1]+'"/></g>').join('')+at(150,168,1.15,nguoi({ao:'#8FC1E3',aodai:true,toc:'dai',tay:'xuong',item:'<path d="M-30-92h60L0-118z" fill="#E9C46A" stroke="#B7853A" stroke-width="1.5"/>'}))+'</svg>',
thong:V()+'<path d="M150 14 228 140H72z" fill="#2F8F5B"/><path d="M150 44 212 132H88z" fill="#3AA46A"/><rect x="140" y="140" width="20" height="26" fill="#8B5E3C"/><g class="quay" style="transform-origin:150px 16px;transform-box:view-box;animation-duration:5s"><path d="M150 2l5 10 11 1-8 8 2 11-10-6-10 6 2-11-8-8 11-1z" fill="#F2C14E"/></g>'+[[130,80,'#E5372A'],[172,100,'#F2C14E'],[116,120,'#5B73C9'],[186,126,'#E86FA0'],[152,110,'#fff'],[160,64,'#F7A04B'],[138,100,'#4FB286'],[100,132,'#F2C14E']].map((l,i)=>'<circle class="nhay" style="animation-delay:'+(i%3)*.3+'s" cx="'+l[0]+'" cy="'+l[1]+'" r="5" fill="'+l[2]+'"/>').join('')+'<g transform="translate(230 150)">'+qua('#E5372A','#F2C14E')+'</g>'+tuyet()+'</svg>',
nguoituyet:V()+'<rect y="150" width="300" height="20" fill="#F1F6FA"/><g class="nhun"><path d="M112 112 74 92M188 112l38-22" stroke="#6B4226" stroke-width="5" stroke-linecap="round"/><path d="M74 92l-10-4M74 92l-6 8M226 90l8-8M226 90l10 2" stroke="#6B4226" stroke-width="3" stroke-linecap="round"/><circle cx="150" cy="128" r="40" fill="#fff" stroke="#DCE6EE" stroke-width="2"/><circle cx="150" cy="70" r="27" fill="#fff" stroke="#DCE6EE" stroke-width="2"/><circle cx="150" cy="114" r="4" fill="#3E2216"/><circle cx="150" cy="130" r="4" fill="#3E2216"/><circle cx="150" cy="146" r="4" fill="#3E2216"/><circle cx="141" cy="66" r="3" fill="#3B2418"/><circle cx="159" cy="66" r="3" fill="#3B2418"/><path d="M150 74l18 5-18 3z" fill="#F7A04B"/><path d="M140 82q10 6 20 0" stroke="#3B2418" stroke-width="2" fill="none"/><path d="M122 92h56v10h-56z" fill="#E5372A"/><path d="M168 98v20h10v-20z" fill="#E5372A"/><path d="M128 48h44l-6-26h-32z" fill="#3E2216"/><rect x="124" y="44" width="52" height="7" rx="3" fill="#3E2216"/></g>'+tuyet()+'</svg>',
/* ===== Tết ===== */
de:V()+dao(40,150,1.1)+dao(262,150,1)+bum(70,34,'#F2C14E',.2)+bum(230,30,'#E5372A',.7)+bum(150,20,'#4FB286',1.2)+bum(110,56,'#E86FA0',1.7)+bum(196,58,'#5B73C9',2.1)+kimtuyen(20,.4)+'<g class="chay"><g transform="translate(150 110)"><path class="duoi" d="M-46-6c-10-6-14-16-8-22 4 6 8 10 12 12z" fill="#FFFDF8" stroke="#E6D3BC" stroke-width="2"/><ellipse rx="46" ry="30" fill="#FFFDF8" stroke="#E6D3BC" stroke-width="2"/>'+[[-30,-16],[-12,-24],[8,-24],[26,-16],[-38,2],[38,2],[-24,14],[0,18],[24,14]].map(p=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="14" fill="#FFFDF8" stroke="#E6D3BC" stroke-width="2"/>').join('')+'<ellipse rx="40" ry="24" fill="#FFFDF8"/>'+[[-20,-6],[0,-10],[20,-4],[-8,8],[14,10]].map(p=>'<path d="M'+(p[0]-5)+' '+p[1]+'q5-6 10 0" stroke="#EADBC6" stroke-width="2" fill="none"/>').join('')+'<g class="chan"><rect x="-30" y="22" width="8" height="28" rx="4" fill="#6B4A36"/><rect x="-12" y="22" width="8" height="28" rx="4" fill="#6B4A36"/><rect x="10" y="22" width="8" height="28" rx="4" fill="#6B4A36"/><rect x="26" y="22" width="8" height="28" rx="4" fill="#6B4A36"/></g><g transform="translate(50 -26)"><ellipse rx="20" ry="24" fill="#FFF4E4" stroke="#E6D3BC" stroke-width="2"/><path d="M-12-18c-14-6-20 4-14 14M12-18c14-6 20 4 14 14" stroke="#C98F68" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="-22" cy="-2" rx="9" ry="4" fill="#F3D9C0" transform="rotate(-20 -22 -2)"/><ellipse cx="22" cy="-2" rx="9" ry="4" fill="#F3D9C0" transform="rotate(20 22 -2)"/><circle cx="-7" cy="-4" r="3.4" fill="#3B2418"/><circle cx="7" cy="-4" r="3.4" fill="#3B2418"/><circle cx="-6" cy="-5" r="1" fill="#fff"/><circle cx="8" cy="-5" r="1" fill="#fff"/><circle cx="-12" cy="6" r="3" fill="#F7A6C0" opacity=".7"/><circle cx="12" cy="6" r="3" fill="#F7A6C0" opacity=".7"/><ellipse cy="10" rx="8" ry="5" fill="#F5B5B5"/><path d="M0 22q-4 10 0 14 4-4 0-14" fill="#E9DCC9"/></g></g></g></svg>',
giadinh:V()+dao(34,146,1.05)+dao(268,146,.95)+'<g transform="translate(150 20)"><path d="M-14 0h28v14h-28z" fill="#D62C1F"/><path d="M0 14v8" stroke="#F2C14E" stroke-width="2"/><path d="M-8 22h16l-3 10h-10z" fill="#F2C14E"/></g><rect x="68" y="134" width="164" height="10" rx="5" fill="#8B5E3C"/><g transform="translate(150 132)"><rect x="-22" y="-30" width="44" height="30" rx="3" fill="#3E8E4A"/><path d="M-22-15h44M0-30v30" stroke="#F2E2B8" stroke-width="3"/></g><g class="khoi"><path d="M142 96q-6-10 0-18t0-18M158 96q-6-10 0-18t0-18" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/></g><g transform="translate(190 128)"><ellipse rx="16" ry="5" fill="#fff"/><circle cx="-6" cy="-6" r="5" fill="#F7A04B"/><circle cx="5" cy="-7" r="5" fill="#E5372A"/></g>'+[[92,'#D62C1F',1,'dai'],[118,'#F2C14E',.75,'buoi'],[206,'#4FB286',.85,'ngan'],[230,'#E86FA0',1,'dai']].map((p,i)=>'<g class="gat" style="transform-origin:'+p[0]+'px 168px;transform-box:view-box;animation-delay:'+(i%2)*.5+'s">'+at(p[0],168,.78*p[2]+.12,nguoi({ao:p[1],aodai:true,toc:p[3],tay:'xuong'}))+'</g>').join('')+bum(70,30,'#F2C14E',1.2)+bum(234,28,'#E5372A',1.7)+'</svg>'};
return{s:n=>S[n]||''}})();

function fireworks(){let h='';const cols=['#F2C14E','#E5372A','#4FB286','#5B73C9','#F7A04B','#E86FA0'];for(let k=0;k<5;k++){const cx=10+Math.random()*80,cy=10+Math.random()*50;for(let i=0;i<14;i++){const an=i/14*Math.PI*2;h+='<i class="fw" style="left:'+cx+'%;top:'+cy+'%;background:'+cols[(i+k)%6]+';--dx:'+Math.round(Math.cos(an)*80)+'px;--dy:'+Math.round(Math.sin(an)*80)+'px;animation-delay:'+(k*.3)+'s"></i>'}}return h}
const BAO='<svg viewBox="0 0 60 80" width="70" aria-hidden="true"><rect x="4" y="4" width="52" height="72" rx="8" fill="#D62C1F"/><path d="M4 22q26 18 52 0" fill="#B5221A"/><circle cx="30" cy="36" r="10" fill="#F2C14E"/><text x="30" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#B5221A">福</text></svg>';

/* ===== Quẻ đầu năm TỰ ĐỘNG theo từng năm âm lịch =====
   Mỗi năm tự tính: can chi, mệnh (nạp âm) của năm; quan hệ tuổi (con giáp) của từng người với năm
   (năm tuổi, tam hợp, lục hợp, xung, hại, tứ hành xung, bình), quan hệ ngũ hành mệnh người ↔ mệnh năm,
   thần số học năm cá nhân. Lời quẻ chọn từ kho câu theo mức (Đại cát · Cát · Bình · Cẩn trọng),
   cố định cho mỗi người trong một năm (mở lại vẫn ra đúng quẻ đó), sang năm tự đổi.
   Viết theo hướng tốt nhưng có lời khuyên thật, không tung hô. Chỉ để vui đầu năm. */
const QUE_TD=(()=>{
const CAN=['Giáp','Ất','Bính','Đinh','Mậu','Kỷ','Canh','Tân','Nhâm','Quý'];
const CHI=['Tý','Sửu','Dần','Mão','Thìn','Tỵ','Ngọ','Mùi','Thân','Dậu','Tuất','Hợi'];
const CON={'Tý':'Chuột','Sửu':'Trâu','Dần':'Hổ','Mão':'Mèo','Thìn':'Rồng','Tỵ':'Rắn','Ngọ':'Ngựa','Mùi':'Dê','Thân':'Khỉ','Dậu':'Gà','Tuất':'Chó','Hợi':'Lợn'};
const NAPAM=['Hải Trung Kim','Lư Trung Hỏa','Đại Lâm Mộc','Lộ Bàng Thổ','Kiếm Phong Kim','Sơn Đầu Hỏa','Giản Hạ Thủy','Thành Đầu Thổ','Bạch Lạp Kim','Dương Liễu Mộc',
 'Tuyền Trung Thủy','Ốc Thượng Thổ','Tích Lịch Hỏa','Tùng Bách Mộc','Trường Lưu Thủy','Sa Trung Kim','Sơn Hạ Hỏa','Bình Địa Mộc','Bích Thượng Thổ','Kim Bạch Kim',
 'Phú Đăng Hỏa','Thiên Hà Thủy','Đại Trạch Thổ','Thoa Xuyến Kim','Tang Đố Mộc','Đại Khê Thủy','Sa Trung Thổ','Thiên Thượng Hỏa','Thạch Lựu Mộc','Đại Hải Thủy'];
const SINH={Kim:'Thủy',Thủy:'Mộc',Mộc:'Hỏa',Hỏa:'Thổ',Thổ:'Kim'}, KHAC={Kim:'Mộc',Mộc:'Thổ',Thổ:'Thủy',Thủy:'Hỏa',Hỏa:'Kim'};
const LUC_HOP=[[0,1],[2,11],[3,10],[4,9],[5,8],[6,7]], LUC_HAI=[[0,7],[1,6],[2,5],[3,4],[8,11],[9,10]];
const cap=(ds,a,b)=>ds.some(([x,y])=>(x===a&&y===b)||(x===b&&y===a));

function namAm(y){const i=((y-4)%60+60)%60,mang=NAPAM[Math.floor(i/2)];return {nam:y,i,can:CAN[i%10],chi:CHI[i%12],mang,hanh:mang.split(' ').pop()}}

/* Quan hệ con giáp người ↔ năm */
function quanHeChi(cn,cy){
  const a=CHI.indexOf(cn),b=CHI.indexOf(cy),d=(a-b+12)%12;
  if(d===0)return 'tuoi';
  if(d===6)return 'xung';
  if(d===4||d===8)return 'tamhop';
  if(cap(LUC_HOP,a,b))return 'luchop';
  if(cap(LUC_HAI,a,b))return 'hai';
  if(d===3||d===9)return 'tuxung';
  return 'binh';
}
/* Quan hệ ngũ hành mệnh người ↔ mệnh năm */
function quanHeHanh(hn,hy){
  if(hn===hy)return 'hoa';
  if(SINH[hy]===hn)return 'duocsinh';   // năm sinh mình
  if(SINH[hn]===hy)return 'sinhra';     // mình sinh năm
  if(KHAC[hn]===hy)return 'khacnam';    // mình khắc năm
  return 'bikhac';                       // năm khắc mình
}
const DIEM_CHI={tamhop:3,luchop:3,binh:1,tuxung:0,hai:-1,tuoi:-1,xung:-2};
const DIEM_HANH={duocsinh:2,hoa:1,sinhra:0,khacnam:0,bikhac:-1};
function muc(qc,qh){const s=DIEM_CHI[qc]+DIEM_HANH[qh];return s>=4?'daicat':s>=2?'cat':s>=0?'binh':'thantrong'}

const LOI_CHI={
 tuoi:(n,y)=>`Năm ${y.chi} là năm tuổi của người tuổi ${n.chi}: dễ có thay đổi lớn. Giữ nhịp quen, việc lớn bàn kỹ trước khi làm là năm sẽ thành "đổi vận tốt".`,
 xung:(n,y)=>`Tuổi ${n.chi} xung với năm ${y.chi}: năm nhiều chuyển động. Thay đổi đúng lúc lại thành cơ hội, chỉ cần cẩn thận đi lại và giữ bình tĩnh.`,
 tamhop:(n,y)=>`Tuổi ${n.chi} tam hợp với năm ${y.chi}: năm thuận, dễ gặp người giúp. Đừng chủ quan, chăm chỉ đều tay là lộc đến.`,
 luchop:(n,y)=>`Tuổi ${n.chi} lục hợp với năm ${y.chi}: năm êm, hợp làm nhóm và giữ các mối quan hệ tốt.`,
 hai:(n,y)=>`Năm ${y.chi} có chút "hại" nhẹ với tuổi ${n.chi}: dễ gặp chuyện thị phi nhỏ. Nói ít, làm chắc là qua.`,
 tuxung:(n,y)=>`Tuổi ${n.chi} hơi "động" với năm ${y.chi}: có lúc bận rộn, xoay xở nhiều. Sắp việc trước một chút là nhẹ hẳn.`,
 binh:(n,y)=>`Năm ${y.chi} khá yên với tuổi ${n.chi}: không có biến lớn, hợp làm đều tay và tích lũy.`
};
const LOI_HANH={
 hoa:(hn,hy)=>`Mệnh ${hn} gặp năm ${hy}: bình hòa, cùng nhịp với năm. Hợp giữ việc quen và làm đều tay.`,
 duocsinh:(hn,hy)=>`Mệnh ${hn} gặp năm ${hy}: được năm "sinh" (${hy} dưỡng ${hn}). Dễ được nâng đỡ, hợp học thêm và phát triển.`,
 sinhra:(hn,hy)=>`Mệnh ${hn} gặp năm ${hy}: mình "sinh" cho năm (${hn} sinh ${hy}). Hay phải cho đi công sức, đổi lại được quý mến và tin cậy.`,
 khacnam:(hn,hy)=>`Mệnh ${hn} gặp năm ${hy}: mình "khắc" năm (${hn} chế ${hy}). Làm chủ được việc nhưng vất vả hơn, nên chia việc cho đồng đội.`,
 bikhac:(hn,hy)=>`Mệnh ${hn} gặp năm ${hy}: năm "khắc" mình (${hy} chế ${hn}). Có lúc áp lực, nên nghỉ ngơi đủ và đừng ôm việc một mình.`
};
/* Kho lời quẻ theo mức. {con} = con vật năm tuổi của người đó, {conNam} = con vật của năm */
const KHO={
daicat:{ten:['Quẻ Đại Cát · Hoa Nở Đón Xuân','Quẻ Đại Cát · Thuyền Xuôi Gió Thuận','Quẻ Thượng Cát · Đèn Sáng Đường Xa','Quẻ Đại An · Phúc Đến Cửa Nhà','Quẻ Đại Cát · {con} Vàng Gặp Hội'],
 cv:['Năm thuận, làm nhóm rất hợp. Đồng đội tốt chính là lộc lớn.','Được tin giao việc mới sớm. Chăm chỉ ba tháng đầu năm thì cả năm nhẹ nhàng.','Gặp quý nhân ở chỗ làm. Đừng ngại hỏi, càng hỏi càng giỏi.','Mục tiêu rõ thì đi nhanh. Giữa năm có cơ hội học thêm, nên nắm lấy.','Được ghi nhận vì chăm chỉ, cuối năm có thể được thưởng.'],
 tc:['Có người âm thầm quý mến. Mở lòng thêm một chút sẽ thấy điều bất ngờ.','Tình cảm ấm dần theo năm, hợp những kế hoạch chung.','Duyên lành, người thương chân thành.','Tình cảm bền vì cả hai cùng cố gắng.'],
 gd:['Nhà có người đi xa trở về, sum họp vui vẻ.','Bố mẹ khỏe, nhà cửa yên.','Việc lớn trong nhà được giải quyết êm đẹp.','Gia đình đoàn tụ nhiều dịp.']},
cat:{ten:['Quẻ Cát Tường · Mai Nở Đầu Xuân','Quẻ Trung Cát · Cầu Mới Qua Sông','Quẻ Tiểu Cát · Đèn Nhỏ Sáng Lâu','Quẻ Cát · Suối Trong Đầu Hạ','Quẻ Cát · {con} Nhỏ Học Nghề'],
 cv:['Học thêm một việc mới ở chỗ làm sẽ có ích về sau.','Có người tin giao thêm việc vào giữa năm. Nhận việc vừa sức, làm cho tròn.','Tiền bạc ổn, chi tiêu có kế hoạch thì cuối năm dư dả.','Xoay xở giỏi, xử lý tình huống khó rất ổn.','Chu đáo, đúng giờ nên được tin tưởng giao việc quan trọng.'],
 tc:['Duyên đến khi bạn bớt nghĩ ngợi.','Tình cảm nhẹ nhàng, ít sóng gió.','Vui vẻ nhưng nhớ giữ lời hứa.','Cười nhiều thì duyên càng đẹp.'],
 gd:['Anh chị em hỗ trợ nhau, có việc nhà được giải quyết êm.','Có dịp đi chơi xa cùng gia đình.','Tiết kiệm được một khoản cho gia đình.','Gia đình vui khi bạn về đều.']},
binh:{ten:['Quẻ Bình An · Vườn Nhỏ Ra Hoa','Quẻ Trung Bình · Nước Chảy Đá Mòn','Quẻ Bình Ổn · Đất Lành Chim Đậu','Quẻ Thượng Bình · Rừng Xanh Gió Mát','Quẻ Bình An · Đường Quen Bước Vững'],
 cv:['Việc không nhanh nhưng đều. Ghi chép cẩn thận, tránh tranh luận khi đang vội.','Năm tích lũy, làm tốt việc nhỏ sẽ thành việc lớn.','Năm làm đều tay, tích lũy kỹ năng. Cuối năm nhìn lại sẽ thấy mình tiến xa.','Thử việc mới ở mức vừa phải, đừng ôm nhiều cùng lúc.'],
 tc:['Tình cảm cần lắng nghe hơn là phân bua. Một tin nhắn hỏi han đúng lúc giữ được nhiều điều.','Người thương cần bạn dành thời gian hơn là quà.','Tình cảm yên ả, hợp những buổi hẹn giản dị.','Tình cảm rõ ràng, chân thành.'],
 gd:['Gia đình bình yên, có dịp giúp đỡ người thân một việc nhỏ.','Nhà cửa ổn, nhớ gọi điện về nhà nhiều hơn.','Để ý giấc ngủ và sức khỏe của chính mình.','Bữa cơm tối đông vui, nhà thêm tiếng cười.']},
thantrong:{ten:['Quẻ Biến Cát · Đổi Gió Sang Mùa','Quẻ Trung Bình · Giữ Cửa Giữ Lời','Quẻ Bình Cát · Mây Tan Trời Sáng','Quẻ Biến Cát · Qua Đèo Thấy Biển'],
 cv:['Có thay đổi về ca làm hoặc vị trí. Thay đổi này giúp bạn học thêm, đừng ngại.','Nửa đầu năm vất vả, nửa sau nhẹ hẳn. Kiên nhẫn là chìa khóa.','Dễ hiểu lầm trong lời nói. Nhắn rõ ràng, giữ đúng hẹn là yên.','Việc lớn nên bàn kỹ với quản lý trước khi làm. Chậm mà chắc.'],
 tc:['Tình cảm có lúc chòng chành, nhưng qua được là bền hơn.','Tình cảm cần tin tưởng. Hỏi thẳng thay vì đoán.','Đừng quyết định lúc đang buồn. Ngủ một giấc rồi hãy nói.'],
 gd:['Đi lại nhiều, nhớ cẩn thận xe cộ. Gia đình luôn là chỗ dựa.','Gia đình là chỗ dựa vững nhất năm nay.','Gia đình ủng hộ bạn hết lòng.']}
};
/* Thần số học: số chủ đạo (giữ 11, 22) và năm cá nhân của năm đang xem */
const rut=(n,giu)=>{while(n>9&&!(giu&&(n===11||n===22)))n=String(n).split('').reduce((a,b)=>a+ +b,0);return n};
const soChuDao=(d,m,y)=>{let n=(''+d+m+y).split('').reduce((a,b)=>a+ +b,0);while(n>11&&n!==22)n=String(n).split('').reduce((a,b)=>a+ +b,0);return n};
const namCaNhan=(d,m,nam)=>rut((''+d+m+nam).split('').reduce((a,b)=>a+ +b,0),false);
/* Số ngẫu nhiên cố định theo (người, năm): mở lại vẫn ra đúng quẻ, sang năm đổi */
function hat(s){let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return ()=>{h^=h<<13;h^=h>>>17;h^=h<<5;return ((h>>>0)%100000)/100000}}
const lay=(r,a)=>a[Math.floor(r()*a.length)];

/* tuoiAm(d,m,y, toSolar): tuổi âm theo ngày sinh (sinh trước mùng 1 Tết thì tính năm trước). toSolar = AL.toSolar của app */
function tuoiAm(d,m,y,toSolar){const t=toSolar?toSolar(1,1,y,0):null;const truoc=!!t&&(m<t[1]||(m===t[1]&&d<t[0]));const N=namAm(truoc?y-1:y);return Object.assign(N,{truocTet:truoc})}

/* Quẻ của 1 người cho năm âm lịch `nam`. ngaySinh: 'yyyy-mm-dd'. khoa: mã nhân viên (để quẻ cố định theo người) */
function que(ngaySinh,nam,khoa,toSolar){
  const [y,m,d]=String(ngaySinh).split('-').map(Number);
  const N=tuoiAm(d,m,y,toSolar),Y=namAm(nam);
  const qc=quanHeChi(N.chi,Y.chi),qh=quanHeHanh(N.hanh,Y.hanh),mc=muc(qc,qh),K=KHO[mc];
  const r=hat((khoa||ngaySinh)+'|'+nam),thay=s=>s.replace('{con}',CON[N.chi]).replace('{conNam}',CON[Y.chi]);
  const scd=soChuDao(d,m,y),ncn=namCaNhan(d,m,nam);
  return {nam:Y,nguoi:N,quanHe:qc,hanh:qh,muc:mc,
    ten:thay(lay(r,K.ten)),gioi:LOI_CHI[qc](N,Y),loiHanh:LOI_HANH[qh](N.hanh,Y.hanh),
    cv:lay(r,K.cv),tc:lay(r,K.tc),gd:lay(r,K.gd),soChuDao:scd,namCaNhan:ncn};
}
return {namAm,quanHeChi,quanHeHanh,que,tuoiAm,soChuDao,namCaNhan,CON};
})();

/* Năm âm lịch đang mừng (Tết diễn ra trong năm dương này) và chữ can chi của năm, tự đổi mỗi năm */
const NAM=()=>+D.homNay.slice(0,4), CANCHI=n=>{const y=QUE_TD.namAm(n);return y.can+' '+y.chi};
const hoa=s=>s?s[0].toUpperCase()+s.slice(1):s;
const NAU_SO=v=>'<b style="color:#8B4D32">'+v+'</b>';   // số chủ đạo, năm cá nhân, năm: in đậm màu nâu
/* Thay chữ năm cố định của bộ lời chúc chung (viết cho 2027) bằng năm hiện tại */
const doiNam=s=>String(s).replace(/Đinh Mùi/g,CANCHI(NAM())).replace(/2027/g,String(NAM()));
const canhNam=html=>{const s=String(NAM());let i=0;return html.replace(/>(\d)<\/text>/g,m=>'>'+(s[i++]||'')+'</text>')};
/* Sửa lỗi bản chung: tổng 10 bị rút thành 1 (không có trong bảng số chủ đạo 2–11, 22) */
QUE.soChuDao=(d,m,y)=>{let n=(''+d+m+y).split('').reduce((a,b)=>a+ +b,0);while(n>11&&n!==22)n=String(n).split('').reduce((a,b)=>a+ +b,0);return n<2?10:n};
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ngau=a=>a[Math.floor(Math.random()*a.length)];
const VAI=['shipper','quan_ly'],VAI_LE=['lanh_dao','ke_toan'];   // lãnh đạo, kế toán: chỉ lời chúc ngày lễ và Tết (không sinh nhật, bao, quẻ)
const chiLe=()=>VAI_LE.indexOf((D.nv||{}).vaiTro)>=0;
let hang=[],xemThu=false,dangMoBao=false;
const khoa=k=>'jship_chuc_'+D.homNay+'_'+k;
function leNgay(L,y){if(L.am){const r=AL.toSolar(L.am[0],L.am[1],y,0);return r[0]+'/'+r[1]}return L.d}
function ten(){return String((D.nv||{}).ten||'').trim().split(/\s+/).pop()}
function nut(t,x,phu){return '<button type="button" class="fxBtn'+(phu?' phu':'')+'" data-fx="'+x+'">'+t+'</button>'}
function dong(){const o=document.getElementById('fxChuc');if(o)o.remove()}
function mo(html,trong){dong();const o=document.createElement('div');o.className='fx';o.id='fxChuc';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
  o.innerHTML=fireworks()+'<div class="fxc'+(trong?' trong':'')+'">'+html+'</div>';o.addEventListener('click',bam);document.body.appendChild(o)}
function tiep(){dong();const f=hang.shift();if(f)f()}
function bam(ev){const b=ev.target.closest('[data-fx]');if(!b)return;const x=b.dataset.fx;
  if(x==='tiep')tiep();else if(x==='bao')chonBao();else if(x==='chon')moBao(+b.dataset.i);else if(x==='que')que();else if(x==='hs')guiHS()}
/* ---- các màn ---- */
function sn(){const t=ten();mo(FX.s(ngau(['banhTang','banhTrai','nguoiBung']))+'<h2>Chúc mừng sinh nhật '+E(t)+'!</h2><p>'+E(ngau(ND.sn).replace(/\{t\}/g,t))+'</p>'+nut('Cảm ơn Jerry ❤','tiep'))}
function le(L){const c=ngau(L.s);let s=FX.s(c);if(c==='so2027')s=canhNam(s);mo(s+'<h2>'+E(doiNam(L.t))+'</h2><p>'+E(doiNam(L.c))+'</p>'+nut('Cảm ơn Jerry ❤','tiep'))}
function tet(){const coBao=!chiLe()&&(xemThu||(D.lixi&&D.lixi.mo));   // kế toán tắt hoặc đã qua mùng 10: không có bao, sang thẳng quẻ
  if(!coBao&&!xemThu)luu('jship_tet_'+NAM(),'1');
  mo(FX.s(ngau(['de','giadinh']))+'<div class="thoai">'+E(doiNam(ngau(ND.tetChuc)))+'</div><h2 style="color:#B3261E">Xuân '+E(CANCHI(NAM()))+' '+NAM()+'</h2>'+(chiLe()?nut('Cảm ơn Jerry ❤','tiep'):coBao?nut('Cảm ơn Jerry ❤','bao'):nsOk(D.nv.ngaySinh)?nut('Xem quẻ đầu năm ›','que'):nut('Cảm ơn Jerry ❤','tiep')))}
function chonBao(){mo('<h2 style="color:#FFE08A">Chọn một bao lì xì may mắn</h2><div class="bao">'+[0,1,2,3,4,5].map(i=>'<button type="button" data-fx="chon" data-i="'+i+'" aria-label="Bao lì xì '+(i+1)+'">'+BAO+'</button>').join('')+'</div><p class="lixi-note">Mỗi người chọn một bao. Đây là quà riêng của <b>bộ phận kế toán</b> dành tặng bạn, không tính vào bảng lương.</p>',true)}
function luoi(ds,chon,tt){const k=v=>(+v).toLocaleString('vi-VN')+'đ';return '<div class="baoKq">'+ds.map((v,j)=>'<div class="bk'+(j===chon?' chon':'')+'" style="--tre:'+(j===chon?150:900+j*140)+'ms"><div class="bkIn"><div class="bkMat">'+BAO+'</div><div class="bkSau">'+(v?'<b>'+k(Math.abs(v))+'</b><span>lì xì</span>':'<b>🌸</b><span>lời chúc</span>')+'</div></div>'+(j===chon?'<i>bao của bạn</i>':'')+'</div>').join('')+'</div>'}
/* "2027-02-06 08:10" → "08:10 mùng 1" (ngày âm), không đổi được thì giữ nguyên */
function lucBao(s){try{const m=String(s).match(/^(\d{4})-(\d{2})-(\d{2}) (\d{2}:\d{2})/);if(!m)return s;const t=AL.toSolar(1,1,+m[1],0),a=new Date(+m[1],+m[2]-1,+m[3]),b=new Date(t[2],t[1]-1,t[0]),n=Math.round((a-b)/864e5)+1;return n>=1&&n<=30?m[4]+' mùng '+n:m[4]+' '+(+m[3])+'/'+(+m[2])}catch(e){return s}}
function ketQua(r,chon){const tien=r.k==='tien';
  if(!xemThu)luu('jship_tet_'+D.homNay.slice(0,4),'1');
  const ds=Array.isArray(r.ds)&&r.ds.length===6?r.ds:null,c=ds?(r.cu&&r.chon!=null?+r.chon:chon):-1;
  mo('<h2>'+(tien?'May mắn quá!':'Lộc đầu năm')+'</h2>'+(ds?luoi(ds,c):'<div style="font-size:60px">🧧</div>')
    +'<p>'+(tien?'Bạn nhận được lì xì <b style="color:#B3261E;font-size:20px">'+(+r.v).toLocaleString('vi-VN')+'đ</b> từ bộ phận kế toán!':E(ngau(ND.bao.filter(b=>b.k!=='tien')).t))+'</p>'
    +(r.cu?'<p class="fxGhi">Bạn đã mở bao năm nay rồi, đây là kết quả lần trước.</p>':'')
    +(tien?'<p class="fxGhi">Kế toán đã có tên bạn trong danh sách nhận lì xì, sẽ chuyển quà cho bạn.</p>':'')
    +'<p class="fxGhi" style="opacity:.85">'+E((r.ten||D.nv.ten||'')+' · '+(r.ma||D.nv.ma||'')+(r.luc?' · '+lucBao(r.luc):''))+'</p>'
    +(xemThu?'<p class="fxGhi">Đang xem thử: kết quả này không ghi vào sổ lì xì.</p>':'')
    +(nsOk(D.nv.ngaySinh)?nut('Xem quẻ đầu năm ›','que'):nut('Đóng','tiep')))}
function moBao(i){if(dangMoBao)return;
  if(xemThu){const ds=[10000,10000,20000,20000,50000,0].sort(()=>Math.random()-.5);return ketQua(ds[i]?{k:'tien',v:ds[i],ds}:{k:'chuc',ds},i)}
  dangMoBao=true;mo('<div style="font-size:60px">🧧</div><h2>Đang mở bao…</h2>',true);
  google.script.run.withSuccessHandler(r=>{dangMoBao=false;ketQua(r||{k:'chuc'},i)})
    .withFailureHandler(e=>{dangMoBao=false;mo('<div style="font-size:60px">🧧</div><h2>Chưa mở được bao</h2><p>'+E(loiGon(e))+'</p><p class="fxGhi">Kiểm tra mạng rồi mở lại app, bao vẫn còn chờ bạn.</p>'+nut('Đóng','tiep'))})
    .lxMoBao(doc('jship_token'),i)}
function que(){const b=String(D.nv.ngaySinh||'').split('-').map(Number);if(b.length<3){tiep();return}
  const d=b[2],m=b[1],y=b[0],nam=NAM();let Q;
  {   // app tự viết quẻ theo can chi của năm và tuổi của từng người (từ 2027, chủ app chốt 28/12)
    const q=QUE_TD.que(D.nv.ngaySinh,nam,D.nv.ma,AL.toSolar);
    Q={ten:q.ten,can:q.nguoi.can,chi:q.nguoi.chi,namTuoi:q.nguoi.nam,mang:q.nguoi.mang,truocTet:q.nguoi.truocTet,y1:q.gioi+' '+q.loiHanh,cv:q.cv,tc:q.tc,gd:q.gd};
  }
  const scd=QUE.soChuDao(d,m,y),ncn=QUE_TD.namCaNhan(d,m,nam);
  mo('<div class="que"><h3>'+E(Q.ten)+'</h3><p style="text-align:center;margin:0 0 8px"><b>'+E(Q.can+' '+Q.chi)+' ('+Q.namTuoi+') · mệnh '+E(Q.mang)+'</b>'+(Q.truocTet?'<br><span style="font-size:12px;color:#7A6250">Sinh trước Tết nên tính tuổi năm '+Q.namTuoi+'</span>':'')+'</p><p>'+E(Q.y1)+'</p><p><b>Công việc:</b> '+E(Q.cv)+'</p><p><b>Tình cảm:</b> '+E(Q.tc)+'</p><p style="margin:0"><b>Gia đình:</b> '+E(Q.gd)+'</p>'
    +'<div class="so"><b>Thần số học</b><br>Số chủ đạo của bạn: '+NAU_SO(scd===22?'22/4':scd)+' · '+E(hoa(String(QUE.scd[scd]||'').replace(/^Số [0-9/]+: /,'')))+'<br>Năm '+NAU_SO(nam)+' là năm cá nhân số '+NAU_SO(ncn)+' của bạn · '+E(hoa(String(QUE.ncn[ncn]||'').replace(/^Năm cá nhân số \d+: /,'')))+'</div></div><p class="que-note">Quẻ chỉ để vui đầu năm.</p>'+nut('Nhận quẻ, bắt đầu năm mới ✨','tiep'))}
/* ---- bắt buộc ngày sinh + SĐT ---- */
function nsOk(x){if(!/^\d{4}-\d{2}-\d{2}$/.test(x||''))return false;const y=+x.slice(0,4);return y>=1950&&y<=+D.homNay.slice(0,4)-15}
function canHS(){const n=D.nv||{};return VAI.indexOf(n.vaiTro)>=0&&(!nsOk(n.ngaySinh)||!n.sdt)&&doc('jship_hsxong')!==String(n.ma)}
function moHS(){const n=D.nv,max=(+D.homNay.slice(0,4)-15)+'-12-31';
  mo('<div style="font-size:44px">🎂</div><h2>Cho Jerry biết thêm về bạn</h2><p>Điền <b>ngày sinh</b> và <b>số điện thoại</b> để Jerry chúc mừng sinh nhật và liên lạc khi cần. Chỉ điền một lần, muốn sửa sau này thì báo kế toán.</p>'
    +'<div class="fxForm">'+(nsOk(n.ngaySinh)?'':'<label>Ngày sinh<input id="hsNs" type="date" min="1950-01-01" max="'+max+'"></label>')
    +(n.sdt?'':'<label>Số điện thoại<input id="hsSdt" type="tel" inputmode="numeric" maxlength="11" placeholder="VD: 0912345678"></label>')
    +'<p id="hsLoi" class="fxLoi" role="alert"></p></div>'+nut('Lưu','hs'))}
function guiHS(){const ns=n=>document.getElementById(n),n=D.nv,v1=ns('hsNs')?ns('hsNs').value:'',v2=ns('hsSdt')?ns('hsSdt').value.replace(/\D/g,''):'',loi=t=>{ns('hsLoi').textContent=t};
  if(ns('hsNs')&&!/^\d{4}-\d{2}-\d{2}$/.test(v1))return loi('Chọn ngày sinh.');
  if(ns('hsSdt')&&!/^0\d{9}$/.test(v2))return loi('Số điện thoại cần đủ 10 số, bắt đầu bằng 0.');
  const b=document.querySelector('#fxChuc [data-fx="hs"]');b.disabled=true;b.textContent='Đang lưu…';
  google.script.run.withSuccessHandler(()=>{if(v1)n.ngaySinh=v1;if(v2)n.sdt=v2;luu('jship_hsxong',String(n.ma));try{luuD()}catch(e){}baoNhanh('✓ Đã lưu ngày sinh và số điện thoại');dong();batDau()})
    .withFailureHandler(e=>{b.disabled=false;b.textContent='Lưu';loi(loiGon(e))})
    .hsDienLanDau(doc('jship_token'),v1,v2)}
/* ---- tự mở khi vào app ---- */
function donCu(){try{const pre=(window.JSHIP_PRE||'')+'jship_chuc_',nay=pre+D.homNay;for(let i=localStorage.length-1;i>=0;i--){const k=localStorage.key(i);if(k&&k.indexOf(pre)===0&&k.indexOf(nay)!==0)localStorage.removeItem(k)}}catch(e){}}
function batDau(){
  if(!D||!D.nv||(VAI.indexOf(D.nv.vaiTro)<0&&!chiLe())||document.getElementById('fxChuc'))return;
  if(canHS())return moHS();
  xemThu=false;donCu();
  const h=D.homNay,y=+h.slice(0,4),m=+h.slice(5,7),d=+h.slice(8),ds=[],da=k=>doc(khoa(k));
  if(!chiLe()&&nsOk(D.nv.ngaySinh)&&D.nv.ngaySinh.slice(5)===h.slice(5)&&!da('sn'))ds.push(()=>{luu(khoa('sn'),'1');sn()});
  /* Tết âm lịch: hiện 1 lần/năm, vào lần mở app đầu tiên từ mùng 1 đến rằm tháng Giêng.
     Các dịp khác: chỉ đúng ngày, qua ngày là thôi. */
  const iso=a=>a[2]+'-'+String(a[1]).padStart(2,'0')+'-'+String(a[0]).padStart(2,'0'),t1=AL.toSolar(1,1,y,0),t15=AL.toSolar(15,1,y,0);
  if(t1&&h>=iso(t1)&&h<=iso(t15)&&!doc('jship_tet_'+y))ds.push(tet);
  const L=ND.le.find(x=>leNgay(x,y)===d+'/'+m);if(L&&!da('le'))ds.push(()=>{luu(khoa('le'),'1');le(L)});
  if(!ds.length)return;hang=ds.slice(1);ds[0]()}
/* xem thử (chỉ bản THỬ NGHIỆM): 'sn' | 'tet' | 'snle' | mã ngày lễ như '12-24' */
function thu(k){xemThu=true;const L=ND.le.find(x=>x.k===k);
  if(k==='sn')hang=[],sn();else if(k==='tet')hang=[],tet();else if(k==='snle'){hang=[()=>le(ND.le.find(x=>x.k==='1-1'))];sn()}else if(L){hang=[];le(L)}}
return {batDau,thu,AL,dsLe:()=>ND.le.map(x=>({k:x.k,d:x.d,t:x.t}))}})();

/* ===== KẾ TOÁN · CẤP MẬT KHẨU CHO NHÂN VIÊN (tab Quy định, thẻ Tài khoản & mật khẩu) ===== */
const CMK=(()=>{let mo=false,dang=false;
const VAI={shipper:'Shipper',quan_ly:'Quản lý',ke_toan:'Kế toán',lanh_dao:'Lãnh đạo'};
const TT={co:['Đã có','#2F6B3A','#E3F1E1'],chua:['Chưa có','#A3231A','#FBE3DF'],trung:['Trùng · cần cấp lại','#A3231A','#FBE3DF']};
const ds=()=>(D&&D.ld&&D.ld.tk)||[];
function dong1(x){const t=TT[x.tt]||TT.co,dam=x.tt!=='co';
  return `<div style="display:flex;align-items:center;gap:8px;border:1px solid #EADBC8;border-radius:12px;padding:8px 10px;background:#fff"><span style="flex:1;min-width:0"><b style="display:block;font-size:13.5px">${esc(x.ten)}</b><span style="font-size:11.5px;color:#7A6250">${esc(x.ma)} · ${VAI[x.vaiTro]||esc(x.vaiTro)}</span> <span style="font-size:11px;font-weight:700;color:${t[1]};background:${t[2]};border-radius:999px;padding:1px 8px;margin-left:2px;white-space:nowrap">${t[0]}</span></span><button type="button" onclick="CMK.hoi('${esc(x.ma)}')" style="min-height:36px;border-radius:10px;border:1.5px solid #3E2216;background:${dam?'#3E2216':'#fff'};color:${dam?'#FBF3E8':'#3E2216'};font:700 12.5px 'Be Vietnam Pro',system-ui,sans-serif;padding:0 12px;cursor:pointer;flex-shrink:0">Cấp mới</button></div>`}
function the(){const L=ds(),chua=L.filter(x=>x.tt==='chua').length,tr=L.filter(x=>x.tt==='trung').length;
  return `<div style="border-top:1px solid #F0E4D4;padding-top:10px"><button type="button" onclick="CMK.bat()" aria-expanded="${mo}" style="display:flex;align-items:center;gap:8px;width:100%;border:0;background:transparent;padding:0;font:inherit;color:#2B1A10;text-align:left;cursor:pointer"><span style="flex:1;min-width:0"><b style="display:block;font-size:14px">Cấp mật khẩu cho nhân viên</b><span style="font-size:11.5px;color:#7A6250">${L.length} người đang làm${chua?` · <b style="color:#A3231A">${chua} chưa có</b>`:''}${tr?` · <b style="color:#A3231A">${tr} trùng</b>`:''}</span></span><span aria-hidden="true" style="font-size:11px;color:#5C3A22;transform:rotate(${mo?180:0}deg)">▼</span></button>`
    +(mo?`<p style="margin:8px 0;font-size:12px;color:#7A6250;line-height:1.45">Bấm <b>Cấp mới</b> để tạo mật khẩu 6 số ngẫu nhiên, không trùng ai, rồi báo riêng cho người đó.</p><div style="display:flex;flex-direction:column;gap:8px">${L.length?L.map(dong1).join(''):'<div style="font-size:13px;color:#7A6250">Chưa có ai trong danh sách.</div>'}</div>`:'')+'</div>'}
const NUT="flex:1;min-height:46px;border-radius:13px;font:700 14px 'Be Vietnam Pro',system-ui,sans-serif;cursor:pointer;";
function hop(html){dong();const o=document.createElement('div');o.id='cmkHop';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
  o.style.cssText='position:fixed;inset:0;z-index:960;background:rgba(25,14,8,.55);display:flex;align-items:center;justify-content:center;padding:18px';
  o.innerHTML=`<div style="background:#FFFBF5;border-radius:22px;padding:22px 20px;width:100%;max-width:360px;text-align:center;color:#2B1A10;box-shadow:0 20px 50px rgba(0,0,0,.35)">${html}</div>`;
  o.addEventListener('click',e=>{if(e.target===o&&!dang)dong()});document.body.appendChild(o)}
function dong(){const o=document.getElementById('cmkHop');if(o)o.remove()}
function hoi(ma){const x=ds().find(y=>y.ma===ma);if(!x)return;
  hop(`<div style="font-size:40px">🔑</div><h2 style="margin:6px 0 8px;font-size:19px">Cấp mật khẩu mới cho ${esc(x.ten)}?</h2><p style="font-size:13.5px;line-height:1.55;color:#5C3A22;margin:0 0 16px">Mật khẩu cũ (nếu có) sẽ <b>hết dùng</b>, và bạn ấy bị <b>đăng xuất khỏi mọi máy</b> đang đăng nhập.</p><p id="cmkLoi" role="alert" style="color:#A3231A;font-size:13px;margin:0 0 8px;min-height:0"></p><div style="display:flex;gap:8px"><button type="button" onclick="CMK.dong()" style="${NUT}border:1.5px solid #D9C4A8;background:#fff;color:#5C3A22">Hủy</button><button type="button" id="cmkNut" onclick="CMK.cap('${esc(x.ma)}')" style="${NUT}border:0;background:#3E2216;color:#FBF3E8">Cấp mới</button></div>`)}
function cap(ma){if(dang)return;dang=true;const b=document.getElementById('cmkNut');if(b){b.disabled=true;b.textContent='Đang cấp…'}
  google.script.run.withSuccessHandler(r=>{dang=false;const x=ds().find(y=>y.ma===ma);if(x)x.tt='co';try{luuD()}catch(e){}ket(r)})
    .withFailureHandler(e=>{dang=false;if(b){b.disabled=false;b.textContent='Cấp mới'}const l=document.getElementById('cmkLoi');if(l)l.textContent=loiGon(e)})
    .ktCapMatKhau(doc('jship_token'),ma)}
function ket(r){if(r&&r.chuaCatTS)setTimeout(()=>{try{baoNhanh('Chưa cắt được Tuyến ship, vào Tuyến ship bấm Cắt giúp')}catch(e){}},1500);const pin=String(r.pin||'');
  hop(`<div style="font-size:40px">✅</div><h2 style="margin:6px 0 4px;font-size:19px">Mật khẩu mới của ${esc(r.ten)}</h2><div style="font:800 40px/1.2 'Be Vietnam Pro',system-ui,monospace;letter-spacing:6px;color:#3E2216;background:#FFF1DC;border:2px dashed #E8C77A;border-radius:16px;padding:12px 0;margin:12px 0">${esc(pin.slice(0,3)+' '+pin.slice(3))}</div><p style="font-size:13px;line-height:1.55;color:#8A4B10;background:#FFF1DC;border-radius:12px;padding:9px 12px;text-align:left;margin:0 0 14px">Báo <b>riêng</b> cho bạn ấy (nhắn Zalo riêng hoặc nói trực tiếp). Bạn ấy đăng nhập ở đúng vai của mình, sau đó có thể tự đổi. Mật khẩu cũng đã ghi vào cột PIN trong Google Sheet.</p><div style="display:flex;gap:8px"><button type="button" onclick="CMK.chep('${esc(pin)}')" style="${NUT}border:1.5px solid #D9C4A8;background:#fff;color:#5C3A22">Sao chép</button><button type="button" onclick="CMK.dong();veToi()" style="${NUT}border:0;background:#3E2216;color:#FBF3E8">Xong</button></div>`)}
function chep(t){const ok=()=>baoNhanh('Đã chép mật khẩu');try{navigator.clipboard.writeText(t).then(ok,()=>{throw 0})}catch(e){const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(x){}a.remove();ok()}}
return {the,bat(){mo=!mo;veToi()},hoi,cap,dong,chep}})();


/* ===== KẾ TOÁN · LÌ XÌ TẾT (tab Quy định, thẻ Tài khoản & mật khẩu) · theo bản Bán hàng 27/12 =====
   - Mục chỉ hiện từ 30 ngày trước Tết đến hết mùng 15. Nhân viên bốc từ mùng 1 đến hết mùng 10.
   - Bật/tắt; cách chia: Ngẫu nhiên theo suất · Ai cũng như nhau · Chỉ lời chúc. Máy chủ quyết định kết quả. */
const LXKT=(()=>{let S=null,dang=false,loi='';
const KIEU=[['suat','Ngẫu nhiên theo suất','6 bao: 5 bao tiền theo số suất + 1 bao lời chúc; hết suất thì bao tiền về mức tối thiểu'],['deu','Ai cũng như nhau','Mỗi người cùng một số tiền'],['chuc','Chỉ lời chúc','Không có tiền']];
const vnd=n=>(+n||0).toLocaleString('vi-VN')+'đ';
/* Giống máy chủ (chiaBao_): 5 bao tiền chia theo suất còn lại, mỗi mức còn suất ít nhất 1 bao */
function chia(ds,o){const c=ds.filter(x=>x.v>0&&x.con>0).sort((a,b)=>a.v-b.v);if(!c.length)return[];const tong=c.reduce((a,x)=>a+x.con,0);
  const n=c.map(x=>Math.min(x.con,Math.max(1,Math.round(o*x.con/tong))));const sum=()=>n.reduce((a,b)=>a+b,0);
  while(sum()>o){let k=-1;for(let i=c.length-1;i>=0;i--)if(n[i]>1){k=i;break}if(k<0)for(let i=c.length-1;i>=0;i--)if(n[i]>0){k=i;break}n[k]--}
  for(let v=0;sum()<o&&v<50;v++){let t=false;for(let i=0;i<c.length&&sum()<o;i++)if(n[i]<c[i].con){n[i]++;t=true}if(!t)break}
  const kq=[];c.forEach((x,i)=>{for(let j=0;j<n[i];j++)kq.push(x.v)});return kq}
function moTa(muc,daPhat,tt){const b=chia(muc.map(x=>({v:+x.v||0,con:Math.max(0,(+x.n||0)-((daPhat||{})[x.v]||0))})),5);if(tt)while(b.length<5)b.push(+tt);const dem={};b.forEach(v=>dem[v]=(dem[v]||0)+1);
  const kk=v=>v>=1000?(v/1000)+'k':vnd(v),cuc=Object.keys(dem).sort((a,b)=>a-b).map(v=>dem[v]+' bao '+kk(+v));return (cuc.length?cuc.join(' · ')+' · ':'')+(6-b.length)+' bao lời chúc'}
const iso=a=>a[2]+'-'+String(a[1]).padStart(2,'0')+'-'+String(a[0]).padStart(2,'0');
const cong=(s,n)=>{const d=new Date(s+'T12:00:00');d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)};
function mua(){try{const h=D.homNay,y=+h.slice(0,4);if(D.lixi&&D.lixi.thu){const n=D.lixi.nam||y+1;return {nam:n,thu:true}}for(const n of [y,y+1]){const t=LCHUC.AL.toSolar(1,1,n,0);if(!t)continue;const m1=iso(t);if(h>=cong(m1,-30)&&h<=cong(m1,14))return {nam:n,mung1:m1}}}catch(e){}return null}
function the(){const M=mua();if(!M)return '';
  return `<div style="border-top:1px solid #F0E4D4;padding-top:10px"><button type="button" onclick="LXKT.mo()" style="display:flex;align-items:center;gap:10px;width:100%;border:0;background:transparent;padding:0;font:inherit;color:#2B1A10;text-align:left;cursor:pointer"><span style="font-size:22px">🧧</span><span style="flex:1;min-width:0"><b style="display:block;font-size:14px">Lì xì Tết ${M.nam}</b><span style="font-size:12px;color:#7A6250">Bật/tắt bao lì xì, cách chia, số suất · nhân viên bốc mùng 1 → mùng 10</span></span><span style="font-size:18px;color:#7A6250">›</span></button></div>`}
function hop(html){let o=document.getElementById('lxktNen');if(!o){o=document.createElement('div');o.id='lxktNen';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
  o.style.cssText='position:fixed;inset:0;z-index:950;background:#F6EBDD;overflow:auto;-webkit-overflow-scrolling:touch';document.body.appendChild(o)}
  o.innerHTML=`<div style="max-width:480px;margin:0 auto;min-height:100%"><div style="position:sticky;top:0;z-index:2;background:#3E2216;color:#FBF3E8;padding:calc(12px + env(safe-area-inset-top)) 14px 12px;display:flex;align-items:center;gap:10px;font-weight:700;font-size:16px"><button type="button" onclick="LXKT.dong()" aria-label="Đóng" style="width:34px;height:34px;border-radius:10px;border:0;background:#52301F;color:#FBF3E8;font-size:20px;cursor:pointer">‹</button>Lì xì Tết</div><div style="padding:12px 12px 40px;display:flex;flex-direction:column;gap:10px">${html}</div></div>`}
function dong(){const o=document.getElementById('lxktNen');if(o)o.remove()}
const the2=(i)=>`<section class="card" style="gap:8px;padding:12px 13px">${i}</section>`;
const o=(id,v,w,ph)=>`<input id="${id}" inputmode="numeric" value="${v===''||v==null?'':esc(String(v))}" placeholder="${ph||''}" oninput="LXKT.go(this)" style="width:${w||96}px;min-height:38px;border:1px solid #D9C4A8;border-radius:10px;padding:0 9px;font:700 14px 'Be Vietnam Pro',system-ui;text-align:right;background:#fff;color:#2B1A10">`;
function ve(){if(!S){hop('<div style="padding:30px;text-align:center;color:#7A6250">Đang tải…</div>');return}
  if(!S.coLich){hop(the2('<b>Chưa tới mùa Tết</b><div style="font-size:12.5px;color:#7A6250">Mục này mở từ 30 ngày trước Tết.</div>'));return}
  const L=S.lich,dm=(s)=>{const p=s.split('-');return +p[2]+'/'+ +p[1]},daPhat=S.daPhat||{};
  const tongSuat=S.muc.reduce((a,x)=>a+(+x.n||0),0),tongTien=S.muc.reduce((a,x)=>a+(+x.v||0)*(+x.n||0),0),daChi=(S.daNhan||[]).reduce((a,x)=>a+x.tien,0);
  let h=the2(`<div style="display:flex;align-items:center;gap:10px"><div style="flex:1;min-width:0"><b style="font-size:15px">Bao lì xì Tết ${L.nam}</b><div style="font-size:12px;color:#7A6250;line-height:1.45;margin-top:2px">Nhân viên bốc từ <b>mùng 1</b> (${dm(L.mung1)}) đến hết <b>mùng 10</b> (${dm(L.hetBoc)}). Mỗi người 1 lần.</div></div>
    <button type="button" role="switch" aria-checked="${S.bat}" onclick="LXKT.bat()" style="flex:none;width:52px;height:30px;border-radius:15px;border:0;background:${S.bat?'#1F6B3F':'#CDBBA5'};position:relative;cursor:pointer"><span style="position:absolute;top:3px;${S.bat?'right':'left'}:3px;width:24px;height:24px;border-radius:50%;background:#fff"></span></button></div>
    <div><span class="chip" style="background:${S.bat?'#DDF1E4':'#F1E6D7'};color:${S.bat?'#1F6B3F':'#5C3A22'}">${S.bat?'Đang bật':'Đang tắt'}</span>${S.thu?' <span class="chip" style="background:#FFF1DC;color:#8A4B10">Đang mở bốc thử (LIXI_THU)</span>':''}</div>
    <div style="font-size:12px;color:#7A6250">Tắt thì nhân viên không thấy bao lì xì, chỉ có lời chúc Tết và quẻ đầu năm.</div>`);
  h+=the2(`<b style="font-size:14.5px">Cách chia</b><div style="display:flex;flex-direction:column;gap:6px">${KIEU.map(([k,t,g])=>`<button type="button" onclick="LXKT.kieu('${k}')" aria-pressed="${S.kieu===k}" style="display:flex;align-items:center;gap:10px;text-align:left;border:1.5px solid ${S.kieu===k?'#3E2216':'#E8D9C5'};background:${S.kieu===k?'#FBF3E8':'#fff'};border-radius:12px;padding:9px 11px;font:inherit;color:#2B1A10;cursor:pointer"><span style="width:18px;height:18px;border-radius:50%;border:2px solid #3E2216;display:grid;place-items:center;flex:none">${S.kieu===k?'<span style="width:9px;height:9px;border-radius:50%;background:#3E2216"></span>':''}</span><span><b style="font-size:13.5px">${t}</b><br><span style="font-size:11.5px;color:#7A6250">${g}</span></span></button>`).join('')}</div>`);
  if(S.kieu==='suat')h+=the2(`<b style="font-size:14.5px">Mức tiền và số suất</b>
    <div style="display:grid;grid-template-columns:1fr auto auto auto;gap:6px 8px;align-items:center;font-size:12.5px"><span style="color:#7A6250;font-size:11px">Mức tiền (đ)</span><span style="color:#7A6250;font-size:11px">Số suất</span><span style="color:#7A6250;font-size:11px">Đã phát</span><span></span>
    ${S.muc.map((x,i)=>`${o('lxv'+i,x.v,110,'50000')}${o('lxn'+i,x.n,56,'0')}<span style="text-align:center">${daPhat[x.v]||0}</span><button type="button" onclick="LXKT.xoa(${i})" aria-label="Xóa mức" style="border:0;background:transparent;font-size:16px;color:#A3231A;cursor:pointer">✕</button>`).join('')}</div>
    <button type="button" onclick="LXKT.them()" style="align-self:flex-start;border:1px solid #D9C4A8;border-radius:10px;background:#fff;padding:6px 12px;font:600 12.5px 'Be Vietnam Pro',system-ui;color:#5C3A22;cursor:pointer">+ Thêm mức</button>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">${[[tongSuat,'suất'],[vnd(tongTien+(+S.toiThieu||0)*S.soNguoi),'tối đa phải chi'],[S.soNguoi,'người được nhận']].map(([v,t])=>`<div style="background:#F9F1E6;border-radius:10px;padding:7px 4px;text-align:center"><b style="display:block;font-size:15px">${v}</b><span style="font-size:10.5px;color:#7A6250">${t}</span></div>`).join('')}</div>
    <div style="display:flex;align-items:center;gap:8px;border-top:1px solid #F0E4D4;padding-top:8px"><span style="flex:1;font-size:13px"><b>Tiền tối thiểu mỗi người</b><br><span style="font-size:11.5px;color:#7A6250">Mức nào hết suất thì bao tiền đó về số này. Để 0 là hết suất thành lời chúc.</span></span>${o('lxtt',S.toiThieu,96,'10000')}</div>
    <div style="background:#FFF6E8;border-radius:10px;padding:8px 10px;font-size:12.5px;line-height:1.5"><b>Mỗi người thấy 6 bao:</b> ${moTa(S.muc,daPhat,S.toiThieu)}${S.toiThieu?'<br>Hết suất thì bao tiền về mức tối thiểu <b>'+vnd(S.toiThieu)+'</b>.':''}</div>
    <div style="font-size:11.5px;color:#7A6250;line-height:1.45">5 bao tiền chia theo số suất còn lại của từng mức (mức nào còn suất có ít nhất 1 bao), 1 bao lời chúc. Chọn bao nào nhận đúng bao đó; hết suất thì bao đó thành lời chúc.</div>`);
  if(S.kieu==='deu')h+=the2(`<b style="font-size:14.5px">Số tiền mỗi người</b><div style="display:flex;align-items:center;gap:8px">${o('lxdeu',S.deu,130,'20000')}<span style="font-size:12.5px;color:#7A6250">đ · ${S.soNguoi} người → tối đa ${vnd((+S.deu||0)*S.soNguoi)}</span></div>`);
  const ds=S.daNhan||[];
  h+=the2(`<div style="display:flex;align-items:center"><b style="font-size:14.5px;flex:1">Đã nhận (${ds.length})</b><span style="font-size:12px;color:#7A6250">đã chi ${vnd(daChi)}</span></div>${ds.length?ds.map(x=>`<div style="display:flex;gap:8px;font-size:13px;border-top:1px solid #F0E4D4;padding-top:6px"><span style="flex:1">${esc(x.ten||x.ma)} <span style="color:#7A6250;font-size:11.5px">${esc(x.ma)}</span></span><b style="color:${x.tien?'#B3261E':'#7A6250'}">${x.tien?vnd(x.tien):'lời chúc'}</b></div>`).join(''):'<div style="font-size:12.5px;color:#7A6250">Chưa ai mở bao. Danh sách cũng ghi ở trang <b>Lì xì</b> trong Sheet để kế toán chuyển tiền.</div>'}`);
  h+=`<div id="lxLoi" role="alert" style="font-size:13px;font-weight:600;color:#B3261E;min-height:0">${esc(loi)}</div><button type="button" class="btn bp" onclick="LXKT.luu()" ${dang?'disabled':''} style="min-height:50px;border-radius:14px;font-size:15px">${dang?'Đang lưu…':'Lưu cài đặt'}</button>`;
  hop(h)}
function tai(){google.script.run.withSuccessHandler(r=>{S=r;ve()}).withFailureHandler(e=>{hop(the2('<b>Chưa tải được</b><div style="font-size:12.5px;color:#7A6250">'+esc(loiGon(e))+'</div>'))}).ktLayLiXi(doc('jship_token'))}
function mo(){S=null;loi='';ve();tai()}
function go(el){const so=+String(el.value).replace(/\D/g,'')||0,id=el.id;
  if(id==='lxdeu')S.deu=so;else if(id==='lxtt')S.toiThieu=so;else{const i=+id.slice(3);if(id[2]==='v')S.muc[i].v=so;else S.muc[i].n=so}
  clearTimeout(go.h);go.h=setTimeout(()=>{const a=document.activeElement&&document.activeElement.id;ve();const e=a&&document.getElementById(a);if(e){e.focus();try{e.setSelectionRange(e.value.length,e.value.length)}catch(x){}}},600)}
function bat(){S.bat=!S.bat;ve()}
function kieu(k){S.kieu=k;ve()}
function them(){S.muc.push({v:0,n:1});ve()}
function xoa(i){S.muc.splice(i,1);ve()}
function luu(){if(dang)return;loi='';dang=true;ve();
  google.script.run.withSuccessHandler(r=>{dang=false;S=r;ve();try{baoNhanh('✓ Đã lưu cài đặt lì xì')}catch(e){}})
    .withFailureHandler(e=>{dang=false;loi=loiGon(e);ve()})
    .ktLuuLiXi(doc('jship_token'),S.bat,{kieu:S.kieu,deu:S.deu,toiThieu:S.toiThieu,muc:S.muc.filter(x=>x.v>0)})}
return {the,mo,dong,go,bat,kieu,them,xoa,luu}})();

window.DA_DEN_CUOI=1;

/* ===== Cảnh tiệm kể chuyện ở trang chủ ===== */
;(function(){try{
  var el=document.getElementById('daiCanh'),lc=document.getElementById('loiChao');
  if(!el||!lc||typeof ganCanhTiem!=='function')return;
  var canh=null,cu='';
  function batDau(){try{
    if(canh){canh.batLai();return}
    cu=lc.textContent||'';canh=ganCanhTiem({khung:el,loiNhac:cu,vai:'ship',troiThat:window.__troiHN||null});document.body.classList.add('coCanh');
    if(!window.__troiHN&&typeof layTroiThat==='function')layTroiThat(21.0285,105.8542).then(function(t){if(t){window.__troiHN=t;canh.datTroi(t)}}); // Hà Nội
  }catch(e){document.body.classList.remove('coCanh');el.style.display='none'}}
  new MutationObserver(function(){var t=lc.textContent||'';if(canh&&t!==cu){cu=t;canh.doiLoiNhac(t)}}).observe(lc,{childList:true,characterData:true,subtree:true});
  var goc=chuyenTab;
  chuyenTab=function(t){var r=goc.apply(this,arguments);try{if(typeof LD!=='undefined'&&LD.laLD&&LD.laLD()){if(canh)canh.dung()}else if(t==='nha')batDau();else if(canh)canh.dung()}catch(e){}return r};
  var kt=setInterval(function(){var a=document.getElementById('manApp');
    if(a&&!a.classList.contains('an')&&tab==='nha'&&lc.textContent&&!(typeof LD!=='undefined'&&LD.laLD&&LD.laLD())){clearInterval(kt);batDau()}},400);
  /* Ra ngoài app ≥ 15 giây rồi quay lại: lời chào mới + câu chuyện mới */
  var luc=0;document.addEventListener('visibilitychange',function(){try{
    if(document.hidden){luc=Date.now();return}
    if(!canh||!luc||Date.now()-luc<15000)return;luc=0;
    if(tab!=='nha'||(typeof LD!=='undefined'&&LD.laLD&&LD.laLD()))return;
    try{if(typeof D!=='undefined'&&D&&D.nv)lc.textContent=chonLoiChao()}catch(e){}
    canh.batLai();
  }catch(e){}});
}catch(e){}})();

/* ===== Cảnh tiệm cho Lãnh đạo / Kế toán (trang Hôm nay, trên thanh trượt tuần) ===== */
;(function(){try{
  var tld=document.getElementById('tabLD'),lc=document.getElementById('loiChao');
  if(!tld||!lc||typeof ganCanhTiem!=='function')return;
  var el=document.createElement('div');el.id='daiCanhLD';el.style.cssText='background:#52301F';
  var canh=null,cu='',chay=false,vaiCu=null;
  /* Lời chào riêng cho Lãnh đạo / Kế toán (không dùng lời chào shipper).
     Muốn tự thêm câu: trang Lời chúc trong Sheet, nhóm ld_sang / ld_trua / ld_chieu / ld_toi / ld_dacbiet, kt_… tương tự. */
  var CHAO={
    lanh_dao:{
      sang:['Chào buổi sáng! Chúc anh/chị một ngày điều hành suôn sẻ.','Buổi sáng tốt lành, tiệm đã sẵn sàng đón khách!','Bánh mới ra lò, cả đội đã vào ca rồi ạ!'],
      trua:['Chúc anh/chị bữa trưa ngon miệng!','Giữa ngày rồi, mọi việc vẫn đang chạy đều ạ!'],
      chieu:['Buổi chiều thuận lợi, chúc tiệm đông khách!','Chiều nay đơn vẫn về đều, cả đội đang cố gắng!'],
      toi:['Cảm ơn anh/chị vì một ngày dẫn dắt cả đội!','Tối rồi, anh/chị nghỉ ngơi thật tốt nhé!'],
      thu2:['Tuần mới, chúc Jerry Bakery thêm nhiều khách mới!'],
      cuoituan:['Cuối tuần vui vẻ, tiệm vẫn chạy đều nhờ cả đội!'],
      cuoithang:['Cuối tháng rồi, bảng lương sắp được gửi lên duyệt ạ.']},
    ke_toan:{
      sang:['Chào buổi sáng, chúc kế toán một ngày sổ sách gọn gàng!','Cà phê sáng rồi bắt đầu đối soát nhé!','Buổi sáng tốt lành, số liệu hôm nay chắc chắn khớp!'],
      trua:['Nghỉ trưa chút đã, sổ sách để chiều tính tiếp!','Ăn trưa ngon miệng nhé kế toán!'],
      chieu:['Chiều nhẹ nhàng, chốt việc gọn trước giờ về nhé!','Chiều rồi, xem nốt các mục chờ duyệt nhé!'],
      toi:['Muộn rồi, kế toán nghỉ ngơi sớm nhé!','Cảm ơn kế toán vì một ngày làm việc chăm chỉ!'],
      thu2:['Đầu tuần mới, chúc mọi con số đều đẹp!'],
      cuoituan:['Cuối tuần rồi, sổ sách để thứ Hai tính tiếp nhé!'],
      cuoithang:['Cuối tháng rồi, cố lên kế toán, sắp chốt lương!','Mùa chốt sổ đến rồi, ăn miếng bánh lấy sức nhé!'],
      ngayluong:['Hôm nay ngày lương, cảm ơn kế toán đã lo chu đáo!']}};
  function chao(){try{
    var v=D.nv.vaiTro==='ke_toan'?'ke_toan':'lanh_dao',bo=CHAO[v],tien=v==='ke_toan'?'kt_':'ld_';
    var h=+String(D.gioNay||'').slice(0,2),n=String(D.homNay||''),dd=+n.slice(8),t=n?new Date(n+'T00:00:00').getDay():-1;
    var buoi=h>=5&&h<10?'sang':h>=10&&h<13?'trua':h>=13&&h<17?'chieu':'toi';
    var kho={};(D.loiChao||[]).forEach(function(x){(kho[x.k]=kho[x.k]||[]).push(x.c)});
    function lay(k){return (kho[tien+k]&&kho[tien+k].length)?kho[tien+k]:bo[k]}
    var db=[];if(t===1)db.push('thu2');if(t===0||t===6)db.push('cuoituan');if(dd>=28||dd<=3)db.push('cuoithang');if(v==='ke_toan'&&[5,7,10].indexOf(dd)>=0)db.push('ngayluong');
    if(kho[tien+'dacbiet'])db.push('dacbiet');
    db=db.filter(function(k){return lay(k)});
    var k=db.length&&Math.random()<0.4?db[Math.floor(Math.random()*db.length)]:buoi,a=lay(k)||bo[buoi];
    return a[Math.floor(Math.random()*a.length)];
  }catch(e){return 'Chúc anh/chị một ngày làm việc tốt lành!'}}
  function gan(){try{
    var cho=document.getElementById('choCanhLD'),hien=cho&&!tld.classList.contains('an');
    if(!hien){if(canh&&chay){canh.dung();chay=false}return}
    if(el.parentNode!==cho)cho.appendChild(el);
    if(!canh){cu=chao();vaiCu=D&&D.nv&&D.nv.vaiTro;canh=ganCanhTiem({khung:el,loiNhac:cu,vai:'ship',troiThat:window.__troiHN||null});chay=true;document.body.classList.add('coCanhLD');
      if(!window.__troiHN&&typeof layTroiThat==='function')layTroiThat(21.0285,105.8542).then(function(t){if(t){window.__troiHN=t;canh.datTroi(t)}});return}
    if(!chay){canh.batLai();chay=true}
    var v=D&&D.nv&&D.nv.vaiTro;if(v!==vaiCu){vaiCu=v;cu=chao();canh.doiLoiNhac(cu)}

  }catch(e){document.body.classList.remove('coCanhLD');el.style.display='none'}}
  new MutationObserver(gan).observe(tld,{childList:true,attributes:true,attributeFilter:['class']});
  var luc=0;document.addEventListener('visibilitychange',function(){try{
    if(document.hidden){luc=Date.now();return}
    if(!canh||!chay||!luc||Date.now()-luc<15000)return;luc=0;
    cu=chao();canh.doiLoiNhac(cu);canh.batLai();
  }catch(e){}});
  gan();
}catch(e){}})();

/* ===== Nút Tuyến ship (bản chung 27/12/2026) =====
   Vé do máy chủ tạo theo tài khoản: dùng 1 lần, phải mở trong 15 phút. Không lưu vào bộ nhớ máy, không ghi nhật ký.
   Lấy vé mới: khi mở Trang chủ, khi quay lại app, mỗi 10 phút lúc app đang mở, và ngay sau mỗi lần bấm.
   Vé đã quá 14 phút hoặc máy chủ trả rỗng thì ẩn nút cho tới khi có vé mới.
   Chỉ hiện ở Trang chủ; ẩn khi đang mở hộp thoại; đang kéo thì thu nhỏ và mờ, dừng kéo thì hiện lại. */
;(function(){try{
  var a=document.getElementById('nutTuyen'),tn=document.getElementById('tabNha'),tl=document.getElementById('tabLD');if(!a)return;
  var st=document.createElement('style');
  st.textContent='#nutTuyen{transition:transform .25s ease,opacity .25s ease;transform-origin:50% 100%}#nutTuyen.keo{transform:scale(.72);opacity:.45}#nutTuyen.keo>span:last-child{opacity:0}';
  document.head.appendChild(st);
  var HAN=14*60*1000, ve={link:'',luc:0,tu:''}, dangLay=false, lanLay=0;
  function coHop(){var ds=document.querySelectorAll('[id$="Nen"]');for(var i=0;i<ds.length;i++){var e=ds[i];if(!e.classList.contains('an')&&getComputedStyle(e).display!=='none')return true}return false}
  function laLD(){return typeof LD!=='undefined'&&LD.laLD&&LD.laLD()}
  function oTrangChu(){
    if(laLD())return !!document.getElementById('choCanhLD')&&tl&&!tl.classList.contains('an');
    return tab==='nha';
  }
  function dangNhap(){try{return !!doc('jship_token')&&typeof D!=='undefined'&&!!D}catch(e){return false}}
  // Vé mới từ máy chủ (trong dữ liệu trang chủ)
  function nhanTuD(){try{var l=(typeof D!=='undefined'&&D&&D.tuyenShip)||'';if(l&&l!==ve.tu){ve={link:l,luc:Date.now(),tu:l}}}catch(e){}}
  function layVe(){
    if(dangLay||!dangNhap())return;dangLay=true;lanLay=Date.now();
    google.script.run.withSuccessHandler(function(l){dangLay=false;l=String(l||'');ve={link:l,luc:l?Date.now():0,tu:ve.tu};cn()})
      .withFailureHandler(function(){dangLay=false})
      .layVeTuyenShip(doc('jship_token'));
  }
  function conHan(){return !!ve.link&&Date.now()-ve.luc<HAN}
  function cn(){try{
    nhanTuD();
    var tc=oTrangChu(),co=conHan(),ok=co&&tc&&!coHop();
    a.classList.toggle('an',!ok);if(ok)a.href=ve.link;else a.removeAttribute('href');
    var pad=(co&&tc)?'100px':'';
    if(tn&&tn.style.paddingBottom!==pad&&!laLD())tn.style.paddingBottom=pad;
    if(tl){var c=document.getElementById('choCanhLD'),cuoi=tl.lastElementChild;if(cuoi&&c){if(cuoi.style.marginBottom!==(pad?'100px':''))cuoi.style.marginBottom=pad?'100px':''}}
    // Vé sắp hết (còn dưới 4 phút) hoặc chưa có mà đang ở Trang chủ → lấy vé mới (cách nhau ít nhất 30 giây)
    if(tc&&!document.hidden&&(!ve.link||Date.now()-ve.luc>10*60*1000)&&Date.now()-lanLay>30000)layVe();
  }catch(e){}}
  // Bấm nút: vé này đã dùng → ẩn ngay, lấy vé khác cho lần bấm sau
  a.addEventListener('click',function(){if(!a.getAttribute('href'))return;setTimeout(function(){ve={link:'',luc:0,tu:ve.tu};cn();lanLay=0;layVe()},400)});
  var g1=chuyenTab;chuyenTab=function(t){var r=g1.apply(this,arguments);if(t==='nha'&&Date.now()-ve.luc>60000)lanLay=0;cn();return r};
  var g2=veHienTai;veHienTai=function(){var r=g2.apply(this,arguments);cn();return r};
  document.addEventListener('visibilitychange',function(){if(!document.hidden){lanLay=0;layVe()}});
  var hen=null;document.addEventListener('scroll',function(){a.classList.add('keo');clearTimeout(hen);hen=setTimeout(function(){a.classList.remove('keo')},350)},true);
  setInterval(cn,500);
}catch(e){}})();
