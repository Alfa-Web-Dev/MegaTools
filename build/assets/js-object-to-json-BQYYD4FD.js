import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{t as c}from"./dist-BFZ0QLxv.js";var l=e(t(),1),u=e(c(),1),d=n(),f=`{
  title: 'Product Catalog',
  version: 2,
  active: true,
  tags: ['electronics', 'sale'],
  metadata: {
    author: 'Dev Team',
    lastUpdated: '2026-07-11',
  },
  items: [
    { id: 1, name: 'Keyboard', price: 79.99 },
    { id: 2, name: 'Mouse', price: 39.99 },
  ],
}`,p=e=>{let t=e.trim();if(!t)return null;try{return JSON.parse(t)}catch{try{return u.default.parse(t)}catch{return Function(`"use strict"; return (${t});`)()}}};function m(){let[e,t]=(0,l.useState)(f),[n,s]=(0,l.useState)(``),[c,u]=(0,l.useState)(``);return(0,l.useEffect)(()=>{let t=setTimeout(()=>{if(!e.trim())s(``),u(``);else try{let t=p(e);s(JSON.stringify(t,null,2)),u(``)}catch(e){s(``),u(e instanceof Error?e.message:`Failed to parse JavaScript object literal.`)}},300);return()=>{clearTimeout(t)}},[e]),(0,d.jsxs)(a,{children:[(0,d.jsx)(i,{children:(0,d.jsx)(r,{label:`JavaScript Object`,value:e,onChange:e=>t(e.target.value),language:`javascript`,aceEditorOptions:{setOptions:{useWorker:!1}},rows:24,sample:f,showFileUploadButton:!0,fileUploadAccepts:`.js,.txt`,downloadFileName:`object.js`,placeholder:`Paste a JavaScript object literal...`})}),(0,d.jsx)(o,{children:(0,d.jsx)(r,{name:`js-object-to-json-output`,label:`JSON Output`,value:c?`Error: ${c}`:n,language:`json`,readOnly:!0,rows:24,showClearButton:!1,showCopyButton:!c,showDownloadButton:!c,downloadFileName:`output.json`,placeholder:`Valid JSON will appear here...`})})]})}s(m);