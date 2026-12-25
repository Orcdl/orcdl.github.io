// Đọc thử theo câu hỏi: bấm thẻ, mở đúng trang sổ trong khung xem ngay trên trang.
// Ảnh trong khung chỉ tải khi mở. Đóng bằng nút ×, phím Esc, bấm ra ngoài hoặc nút Back.
(function(){
  // Trang khác dùng chung khung này thì khai báo window.LITI_DOC_THU={decks:{...},pdf:'...'} trước khi tải file
  var CFG=window.LITI_DOC_THU||{};
  var PDF=CFG.pdf||'xem-thu.pdf';
  var DECKS=CFG.decks||{
    sang:{title:'Sáng nay con ăn gì?',pages:[
      {src:'doc-thu/tra-cuu-sang.webp',cap:'Tra cứu nhanh bữa sáng · trang 3 trong sổ',
       alt:'Trang tra cứu nhanh bữa sáng: danh sách 37 món sáng, mỗi món có số thứ tự, tên món và số trang'},
      {src:'doc-thu/mon-02-chao-ca-hoi.webp',cap:'Bữa sáng · Món 2/121 · trang 54 trong sổ',
       alt:'Công thức cháo cá hồi bí đỏ mồng tơi cho bé từ 7 tháng: nguyên liệu, các bước làm, mẹo LITI và cách tách cho bé tự cầm'}
    ]},
    blw:{title:'Đút thìa hay để con tự bốc?',pages:[
      {src:'doc-thu/blw-va-dut-thia.webp',cap:'Mở đầu · Sổ kết hợp BLW và đút thìa · trang 7 trong sổ',
       alt:'Trang mở đầu: BLW là gì, một ngày trong sổ có lúc mẹ đút có lúc con tự ăn, và bảng muốn biết gì thì mở trang nào'},
      {src:'doc-thu/vai-tro-me-va-be.webp',cap:'Phần 1 · Vai trò của mẹ và của bé · trang 12 trong sổ. Bản đọc thử làm mờ nửa dưới trang.',
       alt:'Trang vai trò của mẹ và của bé: mẹ quyết định ăn món gì, lúc nào, ở đâu; bé quyết định có ăn hay không, ăn nhiều hay ít'}
    ]},
    tuan:{title:'Tuần này nấu món gì cho đỡ trùng?',pages:[
      {src:'doc-thu/tuan-1-be-8-9-thang.webp',cap:'Phần 4 · Thực đơn tuần 1, bé 8–9 tháng · trang 36 trong sổ. Giỏ đi chợ của tuần ở trang 35. Bản đọc thử chỉ hiện 3 ngày đầu.',
       alt:'Bảng thực đơn 7 ngày tuần 1 cho bé 8–9 tháng, mỗi ngày có món sáng, trưa, tối kèm số món và ô đánh dấu đã nấu'},
      {src:'doc-thu/tuan-1-be-10-12-thang.webp',cap:'Phần 5 · Thực đơn tuần 1, bé 10–12 tháng · trang 44 trong sổ. Giỏ đi chợ của tuần ở trang 43. Bản đọc thử chỉ hiện 2 ngày đầu.',
       alt:'Bảng thực đơn 7 ngày tuần 1 cho bé 10–12 tháng: sáng cháo đặc, trưa món tự bốc, tối cơm nát, kèm số món'}
    ]},
    sach:{title:'Đọc thử 18 trang',pages:[
      {src:'doc-thu/trang-01.webp',cap:'Bìa sổ',alt:'Bìa sổ'},
      {src:'doc-thu/trang-02.webp',cap:'Mục lục · trang 2 trong sổ',alt:'Mục lục · trang 2 trong sổ'},
      {src:'doc-thu/tra-cuu-sang.webp',cap:'Tra cứu nhanh bữa sáng · trang 3 trong sổ',alt:'Tra cứu nhanh bữa sáng · trang 3 trong sổ'},
      {src:'doc-thu/trang-04.webp',cap:'Tra cứu nhanh bữa trưa tự bốc · trang 4 trong sổ',alt:'Tra cứu nhanh bữa trưa tự bốc · trang 4 trong sổ'},
      {src:'doc-thu/trang-05.webp',cap:'Tra cứu nhanh bữa tối · trang 5 trong sổ',alt:'Tra cứu nhanh bữa tối · trang 5 trong sổ'},
      {src:'doc-thu/trang-06.webp',cap:'Dùng sổ này thế nào · trang 6 trong sổ',alt:'Dùng sổ này thế nào · trang 6 trong sổ'},
      {src:'doc-thu/blw-va-dut-thia.webp',cap:'Mở đầu · Sổ kết hợp BLW và đút thìa · trang 7 trong sổ',alt:'Mở đầu · Sổ kết hợp BLW và đút thìa · trang 7 trong sổ'},
      {src:'doc-thu/trang-08.webp',cap:'Phần 1 · Bắt đầu khi nào · trang 11 trong sổ',alt:'Phần 1 · Bắt đầu khi nào · trang 11 trong sổ'},
      {src:'doc-thu/vai-tro-me-va-be.webp',cap:'Phần 1 · Vai trò của mẹ và của bé · trang 12 trong sổ. Phần còn lại có trong bản đầy đủ.',alt:'Phần 1 · Vai trò của mẹ và của bé · trang 12 trong sổ'},
      {src:'doc-thu/trang-10.webp',cap:'Phần 2 · Lộ trình tháng 6 và tháng 7 · trang 23 trong sổ. Phần còn lại có trong bản đầy đủ.',alt:'Phần 2 · Lộ trình tháng 6 và tháng 7 · trang 23 trong sổ'},
      {src:'doc-thu/trang-11.webp',cap:'Phần 3 · Lộ trình tháng 8 và tháng 9 · trang 29 trong sổ. Phần còn lại có trong bản đầy đủ.',alt:'Phần 3 · Lộ trình tháng 8 và tháng 9 · trang 29 trong sổ'},
      {src:'doc-thu/tuan-1-be-8-9-thang.webp',cap:'Phần 4 · Thực đơn tuần 1, bé 8–9 tháng · trang 36 trong sổ. Phần còn lại có trong bản đầy đủ.',alt:'Phần 4 · Thực đơn tuần 1, bé 8–9 tháng · trang 36 trong sổ'},
      {src:'doc-thu/tuan-1-be-10-12-thang.webp',cap:'Phần 5 · Thực đơn tuần 1, bé 10–12 tháng · trang 44 trong sổ. Phần còn lại có trong bản đầy đủ.',alt:'Phần 5 · Thực đơn tuần 1, bé 10–12 tháng · trang 44 trong sổ'},
      {src:'doc-thu/trang-14.webp',cap:'Mở đầu chương Bữa sáng · trang 51 trong sổ',alt:'Mở đầu chương Bữa sáng · trang 51 trong sổ'},
      {src:'doc-thu/mon-02-chao-ca-hoi.webp',cap:'Bữa sáng · Món 2/121 · trang 54 trong sổ',alt:'Bữa sáng · Món 2/121 · trang 54 trong sổ'},
      {src:'doc-thu/trang-16.webp',cap:'Bữa trưa · Món 39/121 · trang 93 trong sổ. Phần còn lại có trong bản đầy đủ.',alt:'Bữa trưa · Món 39/121 · trang 93 trong sổ'},
      {src:'doc-thu/trang-17.webp',cap:'Bữa tối · Món 83/121 · trang 138 trong sổ. Phần còn lại có trong bản đầy đủ.',alt:'Bữa tối · Món 83/121 · trang 138 trong sổ'},
      {src:'doc-thu/trang-18.webp',cap:'Hết phần đọc thử · Bản đầy đủ có gì',alt:'Hết phần đọc thử · Bản đầy đủ có gì'}
    ]}
  };

  var $=function(id){return document.getElementById(id)};
  var dlg=$('viewer');
  if(!dlg||typeof dlg.showModal!=='function'){
    // Trình duyệt quá cũ: thẻ mở luôn bản đọc thử PDF
    document.querySelectorAll('button[data-deck]').forEach(function(b){b.addEventListener('click',function(){window.open(PDF,'_blank')})});
    return;
  }
  var track=$('v-track'),title=$('v-title'),count=$('v-count'),cap=$('v-cap');
  var prev=$('v-prev'),next=$('v-next'),zoom=$('v-zoom');
  var deck=null,idx=0,opener=null,afterClose=null;
  var smooth=function(){return matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'};
  function track_(n){try{if(window.gtag)gtag('event',n)}catch(e){}}

  function update(){
    var n=deck.pages.length,p=deck.pages[idx];
    count.textContent='Trang '+(idx+1)+'/'+n;
    cap.textContent=p.cap;
    prev.disabled=idx===0; next.disabled=idx===n-1;
  }
  function setZoom(on){
    dlg.classList.toggle('zoomed',on);
    zoom.setAttribute('aria-pressed',on);
    zoom.textContent=on?'Thu nhỏ':'Phóng to';
    var s=track.children[idx];
    if(s){s.scrollTop=0;s.scrollLeft=0}
    track.scrollLeft=idx*track.clientWidth;
    if(on)track_('viewer_zoom');
  }
  function go(i){
    if(!deck)return;
    i=Math.max(0,Math.min(deck.pages.length-1,i));
    if(dlg.classList.contains('zoomed'))setZoom(false);
    idx=i; update();
    track.scrollTo({left:i*track.clientWidth,behavior:smooth()});
  }

  function open(key,btn,start){
    deck=DECKS[key]; if(!deck)return;
    // Đang mở khung mà bấm sang tập trang khác thì chỉ thay trang, không mở thêm khung
    var swap=dlg.open;
    if(!swap)opener=btn;
    dlg.querySelectorAll('[data-deck]').forEach(function(b){b.style.display=b.dataset.deck===key?'none':''});
    idx=Math.max(0,Math.min(deck.pages.length-1,start||0));
    title.textContent=deck.title;
    track.innerHTML='';
    deck.pages.forEach(function(p,i){
      var s=document.createElement('div');s.className='v-slide';
      s.setAttribute('role','group');s.setAttribute('aria-roledescription','trang');
      s.setAttribute('aria-label','Trang '+(i+1)+' trên '+deck.pages.length);
      var im=new Image();im.alt=p.alt;im.width=1192;im.height=1685;im.decoding='async';if(Math.abs(i-idx)>1)im.loading='lazy';im.src=p.src;
      im.addEventListener('dblclick',function(){setZoom(!dlg.classList.contains('zoomed'))});
      s.appendChild(im);track.appendChild(s);
    });
    setZoom(false);update();
    if(swap){track.scrollLeft=idx*track.clientWidth;$('v-close').focus();return}
    dlg.showModal();
    document.documentElement.classList.add('v-open');
    track.scrollLeft=idx*track.clientWidth;
    // Không để trình duyệt tự kéo trang về chỗ cũ khi lùi lịch sử lúc đóng khung
    try{history.scrollRestoration='manual';history.pushState({litiViewer:1},'')}catch(e){}
    $('v-close').focus();
  }
  // Mọi cách đóng đều đi qua đây: lùi lại mục lịch sử đã thêm, để nút Back không đưa khách rời trang
  function requestClose(then){
    afterClose=then||null;
    if(history.state&&history.state.litiViewer)history.back(); else finishClose();
  }
  function finishClose(){
    if(!dlg.open)return;
    dlg.close();
    document.documentElement.classList.remove('v-open');
    dlg.classList.remove('zoomed');
    var then=afterClose;afterClose=null;deck=null;
    if(then)then(); else if(opener)opener.focus({preventScroll:true});
    try{history.scrollRestoration='auto'}catch(e){}
  }

  document.querySelectorAll('[data-deck]').forEach(function(b){
    b.addEventListener('click',function(e){
      if(e.ctrlKey||e.metaKey||e.shiftKey)return; // vẫn cho mở PDF ở thẻ mới
      e.preventDefault();open(b.dataset.deck,b,(+b.dataset.page||1)-1);
    });
  });
  window.addEventListener('popstate',function(){if(dlg.open)finishClose()});
  dlg.addEventListener('cancel',function(e){e.preventDefault();requestClose()});
  dlg.addEventListener('click',function(e){if(e.target===dlg)requestClose()});
  $('v-close').addEventListener('click',function(){requestClose()});
  prev.addEventListener('click',function(){go(idx-1)});
  next.addEventListener('click',function(){go(idx+1)});
  zoom.addEventListener('click',function(){setZoom(!dlg.classList.contains('zoomed'))});
  $('v-buy').addEventListener('click',function(e){
    e.preventDefault();
    requestClose(function(){
      var t=$('chon-goi');t.scrollIntoView({behavior:smooth()});
      t.setAttribute('tabindex','-1');t.focus({preventScroll:true});
    });
  });
  dlg.addEventListener('keydown',function(e){
    if(dlg.classList.contains('zoomed'))return;
    if(e.key==='ArrowLeft'){e.preventDefault();go(idx-1)}
    else if(e.key==='ArrowRight'){e.preventDefault();go(idx+1)}
  });
  // Vuốt ngang (cuộn có snap) thì cập nhật số trang
  var t;
  track.addEventListener('scroll',function(){
    if(!deck||dlg.classList.contains('zoomed'))return;
    clearTimeout(t);t=setTimeout(function(){
      if(!deck)return; // khung đã đóng trong lúc chờ
      var i=Math.round(track.scrollLeft/Math.max(1,track.clientWidth));
      if(i!==idx){idx=i;update()}
    },80);
  },{passive:true});
  window.addEventListener('resize',function(){if(deck&&!dlg.classList.contains('zoomed'))track.scrollLeft=idx*track.clientWidth});
})();
