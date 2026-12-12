import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Checkbox-DdoanHl1.js";import{n as a,r as o,t as s}from"./Right-BAFGYpFE.js";import{t as c}from"./RenderTool-CqGg35qI.js";import{t as l}from"./marked.esm-CNpgnoMz.js";var u=e(t(),1);l.setOptions({gfm:!0,breaks:!1});function d(e,t={}){let{collapseBlankLines:n=!1}=t,r=l.parse(String(e??``),{async:!1}),i=new DOMParser().parseFromString(r,`text/html`).body.textContent??``;return i=i.replace(/\u00a0/g,` `),n&&(i=i.replace(/[ \t]+\n/g,`
`).replace(/\n{3,}/g,`

`).trim()),i}var f=n(),p=`# Release checklist

Ship the **dashboard** update after QA signs off.

- Verify API latency
- Update [status page](https://example.com/status)
- Post notes in \`#releases\`

> Remember to rotate staging credentials before go-live.
`;function m(){let[e,t]=(0,u.useState)(p),[n,c]=(0,u.useState)(!0),[l,m]=(0,u.useState)(``);return(0,u.useEffect)(()=>{let t=setTimeout(()=>{m(d(e,{collapseBlankLines:n}))},120);return()=>clearTimeout(t)},[n,e]),(0,f.jsxs)(o,{children:[(0,f.jsx)(a,{children:(0,f.jsxs)(`div`,{className:`space-y-4`,children:[(0,f.jsx)(r,{name:`markdown-remover-input`,label:`Markdown input`,language:`markdown`,value:e,onChange:e=>t(e.target.value),sample:p,rows:18}),(0,f.jsx)(i,{label:`Collapse extra blank lines`,checked:n,onChange:e=>c(e.target.checked)})]})}),(0,f.jsx)(s,{children:(0,f.jsx)(r,{name:`markdown-remover-output`,label:`Plain text output`,language:`text`,value:l,readOnly:!0,rows:18,showCopyButton:!0,downloadFileName:`plain-text.txt`})})]})}c(m);