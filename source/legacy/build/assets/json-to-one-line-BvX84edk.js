import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./react-toastify.esm-DkPqw72L.js";import{t as i}from"./Textarea-D63d2z2u.js";import{n as a,r as o,t as s}from"./Right-BAFGYpFE.js";import{t as c}from"./RenderTool-YAIM1mRL.js";var l=e(t(),1),u=n();c(()=>{let[e,t]=(0,l.useState)(``),[n,c]=(0,l.useState)(``),[d,f]=(0,l.useState)(null),[p,m]=(0,l.useState)(``),h=(0,l.useCallback)(()=>{if(!e.trim())c(``),f(null),m(``);else try{let t=JSON.parse(e),n=JSON.stringify(t);f(!0),m(``),c(n)}catch(e){f(!1),m(e.message),c(``),r.error(`Invalid JSON: `+e.message)}},[e]);return(0,l.useEffect)(()=>{h()},[h]),(0,u.jsxs)(o,{children:[(0,u.jsxs)(a,{children:[(0,u.jsx)(i,{language:`json`,value:e,onChange:e=>t(e.target.value),placeholder:`Enter or paste your JSON code here...`,rows:20,showFileUploadButton:!0,sample:`{
    "name": "John Doe",
    "age": 30,
    "email": "john.doe@example.com",
    "address": {
        "street": "123 Main St",
        "city": "New York",
        "state": "NY",
        "zip": "10001"
    },
    "hobbies": [
        "reading",
        "swimming",
        "coding"
    ],
    "active": true
}`,downloadFileName:`json-input.json`}),d!==null&&(0,u.jsx)(`div`,{className:`mt-2 p-3 rounded text-sm ${d?`bg-green-50 text-green-800 border border-green-200`:`bg-red-50 text-red-800 border border-red-200`}`,children:d?(0,u.jsx)(`span`,{children:`✓ Valid JSON`}):(0,u.jsxs)(`div`,{children:[(0,u.jsx)(`span`,{className:`font-semibold`,children:`✗ Invalid JSON:`}),(0,u.jsx)(`p`,{className:`mt-1 text-xs`,children:p})]})})]}),(0,u.jsxs)(s,{children:[(0,u.jsx)(i,{language:`json`,value:n,readOnly:!0,placeholder:`One-line JSON will appear here...`,rows:20,showCopyButton:!0,showDownloadButton:!0,downloadFileName:`json-one-line.json`}),n&&(0,u.jsxs)(`div`,{className:`mt-2 p-3 bg-blue-50 border border-blue-200 rounded text-sm text-blue-800`,children:[(0,u.jsx)(`div`,{className:`font-semibold mb-1`,children:`Statistics:`}),(0,u.jsxs)(`div`,{className:`text-xs space-y-1`,children:[(0,u.jsxs)(`div`,{children:[`Original length: `,e.length,` characters (`,new Blob([e]).size,` bytes)`]}),(0,u.jsxs)(`div`,{children:[`One-line length: `,n.length,` characters (`,new Blob([n]).size,` bytes)`]}),(0,u.jsxs)(`div`,{children:[`Reduction:`,` `,e.length>0?((1-n.length/e.length)*100).toFixed(1):0,`%`]})]})]})]})]})});