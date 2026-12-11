import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./react-toastify.esm-DkPqw72L.js";import{t as i}from"./Textarea-D63d2z2u.js";import{t as a}from"./Button-DIFakc1b.js";import{n as o,r as s,t as c}from"./Right-BAFGYpFE.js";import{t as l}from"./RenderTool-CqGg35qI.js";import{t as u}from"./Middle-BHOAE_w0.js";var d=e(t(),1),f=n();l(()=>{let[e,t]=(0,d.useState)(``),[n,l]=(0,d.useState)(``);return(0,f.jsxs)(s,{children:[(0,f.jsx)(o,{children:(0,f.jsx)(i,{name:`vtt-to-text-input`,label:`Input VTT`,value:e,onChange:e=>t(e.target.value),placeholder:`Paste your VTT content here...`,showFileUploadButton:!0,showCopyButton:!0,rows:12,sample:`WEBVTT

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
`),n=[],i=``;for(let e of t)e.trim()===``||e.match(/^WEBVTT/)||e.match(/^\d{2}:\d{2}:\d{2}/)?i&&=(n.push(i.trim()),``):(e=e.replace(/<\/?[^>]+(>|$)/g,``),e=e.replace(/\d{2}:\d{2}:\d{2}\.\d{3}/g,``),i+=e+` `);i&&n.push(i.trim());let a=n.join(`
`);l(a),r.success(`VTT converted to text successfully!`)}catch(e){console.error(`Error converting VTT to text:`,e),r.error(`Failed to convert VTT to text. Please check your input.`)}},fullWidth:!0,children:`Convert to Text`})}),(0,f.jsx)(c,{children:(0,f.jsx)(i,{name:`vtt-to-text-output`,value:n,readOnly:!0,label:`Output Text`,placeholder:`Converted text will appear here...`,rows:12})})]})});