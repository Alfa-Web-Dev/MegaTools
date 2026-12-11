import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./react-toastify.esm-DkPqw72L.js";import{t as i}from"./Textarea-D63d2z2u.js";import{n as a,r as o,t as s}from"./Right-BAFGYpFE.js";import{t as c}from"./RenderTool-CqGg35qI.js";var l=e(t(),1),u=n(),d=`primary = #0ea5e9
spacing = 14px

button
  background primary
  color #fff
  padding spacing
  border none
  border-radius 8px
  &:hover
    background darken(primary, 12%)`;function f(){let[e,t]=(0,l.useState)(``),[n,c]=(0,l.useState)(``),[f,p]=(0,l.useState)(``);return(0,l.useEffect)(()=>{let t=async()=>{let t=e.trim();if(!t)c(``),p(``);else try{if(typeof window>`u`)throw Error(`Stylus conversion needs browser context.`);window.StylusRenderer||await new Promise((e,t)=>{let n=document.createElement(`script`);n.src=`https://unpkg.com/stylus-lang-bundle@0.64.0/dist/stylus-renderer.min.js`,n.onload=e,n.onerror=t,document.head.appendChild(n)});let e=new window.StylusRenderer(t).render();c(e),p(``)}catch{c(``),p(`Unable to compile Stylus. Check syntax and try again.`),r.error(`Stylus compile failed.`)}},n=setTimeout(()=>{t()},350);return()=>clearTimeout(n)},[e]),(0,u.jsxs)(o,{children:[(0,u.jsx)(a,{children:(0,u.jsx)(i,{label:`Stylus Input`,value:e,onChange:e=>t(e.target.value),rows:14,language:`stylus`,showFileUploadButton:!0,fileUploadAccepts:`.styl,.stylus`,sample:d,placeholder:`Paste Stylus code...`})}),(0,u.jsx)(s,{children:(0,u.jsx)(i,{label:`CSS Output`,value:f||n,readOnly:!0,rows:14,language:`css`,showCopyButton:!0,showDownloadButton:!0,showClearButton:!1,downloadFileName:`converted.css`,placeholder:`Compiled CSS appears here...`})})]})}c(f);