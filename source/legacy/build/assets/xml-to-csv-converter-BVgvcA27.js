import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{t as c}from"./papaparse.min-RM5yaZAn.js";import{t as l}from"./XMLParser-CAcsqrRq.js";var u=e(t(),1),d=e(c(),1),f=n(),p=`<?xml version="1.0" encoding="UTF-8"?>
<users>
    <user>
        <name>John Doe</name>
        <email>john@example.com</email>
        <age>30</age>
    </user>
    <user>
        <name>Jane Smith</name>
        <email>jane@example.com</email>
        <age>25</age>
    </user>
</users>`,m=(e,t=``)=>{let n={};for(let r of Object.keys(e)){if(!Object.prototype.hasOwnProperty.call(e,r))continue;let i=t?`${t}.${r}`:r,a=e[r];typeof a==`object`&&a&&!Array.isArray(a)?Object.assign(n,m(a,i)):n[i]=Array.isArray(a)?JSON.stringify(a):a}return n},h=e=>{if(!e.trim())return{csv:``,error:``};try{let t=new l({ignoreAttributes:!1,attributeNamePrefix:`@_`,textNodeName:`#text`,parseAttributeValue:!0,parseTrueNumberOnly:!1,arrayMode:!1}).parse(e);t&&typeof t==`object`&&`?xml`in t&&delete t[`?xml`];let n=t,r=Object.keys(t||{});if(r.length===1){let e=t[r[0]];if(Array.isArray(e))n=e;else if(typeof e==`object`&&e){let t=Object.keys(e).find(t=>Array.isArray(e[t]));n=t?e[t]:[e]}else n=[t]}else Array.isArray(n)||(n=[n]);let i=n.map(e=>m(e));return{csv:d.default.unparse(i,{delimiter:`,`,newline:`
`}),error:``}}catch(e){return{csv:``,error:e instanceof Error?e.message:`Conversion failed.`}}};function g(){let[e,t]=(0,u.useState)(p),[n,s]=(0,u.useState)(p),[c,l]=(0,u.useState)(``),[d,m]=(0,u.useState)(``);return(0,u.useEffect)(()=>{let t=setTimeout(()=>s(e),300);return()=>clearTimeout(t)},[e]),(0,u.useEffect)(()=>{let{csv:e,error:t}=h(n);l(e),m(t)},[n]),(0,f.jsxs)(a,{children:[(0,f.jsxs)(i,{children:[(0,f.jsx)(r,{label:`XML input`,language:`xml`,value:e,onChange:e=>t(e.target.value),sample:p,rows:14,showFileUploadButton:!0}),d?(0,f.jsx)(`div`,{className:`mt-4 p-3 bg-red-50 border border-red-200 rounded-md`,children:(0,f.jsx)(`p`,{className:`text-sm text-red-600`,children:d})}):null]}),(0,f.jsx)(o,{children:(0,f.jsx)(r,{label:`CSV output`,language:`csv`,value:c,readOnly:!0,rows:14,showCopyButton:!0,showDownloadButton:!0,downloadFileName:`output.csv`,placeholder:`CSV appears here…`})})]})}s(g);