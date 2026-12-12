import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Checkbox-DdoanHl1.js";import{t as i}from"./Button-DIFakc1b.js";import{t as a}from"./RenderTool-CqGg35qI.js";import{n as o}from"./dist-CaY7y_ZB.js";var s=e(t(),1),c=n();function l(){let[e,t]=(0,s.useState)(``),[n,a]=(0,s.useState)(``),[l,u]=(0,s.useState)(!0),[d,f]=(0,s.useState)(!0),[p,m]=(0,s.useState)(``),[h,g]=(0,s.useState)(``),[_,v]=(0,s.useState)(!1),[y,b]=(0,s.useState)(!0),[x,S]=(0,s.useState)(!1),C=(e,t=!0,n=!1)=>{if(!e.trim())return e;try{let r=JSON.parse(e);return t?JSON.stringify(r,n?(e,t)=>{if(typeof t==`object`&&t&&!Array.isArray(t)){let e=Object.keys(t).sort(),n={};return e.forEach(e=>{n[e]=t[e]}),n}return t}:null,2):e}catch{return e}},w=e=>{if(!e.trim())return{isValid:!0,error:``,parsed:null,formatted:``};try{return{isValid:!0,error:``,parsed:JSON.parse(e),formatted:C(e,y,x)}}catch(e){return{isValid:!1,error:e.message,parsed:null,formatted:``}}};(0,s.useEffect)(()=>{let t=w(e),r=w(n);u(t.isValid),f(r.isValid),m(t.error),g(r.error)},[e,n,y,x]);let T=()=>{t(`{
  "name": "John Doe",
  "age": 30,
  "email": "john@example.com",
  "address": {
    "street": "123 Main St",
    "city": "New York",
    "zipCode": "10001"
  },
  "hobbies": ["reading", "gaming", "cooking"],
  "isActive": true
}`),a(`{
  "name": "John Doe",
  "age": 31,
  "email": "john.doe@example.com",
  "address": {
    "street": "123 Main St",
    "city": "New York",
    "zipCode": "10002"
  },
  "hobbies": ["reading", "gaming", "traveling"],
  "isActive": true,
  "phone": "+1-555-0123"
}`),m(``),g(``),u(!0),f(!0)},E=()=>{t(``),a(``),m(``),g(``),u(!0),f(!0)},D=e=>{t(e)},O=e=>{a(e)},k=e=>e.trim()?C(e,y,x):e;return(0,c.jsxs)(`div`,{children:[(0,c.jsxs)(`div`,{className:`flex flex-wrap gap-2 mb-4`,children:[(0,c.jsx)(i,{onClick:T,variant:`outline`,size:`small`,children:`Load Sample Data`}),(0,c.jsx)(i,{onClick:E,variant:`secondary`,size:`small`,children:`Clear All`})]}),(0,c.jsxs)(`div`,{className:`flex flex-wrap gap-4 p-4 mb-4 rounded-lg bg-gray-50`,children:[(0,c.jsx)(r,{label:`Format JSON`,checked:y,onChange:e=>b(e)}),(0,c.jsx)(r,{label:`Sort Keys`,checked:x,onChange:e=>S(e)}),(0,c.jsx)(r,{label:`Inline Diff`,checked:_,onChange:e=>v(e)})]}),(0,c.jsxs)(`div`,{className:`mb-4`,children:[(0,c.jsx)(`p`,{className:`mb-2 text-lg font-semibold text-gray-900`,children:`JSON Diff Editor`}),(0,c.jsx)(`p`,{className:`text-sm text-gray-600`,children:!l||!d?(0,c.jsx)(`span`,{className:`text-red-600`,children:`Please fix JSON syntax errors to enable comparison`}):(0,c.jsx)(`span`,{className:`text-green-600`,children:`Both JSON documents are valid and ready for comparison`})})]}),(0,c.jsx)(`div`,{className:`overflow-hidden border border-gray-300 rounded-lg`,children:(0,c.jsx)(o,{original:k(e),modified:k(n),height:`500px`,language:`json`,options:{renderSideBySide:!_,readOnly:!1,dragAndDrop:!0,originalEditable:!0,automaticLayout:!0,minimap:{enabled:!0},scrollBeyondLastLine:!1,wordWrap:`on`,formatOnPaste:!0,formatOnType:!0},onChange:D,onModifiedEditorChange:O})})]})}a(l);