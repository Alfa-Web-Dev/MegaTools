import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{t as c}from"./src-BDiGZFQM.js";var l=e(t(),1),u=e(c(),1),d=n(),f=`{
  "order_id": 10482,
  "customer": {
    "name": "Jordan Lee",
    "email": "jordan.lee@example.com",
    "loyalty_tier": "gold"
  },
  "items": [
    {
      "sku": "SKU-204",
      "quantity": 2,
      "unit_price": 19.99
    },
    {
      "sku": "SKU-881",
      "quantity": 1,
      "unit_price": 45.5
    }
  ],
  "total": 85.48,
  "is_paid": true,
  "placed_at": "2026-07-11T14:30:00Z",
  "ship_date": "2026-07-15"
}`;function p(){let[e,t]=(0,l.useState)(f),[n,s]=(0,l.useState)(``),[c,p]=(0,l.useState)(0),[m,h]=(0,l.useState)(``);return(0,l.useEffect)(()=>{let t=setTimeout(()=>{if(!e.trim())s(``),p(0),h(``);else try{let t=JSON.parse(e);if(typeof t!=`object`||!t||Array.isArray(t))throw Error(`Input must be a JSON object at the root level.`);let n=u.bigquery(t),r=JSON.stringify(n,null,2);s(r),p(n.length),h(``)}catch(e){s(``),p(0),h(e instanceof Error?e.message:`Failed to generate BigQuery schema from JSON.`)}},300);return()=>{clearTimeout(t)}},[e]),(0,d.jsxs)(a,{children:[(0,d.jsx)(i,{children:(0,d.jsx)(r,{label:`JSON Input`,value:e,onChange:e=>t(e.target.value),language:`json`,rows:26,sample:f,showFileUploadButton:!0,fileUploadAccepts:`.json,.txt`,downloadFileName:`sample.json`,placeholder:`Paste sample JSON to infer a BigQuery table schema...`})}),(0,d.jsxs)(o,{children:[(0,d.jsxs)(`div`,{className:`p-4 bg-blue-50 rounded-lg text-center mb-4`,children:[(0,d.jsx)(`p`,{className:`text-sm text-gray-600 mb-1`,children:`Top-Level Fields`}),(0,d.jsx)(`p`,{className:`text-3xl font-bold text-primary-600`,children:m?`---`:c}),(0,d.jsx)(`p`,{className:`text-xs text-gray-500 mt-1`,children:`BigQuery field definitions inferred from your JSON object`})]}),(0,d.jsx)(r,{name:`json-to-bigquery-schema-output`,label:`BigQuery Schema Output`,value:m?`Error: ${m}`:n,language:`json`,readOnly:!0,rows:22,showClearButton:!1,showCopyButton:!m,showDownloadButton:!m,downloadFileName:`bigquery-schema.json`,placeholder:`Generated BigQuery schema fields will appear here...`})]})]})}s(p);