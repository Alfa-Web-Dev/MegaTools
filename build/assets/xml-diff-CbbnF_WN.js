import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{t as c}from"./fxp-Db-Wmhe2.js";import{n as l}from"./dist-CaY7y_ZB.js";var u=e(t(),1),d=n(),f=`<note>
  <to>Alice</to>
  <from>Bob</from>
  <heading>Reminder</heading>
  <body>Meet me at 10:00</body>
</note>`,p=`<note>
  <to>Alice</to>
  <from>Bob</from>
  <heading>Important Reminder</heading>
  <body>Meet me at 11:00</body>
</note>`;function m(){let[e,t]=(0,u.useState)(f),[n,s]=(0,u.useState)(p),m=(0,u.useMemo)(()=>{if(!e.trim()||!n.trim())return`Enter XML content in both editors to compare.`;let t=c.validate(e);if(t!==!0)return`Left XML is invalid: ${t.err.msg}`;let r=c.validate(n);return r===!0?``:`Right XML is invalid: ${r.err.msg}`},[e,n]);return(0,d.jsxs)(`div`,{className:`space-y-4`,children:[(0,d.jsxs)(a,{children:[(0,d.jsx)(i,{children:(0,d.jsx)(r,{label:`Original XML`,value:e,onChange:e=>t(e.target.value),rows:10,language:`xml`,sample:f,showFileUploadButton:!0,fileUploadAccepts:`.xml,.txt`,placeholder:`Paste original XML...`})}),(0,d.jsx)(o,{children:(0,d.jsx)(r,{label:`Updated XML`,value:n,onChange:e=>s(e.target.value),rows:10,language:`xml`,sample:p,showFileUploadButton:!0,fileUploadAccepts:`.xml,.txt`,placeholder:`Paste updated XML...`})})]}),(0,d.jsxs)(`div`,{className:`space-y-2`,children:[(0,d.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,d.jsx)(`h3`,{className:`text-lg font-semibold text-gray-800`,children:`Monaco XML Diff`}),(0,d.jsxs)(`span`,{className:`text-sm text-gray-600`,children:[`Lines: `,e.split(`
`).length,` vs`,` `,n.split(`
`).length]})]}),m&&(0,d.jsx)(`div`,{className:`rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-800`,children:m}),(0,d.jsx)(`div`,{className:`overflow-hidden rounded-lg border border-gray-300`,children:(0,d.jsx)(l,{height:`560px`,original:e,modified:n,language:`xml`,options:{renderSideBySide:!0,readOnly:!0,originalEditable:!1,automaticLayout:!0,scrollBeyondLastLine:!1,minimap:{enabled:!0},wordWrap:`on`,fontSize:14,ignoreTrimWhitespace:!1}})})]})]})}s(m);