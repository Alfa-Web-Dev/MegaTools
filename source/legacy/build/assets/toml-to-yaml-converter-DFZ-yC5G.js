import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import"./react-toastify.esm-DkPqw72L.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{t as c}from"./browser-BGCb7Win.js";import{t as l}from"./toml-CPq6YHF_.js";var u=e(t(),1),d=e(l(),1),f=n();s(()=>{let[e,t]=(0,u.useState)(``),[n,s]=(0,u.useState)(``),l=(0,u.useCallback)(()=>{if(!e.trim())s(``);else try{let t=d.default.parse(e),n=c.stringify(t);s(n)}catch{s(``)}},[e]);return(0,u.useEffect)(()=>{l()},[l]),(0,f.jsxs)(a,{children:[(0,f.jsx)(i,{children:(0,f.jsx)(r,{language:`toml`,label:`TOML Input`,value:e,onChange:e=>{let n=e.target.value;t(n),n.trim()||s(``)},showFileUploadButton:!0,placeholder:`Enter TOML data here`,sample:`# Sample TOML configuration
title = "Example Config"

[server]
host = "localhost"
port = 8080
debug = false

[database]
name = "app_db"
pool = 10
timeout = 30.5

[features]
enabled = true
options = ["alpha", "beta", "gamma"]`})}),(0,f.jsx)(o,{children:(0,f.jsx)(r,{language:`yaml`,label:`YAML Output`,value:n,readOnly:!0,showClearButton:!1,downloadFileName:`config.yaml`,placeholder:`Converted YAML will appear here`})})]})});