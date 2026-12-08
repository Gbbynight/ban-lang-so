// Kịch bản kiểm thử tự động Bản Làng Số V7.1 (Playwright + Chromium).
// Cổng 8781: gói bàn giao (8 ảnh giao diện + 21 ảnh học liệu Bài 1–3, 12 MP3 thật do người dùng gửi).
// Cổng 8782: bản sao do kiem-thu/tao-ban-thu-v7.sh tạo: MP3 THỬ (tiếng bíp) cho mọi mã, ảnh THỬ cho mọi ảnh còn thiếu.
//            Tệp thử chỉ để kiểm tra cơ chế phát/hiển thị, KHÔNG đưa vào gói bàn giao.
// Chạy: PW=/đường/dẫn/playwright SHOT=thư-mục-ảnh node kiem-thu/kiem-thu-v7.js
const {chromium}=require(process.env.PW||'playwright');
const fs=require('fs'),path=require('path');
const ROOT=process.env.ROOT||path.join(__dirname,'..');
const A='http://localhost:8781/index.html',F='http://localhost:8782/index.html';
const R=[];const rec=(n,ok,x='')=>{R.push([n,ok===null?'Chưa kiểm thử':ok?'Đạt':'Không đạt',String(x)]);console.log(ok===null?'CHƯA THỬ':ok?'Đạt':'KHÔNG ĐẠT','|',n,'|',String(x).slice(0,300))};
const SHOT=process.env.SHOT||'.';
// V8: đọc tên bộ nhớ đệm giao diện từ sw.js để kịch bản vẫn đúng khi đổi phiên bản
const SHELL=(/const SHELL = '([^']+)'/.exec(fs.readFileSync(path.join(ROOT,'sw.js'),'utf8'))||[])[1];
const HOOK=()=>{window.__au=[];const P=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){const r={src:this.src.split('/assets/audio/')[1]||this.src,ev:[]};window.__au.push(r);this.__r=r;['playing','error','pause'].forEach(t=>this.addEventListener(t,()=>r.ev.push(t)));return P.call(this)};
 window.__tts=0;try{const S=speechSynthesis.speak.bind(speechSynthesis);speechSynthesis.speak=u=>{window.__tts++;return S(u)}}catch(e){}};
const COMBOS=[['tv',1,'HV',82],['tv',1,'LTTH',32],['tv',2,'',35],['tv',3,'',34],['toan',1,'',30],['toan',2,'',41],['toan',3,'',38],['tnxh',2,'',22],['tnxh',3,'',27]];
const V6MA=Array.from({length:10},(_,i)=>'TV-K1-HV-B'+String(i+1).padStart(2,'0'));
async function openCombo(p,m,k,ph){await p.click(`#segMon [data-m="${m}"]`);if(k)await p.click(`#segKy [data-k="${k}"]`);if(ph)await p.click(`#segPhan [data-p="${ph}"]`);await p.waitForTimeout(80)}
async function openSheet(p,base,ma){await p.goto(base+'#lo-trinh');await p.waitForTimeout(250);await openCombo(p,'tv',1,'HV');
 await p.evaluate(ma=>{const el=document.getElementById('n-'+ma);el.closest('details').open=true;el.scrollIntoView()},ma);await p.click('#n-'+ma);await p.waitForTimeout(250)}
const meta=p=>p.textContent('#lesson .meta').catch(()=>'');
const overflow=(p,w)=>p.evaluate(w=>document.documentElement.scrollWidth>w,w);
// tỉ lệ tương phản chữ/nền của mọi chữ đang hiện trong vùng chọn
const CONTRAST=sel=>{const L=c=>{const v=c/255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};
 const rgb=s=>{const m=s.match(/[\d.]+/g);return m?m.map(Number):[0,0,0,0]};
 const bg=el=>{let col=[255,255,255];const st=[];for(let e=el;e;e=e.parentElement){const cs=getComputedStyle(e);if(cs.backgroundImage&&cs.backgroundImage!=='none'&&!/gradient/.test(cs.backgroundImage))return null;const c=rgb(cs.backgroundColor);if(c[3]===undefined)c[3]=1;if(c[3]>0)st.push(c);if(c[3]>=1)break}
  for(const c of st.reverse()){const a=c[3];col=col.map((v,i)=>v*(1-a)+c[i]*a)}return col};
 const ratio=(a,b)=>{const l1=.2126*L(a[0])+.7152*L(a[1])+.0722*L(a[2]),l2=.2126*L(b[0])+.7152*L(b[1])+.0722*L(b[2]);return (Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05)};
 const bad=[];let n=0,min=99;
 document.querySelectorAll(sel+' *').forEach(el=>{if(![...el.childNodes].some(t=>t.nodeType===3&&t.textContent.trim()))return;const r=el.getBoundingClientRect();if(!r.width||!r.height)return;
  const cs=getComputedStyle(el);if(cs.visibility==='hidden'||+cs.opacity===0)return;const b=bg(el);if(!b)return;const f=rgb(cs.color);const fa=f[3]===undefined?1:f[3];const fc=f.slice(0,3).map((v,i)=>v*fa+b[i]*(1-fa));
  const k=ratio(fc,b),big=parseFloat(cs.fontSize)>=24||(parseFloat(cs.fontSize)>=18.6&&+cs.fontWeight>=700);n++;min=Math.min(min,k);if(k<(big?3:4.5))bad.push(el.tagName+'.'+el.className+' "'+el.textContent.trim().slice(0,25)+'" '+k.toFixed(2))});
 return {n,min:+min.toFixed(2),bad:[...new Set(bad)].slice(0,8)}};

(async()=>{
// ===== Dữ liệu =====
let V6;{global.window={};eval(fs.readFileSync(path.join(ROOT,'js/lo-trinh.js'),'utf8'));eval(fs.readFileSync(path.join(ROOT,'js/media.js'),'utf8'));eval(fs.readFileSync(path.join(ROOT,'js/hoc-lieu-v6.js'),'utf8'));
 const D=window.BLS_LO_TRINH.lessons;V6=window.BLS_V6;const M=window.BLS_MEDIA;
 const G=JSON.parse(fs.readFileSync(path.join(ROOT,'du-lieu/goc/Danh_muc_341_bai_V5.json'),'utf8')).lessons;
 const keys=['ma_bai','mon','ky','phan','chu_de','so_bai','ten_bai','ten_hien_thi','trang_hd_gv','trang_hoc_vien','so_tiet_theo_muc_luc','tep_nguon','trang_thai','gv_duyet'];
 rec('Dữ liệu: 341 mục bài V5 giữ nguyên mã, thứ tự, tên bài, chủ điểm, trang so với tệp gốc',D.length===G.length&&G.every((g,i)=>keys.every(k=>JSON.stringify(g[k])===JSON.stringify(D[i][k]))),`${D.length} mục`);
 const cnt=COMBOS.map(([m,k,ph,n])=>[m,k,ph,n,D.filter(x=>x.mon_id===m&&x.ky===k&&(m!=='tv'||k!==1||x.phan===ph)).length]);
 rec('Dữ liệu: số mục theo môn/kỳ đúng (82+32, 35, 34, 30, 41, 38, 22, 27)',cnt.every(c=>c[3]===c[4]),cnt.map(c=>`${c[0]}${c[1]}${c[2]}:${c[4]}`).join(' '));
 const ks=Object.keys(V6.BAI);rec('Dữ liệu V6: đúng 10 bài TV-K1-HV-B01…B10, mã có trong lộ trình 341 mục',JSON.stringify(ks)===JSON.stringify(V6MA)&&ks.every(k=>D.some(x=>x.ma_bai===k)),ks.join(','));
 rec('Dữ liệu V6: tên bài trên lộ trình không bị đổi (lấy từ danh mục V5)',ks.every(k=>D.find(x=>x.ma_bai===k).ten_hien_thi===G.find(x=>x.ma_bai===k).ten_hien_thi));
 const AUD=Object.assign({},M.AUDIO);Object.entries(V6.AUDIO).forEach(([k,v])=>{if(!AUD[k])AUD[k]=v});const IMG=Object.assign({},M.IMAGES,V6.IMAGES);
 const miss=[];const walk=(o,ctx)=>{if(Array.isArray(o))return o.forEach(x=>walk(x,ctx));if(o&&typeof o==='object'){for(const [k,v] of Object.entries(o)){if(['hd','hoi','dem','hd2','them','a','dv','am','a_dap'].includes(k)&&typeof v==='string'&&v&&!AUD[v])miss.push(ctx+' âm '+v);if(['hinh','h'].includes(k)&&typeof v==='string'&&v&&!IMG[v])miss.push(ctx+' ảnh '+v);walk(v,ctx)}}};
 ks.forEach(k=>walk(V6.BAI[k],k));rec('Dữ liệu V6: mọi mã âm thanh, hình ảnh dùng trong 10 bài đều có trong danh mục',!miss.length,miss.slice(0,5).join('; '));
 const kinds=ks.map(k=>V6.BAI[k].buoc.map(s=>s.k));
 rec('Dữ liệu V6: mỗi bài có đủ hoạt động nghe–nói (tranh/nghe), đọc, viết, luyện tập, vận dụng',kinds.every(x=>x.some(k=>['tranh','net','onam','nghetranh'].includes(k))&&x.some(k=>['danhvan','tu','cau','chu','bangchu','onam','ghep'].includes(k))&&x.some(k=>['viet','tonet'].includes(k))&&x.includes('kiemtra')&&x.some(k=>['vandung','bangdau','ghep','nghetranh'].includes(k))),kinds.map(x=>x.length).join(','));
 rec('Dữ liệu V6: thời lượng ước tính mỗi bài 5–15 phút',ks.every(k=>V6.BAI[k].phut>=5&&V6.BAI[k].phut<=15),ks.map(k=>V6.BAI[k].phut).join(','));
 const qs=ks.flatMap(k=>V6.BAI[k].cau_hoi.map(q=>[k,q]));
 rec('Dữ liệu V6: mọi câu hỏi có đáp án nằm trong các lựa chọn, không trùng lựa chọn',qs.every(([k,q])=>q.opts.includes(q.dap)&&new Set(q.opts).size===q.opts.length),`${qs.length} câu`);
 rec('Dữ liệu V6: mỗi bài có ≥5 câu tự kiểm tra (để xét Đạt 4/5)',ks.every(k=>V6.BAI[k].cau_hoi.length>=5),ks.map(k=>V6.BAI[k].cau_hoi.length).join(','));
 const T=Object.values(V6.AUDIO).map(v=>v[1]);
 const need=['cờ – ê – kê','khờ – ê – khê – sắc – khế','lờ – ê – lê','giờ – o – gio – sắc – gió'];
 rec('Dữ liệu V6: lời đánh vần theo ý kiến duyệt (k "cờ", kh "khờ", l "lờ", gi "giờ")',need.every(t=>T.includes(t)),need.filter(t=>!T.includes(t)).join(';')||'có đủ 4 mẫu');
 rec('Dữ liệu V6: không có lời đọc "ca" cho chữ k, "giê"/"di" cho gi trong nhóm B',!Object.entries(V6.AUDIO).some(([k,v])=>/^dv-/.test(k)&&/^(ca|giê|di) –/.test(v[1])));
 rec('Dữ liệu V6: không tự xác nhận đã duyệt (trạng thái ghi rõ chờ giáo viên duyệt)',/chờ GV duyệt/.test(V6.nhan_trang_thai)&&!/đã duyệt/i.test(V6.nhan_trang_thai),V6.nhan_trang_thai);
 rec('Dữ liệu V6: âm thanh nhóm B (âm, tiếng, từ, câu, đánh vần) đánh dấu GV ghi âm/duyệt',Object.values(V6.LOAI).filter(v=>v==='B').length>=150,Object.values(V6.LOAI).filter(v=>v==='B').length+' mã nhóm B');
 delete global.window}

const NCO=(()=>{global.window={};eval(fs.readFileSync(path.join(ROOT,'js/media.js'),'utf8'));eval(fs.readFileSync(path.join(ROOT,'js/hoc-lieu-v6.js'),'utf8'));const M=window.BLS_MEDIA,V=window.BLS_V6;delete global.window;
 const A2=Object.assign({},M.AUDIO);Object.entries(V.AUDIO).forEach(([k,v])=>{if(!A2[k])A2[k]=v});const I2=Object.assign({},V.IMAGES,M.IMAGES);
 return [Object.entries(A2).filter(([k,v])=>fs.existsSync(path.join(ROOT,'assets/audio',v[0],k+'.mp3'))).length,Object.values(I2).filter(v=>fs.existsSync(path.join(ROOT,v[0]))).length]})();
const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
const NAUD=(()=>{global.window={};eval(fs.readFileSync(path.join(ROOT,'js/media.js'),'utf8'));eval(fs.readFileSync(path.join(ROOT,'js/hoc-lieu-v6.js'),'utf8'));const M=window.BLS_MEDIA,V=window.BLS_V6;const r=[new Set([...Object.keys(M.AUDIO),...Object.keys(V.AUDIO)]).size,new Set([...Object.keys(M.IMAGES),...Object.keys(V.IMAGES)]).size];delete global.window;return r})();
// ===== Gói bàn giao, 3 cỡ màn hình =====
for(const [w,h,tag] of [[360,760,'360'],[768,1024,'768'],[1280,850,'1280']]){
 const ctx=await b.newContext({viewport:{width:w,height:h}});await ctx.addInitScript(HOOK);const p=await ctx.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/404|Failed to load resource/.test(m.text()))errs.push(m.text())});
 await p.goto(A);await p.waitForTimeout(900);await p.screenshot({path:`${SHOT}/goi-${tag}-trang-chu.png`,fullPage:true});
 const sws=[];for(const r of ['trang-chu','lo-trinh','luyen-tap','tien-do','danh-cho-gv','gioi-thieu','tro-giup']){await p.goto(A+'#'+r);await p.waitForTimeout(250);sws.push(r+':'+await p.evaluate(()=>document.documentElement.scrollWidth))}
 rec(`${w}px: 7 trang không tràn ngang`,sws.every(s=>+s.split(':')[1]<=w),sws.join(', '));
 await p.goto(A+'#lo-trinh');await p.waitForTimeout(200);
 const cw=[],cn=[];for(const [m,k,ph,n] of COMBOS){await openCombo(p,m,k,ph);cw.push(await p.evaluate(()=>document.documentElement.scrollWidth));cn.push([n,await p.$$eval('#path [data-ma]',x=>x.length)])}
 rec(`${w}px: lộ trình 9 tổ hợp môn/kỳ/phần không tràn ngang, đủ số nút bài (tổng 341)`,cw.every(x=>x<=w)&&cn.every(([a,b])=>a===b)&&cn.reduce((s,c)=>s+c[1],0)===341,cn.map(c=>c[1]).join('+'));
 await p.click('#segMon [data-m="tnxh"]');const ky=await p.$$eval('#segKy button',bs=>bs.map(b=>b.textContent.replace(/\s*\(.*\)/,'').trim()));rec(`${w}px: Tự nhiên và Xã hội chỉ có Kỳ 2, Kỳ 3`,ky.join()==='Kỳ 2,Kỳ 3',ky.join());
 await openCombo(p,'tv',1,'HV');
 const tags=await p.evaluate(ma=>ma.map(m=>/Dùng thử/.test(document.getElementById('n-'+m).textContent)),V6MA);
 const t11=await p.evaluate(()=>document.getElementById('n-TV-K1-HV-B11').textContent);
 rec(`${w}px: 10 bài đầu Học vần có nhãn "Dùng thử", bài 11 trở đi vẫn "Đang phát triển"`,tags.every(Boolean)&&!/Dùng thử/.test(t11),tags.filter(Boolean).length+'/10');
 if(tag!=='768')await p.screenshot({path:`${SHOT}/goi-${tag}-lo-trinh.png`,fullPage:true});
 await p.evaluate(()=>{const el=document.getElementById('n-TV-K1-HV-B11');el.closest('details').open=true});await p.click('#n-TV-K1-HV-B11');await p.waitForTimeout(250);const sh=await p.textContent('#sheet');
 const noLesson=await p.evaluate(()=>location.hash==='#lo-trinh'&&!document.querySelector('#v-hoc.on'));await p.click('#sheet [data-close]');
 rec(`${w}px: bấm bài 11 (Đang phát triển) chỉ hiện thông tin, không mở bài giả`,/ĐANG PHÁT TRIỂN/.test(sh)&&noLesson,sh.slice(0,60));
 // bài 4 trong gói: chưa có MP3 nhóm B, chưa có ảnh học liệu
 await openSheet(p,A,'TV-K1-HV-B04');const s3=await p.textContent('#sheet');
 if(tag==='360')await p.screenshot({path:`${SHOT}/goi-360-hop-bai.png`});
 rec(`${w}px: hộp bài V6 ghi "Dùng thử – chờ GV duyệt", có Học bài, Luyện tập, Tự kiểm tra`,/DÙNG THỬ – CHỜ GV DUYỆT/.test(s3)&&/Học bài/.test(s3)&&/Luyện tập/.test(s3)&&/Tự kiểm tra/.test(s3));
 await p.click('[data-v6s="hoc"]');await p.waitForTimeout(400);
 const n3=(await meta(p)).match(/Bước 1\/(\d+)/);const N=n3?+n3[1]:0;const ofl=[];let naud=0,nph=0,tam=false,tts0=await p.evaluate(()=>window.__tts);
 for(let i=0;i<N;i++){await p.waitForTimeout(500);if(await overflow(p,w))ofl.push(i+1);
  naud+=await p.$$eval('#lesson .noaud',x=>x.length);nph+=await p.$$eval('#lesson .v6ph',x=>x.length);if(await p.$('#lesson .v6tam'))tam=true;
  if(tag==='360')await p.screenshot({path:`${SHOT}/goi-360-b04-buoc-${i+1}.png`,fullPage:true});
  if(i<N-1){await p.click('#next');}}
 rec(`${w}px: bài 4 trong gói: đi hết ${N} bước, không bước nào tràn ngang`,N>=6&&!ofl.length,ofl.join(','));
 rec(`${w}px: thiếu tệp thì nút nghe ghi "chưa có âm thanh", ảnh thiếu ghi "Chưa có ảnh" (không ảnh vỡ)`,naud>0&&nph>0&&await p.evaluate(()=>![...document.querySelectorAll('#lesson img')].some(i=>i.complete&&!i.naturalWidth)),`${naud} nút, ${nph} ô ảnh`);
 rec(`${w}px: bước tập viết ghi rõ "Mẫu tạm – Chờ giáo viên duyệt"`,tam);
 await p.click('#lesson .lfoot #prev');await p.waitForTimeout(400);
 await p.click('#lesson .stage [data-audio^="tg-"] >> nth=0');await p.waitForTimeout(700);
 const tx=await p.textContent('#toast');const tts=await p.evaluate(()=>window.__tts)-tts0;
 rec(`${w}px: âm thanh nhóm B chưa có tệp: không đọc máy, báo "Chưa có tệp ghi âm của giáo viên"`,tts===0&&/Chưa có tệp ghi âm của giáo viên/.test(tx),tx);
 await p.click('#lesson .lfoot #next');await p.waitForTimeout(300);await p.click('#next');await p.waitForTimeout(500);
 const fin=await p.textContent('#lesson');rec(`${w}px: bấm Hoàn thành → "Bạn đã học xong bài", có nút Bài tiếp: Bài 5`,/Bạn đã học xong bài/.test(fin)&&/Bài tiếp: Bài 5/.test(fin));
 await p.click('#lesson [data-v6q="luyen"]');await p.waitForTimeout(1500);const qt=await p.textContent('#lesson');
 rec(`${w}px: luyện tập khi thiếu tệp: chỉ dùng câu không cần âm thanh/ảnh, báo "Tạm bỏ qua N câu"`,/Tạm bỏ qua \d+ câu/.test(qt)||/Chưa làm được phần này/.test(qt),(qt.match(/Tạm bỏ qua \d+ câu|Chưa làm được phần này/)||[''])[0]);
 // tiến độ
 await p.reload();await p.goto(A+'#tien-do');await p.waitForTimeout(400);
 const lt=await p.$$eval('#prog .ltab',ts=>ts.map(t=>[...t.querySelectorAll('tbody tr')].map(r=>[...r.querySelectorAll('td')].map(x=>x.textContent.trim()))));
 const hv=lt[0].find(r=>/Kỳ 1 · Học vần/.test(r[0]))||[];
 rec(`${w}px: tiến độ sau tải lại: đủ 341 mục; Học vần: 10 đã soạn, 10 học được, 0 GV đã duyệt, 1 hoàn thành`,lt[0].reduce((s,r)=>s+ +r[1],0)===341&&hv[2]==='10'&&hv[3]==='10'&&hv[4]==='0'&&hv[5]==='1'&&lt[0].filter(r=>r!==hv).every(r=>r[2]==='0'&&r[5]==='0'),hv.slice(0,6).join('|'));
 rec(`${w}px: bảng 10 bài ở trang tiến độ ghi bài 4 "Đã học xong"`,lt[1]&&lt[1].length===10&&/Đã học xong/.test(lt[1][3][1]),lt[1]&&lt[1][3]&&lt[1][3][1]);
 await p.goto(A+'#danh-cho-gv');await p.waitForTimeout(200);await p.click('#medCheck');await p.waitForTimeout(4000);const sum=await p.textContent('#medSum');
 rec(`${w}px: GV bấm Kiểm tra tệp → báo đúng ${NCO[0]}/${NAUD[0]} âm thanh, ${NCO[1]}/${NAUD[1]} ảnh (đếm theo tệp thật trong gói)`,sum.includes(`${NCO[0]}/${NAUD[0]} tệp`)&&sum.includes(`${NCO[1]}/${NAUD[1]} tệp`),sum.split('.')[0]);
 rec(`${w}px: không lỗi JavaScript (bỏ qua báo 404 do chưa có tệp)`,errs.length===0,errs.join(' | '));
 await ctx.close();
}
// ===== V7.1 trong gói bàn giao: ảnh Bài 1–3, 3 MP3 thật, thanh Đang phát, trò chọn tranh =====
const B13=['TV-K1-HV-B01','TV-K1-HV-B02','TV-K1-HV-B03'];
for(const [w,h,tag] of [[360,760,'360'],[1280,850,'1280']]){
 const ctx=await b.newContext({viewport:{width:w,height:h}});await ctx.addInitScript(HOOK);const p=await ctx.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 // mọi ảnh của Bài 1–3 hiện, không méo (object-fit: contain), không ô "Chưa có ảnh"
 const imgRes=[];let cho=[];
 for(const ma of B13){await openSheet(p,A,ma);await p.click('[data-v6s="hoc"]');await p.waitForTimeout(400);const N=V6.BAI[ma].buoc.length;
  for(let i=0;i<N;i++){await p.waitForTimeout(900);
   const r=await p.evaluate(()=>{const bx=[...document.querySelectorAll('#lesson .stage .imgbox')].filter(x=>!x.closest('[data-game]'));return {n:bx.length,ok:bx.filter(x=>x.classList.contains('ok')).length,fit:[...document.querySelectorAll('#lesson .v6img img')].every(i=>getComputedStyle(i).objectFit==='contain'),cho:[...document.querySelectorAll('#lesson .v6cho')].map(x=>x.closest('.imgbox').dataset.img+':'+x.textContent)}});
   imgRes.push([ma.slice(-3)+'#'+(i+1),r]);cho=cho.concat(r.cho);
   if(tag==='360'&&r.n)await p.screenshot({path:`${SHOT}/v7-360-${ma}-buoc-${i+1}.png`,fullPage:true});
   await p.click('#next')}}
 const bad=imgRes.filter(([k,r])=>r.ok!==r.n||!r.fit);const tong=imgRes.reduce((s,[k,r])=>s+r.n,0);
 rec(`${w}px V7.1: mọi ô ảnh ở các bước Bài 1–3 hiện ảnh thật (không ô "Chưa có ảnh"), hiển thị không méo, không cắt (contain)`,!bad.length&&tong===18,bad.length?JSON.stringify(bad.slice(0,3)):`${tong} ô ảnh`);
 rec(`${w}px V7.1: ảnh cây đa và cá cờ hiện nhãn "Ảnh chờ GV xác nhận"`,cho.some(x=>/^cay-da:Ảnh chờ GV xác nhận/.test(x))&&cho.some(x=>/^ca-co:Ảnh chờ GV xác nhận/.test(x))&&cho.every(x=>/^(cay-da|ca-co):/.test(x)),[...new Set(cho)].join(', '));
 // trò "Đọc từ, chọn tranh đúng" (Bài 2) và "Đọc câu, chọn tranh đúng" (Bài 3)
 const gameRun=async(ma,k)=>{await openSheet(p,A,ma);await p.click('[data-v6s="hoc"]');const i=V6.BAI[ma].buoc.findIndex(s=>s.k===k);await p.waitForSelector('#lesson .meta');for(let j=0;j<12&&!(await meta(p)).includes(`Bước ${i+1}/`);j++){await p.click((+((await meta(p)).match(/Bước (\d+)\//)||[0,0])[1])>i+1?'#prev':'#next');await p.waitForTimeout(150)}
  await p.waitForSelector('#lesson [data-game]:not([hidden])',{timeout:8000});const items=V6.BAI[ma].buoc[i].items;const notes=[];
  for(let r=0;r<items.length;r++){const word=(await p.textContent('#lesson .gword')).trim();const kk=items.findIndex(x=>x.t===word);const wr=(kk+1)%items.length;
   await p.evaluate(()=>{window.__au=[]});await p.click(`#lesson [data-g="${wr}"]`);await p.waitForTimeout(600);const a=await p.textContent('#lesson [data-game] .fb');const au1=(await p.evaluate(()=>window.__au)).map(x=>x.src+':'+x.ev.join('/'));
   await p.click(`#lesson [data-g="${kk}"]`);await p.waitForTimeout(700);const c=await p.textContent('#lesson [data-game] .fb');const au2=(await p.evaluate(()=>window.__au)).map(x=>x.src+':'+x.ev.join('/'));
   if(!/Chưa đúng/.test(a)||!/Đúng rồi/.test(c))notes.push('vòng '+(r+1)+' phản hồi');
   if(!au1.some(x=>/chung\/chua-dung\.mp3:.*playing/.test(x))||!au2.some(x=>/chung\/dung-roi\.mp3:.*playing/.test(x)))notes.push('vòng '+(r+1)+' âm thanh '+au1.concat(au2).join(','));
   await p.waitForTimeout(700)}
  const end=await p.textContent('#lesson [data-game]');return [notes,end]};
 for(const [ma,k,lab] of [['TV-K1-HV-B02','tu','Bài 2 – Đọc từ, chọn tranh đúng'],['TV-K1-HV-B03','tu','Bài 3 – Đọc từ, chọn tranh đúng'],['TV-K1-HV-B03','cau','Bài 3 – Đọc câu, chọn tranh đúng']]){
  const [notes,end]=await gameRun(ma,k);
  rec(`${w}px V7.1: ${lab}: chọn sai báo "Chưa đúng" + phát chua-dung.mp3, chọn đúng báo "Đúng rồi" + phát dung-roi.mp3, xong hiện lời khen`,!notes.length&&/Giỏi lắm! Bạn đã chọn đúng ngay lần đầu 0\//.test(end),notes.join('; ')||end.trim().slice(0,90))}
 // thanh Đang phát: Dừng, Nghe lại, không chồng tiếng
 await p.evaluate(()=>{window.__au=[];window.BLS_play('dung-roi')});await p.waitForTimeout(500);
 const np1=await p.evaluate(()=>{const n=document.querySelector('.nowplay');return n&&!n.hidden&&n.textContent});
 await p.click('.nowplay [data-np="stop"]');await p.waitForTimeout(200);const st1=await p.evaluate(()=>{const a=window.__au[0];return a.ev.join('/')+'|'+document.querySelector('.nowplay').textContent});
 await p.click('.nowplay [data-np="again"]');await p.waitForTimeout(600);const st2=await p.evaluate(()=>window.__au.map(a=>a.src+':'+a.ev.join('/')).join(','));
 await p.evaluate(()=>{window.__au=[];window.BLS_play('chua-dung')});await p.waitForTimeout(300);await p.evaluate(()=>window.BLS_play('gioi-lam'));await p.waitForTimeout(600);
 const ov=await p.evaluate(()=>window.__au.map(a=>a.src+':'+a.ev.join('/')));
 rec(`${w}px V7.1: thanh "Đang phát" hiện lời đang đọc; nút Dừng dừng tiếng; Nghe lại phát lại từ đầu; bấm tiếng mới thì tiếng cũ dừng (không chồng)`,/Đang phát: Đúng rồi! Giỏi lắm\./.test(np1)&&/pause/.test(st1)&&/Vừa nghe/.test(st1)&&/dung-roi\.mp3:playing/.test(st2.split(',').pop())&&/chua-dung.*pause/.test(ov[0])&&/gioi-lam.*playing/.test(ov[1]),`${np1} | ${st1} | ${st2} | ${ov.join(',')}`);
 rec(`${w}px V7.1: 3 tệp MP3 thật (dung-roi, chua-dung, gioi-lam) mở và phát được trong trình duyệt`,['dung-roi','chua-dung','gioi-lam'].every(k=>st2.includes(k)||ov.join().includes(k)),ov.join(','));
 // 12 tệp MP3 thật: phát đúng tệp, không dùng giọng máy
 const M12=[['chung','dung-roi'],['chung','chua-dung'],['chung','gioi-lam'],['chung','nghe-lai-nhe'],['chung','xong-bai'],['huong-dan','hd-kiem-tra'],['bai','bai-tv-k1-hv-b01'],['huong-dan','hd-b01-bang-chu'],['huong-dan','hd-b01-29'],['huong-dan','hd-b01-net'],['huong-dan','hd-b01-dau'],['huong-dan','hd-b01-ten']];
 const m12bad=[];
 for(const [dir,id] of M12){const t0=await p.evaluate(()=>window.__tts||0);await p.evaluate(i=>{window.__au=[];window.BLS_play(i)},id);await p.waitForTimeout(700);
  const r=await p.evaluate(()=>window.__au.map(a=>a.src+':'+a.ev.join('/')));const t1=await p.evaluate(()=>window.__tts||0);
  if(!r.some(x=>x.startsWith(`${dir}/${id}.mp3:`)&&/playing/.test(x))||t1!==t0)m12bad.push(id+' '+r.join(','))}
 await p.evaluate(()=>window.BLS_play&&document.querySelector('.nowplay [data-np="stop"]')&&document.querySelector('.nowplay [data-np="stop"]').click());
 rec(`${w}px V7.1: đủ 12 tệp MP3 thật phát đúng tệp, đúng thư mục, không dùng giọng máy`,!m12bad.length,m12bad.join(' | ')||'12/12');
 // nút loa ở các bước Bài 1 phát đúng 5 lời hướng dẫn hd-b01
 await openSheet(p,A,'TV-K1-HV-B01');await p.click('[data-v6s="hoc"]');await p.waitForSelector('#lesson .meta');
 for(let j=0;j<12&&!(await meta(p)).includes('Bước 1/');j++){await p.click('#prev');await p.waitForTimeout(150)}
 const heard=new Set();const nB1=V6.BAI['TV-K1-HV-B01'].buoc.length;
 for(let i=0;i<nB1;i++){await p.waitForTimeout(400);const ids=await p.$$eval('#lesson [data-audio^="hd-b01"]',bs=>[...new Set(bs.map(x=>x.dataset.audio))]);
  for(const id of ids){await p.evaluate(()=>{window.__au=[]});await p.click(`#lesson [data-audio="${id}"] >> nth=0`);await p.waitForTimeout(600);
   const r=await p.evaluate(()=>window.__au.map(a=>a.src+':'+a.ev.join('/')));if(r.some(x=>x.includes(`huong-dan/${id}.mp3`)&&/playing/.test(x)))heard.add(id)}
  if(i<nB1-1){await p.click('#next')}}
 const need5=['hd-b01-bang-chu','hd-b01-29','hd-b01-net','hd-b01-dau','hd-b01-ten'];
 rec(`${w}px V7.1: Bài 1: bấm nút loa ở từng bước phát đúng 5 tệp lời hướng dẫn (bảng chữ, 29 chữ cái, nét chữ, dấu thanh, tên của tôi)`,need5.every(x=>heard.has(x)),[...heard].join(', ')||'không nghe được tệp nào');
 // nút "Nghe tên bài" ở Lộ trình phát tệp tên Bài 1
 await openSheet(p,A,'TV-K1-HV-B01');const hasT=await p.$('[data-audio="bai-tv-k1-hv-b01"]');let tn='không thấy nút';
 if(hasT){await p.evaluate(()=>{window.__au=[]});await p.click('[data-audio="bai-tv-k1-hv-b01"] >> nth=0');await p.waitForTimeout(700);tn=(await p.evaluate(()=>window.__au.map(a=>a.src+':'+a.ev.join('/')))).join(',')}
 rec(`${w}px V7.1: nút "Nghe tên bài" của Bài 1 phát tệp bai-tv-k1-hv-b01.mp3`,/bai\/bai-tv-k1-hv-b01\.mp3:.*playing/.test(tn),tn);
 rec(`${w}px V7.1: không lỗi JavaScript`,!errs.length,errs.join(' | '));
 await ctx.close()}
// ===== Bản thử có MP3/ảnh thử: chạy hết 10 bài =====
const doneB={};
{const ctx=await b.newContext({viewport:{width:1280,height:850}});await ctx.addInitScript(HOOK);const p=await ctx.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 const bad=[];p.on('response',r=>{if(r.status()>=400)bad.push(r.status()+' '+r.url().split('8782/')[1])});
 await p.goto(F);await p.waitForTimeout(800);
 for(const ma of V6MA){const B=V6.BAI[ma];
  await openSheet(p,F,ma);await p.click('[data-v6s="hoc"]');await p.waitForTimeout(500);
  const N=B.buoc.length,clicked=new Set(),notes=[];let noaud=0,broken=0,ofl=0;
  for(let i=0;i<N;i++){const s=B.buoc[i];await p.waitForTimeout(450);await p.evaluate(()=>{window.__au=[]});
   noaud+=await p.$$eval('#lesson .noaud',x=>x.length);broken+=await p.evaluate(()=>document.querySelectorAll('#lesson .imgbox:not(.ok)').length);
   if(await overflow(p,1280))ofl++;
   const ids=await p.$$eval('#lesson .stage [data-audio]',x=>x.filter(b=>b.offsetParent&&!b.closest('details:not([open])')).map(b=>b.dataset.audio));
   for(const id of [...new Set(ids)]){await p.click(`#lesson .stage [data-audio="${id}"] >> nth=0`);await p.waitForTimeout(120);clicked.add(id)}
   // tương tác theo kiểu bước
   if(s.k==='danhvan'){await p.click('[data-dv="0"]');if(await p.textContent('[data-dv="0"]')!==s.items[0].t)notes.push('đánh vần không hiện tiếng')}
   if(s.k==='taotieng'){for(let r=0;r<s.rows.length;r++){const row=s.rows[r],wr=row.opts.find(o=>o!==row.t);
     await p.click(`.ttrow[data-row="${r}"] [data-o="${wr}"]`);const a=await p.textContent('.stage .fb');await p.click(`.ttrow[data-row="${r}"] [data-o="${row.t}"]`);const c=await p.textContent('.stage .fb');
     if(!/Chưa đúng/.test(a)||!/Đúng rồi/.test(c))notes.push('tạo tiếng hàng '+r)}}
   if(s.k==='ghep'){const order=s.items.map((x,k)=>k);await p.click('[data-p="0"]');for(const k of order){const wr=(k+1)%order.length;if(order.length>1){await p.click(`[data-c="${k}"]`);await p.click(`[data-p="${wr}"]`);if(!/Chưa đúng/.test(await p.textContent('.stage .fb')))notes.push('ghép sai không báo')}
     await p.click(`[data-c="${k}"]`);await p.click(`[data-p="${k}"]`)}
    if(!/ghép đúng tất cả/.test(await p.textContent('.stage .fb')))notes.push('ghép chưa báo xong')}
   if(s.k==='dau'){for(let k=0;k<s.items.length;k++){await p.click(`#dauBox [data-o="${s.items[k].dap}"]`);if(!/Đúng rồi/.test(await p.textContent('#dauBox .fb')))notes.push('dấu tranh '+(k+1));if(k<s.items.length-1)await p.click('#dauTiep')}}
   if(s.k==='bangchu'){for(const x of (await p.$$('.abc')).slice(0,29))await x.click();if(await p.textContent('#dem')!=='29')notes.push('đếm chữ');await p.click('#demXem');if(await p.$eval('#demKq',e=>e.hidden))notes.push('đáp án 29')}
   if(s.k==='viet'||s.k==='tonet'||s.k==='so'){const c=await p.$('#cv6');await c.scrollIntoViewIfNeeded();const bb=await c.boundingBox();await p.mouse.move(bb.x+bb.width/2-40,bb.y+80);await p.mouse.down();await p.mouse.move(bb.x+bb.width/2+40,bb.y+200,{steps:10});await p.mouse.up();
    const ink=()=>p.evaluate(()=>{const cv=document.querySelector('#cv6'),d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data;let n=0;for(let i=0;i<d.length;i+=4)if(d[i]<40&&d[i+1]>80&&d[i+1]<110&&d[i+2]<80&&d[i+3]>200)n++;return n});
    const i1=await ink();await p.click('#cvC');const i2=await ink();if(!(i1>100&&i2<20))notes.push(`canvas mực ${i1}/${i2}`);
    if(await p.$$eval('[data-vi]',x=>x.length)>1){await p.click('[data-vi="1"]');if(await p.getAttribute('[data-vi="1"]','aria-pressed')!=='true')notes.push('chọn mẫu')}}
   await p.waitForTimeout(1500);const au=await p.evaluate(()=>window.__au);const notPlayed=au.filter(a=>!a.ev.includes('playing')&&!a.ev.includes('pause'));if(notPlayed.length)notes.push('không phát: '+notPlayed.map(a=>a.src).join(','));
   if(ma==='TV-K1-HV-B01'||ma==='TV-K1-HV-B07')await p.screenshot({path:`${SHOT}/thu-${ma}-buoc-${i+1}.png`,fullPage:true});
   await p.click('#next');}
  await p.waitForTimeout(400);const fin=await p.textContent('#lesson');
  rec(`Bản thử ${ma}: đi hết ${N} bước; mọi nút nghe phát đúng tệp; ảnh hiện; tương tác đúng/sai đúng; hoàn thành`,!noaud&&!broken&&!ofl&&!notes.length&&/Bạn đã học xong bài/.test(fin),`${clicked.size} mã âm thanh đã bấm; thiếu âm ${noaud}; ảnh lỗi ${broken}; ${notes.join('; ')}`);
  // luyện tập: chọn sai rồi chọn đúng từng câu
  await p.click('#lesson [data-v6q="luyen"]');await p.waitForTimeout(1200);const lnotes=[];
  const nq=+((await meta(p)).match(/Câu 1\/(\d+)/)||[0,0])[1];
  for(let k=0;k<nq;k++){const q=B.cau_hoi[k];await p.waitForTimeout(150);await p.evaluate(()=>{window.__au=[]});
   const wr=q.opts.find(o=>o!==q.dap);await p.click(`#qbox [data-o="${wr}"]`);const a=await p.textContent('#qbox .fb');await p.click(`#qbox [data-o="${q.dap}"]`);const c=await p.textContent('#qbox .fb');
   if(!/Chưa đúng/.test(a)||!/Đúng rồi/.test(c))lnotes.push('câu '+(k+1));await p.click('#next')}
  const lt=await p.textContent('#lesson');rec(`Bản thử ${ma}: luyện tập ${nq} câu, báo đúng/chưa đúng ngay, đủ câu (không bỏ câu)`,nq===B.cau_hoi.length&&!lnotes.length&&/Xong phần luyện tập/.test(lt),lnotes.join(','));
  // tự kiểm tra
  await p.click('#lesson [data-v6q="kiem"]');await p.waitForTimeout(1200);let leak=false,fbShown=false;const allWrong=ma==='TV-K1-HV-B04';
  for(let k=0;k<nq;k++){const q=B.cau_hoi[k];await p.waitForTimeout(120);await p.evaluate(()=>{window.__au=[]});await p.click(`#qbox [data-o="${allWrong?q.opts.find(o=>o!==q.dap):q.dap}"]`);await p.waitForTimeout(300);
   if((await p.evaluate(()=>window.__au)).length)leak=true;if(await p.$eval('#qbox .fb',e=>e.textContent.trim()!==''))fbShown=true;await p.click('#next')}
  await p.waitForTimeout(300);const sc=await p.textContent('#lesson .score');const kq=await p.evaluate(ma=>JSON.parse(localStorage.getItem('banlangso-v3')).v6kq[ma],ma);
  rec(`Bản thử ${ma}: tự kiểm tra không báo đúng/sai hay phát âm khi chọn; nộp bài hiện ${allWrong?'0':nq}/${nq}, lưu kết quả`,!leak&&!fbShown&&sc===`${allWrong?0:nq}/${nq}`&&kq&&kq.r===(allWrong?0:nq),`${sc}; ${JSON.stringify(kq)}`);
  doneB[ma]=1}
 rec('Bản thử: không lỗi JavaScript, không tệp 404 khi đủ tệp',!errs.length&&!bad.length,[...errs,...bad].slice(0,5).join(' | '));
 // tiến độ sau 10 bài
 await p.reload();await p.goto(F+'#tien-do');await p.waitForTimeout(400);
 const t6=await p.$$eval('#prog .ltab >> nth=1',()=>0).catch(()=>0);
 const rows=await p.evaluate(()=>[...document.querySelectorAll('#prog .ltab')[1].querySelectorAll('tbody tr')].map(r=>r.textContent));
 const st=await p.evaluate(()=>JSON.parse(localStorage.getItem('banlangso-v3')));
 rec('Tiến độ: 10 bài V6 ghi "Đã học xong" và điểm tự kiểm tra gần nhất; lịch sử tự kiểm tra có tối đa 10 lần',rows.length===10&&rows.every(r=>/Đã học xong/.test(r))&&V6MA.every(m=>st.done[m])&&st.tests.length===10,rows[3]);
 rec('Không lưu tên người học trong dữ liệu máy',!/"ten"|hoTen|name/i.test(JSON.stringify(st)));
 await p.goto(F+'#lo-trinh');await p.waitForTimeout(300);
 const pb=await p.evaluate(()=>document.querySelector('#pbar').textContent.replace(/\s+/g,' '));
 rec('Thanh tiến độ Học vần tính 10/82 hoàn thành, 10/10 bài học được',/10\/82/.test(pb)&&/10\/10/.test(pb),pb.trim().slice(0,160));
 // học tiếp từ bước đang dừng
 await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('banlangso-v3'));delete s.done['TV-K1-HV-B05'];localStorage.setItem('banlangso-v3',JSON.stringify(s))});await p.reload();
 await openSheet(p,F,'TV-K1-HV-B05');await p.click('[data-v6s="hoc"]');await p.waitForTimeout(300);await p.click('#next');await p.waitForTimeout(200);await p.click('#next');await p.waitForTimeout(200);
 await p.click('#lesson [data-exit]');await p.waitForTimeout(300);await p.reload();await openSheet(p,F,'TV-K1-HV-B05');const sh5=await p.textContent('#sheet');
 await p.click('[data-v6s="hoc"]');await p.waitForTimeout(300);const m5=await meta(p);
 rec('Thoát giữa bài, tải lại: hộp bài ghi "Học tiếp từ bước 3" và mở đúng bước 3',/Học tiếp từ bước 3/.test(sh5)&&/Bước 3\//.test(m5),m5);
 await p.click('#prev');await p.waitForTimeout(200);rec('Nút Bước trước quay lại bước 2',/Bước 2\//.test(await meta(p)));
 // điều hướng: Bài tiếp
 await p.goto(F+'#lo-trinh');await openSheet(p,F,'TV-K1-HV-B09');await p.click('[data-v6s="hoc"]');const n9=V6.BAI['TV-K1-HV-B09'].buoc.length;for(let i=0;i<n9;i++){await p.click('#next');await p.waitForTimeout(150)}
 await p.click('#nextL');await p.waitForTimeout(300);rec('Màn xong bài 9 → nút "Bài tiếp" mở hộp bài 10',/TV-K1-HV-B10/.test(await p.textContent('#sheet')));await p.click('#sheet [data-close]');
 // chuyển trang giữa chừng thì dừng âm thanh, không lỗi
 await openSheet(p,F,'TV-K1-HV-B02');await p.click('[data-v6s="hoc"]');await p.waitForTimeout(300);await p.goto(F+'#trang-chu');await p.waitForTimeout(300);await p.goBack();await p.waitForTimeout(400);
 rec('Rời bài sang trang khác rồi quay lại: bài hiện lại đúng bước, không lỗi',/Bước 1\//.test(await meta(p))&&!errs.length,await meta(p));
 // bàn phím
 await openSheet(p,F,'TV-K1-HV-B02');await p.keyboard.press('Tab');await p.focus('[data-v6s="hoc"]');await p.keyboard.press('Enter');await p.waitForTimeout(400);
 const foc=await p.evaluate(()=>document.activeElement&&document.activeElement.classList.contains('v6h'));
 const i2=V6.BAI['TV-K1-HV-B02'].buoc.findIndex(s=>s.k==='taotieng');for(let i=0;i<i2;i++){await p.focus('#next');await p.keyboard.press('Enter');await p.waitForTimeout(150)}
 const row=V6.BAI['TV-K1-HV-B02'].buoc[i2].rows[0];await p.focus(`.ttrow[data-row="0"] [data-o="${row.t}"]`);
 const ring=await p.evaluate(()=>{const e=document.activeElement;const cs=getComputedStyle(e);return cs.outlineStyle!=='none'&&parseFloat(cs.outlineWidth)>=2});
 await p.keyboard.press('Enter');const kr=await p.getAttribute(`.ttrow[data-row="0"] [data-o="${row.t}"]`,'class');
 await p.focus('#lesson [data-exit]');await p.keyboard.press('Enter');await p.waitForTimeout(300);
 rec('Bàn phím: Enter mở bài, tiêu đề bước nhận tiêu điểm, Tab tới đáp án có viền tiêu điểm, Enter chọn được, thoát bài bằng bàn phím',foc&&ring&&/right/.test(kr)&&/lo-trinh/.test(p.url()),`tiêu đề ${foc}, viền ${ring}, chọn ${kr}`);
 // tương phản
 const cres=[];
 for(const [ma,k] of [['TV-K1-HV-B01',0],['TV-K1-HV-B02',1],['TV-K1-HV-B07',3],['TV-K1-HV-B10',4]]){await openSheet(p,F,ma);cres.push(['hộp '+ma,await p.evaluate(CONTRAST,'#sheet')]);await p.click('[data-v6s="hoc"]');await p.waitForTimeout(300);for(let i=0;i<k;i++)await p.click('#next');await p.waitForTimeout(400);cres.push([ma+' bước '+(k+1),await p.evaluate(CONTRAST,'#lesson')]);await p.click('#lesson [data-exit]')}
 await openSheet(p,F,'TV-K1-HV-B03');await p.click('[data-v6s="kiem"]');await p.waitForTimeout(1200);cres.push(['tự kiểm tra',await p.evaluate(CONTRAST,'#lesson')]);
 await p.goto(F+'#tien-do');await p.waitForTimeout(300);cres.push(['tiến độ',await p.evaluate(CONTRAST,'#prog')]);
 const cb=cres.filter(c=>c[1].bad.length);rec('Tương phản chữ/nền màn bài V6, hộp bài, tự kiểm tra, tiến độ đạt WCAG AA (4,5:1; chữ lớn 3:1)',!cb.length,cb.length?cb.map(c=>c[0]+': '+c[1].bad.join(', ')).join(' || '):cres.map(c=>c[0]+' min '+c[1].min).join('; '));
 await ctx.close()}
// ===== 360px với tệp thử: không tràn ngang ở mọi bước 10 bài =====
{const ctx=await b.newContext({viewport:{width:360,height:760},isMobile:true,hasTouch:true});const p=await ctx.newPage();const ofl=[];const tooSmall=[];
 for(const ma of V6MA){await openSheet(p,F,ma);await p.click('[data-v6s="hoc"]');await p.waitForTimeout(300);const N=V6.BAI[ma].buoc.length;
  for(let i=0;i<N;i++){await p.waitForTimeout(250);if(await overflow(p,360))ofl.push(ma.slice(-3)+'#'+(i+1));
   const sm=await p.$$eval('#lesson button',x=>x.filter(b=>b.offsetParent&&!b.closest('.v6bd')).map(b=>b.getBoundingClientRect()).filter(r=>r.height<40||r.width<40).length);if(sm)tooSmall.push(ma.slice(-3)+'#'+(i+1)+':'+sm);
   if(['TV-K1-HV-B02','TV-K1-HV-B07','TV-K1-HV-B10'].includes(ma))await p.screenshot({path:`${SHOT}/thu-360-${ma}-buoc-${i+1}.png`,fullPage:true});
   await p.click('#next')}}
 rec('360px (có tệp thử): mọi bước của 10 bài không tràn ngang',!ofl.length,ofl.join(','));
 rec('360px: nút bấm trong bài cao/rộng ≥ 40px (dễ chạm)',!tooSmall.length,tooSmall.slice(0,8).join(' '));
 // vẽ bằng chạm
 await openSheet(p,F,'TV-K1-HV-B02');await p.click('[data-v6s="hoc"]');const iv=V6.BAI['TV-K1-HV-B02'].buoc.findIndex(s=>s.k==='viet');for(let i=0;i<iv;i++)await p.click('#next');await p.waitForTimeout(400);
 const c=await p.$('#cv6');await c.scrollIntoViewIfNeeded();const bb=await c.boundingBox();
 const cdp=await ctx.newCDPSession(p);const tp=(type,x,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y}]});
 await tp('touchStart',bb.x+60,bb.y+80);for(let k=1;k<=10;k++)await tp('touchMove',bb.x+60+k*12,bb.y+80+k*12);await tp('touchEnd');await p.waitForTimeout(200);
 const ink=await p.evaluate(()=>{const cv=document.querySelector('#cv6'),d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data;let n=0;for(let i=0;i<d.length;i+=4)if(d[i]<40&&d[i+1]>80&&d[i+1]<110&&d[i+2]<80&&d[i+3]>200)n++;return n});
 const sy=await p.evaluate(()=>scrollY);
 rec('360px cảm ứng: vuốt ngón tay trên bảng ô li thì vẽ được nét',ink>100,`điểm mực ${ink}`);
 await ctx.close()}
// ===== Ngoại tuyến =====
{const ctx=await b.newContext({viewport:{width:360,height:760}});await ctx.addInitScript(HOOK);const p=await ctx.newPage();
 await p.goto(F);await p.evaluate(async()=>{await navigator.serviceWorker.ready});await p.reload();await p.waitForTimeout(600);
 const shell=await p.evaluate(async()=>{const k=await caches.keys();return k.join(',')});
 await p.goto(F+'#tro-giup');await p.waitForTimeout(300);await p.click('#packBtn');await p.waitForFunction(()=>/Đã lưu/.test(document.querySelector('#packMsg').textContent),null,{timeout:60000});
 const msg=await p.textContent('#packMsg');
 await ctx.setOffline(true);await p.goto(F);await p.waitForTimeout(800);
 await openSheet(p,F,'TV-K1-HV-B07');await p.click('[data-v6s="hoc"]');await p.waitForTimeout(500);
 const ok1=await p.evaluate(()=>!!document.querySelector('#lesson .meta'));
 await p.evaluate(()=>{window.__au=[]});await p.click('#lesson .stage [data-audio] >> nth=0');await p.waitForTimeout(800);const ev=await p.evaluate(()=>window.__au[0]&&window.__au[0].ev);
 await p.click('#next');await p.waitForTimeout(800);const imgs=await p.evaluate(()=>[...document.querySelectorAll('#lesson img')].filter(i=>i.naturalWidth).length);
 rec('Ngoại tuyến (localhost, máy thử): tải bài về máy, tắt mạng: mở được bài V6, ảnh và MP3 đã tải vẫn chạy',ok1&&imgs>0&&ev&&ev.includes('playing'),`${msg.slice(0,60)} | bộ nhớ: ${shell} | ảnh ${imgs} | phát ${ev}`);
 await ctx.setOffline(false);
 const r404=await p.evaluate(async()=>{const r=await fetch('assets/audio/chung/khong-ton-tai.mp3');const t=await r.text();return r.status+' '+(/Bản Làng Số|id="lesson"/i.test(t)?'TRẢ VỀ TRANG ỨNG DỤNG':'không phải trang ứng dụng')});
 rec('Service worker: tệp MP3 không tồn tại trả 404 của máy chủ, không trả trang ứng dụng (index.html)',/^404 không/.test(r404),r404);
 rec(`Service worker: bộ nhớ đệm ${SHELL} có đủ tệp JS của bài học`,await p.evaluate(async(SHELL)=>{const c=await caches.open(SHELL);return !!(await c.match(location.origin+'/js/bai-hoc-v6.js'))&&!!(await c.match(location.origin+'/js/hoc-lieu-v6.js'))&&!!(await c.match(location.origin+'/js/hoc-lieu-v7.js'))},SHELL));
 await ctx.close();}
// ===== Nâng cấp từ V5: giữ tiến độ =====
{const ctx=await b.newContext();const p=await ctx.newPage();await p.goto(A);
 await p.evaluate(()=>{localStorage.clear();localStorage.setItem('banlangso-v3',JSON.stringify({done:{'MẪU-B':'05/12/2026'},tests:[{d:'05/12/2026',src:'MẪU',r:3,n:5}],started:{},practice:2,v5:{last:'TV-K1-HV-B05',lastBy:{}}}))});
 await p.goto(A+'#tien-do');await p.reload();await p.waitForTimeout(400);const t=await p.textContent('#prog');
 await openSheet(p,A,'TV-K1-HV-B01');await p.click('[data-v6s="hoc"]');await p.waitForTimeout(300);const okm=!!(await meta(p));
 rec('Dữ liệu tiến độ V3–V5 (khóa banlangso-v3, chưa có v6kq) vẫn đọc được, mở bài V6 không lỗi',/3\s*\/\s*5|3<small> \/ 5/.test(await p.innerHTML('#prog'))&&okm);
 await ctx.close()}
// ===== Nâng cấp từ V5: bộ nhớ đệm =====
{const ctx=await b.newContext();const p=await ctx.newPage();await p.goto(F.replace('index.html','manifest.webmanifest'));
 await p.evaluate(async()=>{await (await caches.open('banlangso-shell-v5-1')).put('/x',new Response('v5'));await (await caches.open('banlangso-shell-v6-2')).put('/y',new Response('v6'));await (await caches.open('banlangso-shell-v7-1')).put('/z',new Response('v71'));await (await caches.open('banlangso-media-v4')).put('/m',new Response('m'));await (await caches.open('trang-khac')).put('/k',new Response('k'))});
 await p.goto(F);await p.evaluate(async()=>{await navigator.serviceWorker.ready});await p.waitForTimeout(1500);
 const k=await p.evaluate(async()=>(await caches.keys()).sort().join(','));const m=await p.evaluate(async()=>!!(await caches.match('/m')));
 rec('Nâng cấp từ V5/V6: service worker V7.1 xóa bộ nhớ giao diện cũ, giữ bộ nhớ âm thanh/ảnh đã tải (media-v4) và bộ nhớ của trang khác',k===['banlangso-media-v4',SHELL,'trang-khac'].sort().join()&&m,k);
 await ctx.close()}
await b.close();
fs.writeFileSync(`${SHOT}/ket-qua-tu-dong.json`,JSON.stringify(R,null,1));
console.log('TỔNG:',R.filter(r=>r[1]==='Đạt').length,'Đạt /',R.length);
})();
