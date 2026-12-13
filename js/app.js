/* BẢN LÀNG SỐ – HỌC CHỮ MỖI NGÀY · V6 · mã giao diện
   Dữ liệu tách riêng: js/lo-trinh.js (341 mục bài), js/data.js (bài minh họa), js/media.js (tệp),
   js/hoc-lieu-v6.js (10 bài đầu Học vần, sinh tự động), js/bai-hoc-v6.js (trình học V6).
   V8: có đăng nhập (máy chủ may-chu/). Tiến độ vẫn lưu trên máy và được js/tai-khoan.js gửi lên tài khoản (BLS_DONG_BO).
   Tiến độ lưu trong localStorage của trình duyệt (khóa: banlangso-v3). */
{
const D=window.BLS;
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const ic=(id,cls)=>`<svg viewBox="0 0 24 24" aria-hidden="true"${cls?` class="${cls}"`:''}><use href="#${id}"/></svg>`;
const SPK=ic('i-spk');
const ARROW='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M5 12h12M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
/* ảnh thật nếu có tệp trong assets/images, nếu thiếu thì giữ hình vẽ tạm */
const IMG=(window.BLS_MEDIA||{}).IMAGES||{};
const V6D=window.BLS_V6||null;if(V6D)Object.entries(V6D.IMAGES).forEach(([k,v])=>{if(!IMG[k])IMG[k]=v});
const imgOr=(key,alt,fallback,cls,style)=>`<span class="imgbox ${cls||''}" data-img="${key}"${style?` style="${style}"`:''}><img src="${IMG[key][0]}" alt="${alt}" decoding="async">${fallback}</span>`;
const coach=w=>imgOr('co-giao-ban-lang','',`<svg viewBox="0 0 220 330" aria-hidden="true"><use href="#coV3"/></svg>`,'coachimg',`width:${w}px`);
const LET=D.LETTERS,LESSONS=D.LESSONS,POOL=D.POOL,STAGES=D.STAGES;
/* lộ trình 341 mục bài (V5) */
const LTD=window.BLS_LO_TRINH||{lessons:[],cau_truc:[]};
const LT=LTD.lessons,BYMA={};LT.forEach(x=>BYMA[x.ma_bai]=x);
const isDemo=L=>L.loai!=='chinh-thuc';
const DEMO=LESSONS.map((L,i)=>i).filter(i=>isDemo(LESSONS[i]));
const contentIdx=ma=>LESSONS.findIndex(L=>L.id===ma&&L.loai==='chinh-thuc');
/* trạng thái học liệu: 'chua' chưa xây dựng | 'cho' chờ GV duyệt | 'duyet' đã duyệt, học được */
const hlState=ma=>{if(window.BLS_AN&&window.BLS_AN[ma])return 'chua';if(V6D&&V6D.BAI[ma])return 'thu';const i=contentIdx(ma);return i<0?'chua':LESSONS[i].trangThai==='da-duyet'?'duyet':'cho'};
const HLL={chua:'Đang phát triển',cho:'Chờ GV duyệt',thu:'Dùng thử · chờ GV duyệt',duyet:'Có thể học'};
const canLearn=h=>h==='duyet'||h==='thu';
const am=ch=>(LET[ch]||{}).am||ch;

/* ---------- hình minh họa tự vẽ ---------- */
const PIC={
 na:'<svg viewBox="0 0 120 120" role="img" aria-label="Quả na"><ellipse cx="60" cy="110" rx="34" ry="5" fill="#173B32" opacity=".15"/><path d="M60 14c3-6 10-8 14-6-5 1-9 4-11 9" fill="#5A3A1E"/><circle cx="60" cy="66" r="42" fill="#7DB35A"/>'+[[42,40],[60,34],[78,40],[30,58],[50,54],[70,54],[90,58],[36,78],[56,74],[76,74],[92,80],[46,94],[66,94],[82,96]].map(([x,y])=>`<path d="M${x-9} ${y}q9-10 18 0q-9 10-18 0z" fill="#9BCB78" stroke="#5E9443" stroke-width="2"/>`).join('')+'<path d="M48 20l12 6 12-6" fill="none" stroke="#3E6B2B" stroke-width="4" stroke-linecap="round"/></svg>',
 ca:'<svg viewBox="0 0 120 120" role="img" aria-label="Cái ca"><ellipse cx="56" cy="108" rx="36" ry="6" fill="#173B32" opacity=".15"/><path d="M84 46c18 0 20 30 0 32" fill="none" stroke="#165C43" stroke-width="10"/><path d="M24 34h64l-6 70H30Z" fill="#2F7A57"/><path d="M24 34h64l-1 12H25Z" fill="#165C43"/><ellipse cx="56" cy="34" rx="32" ry="7" fill="#9FCFC3"/><path d="M34 60h40" stroke="#E9BC56" stroke-width="5"/></svg>',
 co:'<svg viewBox="0 0 220 330" role="img" aria-label="Cô giáo"><use href="#coV3"/></svg>'
};
PIC.na=imgOr('qua-na','Quả na',PIC.na,'pic');PIC.ca=imgOr('cai-ca','Cái ca',PIC.ca,'pic');PIC.co=imgOr('co-giao-ban-lang','Cô giáo',PIC.co,'pic');

/* minh họa 6 chặng (200×124) */
const ART=[
 '<rect width="200" height="124" fill="#DDEFE3"/><path d="M0 100q50-20 100-8t100-6v38H0z" fill="#9CCB8A"/><path d="M40 34c20-8 40-6 60 4 20-10 40-12 60-4v62c-20-8-40-6-60 4-20-10-40-12-60-4z" fill="#fff" stroke="#165C43" stroke-width="3"/><path d="M100 38v62" stroke="#165C43" stroke-width="2"/><text x="70" y="82" text-anchor="middle" font-size="40" font-weight="800" fill="#C2410C" font-family="Be Vietnam Pro,sans-serif">A</text><text x="130" y="82" text-anchor="middle" font-size="40" font-weight="800" fill="#C2410C" font-family="Be Vietnam Pro,sans-serif">a</text>',
 '<rect width="200" height="124" fill="#FFF3D9"/><rect x="30" y="16" width="120" height="96" rx="6" fill="#fff" stroke="#E5D6A8" stroke-width="2"/>'+[32,48,64,80,96].map(y=>`<path d="M34 ${y}h112" stroke="#F0C8C8" stroke-width="1"/>`).join('')+[50,70,90,110,130].map(x=>`<path d="M${x} 20v88" stroke="#F0C8C8" stroke-width="1"/>`).join('')+''+(window.BLS_MAU_CHU?'<g transform="translate(60 88) scale(16)" fill="none" stroke="#7A3FA8" stroke-width=".22" stroke-linecap="round" stroke-linejoin="round">'+window.BLS_MAU_CHU.CHU.a.s.map(d=>'<path d="'+d+'"/>').join('')+'</g>':'<text x="82" y="88" text-anchor="middle" font-size="62" font-weight="600" fill="#7A3FA8" font-family="Be Vietnam Pro,sans-serif">a</text>')+'<path d="M128 92l42-48 10 8-42 48-14 6z" fill="#E9BC56" stroke="#B5871F" stroke-width="2"/><circle cx="176" cy="66" r="16" fill="#F2C9A4"/>',
 '<rect width="200" height="124" fill="#E3EEF4"/><path d="M0 92q60-16 120-6t80-4v42H0z" fill="#B9D6CF"/><path d="M60 124c4-30 20-44 40-44s36 14 40 44z" fill="#24366A"/><circle cx="100" cy="56" r="20" fill="#F2C9A4"/><path d="M78 52c2-16 12-24 22-24s20 8 22 24c-6-6-14-9-22-9s-16 3-22 9z" fill="#2B3A67"/><circle cx="93" cy="58" r="2.2" fill="#1E1A17"/><circle cx="107" cy="58" r="2.2" fill="#1E1A17"/><path d="M94 66q6 4 12 0" stroke="#A23B2A" stroke-width="2" fill="none"/><path d="M72 104c10-6 20-6 28 0 8-6 18-6 28 0v18c-10-6-20-6-28 0-8-6-18-6-28 0z" fill="#fff" stroke="#165C43" stroke-width="2.5"/>',
 '<rect width="200" height="124" fill="#FBE9DF"/><path d="M28 70h104l-10 44H38z" fill="#B07A3C"/><path d="M34 84h92M38 98h84" stroke="#8A5A2C" stroke-width="3"/><circle cx="52" cy="60" r="15" fill="#D9412B"/><circle cx="80" cy="56" r="16" fill="#7DB35A"/><circle cx="108" cy="60" r="15" fill="#E9BC56"/><rect x="140" y="30" width="44" height="72" rx="8" fill="#5B6B70"/><rect x="146" y="36" width="32" height="16" rx="3" fill="#CFE6EA"/>'+[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${147+c*11}" y="${58+r*13}" width="8" height="9" rx="2" fill="#fff"/>`).join('')).join(''),
 '<rect width="200" height="124" fill="#E8E4F3"/><path d="M0 98q60-14 110-4t90-6v36H0z" fill="#C8D9C0"/><rect x="72" y="10" width="58" height="108" rx="12" fill="#173B32"/><rect x="78" y="20" width="46" height="86" rx="4" fill="#F7F4E9"/><rect x="84" y="28" width="30" height="12" rx="6" fill="#9FCFC3"/><rect x="88" y="46" width="30" height="12" rx="6" fill="#E9BC56"/><path d="M101 66l12 5v9c0 7-5 11-12 14-7-3-12-7-12-14v-9z" fill="#165C43"/><path d="M96 79l4 4 7-8" fill="none" stroke="#E9BC56" stroke-width="2.6"/><circle cx="150" cy="96" r="13" fill="#F2C9A4"/>',
 '<rect width="200" height="124" fill="#E4F1DC"/><path d="M0 104q70-14 120-6t80-4v30H0z" fill="#9CCB8A"/>'+[[52,1.0,'#7A6A5A','#5E5E5E'],[100,1.15,'#24366A','#1E1A17'],[146,.8,'#C2416B','#1E1A17']].map(([x,s,cl,hr])=>`<g transform="translate(${x} 124) scale(${s})"><path d="M-22 0c2-26 10-38 22-38s20 12 22 38z" fill="${cl}"/><circle cx="0" cy="-52" r="14" fill="#F2C9A4"/><path d="M-14 -54c0-10 6-16 14-16s14 6 14 16c-4-4-9-6-14-6s-10 2-14 6z" fill="${hr}"/><path d="M-5 -46q5 3 10 0" stroke="#A23B2A" stroke-width="1.6" fill="none"/></g>`).join('')
];

/* ---------- lưu tiến độ trên thiết bị ---------- */
const KEY='banlangso-v3'; /* giữ khóa cũ để không mất tiến độ V3 */
let S={};
try{S=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){S={}}
S.done=S.done||{};S.tests=S.tests||[];S.started=S.started||{};S.practice=S.practice||0;S.v5=S.v5||{last:null,lastBy:{}};S.v5.lastBy=S.v5.lastBy||{};S.v6kq=S.v6kq||{};
let storeOK=true;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){storeOK=false}try{window.BLS_DONG_BO&&window.BLS_DONG_BO(S)}catch(e){}};

/* ---------- giọng đọc tiếng Việt ---------- */
let viVoice=null,voices=[];
const FEMALE=/hoaimy|hoài my|linh|female|nữ|an\b|thu|mai|vi-vn-standard-a|vi-vn-wavenet-a|google/i;
function pickVoice(){
  try{voices=speechSynthesis.getVoices().filter(v=>/^vi(-|_|$)/i.test(v.lang))}catch(e){voices=[]}
  viVoice=voices.find(v=>FEMALE.test(v.name))||voices[0]||null;
  if(location.hash==='#tro-giup')renderVoice();
}
if('speechSynthesis' in window){pickVoice();try{speechSynthesis.addEventListener('voiceschanged',pickVoice)}catch(e){speechSynthesis.onvoiceschanged=pickVoice}}
function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('show');clearTimeout(toast.h);toast.h=setTimeout(()=>el.classList.remove('show'),5200)}
/* ---------- âm thanh: ưu tiên tệp MP3, giọng máy tiếng Việt chỉ là dự phòng ---------- */
const AUD=(window.BLS_MEDIA||{}).AUDIO||{};
if(V6D)Object.entries(V6D.AUDIO).forEach(([k,v])=>{if(!AUD[k])AUD[k]=v});
/* nhóm B (âm, tiếng, từ, câu, đánh vần): chỉ dùng tệp GV ghi âm/duyệt, không đọc bằng giọng máy */
const noTTS=id=>!!V6D&&((V6D.LOAI[id]||(AUD[id]||[])[3])==='B');
const BAIAUD={};LT.forEach(x=>BAIAUD[x.audio_ten_bai]=['bai',x.loi_doc_ten_bai,'Lộ trình – '+x.ma_bai]);
const audInfo=id=>AUD[id]||BAIAUD[id];
const audioPath=id=>audInfo(id)?`assets/audio/${audInfo(id)[0]}/${id}.mp3`:null;
const AST={};            /* trạng thái từng tệp: 'co' | 'thieu' */
let curAudio=null,warned=false,missWarned={};
/* V7.1: thanh "Đang phát" – Dừng, Nghe lại; chỉ một âm thanh phát tại một thời điểm */
const NP=document.createElement('div');NP.className='nowplay';NP.hidden=true;NP.setAttribute('role','status');NP.setAttribute('aria-live','polite');
NP.innerHTML='<span class="np-dot" aria-hidden="true"></span><span class="np-t"></span><button type="button" class="np-b" data-np="stop">Dừng</button><button type="button" class="np-b" data-np="again">Nghe lại</button><button type="button" class="np-x" data-np="close" aria-label="Đóng">×</button>';
document.addEventListener('DOMContentLoaded',()=>document.body.appendChild(NP));if(document.body)document.body.appendChild(NP);
let npId=null;
function npShow(id,on,may){npId=id;NP.querySelector('.np-t').textContent=(on?'Đang phát: ':'Vừa nghe: ')+((audInfo(id)||[])[1]||'')+(may?' (giọng máy tạm thời, chưa có tệp ghi âm)':'');NP.classList.toggle('on',!!on);NP.querySelector('[data-np="stop"]').hidden=!on;NP.hidden=false;clearTimeout(npShow.h);if(!on)npShow.h=setTimeout(()=>{NP.hidden=true},6000)}
NP.addEventListener('click',e=>{const b=e.target.closest('[data-np]');if(!b)return;const k=b.dataset.np;if(k==='stop'){const id=npId;stopSay();if(id)npShow(id,false)}else if(k==='again'){if(npId)play(npId)}else{stopSay();NP.hidden=true}});
function stopSay(){try{if(curAudio){curAudio.pause();curAudio.currentTime=0}}catch(e){}curAudio=null;try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}if(NP.classList.contains('on'))NP.hidden=true;NP.classList.remove('on')}
function ttsFallback(id){
  const t=audInfo(id)&&audInfo(id)[1];
  /* bản 27: mỗi lần bấm loa mà không có tiếng đều báo ngắn (trước đây chỉ báo lần đầu, lần sau bấm loa im lặng, người học tưởng hỏng máy) */
  if(noTTS(id)){toast('🔇 Chưa có tệp ghi âm của giáo viên cho mục này. Nhờ người hỗ trợ đọc mẫu nhé.');return}
  if(t&&viVoice&&'speechSynthesis' in window){
    try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='vi-VN';u.voice=viVoice;u.rate=.82;u.pitch=1.05;u.onstart=()=>npShow(id,true,1);u.onend=()=>npShow(id,false,1);speechSynthesis.speak(u);
      const nh=/^(pt|ss|tk|so|hinh|dau)-/.test(id)?id.split('-')[0]:id;if(!missWarned[nh]){missWarned[nh]=1;toast('Chưa có tệp ghi âm, đang dùng tạm giọng tiếng Việt của máy.')}return}catch(e){}
  }
  /* không có tệp MP3 và máy không có giọng tiếng Việt: KHÔNG dùng giọng nước ngoài, chỉ báo ngắn, bài học vẫn tiếp tục */
  missWarned[id]=1;toast('🔇 Mục này chưa có tiếng đọc trên máy này. Nhờ người hỗ trợ đọc giúp rồi học tiếp.')
}
/* lanThu: lần phát lại khi tệp lỗi tạm thời (mạng chập chờn). Chỉ chuyển sang giọng máy khi tải lại vẫn lỗi,
   để không bị đổi sang giọng máy (thường khác vùng miền) cả buổi học chỉ vì một lần mạng chập chờn. */
function play(id,lanThu){
  stopSay();
  const src=audioPath(id);
  if(!src){toast('Không tìm thấy mục âm thanh này.');return}
  if(AST[id]==='thieu')return ttsFallback(id);
  const a=new Audio(lanThu?src+'?t='+Date.now():src);a.preload='auto';curAudio=a;
  a.addEventListener('error',()=>{if(curAudio!==a)return;if(!lanThu&&navigator.onLine!==false){curAudio=null;return play(id,1)}AST[id]='thieu';curAudio=null;ttsFallback(id)},{once:true});
  a.addEventListener('playing',()=>{AST[id]='co';if(curAudio===a)npShow(id,true)});
  a.addEventListener('ended',()=>{if(curAudio===a){curAudio=null;npShow(id,false)}},{once:true});
  const pr=a.play();
  if(pr&&pr.catch)pr.catch(err=>{if(err&&err.name==='NotAllowedError'){toast('Trình duyệt chặn phát âm thanh. Bấm lại nút loa nhé.')}});
}
/* kiểm tra có tệp hay không, không phát tiếng */
function probe(id){return new Promise(res=>{const a=new Audio();let done=false;const fin=v=>{if(done)return;done=true;AST[id]=v==='co'?'co':(v==='thieu'?'thieu':AST[id]);res(v)};
  a.preload='metadata';a.addEventListener('loadedmetadata',()=>fin('co'),{once:true});a.addEventListener('error',()=>fin('thieu'),{once:true});setTimeout(()=>fin('khong-ro'),6000);a.src=audioPath(id)})}
window.BLS_play=play;
const IST={};
function imgState(im,ok){const box=im.parentNode;if(!box||!box.classList||!box.classList.contains('imgbox'))return;const k=box.dataset.img;IST[k]=ok?'co':'thieu';if(ok)box.classList.add('ok');else im.remove()}
document.addEventListener('load',e=>{if(e.target.tagName==='IMG')imgState(e.target,true)},true);
document.addEventListener('error',e=>{if(e.target.tagName==='IMG')imgState(e.target,false)},true);
const scanImgs=()=>$$('.imgbox>img').forEach(im=>{if(im.complete)imgState(im,im.naturalWidth>0)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-audio]');if(b)play(b.dataset.audio)});

/* ---------- hộp thoại ---------- */
let lastFocus=null;
function openSheet(html,label){lastFocus=document.activeElement;$('#sheet').innerHTML='<button class="x" aria-label="Đóng" data-close>×</button>'+html;$('#sheet').setAttribute('aria-label',label||'Hộp thoại');$('#dim').classList.add('show');$('#sheet .x').focus()}
function closeSheet(){$('#dim').classList.remove('show');if(lastFocus&&lastFocus.focus)lastFocus.focus()}
$('#dim').addEventListener('click',e=>{if(e.target.id==='dim'||e.target.closest('[data-close]'))closeSheet()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#dim').classList.contains('show'))closeSheet()});
function devSheet(name,extra){openSheet(`<div class="kick">ĐANG PHÁT TRIỂN</div><h2>${name}</h2><p style="font-size:19px">${extra||'Chưa có bài. Nội dung sẽ được bổ sung sau khi giáo viên duyệt ma trận học liệu.'}</p><div class="row" style="justify-content:flex-start;margin-top:20px"><button class="btn pri" data-close>Đã hiểu</button></div>`,name)}
function modeSheet(i){
  const L=LESSONS[i];
  openSheet(`<div class="kick">${L.id} · CHỌN CÁCH HỌC</div><h2>${L.title}</h2><p style="font-size:17px">${isDemo(L)?'<span class="tag wait">Chờ GV duyệt</span> Bài minh họa ở Khu thử nghiệm, chưa phải bài chính thức của giáo trình.':'<span class="tag ok">GV đã duyệt</span> Bài thuộc lộ trình chương trình.'} Không cần nhập tên.</p>
  <div class="modes">
   <button class="mode a" data-go="learn" data-i="${i}"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="22" fill="#165C43"/><path d="M17 13v18l14-9z" fill="#fff"/></svg><b>Học bài</b><span>${L.steps.length} bước: nghe, nhìn, ghép tiếng, tập viết, đọc.</span></button>
   <button class="mode" data-go="practice" data-i="${i}"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="22" fill="#E3F1E8"/><path d="M14 23l6 6 11-13" fill="none" stroke="#165C43" stroke-width="4" stroke-linecap="round"/></svg><b>Luyện tập</b><span>Biết đúng, chưa đúng ngay sau mỗi câu.</span></button>
   <button class="mode c" data-go="test" data-i="${i}"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="22" fill="#E9BC56"/><path d="M14 12h16v20H14zM18 18h8M18 23h8M18 28h5" fill="none" stroke="#173B32" stroke-width="2.6"/></svg><b>Tự kiểm tra</b><span>Nộp bài rồi mới xem kết quả. Không tính giờ.</span></button>
  </div>`,'Chọn cách học');
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(!b)return;closeSheet();const i=b.dataset.i==null?null:+b.dataset.i;
  if(b.dataset.go==='learn')startLesson(i,0);else startQuiz(b.dataset.go,i)});
$('#moreBtn').addEventListener('click',()=>openSheet(`<h2>Thêm</h2><div class="morelist"><a href="#danh-cho-gv" data-close class="chi-gv">${ic('i-users')}Dành cho GV</a><a href="#gioi-thieu" data-close>${ic('i-info')}Giới thiệu</a><a href="#tro-giup" data-close>${ic('i-help')}Trợ giúp</a></div>`,'Thêm mục'));

/* ---------- trạng thái bài ---------- */
const status=i=>{const L=LESSONS[i];return S.done[L.id]?'done':(S.started[L.id]!=null?'cur':'todo')};
const STL={done:'Đã học xong',cur:'Đang học',todo:'Chưa học'};
const STI={done:'i-check',cur:'i-play',todo:'i-dot'};
const curIdx=()=>DEMO.find(i=>status(i)==='cur')??-1;

/* ---------- trang chủ ---------- */
const MONIMG={tv:['chang-01','Tiếng Việt'],toan:['chang-04','Toán'],tnxh:['mon-tnxh','Tự nhiên và Xã hội']};
const TNXH_SVG='<svg viewBox="0 0 200 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="200" height="150" fill="#E4F1DC"/><circle cx="160" cy="34" r="18" fill="#E9BC56"/><path d="M0 118q50-26 100-10t100-8v50H0z" fill="#9CCB8A"/><path d="M58 118V78" stroke="#6B4423" stroke-width="6"/><circle cx="58" cy="66" r="24" fill="#5E9443"/><path d="M118 120l18-30 18 30z" fill="#A9773F"/><rect x="122" y="104" width="28" height="18" fill="#F7F4E9"/><path d="M24 136q10-8 20 0" stroke="#2F7A57" stroke-width="3" fill="none"/></svg>';
const kyCount=(m,k,ph)=>LT.filter(x=>x.mon_id===m&&x.ky===k&&(ph==null||x.phan===ph));
const avail=list=>list.filter(x=>canLearn(hlState(x.ma_bai)));
function renderMons(){
  const mons=LTD.cau_truc.map(c=>{const all=LT.filter(x=>x.mon_id===c.mon_id),[ik]=MONIMG[c.mon_id];
    return `<div class="mon"><span class="monimg">${imgOr(ik,'',c.mon_id==='tnxh'?TNXH_SVG:`<svg viewBox="0 0 200 124" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${ART[c.mon_id==='tv'?0:3]}</svg>`,'art')}</span><div class="bd"><h3>${c.mon}</h3><p>${all.length} mục bài · có học liệu <b>${avail(all).length}</b></p><div class="kys">${c.ky.map(k=>`<button class="btn ghost sm" data-path="${c.mon_id}|${k}|${c.mon_id==='tv'&&k===1?'HV':''}" aria-label="${c.mon}, kỳ ${k}, ${kyCount(c.mon_id,k).length} mục bài">Kỳ ${k}<small>${kyCount(c.mon_id,k).length} bài</small></button>`).join('')}</div>${c.mon_id==='tnxh'?'<p class="mnote">Học từ kỳ 2.</p>':''}</div></div>`}).join('');
  $('#mons').innerHTML=mons+`<div class="mon sup"><div class="bd"><h3>Khu bổ trợ</h3><p>${D.BOTRO.join(' · ')}</p><span class="tag dev">${ic('i-wrench')} Đang phát triển</span><p class="mnote">Không thuộc chương trình chính thức.</p><div class="kys"><button class="btn ghost sm" data-path="botro">Xem khu bổ trợ</button><button class="btn ghost sm" data-path="thu">Khu thử nghiệm</button></div></div></div>`;
}
function renderHome(){
  $('#stages').innerHTML=STAGES.map((s,i)=>`<button class="st" data-st="${i}" aria-label="Chặng ${i+1}: ${s.n}. Lối tắt tới ${s.tag||'khu bổ trợ'}">${imgOr('chang-0'+(i+1),'',`<svg viewBox="0 0 200 124" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${ART[i]}</svg>`,'art')}<div class="bd"><span class="num">CHẶNG ${String(i+1).padStart(2,'0')}</span><h3>${s.n}</h3>${s.sup?'<span class="tag dev">Đang phát triển</span><span class="tag">Bổ trợ</span>':`<span class="tag wait">${s.tag}</span>`}</div></button>`).join('');
  $('#startBtn span').textContent=S.v5.last&&BYMA[S.v5.last]?'HỌC TIẾP':'BẮT ĐẦU HỌC';
  renderMons();renderQuick();
}
$('#stages').addEventListener('click',e=>{const b=e.target.closest('[data-st]');if(!b)return;openPath(STAGES[+b.dataset.st].link)});
$('#startBtn').addEventListener('click',()=>{const m=S.v5.last&&BYMA[S.v5.last]?S.v5.last:LT[0]&&LT[0].ma_bai;if(m)focusLesson(m,false)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-path]');if(b){closeSheet();openPath(b.dataset.path)}});

function ringSVG(p){const r=40,C=2*Math.PI*r;return `<svg viewBox="0 0 96 96" role="img" aria-label="Hoàn thành ${p}%"><circle cx="48" cy="48" r="${r}" fill="none" stroke="var(--line)" stroke-width="10"/><circle cx="48" cy="48" r="${r}" fill="none" stroke="#165C43" stroke-width="10" stroke-linecap="round" stroke-dasharray="${C*p/100} ${C}" transform="rotate(-90 48 48)"/><text x="48" y="50" text-anchor="middle" font-size="20" font-weight="800" fill="currentColor" font-family="Be Vietnam Pro,sans-serif">${p}%</text><text x="48" y="66" text-anchor="middle" font-size="9.5" fill="currentColor" font-family="Be Vietnam Pro,sans-serif">hoàn thành</text></svg>`}
function renderQuick(){
  const done=DEMO.filter(i=>S.done[LESSONS[i].id]).length,p=Math.round(done/DEMO.length*100);
  $('#quick').innerHTML=`
  <div class="qk"><h3>${ic('i-book')}Bài minh họa A: chữ a</h3><div class="mini"><span class="gl">${window.BLS_MAU_CHU?window.BLS_MAU_CHU.svg('a'):'a'}</span>${PIC.na}</div><div style="text-align:center;font-size:22px">quả <b style="color:#C2410C">na</b></div>
   <div class="acts"><button class="btn ghost sm" data-audio="am-a">${SPK}Nghe âm a</button><button class="btn ghost sm" data-audio="tu-qua-na">${SPK}Đọc theo: quả na</button><button class="btn pri sm" data-go="learn" data-i="0">${ic('i-play')}Vào học</button></div></div>
  <div class="qk"><h3>${ic('i-pen')}Tập viết chữ a</h3><canvas id="qcv" aria-label="Bảng tập viết nhanh chữ a, dùng ngón tay hoặc chuột"></canvas><div class="row" style="margin-top:0"><button class="btn ghost sm" id="qcvClear">Xóa, viết lại</button></div><p style="font-size:14px;color:var(--mut)">Không chấm tự động. Mẫu chữ a viết thường trên ô li (nét cong kín và nét móc ngược phải), chờ GV duyệt.</p></div>
  <div class="qk"><h3>${ic('i-check')}Luyện nhanh</h3><p style="font-size:16px">Chọn chữ giống với chữ mẫu:</p><span class="target">${window.BLS_MAU_CHU?window.BLS_MAU_CHU.svg('a'):'a'}</span><div class="q1" id="q1">${['a','ă','â','n'].map(o=>`<button data-q="${o}" aria-label="Chữ ${o}">${window.BLS_MAU_CHU?window.BLS_MAU_CHU.svg(o,{luoi:false,mau:'currentColor',day:.24}):o}</button>`).join('')}</div><div class="msg" id="q1m" role="status"></div></div>
  <div class="qk"><h3>${ic('i-chart')}Tiến độ học tập</h3><div class="ring">${ringSVG(p)}<ul><li>Đã học xong: <b>${done}/${DEMO.length}</b> bài minh họa</li><li>Tự kiểm tra: <b>${S.tests.length}</b> lần</li><li>Kết quả gần nhất: <b>${S.tests[0]?S.tests[0].r+'/'+S.tests[0].n:'chưa có'}</b></li></ul></div>
   <div class="dots">${DEMO.map((i,k)=>{const L=LESSONS[i],s=status(i);return `<i class="${s==='done'?'d':s==='cur'?'c':''}" title="${L.id}: ${STL[s]}">${s==='done'?'✓':String.fromCharCode(65+k)}</i>`}).join('')}<span>Lộ trình: ${avail(LT).length}/${LT.length} mục bài có học liệu</span></div><a class="btn ghost sm" href="#tien-do">Xem chi tiết</a></div>
  <div class="qk chi-gv"><h3>${ic('i-users')}Dành cho giáo viên</h3><div class="gvt"><a href="#danh-cho-gv">${ic('i-book')}Hướng dẫn kèm học</a><a href="#danh-cho-gv" data-scroll="hoc-lieu">${ic('i-folder')}Học liệu cần chuẩn bị</a><a href="#tien-do">${ic('i-chart')}Xem tiến độ</a><a href="giao-vien.html">${ic('i-check')}Duyệt bài học viên (đăng nhập giáo viên)</a></div></div>`;
  bindCanvas($('#qcv'),'a',$('#qcvClear'));
  $$('#q1 button').forEach(b=>b.onclick=()=>{const ok=b.dataset.q==='a';$$('#q1 button').forEach(x=>x.classList.remove('wrong'));b.classList.add(ok?'right':'wrong');$('#q1m').textContent=ok?'Đúng rồi! Giỏi lắm.':'Chưa đúng, nhìn kỹ dấu trên đầu chữ nhé.';$('#q1m').style.color=ok?'var(--gt)':'var(--badt)';play(ok?'dung-roi':'chua-dung')});
}
document.addEventListener('click',e=>{const f=e.target.closest('[data-find6]');if(f)focusLesson(f.dataset.find6,true)});
document.addEventListener('click',e=>{const a=e.target.closest('[data-scroll]');if(a)setTimeout(()=>document.getElementById(a.dataset.scroll)?.scrollIntoView(),60)});

/* ---------- lộ trình (V5): Môn → Kỳ → Phần/Chủ điểm → Bài ---------- */
let pm='tv',pk=1,pp='HV',target=null;
const PHAN={HV:'Học vần',LTTH:'Luyện tập tổng hợp'};
const keyOf=(m,k,ph)=>`${m}|${k}|${ph||''}`;
const curList=()=>LT.filter(x=>x.mon_id===pm&&x.ky===pk&&(pm==='tv'&&pk===1?x.phan===pp:true));
const progState=x=>{const h=hlState(x.ma_bai);if(!canLearn(h))return 'dev';return S.done[x.ma_bai]?'done':S.started[x.ma_bai]!=null?'cur':'todo'};
const PSL={dev:'Đang phát triển',todo:'Chưa học',cur:'Đang học',done:'Đã hoàn thành'};
const PSI={dev:'i-wrench',todo:'i-dot',cur:'i-play',done:'i-check'};
const mName=m=>(D.SUBJECTS.find(x=>x.id===m)||{}).n||m;
const where=x=>`${x.mon} · Kỳ ${x.ky}${x.phan?' · '+PHAN[x.phan]:''}`;
function openPath(link){const [m,k,ph]=String(link).split('|');pm=m;if(k){pk=+k;pp=ph||(m==='tv'&&+k===1?'HV':'')}target=null;go('lo-trinh')}
function focusLesson(ma,sheet){const x=BYMA[ma];if(!x)return;pm=x.mon_id;pk=x.ky;pp=x.phan||'';target=ma;
  if(location.hash==='#lo-trinh')show();else go('lo-trinh');
  setTimeout(()=>{const n=document.getElementById('n-'+ma);if(n){n.scrollIntoView({block:'center'});n.classList.add('hl');n.focus({preventScroll:true})}if(sheet)lessonSheet(ma)},80)}
function renderPath(){
  const m=D.SUBJECTS.find(x=>x.id===pm)||D.SUBJECTS[0];
  if(m.ky.length&&!m.ky.includes(pk))pk=m.ky[0];
  if(pm==='tv'&&pk===1&&!PHAN[pp])pp='HV';
  const allAv=avail(LT).length,allDone=LT.filter(x=>S.done[x.ma_bai]).length;
  $('#ptotal').innerHTML=`<b>Chương trình xóa mù chữ giai đoạn 1: ${LT.length} mục bài</b><span>Có học liệu: <b>${allAv}/${LT.length}</b></span><span>Đã hoàn thành: <b>${allDone}</b></span>`;
  $('#segMon').innerHTML=D.SUBJECTS.map(x=>`<button class="${x.id===pm?'on':''}" aria-pressed="${x.id===pm}" data-m="${x.id}">${x.n}</button>`).join('');
  $('#kyWrap').style.display=m.ky.length?'':'none';
  $('#segKy').innerHTML=m.ky.map(k=>`<button class="${k===pk?'on':''}" aria-pressed="${k===pk}" data-k="${k}">Kỳ ${k} <small>(${kyCount(pm,k).length} bài)</small></button>`).join('');
  const showPhan=pm==='tv'&&pk===1;$('#phanWrap').style.display=showPhan?'':'none';
  $('#segPhan').innerHTML=showPhan?Object.entries(PHAN).map(([id,n])=>`<button class="${id===pp?'on':''}" aria-pressed="${id===pp}" data-p="${id}">${n} <small>(${kyCount('tv',1,id).length} bài)</small></button>`).join(''):'';
  let h='';$('#pbar').innerHTML='';
  if(pm==='botro'){h=D.BOTRO.map((n,k)=>`<button class="stop dev" style="--x:${['0%','16%','28%'][k%3]}" data-e="${n}"><span class="node">${ic('i-wrench')}</span><span class="tx"><b>${n}</b><span class="s"><span class="tag dev">${ic('i-wrench')} Đang phát triển</span><span class="tag">Bổ trợ</span></span></span></button>`).join('');
    h=`<div class="chead"><div><b>Khu bổ trợ</b><span>Không thuộc 341 mục bài của chương trình, không thay thế môn chính thức.</span></div></div>`+h}
  else if(pm==='thu'){
    const X=['0%','16%','28%','16%'];
    h=`<div class="chead"><div><b>Khu thử nghiệm: bài minh họa</b><span>Tự biên soạn để kiểm tra luồng học, chờ GV duyệt. Không phải bài 1, bài 2 của giáo trình và không tính vào lộ trình.</span></div></div>`;
    h+=DEMO.map((i,n)=>{const L=LESSONS[i],st=status(i);return `<button class="stop ${st}" style="--x:${X[n%4]}" data-l="${i}"><span class="node">${ic(STI[st])}</span><span class="tx"><b>${L.title}</b><span class="s"><span class="tag ${st==='done'?'ok':st==='cur'?'wait':''}">${ic(STI[st])} ${STL[st]}${st==='cur'?', bước '+(S.started[L.id]+1):''}</span><span class="tag wait">Chờ GV duyệt</span></span></span></button>`}).join('')}
  else{
    const list=curList(),av=avail(list),dn=list.filter(x=>S.done[x.ma_bai]).length,key=keyOf(pm,pk,showPhan?pp:'');
    const last=S.v5.lastBy[key];
    $('#pbar').innerHTML=`<div class="pbar"><div class="pinfo"><b>${mName(pm)} · Kỳ ${pk}${showPhan?' · '+PHAN[pp]:''}</b><span>Có học liệu <b>${av.length}/${list.length}</b> mục bài · Đã hoàn thành <b>${dn}/${av.length}</b> bài có học liệu</span></div><div class="meter" role="progressbar" aria-valuemin="0" aria-valuemax="${av.length}" aria-valuenow="${dn}" aria-label="Tiến độ trên các bài đã có học liệu"><i style="width:${av.length?dn/av.length*100:0}%"></i></div><button class="btn pri sm" id="pathGo">${last?'Học tiếp':'Bắt đầu'} ${ARROW}</button></div>`;
    const tgt=target&&BYMA[target]&&list.includes(BYMA[target])?BYMA[target]:null;
    const groups=[];list.forEach(x=>{(groups[x.nhom]=groups[x.nhom]||[]).push(x)});
    const X=['0%','14%','26%','14%'];
    h=groups.map((g,gi)=>{const open=tgt?tgt.nhom===gi:gi===0;const ga=avail(g).length;
      return `<details class="grp"${open?' open':''}><summary><span class="gt"><b>${esc(g[0].nhom_ten)}</b><span>${esc(g[0].nhom_phu)} · ${g.length} bài · có học liệu ${ga}/${g.length}</span></span><span class="chev" aria-hidden="true">▾</span></summary><div class="gbody">${g.map((x,k)=>{const st=progState(x),hl=hlState(x.ma_bai);
        const nodeIc=st==='done'?ic('i-check'):x.loai_muc==='on-tap'?ic('i-star'):x.loai_muc==='kiem-tra'?ic('i-flag'):`<span class="nb">${x.so_bai}</span>`;
        return `<button class="stop ${st} k-${x.loai_muc}" id="n-${x.ma_bai}" style="--x:${X[k%4]}" data-ma="${x.ma_bai}" aria-label="Bài ${x.so_bai}: ${esc(x.ten_hien_thi)}. ${canLearn(hl)?PSL[st]:HLL[hl]}${hl==='thu'?'. Dùng thử, chờ giáo viên duyệt':''}"><span class="node">${nodeIc}</span><span class="tx"><b>Bài ${x.so_bai}. ${esc(x.ten_hien_thi)}</b><span class="s"><span class="tag ${st==='done'?'ok':st==='cur'?'wait':st==='todo'?'':'dev'}">${ic(canLearn(hl)?PSI[st]:'i-wrench')} ${canLearn(hl)?PSL[st]:HLL[hl]}</span>${hl==='thu'?'<span class="tag wait">Dùng thử</span>':''}<span>${x.ma_bai}</span></span></span></button>`}).join('')}</div></details>`}).join('');
  }
  $('#path').innerHTML=h;
  if($('#pathGo'))$('#pathGo').onclick=()=>{const list=curList(),key=keyOf(pm,pk,pm==='tv'&&pk===1?pp:'');const ma=S.v5.lastBy[key]||(list.find(x=>progState(x)==='cur')||list.find(x=>progState(x)==='todo')||list[0]).ma_bai;focusLesson(ma,true)};
}
function lessonSheet(ma){
  const x=BYMA[ma];if(!x)return;const hl=hlState(ma);
  S.v5.last=ma;S.v5.lastBy[keyOf(x.mon_id,x.ky,x.mon_id==='tv'&&x.ky===1?x.phan:'')]=ma;save();
  if(hl==='thu'&&V6P)return V6P.sheet(ma);
  if(hl==='duyet')return modeSheet(contentIdx(ma));
  const row=(k,v)=>`<tr><th scope="row">${k}</th><td>${v}</td></tr>`;
  openSheet(`<div class="kick">${x.ma_bai} · ${hl==='cho'?'CHỜ GV DUYỆT':'ĐANG PHÁT TRIỂN'}</div><h2>Bài ${x.so_bai}. ${esc(x.ten_hien_thi)}</h2>
  <p style="font-size:18px">${hl==='cho'?'Học liệu bài này đã soạn nhưng chưa được giáo viên duyệt, nên chưa mở cho học viên.':'Bài này chưa có học liệu. Giáo viên sẽ bổ sung sau khi biên soạn và duyệt. Chưa thể học, chưa tính tiến độ.'}</p>
  <div class="row" style="justify-content:flex-start"><button class="btn gold sm" data-audio="${x.audio_ten_bai}">${SPK}Nghe tên bài</button><button class="btn ghost sm" data-audio="bai-dang-phat-trien">${SPK}Nghe giải thích</button></div>
  <table class="kv">${row('Môn, kỳ',where(x))}${x.phan!=='HV'&&x.chu_de?row(x.mon_id==='toan'?'Chủ đề':'Chủ điểm/chủ đề',esc(x.chu_de)):''}${x.ten_bai!==x.ten_hien_thi?row('Tên trong mục lục',esc(x.ten_bai)):''}${row('Trang hướng dẫn GV',x.trang_hd_gv)}${row('Trang tài liệu học viên',x.trang_hoc_vien!=null?x.trang_hoc_vien:'Chưa đối chiếu')}${x.so_tiet_theo_muc_luc?row('Số tiết theo mục lục',x.so_tiet_theo_muc_luc):''}${row('Học liệu',HLL[hl])}${row('Tiến độ của bạn','Chưa học')}</table>
  ${/^TV-K1-HV-B(0\d|10)$/.test(ma)?'<p class="note" style="margin-top:12px">Đã lập ma trận bài này (đợt 1), đang chờ giáo viên duyệt.</p>':''}
  <div class="row" style="justify-content:flex-start;margin-top:16px"><button class="btn pri" data-close>Đã hiểu</button></div>`,'Thông tin bài '+x.ma_bai);
}
$('#segMon').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(b){pm=b.dataset.m;target=null;renderPath()}});
$('#segKy').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b){pk=+b.dataset.k;if(pm==='tv'&&pk===1)pp='HV';target=null;renderPath()}});
$('#segPhan').addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(b){pp=b.dataset.p;target=null;renderPath()}});
$('#path').addEventListener('click',e=>{const n=e.target.closest('[data-ma]');if(n)return lessonSheet(n.dataset.ma);const b=e.target.closest('[data-l]');if(b)return modeSheet(+b.dataset.l);const d=e.target.closest('[data-e]');if(d)devSheet(d.dataset.e)});
/* tìm bài: không phân biệt dấu */
const fold=t=>String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d');
LT.forEach(x=>{x._f=fold([x.ma_bai,x.ten_bai,x.ten_hien_thi,x.chu_de].join(' '));x._e=[x.ma_bai,x.ten_bai,x.ten_hien_thi,x.chu_de].join(' ').toLowerCase()});
$('#findBai').addEventListener('input',e=>{const q=e.target.value.trim(),box=$('#findRes');
  if(q.length<2){box.innerHTML='';$('#findMsg').textContent='';return}
  const qe=q.toLowerCase(),qf=fold(q);let r=LT.filter(x=>x._e.includes(qe));r=r.concat(LT.filter(x=>!r.includes(x)&&x._f.includes(qf)));
  $('#findMsg').textContent=r.length?`Tìm thấy ${r.length} bài`:'Không tìm thấy bài nào';
  box.innerHTML=r.length?r.slice(0,20).map(x=>`<button role="listitem" data-find="${x.ma_bai}"><b>Bài ${x.so_bai}. ${esc(x.ten_hien_thi)}</b><span>${where(x)} · ${x.ma_bai}</span></button>`).join('')+(r.length>20?`<p>Còn ${r.length-20} bài nữa, hãy gõ cụ thể hơn.</p>`:''):'<p>Không tìm thấy bài nào. Thử gõ ít chữ hơn.</p>'});
$('#findRes').addEventListener('click',e=>{const b=e.target.closest('[data-find]');if(!b)return;$('#findRes').innerHTML='';$('#findBai').value='';focusLesson(b.dataset.find,false)});

/* ---------- bài học ---------- */
let cur=null,Q=null;
function shell(code,title,i,total,inner,foot,label){
  const demo=!BYMA[code]&&!(Q&&Q.li!=null&&!isDemo(LESSONS[Q.li]));
  return `<div class="lbar"><button class="btn ghost sm" data-exit>← Thoát</button><div class="prog" role="progressbar" aria-valuemin="1" aria-valuemax="${total}" aria-valuenow="${i+1}" aria-label="${label||'Bước'} ${i+1} trên ${total}">${Array.from({length:total},(_,k)=>`<i class="${k<i?'on':k===i?'now':''}"></i>`).join('')}</div>${demo?'<span class="tag wait">Chờ GV duyệt</span>':'<span class="tag ok">GV đã duyệt</span>'}</div>
  <div class="meta">${code} · ${title} · ${label||'Bước'} ${i+1}/${total}</div>${inner}<div class="lfoot">${foot}</div>`;
}
const coachRow=(text,id)=>`<div class="coach">${coach(84)}<div class="bub"><span>${text}</span><button class="say" data-audio="${id}" aria-label="Nghe hướng dẫn">${SPK}</button></div></div>`;
function startLesson(i,step){if(V6P)V6P.stop();cur={i,step};Q=null;S.started[LESSONS[i].id]=step;save();go('hoc');renderStep(true)}
const STEPNAME={intro:'Làm quen chữ',listen:'Nghe và chọn',build:'Ghép tiếng',write:'Tập viết',read:'Đọc'};
function renderStep(auto){
  const L=LESSONS[cur.i],st=L.steps[cur.step],n=L.steps.length;let body='',sayT='';const sayIds=[];
  const nm=`<h2 style="font-size:26px;margin:4px 0">${STEPNAME[st.t]}</h2>`;
  if(st.t==='intro'){const lt=LET[st.ch];sayT=lt.gt;body=nm+coachRow('Nhìn chữ và nghe cô đọc nhé.','hd-lam-quen')+`<div class="stage"><div class="big"><div class="glyph">${window.BLS_MAU_CHU&&window.BLS_MAU_CHU.co(st.ch)?window.BLS_MAU_CHU.svg(st.ch):st.ch}<small>${st.ch.toUpperCase()}</small></div>${PIC[st.pic]}</div><p class="cap">${st.cap}</p><div class="facts"><span>Tên chữ: <b>${lt.ten}</b></span><span>Âm: <b>${lt.am}</b></span></div><p style="text-align:center;font-size:14px;color:var(--mut);margin-top:6px">Tên chữ và âm chờ GV kiểm chứng.</p><div class="row"><button class="btn gold" data-audio="${lt.audio}">${SPK}Nghe âm ${st.ch}</button></div></div>`}
  if(st.t==='listen'){sayT=LET[st.ans].audio;body=nm+coachRow('Nghe rồi chọn chữ có âm cô vừa đọc.','hd-nghe-chon')+`<div class="stage"><div class="row"><button class="btn gold" data-audio="${LET[st.ans].audio}">${SPK}Nghe lại</button></div><div class="opts">${st.opts.map(o=>`<button class="opt" data-o="${o}" aria-label="Chữ ${o}">${o}</button>`).join('')}</div><div class="fb" id="fb" role="status"></div></div>`}
  if(st.t==='build'){sayT=st.hd;body=nm+coachRow(`Ghép âm thành tiếng <b>${st.tieng}</b>.`,st.hd)+`<div class="stage"><div class="big">${PIC[st.pic]}<div><div class="slots" aria-label="Ô ghép">${st.word.map(()=>'<span class="slot"></span>').join('')}</div><div class="tiles">${st.tiles.map(t=>`<button class="tile" data-t="${t}" aria-label="Chữ ${t}">${t}</button>`).join('')}</div><div class="row"><button class="btn ghost sm" id="bReset">Xếp lại</button><button class="btn ghost sm" data-audio="${st.audio}">${SPK}Nghe mẫu</button></div></div></div><div class="fb" id="fb" role="status"></div></div>`}
  if(st.t==='write'){sayT=st.hd;body=nm+coachRow(`Dùng ngón tay tô theo chữ <b>${st.ch}</b> mờ.`,st.hd)+`<div class="stage"><div class="slate"><canvas id="cv" tabindex="0" aria-label="Bảng tập viết chữ ${st.ch}"></canvas></div><div class="row"><button class="btn ghost sm" id="cvClear">Xóa, viết lại</button><button class="btn ghost sm" id="cvGuide">${ic('i-eye')}Ẩn/hiện chữ mẫu</button><button class="btn ghost sm" data-audio="${LET[st.ch].audio}">${SPK}Nghe âm ${st.ch}</button></div><p style="text-align:center;color:var(--mut);margin-top:10px;font-size:16px">Ứng dụng không tự chấm chữ viết. Nét mẫu tạm, chờ GV duyệt; người hỗ trợ xem giúp.</p></div>`}
  if(st.t==='read'){sayT='hd-doc';body=nm+coachRow('Bấm từng tiếng để nghe, rồi đọc to theo cô.','hd-doc')+`<div class="stage"><div class="big">${PIC[st.pic]}<div class="words">${st.words.map(w=>`<button class="wbtn" data-audio="${w.length===1?LET[w].audio:D.WORDS[w]}" aria-label="Nghe ${w}">${w}${SPK}</button>`).join('')}</div></div><p class="cap">Đọc xong, bạn tự đánh giá:</p><div class="row"><button class="btn ghost" data-audio="nghe-lai-nhe">Tôi cần nghe lại</button><button class="btn ghost" data-audio="gioi-lam">Tôi đã đọc được</button></div></div>`}
  const last=cur.step===n-1;
  $('#lesson').innerHTML=shell(L.id,L.title,cur.step,n,body,`<button class="btn ghost" id="prev" ${cur.step?'':'disabled'}>← Bước trước</button><button class="btn pri" id="next">${last?'Hoàn thành':'Tiếp tục'} ${ARROW}</button>`);
  window.scrollTo(0,0);
  if(auto)play(sayT);
  if(st.t==='listen')bindChoice(st.ans,true);
  if(st.t==='build')bindBuild(st);
  if(st.t==='write')bindCanvas($('#cv'),st.ch,$('#cvClear'),$('#cvGuide'));
  $('#prev').onclick=()=>{if(!cur.step)return;cur.step--;S.started[L.id]=cur.step;save();renderStep(true)};
  $('#next').onclick=()=>{if(last)return finishLesson();cur.step++;S.started[L.id]=cur.step;save();renderStep(true)};
}
function bindChoice(ans,retry,onDone){
  $$('.opt').forEach(b=>b.onclick=()=>{
    const ok=b.dataset.o===ans,fb=$('#fb');
    $$('.opt').forEach(x=>x.classList.remove('wrong'));
    b.classList.add(ok?'right':'wrong');
    fb.className='fb '+(ok?'ok':'no');fb.textContent=ok?'Đúng rồi! Giỏi lắm.':'Chưa đúng. Nghe lại và chọn lần nữa nhé.';
    play(ok?'dung-roi':'chua-dung');if(onDone)onDone(ok);
  });
}
function bindBuild(st){
  let filled=[];const slots=$$('.slot');
  const draw=()=>slots.forEach((s,k)=>{s.textContent=filled[k]?filled[k].t:'';s.classList.toggle('f',!!filled[k])});
  $$('.tile').forEach(b=>b.onclick=()=>{
    if(filled.length>=st.word.length)return;filled.push({t:b.dataset.t,b});b.disabled=true;if(LET[b.dataset.t]&&LET[b.dataset.t].audio)play(LET[b.dataset.t].audio);draw();
    if(filled.length===st.word.length){const ok=filled.map(f=>f.t).join('')===st.word.join('');const fb=$('#fb');fb.className='fb '+(ok?'ok':'no');
      fb.textContent=ok?`Đúng rồi: âm ${st.word.join(' + âm ')} → tiếng ${st.tieng}`:'Chưa đúng. Bấm "Xếp lại" để thử lần nữa.';setTimeout(()=>play(ok?st.audio:'chua-dung-ghep'),600)}
  });
  $('#bReset').onclick=()=>{filled.forEach(f=>f.b.disabled=false);filled=[];draw();$('#fb').className='fb'};
}
const ROS=[];
const V6P=window.BLS_V6_PLAYER?window.BLS_V6_PLAYER({play,probe,AST,toast,openSheet,closeSheet,save,imgOr,ic,SPK,ARROW,esc:t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),coach,coachRow,BYMA,stopSay,getS:()=>S,go:r=>go(r),ROS,scanImgs:()=>scanImgs()}):null;
/* V8: luyện phát âm có chấm điểm (js/phat-am-v8.js) */
const V8P=window.BLS_V8_PHATAM?window.BLS_V8_PHATAM({play,probe,AST,toast,openSheet,closeSheet,save,ic,SPK,esc:t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),stopSay,getS:()=>S}):null;
window.BLS_V8P=V8P;
function bindCanvas(cv,ch,clearBtn,guideBtn){
  if(!cv)return;const ctx=cv.getContext('2d');let strokes=[],drawing=null,guide=true;
  const paint=()=>{const r=cv.getBoundingClientRect();if(!r.width)return;const d=window.devicePixelRatio||1;cv.width=r.width*d;cv.height=r.height*d;ctx.setTransform(d,0,0,d,0,0);const W=r.width,H=r.height;
    ctx.clearRect(0,0,W,H);ctx.strokeStyle='#E5D6A8';ctx.lineWidth=1.5;[.25,.45,.65,.85].forEach((y,k)=>{ctx.beginPath();ctx.moveTo(8,H*y);ctx.lineTo(W-8,H*y);ctx.setLineDash(k===2?[]:[6,6]);ctx.stroke()});
    const MC=window.BLS_MAU_CHU&&window.BLS_MAU_CHU.co(ch)&&window.BLS_MAU_CHU.luoi?window.BLS_MAU_CHU:null;
    if(MC){const u=H/4.4,y0=H/2+u;ctx.clearRect(0,0,W,H);MC.luoi(ctx,W,H,u,y0);   /* chữ mẫu theo nét trên ô li (js/mau-chu.js) */
      if(guide){const g=MC.dung(ch),x0=(W-g.w*u)/2;ctx.save();ctx.setLineDash([7,7]);ctx.strokeStyle='rgba(215,38,30,.55)';ctx.lineWidth=Math.max(3,u*.2);ctx.lineCap='round';ctx.lineJoin='round';
        g.net.forEach(n=>{ctx.beginPath();n.forEach((q,i)=>i?ctx.lineTo(x0+q[0]*u,y0+q[1]*u):ctx.moveTo(x0+q[0]*u,y0+q[1]*u));ctx.stroke()});ctx.restore()}}
    else     if(guide){ctx.setLineDash([8,8]);ctx.font=`600 ${H*.62}px "Be Vietnam Pro",sans-serif`;ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.fillStyle='rgba(22,92,67,.12)';ctx.fillText(ch,W/2,H*.65);ctx.strokeStyle='rgba(22,92,67,.45)';ctx.lineWidth=2;ctx.strokeText(ch,W/2,H*.65)}
    ctx.setLineDash([]);ctx.strokeStyle='#165C43';ctx.lineWidth=Math.max(6,H/28);ctx.lineCap='round';ctx.lineJoin='round';strokes.forEach(s=>{ctx.beginPath();s.forEach((p,k)=>k?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));if(s.length===1)ctx.lineTo(s[0][0]+.1,s[0][1]);ctx.stroke()})};
  const pt=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
  cv.onpointerdown=e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(x){}drawing=[pt(e)];strokes.push(drawing);paint()};
  cv.onpointermove=e=>{if(!drawing)return;drawing.push(pt(e));paint()};
  cv.onpointerup=cv.onpointercancel=()=>{drawing=null};
  if(clearBtn)clearBtn.onclick=()=>{strokes=[];paint()};
  if(guideBtn)guideBtn.onclick=()=>{guide=!guide;paint()};
  const ro=new ResizeObserver(paint);ro.observe(cv);ROS.push(ro);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(paint);
}
function finishLesson(){
  const i=cur.i,L=LESSONS[i];S.done[L.id]=new Date().toLocaleDateString('vi-VN');delete S.started[L.id];save();
  const demo=isDemo(L),nx=demo?(DEMO.find(k=>k!==i&&status(k)!=='done')??-1):-1;
  $('#lesson').innerHTML=`<div class="lbar"><button class="btn ghost sm" data-exit>← Về lộ trình</button></div><div class="stage res">${coach(120)}<h2>Bạn đã học xong bài</h2><p style="font-size:21px">${L.id} · ${L.title}</p><p style="color:var(--mut);margin-top:8px">Đã lưu trên máy này.${demo?' Bài minh họa chờ giáo viên duyệt.':''}</p>
  <div class="row" style="margin-top:22px"><button class="btn ghost" data-go="practice" data-i="${i}">Luyện tập</button><button class="btn gold" data-go="test" data-i="${i}">Tự kiểm tra</button>${nx>=0?`<button class="btn pri" id="nextL">Học bài tiếp: ${LESSONS[nx].id} ${ARROW}</button>`:`<a class="btn pri" href="#lo-trinh">Xem lộ trình ${ARROW}</a>`}</div></div>`;
  play('xong-bai');
  if(nx>=0)$('#nextL').onclick=()=>modeSheet(nx);
}
document.addEventListener('click',e=>{if(e.target.closest('[data-exit]')){stopSay();location.hash='lo-trinh'}});

/* ---------- luyện tập và tự kiểm tra ---------- */
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function startQuiz(mode,li,list){
  if(V6P)V6P.stop();let qs;
  if(list)qs=list;
  else{const letters=li==null?null:LESSONS[li].steps.flatMap(s=>s.ch?[s.ch]:[]);
    qs=POOL.filter(q=>!letters||[...q.ans].some(c=>letters.includes(c)));if(qs.length<4)qs=POOL;
    qs=shuffle(qs).slice(0,mode==='test'?6:qs.length).map(q=>({...q,opts:shuffle(q.opts)}))}
  Q={mode,qs,i:0,ans:[],li,src:li==null?'2 bài minh họa':LESSONS[li].id};cur=null;go('hoc');renderQ(true);
}
function qBody(q){
  const top=q.k==='listen'?`<div class="row"><button class="btn gold" data-audio="${q.audio}">${SPK}Bấm để nghe</button></div><p class="qtext" style="margin-top:12px">Chọn chữ hoặc tiếng vừa nghe</p>`
   :q.k==='pic'?`<div class="big">${PIC[q.pic]}</div><p class="qtext">Hình này là gì? Chọn tiếng đúng</p>`
   :q.k==='match'?`<div class="row"><span class="sample" aria-label="Chữ mẫu ${q.show}">${q.show}</span></div><p class="qtext">Chọn chữ giống với chữ mẫu</p>`
   :`<div class="big">${PIC[q.pic]}<div class="slots">${q.word.map(c=>`<span class="slot ${c==='_'?'':'f'}">${c==='_'?'?':c}</span>`).join('')}</div></div><p class="qtext">Chữ nào còn thiếu?</p>`;
  return top+`<div class="opts ${q.opts.length>3?'c4':''}">${q.opts.map(o=>`<button class="opt ${o.length>1?'w':''}" data-o="${o}" aria-label="${o}">${o}</button>`).join('')}</div><div class="fb" id="fb" role="status"></div>`;
}
function renderQ(auto){
  const q=Q.qs[Q.i],n=Q.qs.length,test=Q.mode==='test',last=Q.i===n-1;
  const name=test?'Tự kiểm tra':'Luyện tập';
  const intro=test?'Chọn đáp án rồi bấm Câu tiếp. Nộp bài xong mới xem kết quả.':'Chọn đáp án. Cô báo đúng hay chưa đúng ngay.';
  $('#lesson').innerHTML=shell(name,Q.src,Q.i,n,coachRow(intro,{listen:'hd-cau-nghe',pic:'hd-cau-hinh',miss:'hd-cau-thieu',match:'hd-cau-mau'}[q.k])+`<div class="stage">${qBody(q)}</div>`,
   `<button class="btn ghost" id="prev" ${Q.i?'':'disabled'}>← Câu trước</button><button class="btn ${test&&last?'gold':'pri'}" id="next">${last?(test?'Nộp bài':'Xong'):'Câu tiếp'} ${ARROW}</button>`,'Câu');
  window.scrollTo(0,0);
  if(auto&&q.k==='listen')play(q.audio);
  if(test){const a=Q.ans[Q.i];if(a)$$('.opt').forEach(b=>{if(b.dataset.o===a)b.classList.add('pick')});
    $$('.opt[data-o]').forEach(b=>b.onclick=()=>{$$('.opt').forEach(x=>x.classList.remove('pick'));b.classList.add('pick');Q.ans[Q.i]=b.dataset.o;b.setAttribute('aria-pressed','true')})}
  else bindChoice(q.ans,true,ok=>{if(Q.ans[Q.i]==null)Q.ans[Q.i]=ok;if(ok&&q.reveal)setTimeout(()=>play(q.reveal),1200)});
  $('#prev').onclick=()=>{if(!Q.i)return;Q.i--;renderQ(false)};
  $('#next').onclick=()=>{if(!last){Q.i++;return renderQ(true)}
    if(test){const miss=Q.qs.filter((x,k)=>!Q.ans[k]).length;if(miss&&!Q.confirm){Q.confirm=1;toast(`Còn ${miss} câu chưa chọn. Bấm Nộp bài lần nữa nếu muốn nộp luôn.`);return}}
    showResult()};
}
function showResult(){
  const test=Q.mode==='test';
  if(!test){S.practice++;save();
    $('#lesson').innerHTML=`<div class="lbar"><button class="btn ghost sm" data-exit>← Về lộ trình</button></div><div class="stage res">${coach(110)}<h2>Xong phần luyện tập</h2><p style="font-size:19px">Bạn đã làm ${Q.qs.length} câu. Luyện tập không tính điểm, chưa đúng thì thử lại là được.</p><div class="row" style="margin-top:20px"><button class="btn ghost" id="again">Luyện lại</button><button class="btn gold" id="toTest">Tự kiểm tra</button></div></div>`;
    const li=Q.li;$('#again').onclick=()=>startQuiz('practice',li);$('#toTest').onclick=()=>startQuiz('test',li);play('xong-luyen-tap');return}
  const right=Q.qs.filter((q,k)=>Q.ans[k]===q.ans).length,n=Q.qs.length,wrong=Q.qs.filter((q,k)=>Q.ans[k]!==q.ans);
  S.tests.unshift({d:new Date().toLocaleString('vi-VN',{dateStyle:'short',timeStyle:'short'}),src:Q.src,r:right,n});S.tests=S.tests.slice(0,10);save();
  const kind={listen:'Nghe',pic:'Nhìn hình',miss:'Chữ còn thiếu',match:'Chữ giống mẫu'};
  $('#lesson').innerHTML=`<div class="lbar"><button class="btn ghost sm" data-exit>← Về lộ trình</button><span class="tag wait">Câu hỏi minh họa – chờ GV duyệt</span></div><div class="stage res"><div class="score">${right}/${n}</div><h2>${right===n?'Rất tốt! Bạn làm đúng tất cả.':right>=n/2?'Khá tốt! Ôn thêm các câu chưa đúng nhé.':'Không sao, hãy ôn lại rồi thử lần nữa.'}</h2>
  <div class="rev">${Q.qs.map((q,k)=>{const ok=Q.ans[k]===q.ans;return `<div class="${ok?'y':'n'}"><span>Câu ${k+1}: ${kind[q.k]} – đáp án <b>${q.ans}</b></span><span>${Q.ans[k]?'Bạn chọn '+Q.ans[k]:'Chưa chọn'} · ${ok?'✓ Đúng':'✗ Chưa đúng'}</span></div>`}).join('')}</div>
  <div class="row" style="margin-top:20px">${wrong.length?'<button class="btn gold" id="redo">Ôn lại câu chưa đúng</button>':''}<a class="btn ghost" href="#tien-do">Xem tiến độ</a><a class="btn pri" href="#lo-trinh">Học tiếp ${ARROW}</a></div></div>`;
  if(wrong.length)$('#redo').onclick=()=>startQuiz('practice',Q.li,wrong.map(q=>({...q,opts:shuffle(q.opts)})));
  play('da-nop-bai');
}
$('#pmodes').innerHTML=`<button class="mode a" data-go="practice"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="22" fill="#E3F1E8"/><path d="M14 23l6 6 11-13" fill="none" stroke="#165C43" stroke-width="4" stroke-linecap="round"/></svg><b>Luyện tập ${POOL.length} câu</b><span>Nghe chọn, nhìn hình, điền chữ thiếu, chọn chữ giống mẫu. Biết đúng sai ngay.</span></button><button class="mode c" data-go="test"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="22" fill="#E9BC56"/><path d="M14 12h16v20H14zM18 18h8M18 23h8M18 28h5" fill="none" stroke="#173B32" stroke-width="2.6"/></svg><b>Tự kiểm tra 6 câu</b><span>Câu và đáp án được trộn. Nộp bài rồi xem kết quả, ôn lại câu chưa đúng. Không tính giờ.</span></button><a class="mode" href="#phat-am" style="text-decoration:none;color:inherit"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="22" fill="#165C43"/><g transform="translate(10 10)" color="#fff"><use href="#i-mic" width="24" height="24"/></g></svg><b>Luyện phát âm</b><span>Đọc to vào micro, máy chấm điểm từng tiếng: âm đầu, vần, dấu thanh. Mới ở V8.</span></a>`;

/* ---------- tiến độ ---------- */
function renderProg(){
  const done=DEMO.filter(i=>S.done[LESSONS[i].id]).length,p=Math.round(done/DEMO.length*100);
  let h=storeOK?'':'<div class="note" style="margin-bottom:14px">Trình duyệt này không cho lưu dữ liệu, nên tiến độ sẽ mất khi đóng trang.</div>';
  h+=`<div class="pgrid"><div class="pc ring">${ringSVG(p)}<div><div class="lab">Bài minh họa đã học xong</div><div class="n">${done}<small> / ${DEMO.length}</small></div></div></div><div class="pc"><div class="lab">Lần tự kiểm tra đã nộp</div><div class="n">${S.tests.length}</div><div class="lab">Lần luyện tập đã xong: ${S.practice}</div></div><div class="pc"><div class="lab">Kết quả tự kiểm tra gần nhất</div><div class="n">${S.tests[0]?S.tests[0].r+'<small> / '+S.tests[0].n+'</small>':'<small>Chưa có</small>'}</div></div></div>`;
  const rows=[];LTD.cau_truc.forEach(c=>c.ky.forEach(k=>{const ph=c.mon_id==='tv'&&k===1?['HV','LTTH']:[null];ph.forEach(p=>{const l=kyCount(c.mon_id,k,p||undefined);rows.push([`${c.mon} · Kỳ ${k}${p?' · '+PHAN[p]:''}`,l.length,l.filter(x=>hlState(x.ma_bai)!=='chua').length,avail(l).length,l.filter(x=>hlState(x.ma_bai)==='duyet').length,l.filter(x=>S.done[x.ma_bai]).length,`${c.mon_id}|${k}|${p||''}`])})}));
  h+=`<h3 style="font-size:22px;margin-top:26px">Lộ trình chương trình (${LT.length} mục bài)</h3><div class="scroll"><table class="stack ltab"><thead><tr><th>Môn, kỳ</th><th>Mục bài</th><th>Đã soạn học liệu</th><th>Học được (kể cả dùng thử)</th><th>GV đã duyệt</th><th>Đã hoàn thành</th><th></th></tr></thead><tbody>${rows.map(r=>`<tr><td data-l="Môn, kỳ"><b>${r[0]}</b></td><td data-l="Mục bài">${r[1]}</td><td data-l="Đã soạn học liệu">${r[2]}</td><td data-l="Học được">${r[3]}</td><td data-l="GV đã duyệt">${r[4]}</td><td data-l="Đã hoàn thành">${r[5]}</td><td data-l=""><button class="btn ghost sm" data-path="${r[6]}">Xem lộ trình</button></td></tr>`).join('')}</tbody></table></div><p style="color:var(--mut);font-size:15px;margin-top:6px">Tiến độ chỉ tính trên bài học được (bài dùng thử và bài GV đã duyệt). Bài “Đang phát triển” không tính.</p>`;
  if(V6P)[['TV','10 bài đầu Học vần'],['TOAN','10 bài đầu Toán'],['TNXH','10 bài đầu Tự nhiên và Xã hội kỳ 2 và kỳ 3'],['SOAN','Bài soạn trên ứng dụng']].forEach(([mon,tieuDe])=>{const laSoan=m=>!!(V6P.data.BAI[m]||{}).soan;const L6=V6P.list().filter(m=>mon==='SOAN'?laSoan(m):!laSoan(m)&&m.split('-')[0]===mon);if(!L6.length)return;h+=`<h3 style="font-size:22px;margin-top:26px">${tieuDe} (${mon==='SOAN'?'Admin đã đăng':'dùng thử, chờ GV duyệt'})</h3><div class="scroll"><table class="stack ltab"><thead><tr><th>Bài</th><th>Tình trạng</th><th>Tự kiểm tra gần nhất</th><th></th></tr></thead><tbody>${L6.map(ma=>{const x=BYMA[ma],k=S.v6kq[ma];return `<tr><td data-l="Bài"><b>Bài ${x.so_bai}. ${esc(x.ten_hien_thi)}</b><br><small>${ma}</small></td><td data-l="Tình trạng">${S.done[ma]?'Đã học xong '+S.done[ma]:S.started[ma]!=null?'Đang học, bước '+(S.started[ma]+1):'Chưa học'}</td><td data-l="Tự kiểm tra">${k?k.r+'/'+k.n+(k.n>=5?(k.r/k.n>=.8?' · Đạt':' · Chưa đạt'):''):'Chưa có'}</td><td data-l=""><button class="btn ghost sm" data-find6="${ma}">Mở bài</button></td></tr>`}).join('')}</tbody></table></div>`})
  h+=`<div class="two" style="margin-top:24px"><div><h3 style="font-size:22px">Bài minh họa (Khu thử nghiệm)</h3><div class="list">${DEMO.map(i=>{const L=LESSONS[i],st=status(i);return `<div class="li"><div><b>${L.title}</b><div style="font-size:14.5px;color:var(--mut)">${L.id} · chờ GV duyệt</div></div><span class="tag ${st==='todo'?'dev':st==='cur'?'wait':'ok'}">${ic(STI[st])} ${st==='done'?'Đã học xong '+S.done[L.id]:st==='cur'?'Đang học, bước '+(S.started[L.id]+1):'Chưa học'}</span></div>`}).join('')}</div></div>
  <div><h3 style="font-size:22px">Lịch sử tự kiểm tra</h3><div class="list">${S.tests.length?S.tests.map(t=>`<div class="li"><span>${t.d} · ${t.src}</span><b>${t.r}/${t.n}</b></div>`).join(''):'<div class="li"><span>Chưa có lần nào trên máy này. Làm bài Tự kiểm tra để thấy kết quả ở đây.</span></div>'}</div></div></div>`;
  if(V8P){const t=V8P.tongKet();h+=`<h3 style="font-size:22px;margin-top:26px">Luyện phát âm</h3><div class="note">${t?`Đã luyện <b>${t.so}</b>/${t.tong} tiếng, từ, câu. Đạt từ 85 điểm: <b>${t.tot}</b>. Điểm cao nhất trung bình: <b>${t.tb}</b>/100. <a href="#phat-am">Luyện tiếp</a>`:'Chưa luyện lần nào trên máy này. <a href="#phat-am">Thử luyện phát âm</a>'}</div>`}
  h+=`<div class="note" style="margin-top:24px;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between"><span>Mọi số liệu trên trang này tính từ thao tác thật của tài khoản đang đăng nhập (lưu trên máy và trên máy chủ). Lần đầu mở đều bằng 0.</span><button class="btn ghost sm" id="wipe">Xóa tiến độ của tôi</button></div>`;
  $('#prog').innerHTML=h;
  $('#wipe').onclick=()=>{openSheet(`<h2>Xóa tiến độ?</h2><p style="font-size:18px">Mọi bài đã học và kết quả tự kiểm tra của tài khoản này sẽ bị xóa khỏi bảng tiến độ. Bài đã nộp cho giáo viên vẫn giữ nguyên.</p><div class="row" style="justify-content:flex-start;margin-top:18px"><button class="btn ghost" data-close>Giữ lại</button><button class="btn pri" id="wipeOk">Xóa</button></div>`,'Xóa tiến độ');
    $('#wipeOk').onclick=()=>{S={done:{},tests:[],started:{},practice:0,v5:{last:null,lastBy:{}}};save();closeSheet();renderProg();toast('Đã xóa tiến độ.')}};
}

/* ---------- Dành cho GV, Giới thiệu, Trợ giúp ---------- */
const MAT=[
 ['Danh mục 341 mục bài (mục lục 8 tài liệu HD GV)','Giữ nguyên lộ trình V5; 10 bài đầu Học vần (V6, V7.1), 10 bài đầu Toán kỳ 1, 10 bài đầu TN&XH kỳ 2 và 10 bài đầu TN&XH kỳ 3 (V8) có học liệu dùng thử, các bài còn lại chưa xây dựng học liệu','GV đối chiếu tên bài, ký hiệu dấu thanh, số trang với tài liệu gốc'],
 ['10 bài đầu Học vần, Tiếng Việt kỳ 1 (TV-K1-HV-B01 … B10)','Đã tích hợp dùng thử theo ma trận V6 (tai-lieu/v6/MA-TRAN-10-BAI), bám HD GV tr.20–40 và tài liệu HV tr.7–26','GV duyệt âm thanh, hình ảnh, câu hỏi; GV gửi mẫu chữ viết chuẩn để thay “Mẫu tạm”'],
 ['10 bài đầu Toán kỳ 1 (TOAN-K1-B01 … B10)','Soạn 09/12/2026 bám HD GV Toán kỳ 1 tr.39–69: khởi động, hình thành kiến thức, luyện tập, vận dụng của từng bài (js/hoc-lieu-toan.js). Chưa có tài liệu học viên Toán nên số đồ vật trong tranh là số minh họa, hình vẽ bằng máy','GV duyệt nội dung, câu hỏi; gửi tài liệu học viên Toán kỳ 1 để khớp tranh; thu âm 218 lời đọc Toán theo tai-lieu/v7/GOI-THU-AM-TOAN-10-BAI.csv (Đ586–Đ803, đang đọc tạm bằng giọng máy)'],
 ['10 bài đầu Tự nhiên và Xã hội kỳ 3 (TNXH-K3-B01 … B10)','Soạn 09/12/2026 bám HD GV TN&XH kỳ 3 tr.11–50: mục tiêu, nội dung các hình, mở đầu, khám phá, thực hành, vận dụng của từng bài (js/hoc-lieu-tnxh.js). Chưa có sách học viên nên chưa có tranh; bài học bằng chữ, sơ đồ, câu hỏi chọn đáp án và câu gợi ý thảo luận','GV duyệt nội dung, câu hỏi (xem ghi chú trong từng bài, nhất là số điện thoại báo cháy Bài 3); gửi sách học viên TN&XH kỳ 3 để thêm tranh; thu âm 571 lời đọc theo tai-lieu/v7/GOI-THU-AM-TNXH-K3-10-BAI.csv (đang đọc tạm bằng giọng máy)'],
 ['10 bài đầu Tự nhiên và Xã hội kỳ 2 (TNXH-K2-B01 … B10)','Soạn 09/12/2026 bám HD GV TN&XH kỳ 2 tr.13–47: mục tiêu, nội dung các hình, mở đầu, khám phá, thực hành, vận dụng của từng bài (js/hoc-lieu-tnxh-k2.js). Chưa có tài liệu học (TLH) nên chưa có tranh; bài học bằng chữ, sơ đồ, câu hỏi chọn đáp án và câu gợi ý thảo luận','GV duyệt nội dung, câu hỏi (xem ghi chú trong từng bài, nhất là biển báo, đèn tín hiệu Bài 9 và cách xử lý ngộ độc Bài 4); gửi TLH TN&XH kỳ 2 để thêm tranh; thu âm 475 lời đọc theo tai-lieu/v7/GOI-THU-AM-TNXH-K2-10-BAI.csv (đang đọc tạm bằng giọng máy)'],
 ['Tài liệu học viên Toán K2, K3, TN&XH K2, K3','Chưa có','Bổ sung 4 tài liệu để đối chiếu trang học viên'],
 ['Âm thanh MP3 (1864 dòng: 42 V4, 366 V5, 192 mới V6, 218 Toán V8, 571 TN&XH kỳ 3 V8, 475 TN&XH kỳ 2 V8)','Tiếng Việt và tên bài: có đủ 597 tệp theo danh mục (3 mục gh, k, ngh dùng chung tệp khác), giọng thu 08–09/12/2026, đều chờ GV nghe duyệt. Toán: 218 lời đọc, TN&XH kỳ 3: 571 lời đọc, TN&XH kỳ 2: 475 lời đọc, đều chưa thu, đang đọc tạm bằng giọng máy. Tệp nào cần thu lại xem tai-lieu/v7/DANH-MUC-AM-THANH-V7.csv','Thu hoặc tạo theo tai-lieu/v7/AM-THANH-CON-THIEU-V7.csv: lời dẫn có thể tạo bằng Google AI Studio; âm, tiếng, từ, câu, đánh vần do GV ghi âm hoặc nghe duyệt; giấy đồng ý sử dụng giọng nói'],
 ['Ảnh giao diện và học liệu','8 ảnh giao diện; V7.1 thêm 21 ảnh học liệu Bài 1–3 (2 ảnh cây đa, cá cờ chờ GV xác nhận); còn thiếu 43 ảnh Bài 4–10 và thẻ môn TN&XH','Tạo theo tai-lieu/v7/HINH-ANH-CON-THIEU-V7.csv (thư mục assets/images/hoc-lieu/); kiểm duyệt văn hóa cả bộ ảnh'],
 ['Mẫu chữ tập viết','Bảng ô li có chữ in mờ, ghi “Mẫu tạm – Chờ giáo viên duyệt”; 14 nét chữ Bài 1 vẽ tạm','Mẫu chữ viết chuẩn của Bộ GDĐT: ô li, điểm đặt bút, hướng nét, điểm dừng bút (GV gửi)'],
 ['Cách đọc âm','Theo HD GV và ý kiến duyệt 06/12/2026: k “cờ”, kh “khờ”, l “lờ”, gi “giờ”; g/gh, ng/ngh đọc giống nhau','GV nghe duyệt từng tệp ghi âm trước khi dùng chính thức'],
 ['Nhân vật Cô giáo Bản Làng','Ảnh minh họa AI (ChatGPT)','Góp ý trang phục, kiểm duyệt văn hóa địa phương; chữ và tiền trong ảnh không dùng làm căn cứ bài tập'],
 ['Tiếng Tày/Nùng','Không có','Chỉ khi có bản dịch và giọng đọc đã kiểm chứng']
];
$('#mtab').innerHTML=MAT.map(r=>`<tr><td data-l="Học liệu"><b>${r[0]}</b></td><td data-l="Hiện có trong V8">${r[1]}</td><td data-l="Cần cung cấp">${r[2]}</td></tr>`).join('');
const MX=[['Mã bài','Theo lộ trình V5, ví dụ TV-K1-HV-B02 (không tự đặt mã mới)'],['Trang tham chiếu','Sách học viên / sách GV, số trang'],['Môn, kỳ, phần/chủ điểm','Theo danh mục 341 mục bài'],['Mục tiêu','Người học làm được gì sau bài'],['Chữ, âm, tiếng, từ','Phân biệt rõ tên chữ, âm, tiếng, vần'],['Hoạt động','Làm quen, nghe chọn, ghép, viết, đọc'],['Âm thanh','Tên tệp MP3 và lời đọc'],['Hình ảnh','Tên tệp, nguồn, quyền sử dụng'],['Câu hỏi và đáp án','Đáp án đúng duy nhất, phương án nhiễu'],['Tiêu chí hoàn thành','Ví dụ: làm hết các bước; GV xem bảng viết'],['Người duyệt, ngày duyệt','Họ tên GV, ngày']];
$('#xtab').innerHTML=MX.map(r=>`<tr><td data-l="Trường"><b>${r[0]}</b></td><td data-l="Nội dung cần điền">${r[1]}</td></tr>`).join('');
const FEAT=[
 ['Trang chủ: 3 môn chính thức, khu bổ trợ, 6 thẻ chặng (lối tắt), menu 7 mục','Đã thử, chạy','Thẻ chặng dẫn về đúng môn/kỳ; ảnh thật tự hiện khi có tệp'],
 ['Lộ trình 341 mục bài: Môn → Kỳ → Phần/Chủ điểm → Bài, kiểu đường đi','Đã thử, chạy','TV kỳ 1 chia Học vần (82) và Luyện tập tổng hợp (32); TN&XH chỉ kỳ 2–3; không khóa bài'],
 ['Tìm bài, Học tiếp, Nghe hướng dẫn, nhóm thu gọn','Đã thử, chạy','Tìm không phân biệt dấu'],
 ['Học liệu 341 mục bài','40 bài dùng thử','10 bài đầu Học vần, 10 bài đầu Toán, 10 bài đầu TN&XH kỳ 2 và 10 bài đầu TN&XH kỳ 3 học được (dùng thử, chờ GV duyệt); 301 mục bài còn lại ghi “Đang phát triển”, không mở màn bài giả'],
 ['10 bài đầu Học vần: nghe – nói, làm quen chữ, đánh vần, tạo tiếng, đọc từ, đọc câu, tập viết ô li, vận dụng, luyện tập, tự kiểm tra','Dùng thử','Bài 1 (làm quen) và Bài 7 (ôn tập) thiết kế riêng; không chấm chữ viết, giọng nói; thiếu tệp âm thanh, ảnh thì báo rõ; câu hỏi thiếu tệp tạm bỏ qua'],
 ['2 bài minh họa (Khu thử nghiệm): làm quen chữ, nghe chọn, ghép tiếng, tập viết, đọc','Minh họa','Chờ GV duyệt, không phải bài chính thức, không tính vào lộ trình'],
 ['Luyện tập phản hồi ngay; tự kiểm tra chấm khi nộp; ôn lại câu sai','Đã thử, chạy','Tự kiểm tra không phát âm thanh đáp án'],
 ['Phát âm thanh MP3 theo mã (44 mục giao diện + 341 tên bài)','Cơ chế đã thử với tệp thử nghiệm','Chưa có tệp ghi âm thật; xem bảng Kiểm tra âm thanh'],
 ['Giọng tiếng Việt của máy','Chỉ dự phòng','Chỉ cho lời dẫn khi thiếu MP3 và máy có giọng vi-VN; không đọc âm, tiếng, từ, câu, đánh vần bằng giọng máy; không dùng giọng nước ngoài'],
 ['Bảng tập viết bằng ngón tay/chuột','Đã thử, chạy','Không chấm tự động'],
 ['Lưu và khôi phục tiến độ trên máy','Đã thử, chạy','Giữ nguyên dữ liệu V3/V4 (khóa banlangso-v3); không tự ánh xạ bài minh họa sang mã bài chính thức'],
 ['Học khi mất mạng (PWA), tải bài về máy','Đã thử trên localhost','Chưa thử trên điện thoại thật/HTTPS'],
 ['Khu bổ trợ: Luyện đọc – viết, Công dân số, Học tập suốt đời','Đang phát triển','Không thuộc chương trình chính thức'],
 ['V8: Luyện phát âm có chấm điểm (micro → nhận dạng giọng nói tiếng Việt → chấm âm đầu, vần, dấu thanh)','Dùng thử','Chrome/Edge/Safari, cần HTTPS và mạng; trình duyệt gửi âm thanh tới dịch vụ nhận dạng của hãng, ứng dụng không lưu giọng nói; điểm chỉ để tham khảo; máy không hỗ trợ thì ghi âm, nghe lại, tự so sánh'],
 ['V8: đăng nhập, phân quyền Admin – Giáo viên – Học viên; học viên nộp ghi âm, ảnh bài viết; giáo viên duyệt, yêu cầu làm lại; tiến độ lưu theo tài khoản','Đã thử, chạy','Cần chạy máy chủ (may-chu/), không chạy trên GitHub Pages; xem README'],
 ['Giao bài từ xa, AI chấm chữ viết','Không làm ở bản này','Theo yêu cầu']
];
$('#ftab').innerHTML=FEAT.map(f=>`<tr><td data-l="Chức năng">${f[0]}</td><td data-l="Trạng thái"><span class="tag ${/Đang|Không|Chỉ|Cơ chế/.test(f[1])?'dev':(f[1]==='Minh họa'||/Dùng thử/.test(f[1]))?'wait':'ok'}">${f[1]}</span></td><td data-l="Ghi chú">${f[2]}</td></tr>`).join('');
function renderVoice(){
  const has='speechSynthesis' in window;
  const st=AST['thu-am-thanh'];
  $('#voiceBox').innerHTML=`<div style="flex:1 1 300px"><b>1. Âm thanh ghi sẵn (MP3)</b><br>Bấm nút để nghe tệp thử. ${st==='co'?'<span class="tag ok">Có tệp</span>':st==='thieu'?'<span class="tag dev">Chưa có tệp</span>':''}</div><button class="btn gold sm" data-audio="thu-am-thanh">${SPK}Thử âm thanh</button>
  <div style="flex:1 1 100%;border-top:1px solid var(--line);padding-top:10px"><b>2. Giọng đọc dự phòng của máy</b> (chỉ dùng khi thiếu tệp MP3): ${!has?'trình duyệt không hỗ trợ.':viVoice?`có giọng tiếng Việt "${viVoice.name.replace(/[<>&"]/g,'')}".`:'máy chưa có giọng tiếng Việt; ứng dụng sẽ không đọc bằng giọng nước ngoài.'} <button class="btn ghost sm" id="recheck">Kiểm tra lại</button></div>`;
  $('#recheck').onclick=()=>{pickVoice();renderVoice();toast(viVoice?'Đã tìm thấy giọng tiếng Việt.':'Máy vẫn chưa có giọng tiếng Việt.')};
  probe('thu-am-thanh').then(v=>{if(v!==st&&location.hash==='#tro-giup'&&v!=='khong-ro')renderVoice()});
}

/* ---------- Dành cho GV: kiểm tra âm thanh, hình ảnh ---------- */
const DUYET=((window.BLS_MEDIA||{}).DUYET||[]).concat((window.BLS_AM_DUYET_MAY||{}).ids||[],(window.BLS_AM_DUYET_MAY||{}).ids_nguoi_dung||[]);   /* bản 28–29: + tệp máy nghe kiểm tra khớp lời, + nhóm một tiếng do người phụ trách duyệt */
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function probeImg(k){return new Promise(res=>{const im=new Image();let d=false;const f=v=>{if(d)return;d=true;IST[k]=v;res(v)};im.onload=()=>f('co');im.onerror=()=>f('thieu');setTimeout(()=>f(IST[k]||'khong-ro'),6000);im.src=IMG[k][0]})}
const stTag=(v,dy)=>v==='co'?(dy?'<span class="tag ok">ĐÃ DUYỆT</span>':'<span class="tag wait">CÓ TỆP · CHỜ DUYỆT</span>'):v==='thieu'?'<span class="tag dev">CHƯA CÓ</span>':'<span class="tag dev">Chưa kiểm tra</span>';
function renderMedia(){
  const ids=Object.keys(AUD),ks=Object.keys(IMG);
  const ca=ids.filter(i=>AST[i]==='co').length,ci=ks.filter(k=>IST[k]==='co').length;
  $('#medSum').innerHTML=`Âm thanh: <b>${ca}/${ids.length}</b> tệp đã có · Hình ảnh: <b>${ci}/${ks.length}</b> tệp đã có. <span style="color:var(--mut)">Trạng thái chỉ đúng sau khi bấm "Kiểm tra tất cả tệp".</span>`;
  $('#atab').innerHTML=ids.map(i=>{const a=AUD[i];return `<tr><td data-l="Mã"><b>${i}</b></td><td data-l="Văn bản cần thu">${esc(a[1])}</td><td data-l="Tệp"><code>${audioPath(i)}</code></td><td data-l="Dùng ở">${esc(a[2])}</td><td data-l="Tình trạng">${stTag(AST[i],DUYET.includes(i))}</td><td data-l="Nghe"><button class="btn ghost sm" data-audio="${i}" aria-label="Nghe ${i}">${SPK}</button></td></tr>`}).join('');
  $('#itab').innerHTML=ks.map(k=>{const m=IMG[k];return `<tr><td data-l="Mã"><b>${k}</b></td><td data-l="Tệp"><code>${m[0]}</code></td><td data-l="Kích thước">${esc(m[1])}</td><td data-l="Dùng ở">${esc(m[2])}</td><td data-l="Tình trạng">${stTag(IST[k],false)}</td></tr>`}).join('');
}
async function checkAll(){
  const b=$('#medCheck');b.disabled=true;b.textContent='Đang kiểm tra…';
  await Promise.all([...Object.keys(AUD).map(probe),...Object.keys(IMG).map(probeImg)]);
  b.disabled=false;b.textContent='Kiểm tra tất cả tệp';renderMedia();
}
$('#medCheck').addEventListener('click',checkAll);

/* ---------- tải bài về máy để học khi mất mạng ---------- */
const MEDIA_CACHE='banlangso-media-v4';
async function downloadPack(){
  const out=$('#packMsg');
  if(!('caches' in window)||!window.isSecureContext){out.textContent='Chức năng này cần mở ứng dụng qua đường link HTTPS (GitHub Pages) hoặc localhost. Mở bằng tệp trên máy (file://) thì chưa dùng được.';return}
  const urls=[...Object.keys(AUD).map(audioPath),...Object.values(IMG).map(m=>m[0])];
  let ok=0,miss=0;out.textContent='Đang tải…';
  try{const c=await caches.open(MEDIA_CACHE);
    for(const u of urls){try{const r=await fetch(u,{cache:'no-cache'});if(r.ok){await c.put(u,r);ok++}else miss++}catch(e){miss++}out.textContent=`Đang tải… ${ok+miss}/${urls.length}`}
    out.textContent=`Đã lưu ${ok} tệp âm thanh và hình ảnh vào máy. ${miss?`Còn ${miss} tệp chưa có trên máy chủ ${window.BLS_LA_HOC_VIEN?"(giáo viên đang bổ sung)":"(xem danh mục ở mục Dành cho GV)"}.`:'Đủ tất cả tệp.'} Ứng dụng đã lưu sẵn phần giao diện khi mở lần đầu.`;
  }catch(e){out.textContent='Trình duyệt không cho lưu tệp (có thể đang ở chế độ ẩn danh hoặc khung nhúng).'}
}
$('#packBtn').addEventListener('click',downloadPack);

/* ---------- điều hướng ---------- */
const ROUTES=['trang-chu','lo-trinh','luyen-tap','phat-am','tien-do','danh-cho-gv','gioi-thieu','tro-giup','hoc','bai-nop'];
function go(r){if(location.hash.slice(1)!==r)location.hash=r;else show()}
function show(){
  let r=location.hash.slice(1);if(!ROUTES.includes(r))r='trang-chu';
  if(r==='danh-cho-gv'&&window.BLS_LA_HOC_VIEN){r='trang-chu';history.replaceState(null,'','#trang-chu')}
  const v6on=V6P&&V6P.active();
  if(r==='hoc'&&!cur&&!Q&&!v6on){r='lo-trinh';history.replaceState(null,'','#lo-trinh')}
  if(r!=='hoc'){cur=null;Q=null;if(V6P)V6P.stop();stopSay()}
  if(V8P)V8P.stop();
  ROS.splice(0).forEach(o=>o.disconnect());
  $$('.view').forEach(v=>v.classList.toggle('on',v.id==='v-'+r));
  $$('[data-r]').forEach(a=>{const on=a.dataset.r===r;a.classList.toggle('on',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
  $('#moreBtn').classList.toggle('on',['danh-cho-gv','gioi-thieu','tro-giup'].includes(r));
  document.body.classList.toggle('lesson',r==='hoc');
  if(r==='trang-chu')renderHome();if(r==='lo-trinh')renderPath();if(r==='tien-do')renderProg();if(r==='tro-giup')renderVoice();if(r==='danh-cho-gv')renderMedia();if(r==='phat-am'&&V8P)V8P.renderView();
  setTimeout(scanImgs,0);
  if(r==='hoc'&&cur)renderStep(false);
  if(r==='hoc'&&!cur&&!Q&&v6on)V6P.rerender();
  if(r!=='hoc')window.scrollTo(0,0);
}
window.addEventListener('hashchange',show);
show();

/* ---------- PWA: chỉ đăng ký khi chạy qua HTTPS hoặc localhost, ngoài khung nhúng ---------- */
try{
  const secure=location.protocol==='https:'||/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  if('serviceWorker' in navigator&&secure&&window.top===window.self)navigator.serviceWorker.register('sw.js').catch(()=>{});
}catch(e){}
}
