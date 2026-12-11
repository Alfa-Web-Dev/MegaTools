import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Input-Dr9wXVXA.js";import{n as a,r as o,t as s}from"./Right-BAFGYpFE.js";import{t as c}from"./RenderTool-CqGg35qI.js";import{t as l}from"./umd-Bj9PVd0h.js";var u=e(t(),1),d=e(l(),1),f=n(),p=`{
  "event_id": "evt_8f2c91",
  "event_type": "checkout.completed",
  "occurred_at": "2026-07-11T14:22:00Z",
  "payload": {
    "cart_total": 149.95,
    "currency": "USD",
    "items": [
      {
        "product_id": "prd_101",
        "quantity": 1
      },
      {
        "product_id": "prd_205",
        "quantity": 3
      }
    ]
  },
  "retryable": false
}`;function m(e){let t=e.trim().replace(/[^a-zA-Z0-9_]/g,``);return t?/^[A-Za-z_]/.test(t)?t:`Type${t}`:`RootInterface`}function h(e){return e.split(`
`).filter(e=>e.trim().startsWith(`const `)).length}function g(){let[e,t]=(0,u.useState)(p),[n,c]=(0,u.useState)(`RootInterface`),[l,g]=(0,u.useState)(``),[_,v]=(0,u.useState)(0),[y,b]=(0,u.useState)(``);return(0,u.useEffect)(()=>{let t=setTimeout(()=>{if(!e.trim())g(``),v(0),b(``);else try{JSON.parse(e);let t=(0,d.default)(e,{lang:`io-ts`,rootName:m(n)}),r=`import * as t from 'io-ts';\n\n${t}`.trim();g(r),v(h(t)),b(``)}catch(e){g(``),v(0),b(e instanceof Error?e.message:`Failed to convert JSON to io-ts codecs.`)}},300);return()=>{clearTimeout(t)}},[e,n]),(0,f.jsxs)(o,{children:[(0,f.jsxs)(a,{children:[(0,f.jsx)(`div`,{className:`mb-4`,children:(0,f.jsx)(i,{id:`io-ts-root-name`,label:`Root Codec Name`,value:n,onChange:e=>c(e.target.value),placeholder:`RootInterface`})}),(0,f.jsx)(r,{label:`JSON Input`,value:e,onChange:e=>t(e.target.value),language:`json`,rows:22,sample:p,showFileUploadButton:!0,fileUploadAccepts:`.json,.txt`,downloadFileName:`sample.json`,placeholder:`Paste JSON to generate io-ts codecs...`})]}),(0,f.jsxs)(s,{children:[(0,f.jsxs)(`div`,{className:`mb-4 rounded-lg bg-blue-50 p-4 text-center`,children:[(0,f.jsx)(`p`,{className:`mb-1 text-sm text-gray-600`,children:`Generated io-ts Codecs`}),(0,f.jsx)(`p`,{className:`text-3xl font-bold text-primary-600`,children:y?`---`:_}),(0,f.jsx)(`p`,{className:`mt-1 text-xs text-gray-500`,children:`Runtime validators inferred from your JSON structure`})]}),(0,f.jsx)(r,{name:`json-to-io-ts-output`,label:`io-ts Output`,value:y?`Error: ${y}`:l,language:`typescript`,readOnly:!0,rows:24,showClearButton:!1,showCopyButton:!y,showDownloadButton:!y,downloadFileName:`codecs.ts`,placeholder:`Generated io-ts codecs will appear here...`})]})]})}c(g);