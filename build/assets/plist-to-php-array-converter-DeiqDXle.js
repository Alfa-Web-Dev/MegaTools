import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Checkbox-DdoanHl1.js";import{t as a}from"./Input-Dr9wXVXA.js";import{t as o}from"./Select-XOYaq_7P.js";import{n as s,r as c,t as l}from"./Right-BAFGYpFE.js";import{t as u}from"./RenderTool-CqGg35qI.js";import{n as d}from"./csvToPhpArray-C9IoUNJW.js";import{t as f}from"./parse.browser-B_IdH1ZM.js";var p=e(t(),1),m=n(),h=`<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>app_name</key>
  <string>Harbor Ledger</string>
  <key>debug</key>
  <false/>
  <key>retry_limit</key>
  <integer>5</integer>
  <key>regions</key>
  <array>
    <string>us-east</string>
    <string>eu-west</string>
  </array>
</dict>
</plist>`;function g(){let[e,t]=(0,p.useState)(h),[n,u]=(0,p.useState)(`short`),[g,_]=(0,p.useState)(`config`),[v,y]=(0,p.useState)(!0),{output:b,error:x}=(0,p.useMemo)(()=>{if(!e.trim())return{output:``,error:``};try{let t=f(e),r=d(t,0,n);return{output:v?`$${g||`config`} = ${r};`:r,error:``}}catch(e){return{output:``,error:e instanceof Error?e.message:`The plist input could not be parsed.`}}},[e,n,g,v]);return(0,m.jsxs)(c,{children:[(0,m.jsxs)(s,{children:[(0,m.jsxs)(`div`,{className:`grid grid-cols-1 gap-3 mb-3 md:grid-cols-2`,children:[(0,m.jsx)(a,{label:`PHP variable name`,value:g,onChange:e=>_(e.target.value)}),(0,m.jsx)(o,{label:`PHP array style`,value:n,onChange:e=>u(e.target.value),options:[{label:`Short syntax []`,value:`short`},{label:`Long syntax array()`,value:`long`}]})]}),(0,m.jsx)(`div`,{className:`mb-3`,children:(0,m.jsx)(i,{label:`Wrap in variable assignment`,isChecked:v,onChange:()=>y(!v)})}),(0,m.jsx)(r,{name:`plist-to-php-array-input`,label:`Plist XML input`,language:`xml`,value:e,onChange:e=>t(e.target.value),sample:h,rows:14,showFileUploadButton:!0,fileUploadAccepts:`.plist,.xml,.txt`})]}),(0,m.jsxs)(l,{children:[x&&(0,m.jsx)(`p`,{className:`mb-3 text-sm text-red-600`,children:x}),(0,m.jsx)(r,{name:`plist-to-php-array-output`,label:`PHP array output`,language:`php`,value:b,readOnly:!0,rows:14,showCopyButton:!0,downloadFileName:`config.php`})]})]})}u(g);