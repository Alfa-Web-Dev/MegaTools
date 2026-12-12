import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Checkbox-DdoanHl1.js";import{n as a,r as o,t as s}from"./Right-BAFGYpFE.js";import{t as c}from"./RenderTool-CqGg35qI.js";import{t as l}from"./Middle-BHOAE_w0.js";import{t as u}from"./toml-CPq6YHF_.js";var d=e(t(),1),f=e(u(),1),p=n();c(()=>{let[e,t]=(0,d.useState)(``),[n,c]=(0,d.useState)(``),[u,m]=(0,d.useState)(!1);return(0,d.useEffect)(()=>{if(!e.trim())c(``);else try{let t=f.default.parse(e);c(JSON.stringify(t,null,u?2:void 0))}catch{c(``)}},[e,u]),(0,p.jsxs)(o,{children:[(0,p.jsx)(a,{children:(0,p.jsx)(r,{language:`toml`,label:`TOML Input`,value:e,onChange:e=>t(e.target.value),showFileUploadButton:!0,placeholder:`Enter TOML data here`,sample:`# This is a sample TOML file

title = "TOML Example"

[owner]
name = "Tom Preston-Werner"
dob = 1979-05-27T07:32:00Z

[database]
server = "192.168.1.1"
ports = [ 8001, 8001, 8002 ]
connection_max = 5000
enabled = true

[servers]

  [servers.alpha]
  ip = "10.0.0.1"
  dc = "eqdc10"

  [servers.beta]
  ip = "10.0.0.2"
  dc = "eqdc10"

[clients]
data = [ ["gamma", "delta"], [1, 2] ]
hosts = ["alpha", "omega"]
`})}),(0,p.jsx)(l,{children:(0,p.jsx)(`div`,{className:`space-y-2`,children:(0,p.jsx)(i,{label:`Pretty Print`,isChecked:u,onChange:()=>m(!u)})})}),(0,p.jsx)(s,{children:(0,p.jsx)(r,{language:`json`,label:`JSON Output`,showClearButton:!1,downloadFileName:`download.json`,value:n,readOnly:!0,placeholder:`Converted JSON will appear here`})})]})});