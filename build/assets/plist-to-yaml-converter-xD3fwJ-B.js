import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Checkbox-DdoanHl1.js";import{n as a,r as o,t as s}from"./Right-BAFGYpFE.js";import{t as c}from"./RenderTool-CqGg35qI.js";import{n as l,t as u}from"./js-yaml-Du5uMZuU.js";import{t as d}from"./parse.browser-B_IdH1ZM.js";var f=e(t(),1);u();var p=n(),m=`<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>service_name</key>
  <string>relay-gateway</string>
  <key>max_retries</key>
  <integer>3</integer>
  <key>tls_required</key>
  <true/>
  <key>regions</key>
  <array>
    <string>us-west</string>
    <string>eu-central</string>
  </array>
</dict>
</plist>`;function h(){let[e,t]=(0,f.useState)(m),[n,c]=(0,f.useState)(!1),[u,h]=(0,f.useState)(``),[g,_]=(0,f.useState)(``);return(0,f.useEffect)(()=>{if(!e.trim())h(``),_(``);else try{let t=d(e),r=l.dump(t,{indent:2,lineWidth:-1,noRefs:!0,sortKeys:n});h(r),_(``)}catch(e){h(``),_(e instanceof Error?e.message:`Plist parsing failed.`)}},[e,n]),(0,p.jsxs)(o,{children:[(0,p.jsxs)(a,{children:[(0,p.jsx)(`div`,{className:`mb-3`,children:(0,p.jsx)(i,{label:`Sort YAML keys alphabetically`,isChecked:n,onChange:()=>c(!n)})}),(0,p.jsx)(r,{name:`plist-to-yaml-input`,label:`Plist XML input`,language:`xml`,value:e,onChange:e=>t(e.target.value),sample:m,rows:18,showFileUploadButton:!0,fileUploadAccepts:`.plist,.xml,.txt`})]}),(0,p.jsxs)(s,{children:[g&&(0,p.jsx)(`p`,{className:`mb-3 text-sm text-red-600`,children:g}),(0,p.jsx)(r,{name:`plist-to-yaml-output`,label:`YAML output`,language:`yaml`,value:u,readOnly:!0,rows:18,showCopyButton:!0,downloadFileName:`config.yaml`})]})]})}c(h);