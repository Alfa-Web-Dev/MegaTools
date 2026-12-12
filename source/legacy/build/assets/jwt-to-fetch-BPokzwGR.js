import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Checkbox-DdoanHl1.js";import{t as a}from"./Input-Dr9wXVXA.js";import{t as o}from"./Select-XOYaq_7P.js";import{n as s,r as c,t as l}from"./Right-BAFGYpFE.js";import{t as u}from"./RenderTool-CqGg35qI.js";var d=e(t(),1);function f(e){return e.replace(/\\/g,`\\\\`).replace(/`/g,"\\`").replace(/\$/g,`\\$`)}function p(e){let t=e.url.trim()||`https://api.example.com/resource`,n=(e.method||`GET`).toUpperCase(),r=e.jwt.trim();if(!r)return{snippet:``,error:`Paste a JWT access token.`};let i=[`    Authorization: \`Bearer ${f(r)}\`,`,`    Accept: "application/json",`],a=``;if(n!==`GET`&&n!==`HEAD`){let t=e.body.trim();if(t)try{JSON.parse(t),a=`  body: JSON.stringify(${t}),\n`}catch{return{snippet:``,error:`Request body must be valid JSON when provided.`}}}let o=e.includeCredentials?`  credentials: "include",
`:``,s=e.parseJson?`
const data = await response.json();
console.log(data);`:`
const text = await response.text();
console.log(text);`;return{snippet:`const response = await fetch(\`${f(t)}\`, {
  method: "${n}",
  headers: {
${i.join(`
`)}
  },
${o}${a}});

if (!response.ok) {
  throw new Error(\`HTTP \${response.status}\`);
}
${s}`,error:``}}var m=n(),h=`eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c`,g=`{
  "name": "Updated record",
  "active": true
}`;function _(){let[e,t]=(0,d.useState)(`https://api.example.com/v1/me`),[n,u]=(0,d.useState)(`GET`),[f,_]=(0,d.useState)(h),[v,y]=(0,d.useState)(g),[b,x]=(0,d.useState)(!1),[S,C]=(0,d.useState)(!0),{snippet:w,error:T}=(0,d.useMemo)(()=>p({url:e,method:n,jwt:f,body:v,includeCredentials:b,parseJson:S}),[e,n,f,v,b,S]);return(0,m.jsxs)(c,{children:[(0,m.jsxs)(s,{children:[(0,m.jsx)(a,{id:`jwt-fetch-url`,label:`Request URL`,value:e,onChange:e=>t(e.target.value)}),(0,m.jsx)(o,{id:`jwt-fetch-method`,label:`HTTP method`,value:n,onChange:e=>u(e.target.value),options:[{value:`GET`,label:`GET`},{value:`POST`,label:`POST`},{value:`PUT`,label:`PUT`},{value:`PATCH`,label:`PATCH`},{value:`DELETE`,label:`DELETE`}]}),(0,m.jsx)(r,{name:`jwt-fetch-token`,label:`JWT access token`,language:`text`,value:f,onChange:e=>_(e.target.value),rows:4}),n!==`GET`&&n!==`HEAD`&&(0,m.jsx)(r,{name:`jwt-fetch-body`,label:`JSON request body`,language:`json`,value:v,onChange:e=>y(e.target.value),sample:g,rows:8}),(0,m.jsx)(i,{id:`jwt-fetch-credentials`,label:`Send credentials (cookies)`,checked:b,onChange:e=>x(e)}),(0,m.jsx)(i,{id:`jwt-fetch-parse-json`,label:`Parse JSON response in snippet`,checked:S,onChange:e=>C(e)})]}),(0,m.jsxs)(l,{children:[T&&(0,m.jsx)(`p`,{className:`text-sm text-red-600`,children:T}),(0,m.jsx)(r,{name:`jwt-fetch-output`,label:`fetch() snippet`,language:`javascript`,value:w,readOnly:!0,rows:20,showCopyButton:!0})]})]})}u(_);