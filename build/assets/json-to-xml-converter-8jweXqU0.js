import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./react-toastify.esm-DkPqw72L.js";import{t as i}from"./Textarea-D63d2z2u.js";import{t as a}from"./Checkbox-DdoanHl1.js";import{t as o}from"./Button-DIFakc1b.js";import{t as s}from"./Input-Dr9wXVXA.js";import{n as c,r as l,t as u}from"./Right-BAFGYpFE.js";import{t as d}from"./RenderTool-YAIM1mRL.js";var f=e(t(),1),p=n();d(()=>{let[e,t]=(0,f.useState)(``),[n,d]=(0,f.useState)(``),[m,h]=(0,f.useState)(`root`),[g,_]=(0,f.useState)(`item`),[v,y]=(0,f.useState)(!0),[b,x]=(0,f.useState)(!1),S=e=>(typeof e!=`string`&&(e=String(e)),e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&apos;`)),C=(e,t=`  `)=>{let n=``,r=0,i=e.match(/<[^>]+>|[^<]+/g)||[];for(let e=0;e<i.length;e++){let a=i[e].trim();a&&(a.startsWith(`</`)?(r--,n+=t.repeat(Math.max(0,r))+a+`
`):a.startsWith(`<`)&&!a.endsWith(`/>`)?(n+=t.repeat(r)+a+`
`,r++):n+=t.repeat(r)+a+`
`)}return n.trim()},w=(e,t=`item`,n=!1)=>{if(e===null)return`<${t}></${t}>`;if(typeof e==`string`)return`<${t}>${S(e)}</${t}>`;if(typeof e==`number`||typeof e==`boolean`)return b?`<${t} type="${typeof e}">${S(String(e))}</${t}>`:`<${t}>${S(String(e))}</${t}>`;if(Array.isArray(e)){let t=``;return e.forEach((e,n)=>{let r=`${g||`item`}${b?` index="${n}"`:``}`;t+=w(e,r,!1)}),t}if(typeof e==`object`){let t=``;return Object.keys(e).forEach(n=>{let r=e[n],i=n;/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(n)||(i=`item`,b&&(i+=` name="${S(n)}"`)),Array.isArray(r)?r.forEach((e,r)=>{let i=`${g||`item`}${b?` index="${r}"`:``}`;t+=`<${n}>${w(e,i,!1)}</${n}>`}):t+=typeof r==`object`&&r?`<${n}>${w(r,n,!1)}</${n}>`:w(r,n,!1)}),t}return`<${t}>${S(String(e))}</${t}>`};return(0,p.jsxs)(l,{children:[(0,p.jsxs)(c,{children:[(0,p.jsx)(i,{language:`json`,label:`JSON Input`,value:e,onChange:e=>t(e.target.value),showFileUploadButton:!0,placeholder:`Paste your JSON data here...`,rows:16,sample:`{
  "users": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "active": true,
      "age": 30
    },
    {
      "id": 2,
      "name": "Jane Smith",
      "email": "jane@example.com",
      "active": true,
      "age": 25
    }
  ],
  "metadata": {
    "total": 2,
    "page": 1
  }
}`}),(0,p.jsxs)(`div`,{className:`mt-4 space-y-3`,children:[(0,p.jsx)(s,{label:`Root Element Name`,value:m,onChange:e=>h(e.target.value),placeholder:`root`}),(0,p.jsx)(s,{label:`Array Item Name`,value:g,onChange:e=>_(e.target.value),placeholder:`item`}),(0,p.jsx)(a,{label:`Pretty Print (Format XML)`,isChecked:v,onChange:e=>y(e)}),(0,p.jsx)(a,{label:`Include Type Attributes`,isChecked:b,onChange:e=>x(e)}),(0,p.jsx)(o,{onClick:()=>{if(!e.trim())r.error(`Please enter JSON data`);else try{let t=JSON.parse(e),n=`<?xml version="1.0" encoding="UTF-8"?>\n<${m}>${w(t,m,!0)}</${m}>`;v&&(n=C(n)),d(n),r.success(`JSON successfully converted to XML!`)}catch(e){r.error(`Invalid JSON format: `+e.message),d(``)}},className:`w-full`,children:`Convert to XML`})]})]}),(0,p.jsx)(u,{children:(0,p.jsx)(i,{language:`xml`,label:`XML Output`,value:n,readOnly:!0,rows:16,showCopyButton:!0,showDownloadButton:!0,showClearButton:!0,placeholder:`XML output will appear here...`})})]})});