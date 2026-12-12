import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{t as c}from"./fast-json-patch-B6Y3MMrT.js";var l=e(t(),1),u=n(),d=`{
  "id": 42,
  "status": "draft",
  "items": [
    { "sku": "A1", "qty": 2 }
  ]
}`,f=`{
  "id": 42,
  "status": "published",
  "items": [
    { "sku": "A1", "qty": 5 },
    { "sku": "B2", "qty": 1 }
  ],
  "publishedAt": "2026-10-17"
}`;function p(){let[e,t]=(0,l.useState)(d),[n,s]=(0,l.useState)(f),{output:p,error:m,operationCount:h}=(0,l.useMemo)(()=>{if(!e.trim()||!n.trim())return{output:``,error:``,operationCount:0};try{let t=JSON.parse(e),r=JSON.parse(n),i=c(t,r);return{output:JSON.stringify(i,null,2),error:``,operationCount:i.length}}catch(e){return{output:``,error:e instanceof Error?e.message:`Unable to diff JSON documents.`,operationCount:0}}},[e,n]);return(0,u.jsxs)(a,{children:[(0,u.jsxs)(i,{children:[(0,u.jsx)(r,{name:`json-patch-diff-before`,label:`Original JSON`,language:`json`,rows:11,value:e,onChange:e=>t(e.target.value),sample:d,showFileUploadButton:!0,downloadFileName:`before.json`}),(0,u.jsx)(r,{name:`json-patch-diff-after`,label:`Updated JSON`,language:`json`,rows:11,value:n,onChange:e=>s(e.target.value),sample:f,downloadFileName:`after.json`})]}),(0,u.jsxs)(o,{children:[(0,u.jsxs)(`div`,{className:`p-4 bg-primary-50 rounded-lg text-center mb-4`,children:[(0,u.jsx)(`p`,{className:`text-sm text-gray-600 mb-1`,children:`Patch operations`}),(0,u.jsx)(`p`,{className:`text-3xl font-bold text-primary-600`,children:m?`-`:h})]}),m&&(0,u.jsx)(`p`,{className:`text-sm text-red-600 mb-3 font-medium`,children:m}),(0,u.jsx)(r,{name:`json-patch-diff-output`,label:`Generated RFC 6902 patch`,language:`json`,rows:16,value:p,readOnly:!0,showCopyButton:!0,downloadFileName:`patch.json`})]})]})}s(p);