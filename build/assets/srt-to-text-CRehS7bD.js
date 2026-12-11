import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Checkbox-DdoanHl1.js";import{n as a,r as o,t as s}from"./Right-BAFGYpFE.js";import{t as c}from"./RenderTool-CqGg35qI.js";var l=e(t(),1),u=n(),d=`1
00:00:01,000 --> 00:00:04,500
Hello, welcome to this video tutorial.

2
00:00:05,000 --> 00:00:08,200
In this video, we will learn how to convert subtitles.

3
00:00:09,100 --> 00:00:12,400
It is fully client-side and extremely fast.`;c(()=>{let[e,t]=(0,l.useState)(``),[n,c]=(0,l.useState)(``),[f,p]=(0,l.useState)(!1),[m,h]=(0,l.useState)(!0),[g,_]=(0,l.useState)(!1),v=e=>{let t=e.replace(/\r\n/g,`
`).replace(/\r/g,`
`).trim();if(!t)return``;let n=t.split(/\n\s*\n/),r=[];return n.forEach(e=>{let t=e.trim().split(`
`);if(t.length<2)return;let n=[];n=/^\d+$/.test(t[0].trim())?t.slice(2):t.slice(1);let i=n.join(` `).trim().replace(/<\/?[^>]+(>|$)/g,``);i&&r.push(i)}),g&&(r=[...new Set(r)]),m&&(r=r.filter(e=>e.trim()!==``)),f?r.join(` `):r.join(`
`)};return(0,l.useEffect)(()=>{c(v(e))},[e,f,m,g]),(0,u.jsxs)(o,{children:[(0,u.jsxs)(a,{children:[(0,u.jsx)(r,{label:`Input SRT Subtitles`,value:e,onChange:e=>t(e.target.value),placeholder:`Paste your SRT content here or upload an SRT file...`,className:`mb-4 font-mono text-sm`,showFileUploadButton:!0,fileUploadAccepts:`.srt`,rows:15,sample:d}),(0,u.jsxs)(`div`,{className:`flex flex-col gap-2 p-4 border border-gray-200 rounded-md bg-gray-50`,children:[(0,u.jsx)(`span`,{className:`text-sm font-semibold text-gray-700`,children:`Text Extraction Options`}),(0,u.jsxs)(`div`,{className:`flex flex-wrap gap-4 mt-2`,children:[(0,u.jsx)(i,{label:`Merge into single line/paragraph`,isChecked:f,onChange:()=>p(!f)}),(0,u.jsx)(i,{label:`Remove empty lines`,isChecked:m,onChange:()=>h(!m)}),(0,u.jsx)(i,{label:`Remove duplicate dialogues`,isChecked:g,onChange:()=>_(!g)})]})]})]}),(0,u.jsx)(s,{children:(0,u.jsx)(r,{value:n,readOnly:!0,label:`Output Plain Text`,placeholder:`Extracted plain text will appear here...`,className:`mb-4 font-mono text-sm`,rows:19,showClearButton:!1,showDownloadButton:!0,downloadFileName:`subtitles_text.txt`})})]})});