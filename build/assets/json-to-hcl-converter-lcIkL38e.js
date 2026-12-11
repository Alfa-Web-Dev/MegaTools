import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{t as c}from"./jsonToHcl-CjlBGQVM.js";var l=e(t(),1),u=n(),d=`{
  "region": "us-east-1",
  "database": [
    {
      "engine": "postgres",
      "port": 5432,
      "flags": ["ssl", "readonly"]
    }
  ],
  "tags": {
    "env": "staging",
    "service": "billing"
  }
}`;function f(){let[e,t]=(0,l.useState)(d),[n,s]=(0,l.useState)(``),[f,p]=(0,l.useState)(0),[m,h]=(0,l.useState)(``);return(0,l.useEffect)(()=>{if(!e.trim())s(``),p(0),h(``);else try{let t=c(e);s(t.hcl),p(t.blockCount),h(``)}catch(e){s(``),p(0),h(e instanceof Error?e.message:`HCL conversion failed.`)}},[e]),(0,u.jsxs)(a,{children:[(0,u.jsx)(i,{children:(0,u.jsx)(r,{name:`json-to-hcl-input`,label:`JSON input`,language:`json`,value:e,onChange:e=>t(e.target.value),sample:d,rows:18})}),(0,u.jsxs)(o,{children:[f>0&&!m&&(0,u.jsxs)(`div`,{className:`p-4 mb-4 text-center rounded-lg bg-primary-50`,children:[(0,u.jsx)(`p`,{className:`mb-1 text-sm text-gray-600`,children:`HCL blocks`}),(0,u.jsx)(`p`,{className:`text-3xl font-bold text-primary-600`,children:f})]}),m&&(0,u.jsx)(`p`,{className:`mb-3 text-sm text-red-600`,children:m}),(0,u.jsx)(r,{name:`json-to-hcl-output`,label:`HCL output`,language:`text`,value:n,readOnly:!0,rows:18,showCopyButton:!0,downloadFileName:`config.hcl`})]})]})}s(f);