import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Input-Dr9wXVXA.js";import{t as a}from"./Select-XOYaq_7P.js";import{n as o,r as s,t as c}from"./Right-BAFGYpFE.js";import{t as l}from"./RenderTool-CqGg35qI.js";import{t as u}from"./umd-Bj9PVd0h.js";var d=e(t(),1),f=e(u(),1),p=n(),m=`{
  "request_id": "req_7c91",
  "status": "completed",
  "retry_count": 0,
  "latency_ms": 128.4,
  "metadata": {
    "region": "us-west-2",
    "service_tier": "standard"
  },
  "events": [
    {
      "name": "queue.accepted",
      "timestamp": "2026-07-11T16:40:00Z"
    },
    {
      "name": "queue.processed",
      "timestamp": "2026-07-11T16:40:02Z"
    }
  ]
}`,h=[{value:`camelCase`,label:`camelCase`},{value:`snakeCase`,label:`snake_case`}];function g(e){let t=e.trim().replace(/[^a-zA-Z0-9_]/g,``);return t?/^[A-Za-z_]/.test(t)?t:`Struct${t}`:`RootStruct`}function _(e){return e.split(`
`).filter(e=>e.trim().startsWith(`struct `)).length}function v(){let[e,t]=(0,d.useState)(m),[n,l]=(0,d.useState)(`ApiResponse`),[u,v]=(0,d.useState)(`camelCase`),[y,b]=(0,d.useState)(``),[x,S]=(0,d.useState)(0),[C,w]=(0,d.useState)(``);return(0,d.useEffect)(()=>{let t=setTimeout(()=>{if(!e.trim())b(``),S(0),w(``);else try{JSON.parse(e);let t=(0,f.default)(e,{lang:`rust-serde`,rustCase:u,rootName:g(n)}),r=`use serde::{Deserialize, Serialize};\n\n${t}`.trim();b(r),S(_(t)),w(``)}catch(e){b(``),S(0),w(e instanceof Error?e.message:`Failed to convert JSON to Rust Serde structs.`)}},300);return()=>{clearTimeout(t)}},[e,n,u]),(0,p.jsxs)(s,{children:[(0,p.jsxs)(o,{children:[(0,p.jsxs)(`div`,{className:`mb-4 grid gap-4 md:grid-cols-2`,children:[(0,p.jsx)(i,{id:`rust-struct-name`,label:`Root Struct Name`,value:n,onChange:e=>l(e.target.value),placeholder:`ApiResponse`}),(0,p.jsx)(a,{id:`rust-case-style`,label:`Field Naming Style`,value:u,onChange:e=>v(e.target.value),options:h})]}),(0,p.jsx)(r,{label:`JSON Input`,value:e,onChange:e=>t(e.target.value),language:`json`,rows:22,sample:m,showFileUploadButton:!0,fileUploadAccepts:`.json,.txt`,downloadFileName:`sample.json`,placeholder:`Paste JSON to generate Rust Serde structs...`})]}),(0,p.jsxs)(c,{children:[(0,p.jsxs)(`div`,{className:`mb-4 rounded-lg bg-blue-50 p-4 text-center`,children:[(0,p.jsx)(`p`,{className:`mb-1 text-sm text-gray-600`,children:`Generated Structs`}),(0,p.jsx)(`p`,{className:`text-3xl font-bold text-primary-600`,children:C?`---`:x}),(0,p.jsx)(`p`,{className:`mt-1 text-xs text-gray-500`,children:`Serde structs with Serialize and Deserialize derives`})]}),(0,p.jsx)(r,{name:`json-to-rust-serde-output`,label:`Rust Serde Output`,value:C?`Error: ${C}`:y,language:`rust`,readOnly:!0,rows:24,showClearButton:!1,showCopyButton:!C,showDownloadButton:!C,downloadFileName:`types.rs`,placeholder:`Generated Rust Serde struct definitions will appear here...`})]})]})}l(v);