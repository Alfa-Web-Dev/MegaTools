import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Checkbox-DdoanHl1.js";import{t as a}from"./Input-Dr9wXVXA.js";import{n as o,r as s,t as c}from"./Right-BAFGYpFE.js";import{t as l}from"./RenderTool-CqGg35qI.js";import{t as u}from"./dist-BFZ0QLxv.js";import{t as d}from"./src-DxuGmGXl.js";var f=e(t(),1),p=e(u(),1),m=e(d(),1),h=n(),g=`{
  id: 42,
  title: 'Product Catalog',
  active: true,
  tags: ['electronics', 'sale'],
  metadata: {
    author: 'Dev Team',
    lastUpdated: '2026-07-11',
  },
  items: [
    { sku: 'KB-01', name: 'Keyboard', price: 79.99 },
    { sku: 'MS-02', name: 'Mouse', price: 39.99 },
  ],
}`,_=e=>{let t=e.trim();if(!t)return null;try{return JSON.parse(t)}catch{try{return p.default.parse(t)}catch{return Function(`"use strict"; return (${t});`)()}}},v=e=>{let t=e.trim().replace(/[^a-zA-Z0-9_]/g,``);return t?/^[A-Za-z_]/.test(t)?t:`Type${t}`:`Root`},y=(e,t=0)=>{if(e===null)return`null`;if(Array.isArray(e)){if(e.length===0)return`unknown[]`;let n=[...new Set(e.map(e=>y(e,t+1)))];return n.length===1?`${n[0]}[]`:`(${n.join(` | `)})[]`}switch(typeof e){case`string`:return`string`;case`number`:return`number`;case`boolean`:return`boolean`;case`object`:{let n=`  `.repeat(t+1),r=`  `.repeat(t);return`{\n${Object.entries(e).map(([e,r])=>{let i=/^[a-zA-Z_$][\w$]*$/.test(e)?e:`'${e}'`;return`${n}${i}: ${y(r,t+1)};`}).join(`
`)}\n${r}}`}default:return`unknown`}},b=(e,t,n)=>n?`export type ${t} = ${y(e)};`:(0,m.default)(e,{rootName:t}).join(`

`);function x(){let[e,t]=(0,f.useState)(g),[n,l]=(0,f.useState)(`Root`),[u,d]=(0,f.useState)(!1),[p,m]=(0,f.useState)(``),[y,x]=(0,f.useState)(``);return(0,f.useEffect)(()=>{let t=setTimeout(()=>{if(!e.trim())m(``),x(``);else try{let t=b(_(e),v(n),u);m(t),x(``)}catch(e){m(``),x(e instanceof Error?e.message:`Failed to generate TypeScript from JavaScript object.`)}},300);return()=>{clearTimeout(t)}},[e,n,u]),(0,h.jsxs)(s,{children:[(0,h.jsxs)(o,{children:[(0,h.jsxs)(`div`,{className:`mb-4 flex flex-col gap-4`,children:[(0,h.jsx)(a,{id:`root-type-name`,label:`Root Type Name`,value:n,onChange:e=>l(e.target.value),placeholder:`Root`}),(0,h.jsx)(i,{label:`Create mono type alias`,isChecked:u,onChange:d})]}),(0,h.jsx)(r,{label:`JavaScript Object`,value:e,onChange:e=>t(e.target.value),language:`javascript`,rows:22,sample:g,showFileUploadButton:!0,fileUploadAccepts:`.js,.txt`,downloadFileName:`object.js`,placeholder:`Paste a JavaScript object literal...`})]}),(0,h.jsx)(c,{children:(0,h.jsx)(r,{name:`js-object-to-typescript-output`,label:`TypeScript Output`,value:y?`Error: ${y}`:p,language:`typescript`,readOnly:!0,rows:26,showClearButton:!1,showCopyButton:!y,showDownloadButton:!y,downloadFileName:`types.ts`,placeholder:`Generated TypeScript types will appear here...`})})]})}l(x);