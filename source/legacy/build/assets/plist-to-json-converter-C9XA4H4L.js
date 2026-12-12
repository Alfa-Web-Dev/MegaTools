import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Checkbox-DdoanHl1.js";import{n as a,r as o,t as s}from"./Right-BAFGYpFE.js";import{t as c}from"./RenderTool-CqGg35qI.js";import{t as l}from"./parse.browser-B_IdH1ZM.js";var u=e(t(),1),d=n(),f=`<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>CFBundleName</key>
  <string>OrionKit</string>
  <key>CFBundleVersion</key>
  <string>2.4.0</string>
  <key>UIRequiresFullScreen</key>
  <false/>
  <key>AllowedRegions</key>
  <array>
    <string>EMEA</string>
    <string>APAC</string>
  </array>
</dict>
</plist>`;function p(){let[e,t]=(0,u.useState)(f),[n,c]=(0,u.useState)(!0),[p,m]=(0,u.useState)(``),[h,g]=(0,u.useState)(``);return(0,u.useEffect)(()=>{if(!e.trim())m(``),g(``);else try{let t=l(e),r=n?`${JSON.stringify(t,null,2)}\n`:`${JSON.stringify(t)}\n`;m(r),g(``)}catch(e){m(``),g(e instanceof Error?e.message:`Plist parsing failed.`)}},[e,n]),(0,d.jsxs)(o,{children:[(0,d.jsxs)(a,{children:[(0,d.jsx)(`div`,{className:`mb-3`,children:(0,d.jsx)(i,{label:`Pretty-print JSON`,isChecked:n,onChange:()=>c(!n)})}),(0,d.jsx)(r,{name:`plist-to-json-input`,label:`Plist XML input`,language:`xml`,value:e,onChange:e=>t(e.target.value),sample:f,rows:18,showFileUploadButton:!0,fileUploadAccepts:`.plist,.xml,.txt`})]}),(0,d.jsxs)(s,{children:[h&&(0,d.jsx)(`p`,{className:`mb-3 text-sm text-red-600`,children:h}),(0,d.jsx)(r,{name:`plist-to-json-output`,label:`JSON output`,language:`json`,value:p,readOnly:!0,rows:18,showCopyButton:!0,downloadFileName:`config.json`})]})]})}c(p);