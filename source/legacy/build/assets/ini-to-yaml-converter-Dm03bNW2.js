import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Checkbox-DdoanHl1.js";import{n as a,r as o,t as s}from"./Right-BAFGYpFE.js";import{t as c}from"./RenderTool-CqGg35qI.js";import{n as l,t as u}from"./js-yaml-Du5uMZuU.js";import{t as d}from"./iniParse-c_05PYgH.js";var f=e(t(),1);u();var p=n(),m=`; Observability stack
[service]
name = metrics-agent
region = us-east-1

[logging]
level = info
json = true
retention_days = 14

[alerts]
enabled = true
channels[] = email
channels[] = slack
`;function h(){let[e,t]=(0,f.useState)(m),[n,c]=(0,f.useState)(!0),[u,h]=(0,f.useState)(!1),{output:g,error:_}=(0,f.useMemo)(()=>{if(!e.trim())return{output:``,error:``};try{let t=d(e,{coerceTypes:n});return{output:l.dump(t,{indent:2,lineWidth:-1,noRefs:!0,sortKeys:u}),error:``}}catch(e){return{output:``,error:e instanceof Error?e.message:`The INI input could not be converted to YAML.`}}},[e,n,u]);return(0,p.jsxs)(o,{children:[(0,p.jsxs)(a,{children:[(0,p.jsxs)(`div`,{className:`flex flex-wrap gap-4 mb-3`,children:[(0,p.jsx)(i,{label:`Coerce numbers and booleans`,isChecked:n,onChange:()=>c(!n)}),(0,p.jsx)(i,{label:`Sort keys alphabetically`,isChecked:u,onChange:()=>h(!u)})]}),(0,p.jsx)(r,{label:`INI input`,language:`ini`,value:e,onChange:e=>t(e.target.value),sample:m,rows:16,showFileUploadButton:!0})]}),(0,p.jsxs)(s,{children:[_&&(0,p.jsx)(`p`,{className:`mb-3 text-sm text-red-600`,children:_}),(0,p.jsx)(r,{label:`YAML output`,name:`ini-to-yaml-output`,language:`yaml`,value:g,readOnly:!0,rows:16,showCopyButton:!0,downloadFileName:`config.yaml`})]})]})}c(h);