import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./ArrowPathIcon-CsrNgr2b.js";import{t as i}from"./Textarea-D63d2z2u.js";import{t as a}from"./Checkbox-DdoanHl1.js";import{t as o}from"./Button-DIFakc1b.js";import{t as s}from"./Input-Dr9wXVXA.js";import"./Select-XOYaq_7P.js";import{n as c,r as l,t as u}from"./Right-BAFGYpFE.js";import{t as d}from"./RenderTool-CqGg35qI.js";import{n as f}from"./useUrlSyncedState-DLqj5Qnw.js";var p=e(t(),1),m=n(),h={separator:{default:`.`,type:`string`},maxDepth:{default:10,type:`int`,min:1,max:50},customPrefix:{default:``,type:`string`},preserveArrays:{default:!1,type:`bool`},includeEmptyValues:{default:!0,type:`bool`}};d(()=>{let{state:e,setField:t,reset:n}=f(h),{separator:d,maxDepth:g,customPrefix:_,preserveArrays:v,includeEmptyValues:y}=e,[b,x]=(0,p.useState)(``),[S,C]=(0,p.useState)(``),w=(e,t=``,n=0)=>{if(n>g)return{[`${t}...`]:`[Max Depth Reached]`};let r={};for(let i in e)if(e.hasOwnProperty(i)){let a=t?`${t}${d}${i}`:i,o=e[i];o==null?y&&(r[a]=o):Array.isArray(o)?v?r[a]=o:o.forEach((e,t)=>{typeof e==`object`&&e?Object.assign(r,w(e,`${a}[${t}]`,n+1)):r[`${a}[${t}]`]=e}):typeof o==`object`&&o?Object.assign(r,w(o,a,n+1)):r[a]=o}return r},T=()=>{if(!b.trim())C(``);else try{let e=JSON.parse(b);if(!Array.isArray(e)){C(``);return}let t=e.map((e,t)=>typeof e==`object`&&e?{_index:t,...w(e,_)}:{_index:t,value:e});C(JSON.stringify(t,null,2))}catch{C(``)}};return(0,p.useEffect)(()=>{T()},[b,d,g,v,y,_]),(0,m.jsxs)(l,{children:[(0,m.jsxs)(c,{children:[(0,m.jsx)(i,{label:`JSON Array Input`,value:b,onChange:e=>x(e.target.value),rows:12,language:`json`,placeholder:`Enter your JSON array here...`,showFileUploadButton:!0,sample:`[
  {
    "id": 1,
    "name": "John Doe",
    "address": {
      "street": "123 Main St",
      "city": "New York",
      "coordinates": {
        "lat": 40.7128,
        "lng": -74.0060
      }
    },
    "hobbies": ["reading", "gaming", "cooking"],
    "contact": {
      "email": "john@example.com",
      "phone": {
        "home": "555-1234",
        "mobile": "555-5678"
      }
    }
  },
  {
    "id": 2,
    "name": "Jane Smith",
    "address": {
      "street": "456 Oak Ave",
      "city": "Los Angeles",
      "coordinates": {
        "lat": 34.0522,
        "lng": -118.2437
      }
    },
    "hobbies": ["painting", "hiking"],
    "contact": {
      "email": "jane@example.com",
      "phone": {
        "home": "555-9876",
        "mobile": "555-5432"
      }
    }
  }
]`,showClearButton:!0}),(0,m.jsxs)(`div`,{className:`grid grid-cols-1 md:grid-cols-2 gap-4`,children:[(0,m.jsx)(s,{label:`Separator`,value:d,onChange:e=>t(`separator`,e.target.value),placeholder:`.`,maxLength:5}),(0,m.jsx)(s,{label:`Max Depth`,type:`number`,value:g,onChange:e=>t(`maxDepth`,parseInt(e.target.value)||10),min:1,max:50})]}),(0,m.jsx)(s,{label:`Custom Prefix`,value:_,onChange:e=>t(`customPrefix`,e.target.value),placeholder:`Optional prefix for all keys`}),(0,m.jsxs)(`div`,{className:`space-y-2`,children:[(0,m.jsx)(a,{label:`Preserve Arrays`,isChecked:v,onChange:()=>t(`preserveArrays`,!v)}),(0,m.jsx)(a,{label:`Include Empty Values`,isChecked:y,onChange:()=>t(`includeEmptyValues`,!y)})]}),(0,m.jsx)(o,{onClick:n,variant:`outline`,icon:r,fullWidth:!0,children:`Reset`})]}),(0,m.jsxs)(u,{children:[(0,m.jsx)(i,{label:`Flattened JSON Output`,value:S,onChange:()=>{},rows:12,language:`json`,placeholder:`Flattened JSON will appear here...`,readOnly:!0,showClearButton:!1,showCopyButton:!0,showDownloadButton:!0,downloadFileName:`flattened-json.json`}),S&&(0,m.jsxs)(`div`,{className:`text-sm text-gray-600`,children:[(0,m.jsxs)(`p`,{children:[`Items processed:`,` `,JSON.parse(S).length]}),(0,m.jsxs)(`p`,{children:[`Total keys:`,` `,Object.keys(JSON.parse(S)[0]||{}).length-1]})]})]})]})});