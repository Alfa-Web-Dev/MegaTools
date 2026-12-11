import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{n as c,t as l}from"./js-yaml-Du5uMZuU.js";import{t as u}from"./hclToJson-C47i40iV.js";var d=e(t(),1);l();function f(e){let t=String(e??``).trim();if(!t)return{yaml:``,blockCount:0};let n=u(t),r=JSON.parse(n.json);return{yaml:c.dump(r,{lineWidth:-1,noRefs:!0,sortKeys:!1}),blockCount:n.blockCount}}var p=n(),m=`region = "us-west-2"

database {
  engine = "mysql"
  port   = 3306
  flags  = ["utf8mb4", "ssl"]
}

tags = {
  env     = "production"
  service = "catalog"
}`;function h(){let[e,t]=(0,d.useState)(m),[n,s]=(0,d.useState)(``),[c,l]=(0,d.useState)(0),[u,h]=(0,d.useState)(``);return(0,d.useEffect)(()=>{if(!e.trim())s(``),l(0),h(``);else try{let t=f(e);s(t.yaml),l(t.blockCount),h(``)}catch(e){s(``),l(0),h(e instanceof Error?e.message:`HCL conversion failed`)}},[e]),(0,p.jsxs)(a,{children:[(0,p.jsx)(i,{children:(0,p.jsx)(r,{name:`hcl-to-yaml-input`,label:`HCL input`,language:`text`,value:e,onChange:e=>t(e.target.value),sample:m,rows:16})}),(0,p.jsxs)(o,{children:[c>0&&!u&&(0,p.jsxs)(`div`,{className:`p-4 mb-4 text-center rounded-lg bg-primary-50`,children:[(0,p.jsx)(`p`,{className:`mb-1 text-sm text-gray-600`,children:`Parsed blocks`}),(0,p.jsx)(`p`,{className:`text-3xl font-bold text-primary-600`,children:c})]}),u&&(0,p.jsx)(`p`,{className:`mb-3 text-sm text-red-600`,children:u}),(0,p.jsx)(r,{name:`hcl-to-yaml-output`,label:`YAML output`,language:`yaml`,value:n,readOnly:!0,rows:16})]})]})}s(h);