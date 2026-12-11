import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Checkbox-DdoanHl1.js";import{n as a,r as o,t as s}from"./Right-BAFGYpFE.js";import{t as c}from"./RenderTool-CqGg35qI.js";import{t as l}from"./json2toml-ZJaKDWQo.js";import{t as u}from"./iniParse-c_05PYgH.js";var d=e(t(),1),f=e(l(),1),p=n(),m=`; Deployment profile
[app]
name = Relay Gateway
version = 2.4.0
debug = false

[database]
host = db.internal
port = 5432
pool.max = 12
pool.min = 2

[features]
beta = true
maintenance = false
`;function h(){let[e,t]=(0,d.useState)(m),[n,c]=(0,d.useState)(!0),[l,h]=(0,d.useState)(!0),{output:g,error:_}=(0,d.useMemo)(()=>{if(!e.trim())return{output:``,error:``};try{let t=u(e,{coerceTypes:n});return{output:(0,f.default)(t,{prettyPrint:l}),error:``}}catch(e){return{output:``,error:e instanceof Error?e.message:`The INI input could not be converted to TOML.`}}},[e,n,l]);return(0,p.jsxs)(o,{children:[(0,p.jsxs)(a,{children:[(0,p.jsxs)(`div`,{className:`flex flex-wrap gap-4 mb-3`,children:[(0,p.jsx)(i,{label:`Coerce numbers and booleans`,isChecked:n,onChange:()=>c(!n)}),(0,p.jsx)(i,{label:`Pretty-print TOML`,isChecked:l,onChange:()=>h(!l)})]}),(0,p.jsx)(r,{label:`INI input`,language:`ini`,value:e,onChange:e=>t(e.target.value),sample:m,rows:16,showFileUploadButton:!0})]}),(0,p.jsxs)(s,{children:[_&&(0,p.jsx)(`p`,{className:`mb-3 text-sm text-red-600`,children:_}),(0,p.jsx)(r,{label:`TOML output`,name:`ini-to-toml-output`,language:`toml`,value:g,readOnly:!0,rows:16,showCopyButton:!0,downloadFileName:`config.toml`})]})]})}c(h);