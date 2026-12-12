import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{n as c,t as l}from"./js-yaml-Du5uMZuU.js";import{t as u}from"./ini-C4LgyeHI.js";var d=e(t(),1),f=e(u(),1);l();function p(e){let t=String(e??``).trim();if(!t)return{output:``,sectionCount:0,error:``};try{let e=c.load(t);if(e==null)return{output:``,sectionCount:0,error:``};if(typeof e!=`object`||Array.isArray(e))throw Error(`YAML root must be a mapping (object), not a list or scalar.`);let n=f.default.stringify(e,{whitespace:!0}).trim(),r=n?n.split(`
`).filter(e=>/^\[.+\]$/.test(e.trim())).length:0;return{output:n?`${n}\n`:``,sectionCount:r,error:``}}catch(e){return{output:``,sectionCount:0,error:e instanceof Error?e.message:`YAML could not be converted to INI.`}}}var m=n(),h=`service:
  name: metrics-agent
  region: us-east-1
logging:
  level: info
  json: true
  retention_days: 14
alerts:
  enabled: true
  channels:
    - email
    - slack`;function g(){let[e,t]=(0,d.useState)(h),{output:n,sectionCount:s,error:c}=(0,d.useMemo)(()=>p(e),[e]);return(0,m.jsxs)(a,{children:[(0,m.jsx)(i,{children:(0,m.jsx)(r,{label:`YAML input`,language:`yaml`,value:e,onChange:e=>t(e.target.value),sample:h,rows:14,showFileUploadButton:!0,fileUploadAccepts:`.yaml,.yml,.txt`,downloadFileName:`input.yaml`})}),(0,m.jsxs)(o,{children:[c&&(0,m.jsx)(`p`,{className:`mb-4 text-sm text-red-600`,role:`alert`,children:c}),s>0&&!c&&(0,m.jsxs)(`div`,{className:`mb-4 rounded-lg bg-primary-50 p-4 text-center`,children:[(0,m.jsx)(`p`,{className:`mb-1 text-sm text-gray-600`,children:`INI sections`}),(0,m.jsx)(`p`,{className:`text-3xl font-bold text-primary-600`,children:s})]}),(0,m.jsx)(r,{name:`yaml-to-ini-output`,label:`INI output`,language:`ini`,value:n,readOnly:!0,rows:14,showCopyButton:!0,downloadFileName:`output.ini`})]})]})}s(g);