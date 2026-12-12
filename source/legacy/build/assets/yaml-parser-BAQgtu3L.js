import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{n as c,t as l}from"./js-yaml-Du5uMZuU.js";import{t as u}from"./main-DygUXHtE.js";var d=e(t(),1);l();var f=e(u(),1),p=n(),m=`app:
  name: Online Mini Tools
  env: production
users:
  - id: 1
    name: Alice
    active: true
  - id: 2
    name: Bob
    active: false`;function h(){let[e,t]=(0,d.useState)(m),[n,s]=(0,d.useState)(``),[l,u]=(0,d.useState)({}),[h,g]=(0,d.useState)(``);return(0,d.useEffect)(()=>{if(!e.trim())s(``),u({}),g(``);else try{let t=c.load(e)??{};u(typeof t==`object`?t:{value:t}),s(JSON.stringify(t,null,2)),g(``)}catch(e){u({}),s(``),g(e instanceof Error?e.message:`Invalid YAML input.`)}},[e]),(0,p.jsxs)(a,{children:[(0,p.jsx)(i,{children:(0,p.jsx)(r,{label:`YAML Input`,language:`yaml`,value:e,onChange:e=>t(e.target.value),rows:18,sample:m,showFileUploadButton:!0,fileUploadAccepts:`.yaml,.yml,text/yaml,text/plain`,downloadFileName:`input.yaml`,placeholder:`Paste YAML text here...`})}),(0,p.jsxs)(o,{children:[(0,p.jsx)(r,{label:`Parsed JSON Output`,language:`json`,value:n,readOnly:!0,rows:10,showClearButton:!1,downloadFileName:`parsed.json`,placeholder:`Parsed JSON appears here...`}),h?(0,p.jsx)(`p`,{className:`mt-2 text-sm text-red-600`,children:h}):(0,p.jsxs)(`div`,{className:`p-2 mt-2 border border-gray-200 rounded-md`,children:[(0,p.jsx)(`p`,{className:`mb-2 text-sm font-medium text-gray-700`,children:`Hierarchy View`}),(()=>{let e=f.default;return e&&typeof e==`object`&&e.default&&(e=e.default),(0,p.jsx)(e,{src:l,name:!1,collapsed:1,displayDataTypes:!1})})()]})]})]})}s(h);