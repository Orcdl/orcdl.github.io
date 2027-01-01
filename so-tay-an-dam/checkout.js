(function(){
  var PLANS={
    andam:{name:'Sổ tay ăn dặm 3 bữa',amount:59000,code:'AN DAM'},
    combo:{name:'Combo 2 cuốn',amount:109000,code:'COMBO'},
    nntc:{name:'Ngôn ngữ tích cực với con',amount:79000,code:'NNTC'}
  };
  var BANK_BIN='970415', ACCOUNT='100887872745';
  var plan=document.body.dataset.plan||'andam';
  var $=function(id){return document.getElementById(id)};
  var toast=$('toast'),tt;
  function show(m){toast.textContent=m;toast.hidden=false;clearTimeout(tt);tt=setTimeout(function(){toast.hidden=true},1800)}
  function track(name,p){p=p||{};try{if(window.fbq)fbq('trackCustom',name,p);if(window.gtag)gtag('event',name,p)}catch(e){}}
  // Tên sách gửi sang Analytics
  var GA={andam:'an_dam',nntc:'nntc',combo:'combo'},BOOK=plan;

  // VietQR (chuẩn EMVCo/NAPAS), CRC16-CCITT
  function tlv(id,v){return id+String(v.length).padStart(2,'0')+v}
  function crc16(s){var c=0xFFFF;for(var i=0;i<s.length;i++){c^=s.charCodeAt(i)<<8;for(var j=0;j<8;j++)c=(c&0x8000)?((c<<1)^0x1021)&0xFFFF:(c<<1)&0xFFFF}return c.toString(16).toUpperCase().padStart(4,'0')}
  function vietqr(amount,content){
    var p=tlv('00','01')+tlv('01','12')+tlv('38',tlv('00','A000000727')+tlv('01',tlv('00',BANK_BIN)+tlv('01',ACCOUNT))+tlv('02','QRIBFTTA'))
      +tlv('53','704')+tlv('54',String(amount))+tlv('58','VN')+tlv('62',tlv('08',content))+'6304';
    return p+crc16(p);
  }
  function phone(){return ($('sdt').value||'').replace(/\D/g,'').slice(0,11)}
  // Kênh khách đến, lấy từ utm_source trên link, ghi vào nội dung chuyển khoản: NNTC TT 09...
  var SRC=(function(){
    var m={tiktok:'TT',facebook:'FB',threads:'TH'},v='';
    try{v=m[(new URLSearchParams(location.search).get('utm_source')||'').toLowerCase()]||''}catch(e){}
    try{if(v)sessionStorage.setItem('liti_src',v);else v=sessionStorage.getItem('liti_src')||''}catch(e){}
    return /^(TT|FB|TH)$/.test(v)?v:'';
  })();
  function content(){var p=phone();return PLANS[plan].code+(SRC?' '+SRC:'')+(p?' '+p:'')}
  function money(n){return n.toLocaleString('vi-VN').replace(/,/g,'.')+'đ'}

  // Vẽ mã QR ra PNG (mỗi ô 16px, viền trắng 4 ô); trả về '' nếu trình duyệt không vẽ được
  function png(q){
    try{
      var n=q.getModuleCount(),s=16,m=4,c=document.createElement('canvas'),x=c.getContext('2d');
      c.width=c.height=(n+m*2)*s;
      x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.fillStyle='#000';
      for(var i=0;i<n;i++)for(var j=0;j<n;j++)if(q.isDark(i,j))x.fillRect((j+m)*s,(i+m)*s,s,s);
      var u=c.toDataURL('image/png');return u.indexOf('data:image/png')===0?u:'';
    }catch(e){return ''}
  }

  function render(){
    var P=PLANS[plan],nd=content();
    $('sum-name').textContent=P.name; $('sum-amt').textContent=money(P.amount);
    $('sum-nd').textContent=nd; $('nd').textContent=nd;
    document.querySelectorAll('.picked button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.plan===plan)});
    if(typeof qrcode!=='function')return; // giữ mã QR tĩnh nếu thư viện chưa tải
    var q=qrcode(0,'M');q.addData(vietqr(P.amount,nd));q.make();
    var url=png(q)||q.createDataURL(8,4);
    $('qr').innerHTML='<img alt="Mã VietQR '+money(P.amount)+', nội dung '+nd+'" src="'+url+'">';
    var a=$('save-qr');a.href=url;a.download='QR-LITI-'+P.code.replace(' ','')+(url.indexOf('data:image/png')===0?'.png':'.gif');
  }
  function choose(p,jump){plan=p;render();track('choose_'+p,{package:GA[p]});if(jump)$('dat-mua').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}

  document.querySelectorAll('.plan [data-plan]').forEach(function(b){b.addEventListener('click',function(){choose(b.dataset.plan,true)})});
  document.querySelectorAll('.picked [data-plan]').forEach(function(b){b.addEventListener('click',function(){choose(b.dataset.plan,false)})});
  $('sdt').addEventListener('input',render);

  function copy(v){
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(v).then(function(){show('Đã chép: '+v)},function(){show('Bấm giữ để sao chép')})}
    else show('Bấm giữ để sao chép');
  }
  document.querySelectorAll('[data-copy]').forEach(function(b){b.addEventListener('click',function(){copy(b.dataset.copy);track('copy_account',{package:GA[plan]})})});
  $('copy-nd').addEventListener('click',function(){copy(content());track('copy_note',{package:GA[plan]})});
  document.querySelectorAll('[data-ev]').forEach(function(a){a.addEventListener('click',function(){
    var ev=a.dataset.ev,pos=a.dataset.pos;
    track(ev,ev==='save_qr'||ev==='zalo'?{package:GA[plan]}:null);
    // Mọi nút đọc thử gửi thêm một sự kiện chung, kèm vị trí của nút
    if(pos){track('sample_open',{book:GA[BOOK],position:pos});leadBuy()}
  })});
  // Dùng trong khung đọc thử (doc-thu.js)
  window.LITI={track:track,book:GA[BOOK],name:PLANS[BOOK].name,price:money(PLANS[BOOK].amount),pick:function(){plan=BOOK;render()}};

  // iPhone, iPad: mở bảng chia sẻ để chọn "Lưu hình ảnh" vào thư viện. Máy khác tải thẳng file PNG
  var IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
  $('save-qr').addEventListener('click',function(e){
    var a=this,f;
    if(!IOS||!navigator.canShare||!navigator.share||a.href.indexOf('data:image/png')!==0)return;
    try{
      var b=atob(a.href.split(',')[1]),u=new Uint8Array(b.length);
      for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);
      f=new File([u],a.download,{type:'image/png'});
      if(!navigator.canShare({files:[f]}))return;
    }catch(err){return}
    e.preventDefault();
    navigator.share({files:[f]}).catch(function(err){if(err&&err.name!=='AbortError')show('Bấm giữ vào mã QR để lưu ảnh')});
  });

  // Thanh dính: mới vào thì nổi nút đọc thử; đã mở đọc thử hoặc đã tới bảng giá thì nổi nút mua
  var sticky=$('sticky');
  function leadBuy(){
    sticky.querySelectorAll('.btn').forEach(function(b){
      var buy=b.getAttribute('href')==='#chon-goi';
      b.classList.toggle('solid',buy);b.classList.toggle('ghost',!buy);
    });
  }
  // Ẩn thanh dính khi đang ở bảng giá hoặc thanh toán
  if('IntersectionObserver' in window){
    var seen=new Set();
    var io=new IntersectionObserver(function(es){es.forEach(function(e){e.isIntersecting?seen.add(e.target):seen.delete(e.target);if(e.isIntersecting&&e.target.id==='chon-goi')leadBuy()});sticky.classList.toggle('hide',seen.size>0)},{threshold:.15});
    ['chon-goi','dat-mua'].forEach(function(id){io.observe($(id))});
  }
  window.addEventListener('load',render);
  render();
})();
