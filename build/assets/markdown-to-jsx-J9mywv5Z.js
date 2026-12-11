import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Checkbox-DdoanHl1.js";import{n as a,r as o,t as s}from"./Right-BAFGYpFE.js";import{t as c}from"./RenderTool-CqGg35qI.js";import{t as l}from"./marked.esm-CNpgnoMz.js";var u=e(t(),1),d=[`area`,`base`,`br`,`col`,`embed`,`hr`,`img`,`input`,`link`,`meta`,`param`,`source`,`track`,`wbr`];function f(e){let t=String(e).trim();return t=t.replace(/\sclass=/gi,` className=`),t=t.replace(/\sfor=/gi,` htmlFor=`),t=t.replace(/\stabindex=/gi,` tabIndex=`),t=t.replace(/\sreadonly/gi,` readOnly`),t=t.replace(/\sautofocus/gi,` autoFocus`),d.forEach(e=>{let n=RegExp(`<${e}([^>/]*?)>`,`gi`);t=t.replace(n,`<${e}$1 />`)}),t=t.replace(/<(\w+)([^>]*?)\s\/>\s*<\/\1>/gi,`<$1$2 />`),t.split(`
`).map(e=>e.trimEnd()).join(`
`).trim()}function p(e,t={}){let n=t.wrapFragment??!0,r=e?.trim()??``;if(!r)return{jsx:``,error:``};try{let e=f(l.parse(r,{breaks:!0,gfm:!0}));return{jsx:n?`<>\n${e}\n</>`:e,error:``}}catch(e){return{jsx:``,error:e instanceof Error?e.message:`Could not parse Markdown.`}}}var m=n(),h=`## Release notes

Ship **v2.4** with improved onboarding.

- Dark mode toggle
- Faster CSV import
- [Read the changelog](https://example.com/changelog)

> Tip: paste this block into a React component body.`;function g(){let[e,t]=(0,u.useState)(h),[n,c]=(0,u.useState)(!0),{jsx:l,error:d}=(0,u.useMemo)(()=>p(e,{wrapFragment:n}),[e,n]);return(0,m.jsxs)(o,{children:[(0,m.jsxs)(a,{children:[(0,m.jsx)(i,{label:`Wrap output in a React fragment (<>...</>)`,isChecked:n,onChange:()=>c(!n)}),(0,m.jsx)(r,{label:`Markdown`,value:e,onChange:e=>t(e.target.value),rows:18,language:`markdown`,sample:h})]}),(0,m.jsxs)(s,{children:[d?(0,m.jsx)(`p`,{className:`mb-3 text-sm text-red-600`,children:d}):null,(0,m.jsx)(r,{name:`markdown-to-jsx-output`,label:`JSX output`,value:l,readOnly:!0,rows:22,language:`javascript`,showCopyButton:!0})]})]})}c(g);