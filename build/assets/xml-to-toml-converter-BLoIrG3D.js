import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Checkbox-DdoanHl1.js";import{n as a,r as o,t as s}from"./Right-BAFGYpFE.js";import{t as c}from"./RenderTool-CqGg35qI.js";import{t as l}from"./json2toml-ZJaKDWQo.js";import{n as u,t as d}from"./parseXmlDocument-BE4A6d-y.js";var f=e(t(),1),p=e(l(),1);function m(e,t={}){if(!e.trim())return{output:``,error:``,keyCount:0};try{let n=d(e,{ignoreAttributes:t.ignoreAttributes??!1}),r=u(n);return{output:(0,p.default)(r).trim(),error:``,keyCount:Object.keys(r).length}}catch(e){return{output:``,error:e instanceof Error?e.message:`The XML input could not be converted to TOML.`,keyCount:0}}}var h=n(),g=`<?xml version="1.0" encoding="UTF-8"?>
<service>
  <title>Metrics Relay</title>
  <owner>
    <name>Platform Team</name>
    <email>platform@example.com</email>
  </owner>
  <ports>
    <http>8080</http>
    <grpc>50051</grpc>
  </ports>
</service>`;function _(){let[e,t]=(0,f.useState)(g),[n,c]=(0,f.useState)(!1),{output:l,error:u,keyCount:d}=(0,f.useMemo)(()=>m(e,{ignoreAttributes:n}),[e,n]);return(0,h.jsxs)(o,{children:[(0,h.jsxs)(a,{children:[(0,h.jsx)(`div`,{className:`mb-4`,children:(0,h.jsx)(i,{label:`Ignore XML attributes`,isChecked:n,onChange:()=>c(!n)})}),(0,h.jsx)(r,{label:`XML input`,language:`xml`,value:e,onChange:e=>t(e.target.value),sample:g,rows:14,showFileUploadButton:!0,fileUploadAccepts:`.xml,.txt`,downloadFileName:`input.xml`})]}),(0,h.jsxs)(s,{children:[u&&(0,h.jsx)(`p`,{className:`mb-4 text-sm text-red-600`,role:`alert`,children:u}),d>0&&!u&&(0,h.jsxs)(`div`,{className:`mb-4 rounded-lg bg-primary-50 p-4 text-center`,children:[(0,h.jsx)(`p`,{className:`mb-1 text-sm text-gray-600`,children:`Top-level keys`}),(0,h.jsx)(`p`,{className:`text-3xl font-bold text-primary-600`,children:d})]}),(0,h.jsx)(r,{name:`xml-to-toml-output`,label:`TOML output`,language:`toml`,value:l,readOnly:!0,rows:14,showCopyButton:!0,downloadFileName:`output.toml`})]})]})}c(_);