import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Checkbox-DdoanHl1.js";import{t as a}from"./Select-XOYaq_7P.js";import{n as o,r as s,t as c}from"./Right-BAFGYpFE.js";import{t as l}from"./RenderTool-CqGg35qI.js";var u=e(t(),1),d=n(),f=[{value:`asc`,label:`Ascending`},{value:`desc`,label:`Descending`}],p=`42
17
8
99
23
56
3
71
14
65`;function m(){let[e,t]=(0,u.useState)(``),[n,l]=(0,u.useState)(``),[m,h]=(0,u.useState)(`asc`),[g,_]=(0,u.useState)(!1),v=()=>{if(!e.trim()){l(``);return}let t=e.replace(/,/g,`
`).split(`
`).map(e=>e.trim()).filter(e=>e!==``),n=[];for(let e of t){let t=parseFloat(e);isNaN(t)||n.push(t)}g&&(n=[...new Set(n)]),m===`asc`?n.sort((e,t)=>e-t):n.sort((e,t)=>t-e),l(n.join(`
`))};(0,u.useEffect)(()=>{let e=setTimeout(()=>{v()},300);return()=>clearTimeout(e)},[e,m,g]);let y=(0,u.useMemo)(()=>{if(!e.trim())return null;let t=e.replace(/,/g,`
`).split(`
`).map(e=>e.trim()).filter(e=>e!==``).map(e=>parseFloat(e)).filter(e=>!isNaN(e)),n=new Set(t).size;return{total:t.length,unique:n,min:t.length>0?Math.min(...t):null,max:t.length>0?Math.max(...t):null}},[e]);return(0,d.jsx)(`div`,{id:`for-dusk-tests`,children:(0,d.jsxs)(s,{children:[(0,d.jsx)(o,{children:(0,d.jsx)(r,{label:`Input Numbers`,value:e,onChange:e=>t(e.target.value),placeholder:`Enter numbers, one per line or comma-separated...`,rows:12,showFileUploadButton:!0,sample:p,downloadFileName:`input-numbers.txt`})}),(0,d.jsxs)(c,{className:`space-y-4`,children:[(0,d.jsx)(a,{id:`sort-order`,label:`Sort Order`,options:f,value:m,onChange:e=>h(e.target.value)}),(0,d.jsx)(i,{label:`Unique Only`,isChecked:g,onChange:e=>_(e)}),y&&(0,d.jsxs)(`div`,{className:`p-3 bg-gray-50 rounded-lg text-sm text-gray-700 space-y-1`,children:[(0,d.jsx)(`p`,{children:(0,d.jsx)(`strong`,{children:`Statistics:`})}),(0,d.jsxs)(`p`,{children:[`Total numbers: `,y.total]}),(0,d.jsxs)(`p`,{children:[`Unique numbers: `,y.unique]}),(0,d.jsxs)(`p`,{children:[`Min: `,y.min]}),(0,d.jsxs)(`p`,{children:[`Max: `,y.max]})]}),(0,d.jsx)(r,{label:`Sorted Numbers`,value:n,readOnly:!0,downloadFileName:`sorted-numbers.txt`,showClearButton:!1,rows:12})]})]})})}l(m);