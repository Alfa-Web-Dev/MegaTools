import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./ArrowPathIcon-CsrNgr2b.js";import{t as i}from"./Textarea-D63d2z2u.js";import{t as a}from"./Button-DIFakc1b.js";import{n as o,r as s,t as c}from"./Right-BAFGYpFE.js";import{t as l}from"./RenderTool-CqGg35qI.js";import{n as u}from"./useUrlSyncedState-DLqj5Qnw.js";var d=e(t(),1),f=n(),p=`<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>Hello</title>
  </head>
  <body>
    <h1>Hello, world!</h1>
    <p>Encode this HTML to Base64.</p>
  </body>
</html>`,m={},h=e=>{let t=new TextEncoder().encode(e),n=``;for(let e of t)n+=String.fromCharCode(e);return btoa(n)};l(()=>{let[e,t]=(0,d.useState)(p),{reset:n}=u(m),{base64:l,error:g}=(0,d.useMemo)(()=>{let t=e??``;if(!t)return{base64:``,error:``};try{return{base64:h(t),error:``}}catch(e){return{base64:``,error:e instanceof Error?e.message:`Failed to encode HTML.`}}},[e]);return(0,f.jsxs)(s,{children:[(0,f.jsxs)(o,{children:[(0,f.jsx)(i,{label:`HTML input`,language:`html`,value:e,onChange:e=>t(e.target.value),placeholder:`Paste HTML markup here...`,rows:18,sample:p,showFileUploadButton:!0,fileUploadAccepts:`.html,.htm,.txt,text/html`,downloadFileName:`input.html`}),(0,f.jsx)(a,{type:`button`,variant:`secondary`,icon:r,onClick:()=>{t(p),n()},fullWidth:!0,children:`Reset`})]}),(0,f.jsx)(c,{children:(0,f.jsx)(i,{id:`html-base64-output`,label:`Base64 output`,language:`text`,value:g?`Error: ${g}`:l,readOnly:!0,rows:18,showCopyButton:!0,showClearButton:!1,showDownloadButton:!g&&!!l,downloadFileName:`html-base64.txt`,placeholder:`Base64 appears here as you type...`})})]})});