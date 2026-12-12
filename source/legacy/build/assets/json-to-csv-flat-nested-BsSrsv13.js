import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{n as c}from"./jsonFlattenForCsv-CAntR7Jl.js";var l=e(t(),1),u=n(),d=`[
  {
    "id": 10,
    "profile": {
      "name": "Mira",
      "address": { "city": "Portland", "zip": "97201" }
    },
    "tags": ["beta", "api"]
  },
  {
    "id": 11,
    "profile": {
      "name": "Omar",
      "address": { "city": "Austin", "zip": "78701" }
    },
    "tags": ["design"]
  }
]`;function f(){let[e,t]=(0,l.useState)(d),n=(0,l.useMemo)(()=>c(e,`flat`),[e]);return(0,u.jsxs)(a,{children:[(0,u.jsx)(i,{children:(0,u.jsx)(r,{name:`json-to-csv-flat-nested-input`,label:`JSON array`,language:`json`,rows:14,value:e,onChange:e=>t(e.target.value),sample:d,showCopyButton:!0})}),(0,u.jsxs)(o,{children:[n.error?(0,u.jsx)(`p`,{className:`text-sm text-red-600 mb-3`,children:n.error}):(0,u.jsxs)(`div`,{className:`p-4 bg-primary-50 rounded-lg text-center mb-4`,children:[(0,u.jsx)(`p`,{className:`text-sm text-gray-600 mb-1`,children:`CSV shape`}),(0,u.jsxs)(`p`,{className:`text-3xl font-bold text-primary-600`,children:[n.rowCount,` × `,n.columnCount]}),(0,u.jsx)(`p`,{className:`text-xs text-gray-500 mt-1`,children:`rows × columns`})]}),(0,u.jsx)(r,{name:`json-to-csv-flat-nested-output`,label:`CSV output`,language:`csv`,rows:14,value:n.error?``:n.csv,readOnly:!0,showCopyButton:!0,showDownloadButton:!0,downloadFileName:`flat.csv`})]})]})}s(f);