import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Checkbox-DdoanHl1.js";import{n as a,r as o,t as s}from"./Right-BAFGYpFE.js";import{t as c}from"./RenderTool-CqGg35qI.js";import{n as l}from"./structuredUrlEncode-CZmHgb3N.js";var u=e(t(),1),d=n(),f=`service:
  name: edge-gateway
  replicas: 3
features:
  - tracing
  - retries
region: ap-south-1`;function p(){let[e,t]=(0,u.useState)(f),[n,c]=(0,u.useState)(!0),{encoded:p,error:m}=(0,u.useMemo)(()=>l(e,n),[e,n]);return(0,d.jsxs)(o,{children:[(0,d.jsxs)(a,{children:[(0,d.jsx)(r,{label:`YAML input`,language:`yaml`,value:e,onChange:e=>t(e.target.value),sample:f,rows:16}),(0,d.jsx)(`div`,{className:`mt-4`,children:(0,d.jsx)(i,{label:`Parse and normalize YAML before encoding`,isChecked:n,onChange:()=>c(!n)})}),m&&(0,d.jsx)(`p`,{className:`mt-2 text-sm text-red-600`,children:m})]}),(0,d.jsx)(s,{children:(0,d.jsx)(r,{label:`URL-encoded string`,language:`text`,value:p,readOnly:!0,placeholder:`Encoded output…`,showClearButton:!1,showCopyButton:!0})})]})}c(p);