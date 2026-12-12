import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./ArrowPathIcon-CsrNgr2b.js";import{t as i}from"./ExclamationTriangleIcon-DjpUtuzR.js";import{t as a}from"./Textarea-D63d2z2u.js";import{t as o}from"./Checkbox-DdoanHl1.js";import{t as s}from"./Button-DIFakc1b.js";import{n as c,r as l,t as u}from"./Right-BAFGYpFE.js";import{t as d}from"./RenderTool-CqGg35qI.js";import{n as f}from"./useUrlSyncedState-DLqj5Qnw.js";import{t as p}from"./ini-C4LgyeHI.js";var m=e(t(),1),h=e(p(),1),g=n(),_=`; Application configuration
[app]
name = Mini Tools
version = 3.2.1
debug = false

[server]
host = 127.0.0.1
port = 8080
timeout = 30

[server.tls]
enabled = true
cert = /etc/ssl/app.pem

[database]
drivers[] = mysql
drivers[] = postgres
pool.max = 20
pool.min = 2

; Feature flags
[features]
darkMode = false
betaAccess =
`,v={inferNumbers:{default:!0,type:`bool`},prettyPrint:{default:!0,type:`bool`}},y=/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/,b=e=>{if(Array.isArray(e))return e.map(b);if(e&&typeof e==`object`)return Object.fromEntries(Object.entries(e).map(([e,t])=>[e,b(t)]));if(typeof e==`string`&&y.test(e.trim())){let t=Number(e.trim());if(Number.isFinite(t))return t}return e};d(()=>{let{state:e,setField:t,reset:n}=f(v),{inferNumbers:d,prettyPrint:p}=e,[y,x]=(0,m.useState)(``),[S,C]=(0,m.useState)(``),[w,T]=(0,m.useState)(null);(0,m.useEffect)(()=>{if(!y.trim())C(``),T(null);else try{let e=h.default.parse(y),t=d?b(e):e;C(JSON.stringify(t,null,p?2:void 0)),T(null)}catch(e){C(``),T(e instanceof Error?e.message:`The INI input could not be parsed.`)}},[y,d,p]);let E=(0,m.useMemo)(()=>{if(!S)return null;try{let e=JSON.parse(S),t=Object.keys(e).length,n=0,r=e=>{e&&typeof e==`object`&&!Array.isArray(e)&&Object.values(e).forEach(e=>{e&&typeof e==`object`?r(e):n+=1})};return r(e),`${t} top-level sections · ${n} keys`}catch{return null}},[S]);return(0,g.jsxs)(l,{children:[(0,g.jsxs)(c,{className:`space-y-4`,children:[(0,g.jsx)(a,{language:`ini`,name:`ini-input`,label:`INI Input`,value:y,onChange:e=>x(e.target.value),rows:20,placeholder:`Paste your INI configuration here`,sample:_,showFileUploadButton:!0,showClearButton:!0}),(0,g.jsxs)(`div`,{className:`flex flex-wrap items-center gap-3`,children:[(0,g.jsx)(o,{label:`Convert numbers`,checked:d,onChange:e=>t(`inferNumbers`,e)}),(0,g.jsx)(o,{label:`Pretty print`,checked:p,onChange:e=>t(`prettyPrint`,e)}),(0,g.jsx)(s,{type:`button`,variant:`outline`,icon:r,onClick:()=>{n(),x(``),C(``),T(null)},disabled:!y,children:`Reset`})]})]}),(0,g.jsxs)(u,{className:`space-y-4`,children:[w&&(0,g.jsxs)(`div`,{className:`flex items-start gap-2 rounded-md bg-red-50 p-3 text-sm text-red-800`,children:[(0,g.jsx)(i,{className:`mt-0.5 h-4 w-4 shrink-0`,"aria-hidden":`true`}),(0,g.jsx)(`span`,{children:w})]}),(0,g.jsx)(a,{language:`json`,name:`ini-to-json-output`,label:`JSON Output`,value:S,readOnly:!0,rows:20,placeholder:`The converted JSON appears here`,showCopyButton:!!S,showDownloadButton:!!S,downloadFileName:`config.json`}),E&&(0,g.jsx)(`p`,{className:`text-xs text-gray-500`,children:E})]})]})});