import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{t as c}from"./json2toml-ZJaKDWQo.js";var l=e(t(),1),u=e(c(),1),d=n();s(()=>{let[e,t]=(0,l.useState)(``),[n,s]=(0,l.useState)(``);return(0,l.useEffect)(()=>{if(!e.trim())s(``);else try{let t=JSON.parse(e);s((0,u.default)(t))}catch{s(``)}},[e]),(0,d.jsxs)(a,{children:[(0,d.jsx)(i,{children:(0,d.jsx)(r,{language:`json`,label:`JSON Input`,value:e,onChange:e=>t(e.target.value),showFileUploadButton:!0,placeholder:`Enter JSON data here`,sample:`{
  "title": "Example",
  "owner": {
    "name": "Tom",
    "dob": "1979-05-27T07:32:00Z"
  },
  "database": {
    "server": "192.168.1.1",
    "ports": [8001, 8002],
    "connection_max": 5000,
    "enabled": true
  }
}`})}),(0,d.jsx)(o,{children:(0,d.jsx)(r,{language:`toml`,label:`TOML Output`,value:n,readOnly:!0,showClearButton:!1,downloadFileName:`download.toml`,placeholder:`Converted TOML will appear here`})})]})});