import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./react-toastify.esm-DkPqw72L.js";import{t as i}from"./ArrowRightCircleIcon-BtIQ02Cd.js";import{t as a}from"./Textarea-D63d2z2u.js";import{t as o}from"./Button-DIFakc1b.js";import{n as s,r as c,t as l}from"./Right-BAFGYpFE.js";import{t as u}from"./RenderTool-YAIM1mRL.js";import{t as d}from"./Middle-BHOAE_w0.js";var f=e(t(),1),p=n();u(()=>{let[e,t]=(0,f.useState)(``),[n,u]=(0,f.useState)(``),m=(0,f.useCallback)((e,t=0)=>{if(e===null)return`null`;if(e===void 0)return`undefined`;let n=`  `.repeat(t),r=``;if(Array.isArray(e))return e.length===0?`(empty array)`:(e.forEach((e,i)=>{let a=m(e,t+1);a.includes(`
`)?r+=`${n}${i+1}. \n${a}\n`:r+=`${n}${i+1}. ${a}\n`}),r.trimEnd());if(typeof e==`object`){let i=Object.keys(e);return i.length===0?`(empty object)`:(i.forEach((a,o)=>{let s=e[a],c=m(s,t+1),l=o===i.length-1;c.includes(`
`)?r+=`${n}${a}:\n${c}${l?``:`
`}`:r+=`${n}${a}: ${c}${l?``:`
`}`}),r)}return typeof e==`string`?e:typeof e==`boolean`?e?`true`:`false`:String(e)},[]),h=(0,f.useCallback)(()=>{if(!e.trim())u(``);else try{let t=JSON.parse(e),n=m(t);u(n)}catch{r.error(`Invalid JSON input. Please check your JSON and try again.`),u(``)}},[e,m]);return(0,f.useEffect)(()=>{let e=setTimeout(()=>{h()},500);return()=>clearTimeout(e)},[e,h]),(0,p.jsxs)(c,{children:[(0,p.jsx)(s,{children:(0,p.jsx)(a,{label:`JSON Input`,language:`json`,value:e,onChange:e=>t(e.target.value),placeholder:`Enter your JSON here`,rows:12,showFileUploadButton:!0,showClearButton:!0,sample:`{
  "name": "John Doe",
  "age": 30,
  "email": "john.doe@example.com",
  "address": {
    "street": "123 Elm Street",
    "city": "Somewhere",
    "state": "CA",
    "zip": "90210"
  },
  "phoneNumbers": [
    {
      "type": "home",
      "number": "555-1234"
    },
    {
      "type": "work",
      "number": "555-5678"
    }
  ],
  "isActive": true,
  "registrationDate": "2024-09-04T12:34:56Z",
  "preferences": {
    "newsletter": true,
    "notifications": {
      "email": true,
      "sms": false
    }
  }
}`})}),(0,p.jsx)(d,{children:(0,p.jsx)(o,{icon:i,iconPosition:`right`,onClick:h,children:`Convert`})}),(0,p.jsx)(l,{children:(0,p.jsx)(a,{label:`Text Output`,value:n,onChange:e=>u(e.target.value),placeholder:`Converted text will appear here`,rows:12,showClearButton:!0,showCopyButton:!0,showDownloadButton:!0,downloadFileName:`converted-text.txt`})})]})});