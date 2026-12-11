import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Checkbox-DdoanHl1.js";import{n as a,r as o,t as s}from"./Right-BAFGYpFE.js";import{t as c}from"./RenderTool-CqGg35qI.js";import{n as l,t as u}from"./js-yaml-Du5uMZuU.js";import{t as d}from"./parseJavaScriptLiteral-PXkSjEM6.js";var f=e(t(),1);u();var p=n(),m={setOptions:{useWorker:!1}},h=`{
  service: "inventory-api",
  region: "us-west-2",
  enabled: true,
  retry: {
    maxAttempts: 3,
    backoffMs: 250,
  },
  tags: ["production", "critical"],
}`;function g(){let[e,t]=(0,f.useState)(h),[n,c]=(0,f.useState)(!1),{output:u,error:g}=(0,f.useMemo)(()=>{if(!e.trim())return{output:``,error:``};try{let t=d(e);return t===null?{output:``,error:``}:{output:l.dump(t,{indent:2,lineWidth:-1,noRefs:!0,sortKeys:n}),error:``}}catch(e){return{output:``,error:e instanceof Error?e.message:`Could not convert the JavaScript literal to YAML.`}}},[e,n]);return(0,p.jsxs)(o,{children:[(0,p.jsxs)(a,{children:[(0,p.jsx)(`div`,{className:`mb-3`,children:(0,p.jsx)(i,{label:`Sort keys alphabetically`,isChecked:n,onChange:()=>c(!n)})}),(0,p.jsx)(r,{label:`JavaScript object or array`,language:`javascript`,aceEditorOptions:m,value:e,onChange:e=>t(e.target.value),sample:h,rows:14,showFileUploadButton:!0})]}),(0,p.jsxs)(s,{children:[g&&(0,p.jsx)(`p`,{className:`mb-3 text-sm text-red-600`,children:g}),(0,p.jsx)(r,{label:`YAML output`,name:`javascript-object-to-yaml-output`,language:`yaml`,value:u,readOnly:!0,rows:14,showCopyButton:!0,downloadFileName:`export.yaml`})]})]})}c(g);