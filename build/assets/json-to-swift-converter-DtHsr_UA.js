import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Input-Dr9wXVXA.js";import{n as a,r as o,t as s}from"./Right-BAFGYpFE.js";import{t as c}from"./RenderTool-CqGg35qI.js";import{a as l,i as u,r as d}from"./esm-w3mcfr0h.js";var f=e(t(),1);async function p(e,t){let n=l(`swift`);await n.addSource({name:t,samples:[e]});let r=new u;r.addInput(n);let{lines:i}=await d({inputData:r,lang:`swift`,rendererOptions:{initializers:!1}});return m(i.join(`
`))}function m(e){let t=e.replace(/JSONNull/g,`String`).replace(/\n\/\/ MARK: - Encode\/decode helpers[\s\S]*$/,``),n=t.split(`
`),r=n.findIndex(e=>e.trim()===`import Foundation`);return r>0?n.slice(r).join(`
`).trim():t.trim()}var h=n(),g=`{
  "device_id": "SN-90412",
  "model": "AeroLift 3000",
  "firmware": "2.4.1",
  "online": true,
  "battery_level": 82.5,
  "last_maintenance": null,
  "readings": [18.4, 19.1, 17.9],
  "location": {
    "facility": "Reykjavik Plant",
    "zone": "N-3"
  }
}`;function _(e){let t=e.trim().replace(/[^a-zA-Z0-9_]/g,``);return t?/^[A-Za-z_]/.test(t)?t:`Type${t}`:`Root`}function v(e){return e.split(`
`).filter(e=>{let t=e.trim();return t.startsWith(`struct `)||t.startsWith(`class `)}).length}function y(){let[e,t]=(0,f.useState)(g),[n,c]=(0,f.useState)(`DeviceStatus`),[l,u]=(0,f.useState)(``),[d,m]=(0,f.useState)(0),[y,b]=(0,f.useState)(``);return(0,f.useEffect)(()=>{let t=setTimeout(()=>{e.trim()?(async()=>{try{JSON.parse(e);let t=await p(e,_(n));u(t),m(v(t)),b(``)}catch(e){u(``),m(0),b(e instanceof Error?e.message:`Failed to convert JSON to Swift.`)}})():(u(``),m(0),b(``))},300);return()=>{clearTimeout(t)}},[e,n]),(0,h.jsxs)(o,{children:[(0,h.jsx)(a,{children:(0,h.jsxs)(`div`,{className:`space-y-4`,children:[(0,h.jsx)(i,{id:`swift-struct-name`,label:`Root Struct Name`,value:n,onChange:e=>c(e.target.value),placeholder:`DeviceStatus`}),(0,h.jsx)(r,{label:`JSON Input`,value:e,onChange:e=>t(e.target.value),language:`json`,rows:22,sample:g,showFileUploadButton:!0,fileUploadAccepts:`.json,.txt`,downloadFileName:`sample.json`,placeholder:`Paste JSON to generate Swift Codable structs...`})]})}),(0,h.jsxs)(s,{children:[(0,h.jsxs)(`div`,{className:`mb-4 rounded-lg bg-blue-50 p-4 text-center`,children:[(0,h.jsx)(`p`,{className:`mb-1 text-sm text-gray-600`,children:`Generated Structs`}),(0,h.jsx)(`p`,{className:`text-3xl font-bold text-primary-600`,children:y?`---`:d}),(0,h.jsx)(`p`,{className:`mt-1 text-xs text-gray-500`,children:`Codable structs inferred from your JSON structure`})]}),(0,h.jsx)(r,{name:`json-to-swift-output`,label:`Swift Output`,value:y?`Error: ${y}`:l,language:`swift`,readOnly:!0,rows:24,showClearButton:!1,showCopyButton:!y,showDownloadButton:!y,downloadFileName:`Models.swift`,placeholder:`Generated Swift structs will appear here...`})]})]})}c(y);