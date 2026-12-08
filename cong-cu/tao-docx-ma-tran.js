// Tạo bản Word của ma trận 10 bài (cần gói docx: npm i docx). Chạy: node cong-cu/tao-docx-ma-tran.js
const D=require(process.env.DOCX||'docx');const fs=require('fs');const path=require('path');
const ROOT=path.join(__dirname,'..');
const lines=fs.readFileSync(path.join(ROOT,'du-lieu/ma-tran-tv-k1-hv-b01-b10.csv'),'utf8').replace(/^﻿/,'').trim().split(/\r?\n/);
const parse=l=>{const o=[];let c='',q=false;for(let i=0;i<l.length;i++){const ch=l[i];if(q){if(ch==='"'&&l[i+1]==='"'){c+='"';i++}else if(ch==='"')q=false;else c+=ch}else if(ch==='"')q=true;else if(ch===';'){o.push(c);c=''}else c+=ch}o.push(c);return o};
const [H,...R]=lines.map(parse);
const {Document,Packer,Paragraph,TextRun,Table,TableRow,TableCell,WidthType,HeadingLevel,PageOrientation,ShadingType}=D;
const T=(t,o={})=>new TextRun({text:String(t),font:'Times New Roman',size:o.s||24,bold:!!o.b});
const P=(t,o={})=>new Paragraph({children:[T(t,o)],spacing:{after:80}});
const cell=(t,o={})=>new TableCell({width:{size:o.w,type:WidthType.PERCENTAGE},shading:o.h?{type:ShadingType.CLEAR,fill:'E3F1E8',color:'auto'}:undefined,children:[new Paragraph({children:[T(t,{b:o.h,s:22})]})]});
const kids=[new Paragraph({heading:HeadingLevel.HEADING_1,children:[T('MA TRẬN 10 BÀI ĐẦU HỌC VẦN – TIẾNG VIỆT KỲ 1 (ĐỢT 1)',{b:1,s:30})]}),
P('Bản Làng Số V5 · Ngày lập: 06/12/2026 · Trạng thái: CHỜ GIÁO VIÊN DUYỆT.',{b:1}),
P('Mã, tên bài, số trang, số tiết lấy từ mục lục tài liệu hướng dẫn GV (căn cứ Thông tư 33/2021/TT-BGDĐT). Các ô "CẦN ĐỐI CHIẾU" phải điền theo đúng sách hướng dẫn GV và tài liệu học viên; người lập chưa có hai tệp PDF này nên chưa điền, không suy diễn. Hoạt động số là đề xuất thiết kế ứng dụng.')];
R.forEach(r=>{kids.push(new Paragraph({heading:HeadingLevel.HEADING_2,spacing:{before:300},children:[T(`${r[0]} · ${r[2]}`,{b:1,s:28})]}));
 kids.push(new Table({width:{size:100,type:WidthType.PERCENTAGE},rows:H.slice(1).map((h,k)=>new TableRow({children:[cell(h,{h:1,w:28}),cell(r[k+1],{w:72})]}))}))});
const doc=new Document({sections:[{properties:{page:{size:{orientation:PageOrientation.LANDSCAPE},margin:{top:720,bottom:720,left:720,right:720}}},children:kids}]});
Packer.toBuffer(doc).then(b=>{fs.writeFileSync(path.join(ROOT,'du-lieu/ma-tran-tv-k1-hv-b01-b10.docx'),b);console.log('OK')});
