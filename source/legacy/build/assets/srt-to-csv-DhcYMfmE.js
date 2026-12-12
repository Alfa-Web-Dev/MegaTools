import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";var c=e(t(),1),l=n(),u=`1
00:00:01,000 --> 00:00:04,500
Hello, welcome to this video tutorial.

2
00:00:05,000 --> 00:00:08,200
In this video, we will learn how to convert subtitles.

3
00:00:09,100 --> 00:00:12,400
It is fully client-side and extremely fast.`;s(()=>{let[e,t]=(0,c.useState)(``),[n,s]=(0,c.useState)(``),d=e=>{let t=e.replace(/\r\n/g,`
`).replace(/\r/g,`
`).trim();if(!t)return[];let n=t.split(/\n\s*\n/),r=[];return n.forEach(e=>{let t=e.trim().split(`
`);if(t.length<2)return;let n=``,i=``,a=[];/^\d+$/.test(t[0].trim())?(n=t[0].trim(),i=t[1]?t[1].trim():``,a=t.slice(2)):(i=t[0].trim(),a=t.slice(1));let o=i.match(/(\d{2}:\d{2}:\d{2}[.,]\d{3})\s*-->\s*(\d{2}:\d{2}:\d{2}[.,]\d{3})/);o&&r.push({id:n||(r.length+1).toString(),startTime:o[1],endTime:o[2],text:a.join(`
`).trim()})}),r},f=e=>{if(e.length===0)return``;let t=[`Number`,`Start Time`,`End Time`,`Text`],n=e.map(e=>{let t=e.text.replace(/"/g,`""`);return`"${e.id}","${e.startTime}","${e.endTime}","${t}"`});return[t.join(`,`),...n].join(`
`)};return(0,c.useEffect)(()=>{let t=d(e);s(f(t))},[e]),(0,l.jsxs)(a,{children:[(0,l.jsx)(i,{children:(0,l.jsx)(r,{label:`Input SRT Subtitles`,value:e,onChange:e=>t(e.target.value),placeholder:`Paste your SRT content here or upload an SRT file...`,className:`mb-4 font-mono text-sm`,showFileUploadButton:!0,fileUploadAccepts:`.srt`,rows:15,sample:u})}),(0,l.jsx)(o,{children:(0,l.jsx)(r,{value:n,readOnly:!0,label:`Output CSV`,placeholder:`CSV format output will appear here...`,className:`mb-4 font-mono text-sm`,rows:15,showClearButton:!1,showDownloadButton:!0,downloadFileName:`subtitles.csv`})})]})});