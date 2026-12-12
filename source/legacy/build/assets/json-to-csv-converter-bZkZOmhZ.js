import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{t as c}from"./papaparse.min-RM5yaZAn.js";var l=e(t(),1),u=e(c(),1),d=n();s(()=>{let[e,t]=(0,l.useState)(``),[n,s]=(0,l.useState)(``);return(0,l.useEffect)(()=>{if(!e.trim())s(``);else try{let t=JSON.parse(e);s(Array.isArray(t)?u.default.unparse(t):``)}catch{s(``)}},[e]),(0,d.jsxs)(a,{children:[(0,d.jsx)(i,{children:(0,d.jsx)(r,{label:`JSON Input`,sample:`[
  {
    "id": 1,
    "name": "John Doe",
    "email": "john.doe@example.com",
    "age": 30
  },
  {
    "id": 2,
    "name": "Jane Smith",
    "email": "jane.smith@example.com",
    "age": 25
  },
  {
    "id": 3,
    "name": "Sam Johnson",
    "email": "sam.johnson@example.com",
    "age": 35
  }
]`,placeholder:`Enter your JSON data here...`,value:e,onChange:e=>t(e.target.value),rows:12,language:`json`})}),(0,d.jsx)(o,{children:(0,d.jsx)(r,{label:`CSV Output`,placeholder:`CSV output will appear here...`,value:n,downloadFileName:`download.csv`,readOnly:!0,rows:12,showCopyButton:!0})})]})});