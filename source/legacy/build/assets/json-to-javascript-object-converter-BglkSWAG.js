import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{t as c}from"./jsonToJavaScriptLiteral-CsDnQNeV.js";var l=e(t(),1),u=n(),d={setOptions:{useWorker:!1}},f=`{
  "id": 42,
  "title": "Product Catalog",
  "active": true,
  "tags": ["electronics", "sale"],
  "metadata": {
    "author": "Dev Team",
    "lastUpdated": "2026-07-11"
  },
  "items": [
    { "sku": "KB-01", "name": "Keyboard", "price": 79.99 },
    { "sku": "MS-02", "name": "Mouse", "price": 39.99 }
  ]
}`;function p(){let[e,t]=(0,l.useState)(f),[n,s]=(0,l.useState)(``),[p,m]=(0,l.useState)(``);return(0,l.useEffect)(()=>{if(!e.trim())s(``),m(``);else try{s(c(e)),m(``)}catch(e){s(``),m(e instanceof Error?e.message:`JavaScript object conversion failed.`)}},[e]),(0,u.jsxs)(a,{children:[(0,u.jsx)(i,{children:(0,u.jsx)(r,{name:`json-to-javascript-object-input`,label:`JSON input`,language:`json`,value:e,onChange:e=>t(e.target.value),sample:f,rows:18})}),(0,u.jsxs)(o,{children:[p&&(0,u.jsx)(`p`,{className:`mb-3 text-sm text-red-600`,children:p}),(0,u.jsx)(r,{name:`json-to-javascript-object-output`,label:`JavaScript object literal`,language:`javascript`,value:n,readOnly:!0,rows:18,showCopyButton:!0,downloadFileName:`data.js`,aceEditorOptions:d})]})]})}s(p);