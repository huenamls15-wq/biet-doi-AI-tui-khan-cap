(() => {
  'use strict';
  const el=id=>document.getElementById(id);
  const intro={quet:['Sẵn sàng trước mùa mưa lũ','Cùng AI nhận biết đồ vật, tự kiểm tra và chuẩn bị chiếc túi khẩn cấp cho gia đình.'],day:['Dạy AI từ những bức ảnh của em','Thu thập mẫu thật, gắn nhãn và kiểm tra khả năng nhận dạng của AI.'],lu:['Thử thách kỹ năng an toàn','Luyện tập lựa chọn phù hợp trước, trong và sau mưa lũ.'],nk:['AI học được những gì?','Theo dõi kết quả nhận dạng đã được xác nhận và lưu minh chứng của đội.']};
  function refreshIntro(){const active=el('nav').querySelector('[aria-selected="true"]');const d=intro[active?.dataset.t]||intro.quet;el('page-title').textContent=d[0];el('page-desc').textContent=d[1];}
  const observe=(target,fn,opts={childList:true,subtree:true,characterData:true})=>{if(target){new MutationObserver(fn).observe(target,opts);fn();}};
  observe(el('nav'),refreshIntro,{attributes:true,subtree:true,attributeFilter:['aria-selected']});
  observe(el('slots'),()=>{const n=el('slots').querySelectorAll('.slot.on').length;const p=Math.round(n/8*100);el('bagpct').textContent=p+'%';el('bagfill').style.width=p+'%';el('bagprogress').setAttribute('aria-valuenow',String(n));});
  observe(el('cls'),()=>{let n=0,t=0;el('cls').querySelectorAll('.cl b').forEach(x=>{const a=parseInt(x.textContent,10)||0;if(a>0)n++;t+=a;});el('class-count').textContent=n;el('image-count').textContent=t;});
  observe(el('st'),()=>{const t=el('st').textContent;el('st').dataset.ready=String(t.includes('sẵn sàng'));el('st').dataset.error=String(t.includes('Chưa mở được'));});
  observe(el('q'),()=>{const n=el('q').querySelector('p.sm');el('quiz-progress').textContent=n?.textContent||'Kết quả';});
  function renderCompare(){let rows=[];const root=el('mode-compare');root.replaceChildren();try{const a=JSON.parse(localStorage.getItem('tuikc_nk_v8')||'[]');if(Array.isArray(a))rows=a;}catch{const note=document.createElement('p');note.textContent='Không đọc được dữ liệu lưu trên thiết bị. Hãy dùng nhật ký chính hoặc tải CSV.';root.append(note);return;} const total=parseInt(el('num').querySelector('b')?.textContent,10)||0;if(total!==rows.length){const note=document.createElement('p');note.textContent='Nhật ký chưa lưu đầy đủ trên thiết bị. Hãy tải CSV để giữ số liệu.';root.append(note);return;}for(const [key,title] of [['online','AI trực tuyến · Llama Vision'],['seed','AI trên thiết bị'],['gop','AI trên thiết bị + ảnh đội dạy'],['san','AI phổ thông V4'],['doi','Ảnh đội em đã dạy']]){const a=rows.filter(r=>r&&r.md===key),n=a.length,d=a.filter(r=>r.nameCorrect===true).length,u=a.filter(r=>!r.aiName).length;const card=document.createElement('div');card.className='mode-card';const h=document.createElement('h4');h.textContent=title;const value=document.createElement('strong');value.textContent=n?Math.round(d/n*100)+'%':'—';const bar=document.createElement('div');bar.className='mode-bar';bar.setAttribute('role','img');bar.setAttribute('aria-label',n?`${d} trên ${n} lần đúng`:'Chưa có dữ liệu');const fill=document.createElement('span');fill.style.width=(n?d/n*100:0)+'%';bar.append(fill);const details=document.createElement('p');details.textContent=n?`${d} đúng · ${n-d-u} sai · ${u} chưa chắc · ${n} lần quét`:'Chưa có lần quét đã xác nhận.';card.append(h,value,bar,details);root.append(card);}}
  observe(el('num'),renderCompare);
})();
(() => {
  'use strict';
  // Mapping is presentation only; classifications, selections and all AI logic remain original.
  const items = ['nuoc','doan','thuoc','denpin','pin','giayto','coi','aomua','radio','quanao','dt','balo','o','gau','bong','maytinh','sach','lua','nen','khac'];
  const names = ['Nước uống','Đồ ăn khô','Thuốc, đồ sơ cứu','Đèn pin','Pin dự phòng','Giấy tờ quan trọng','Còi','Áo mưa','Radio chạy pin','Quần áo khô','Điện thoại','Ba lô','Ô (dù)','Thú bông','Quả bóng, bóng bay','Máy tính, ti vi','Sách, truyện','Nến, bật lửa, diêm','Nền trống (không có đồ)','Đồ vật khác'];
  const norm=s=>s.trim().replace(/\s+/g,' ').toLocaleLowerCase('vi');
  const byName=Object.fromEntries(names.map((name,i)=>[norm(name),items[i]]));
  function art(id){
    let i=items.indexOf(id);if(i<0)i=19;
    const el=document.createElement('span');el.className='art3d';el.setAttribute('aria-hidden','true');el.dataset.art=id;
    el.style.setProperty('--art-x',(i%5)*25+'%');
    el.style.setProperty('--art-y',(Math.floor(i/5)/3)*100+'%');
    return el;
  }
  const byId=id=>document.getElementById(id);
  const emblem=byId('bag-emblem');if(emblem)emblem.append(art('balo'));
  function decorate(parent,id){
    if(!parent||parent.querySelector(':scope > .art3d'))return;
    parent.insertBefore(art(id),parent.firstChild);parent.classList.add('art-ready');
  }
  const descriptions = {"nuoc": {"name": "Nước uống", "text": "Nước lũ rất bẩn. Cần nước sạch để uống trong nhiều ngày."}, "doan": {"name": "Đồ ăn khô", "text": "Chọn đồ để được lâu, ăn ngay không cần nấu, như lương khô, bánh."}, "thuoc": {"name": "Thuốc, đồ sơ cứu", "text": "Để băng vết thương và uống thuốc đang dùng. Trẻ em chỉ dùng thuốc khi người lớn đưa."}, "denpin": {"name": "Đèn pin", "text": "Lũ thường làm mất điện. Đèn pin giúp nhìn đường và báo hiệu."}, "pin": {"name": "Pin dự phòng", "text": "Giữ cho đèn pin và điện thoại dùng được lâu hơn."}, "giayto": {"name": "Giấy tờ quan trọng", "text": "Nhờ bố mẹ bọc trong túi chống nước."}, "coi": {"name": "Còi", "text": "Thổi còi để gọi cứu giúp, đỡ mất sức hơn la hét."}, "aomua": {"name": "Áo mưa", "text": "Giữ người khô và ấm khi phải đi trong mưa."}};
  function slots(){byId('slots').querySelectorAll('.slot').forEach((el,i)=>{const id=items[i];decorate(el,id);el.dataset.detail=id;el.setAttribute('role','button');el.setAttribute('tabindex','0');el.setAttribute('aria-label','Xem công dụng: '+(descriptions[id]?.name||'Đồ vật')+(el.classList.contains('on')?', đã có trong túi':', chưa có trong túi'));});}
  function openDetail(el){const id=el.dataset.detail,d=descriptions[id];if(!d)return;const detail=byId('object-detail');byId('detail-art').replaceChildren(art(id));byId('detail-name').textContent=d.name;byId('detail-text').textContent=d.text;byId('detail-status').textContent=el.classList.contains('on')?'Đã có trong túi':'Chưa có trong túi — hãy quét và xác nhận.';detail.hidden=false;detail.dataset.selected=id;}
  byId('slots').addEventListener('click',e=>{const el=e.target.closest('.slot[data-detail]');if(el)openDetail(el);});
  byId('slots').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){const el=e.target.closest('.slot[data-detail]');if(el){e.preventDefault();openDetail(el);}}});
  byId('detail-close').addEventListener('click',()=>{const detail=byId('object-detail'),selected=detail.dataset.selected;detail.hidden=true;byId('slots').querySelector('[data-detail="'+selected+'"]')?.focus();});
  function classes(){byId('cls').querySelectorAll('.cl').forEach(el=>decorate(el,el.dataset.i));}
  function result(){const root=byId('kq'),card=root.querySelector('.v'),title=root.querySelector('h2');if(card&&title)decorate(card,card.dataset.group||byName[norm(title.textContent)]||'khac');}
  function watch(id,fn){const e=byId(id);if(!e)return;new MutationObserver(fn).observe(e,{childList:true,subtree:true});fn();}
  watch('slots',()=>{slots();const detail=byId('object-detail');if(!detail.hidden&&detail.dataset.selected){const el=byId('slots').querySelector('[data-detail="'+detail.dataset.selected+'"]');if(el)byId('detail-status').textContent=el.classList.contains('on')?'Đã có trong túi':'Chưa có trong túi — hãy quét và xác nhận.';}});watch('cls',classes);watch('kq',result);
})();
(() => {
  'use strict';
  const $=id=>document.getElementById(id),nav=$('nav'),main=document.querySelector('main.wrap');
  let selected='';
  const phone=()=>matchMedia('(max-width:820px)').matches;
  const movement=()=>matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth';
  function syncTab(){
    const active=nav.querySelector('[aria-selected="true"]');if(!active)return;
    const t=active.dataset.t;main.dataset.screen=t;
    for(const b of nav.querySelectorAll('[role="tab"]'))b.tabIndex=b===active?0:-1;
    if(selected&&selected!==t&&phone())requestAnimationFrame(()=>window.scrollTo({top:0,behavior:movement()}));
    selected=t;
  }
  new MutationObserver(syncTab).observe(nav,{attributes:true,subtree:true,attributeFilter:['aria-selected']});syncTab();
  nav.addEventListener('keydown',e=>{
    const tabs=[...nav.querySelectorAll('[role="tab"]')],i=tabs.indexOf(document.activeElement);
    let k;if(e.key==='ArrowRight')k=(i+1+tabs.length)%tabs.length;else if(e.key==='ArrowLeft')k=(i-1+tabs.length)%tabs.length;else if(e.key==='Home')k=0;else if(e.key==='End')k=tabs.length-1;else return;
    e.preventDefault();tabs[k].focus();tabs[k].click();
  });
  const quick=$('quick-class'),cls=$('cls');
  function syncClass(){
    const buttons=[...cls.querySelectorAll('.cl')],active=buttons.find(b=>b.getAttribute('aria-pressed')==='true');
    if(!buttons.length)return;
    const options=buttons.map(b=>{const o=document.createElement('option');o.value=b.dataset.i;const name=b.querySelector('span:not(.art3d)')?.textContent||b.dataset.i;const count=b.querySelector('b')?.textContent||'0 ảnh';o.textContent=name+' · '+count;return o;});
    quick.replaceChildren(...options);quick.value=active?.dataset.i||options[0].value;
  }
  new MutationObserver(syncClass).observe(cls,{childList:true,subtree:true});syncClass();
  quick.addEventListener('change',()=>{const b=[...cls.querySelectorAll('.cl')].find(b=>b.dataset.i===quick.value);b?.click();});
  $('kq').addEventListener('click',e=>{if(e.target.closest('#tiep, #quetlai')&&phone())requestAnimationFrame(()=>$('cam1').scrollIntoView({behavior:movement(),block:'start'}));});
  const artNames=['Nước uống','Đồ ăn khô','Thuốc, đồ sơ cứu','Đèn pin','Pin dự phòng','Giấy tờ quan trọng','Còi','Áo mưa','Radio chạy pin','Quần áo khô','Điện thoại','Ba lô','Ô (dù)','Thú bông','Quả bóng, bóng bay','Máy tính, ti vi','Sách, truyện','Nến, bật lửa, diêm','Nền trống (không có đồ)','Đồ vật khác'];
  function candidates(){
    const top=$('kq').querySelector('.top');if(!top)return;
    const children=[...top.children];for(let j=0;j<children.length;j+=3){
      const label=children[j];if(label.dataset.enhanced)continue;
      const name=label.textContent.trim(),i=artNames.indexOf(name);if(i<0)continue;
      const img=document.createElement('span');img.className='art3d candidate-art';img.setAttribute('aria-hidden','true');
      img.style.setProperty('--art-x',(i%5)*25+'%');img.style.setProperty('--art-y',(Math.floor(i/5)/3)*100+'%');
      const text=document.createElement('span');text.textContent=name;label.replaceChildren(img,text);label.dataset.enhanced='1';label.classList.add('candidate-label');
    }
  }
  new MutationObserver(candidates).observe($('kq'),{childList:true,subtree:true});candidates();
  function quizProgress(){
    const t=$('quiz-progress').textContent,match=t.match(/(\d+)\s*\/\s*(\d+)/);
    const total=match?Number(match[2]):13,value=match?Number(match[1]):13;
    $('quiz-meter').setAttribute('aria-valuemax',String(total));
    $('quiz-meter').setAttribute('aria-valuenow',String(value));
    $('quiz-meter-fill').style.width=Math.min(100,value/total*100)+'%';
  }
  new MutationObserver(quizProgress).observe($('quiz-progress'),{childList:true,subtree:true,characterData:true});quizProgress();
  $('q').addEventListener('click',e=>{if((e.target.closest('#sau')||e.target.closest('#lai'))&&phone())requestAnimationFrame(()=>$('q').scrollIntoView({behavior:movement(),block:'start'}));});
  // The detail is rendered under the gallery. Bring it into view on small screens.
  $('slots').addEventListener('click',e=>{if(e.target.closest('.slot')&&phone())requestAnimationFrame(()=>$('object-detail').scrollIntoView({behavior:movement(),block:'nearest'}));});
  $('slots').addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest('.slot')&&phone())requestAnimationFrame(()=>$('object-detail').scrollIntoView({behavior:movement(),block:'nearest'}));});
})();
