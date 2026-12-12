import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{t as c}from"./jadeToHtml-CksdfWfw.js";var l=e(t(),1);function u(e,t={}){if(!e.trim())return{html:``,error:``};try{return{html:c(e,t),error:``}}catch(e){return{html:``,error:e instanceof Error?e.message:`Could not compile Pug template.`}}}var d=n(),f=`doctype html
html(lang="en")
  head
    title Sample Page
  body
    h1 Welcome
    p Converted from Pug with live preview.
    ul
      each item in items
        li= item`;function p(){let[e,t]=(0,l.useState)(f),{html:n,error:s}=(0,l.useMemo)(()=>u(e,{items:[`Fast compile`,`Copy-ready HTML`,`Local only`]}),[e]);return(0,d.jsxs)(a,{children:[(0,d.jsx)(i,{children:(0,d.jsx)(r,{name:`pug-to-html-input`,label:`Pug template`,language:`pug`,value:e,onChange:e=>t(e.target.value),sample:f,rows:20,showFileUploadButton:!0,fileUploadAccepts:`.pug,.jade,.txt`})}),(0,d.jsxs)(o,{children:[s&&(0,d.jsx)(`p`,{className:`mb-3 text-sm text-red-600`,children:s}),(0,d.jsx)(r,{name:`pug-to-html-output`,label:`HTML output`,language:`html`,value:n,readOnly:!0,rows:20,showCopyButton:!0,downloadFileName:`output.html`})]})]})}s(p);