import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{t as c}from"./DataTable-aRVUwSku.js";import{t as l}from"./jsonSchemaCompatibilityDiff-2VmfpSCd.js";var u=e(t(),1),d=n(),f=`{
  "type": "object",
  "required": ["id", "email"],
  "properties": {
    "id": { "type": "integer" },
    "email": { "type": "string", "format": "email" },
    "status": { "type": "string", "enum": ["active", "paused"] }
  }
}`,p=`{
  "type": "object",
  "required": ["id", "email", "status"],
  "properties": {
    "id": { "type": "integer" },
    "email": { "type": "string" },
    "status": { "type": "string", "enum": ["active"] },
    "plan": { "type": "string" }
  }
}`;function m(){let[e,t]=(0,u.useState)(f),[n,s]=(0,u.useState)(p),{rows:m,error:h,breakingCount:g,compatibleCount:_}=(0,u.useMemo)(()=>{if(!e.trim()||!n.trim())return{rows:[],error:``,breakingCount:0,compatibleCount:0};try{let t=JSON.parse(e),r=JSON.parse(n),i=l(t,r),a=i.filter(e=>e.level===`breaking`).length,o=i.filter(e=>e.level===`compatible`).length;return{rows:i.map(e=>({level:e.level,path:e.path,message:e.message})),error:``,breakingCount:a,compatibleCount:o}}catch(e){return{rows:[],error:e instanceof Error?e.message:`Invalid JSON Schema input.`,breakingCount:0,compatibleCount:0}}},[e,n]);return(0,d.jsxs)(a,{children:[(0,d.jsxs)(i,{children:[(0,d.jsx)(r,{name:`json-schema-old`,label:`Baseline schema (older)`,language:`json`,rows:10,value:e,onChange:e=>t(e.target.value),sample:f,showFileUploadButton:!0}),(0,d.jsx)(r,{name:`json-schema-new`,label:`Candidate schema (newer)`,language:`json`,rows:10,value:n,onChange:e=>s(e.target.value),sample:p,showFileUploadButton:!0})]}),(0,d.jsxs)(o,{children:[!h&&(e.trim()||n.trim())&&(0,d.jsxs)(`div`,{className:`mb-4 grid grid-cols-2 gap-3`,children:[(0,d.jsxs)(`div`,{className:`rounded-lg bg-red-50 p-4 text-center`,children:[(0,d.jsx)(`p`,{className:`text-sm text-gray-600`,children:`Breaking`}),(0,d.jsx)(`p`,{className:`text-3xl font-bold text-red-600`,children:g})]}),(0,d.jsxs)(`div`,{className:`rounded-lg bg-green-50 p-4 text-center`,children:[(0,d.jsx)(`p`,{className:`text-sm text-gray-600`,children:`Compatible`}),(0,d.jsx)(`p`,{className:`text-3xl font-bold text-green-600`,children:_})]})]}),h?(0,d.jsx)(`p`,{className:`text-red-600`,children:h}):(0,d.jsx)(c,{columns:[{header:`Level`,accessorKey:`level`},{header:`Path`,accessorKey:`path`},{header:`Change`,accessorKey:`message`}],data:m,emptyMessage:`No structural differences detected.`})]})]})}s(m);