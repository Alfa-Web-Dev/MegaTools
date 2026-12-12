import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./react-toastify.esm-DkPqw72L.js";import{t as i}from"./Textarea-D63d2z2u.js";import{n as a,r as o,t as s}from"./Right-BAFGYpFE.js";import{t as c}from"./RenderTool-YAIM1mRL.js";var l=e(t(),1),u=n();c(()=>{let[e,t]=(0,l.useState)(``),[n,c]=(0,l.useState)(``),[d,f]=(0,l.useState)(``),p=e=>e==null?``:String(e).replace(/\t/g,` `).replace(/\n/g,` `).replace(/\r/g,``),m=(0,l.useCallback)(()=>{if(f(``),c(``),e.trim())try{let t=JSON.parse(e);if(Array.isArray(t)){if(t.length===0){c(``);return}let e=Object.keys(t[0]),n=[e.join(`	`),...t.map(t=>e.map(e=>{let n=t[e];return n==null?``:p(typeof n==`object`?JSON.stringify(n):n)}).join(`	`))].join(`
`);c(n),r.success(`JSON converted to TSV successfully!`)}else if(typeof t==`object`&&t){let e=Object.keys(t),n=[e.join(`	`),e.map(e=>{let n=t[e];return n==null?``:p(typeof n==`object`?JSON.stringify(n):n)}).join(`	`)].join(`
`);c(n),r.success(`JSON converted to TSV successfully!`)}else throw Error(`JSON must be an object or an array of objects`)}catch(e){let t=e.message||`Invalid JSON format`;f(t),c(``),r.error(t)}},[e]);return(0,l.useEffect)(()=>{m()},[m]),(0,u.jsxs)(o,{children:[(0,u.jsx)(a,{children:(0,u.jsxs)(`div`,{className:`space-y-4`,children:[(0,u.jsx)(`h3`,{className:`text-lg font-semibold text-gray-800`,children:`JSON Input`}),(0,u.jsx)(i,{label:`JSON Data`,value:e,onChange:e=>t(e.target.value),placeholder:`Enter your JSON data here...`,rows:15,sample:`[
  {
    "id": 1,
    "name": "John Doe",
    "email": "john.doe@example.com",
    "age": 30,
    "city": "New York"
  },
  {
    "id": 2,
    "name": "Jane Smith",
    "email": "jane.smith@example.com",
    "age": 25,
    "city": "Los Angeles"
  },
  {
    "id": 3,
    "name": "Sam Johnson",
    "email": "sam.johnson@example.com",
    "age": 35,
    "city": "Chicago"
  }
]`,showFileUploadButton:!0,fileUploadAccepts:`.json`,language:`json`}),d&&(0,u.jsx)(`div`,{className:`bg-red-50 border border-red-200 p-3 rounded-lg`,children:(0,u.jsx)(`p`,{className:`text-sm text-red-800`,children:d})})]})}),(0,u.jsx)(s,{children:(0,u.jsxs)(`div`,{className:`space-y-4`,children:[(0,u.jsx)(`h3`,{className:`text-lg font-semibold text-gray-800`,children:`TSV Output`}),(0,u.jsx)(i,{label:`Tab-Separated Values`,value:n,readOnly:!0,onChange:()=>{},placeholder:`TSV output will appear here...`,rows:15,showCopyButton:!0,showDownloadButton:!0,downloadFileName:`output.tsv`,language:`text`}),n&&(0,u.jsx)(`div`,{className:`bg-blue-50 p-3 rounded-lg`,children:(0,u.jsxs)(`p`,{className:`text-xs text-blue-700`,children:[(0,u.jsx)(`strong`,{children:`Tip:`}),` TSV (Tab-Separated Values) uses tabs to separate columns and newlines to separate rows. You can copy this data and paste it into spreadsheet applications like Excel or Google Sheets.`]})})]})})]})});