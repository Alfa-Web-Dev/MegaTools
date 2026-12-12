import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./react-toastify.esm-DkPqw72L.js";import{t as i}from"./ArrowRightCircleIcon-BtIQ02Cd.js";import{t as a}from"./Textarea-D63d2z2u.js";import{t as o}from"./Button-DIFakc1b.js";import{n as s,r as c,t as l}from"./Right-BAFGYpFE.js";import{t as u}from"./RenderTool-CqGg35qI.js";import{t as d}from"./Middle-BHOAE_w0.js";import{n as f,t as p}from"./lib-tjvOlijW.js";var m=e(t(),1),h=n(),g=`  `,_=(e,t)=>e.map(e=>`${g.repeat(t)}${e.replace(/;$/,``)}`).join(`
`),v=e=>{let t={};return e.forEach(e=>{e.selector.split(`,`).map(e=>e.trim()).filter(Boolean).forEach(n=>{let r=n.match(/^([^\s:]+)(:.+)$/);if(r){let n=r[1],i=`&${r[2]}`;t[n]=t[n]??{declarations:[],nested:{}},t[n].nested[i]=t[n].nested[i]??{declarations:[],nested:{}},t[n].nested[i].declarations.push(...e.declarations);return}let i=n.split(/\s+/).filter(Boolean);if(i.length<=1){t[n]=t[n]??{declarations:[],nested:{}},t[n].declarations.push(...e.declarations);return}let a=i.shift(),o=i.join(` `);t[a]=t[a]??{declarations:[],nested:{}},t[a].nested[o]=t[a].nested[o]??{declarations:[],nested:{}},t[a].nested[o].declarations.push(...e.declarations)})}),t},y=(e,t=0)=>Object.entries(e).map(([e,n])=>{let r=[`${g.repeat(t)}${e}`];return n.declarations.length>0&&r.push(_(n.declarations,t+1)),Object.keys(n.nested).length>0&&r.push(y(n.nested,t+1)),r.join(`
`)}).join(`

`),b=(e,t)=>{let n=e.trim();if(!n)return``;let r=f(n),i=[],a=[];r.children.forEach(e=>{if(e.type===`Rule`){let t=p(e.prelude).trim(),n=[];e.block.children.forEach(e=>{e.type===`Declaration`&&n.push(p(e).trim())}),i.push({selector:t,declarations:n})}if(e.type===`Atrule`){let t=e.name,n=e.prelude?p(e.prelude).trim():``,r=[];e.block&&e.block.children.forEach(e=>{if(e.type!==`Rule`)return;let t=p(e.prelude).trim(),n=[];e.block.children.forEach(e=>{e.type===`Declaration`&&n.push(p(e).trim())}),r.push({selector:t,declarations:n})}),a.push({atRuleName:t,atRulePrelude:n,nestedRules:r})}});let o=``;if(o+=t?y(v(i)):i.map(e=>[e.selector,_(e.declarations,1)].join(`
`)).join(`

`),a.length>0){let e=a.map(e=>{let t=e.nestedRules.map(e=>[`${g}${e.selector}`,_(e.declarations,2)].join(`
`)).join(`

`);return`@${e.atRuleName} ${e.atRulePrelude}\n${t}`}).join(`

`);o=[o,e].filter(Boolean).join(`

`)}return o.trim()};function x(){let[e,t]=(0,m.useState)(``),[n,u]=(0,m.useState)(``),[f,p]=(0,m.useState)(!0),g=(0,m.useCallback)(()=>{if(!e.trim())u(``);else try{let t=b(e,f);u(t)}catch(e){u(``),r.error(`Unable to convert CSS: ${e.message||`Unknown parsing error`}`)}},[e,f]);return(0,m.useEffect)(()=>{let e=setTimeout(()=>{g()},450);return()=>clearTimeout(e)},[g]),(0,h.jsxs)(c,{children:[(0,h.jsx)(s,{children:(0,h.jsx)(a,{label:`CSS Input`,value:e,onChange:e=>t(e.target.value),placeholder:`Paste CSS code to convert into Stylus syntax...`,rows:15,showFileUploadButton:!0,fileUploadAccepts:`.css`,language:`css`,downloadFileName:`input.css`,sample:`.card {
  background: #ffffff;
  border: 1px solid #dfe4ea;
  padding: 16px;
}

.card:hover {
  border-color: #60a5fa;
}

.card .title {
  color: #1f2937;
  font-size: 20px;
}

@media (max-width: 640px) {
  .card {
    padding: 12px;
  }
}`})}),(0,h.jsx)(d,{children:(0,h.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,h.jsx)(o,{icon:i,iconPosition:`right`,onClick:g,children:`Convert`}),(0,h.jsxs)(`label`,{className:`flex cursor-pointer items-center gap-2 text-sm text-gray-700`,children:[(0,h.jsx)(`input`,{type:`checkbox`,className:`rounded`,checked:f,onChange:e=>p(e.target.checked)}),`Enable Selector Nesting`]})]})}),(0,h.jsx)(l,{children:(0,h.jsx)(a,{label:`Stylus Output`,value:n,readOnly:!0,rows:15,showClearButton:!1,showCopyButton:!0,showDownloadButton:!0,language:`stylus`,downloadFileName:`output.styl`,placeholder:`Converted Stylus code will appear here...`})})]})}u(x);