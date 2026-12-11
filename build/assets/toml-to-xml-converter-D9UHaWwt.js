import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Checkbox-DdoanHl1.js";import{t as a}from"./Input-Dr9wXVXA.js";import{n as o,r as s,t as c}from"./Right-BAFGYpFE.js";import{t as l}from"./RenderTool-CqGg35qI.js";import{t as u}from"./json2xml-B1_a90Lb.js";import{t as d}from"./toml-CPq6YHF_.js";var f=e(t(),1),p=e(d(),1),m=e=>{let t=String(e).replace(/[^a-zA-Z0-9_.-]/g,`_`);return/^[0-9]/.test(t)?`item_${t}`:t||`item`},h=e=>Array.isArray(e)?e.map(e=>typeof e==`object`&&e?h(e):String(e)):e&&typeof e==`object`?Object.fromEntries(Object.entries(e).map(([e,t])=>[m(e),h(t)])):typeof e==`boolean`?e?`true`:`false`:e==null?``:String(e);function g(e,t={}){let n=m(t.rootElement?.trim()||`configuration`),r=t.prettyPrint??!0;if(!e.trim())return{output:``,error:``,topLevelKeys:0};try{let t=p.default.parse(e),i=new u({ignoreAttributes:!1,format:r,suppressEmptyNode:!0}),a={[n]:h(t)};return{output:`<?xml version="1.0" encoding="UTF-8"?>\n${i.build(a)}`,error:``,topLevelKeys:Object.keys(t).length}}catch(e){return{output:``,error:e instanceof Error?e.message:`The TOML input could not be converted to XML.`,topLevelKeys:0}}}var _=n(),v=`title = "Edge Cache"

[server]
host = "0.0.0.0"
port = 8443
workers = 4

[database]
name = "cache"
ssl = true

[database.pool]
max = 16
min = 2
`;function y(){let[e,t]=(0,f.useState)(v),[n,l]=(0,f.useState)(`configuration`),[u,d]=(0,f.useState)(!0),{output:p,error:m,topLevelKeys:h}=(0,f.useMemo)(()=>g(e,{rootElement:n,prettyPrint:u}),[e,n,u]);return(0,_.jsxs)(s,{children:[(0,_.jsxs)(o,{children:[(0,_.jsx)(a,{label:`Root XML element`,value:n,onChange:e=>l(e.target.value),className:`mb-3`}),(0,_.jsx)(i,{label:`Pretty-print XML`,isChecked:u,onChange:()=>d(!u),className:`mb-3`}),(0,_.jsx)(r,{label:`TOML input`,language:`toml`,value:e,onChange:e=>t(e.target.value),sample:v,rows:14,showFileUploadButton:!0,fileUploadAccepts:`.toml`})]}),(0,_.jsxs)(c,{children:[h>0&&!m&&(0,_.jsxs)(`div`,{className:`p-4 mb-4 text-center rounded-lg bg-primary-50`,children:[(0,_.jsx)(`p`,{className:`mb-1 text-sm text-gray-600`,children:`Top-level TOML keys`}),(0,_.jsx)(`p`,{className:`text-3xl font-bold text-primary-600`,children:h})]}),m&&(0,_.jsx)(`p`,{className:`mb-3 text-sm text-red-600`,children:m}),(0,_.jsx)(r,{label:`XML output`,name:`toml-to-xml-output`,language:`xml`,value:m?``:p,readOnly:!0,rows:14,showCopyButton:!0,showDownloadButton:!0,downloadFileName:`config.xml`})]})]})}l(y);