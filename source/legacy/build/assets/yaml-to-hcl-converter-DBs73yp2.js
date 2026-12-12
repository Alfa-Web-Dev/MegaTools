import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{n as c,t as l}from"./js-yaml-Du5uMZuU.js";import{n as u}from"./jsonToHcl-CjlBGQVM.js";var d=e(t(),1);l();function f(e){let t=String(e??``).trim();if(!t)return{hcl:``,blockCount:0,error:``};try{let e=c.load(t);if(e==null)return{hcl:``,blockCount:0,error:``};let{hcl:n,blockCount:r}=u(e);return{hcl:n,blockCount:r,error:``}}catch(e){return{hcl:``,blockCount:0,error:e instanceof Error?e.message:`YAML could not be converted to HCL.`}}}var p=n(),m=`region: us-east-1
database:
  - engine: postgres
    port: 5432
    flags:
      - ssl
      - readonly
tags:
  env: staging
  service: billing`;function h(){let[e,t]=(0,d.useState)(m),{hcl:n,blockCount:s,error:c}=(0,d.useMemo)(()=>f(e),[e]);return(0,p.jsxs)(a,{children:[(0,p.jsx)(i,{children:(0,p.jsx)(r,{label:`YAML input`,language:`yaml`,value:e,onChange:e=>t(e.target.value),sample:m,rows:14,showFileUploadButton:!0,fileUploadAccepts:`.yaml,.yml,.txt`,downloadFileName:`input.yaml`})}),(0,p.jsxs)(o,{children:[c&&(0,p.jsx)(`p`,{className:`mb-4 text-sm text-red-600`,role:`alert`,children:c}),s>0&&!c&&(0,p.jsxs)(`div`,{className:`mb-4 rounded-lg bg-primary-50 p-4 text-center`,children:[(0,p.jsx)(`p`,{className:`mb-1 text-sm text-gray-600`,children:`HCL blocks`}),(0,p.jsx)(`p`,{className:`text-3xl font-bold text-primary-600`,children:s})]}),(0,p.jsx)(r,{name:`yaml-to-hcl-output`,label:`HCL output`,language:`text`,value:n,readOnly:!0,rows:14,showCopyButton:!0,downloadFileName:`output.hcl`})]})]})}s(h);