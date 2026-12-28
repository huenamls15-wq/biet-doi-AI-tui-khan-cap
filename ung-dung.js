/* Khai báo sẵn biến mà TensorFlow.js cần, nhờ vậy không phải mở quyền unsafe-eval. */
window.regeneratorRuntime=undefined;
window.TAI_SAU=['tf.min.js','mo-hinh-1.js','mo-hinh-2.js'];
{
for(const [k,v] of Object.entries(window.THONG_TIN||{}))if(v){const a=document.createElement('dt'),b=document.createElement('dd');a.textContent=k;b.textContent=v;document.getElementById('du-an-ds').append(a,b)}
/* ========== 1. DỮ LIỆU: các em sửa tên, lời giải thích ở đây ==========
   v: take = bỏ vào túi, later = để sau, leave = để lại
   can: 1 = một trong 8 món cần có
   im: số thứ tự của đồ vật trong 1000 loại mà mô hình MobileNetV2 đã học sẵn */
const DO=[
{id:'nuoc',ten:'Nước uống',v:'take',can:1,im:[898,737,899],vi:'Nước lũ rất bẩn. Cần nước sạch để uống trong nhiều ngày.'},
{id:'doan',ten:'Đồ ăn khô',v:'take',can:1,im:[],vi:'Chọn đồ để được lâu, ăn ngay không cần nấu, như lương khô, bánh.'},
{id:'thuoc',ten:'Thuốc, đồ sơ cứu',v:'take',can:1,im:[419,720],vi:'Để băng vết thương và uống thuốc đang dùng. Trẻ em chỉ dùng thuốc khi người lớn đưa.'},
{id:'denpin',ten:'Đèn pin',v:'take',can:1,im:[],vi:'Lũ thường làm mất điện. Đèn pin giúp nhìn đường và báo hiệu.'},
{id:'pin',ten:'Pin dự phòng',v:'take',can:1,im:[],vi:'Giữ cho đèn pin và điện thoại dùng được lâu hơn.'},
{id:'giayto',ten:'Giấy tờ quan trọng',v:'take',can:1,im:[],vi:'Nhờ bố mẹ bọc trong túi chống nước.'},
{id:'coi',ten:'Còi',v:'take',can:1,im:[902],vi:'Thổi còi để gọi cứu giúp, đỡ mất sức hơn la hét.'},
{id:'aomua',ten:'Áo mưa',v:'take',can:1,im:[],vi:'Giữ người khô và ấm khi phải đi trong mưa.'},
{id:'radio',ten:'Radio chạy pin',v:'take',im:[754],vi:'Nghe tin báo lũ khi mất điện, mất mạng.'},
{id:'quanao',ten:'Quần áo khô',v:'take',im:[610,841,806],vi:'Thay khi bị ướt để không bị lạnh. Bọc trong túi ni lông.'},
{id:'dt',ten:'Điện thoại',v:'take',im:[487],vi:'Để người lớn gọi cứu hộ và báo tin. Nhớ bọc chống nước.'},
{id:'balo',ten:'Ba lô',v:'take',im:[414],vi:'Dùng làm chiếc túi khẩn cấp. Đeo trên lưng thì hai tay được rảnh.'},
{id:'o',ten:'Ô (dù)',v:'later',im:[879],vi:'Áo mưa tốt hơn: gió to dễ làm lật ô, lại vướng một tay.'},
{id:'gau',ten:'Thú bông',v:'later',im:[850],vi:'Xếp đủ đồ cần thiết trước. Còn chỗ thì mang một con nhỏ cho em bé đỡ sợ.'},
{id:'bong',ten:'Quả bóng, bóng bay',v:'leave',im:[805,430,890,417],vi:'Chiếm chỗ mà không giúp em an toàn hơn.'},
{id:'maytinh',ten:'Máy tính, ti vi',v:'leave',im:[620,681,851,664],vi:'Nặng và dễ hỏng. Nhờ người lớn kê lên cao từ trước, đừng quay lại lấy.'},
{id:'sach',ten:'Sách, truyện',v:'leave',im:[917,921],vi:'Nặng. Hãy bọc kín và cất lên chỗ cao trước mùa mưa lũ.'},
{id:'lua',ten:'Nến, bật lửa, diêm',v:'leave',im:[470,626,644],vi:'Trẻ em không tự mang đồ dễ gây cháy. Dùng đèn pin thay cho nến.'}];
const NEN={id:'nen',ten:'Nền trống (không có đồ)'},KHAC={id:'khac',ten:'Đồ vật khác',v:'unk',vi:'Đồ này chưa có trong danh sách. Hãy hỏi thầy cô: nó có giúp mình an toàn khi có lũ không?'};
const tim=i=>DO.find(d=>d.id===i)||(i==='nen'?NEN:KHAC);
const LOI={take:'Bỏ vào túi',later:'Để sau, nếu còn chỗ',leave:'Để lại',unk:'Cần hỏi thêm'};
const CAU=[
{q:'Mưa to từ đêm qua. Nước suối đang trong bỗng đục ngầu. Em làm gì?',a:['Tránh xa suối và báo ngay cho người lớn','Ra gần suối xem cho rõ','Chờ đến chiều xem nước có trong lại không'],g:'Nước đổi từ trong sang đục là một dấu hiệu lũ quét có thể sắp đến.'},
{q:'Chính quyền thông báo cả bản phải sơ tán. Em làm gì?',a:['Cùng gia đình mang túi khẩn cấp và đi ngay','Ở lại gom hết đồ chơi và sách vở','Trốn trong nhà vì trời đang mưa'],g:'Khi có lệnh sơ tán phải đi ngay. Vì vậy chiếc túi cần xếp sẵn từ trước.'},
{q:'Trên đường đi học, nước đang chảy tràn qua ngầm. Em làm gì?',a:['Không đi qua, quay lại và báo người lớn','Nắm tay bạn cùng lội qua','Đi thật nhanh qua chỗ nước nông'],g:'Nước có thể sâu và xiết hơn vẻ ngoài. Không đi qua ngầm, tràn khi nước đang chảy qua.'},
{q:'Nhiều khúc củi to trôi theo dòng lũ. Bạn rủ em ra vớt. Em làm gì?',a:['Không vớt và khuyên bạn tránh xa bờ suối','Đứng trên bờ dùng sào kéo vào','Chỉ vớt những khúc ở gần bờ'],g:'Không vớt củi, bắt cá khi nước đang lên. Bờ suối có thể sạt bất cứ lúc nào.'},
{q:'Nước bắt đầu tràn vào sân nhà. Đồ điện vẫn đang cắm. Em làm gì?',a:['Gọi người lớn ngắt điện, em không chạm vào ổ cắm','Tự lội vào rút phích cắm','Lấy khăn lau khô ổ điện'],g:'Nước dẫn điện, rất nguy hiểm. Việc ngắt điện là của người lớn.'},
{q:'Nước dâng nhanh, cả nhà bị kẹt không ra được. Mọi người nên ở đâu?',a:['Tầng cao nhất, chỗ dễ được nhìn thấy, và gọi cứu giúp','Trong gác xép kín','Trong phòng ngủ tầng một, đóng chặt cửa'],g:'Lên tầng cao nhất. Không trốn vào gác xép kín vì có thể bị kẹt khi nước dâng tiếp.'},
{q:'Trời đã tạnh, nước rút bớt. Khi nào em được về nhà?',a:['Khi chính quyền báo khu vực đã an toàn','Ngay khi trời tạnh','Khi thấy hàng xóm về'],g:'Sau mưa đất vẫn có thể sạt. Chỉ về khi có thông báo an toàn.'},
{q:'Sau lũ, nhà chỉ còn nước chưa được xử lý. Làm sao để uống?',a:['Nhờ người lớn đun sôi ít nhất 3 phút','Để lắng cho trong rồi uống','Lọc qua khăn sạch rồi uống'],g:'Nước trông trong vẫn có thể có vi khuẩn. UNICEF khuyên đun sôi ít nhất 3 phút.'},{q:'Mưa lớn nhiều ngày. Em thấy tường rào sau nhà có vết nứt mới, nước suối đục ngầu và cuốn theo nhiều cành cây. Em làm gì?',a:['Báo ngay cho người lớn và cùng gia đình rời đến nơi an toàn','Ra gần bờ suối chụp ảnh gửi bạn bè','Ở lại trong nhà vì mưa sắp tạnh'],g:'Vết nứt mới ở đất, ở tường và nước suối đổi màu đục là dấu hiệu sớm của sạt lở, lũ quét. Báo người lớn ngay để kịp rời đi.'},
{q:'Nước lũ sắp chạm tới các ổ cắm điện ở tầng trệt. Việc nào an toàn nhất?',a:['Nhờ người lớn ngắt cầu dao điện tổng khi chỗ đứng và tay chân còn khô','Đi chân trần ra rút phích cắm để cứu đồ dùng','Cứ để điện bật cho nhà có ánh sáng'],g:'Nước dẫn điện, có thể gây giật chết người. Nếu cầu dao đã ở chỗ ngập thì không ai được lại gần. Em tuyệt đối không chạm vào ổ điện.'},
{q:'Tan học, em thấy ngầm tràn thường ngày cạn nay nước chảy xiết, ngang đầu gối. Em chọn cách nào?',a:['Dừng ở nơi cao, xa bờ nước, gọi bố mẹ hoặc thầy cô đến đón','Nắm tay nhau lội nhanh qua trước khi nước dâng thêm','Dắt xe đạp đi sát mép bờ đá'],g:'Nước xiết chỉ ngang đầu gối cũng có thể cuốn trôi người và xe. Không bao giờ lội qua ngầm, tràn khi nước đang chảy qua.'},
{q:'Nước lũ vừa rút. Em rất khát và thấy bình nước cũ trong bếp vẫn mở nắp. Em làm gì?',a:['Uống nước đóng chai còn nguyên nắp hoặc nước đã đun sôi để nguội','Uống nước trong bình cũ vì trông vẫn trong','Hứng nước mưa từ mái nhà uống luôn'],g:'Nước sau lũ dễ lẫn bùn, rác và vi khuẩn gây đau bụng, tiêu chảy, dù trông vẫn trong. Chỉ uống nước sạch hoặc nước đã đun sôi kỹ.'},
{q:'Trời mưa lớn, mạng xã hội có bài viết "Vỡ đập thủy điện gần xã mình" nhưng không rõ ai đăng. Em làm gì?',a:['Báo ngay cho người lớn để hỏi chính quyền xã, không chia sẻ tiếp','Chia sẻ ngay lên nhóm lớp cho mọi người biết','Bình luận thêm để bài viết có nhiều người thấy'],g:'Tin giả làm mọi người hoảng loạn và cản trở cứu hộ. Hãy tin loa phát thanh của xã, đài truyền hình và chính quyền. Nếu có lệnh sơ tán hoặc thấy nguy hiểm thì đi ngay, không chờ kiểm tra.'}];

/* Hình vẽ các đồ vật */
const P=(d,f,s)=>`<path d="${d}" fill="${f||'none'}"${s?` stroke="${s}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"`:''}/>`,K='#06363f',C=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const HINH={nuoc:P('M19 4h10v6H19z','#0b7285')+P('M17 11h14l3 8v22q0 3-3 3H17q-3 0-3-3V19z','#8fd3e8')+P('M14 23h20v10H14z','#fff'),
doan:P('M8 12h32v26H8z','#e0a458')+P('M8 12h32v7H8z','#d13a12')+P('M16 25v7M24 25v7M32 25v7',0,'#8a5a2b'),
thuoc:P('M17 13V8h14v5',0,K)+P('M6 13h36v28H6z','#d13a12')+P('M21 18h6v6h6v6h-6v6h-6v-6h-6v-6h6z','#fff'),
denpin:P('M4 19h22v11H4z',K)+P('M26 19l8-6v23l-8-6z','#0b7285')+P('M36 15l8-4v27l-8-4z','#ffc933')+P('M12 22h6v4h-6z','#d13a12'),
pin:P('M10 12h12v30H10zM27 12h12v30H27z',K)+P('M13 7h6v5h-6zM30 7h6v5h-6z','#8a8a8a')+P('M10 12h12v9H10zM27 12h12v9H27z','#e0a020'),
giayto:P('M10 5h22l7 7v31H10z','#fff',K)+P('M16 18h16M16 25h16M16 32h9',0,K)+C(31,35,5,'#d13a12'),
coi:P('M6 15h34v9H30a11 11 0 1 1-20-2l-4-1z','#e0701c')+C(20,28,5,K)+P('M38 14v-7',0,K),
aomua:P('M18 6q6-4 12 0l12 12-6 6-3-3v22H15V21l-3 3-6-6z','#f2b705')+P('M24 10v32',0,K)+P('M18 6q6 8 12 0',0,K),
radio:P('M14 14 34 4',0,K)+P('M5 14h38v27H5z','#0b7285')+C(16,28,8,'#fff')+P('M29 22h9M29 28h9M29 34h9',0,'#fff'),
quanao:P('M16 6l-12 8 5 9 4-2v21h22V21l4 2 5-9-12-8q-8 7-16 0z','#4f9d69'),
dt:P('M14 3h20q3 0 3 3v36q0 3-3 3H14q-3 0-3-3V6q0-3 3-3z',K)+P('M14 9h20v27H14z','#8fd3e8')+C(24,40.5,2,'#fff'),
balo:P('M18 10V5h12v5',0,K)+P('M9 22q0-13 15-13t15 13v21H9z','#d13a12')+P('M15 27h18v12H15z','#ffc933'),
o:P('M4 24a20 18 0 0 1 40 0q-5-4-10 0-5-4-10 0-5-4-10 0-5-4-10 0z','#7a4fa3')+P('M24 22v17q0 5 5 5t5-4',0,K),
gau:C(13,12,6,'#8a5a2b')+C(35,12,6,'#8a5a2b')+C(24,20,14,'#b07a42')+P('M10 44q0-14 14-14t14 14z','#b07a42')+C(19,18,2,K)+C(29,18,2,K)+C(24,25,3.5,K),
bong:C(24,24,19,'#fff')+P('M24 5a19 19 0 1 0 .1 0zM24 16l8 6-3 9H19l-3-9zM24 16V6M32 22l10-3M29 31l6 9M19 31l-6 9M16 22 6 19',0,K),
maytinh:P('M8 9h32v23H8z',K)+P('M11 12h26v17H11z','#8fd3e8')+P('M2 34h44l-4 6H6z','#7a8a8d'),
sach:P('M4 10q10-4 20 2v30q-10-6-20-2z','#0b7285')+P('M44 10q-10-4-20 2v30q10-6 20-2z','#4fa3b5'),
lua:P('M16 22h16v22H16z','#f4e6c1')+P('M24 22v-4',0,K)+P('M24 3q8 8 0 15-8-7 0-15z','#e0701c'),
nen:P('M7 9h34v30H7z',0,'#8a8a8a'),khac:C(24,24,19,'#d9d2bb')+P('M18 19q0-6 6-6t6 5q0 4-6 7v3',0,K)+C(24,35,2.4,K)};
const hinh=i=>`<svg viewBox="0 0 48 48" aria-hidden="true">${HINH[i]||HINH.khac}</svg>`;

/* ========== 2. TIỆN ÍCH ========== */
const layDL=i=>window.DL?.[i]??document.getElementById(i).textContent;
const taiJs=u=>new Promise((ok,loi)=>{const e=document.createElement('script');e.src=u;e.onload=ok;e.onerror=()=>loi(Error('Không tải được '+u));document.head.append(e)});
const $=i=>document.getElementById(i),pt=x=>Math.round(x*100)+'%';
const kho={doc(k,m){try{return JSON.parse(localStorage.getItem('tuikc_'+k))??m}catch{return m}},ghi(k,v){try{localStorage.setItem('tuikc_'+k,JSON.stringify(v));return true}catch{return false}}};
function taiVe(ten,nd,kieu){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([nd],{type:kieu}));a.download=ten;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}

/* ========== 3. AI NHẬN DẠNG ẢNH: MobileNetV2 chạy bằng TensorFlow.js ==========
   Ảnh 224x224 -> 52 lớp tích chập -> 1280 con số (đặc trưng) -> 1000 loại đồ vật */
let lop=null;
async function moMoHinh(){
  if(window.TAI_SAU){$('st').textContent='Đang tải mô hình AI (khoảng 6 MB, lần đầu có thể lâu)… Em có thể chơi Vượt lũ trong lúc chờ.';await Promise.all(TAI_SAU.map(taiJs))}
  try{await tf.setBackend('webgl')}catch{} 
  if(tf.getBackend()!=='webgl')await tf.setBackend('cpu');
  await tf.ready();
  window.DL.wts=MH1+MH2;MH1=MH2='';const s=atob(layDL('wts').trim()),b=new Uint8Array(s.length);for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i);
  if($('wts'))$('wts').textContent='';if(window.DL)DL.wts='';
  let p=0;const f32=n=>{const r=new Float32Array(b.buffer.slice(p,p+n*4));p+=n*4;return r};
  lop=JSON.parse(layDL('arch')).map(l=>{
    const kenh=l.s.at(-1),n=l.s.reduce((x,y)=>x*y),ti=f32(kenh),w=new Float32Array(n),q=new Int8Array(b.buffer,p,n);p+=n;
    for(let i=0;i<n;i++)w[i]=q[i]*ti[i%kenh];           // giải nén trọng số 8 bit
    const bias=tf.tensor1d(f32(kenh));
    return{...l,w:l.t==='d'?tf.tensor4d(w,[l.s[0],l.s[1],kenh,1]):l.t==='f'?tf.tensor2d(w,l.s):tf.tensor4d(w,l.s),b:bias}});
  const c=document.createElement('canvas');c.width=c.height=224;c.getContext('2d').fillRect(0,0,224,224);await nhin(c);
}
async function nhin(canvas){  // trả về {dt: 1280 đặc trưng đã chuẩn hóa, xs: xác suất 1000 loại}
  const [a,b]=tf.tidy(()=>{
    let x=tf.browser.fromPixels(canvas).toFloat().div(255).sub([.485,.456,.406]).div([.229,.224,.225]).expandDims(0),nho=null;
    for(let i=0;i<lop.length;i++){const l=lop[i];
      if(l.t==='f'){const d=x.mean([1,2]);return[d.div(d.norm()).flatten(),d.matMul(l.w).add(l.b).softmax().flatten()]}
      const le=l.s[0]===3?1:0;
      // khối "add": cộng lại đầu vào của khối gồm 3 lớp
      if(lop[i+2]&&lop[i+2].add)nho=x;
      x=(l.t==='d'?tf.depthwiseConv2d(x,l.w,l.k,le):tf.conv2d(x,l.w,l.k,le)).add(l.b);
      if(l.r)x=x.clipByValue(0,6);
      if(l.add)x=x.add(nho);
    }});
  const r={dt:await a.data(),xs:await b.data()};a.dispose();b.dispose();return r}

/* Cách 1: dùng kiến thức có sẵn, gộp các loại cùng một nhóm đồ vật */
function doanSan(xs){
  const d=DO.filter(x=>x.im.length).map(x=>({id:x.id,p:x.im.reduce((s,i)=>s+xs[i],0)})).sort((a,b)=>b.p-a.p).slice(0,3);
  return{top:d,chac:d[0].p>=.35}}
/* V5: phân loại chuyên biệt từ mẫu tổng hợp, kết hợp kiến thức MobileNet.
   p là điểm tương đồng tham khảo, KHÔNG phải xác suất dự đoán đúng.
   Không ép ảnh ngoài danh mục hoặc ảnh nền thành một trong 18 đồ vật. */
function doanChuyen(dt,xs,md){
  const tudien=DO.concat([NEN,KHAC]),san=Object.fromEntries(DO.map(x=>[x.id,x.im.reduce((s,i)=>s+(xs[i]||0),0)]));
  const d=tudien.map(x=>{
    const giong=ds=>(ds||[]).map(m=>{let s=0;for(let i=0;i<1280;i++)s+=m[i]*dt[i];return Math.max(0,Math.min(1,s))}).sort((a,b)=>b-a);
    const simDoi=md==='gop'?giong(mau[x.id]):[],sim=giong(mauSan[x.id]).concat(simDoi).sort((a,b)=>b-a);
    const best=sim[0]||0,mean=sim.slice(0,3).reduce((a,b)=>a+b,0)/Math.max(1,Math.min(3,sim.length));
    const raw=.80*best+.20*mean,prior=san[x.id]||0;
    return {id:x.id,p:raw,s:raw+.12*prior,best,prior,tuDoi:simDoi.length>0&&simDoi[0]>=best};
  }).sort((a,b)=>b.s-a.s);
  const t=d[0],margin=t.s-d[1].s,known=t.id!=='nen'&&t.id!=='khac';
  // Sự đồng thuận của hai nguồn giúp tăng độ tin cậy; ngưỡng bảo thủ, chưa hiệu chỉnh trên ảnh thật.
  const chac=known&&((t.p>=.59&&margin>=.045)||(t.prior>=.60&&t.p>=.45&&margin>=.025));
  return {top:d.slice(0,3),chac,margin};
}
/* Cách 2: kNN, tìm 5 ảnh đã dạy giống nhất rồi bỏ phiếu */
function doanDoi(dt){
  const g=[];for(const[id,ds]of Object.entries(mau))for(const m of ds){let s=0;for(let i=0;i<1280;i++)s+=m[i]*dt[i];g.push({id,s})}
  g.sort((a,b)=>b.s-a.s);const k=g.slice(0,5),t={};let tong=0;
  for(const x of k){const w=Math.max(x.s,0)**4;t[x.id]=(t[x.id]||0)+w;tong+=w}
  const top=Object.entries(t).map(([id,w])=>({id,p:w/tong})).sort((a,b)=>b.p-a.p);
  const chac=top[0].p>=.6&&k[0].s>=.6;
  for(const x of top)x.p*=Math.max(k[0].s,0);   // mức chắc chắn = tỉ lệ phiếu x độ giống của ảnh giống nhất
  return{top,chac}}

/* ========== 4. ẢNH ĐÃ DẠY: chỉ lưu 1280 con số, không lưu ảnh ========== */
const mau={};
const nen=v=>{let m=0;for(const x of v)m=Math.max(m,x);let s='';for(const x of v)s+=String.fromCharCode(Math.max(0,Math.round(x/m*255)));return btoa(s)};
const bung=t=>{const s=atob(t);if(s.length!==1280)throw 0;const v=new Float32Array(1280);let n=0;for(let i=0;i<1280;i++){v[i]=s.charCodeAt(i);n+=v[i]**2}n=Math.sqrt(n)||1;return v.map(x=>x/n)};
const mauSan={};let seedReady=false;
try{const seed=JSON.parse(layDL('seed-ai'));for(const [id,ds] of Object.entries(seed.groups))mauSan[id]=ds.map(bung);
 seedReady=[...DO,NEN,KHAC].every(d=>mauSan[d.id]?.length>=3);
}catch(e){console.error('Không mở được dữ liệu V5',e);}
const goi=()=>Object.fromEntries(Object.entries(mau).filter(e=>e[1].length).map(([k,d])=>[k,d.map(nen)]));
function napMau(o){let n=0;for(const[k,d]of Object.entries(o||{}))if((k==='nen'||DO.some(x=>x.id===k))&&Array.isArray(d)){mau[k]=d.map(bung);n+=d.length}return n}
try{napMau(kho.doc('mau',{}))}catch{}
let mauKem=0;if(!Object.values(mau).some(d=>d.length)){try{mauKem=napMau(window.DU_LIEU_DOI||{})}catch(e){console.warn('Không đọc được du-lieu-doi.js',e)}}
const duLop=()=>Object.values(mau).filter(d=>d.length>=5).length;

/* V6: Tên đồ vật và nhóm túi khẩn cấp là hai quyết định độc lập.
   Các nhãn ImageNet dùng từ bảng lớp Weka DL4J; chỉ sử dụng các tên thông dụng đã đối chiếu.
   https://deeplearning.cms.waikato.ac.nz/user-guide/class-maps/IMAGENET/ */
const NGOAI={rubik:'Khối Rubik',otochoi:'Ô tô đồ chơi',lego:'Khối lắp ghép đồ chơi',bupbe:'Búp bê',khunglong:'Khủng long đồ chơi',butchi:'Bút chì',butbi:'Bút bi',keo:'Cái kéo',tay:'Cục tẩy',thuocke:'Thước kẻ',coc:'Cốc uống nước',thia:'Cái thìa',giay:'Giày thể thao',chuot:'Chuột máy tính',dieukhien:'Điều khiển từ xa',kinh:'Kính mắt',luoc:'Cái lược'};
const IMTEN={
414:['Ba lô','balo'],417:['Bóng bay','bong'],418:['Bút bi','khac'],419:['Băng cá nhân','thuoc'],430:['Quả bóng rổ','bong'],434:['Khăn tắm','khac'],438:['Cốc thủy tinh','khac'],446:['Bìa hồ sơ','giayto'],455:['Nắp chai','khac'],462:['Chổi','khac'],463:['Xô','khac'],470:['Cây nến','lua'],474:['Áo len','quanao'],478:['Hộp giấy','khac'],487:['Điện thoại','dt'],504:['Cốc uống nước','khac'],507:['Ổ khóa số','khac'],508:['Bàn phím máy tính','khac'],518:['Mũ bảo hiểm','khac'],526:['Bàn học','khac'],527:['Máy tính để bàn','maytinh'],530:['Đồng hồ điện tử','khac'],531:['Đồng hồ đeo tay','khac'],545:['Quạt điện','khac'],549:['Phong bì','giayto'],563:['Bút máy','khac'],584:['Kẹp tóc','khac'],587:['Cái búa','khac'],589:['Máy sấy tóc','khac'],591:['Khăn tay','khac'],608:['Quần bò','quanao'],610:['Áo phông','quanao'],611:['Tranh ghép hình','khac'],620:['Máy tính xách tay','maytinh'],626:['Bật lửa','lua'],629:['Son môi','khac'],632:['Loa','khac'],635:['La bàn','khac'],644:['Que diêm','lua'],647:['Ca đong','khac'],648:['Tủ thuốc','khac'],650:['Micrô','khac'],651:['Lò vi sóng','khac'],658:['Găng tay','khac'],664:['Màn hình máy tính','maytinh'],673:['Chuột máy tính','khac'],679:['Vòng cổ','khac'],681:['Máy tính xách tay','maytinh'],695:['Ổ khóa','khac'],696:['Cọ vẽ','khac'],697:['Bộ đồ ngủ','quanao'],709:['Hộp bút','khac'],710:['Gọt bút chì','khac'],711:['Nước hoa','khac'],720:['Lọ thuốc','thuoc'],721:['Cái gối','khac'],722:['Quả bóng bàn','bong'],728:['Túi ni lông','khac'],735:['Áo choàng','khac'],737:['Chai đồ uống','nuoc'],738:['Chậu cây','khac'],742:['Máy in','khac'],754:['Radio','radio'],761:['Điều khiển từ xa','khac'],767:['Cục tẩy','khac'],769:['Thước kẻ','khac'],770:['Giày thể thao','khac'],804:['Bình xà phòng','khac'],805:['Quả bóng đá','bong'],806:['Tất','quanao'],809:['Cái bát','khac'],837:['Kính râm','khac'],841:['Áo nỉ','quanao'],845:['Ống tiêm','khac'],849:['Ấm trà','khac'],850:['Gấu bông','gau'],851:['Ti vi','maytinh'],852:['Quả bóng tennis','bong'],879:['Cái ô','o'],883:['Lọ hoa','khac'],890:['Quả bóng chuyền','bong'],892:['Đồng hồ treo tường','khac'],893:['Ví','khac'],898:['Chai nước','nuoc'],899:['Bình nước','nuoc'],902:['Còi','coi'],910:['Thìa gỗ','khac'],917:['Truyện tranh','sach'],921:['Bìa sách','sach'],923:['Cái đĩa','khac'],930:['Bánh mì','doan'],948:['Quả táo','khac'],949:['Quả dâu tây','khac'],950:['Quả cam','khac'],951:['Quả chanh','khac'],953:['Quả dứa','khac'],954:['Quả chuối','khac'],955:['Quả mít','khac'],956:['Quả na','khac'],968:['Cốc','khac']
};
const TENNHOM={nuoc:'Chai nước',doan:'Bánh khô',denpin:'Đèn pin',giayto:'Túi giấy tờ',coi:'Còi',aomua:'Áo mưa',radio:'Radio',quanao:'Quần áo',dt:'Điện thoại',balo:'Ba lô',o:'Cái ô (dù)',gau:'Gấu bông',sach:'Sách'};
const bangTen={
thuoc:[['Túi sơ cứu',9],['Vỉ thuốc và băng cá nhân',3],['Vỉ thuốc',1],['Túi sơ cứu',6]],
pin:[['Pin dự phòng',12],['Pin rời',1],['Pin dự phòng',4]],
bong:[['Quả bóng đá',12],['Bóng bay',3],['Quả bóng đá',3]],
maytinh:[['Ti vi',3],['Máy tính xách tay',3],['Ti vi',3],['Máy tính xách tay',4],['Máy tính để bàn',3]],
lua:[['Nến và bật lửa',3],['Cây nến',1],['Bật lửa',7],['Hộp diêm và nến',3],['Cây nến',1],['Hộp diêm',1],['Bật lửa',1],['Nến và bật lửa',3]]
};
const mauNgoai={};try{const raw=JSON.parse(layDL('outside-ai'));for(const [k,v] of Object.entries(raw))mauNgoai[k]=v.map(bung)}catch(e){console.warn('Không đọc được mẫu mở rộng',e)}
function diemMau(ds,dt){const sim=(ds||[]).map(m=>{let s=0;for(let i=0;i<1280;i++)s+=m[i]*dt[i];return Math.max(0,Math.min(1,s))}).sort((a,b)=>b-a);return .8*(sim[0]||0)+.2*sim.slice(0,3).reduce((a,b)=>a+b,0)/Math.max(1,Math.min(3,sim.length))}
function tenNhom(id,dt,xs){
 const g=Object.entries(IMTEN).filter(([i,v])=>v[1]===id).map(([i,v])=>({name:v[0],p:xs[i]||0})).sort((a,b)=>b.p-a.p);
 if(g[0]?.p>=.30&&(g[0]?.p-(g[1]?.p||0))>=.13)return g[0].name;
 if(TENNHOM[id])return TENNHOM[id];
 const ls=bangTen[id];if(!ls)return '';
 let n=0,banks={};for(const [name,count] of ls){(banks[name]??=[]).push(...(mauSan[id]||[]).slice(n,n+count));n+=count}
 const scores=Object.entries(banks).map(([name,m])=>({name,p:diemMau(m,dt)})).sort((a,b)=>b.p-a.p);
 if(scores[0]?.p>=.60&&scores[0].p-(scores[1]?.p||0)>=.04)return scores[0].name;
 return '';
}
/* V8: đối chiếu hai nguồn kiến thức.
   Mỗi nhóm đồ vật có thể gồm nhiều loại trong 1000 loại MobileNetV2 đã học (ví dụ: chai nước, bình nước, chai đồ uống).
   tongNhom = cộng xác suất các loại cùng nhóm; ngoaiNhom = xác suất cao nhất của một loại KHÔNG thuộc nhóm đó. */
const LOAI={};for(const d of DO)for(const i of d.im)LOAI[i]=d.id;for(const [i,v] of Object.entries(IMTEN))LOAI[i]=v[1];
const NHOM={};for(const [i,g] of Object.entries(LOAI))if(g!=='khac')(NHOM[g]??=[]).push(+i);
const tongNhom=(xs,g)=>(NHOM[g]||[]).reduce((s,i)=>s+xs[i],0);
const ngoaiNhom=(xs,g)=>{let m=0;for(let i=0;i<1000;i++)if(LOAI[i]!==g&&xs[i]>m)m=xs[i];return m};
function nhanTen(r,md){
 const may=md==='seed'||md==='gop',d=nhanTenGoc(r,md);if(!may)return d;
 // 1) Loại kết quả nhầm: mẫu tổng hợp thấy giống, nhưng AI phổ thông chắc đó là loại đồ khác.
 if(d.name&&d.source==='mẫu chuyên biệt'&&!d.tuDoi&&NHOM[d.group]&&tongNhom(r.xs,d.group)<.10&&ngoaiNhom(r.xs,d.group)>=.40)
  return {name:'',group:'khac',score:d.score,source:'hai nguồn không thống nhất',strong:false};
 if(d.name)return d;
 // 2) Cứu kết quả bị bỏ sót: cộng các loại cùng nhóm lại thì đủ chắc.
 const g=Object.keys(NHOM).filter(x=>x!=='doan').map(id=>({id,p:tongNhom(r.xs,id)})).sort((a,b)=>b.p-a.p)[0];
 if(g.p>=.40&&g.p-ngoaiNhom(r.xs,g.id)>=.20)return {name:tenNhom(g.id,r.dt,r.xs)||tim(g.id).ten,group:g.id,score:g.p,source:'AI phổ thông (gộp nhóm)',strong:true};
 return d;
}
function nhanTenGoc(r,md){
 const may=md==='seed'||md==='gop',d=md==='doi'?doanDoi(r.dt):may&&seedReady?doanChuyen(r.dt,r.xs,md):doanSan(r.xs), t=d.top[0]||{id:'khac',p:0}, gap=Number.isFinite(d.margin)?d.margin:t.p-(d.top[1]?.p||0);
 const ext=Object.entries(mauNgoai).map(([id,m])=>({id,p:diemMau(m,r.dt)})).sort((a,b)=>b.p-a.p),e=ext[0],eg=e?e.p-(ext[1]?.p||0):0;
 const im=Array.from(r.xs,(p,i)=>({i,p})).sort((a,b)=>b.p-a.p),i=im[0],it=IMTEN[i?.i];
 const common=it&&i.p>=.58&&i.p-(im[1]?.p||0)>=.20;
 // Nhóm khác có mẫu riêng. Không so sánh xác suất ImageNet trực tiếp với điểm cosine.
 const bestKnown=d.top.find(z=>DO.some(k=>k.id===z.id))?.p||0;
 if(may&&e&&e.p>=.68&&eg>=.065&&e.p>=bestKnown+.045)return {name:NGOAI[e.id],group:'khac',score:e.p,source:'mẫu ngoài danh mục',strong:true};
 const known=DO.some(z=>z.id===t.id);
 if(known&&d.chac&&(!may||(gap>=.055&&t.p>=.62&&(!e||e.p<t.p+.015)))){
   const name=tenNhom(t.id,r.dt,r.xs);
   if(name||t.tuDoi)return {name:name||tim(t.id).ten,group:t.id,score:t.p,source:'mẫu chuyên biệt',strong:true,tuDoi:!!t.tuDoi};
 }
 if(common&&(!known||!d.chac||md==='san')&&(!e||e.p<.66))return {name:it[0],group:it[1],score:i.p,source:'AI phổ thông',strong:true};
 return {name:'',group:'khac',score:Math.max(t.p||0,e?.p||0),source:'chưa đủ căn cứ',strong:false};
}

/* ========== 5. CAMERA (cập nhật điều khiển và khả năng dùng trên điện thoại) ========== */
let luong=null,huong='environment',camRequest=0,camCount=0,dangThem=false;
const mayCham=matchMedia('(pointer:coarse)').matches||/Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
function thongBaoCam(t){for(const err of document.querySelectorAll('.camera-error')){err.textContent=t||'';err.hidden=!t;}}
function datKhung(){
  for(const id of ['cam1','cam2']){
    const k=$(id),v=k.querySelector('video');
    if(!v.videoWidth||!v.videoHeight||!k.clientWidth||!k.clientHeight)continue;
    const ty=Math.min(k.clientWidth/v.videoWidth,k.clientHeight/v.videoHeight);
    k.style.setProperty('--guide-size',Math.round(Math.min(v.videoWidth,v.videoHeight)*ty*.88)+'px');
  }
}
function dongLuong(){
  const previous=luong;luong=null;camCount=0;
  if(previous)previous.getTracks().forEach(t=>t.stop());
  for(const id of ['cam1','cam2']){const v=$(id).querySelector('video');v.pause();v.srcObject=null;$(id).style.removeProperty('--guide-size');}
}
function veCam(){
  for(const id of ['cam1','cam2']){
    const k=$(id),v=k.querySelector('video'),dong=id==='cam1'&&!!dongBang;
    if(luong&&v.srcObject!==luong){v.srcObject=luong;v.play().catch(()=>{});}
    k.querySelector('.msg').hidden=!!luong||dong;
    k.querySelector('.frame').hidden=!luong||dong;
  }
  for(const r of document.querySelectorAll('.cam-status-row')){r.hidden=!luong;for(const b of r.querySelectorAll('[data-camera-switch]'))b.hidden=camCount<2;}
  datKhung();nutCam();
}
function tatCam(){++camRequest;dongLuong();giu=false;veCam();}
async function batCam(){
  const req=++camRequest;dongLuong();veCam();thongBaoCam('');
  if(!navigator.mediaDevices?.getUserMedia){
    thongBaoCam('Camera trực tiếp cần trang HTTPS và trình duyệt hỗ trợ. Hãy mở bằng Chrome hoặc Safari, hoặc dùng Chụp ảnh / Chọn ảnh.');return;
  }
  let stream;
  try{stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:huong},width:{ideal:640},height:{ideal:480}}})}
  catch(e){if(req===camRequest){veCam();thongBaoCam('Chưa mở được camera. Hãy cấp quyền camera, đóng ứng dụng khác đang dùng camera, hoặc dùng Chụp ảnh / Chọn ảnh.');}return;}
  if(req!==camRequest){stream.getTracks().forEach(t=>t.stop());return;}
  luong=stream;camCount=mayCham?2:1;
  for(const track of stream.getVideoTracks()){track.addEventListener('ended',()=>{if(luong===stream){tatCam();thongBaoCam('Camera đã ngắt. Em có thể bật lại hoặc chọn ảnh.');}});}
  veCam();
  try{const dev=await navigator.mediaDevices.enumerateDevices();if(luong===stream){camCount=dev.filter(d=>d.kind==='videoinput').length;veCam();}}catch{}
}
function nutCam(){
  $('scan').disabled=!((lop||cloud.connected)&&!ban&&!cloud.busy&&!dangThem&&(luong||dongBang));for(const r of document.querySelectorAll('[name=m]'))r.disabled=ban||cloud.busy||(r.value==='online'&&!cloud.connected)||(r.value==='doi'&&duLop()<2)||(r.value==='gop'&&(!seedReady||duLop()<1))||(r.value==='seed'&&!seedReady);
  $('cap').disabled=!(lop&&luong&&!ban&&!dangThem);
  for(const id of ['pick1','snap1'])$(id).disabled=!(lop||cloud.connected)||ban||cloud.busy||dangThem;
  for(const id of ['pick2','snap2'])$(id).disabled=!lop||ban||dangThem;
}
document.querySelectorAll('[data-cam]').forEach(b=>b.onclick=batCam);
document.querySelectorAll('[data-camera-stop]').forEach(b=>b.onclick=()=>{tatCam();thongBaoCam('')});
document.querySelectorAll('[data-camera-switch]').forEach(b=>b.onclick=()=>{huong=huong==='environment'?'user':'environment';batCam()});
for(const id of ['cam1','cam2']){const v=$(id).querySelector('video');v.addEventListener('loadedmetadata',datKhung);v.addEventListener('resize',datKhung);if(typeof ResizeObserver!=='undefined')new ResizeObserver(datKhung).observe($(id));}
addEventListener('resize',datKhung);
$('nav').addEventListener('click',e=>{const t=e.target.closest('[data-t]')?.dataset.t;if(t==='lu'||t==='nk')tatCam();});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')tatCam();});
addEventListener('pagehide',()=>{if(luong)tatCam();});
function moAnh(id,chup){
  const f=$(id);if(chup){f.setAttribute('capture','environment');f.removeAttribute('multiple');}
  else{f.removeAttribute('capture');if(id==='f2')f.setAttribute('multiple','');}
  f.click();
}
for(const [btn,input] of [['snap1','f1'],['snap2','f2']]){
  const b=$(btn);if(mayCham)b.classList.add('show');b.onclick=()=>moAnh(input,true);
}
function catVuong(src,w,h,ti=1){const c=document.createElement('canvas');c.width=c.height=224;const s=Math.min(w,h)*ti;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,224,224);x.imageSmoothingQuality='high';x.drawImage(src,(w-s)/2,(h-s)/2,s,s,0,0,224,224);return c}
async function docAnh(f){const u=URL.createObjectURL(f);try{const i=new Image();i.src=u;await i.decode();return i}finally{setTimeout(()=>URL.revokeObjectURL(u),3000)}}

/* ========== V7. AI TRỰC TUYẾN: cấu hình chỉ dành cho giáo viên ========== */
const cloud={endpoint:'',code:'',connected:false,busy:false};
const ONLINE_MODEL='@cf/meta/llama-3.2-11b-vision-instruct';
function workerOrigin(text){
 const u=new URL(text.trim());
 if(u.protocol!=='https:'||!u.hostname.endsWith('.workers.dev')||u.username||u.password||u.port||u.pathname!=='/'||u.search||u.hash)throw Error('Nhập đúng địa chỉ HTTPS workers.dev, không thêm đường dẫn.');
 return u.origin;
}
function cloudError(status){
 return ({401:'Mã truy cập giáo viên không đúng.',403:'Trang này chưa được cho phép trong ALLOWED_ORIGINS.',429:'AI trực tuyến đang bị giới hạn lượt dùng hoặc hết hạn mức miễn phí.',503:'Worker chưa được cấu hình đầy đủ (AI, TEACHER_CODE).',502:'Mô hình AI chưa kích hoạt hoặc đang tạm thời không hoạt động.',413:'Ảnh quá lớn.',400:'Yêu cầu chưa hợp lệ.'})[status]||'AI trực tuyến không phản hồi đúng.';
}
async function cloudRequest(path,body,endpoint=cloud.endpoint,code=cloud.code){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),30000);
 try{
  const response=await fetch(workerOrigin(endpoint)+path,{method:'POST',mode:'cors',headers:{'Content-Type':'application/json','X-Teacher-Code':code},body:JSON.stringify(body),credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',signal:controller.signal,cache:'no-store'});
  if(!response.ok)throw Error(cloudError(response.status));
  const data=await response.json();if(!data.ok||data.model!==ONLINE_MODEL)throw Error('Phản hồi Worker không hợp lệ.');
  return data;
 }catch(e){if(e.name==='AbortError')throw Error('AI trực tuyến phản hồi quá lâu.');if(e instanceof TypeError)throw Error('Không kết nối được Worker. Kiểm tra mạng, địa chỉ và ALLOWED_ORIGINS.');throw e}
 finally{clearTimeout(timer)}
}
function cloudStatus(message,kind=''){const el=$('cloud-status');el.textContent=message;el.dataset.kind=kind;}
const cheDoMay=()=>!seedReady?'san':duLop()>=1?'gop':'seed';
function selectLocal(){document.querySelector('[value='+cheDoMay()+']').checked=true;}
function cloudControls(){
 for(const id of ['cloud-connect','cloud-activate','cloud-disconnect','cloud-endpoint','cloud-code','cloud-license'])$(id).disabled=ban||cloud.busy;
 $('cloud-disconnect').disabled=ban||cloud.busy||!cloud.connected;
 $('online-option').hidden=!cloud.connected;
}
async function setupCloud(activate){
 if(ban||cloud.busy)return;
 if(activate&&!$('cloud-license').checked){cloudStatus('Giáo viên cần đọc và đồng ý điều khoản sử dụng Llama trước khi kích hoạt.','error');return}
 let endpoint,code;
 try{endpoint=workerOrigin($('cloud-endpoint').value);code=$('cloud-code').value.trim()||(endpoint===cloud.endpoint?cloud.code:'');if(code.length<24||code.length>256)throw Error('Nhập mã truy cập giáo viên dài 24–256 ký tự.');}
 catch(e){cloudStatus(e.message,'error');return}
 cloud.busy=true;cloud.connected=false;selectLocal();nutCam();cloudControls();cloudStatus(activate?'Đang kích hoạt mô hình Llama Vision…':'Đang kiểm tra kết nối Worker…');
 try{
  await cloudRequest(activate?'/activate':'/health',activate?{accept:true}:{},endpoint,code);
  cloud.endpoint=endpoint;cloud.code=code;cloud.connected=true;
  $('cloud-code').value='';$('cloud-endpoint').value=endpoint;$('cloud-license').checked=false;
  document.querySelector('[value=online]').checked=true;
  cloudStatus(activate?'Đã kích hoạt. AI trực tuyến sẵn sàng để thử quét.':'Đã kết nối Worker. Nếu lần đầu sử dụng, giáo viên cần kích hoạt mô hình.','ok');
  if(dongBang){tiepTuc();kq.innerHTML=moDau}
 }catch(e){cloud.code='';cloud.endpoint='';cloud.connected=false;selectLocal();cloudStatus(e.message,'error')}
 finally{cloud.busy=false;nutCam();cloudControls()}
}
$('cloud-connect').onclick=()=>setupCloud(false);
$('cloud-activate').onclick=()=>setupCloud(true);
$('cloud-disconnect').onclick=()=>{
 cloud.endpoint='';cloud.code='';cloud.connected=false;$('cloud-code').value='';$('cloud-license').checked=false;selectLocal();cloudStatus('Đã ngắt kết nối. Đang dùng AI trên thiết bị.');nutCam();cloudControls();
 if(dongBang){tiepTuc();kq.innerHTML=moDau}
};
function showResult(){if(matchMedia('(max-width:820px)').matches&&!$('quet').hidden)kq.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'});}
function cloudReview(src,ti){
 return new Promise(resolve=>{
  kq.setAttribute('aria-busy','false');
  kq.innerHTML='<div class="scan-step">KIỂM TRA ẢNH TRƯỚC KHI GỬI</div><h2>Chỉ gửi ảnh đồ vật</h2><p>Giáo viên xem ảnh cắt bên dưới. Không gửi khuôn mặt học sinh, tên, giấy tờ thật hoặc dữ liệu cá nhân.</p><img id="cloud-preview" class="cloud-preview" alt="Ảnh đồ vật sẽ gửi đến AI trực tuyến"><label for="cloud-zoom">Điều chỉnh vùng ảnh (thu nhỏ vùng để loại nền)</label><input id="cloud-zoom" type="range" min="45" max="100" value="100" step="5"><label class="cloud-check"><input type="checkbox" id="cloud-reviewed"><span>Tôi là giáo viên/người lớn và đã kiểm tra: ảnh chỉ có đồ vật, không chứa dữ liệu cá nhân.</span></label><div class="confirm-actions"><button class="t" id="cloud-send" disabled>Gửi ảnh để nhận diện</button><button id="cloud-local">Dùng AI trên máy</button></div><button id="cloud-retake" class="retry-btn">Quét lại</button>';
  const c=document.createElement('canvas');c.width=c.height=640;let jpeg='';
  const render=()=>{const s=Math.min(src.width,src.height)*ti*(+$('cloud-zoom').value/100);const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,640,640);ctx.imageSmoothingQuality='high';ctx.drawImage(src,(src.width-s)/2,(src.height-s)/2,s,s,0,0,640,640);jpeg=c.toDataURL('image/jpeg',.84);$('cloud-preview').src=jpeg;$('cloud-reviewed').checked=false;$('cloud-send').disabled=true;};
  render();$('cloud-zoom').oninput=render;
  $('cloud-reviewed').onchange=()=>{$('cloud-send').disabled=!$('cloud-reviewed').checked};
  $('cloud-send').onclick=()=>{if($('cloud-reviewed').checked)resolve({kind:'send',image:jpeg})};
  $('cloud-local').onclick=()=>resolve({kind:'local'});
  $('cloud-retake').onclick=()=>resolve({kind:'retake'});
  showResult();
 })
}
async function localRecognize(c,w,h,ti,md){
 if(!lop)return {name:'',group:'khac',score:0,source:'AI cục bộ chưa sẵn sàng',notice:'Mô hình trên máy chưa sẵn sàng. Em có thể nhập tên đồ vật.'};
 const r=await nhin(catVuong(c,c.width,c.height,ti));let d=nhanTen(r,md);
 if((md==='seed'||md==='gop')&&seedReady&&!d.name&&Math.min(w,h)>=224){
  try{const d2=nhanTen(await nhin(catVuong(c,c.width,c.height,ti*.82)),md),d3=nhanTen(await nhin(catVuong(c,c.width,c.height,ti*.63)),md);
   if(d2.name&&d2.name===d3.name)d=d2.score>=d3.score?d2:d3;
   else if(d2.name&&!d3.name&&d2.score>=.80)d=d2;
   else if(d3.name&&!d2.name&&d3.score>=.80)d=d3;
  }catch{}
 }
 return d;
}

/* ========== 6. QUÉT ĐỒ VẬT ========== */
let dongBang=null,ban=false;
const cheDo=()=>document.querySelector('[name=m]:checked').value;
const kq=$('kq');
const moDau='<h2>Đây là đồ vật gì?</h2><p>Quét một đồ vật. AI nhận diện tên; em xác nhận và chọn nhóm phù hợp cho chiếc túi khẩn cấp.</p>';
kq.innerHTML=moDau;cloudControls();
function tiepTuc(){dongBang=null;const c=$('cam1').querySelector('canvas');c.hidden=true;$('cam1').querySelector('.msg').hidden=!!luong;$('cam1').querySelector('.frame').hidden=!luong;$('scan').textContent='Quét đồ vật';nutCam()}
async function quet(nguon,w,h,ti){
 if(ban||cloud.busy||(!lop&&!cloud.connected))return;ban=true;nutCam();cloudControls();
 kq.setAttribute('aria-busy','true');kq.innerHTML='<p class="processing">AI đang chuẩn bị ảnh…</p>';$('scan').textContent='Đang phân tích…';
 try{
  const c=$('cam1').querySelector('canvas'),scale=Math.min(1,1024/Math.max(w,h));
  c.width=Math.max(1,Math.round(w*scale));c.height=Math.max(1,Math.round(h*scale));c.getContext('2d').drawImage(nguon,0,0,c.width,c.height);c.hidden=false;$('cam1').querySelector('.msg').hidden=true;$('cam1').querySelector('.frame').hidden=true;dongBang=true;
  const md=cheDo();let d,actual=md,notice='';
  if(md==='online'){
   if(cloud.connected&&navigator.onLine!==false){
    const r=await cloudReview(c,ti);
    if(r.kind==='retake'){tiepTuc();kq.innerHTML=moDau;return}
    if(r.kind==='send'){
     kq.setAttribute('aria-busy','true');kq.innerHTML='<p class="processing">Llama Vision đang nhận diện đồ vật…</p>';
     try{const result=await cloudRequest('/recognize',{reviewed:true,image:r.image});
      const valid=[...DO,KHAC].some(x=>x.id===result.group);
      d={name:result.clear===true&&typeof result.name==='string'?result.name.trim().slice(0,60):'',group:valid?result.group:'khac',score:0,source:'Llama Vision · Cloudflare'};
     }catch(e){notice=e.message+' Chuyển sang AI trên thiết bị.'}
    }else notice='Không gửi ảnh. Đã chọn AI trên thiết bị.';
   }else notice='Không có kết nối trực tuyến. Chuyển sang AI trên thiết bị; ảnh không được gửi.';
   if(!d)actual=cheDoMay();
  }
  if(!d){kq.setAttribute('aria-busy','true');kq.innerHTML='<p class="processing">AI trên thiết bị đang phân tích…</p>';d=await localRecognize(c,w,h,ti,actual);}
  hienDoan({...d,notice:[notice,d.notice].filter(Boolean).join(' ')},actual);
 }catch(e){kq.innerHTML='<h2>AI chưa đọc được ảnh</h2><p>Hãy thử quét lại.</p>';console.error(e)}
 finally{ban=false;kq.setAttribute('aria-busy','false');$('scan').textContent=dongBang?(luong?'Quét đồ vật khác':'Quét tiếp'):'Quét đồ vật';nutCam();cloudControls();showResult()}
}
const esc6=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const danhSachKhac=kho.doc('khac_v7',[]);
function veKhac(){
 const box=$('other-list');if(!box)return;
 const names=danhSachKhac.slice(-20).reverse();$('other-count').textContent=danhSachKhac.length;
 box.innerHTML=names.length?names.map(x=>`<li>${esc6(x)}</li>`).join(''):'<li class="empty-other">Chưa có đồ vật khác.</li>';
 $('other-clear').hidden=!danhSachKhac.length;
}
function hienDoan(d,md){
 const has=!!d.name;let ten='', nameCorrect=null, done=false;
 kq.innerHTML=`<div class="scan-step">1 · NHẬN DIỆN TÊN</div><p class="ai-source">${md==='online'?'AI trực tuyến · Llama Vision':'AI trên thiết bị'}</p>${d.notice?`<p class="ai-notice">${esc6(d.notice)}</p>`:  ''}`+(has?
 `<h2>${esc6(d.name)}</h2><p>Đây là tên AI nhận diện. Em kiểm tra và xác nhận nhé.</p>
 <div class="confirm-actions"><button class="t" id="dung">Đúng, đây là ${esc6(d.name.toLowerCase())}</button><button id="sai">Sửa tên</button></div>`:
 '<h2>AI chưa nhận diện được tên</h2><p>Em hãy nhập tên đúng của đồ vật trong ảnh, không cần chụp lại.</p>')+
 `<form id="name-form" ${has?'hidden':''}><label for="tenvat">Tên đồ vật</label><input id="tenvat" required maxlength="60" autocomplete="off" placeholder="Ví dụ: khối Rubik, bút chì"><button class="t" type="submit">Xác nhận tên</button></form>
 <button id="quetlai" class="retry-btn" type="button">Quét lại (nếu ảnh chưa rõ)</button>`;
 const chonNhom=(name,correct)=>{
   ten=name;nameCorrect=correct;
   kq.innerHTML=`<div class="scan-step">2 · CHỌN NHÓM</div><h2>${esc6(ten)}</h2><p class="confirmed-name">✓ Tên đồ vật đã xác nhận</p><label for="that"><strong>Đồ vật thuộc nhóm nào?</strong></label>
   <select id="that"><option value="">Chọn nhóm đồ vật</option>${DO.map(x=>`<option value="${x.id}">${x.ten}</option>`).join('')}<option value="khac">Khác — ngoài 18 nhóm</option></select>
   <p id="group-help" class="sm" role="status"></p><div class="confirm-actions"><button class="t" id="save-group">Xác nhận nhóm</button><button id="edit-name">Sửa tên</button></div><button class="retry-btn" id="quetlai">Quét lại</button>`;
   if(d.group==='khac'||!has||correct===false)$('that').value='khac';
   $('edit-name').onclick=()=>{hienDoan({...d},md);$('name-form').hidden=false;$('tenvat').value=ten;$('tenvat').focus()};
   $('quetlai').onclick=()=>{tiepTuc();kq.innerHTML=moDau};
   $('save-group').onclick=()=>{
    const that=$('that').value;if(![...DO,KHAC].some(x=>x.id===that)){$('group-help').textContent='Em hãy chọn một nhóm.';$('that').focus();return}
    // Khi đã xác nhận đúng tên, tránh đưa đồ ngoài danh mục vào túi do chọn nhầm.
    if(/(?:^|\s)(dao|kéo|lưỡi dao)(?:\s|$)/i.test(ten)&&that!=='khac'){$('group-help').textContent='Đồ sắc nhọn cần xếp vào mục Khác. Chỉ người lớn xử lý.';return}
    if(nameCorrect===true&&d.group!==that&&!confirm('Nhóm em chọn khác nhóm AI phân loại ('+tim(d.group).ten+'). Hãy nhờ giáo viên kiểm tra. Xác nhận nhóm em chọn?'))return;
    if(done)return;done=true;
    nhatKy.push({luc:Date.now(),md,doan:has?d.group:'',that,aiName:has?d.name:'',objectName:ten,nameCorrect:nameCorrect,p:+(d.score||0).toFixed(3),source:d.source});if(nhatKy.length>1000)nhatKy.shift();kho.ghi('nk_v8',nhatKy);
    if(that==='khac'){if(!danhSachKhac.some(x=>x.toLocaleLowerCase('vi')===ten.toLocaleLowerCase('vi')))danhSachKhac.push(ten);if(danhSachKhac.length>100)danhSachKhac.shift();kho.ghi('khac_v7',danhSachKhac);veKhac()}
    ketLuan(that,ten);
   };
 };
 if(has){$('dung').onclick=()=>chonNhom(d.name,true);$('sai').onclick=()=>{$('name-form').hidden=false;$('tenvat').value='';$('tenvat').focus()}}
 $('name-form').onsubmit=e=>{e.preventDefault();const name=$('tenvat').value.trim().slice(0,60);if(!name)return;chonNhom(name,has?name.toLocaleLowerCase('vi')===d.name.toLocaleLowerCase('vi'):null)};
 $('quetlai').onclick=()=>{tiepTuc();kq.innerHTML=moDau};
}
function ketLuan(id,name){
 const x=tim(id),tt=tui.has(id),isOther=id==='khac';
 kq.innerHTML=`<div class="scan-step">3 · KẾT QUẢ PHÂN LOẠI</div><h2>${esc6(name)}</h2><p class="confirmed-name">✓ Đã xếp nhóm: ${isOther?'Khác':x.ten}</p><div class="v ${x.v}" data-group="${x.id}">${hinh(id)}<div><div class="big" style="font-size:24px">${isOther?'Đã lưu vào mục Khác':LOI[x.v]}</div>${isOther?'Không tính vào 8 món cần có. Em hỏi người lớn nếu nghĩ đồ này cần thiết.':x.vi}</div></div>
 <div class="row">${x.v==='take'&&id!=='balo'&&!tt?'<button class="p" id="bo">Bỏ vào túi</button>':''}<button id="tiep">Quét đồ vật khác</button></div>`;
 if($('bo'))$('bo').onclick=()=>{tui.add(id);kho.ghi('tui',[...tui]);veTui();$('bo').textContent='Đã bỏ vào túi';$('bo').disabled=true};
 $('tiep').onclick=()=>{tiepTuc();kq.innerHTML=moDau};
}
$('scan').onclick=()=>{if(dongBang){tiepTuc();kq.innerHTML=moDau;return}const v=$('cam1').querySelector('video');if(v.videoWidth)quet(v,v.videoWidth,v.videoHeight,.88)};
$('pick1').onclick=()=>moAnh('f1',false);
$('f1').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{const i=await docAnh(f);await quet(i,i.naturalWidth,i.naturalHeight,1)}catch{kq.innerHTML='<h2>Không mở được ảnh này</h2><p>Hãy chọn ảnh JPG hoặc PNG.</p>'}};
document.querySelectorAll('[name=m]').forEach(r=>r.onchange=()=>{if(dongBang){tiepTuc();kq.innerHTML=moDau}});

const tui=new Set(kho.doc('tui',[]));
function veTui(){const c=DO.filter(d=>d.can),n=c.filter(d=>tui.has(d.id)).length,them=DO.filter(d=>!d.can&&tui.has(d.id)).map(d=>d.ten.toLowerCase());
  $('bagt').textContent=`Túi khẩn cấp: ${n}/8 món cần có`;
  $('slots').innerHTML=c.map(d=>`<div class="slot${tui.has(d.id)?' on':''}">${hinh(d.id)}<br>${d.ten}</div>`).join('');
  $('bagm').innerHTML=(n===8?'Túi đã đủ! Sang mục Vượt lũ để thử tài. ':'')+(them.length?'Mang thêm: '+them.join(', ')+'. ':'')+(tui.size?'<br><button id="lam" style="margin-top:8px">Xếp túi mới</button>':'');
  if($('lam'))$('lam').onclick=()=>{tui.clear();kho.ghi('tui',[]);veTui()}}
veTui();veKhac();$('other-clear').onclick=()=>{if(confirm('Xóa danh sách đồ vật khác?')){danhSachKhac.length=0;kho.ghi('khac_v7',[]);veKhac()}};

/* ========== 7. DẠY AI ========== */
let dang='denpin';
function veLop(){
  $('cur').textContent=tim(dang).ten;
  $('cls').innerHTML=[NEN,...DO].map(d=>`<button class="cl" data-i="${d.id}" aria-pressed="${d.id===dang}">${hinh(d.id)}<span>${d.ten}</span><b>${(mau[d.id]||[]).length} ảnh</b></button>`).join('');
  $('cls').querySelectorAll('button').forEach(b=>b.onclick=()=>{dang=b.dataset.i;const y=$('cls').scrollTop;veLop();$('cls').scrollTop=y});
  const n=duLop();$('need').textContent=n>=2?`Đã đủ để dùng: ${n} loại có từ 5 ảnh trở lên. Nên dạy khoảng 30 ảnh mỗi loại, và dạy cả "Nền trống".`:'Dạy mỗi loại từ 5 ảnh trở lên, tốt nhất khoảng 30 ảnh. Nên dạy cả "Nền trống" để AI biết lúc không có đồ vật.';
  const du=DO.filter(d=>d.can&&(mau[d.id]||[]).length>=30).length;$('need').textContent+=` Tám món cần có: ${du}/8 món đã đủ 30 ảnh.`;
  $('gop-note').textContent=n>=1?`Đang dùng thêm ${Object.values(mau).reduce((s,d)=>s+d.length,0)} ảnh đội đã chụp`:'Mở khi đội đã dạy ít nhất 1 loại, từ 5 ảnh trở lên';
  $('mdoi').disabled=n<2;$('mgop').disabled=n<1||!seedReady;if((n<2&&$('mdoi').checked)||(n<1&&$('mgop').checked))document.querySelector('[value=seed]').checked=true}
async function hoc(canvas,id){const r=await nhin(canvas);(mau[id]??=[]).push(r.dt)}
function luuMau(){veLop();if(!kho.ghi('mau',goi()))$('capm').textContent='Bộ nhớ trình duyệt đã đầy hoặc bị chặn. Hãy bấm Sao lưu để giữ dữ liệu.'}
let giu=false,dangChup=false;
async function chup(){if(dangChup||dangThem||!lop||!luong)return;dangChup=true;giu=true;const id=dang,v=$('cam2').querySelector('video');let n=0;
  do{if(!luong||!v.videoWidth)break;await hoc(catVuong(v,v.videoWidth,v.videoHeight,.88),id);n++;$('capm').textContent=`Đã chụp ${n} ảnh cho "${tim(id).ten}".`;await new Promise(r=>setTimeout(r,180))}while(giu&&n<100);
  dangChup=false;luuMau()}
$('cap').onpointerdown=e=>{if(e.button)return;chup()};for(const e of['pointerup','pointercancel','blur'])addEventListener(e,()=>giu=false);
$('cap').oncontextmenu=e=>e.preventDefault();$('cap').style.touchAction='none';
$('cap').onkeydown=e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();chup()}};$('cap').onkeyup=()=>giu=false;
$('pick2').onclick=()=>moAnh('f2',false);
$('f2').onchange=async e=>{const fs=[...e.target.files],id=dang;e.target.value='';if(!lop||dangThem||!fs.length)return;dangThem=true;nutCam();let n=0,l=0;
  $('capm').textContent='Đang thêm 0/'+fs.length+' ảnh…';
  try{for(const f of fs){try{const i=await docAnh(f);await hoc(catVuong(i,i.naturalWidth,i.naturalHeight),id);n++}catch{l++}
  $('capm').textContent='Đang xử lý '+(n+l)+'/'+fs.length+' ảnh…';}
  $('capm').textContent=`Đã thêm ${n} ảnh cho "${tim(id).ten}".`+(l?` ${l} tệp không đọc được.`:'');luuMau();}
  finally{dangThem=false;nutCam();}};
$('delc').onclick=()=>{if(!(mau[dang]||[]).length)return;$('ask').hidden=false;$('ask').firstElementChild.textContent=`Xóa ${mau[dang].length} ảnh của "${tim(dang).ten}"?`;const id=dang;$('ask').querySelector('[data-y]').onclick=()=>{mau[id]=[];$('ask').hidden=true;luuMau()}};
$('ask').querySelector('[data-n]').onclick=()=>$('ask').hidden=true;
$('exp').onclick=()=>taiVe('du-lieu-day-AI.json',JSON.stringify(goi()),'application/json');
$('expweb').onclick=()=>{const g=goi();if(!Object.keys(g).length){$('capm').textContent='Đội chưa có ảnh nào để xuất.';return}
  taiVe('du-lieu-doi.js','/* Dữ liệu ảnh thật do đội chụp: chỉ gồm các con số đặc trưng, không có ảnh. Chép đè lên tệp cùng tên trên GitHub. */\nwindow.DU_LIEU_DOI='+JSON.stringify(g)+';\n','text/javascript');$('capm').textContent='Đã xuất du-lieu-doi.js. Chép đè tệp này lên GitHub để máy nào mở trang cũng dùng được ảnh đội đã dạy.'};
$('imp').onclick=()=>$('f3').click();
$('f3').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{const n=napMau(JSON.parse(await f.text()));if(!n)throw 0;luuMau();$('capm').textContent=`Đã mở bản sao lưu có ${n} ảnh.`}catch{$('capm').textContent='Tệp này không phải bản sao lưu của chương trình.'}};
veLop();if(duLop()>=1&&seedReady)$('mgop').checked=true;

/* ========== 8. VƯỢT LŨ ========== */
/* Âm thanh đúng, sai: máy tự tạo nốt nhạc, không cần tệp âm thanh. Chỉ phát khi học sinh bấm trả lời. */
let amBat=kho.doc('am',true)!==false,loa=null;
function phat(dung){
  if(!amBat)return;
  try{
    const A=window.AudioContext||window.webkitAudioContext;if(!A)return;
    loa??=new A();if(loa.state!=='running')loa.resume();
    // [tần số Hz, bắt đầu sau bao nhiêu giây, kéo dài bao nhiêu giây]
    const not=dung?[[523,0,.16],[659,.12,.16],[784,.24,.34]]:[[330,0,.2],[262,.2,.36]];
    for(const [f,sau,dai] of not){
      const t=loa.currentTime+.03+sau,o=loa.createOscillator(),g=loa.createGain();
      o.type=dung?'triangle':'sine';o.frequency.value=f;
      g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.22,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+dai);
      o.connect(g).connect(loa.destination);o.start(t);o.stop(t+dai+.03);
    }
  }catch(e){console.warn('Không phát được âm thanh',e)}
}
function veAm(){$('am-nut').textContent='Âm thanh: '+(amBat?'Bật':'Tắt');$('am-nut').setAttribute('aria-pressed',amBat)}
$('am-nut').onclick=()=>{amBat=!amBat;kho.ghi('am',amBat);veAm();if(amBat)phat(true)};veAm();
let cau=0,diem=0,muc=0;
function nuoc(){$('wat').style.transform=`translateY(${-muc*26}px)`}
function hoi(){const q=$('q');
  if(cau>=CAU.length){q.innerHTML=`<h2>Đúng ${diem}/${CAU.length} câu</h2><p>${diem===CAU.length?'Cả bản an toàn. Em hãy kể lại các quy tắc này cho em nhỏ và gia đình.':'Hãy chơi lại để nhớ những câu còn sai, rồi cùng gia đình bàn về lối đi an toàn và nơi gặp nhau.'}</p><button class="p" id="lai">Chơi lại</button>`;$('lai').onclick=()=>{cau=diem=muc=0;nuoc();hoi()};return}
  const c=CAU[cau],o=c.a.map((t,i)=>({t,i})).sort(()=>Math.random()-.5);
  q.innerHTML=`<p class="sm">Tình huống ${cau+1}/${CAU.length}</p><h2>${c.q}</h2>${o.map(x=>`<button class="op" data-i="${x.i}">${x.t}</button>`).join('')}<div id="gt"></div>`;
  q.querySelectorAll('.op').forEach(b=>b.onclick=()=>{const d=b.dataset.i==='0';phat(d);if(d){diem++;muc=Math.max(0,muc-1)}else muc=Math.min(6,muc+2);nuoc();
    q.querySelectorAll('.op').forEach(z=>{z.disabled=true;if(z.dataset.i==='0')z.classList.add('r')});if(!d)b.classList.add('x');
    $('gt').innerHTML=`<p><b>${d?'Đúng rồi.':'Chưa đúng, nước dâng lên!'}</b> ${c.g}</p><button class="p" id="sau">${cau+1<CAU.length?'Tình huống tiếp theo':'Xem kết quả'}</button>`;$('sau').onclick=()=>{cau++;hoi()};$('sau').focus()})}
hoi();

/* ========== 9. NHẬT KÝ ========== */
const nhatKy=kho.doc('nk_v8',[]);
const tenMd=m=>m==='online'?'AI trực tuyến · Llama Vision':m==='doi'?'Ảnh đội dạy':m==='gop'?'AI trên thiết bị + ảnh đội dạy':m==='seed'?'AI trên thiết bị':'AI phổ thông V4';
function veNK(){
 const n=nhatKy.length,d=nhatKy.filter(x=>x.nameCorrect===true).length,k=nhatKy.filter(x=>!x.aiName).length;
 $('num').innerHTML=`<div><b>${n}</b>lần quét</div><div><b>${n?pt(d/n):'–'}</b>AI nhận diện đúng tên</div><div><b>${k}</b>lần AI chưa nhận ra</div>`;
 $('tl').innerHTML='<tr><th>AI nhận diện</th><th>Tên xác nhận</th><th>Nhóm đã chọn</th><th>Kết quả</th><th>Nguồn AI</th></tr>'+(nhatKy.slice(-15).reverse().map(x=>`<tr><td>${esc6(x.aiName||'Chưa nhận ra')}</td><td>${esc6(x.objectName)}</td><td>${tim(x.that).ten}</td><td>${x.nameCorrect===true?'Đúng tên':x.aiName?'Sai tên':'Nhập tên'}</td><td>${esc6(tenMd(x.md))}</td></tr>`).join('')||'<tr><td colspan="5">Chưa có lần quét nào.</td></tr>');
 const g={};for(const x of nhatKy){const o=g[x.that]??=[0,0];o[1]++;if(x.nameCorrect===true)o[0]++}
 $('ti').innerHTML='<tr><th>Nhóm</th><th>Đúng tên / tổng</th></tr>'+Object.entries(g).map(([i,o])=>`<tr><td>${tim(i).ten}</td><td>${o[0]} / ${o[1]}</td></tr>`).join('')
 veMaTran();
}
/* Bảng nhầm lẫn: chỉ tính các lần quét học sinh đã xác nhận */
const COT_TRONG='chuanhan';
function tinhMaTran(md){
 const ds=nhatKy.filter(x=>md==='tat'||x.md===md),thuTu=[...DO.map(d=>d.id),'khac'],hang=thuTu.filter(i=>ds.some(x=>x.that===i));
 const doan=x=>x.aiName?(x.doan||'khac'):COT_TRONG,cot=thuTu.filter(i=>ds.some(x=>doan(x)===i||x.that===i)).concat(COT_TRONG);
 return {n:ds.length,dung:ds.filter(x=>doan(x)===x.that).length,trong:ds.filter(x=>!x.aiName).length,hang,cot,o:(h,c)=>ds.filter(x=>x.that===h&&doan(x)===c).length};
}
const tenCot=i=>i===COT_TRONG?'Chưa nhận ra':tim(i).ten;
function veMaTran(){
 const s=$('mt-md'),cu=s.value,co=['seed','gop','san','doi','online'].filter(m=>nhatKy.some(x=>x.md===m));
 s.innerHTML='<option value="tat">Tất cả chế độ</option>'+co.map(m=>`<option value="${m}">${tenMd(m)}</option>`).join('');s.value=co.includes(cu)?cu:'tat';
 const m=tinhMaTran(s.value);$('mt-csv').disabled=!m.n;
 $('mt-tong').textContent=m.n?`Đúng nhóm ${m.dung}/${m.n} lần (${pt(m.dung/m.n)}) · nhầm ${m.n-m.dung-m.trong} · chưa nhận ra ${m.trong}`:'Chưa có lần quét nào. Hãy quét đồ vật thật và xác nhận kết quả để có số liệu.';
 $('mt').innerHTML=m.n?'<tr><th>Đồ vật thật</th>'+m.cot.map(c=>`<th>${tenCot(c)}</th>`).join('')+'</tr>'+m.hang.map(h=>`<tr><td>${tenCot(h)}</td>`+m.cot.map(c=>{const v=m.o(h,c);return `<td class="${!v?'':c===h?'dg':c===COT_TRONG?'cn':'sg'}">${v||'·'}</td>`}).join('')+'</tr>').join(''):'';
}
$('mt-md').onchange=veMaTran;
$('mt-csv').onclick=()=>{const m=tinhMaTran($('mt-md').value);taiVe('bang-nham-lan.csv','\ufeff'+[['Đồ vật thật \\ AI đoán',...m.cot.map(tenCot)],...m.hang.map(h=>[tenCot(h),...m.cot.map(c=>m.o(h,c))]),[],['Đúng nhóm',m.dung,'Tổng số lần quét',m.n]].map(r=>r.map(csv6).join(';')).join('\r\n'),'text/csv')};
const csv6=x=>'"'+String(x??'').replace(/^([=+@-])/,"'"+'$1').replace(/"/g,'""')+'"';
$('csv').onclick=()=>taiVe('nhat-ky-v8.csv','\ufeff'+['Thời gian;Tên AI nhận diện;Tên học sinh xác nhận;Nhóm AI phân loại;Nhóm học sinh chọn;Kết quả tên;Chế độ',...nhatKy.map(x=>[new Date(x.luc).toLocaleString('vi-VN'),x.aiName||'Chưa nhận ra',x.objectName,x.doan?tim(x.doan).ten:'',tim(x.that).ten,x.nameCorrect===true?'Đúng tên':x.aiName?'Sai tên':'Nhập tên',tenMd(x.md)].map(csv6).join(';'))].join('\r\n'),'text/csv');
$('clr').onclick=()=>$('clra').hidden=false;$('clra').querySelector('[data-n]').onclick=()=>$('clra').hidden=true;
$('clra').querySelector('[data-y]').onclick=()=>{nhatKy.length=0;kho.ghi('nk_v8',[]);$('clra').hidden=true;veNK()};

$('nav').onclick=e=>{const t=e.target.dataset.t;if(!t)return;for(const b of $('nav').children)b.setAttribute('aria-selected',b===e.target);for(const s of['quet','day','lu','nk'])$(s).hidden=s!==t;if(t==='nk')veNK();document.querySelectorAll('video').forEach(v=>v.srcObject&&v.play().catch(()=>{}))};

setTimeout(()=>moMoHinh().then(()=>{$('st').textContent=seedReady?'AI cục bộ đã sẵn sàng · Có thể dùng ngay, không gửi ảnh.':'AI phổ thông đã sẵn sàng; chưa tải được mẫu nhận diện cục bộ. Hãy mở lại tệp.';if(!seedReady){document.querySelector('[value=seed]').disabled=true;if(!cloud.connected&&!seedReady)document.querySelector('[value=san]').checked=true;document.querySelector('.seed-more').open=true};nutCam();cloudControls()}).catch(e=>{console.error(e);$('st').textContent='Chưa mở được AI cục bộ. Có thể kết nối AI trực tuyến hoặc mở lại bằng Chrome/Edge mới.';nutCam();cloudControls()}),60);
}
