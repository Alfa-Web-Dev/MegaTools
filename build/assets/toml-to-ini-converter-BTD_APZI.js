import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{t as c}from"./ini-C4LgyeHI.js";import{t as l}from"./toml-CPq6YHF_.js";var u=e(t(),1),d=e(c(),1),f=e(l(),1),p=n(),m=`title = "Edge Cache"

[server]
host = "0.0.0.0"
port = 8443
workers = 4

[database]
name = "cache"
pool.max = 16
pool.min = 2
ssl = true

[features]
beta = false
maintenance = false
`;function h(){let[e,t]=(0,u.useState)(m),{output:n,error:s}=(0,u.useMemo)(()=>{if(!e.trim())return{output:``,error:``};try{let t=f.default.parse(e);return{output:d.default.stringify(t).trim(),error:``}}catch(e){return{output:``,error:e instanceof Error?e.message:`The TOML input could not be converted to INI.`}}},[e]);return(0,p.jsxs)(a,{children:[(0,p.jsx)(i,{children:(0,p.jsx)(r,{label:`TOML input`,language:`toml`,value:e,onChange:e=>t(e.target.value),sample:m,rows:16,showFileUploadButton:!0,fileUploadAccepts:`.toml`})}),(0,p.jsxs)(o,{children:[s&&(0,p.jsx)(`p`,{className:`mb-3 text-sm text-red-600`,children:s}),(0,p.jsx)(r,{label:`INI output`,language:`ini`,value:s?``:n,readOnly:!0,rows:16,showCopyButton:!0,showDownloadButton:!0,downloadFileName:`converted.ini`})]})]})}s(h);