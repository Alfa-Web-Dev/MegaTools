import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Checkbox-DdoanHl1.js";import{t as a}from"./Select-XOYaq_7P.js";import{n as o,r as s,t as c}from"./Right-BAFGYpFE.js";import{t as l}from"./RenderTool-CqGg35qI.js";var u=e(t(),1),d=n(),f=`# Application Configuration
appName = My Super App
version = 1.4.2

# Features Configuration
features.darkMode = true
features.maxUsers = 500
features.betaAccess = 

# Database Settings
database.host = localhost
database.port = 5432
database.credentials.user = db_user
database.credentials.pass = secret123

# Locales list (brackets array style)
locales[0] = en
locales[1] = fr
locales[2] = es
`;function p(){let[e,t]=(0,u.useState)(``),[n,l]=(0,u.useState)(``),[p,m]=(0,u.useState)(null),[h,g]=(0,u.useState)(!0),[_,v]=(0,u.useState)(2);(0,u.useEffect)(()=>{if(!e.trim())l(``),m(null);else try{m(null);let t=y(e);l(JSON.stringify(t,null,_))}catch(e){m(e.message),l(``)}},[e,h,_]);let y=e=>{let t=e.split(/\r?\n/),n={},r=e=>{let t=e.trim();return t=t.replace(/\\n/g,`
`),t=t.replace(/\\r/g,`\r`),t=t.replace(/\\t/g,`	`),t=t.replace(/\\(:|=| )/g,`$1`),t=t.replace(/\\\\/g,`\\`),t},i=e=>{let t=r(e);return t===`true`?!0:t===`false`?!1:t===``?null:!isNaN(t)&&t.trim()!==``?Number(t):t};if(t.forEach(e=>{let t=e.trim();if(!t||t.startsWith(`#`)||t.startsWith(`!`))return;let a=t.match(/^(.*?)(?<!\\)[=:](.*)$/);if(!a)return;let o=a[1].trim(),s=a[2],c=[],l=``;for(let e=0;e<o.length;e++)o[e]===`.`&&(e===0||o[e-1]!==`\\`)?(c.push(r(l)),l=``):l+=o[e];l&&c.push(r(l));let u=i(s),d=n;for(let e=0;e<c.length;e++){let t=c[e],n=t.match(/^(.*?)\[(\d+)\]$/),r=!1,i=0;n&&(t=n[1],r=!0,i=parseInt(n[2])),e===c.length-1?r?((!d[t]||!Array.isArray(d[t]))&&(d[t]=[]),d[t][i]=u):d[t]=u:r?((!d[t]||!Array.isArray(d[t]))&&(d[t]=[]),d[t][i]||(d[t][i]={}),d=d[t][i]):((!d[t]||typeof d[t]!=`object`||d[t]===null)&&(d[t]={}),d=d[t])}}),h){let e=t=>{if(typeof t!=`object`||!t)return t;if(Array.isArray(t))return t.map(e);let n=Object.keys(t);if(n.length>0&&n.every(e=>!isNaN(e)&&parseInt(e)>=0)){let r=[];n.forEach(n=>{r[parseInt(n)]=e(t[n])});for(let e=0;e<r.length;e++)r[e]===void 0&&(r[e]=null);return r}let r={};return n.forEach(n=>{r[n]=e(t[n])}),r};return e(n)}return n};return(0,d.jsxs)(s,{children:[(0,d.jsx)(o,{children:(0,d.jsxs)(`div`,{className:`space-y-6`,children:[(0,d.jsx)(r,{label:`Properties Input`,language:`text`,value:e,onChange:e=>t(e.target.value),sample:f,placeholder:`Paste your .properties config here...`,rows:15}),p&&(0,d.jsxs)(`div`,{className:`mt-3 p-3 bg-red-50 text-red-700 rounded-md text-sm border border-red-200`,children:[(0,d.jsx)(`strong`,{children:`Parsing Error:`}),` `,p]}),(0,d.jsxs)(`div`,{className:`space-y-4`,children:[(0,d.jsx)(`div`,{className:`text-lg font-semibold text-gray-800`,children:`Conversion Settings`}),(0,d.jsxs)(`div`,{className:`grid grid-cols-1 md:grid-cols-2 gap-4`,children:[(0,d.jsx)(i,{label:`Auto-detect Numeric Arrays`,isChecked:h,onChange:g,title:`Automatically convert objects with sequential numeric keys (e.g. dot-notation list.0, list.1) into standard JSON arrays`}),(0,d.jsx)(a,{label:`JSON Output Formatting`,value:_.toString(),onChange:e=>v(parseInt(e.target.value)),options:[{value:`0`,label:`Minified (Compact)`},{value:`2`,label:`2 Spaces Indented`},{value:`4`,label:`4 Spaces Indented`}]})]})]})]})}),(0,d.jsx)(c,{children:(0,d.jsx)(r,{label:`JSON Output`,language:`json`,value:n,readOnly:!0,downloadFileName:`config.json`,placeholder:`Structured JSON will appear here...`,rows:23})})]})}l(p);