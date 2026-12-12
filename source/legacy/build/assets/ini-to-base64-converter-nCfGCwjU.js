import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Checkbox-DdoanHl1.js";import{n as a,r as o,t as s}from"./Right-BAFGYpFE.js";import{t as c}from"./RenderTool-CqGg35qI.js";var l=e(t(),1),u=n(),d=`; Service configuration
[database]
host = 127.0.0.1
port = 5432
name = analytics

[cache]
enabled = true
ttl = 300
`,f=e=>{let t=new TextEncoder().encode(e),n=``;return t.forEach(e=>{n+=String.fromCharCode(e)}),btoa(n)},p=(e,t)=>{if(!e||t<=0)return e;let n=[];for(let r=0;r<e.length;r+=t)n.push(e.slice(r,r+t));return n.join(`
`)};function m(){let[e,t]=(0,l.useState)(d),[n,c]=(0,l.useState)(!1),[m,h]=(0,l.useState)(!1),{output:g,error:_}=(0,l.useMemo)(()=>{if(!e.trim())return{output:``,error:``};try{let t=f(e);return m&&(t=t.replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/g,``)),n&&(t=p(t,76)),{output:t,error:``}}catch(e){return{output:``,error:e instanceof Error?e.message:`Unable to encode INI text.`}}},[e,n,m]);return(0,u.jsxs)(o,{children:[(0,u.jsxs)(a,{children:[(0,u.jsx)(r,{label:`INI input`,language:`ini`,value:e,onChange:e=>t(e.target.value),sample:d,rows:14,showFileUploadButton:!0,fileUploadAccepts:`.ini,.cfg,.conf,.txt,text/plain`,showFullscreenButton:!0}),(0,u.jsxs)(`div`,{className:`flex flex-wrap gap-4 mt-4`,children:[(0,u.jsx)(i,{label:`Wrap Base64 at 76 characters (MIME style)`,isChecked:n,onChange:()=>c(!n)}),(0,u.jsx)(i,{label:`URL-safe Base64 (no padding)`,isChecked:m,onChange:()=>h(!m)})]}),_&&(0,u.jsx)(`p`,{className:`mt-2 text-sm text-red-600`,children:_})]}),(0,u.jsx)(s,{children:(0,u.jsx)(r,{name:`ini-to-base64-output`,label:`Base64 output`,language:`text`,value:g,readOnly:!0,rows:14,showClearButton:!1,showCopyButton:!0,showFullscreenButton:!0,downloadFileName:`config.ini.b64`,placeholder:`Base64-encoded INI will appear here...`})})]})}c(m);