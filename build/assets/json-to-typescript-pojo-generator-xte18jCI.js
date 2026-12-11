import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Input-Dr9wXVXA.js";import{t as a}from"./RenderTool-CqGg35qI.js";import{t as o}from"./src-DxuGmGXl.js";var s=e(t(),1),c=e(o(),1),l=n(),u=`{
  "id": 42,
  "name": "Mini Tool",
  "active": true,
  "tags": ["converter", "json"],
  "meta": {
    "createdAt": "2026-05-06",
    "views": 1320
  }
}`,d=e=>{let t=e.trim().replace(/[^a-zA-Z0-9_]/g,``);return t?/^[A-Za-z_]/.test(t)?t:`Type${t}`:`RootObject`};function f(){let[e,t]=(0,s.useState)(u),[n,a]=(0,s.useState)(`RootObject`),o=(0,s.useMemo)(()=>{try{let t=JSON.parse(e),r=d(n);return{error:``,typescript:(0,c.default)(t,{rootName:r}).join(`

`)}}catch(e){return{error:e instanceof Error?e.message:`Invalid JSON input.`,typescript:``}}},[e,n]);return(0,l.jsxs)(`div`,{className:`mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 lg:grid-cols-2`,children:[(0,l.jsxs)(`div`,{className:`space-y-4`,children:[(0,l.jsx)(i,{id:`root-name`,label:`Root Interface Name`,value:n,onChange:e=>a(e.target.value),placeholder:`RootObject`}),(0,l.jsx)(r,{label:`JSON Input`,value:e,onChange:e=>t(e.target.value),language:`json`,rows:18,sample:u,showFileUploadButton:!0,fileUploadAccepts:`.json,.txt`})]}),(0,l.jsx)(r,{label:`TypeScript Output`,value:o.error?`Error: ${o.error}`:o.typescript,language:`typescript`,readOnly:!0,rows:22,showClearButton:!1,showDownloadButton:!o.error,downloadFileName:`types.ts`})]})}a(f);