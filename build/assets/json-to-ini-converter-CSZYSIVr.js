import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{t as c}from"./ini-C4LgyeHI.js";var l=e(t(),1),u=e(c(),1),d=n(),f=`{
  "app": {
    "name": "Northwind",
    "version": "3.2.1",
    "debug": false
  },
  "server": {
    "host": "127.0.0.1",
    "port": 8080,
    "tls": {
      "enabled": true,
      "cert": "/etc/ssl/app.pem"
    }
  },
  "features": {
    "darkMode": false,
    "betaAccess": null
  }
}`;function p(){let[e,t]=(0,l.useState)(f),[n,s]=(0,l.useState)(``),[c,p]=(0,l.useState)(0),[m,h]=(0,l.useState)(``);return(0,l.useEffect)(()=>{if(!e.trim())s(``),p(0),h(``);else try{let t=JSON.parse(e);if(!t||typeof t!=`object`||Array.isArray(t))throw Error(`JSON root must be an object.`);let n=u.default.stringify(t,{whitespace:!0}),r=n.split(`
`).filter(e=>/^\[.+\]$/.test(e.trim())).length;s(n.trim()?`${n.trim()}\n`:``),p(r),h(``)}catch(e){s(``),p(0),h(e instanceof Error?e.message:`INI conversion failed.`)}},[e]),(0,d.jsxs)(a,{children:[(0,d.jsx)(i,{children:(0,d.jsx)(r,{name:`json-to-ini-input`,label:`JSON input`,language:`json`,value:e,onChange:e=>t(e.target.value),sample:f,rows:18})}),(0,d.jsxs)(o,{children:[c>0&&!m&&(0,d.jsxs)(`div`,{className:`p-4 mb-4 text-center rounded-lg bg-primary-50`,children:[(0,d.jsx)(`p`,{className:`mb-1 text-sm text-gray-600`,children:`Sections`}),(0,d.jsx)(`p`,{className:`text-3xl font-bold text-primary-600`,children:c})]}),m&&(0,d.jsx)(`p`,{className:`mb-3 text-sm text-red-600`,children:m}),(0,d.jsx)(r,{name:`json-to-ini-output`,label:`INI output`,language:`ini`,value:n,readOnly:!0,rows:18,showCopyButton:!0,downloadFileName:`config.ini`})]})]})}s(p);