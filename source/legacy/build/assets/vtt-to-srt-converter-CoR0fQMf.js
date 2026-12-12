import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./react-toastify.esm-DkPqw72L.js";import{t as i}from"./Textarea-D63d2z2u.js";import{t as a}from"./Button-DIFakc1b.js";import{n as o,r as s,t as c}from"./Right-BAFGYpFE.js";import{t as l}from"./RenderTool-CqGg35qI.js";import{t as u}from"./Middle-BHOAE_w0.js";var d=e(t(),1),f=n();l(()=>{let[e,t]=(0,d.useState)(``),[n,l]=(0,d.useState)(``),[p,m]=(0,d.useState)(!1);return(0,f.jsxs)(s,{children:[(0,f.jsx)(o,{children:(0,f.jsx)(i,{name:`vtt-to-srt-input`,label:`Input VTT`,value:e,onChange:e=>t(e.target.value),placeholder:`Paste your VTT content here...`,rows:12,showFileUploadButton:!0,sample:`WEBVTT

00:00:00.000 --> 00:00:05.000
Welcome to the introduction video.

00:00:05.500 --> 00:00:10.000
In this video, we will explore the basics of web development.

00:00:10.500 --> 00:00:15.000
Let's begin by understanding HTML, CSS, and JavaScript.

00:00:15.500 --> 00:00:20.000
These are the building blocks of any web page.

00:00:20.500 --> 00:00:25.000
Thank you for watching this introduction.
`})}),(0,f.jsx)(u,{children:(0,f.jsx)(a,{onClick:()=>{try{let t=e.split(`
`),n=[],i=1,a=``,o=!1,s=e=>e.replace(/\./g,`,`);for(let e=0;e<t.length;e++){let r=t[e].trim();if(!(r===``||r.startsWith(`WEBVTT`))){if(r.match(/^\d{2}:\d{2}:\d{2}\.\d{3} --> \d{2}:\d{2}:\d{2}\.\d{3}$/)){let e=s(r);a+=`${i}\n${e}\n`,o=!0,i++}else o&&(a+=r+`

`);r===``&&o&&(n.push(a.trim()),a=``,o=!1)}}a.trim()&&n.push(a.trim()),l(n.join(`

`)),r.success(`VTT successfully converted to SRT!`)}catch(e){console.error(`Error converting VTT to SRT:`,e),r.error(`Failed to convert VTT to SRT. Please check your input.`)}},fullWidth:!0,children:`Convert to SRT`})}),(0,f.jsx)(c,{children:(0,f.jsx)(i,{name:`vtt-to-srt-output`,label:`Output SRT`,value:n,readOnly:!0,placeholder:`Converted SRT content will appear here...`,rows:12,downloadFileName:`download.srt`})})]})});