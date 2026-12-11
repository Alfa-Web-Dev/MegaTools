import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";var c=e(t(),1),l=(e,t={})=>{for(let[n,r]of Object.entries(e)){let e=null,i=null,a=null;if(r!=null&&r.toString!==void 0&&r.toString().match(/^[0-9a-fA-F]{24}$/)&&(a=`objectid`),a||=u(r),a===`string`&&f(r)&&(a=`date`),a===`object`)t[n]=l(r);else{if(a===`undefined`&&(a=`null`),a===`array`&&r.length){e=a,a=void 0;for(let e=0;e<r.length;e+=1){if(i=u(r[e]),a&&i!==a){a=`mixed`;break}a=i}}t[n]=e&&e===`array`?{type:[d(a)]}:{type:d(a)}}}return t},u=e=>e===null?`null`:Array.isArray(e)?`array`:e instanceof Date?`date`:typeof e,d=e=>{switch(e){case`array`:return`Array`;case`boolean`:return`Boolean`;case`date`:return`Date`;case`number`:return`Number`;case`string`:return`String`;case`objectid`:return`ObjectId`;default:return`Mixed`}},f=e=>{if(typeof e!=`string`||!/\d{4}-\d{2}-\d{2}/.test(e))return!1;let t=new Date(e);return t.toString()!==`Invalid Date`&&!Number.isNaN(t.getTime())},p=n(),m=`{
  "sku": "BK-204",
  "name": "Field Notebook",
  "price": 14.99,
  "inStock": true,
  "tags": ["stationery", "office"],
  "createdAt": "2026-07-11T10:15:00Z",
  "supplier": {
    "name": "Northline Supply",
    "country": "US"
  },
  "reviews": [
    {
      "rating": 5,
      "comment": "Great quality paper."
    }
  ]
}`,h=(e,t=0)=>{let n=`  `.repeat(t),r=`  `.repeat(t+1),i=[`{`];for(let[n,a]of Object.entries(e))if(a&&typeof a==`object`&&`type`in a&&a.type!==void 0){let e=a.type,t=Array.isArray(e)?`[${e[0]}]`:e;i.push(`${r}${n}: { type: ${t} },`)}else a&&typeof a==`object`&&i.push(`${r}${n}: ${h(a,t+1)},`);return i.push(`${n}}`),i.join(`
`)},g=e=>`import mongoose from 'mongoose';\n\nconst schema = new mongoose.Schema(${h(e,1)});\n\nexport default schema;`,_=e=>!e||typeof e!=`object`?0:Object.keys(e).length;function v(){let[e,t]=(0,c.useState)(m),[n,s]=(0,c.useState)(``),[u,d]=(0,c.useState)(0),[f,h]=(0,c.useState)(``);return(0,c.useEffect)(()=>{let t=setTimeout(()=>{if(!e.trim())s(``),d(0),h(``);else try{let t=JSON.parse(e);if(typeof t!=`object`||!t||Array.isArray(t))throw Error(`Input must be a JSON object at the root level.`);let n=l(t),r=g(n);s(r),d(_(n)),h(``)}catch(e){s(``),d(0),h(e instanceof Error?e.message:`Failed to generate Mongoose schema from JSON.`)}},300);return()=>{clearTimeout(t)}},[e]),(0,p.jsxs)(a,{children:[(0,p.jsx)(i,{children:(0,p.jsx)(r,{label:`JSON Input`,value:e,onChange:e=>t(e.target.value),language:`json`,rows:26,sample:m,showFileUploadButton:!0,fileUploadAccepts:`.json,.txt`,downloadFileName:`sample.json`,placeholder:`Paste sample JSON to infer a Mongoose schema...`})}),(0,p.jsxs)(o,{children:[(0,p.jsxs)(`div`,{className:`p-4 bg-blue-50 rounded-lg text-center mb-4`,children:[(0,p.jsx)(`p`,{className:`text-sm text-gray-600 mb-1`,children:`Top-Level Fields`}),(0,p.jsx)(`p`,{className:`text-3xl font-bold text-primary-600`,children:f?`---`:u}),(0,p.jsx)(`p`,{className:`text-xs text-gray-500 mt-1`,children:`Mongoose field definitions inferred from your JSON object`})]}),(0,p.jsx)(r,{name:`json-to-mongoose-schema-output`,label:`Mongoose Schema Output`,value:f?`Error: ${f}`:n,language:`javascript`,readOnly:!0,rows:22,showClearButton:!1,showCopyButton:!f,showDownloadButton:!f,downloadFileName:`mongoose-schema.js`,placeholder:`Generated Mongoose schema code will appear here...`})]})]})}s(v);