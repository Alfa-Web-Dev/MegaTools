import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Input-Dr9wXVXA.js";import{n as a,r as o,t as s}from"./Right-BAFGYpFE.js";import{t as c}from"./RenderTool-CqGg35qI.js";import{t as l}from"./src-BDiGZFQM.js";var u=e(t(),1),d=e(l(),1),f=n(),p=`{
  "order_id": 5021,
  "customer_email": "maya.chen@example.com",
  "is_paid": true,
  "total_amount": 184.75,
  "placed_at": "2026-07-11T09:15:00Z",
  "shipping": {
    "city": "Portland",
    "country": "US",
    "postal_code": "97201"
  },
  "line_items": [
    {
      "sku": "SKU-441",
      "quantity": 2,
      "unit_price": 39.5
    },
    {
      "sku": "SKU-902",
      "quantity": 1,
      "unit_price": 105.75
    }
  ]
}`;function m(e){let t=e.trim().replace(/[^a-zA-Z0-9_]/g,``);return t?/^[A-Za-z_]/.test(t)?t.toLowerCase():`table_${t.toLowerCase()}`:`records`}function h(e){return e.split(`
`).filter(e=>e.trim().startsWith(`CREATE TABLE `)).length}function g(){let[e,t]=(0,u.useState)(p),[n,c]=(0,u.useState)(`orders`),[l,g]=(0,u.useState)(``),[_,v]=(0,u.useState)(0),[y,b]=(0,u.useState)(``);return(0,u.useEffect)(()=>{let t=setTimeout(()=>{if(!e.trim())g(``),v(0),b(``);else try{let t=JSON.parse(e);if(typeof t!=`object`||!t||Array.isArray(t))throw Error(`Input must be a JSON object at the root level.`);let r=d.mysql(m(n),t);g(r.trim()),v(h(r)),b(``)}catch(e){g(``),v(0),b(e instanceof Error?e.message:`Failed to generate MySQL schema from JSON.`)}},300);return()=>{clearTimeout(t)}},[e,n]),(0,f.jsxs)(o,{children:[(0,f.jsxs)(a,{children:[(0,f.jsx)(`div`,{className:`mb-4`,children:(0,f.jsx)(i,{id:`mysql-table-name`,label:`Root Table Name`,value:n,onChange:e=>c(e.target.value),placeholder:`orders`})}),(0,f.jsx)(r,{label:`JSON Input`,value:e,onChange:e=>t(e.target.value),language:`json`,rows:22,sample:p,showFileUploadButton:!0,fileUploadAccepts:`.json,.txt`,downloadFileName:`sample.json`,placeholder:`Paste sample JSON to infer MySQL CREATE TABLE statements...`})]}),(0,f.jsxs)(s,{children:[(0,f.jsxs)(`div`,{className:`mb-4 rounded-lg bg-blue-50 p-4 text-center`,children:[(0,f.jsx)(`p`,{className:`mb-1 text-sm text-gray-600`,children:`Generated Tables`}),(0,f.jsx)(`p`,{className:`text-3xl font-bold text-primary-600`,children:y?`---`:_}),(0,f.jsx)(`p`,{className:`mt-1 text-xs text-gray-500`,children:`CREATE TABLE statements inferred from nested JSON objects`})]}),(0,f.jsx)(r,{name:`json-to-mysql-output`,label:`MySQL Schema Output`,value:y?`Error: ${y}`:l,language:`sql`,readOnly:!0,rows:24,showClearButton:!1,showCopyButton:!y,showDownloadButton:!y,downloadFileName:`schema.sql`,placeholder:`Generated MySQL CREATE TABLE statements will appear here...`})]})]})}c(g);