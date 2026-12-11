import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./react-toastify.esm-DkPqw72L.js";import{t as i}from"./Textarea-D63d2z2u.js";import{n as a,r as o,t as s}from"./Right-BAFGYpFE.js";import{t as c}from"./RenderTool-CqGg35qI.js";import{n as l,t as u}from"./js-yaml-Du5uMZuU.js";import{t as d}from"./json2toml-ZJaKDWQo.js";var f=e(t(),1);u();var p=e(d(),1),m=n();c(()=>{let[e,t]=(0,f.useState)(``),n=(0,f.useMemo)(()=>{if(!e.trim())return``;try{let t=l.load(e);return t==null?``:typeof t==`object`?(0,p.default)(t,{prettyPrint:!0}):(r.error(`YAML must contain a mapping/object at the root level`),``)}catch(e){return r.error(`Invalid YAML: `+e.message),``}},[e]);return(0,m.jsxs)(o,{children:[(0,m.jsx)(a,{children:(0,m.jsx)(i,{language:`yaml`,label:`YAML Input`,value:e,onChange:e=>t(e.target.value),showFileUploadButton:!0,placeholder:`Paste your YAML here...`,sample:`title: Example Configuration
owner:
  name: Tom
  date: 2024-01-15
database:
  server: db.example.com
  ports:
    - 5432
    - 5433
  connection_max: 500
  enabled: true
logging:
  level: debug
  outputs:
    - file: /var/log/app.log
    - stdout: true`})}),(0,m.jsx)(s,{children:(0,m.jsx)(i,{language:`toml`,label:`TOML Output`,value:n,readOnly:!0,showClearButton:!1,downloadFileName:`config.toml`,placeholder:`Converted TOML will appear here`})})]})});