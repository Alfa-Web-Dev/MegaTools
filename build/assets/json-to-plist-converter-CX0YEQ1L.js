import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{t as c}from"./build.browser-BTOQl-8-.js";var l=e(t(),1),u=n(),d=`{
  "CFBundleName": "Northwind",
  "CFBundleVersion": "3.2.1",
  "CFBundleShortVersionString": "3.2",
  "UIRequiresFullScreen": false,
  "AllowedRegions": ["EMEA", "APAC", "AMER"],
  "Server": {
    "Host": "127.0.0.1",
    "Port": 8443,
    "TLS": {
      "Enabled": true,
      "MinimumVersion": "1.2"
    }
  }
}`;function f(){let[e,t]=(0,l.useState)(d),[n,s]=(0,l.useState)(``),[f,p]=(0,l.useState)(``);return(0,l.useEffect)(()=>{if(!e.trim())s(``),p(``);else try{let t=JSON.parse(e),n=c(t);s(n.endsWith(`
`)?n:`${n}\n`),p(``)}catch(e){s(``),p(e instanceof Error?e.message:`Plist conversion failed.`)}},[e]),(0,u.jsxs)(a,{children:[(0,u.jsx)(i,{children:(0,u.jsx)(r,{name:`json-to-plist-input`,label:`JSON input`,language:`json`,value:e,onChange:e=>t(e.target.value),sample:d,rows:18})}),(0,u.jsxs)(o,{children:[f&&(0,u.jsx)(`p`,{className:`mb-3 text-sm text-red-600`,children:f}),(0,u.jsx)(r,{name:`json-to-plist-output`,label:`Plist XML output`,language:`xml`,value:n,readOnly:!0,rows:18,showCopyButton:!0,downloadFileName:`config.plist`})]})]})}s(f);