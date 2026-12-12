import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{t as c}from"./jadeToHtml-CksdfWfw.js";var l=e(t(),1),u=n(),d=`doctype html
html
  head
    title Largest companies by market cap
    meta(charset='UTF-8')
  body
    h1 Apple : 2037 Billion
    h2 Microsoft : 1624 Billion
    h3 Amazon : 1611 Billion
    ul
      li Stocks
      li Bonds
      li ETFs
    b This data is as of 21 Sep 2020.`;function f(){let[e,t]=(0,l.useState)(d),n=(0,l.useMemo)(()=>{if(!e.trim())return{html:``,error:``};try{return{html:c(e),error:``}}catch(e){return{html:``,error:e instanceof Error?e.message:`Unable to convert JADE source.`}}},[e]);return(0,u.jsxs)(a,{children:[(0,u.jsxs)(i,{children:[(0,u.jsx)(r,{label:`JADE Input`,value:e,onChange:e=>t(e.target.value),rows:18,language:`text`,sample:d,showFileUploadButton:!0,fileUploadAccepts:`.jade,.pug,.txt,text/plain`,showFullscreenButton:!0,placeholder:`Paste JADE/Pug template here...`}),n.error&&(0,u.jsxs)(`div`,{className:`mt-2 p-3 text-sm text-red-700 border border-red-200 rounded bg-red-50`,children:[(0,u.jsx)(`strong`,{children:`Conversion error:`}),` `,n.error]})]}),(0,u.jsx)(o,{children:(0,u.jsx)(r,{label:`HTML Output`,value:n.html,readOnly:!0,rows:18,language:`html`,showClearButton:!1,showFullscreenButton:!0,downloadFileName:`converted.html`,placeholder:`Converted HTML will appear here...`})})]})}s(f);