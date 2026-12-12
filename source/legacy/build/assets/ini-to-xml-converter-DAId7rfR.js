import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Checkbox-DdoanHl1.js";import{t as a}from"./Input-Dr9wXVXA.js";import{n as o,r as s,t as c}from"./Right-BAFGYpFE.js";import{t as l}from"./RenderTool-CqGg35qI.js";import{t as u}from"./json2xml-B1_a90Lb.js";import{t as d}from"./iniParse-c_05PYgH.js";var f=e(t(),1),p=n(),m=`; Inventory sync
[warehouse]
code = WH-42
timezone = UTC

[sync]
interval_minutes = 15
batch_size = 250
retry = true

[sync.targets]
primary = https://api.vendor.example/v2
fallback = https://backup.vendor.example/v2
`,h=e=>{let t=e.replace(/[^a-zA-Z0-9_.-]/g,`_`);return/^[0-9]/.test(t)?`item_${t}`:t||`item`},g=e=>Array.isArray(e)?e.map(e=>typeof e==`object`&&e?g(e):String(e)):e&&typeof e==`object`?Object.fromEntries(Object.entries(e).map(([e,t])=>[h(e),g(t)])):String(e);function _(){let[e,t]=(0,f.useState)(m),[n,l]=(0,f.useState)(`configuration`),[_,v]=(0,f.useState)(!0),[y,b]=(0,f.useState)(!0),{output:x,error:S,sectionCount:C}=(0,f.useMemo)(()=>{if(!e.trim())return{output:``,error:``,sectionCount:0};try{let t=d(e,{coerceTypes:_}),r=h(n.trim()||`configuration`),i=new u({ignoreAttributes:!1,format:y,suppressEmptyNode:!0}),a={[r]:g(t)};return{output:`<?xml version="1.0" encoding="UTF-8"?>\n${i.build(a)}`,error:``,sectionCount:Object.keys(t).length}}catch(e){return{output:``,error:e instanceof Error?e.message:`The INI input could not be converted to XML.`}}},[e,n,_,y]);return(0,p.jsxs)(s,{children:[(0,p.jsxs)(o,{children:[(0,p.jsx)(a,{label:`Root XML element`,value:n,onChange:e=>l(e.target.value),className:`mb-3`}),(0,p.jsxs)(`div`,{className:`flex flex-wrap gap-4 mb-3`,children:[(0,p.jsx)(i,{label:`Coerce numbers and booleans`,isChecked:_,onChange:()=>v(!_)}),(0,p.jsx)(i,{label:`Pretty-print XML`,isChecked:y,onChange:()=>b(!y)})]}),(0,p.jsx)(r,{label:`INI input`,language:`ini`,value:e,onChange:e=>t(e.target.value),sample:m,rows:14,showFileUploadButton:!0})]}),(0,p.jsxs)(c,{children:[C>0&&!S&&(0,p.jsxs)(`div`,{className:`p-4 mb-4 text-center rounded-lg bg-primary-50`,children:[(0,p.jsx)(`p`,{className:`mb-1 text-sm text-gray-600`,children:`INI sections mapped`}),(0,p.jsx)(`p`,{className:`text-3xl font-bold text-primary-600`,children:C})]}),S&&(0,p.jsx)(`p`,{className:`mb-3 text-sm text-red-600`,children:S}),(0,p.jsx)(r,{label:`XML output`,name:`ini-to-xml-output`,language:`xml`,value:x,readOnly:!0,rows:14,showCopyButton:!0,downloadFileName:`config.xml`})]})]})}l(_);