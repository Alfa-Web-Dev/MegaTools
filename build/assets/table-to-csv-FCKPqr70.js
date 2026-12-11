import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Checkbox-DdoanHl1.js";import{t as a}from"./Button-DIFakc1b.js";import{t as o}from"./Select-XOYaq_7P.js";import{n as s,r as c,t as l}from"./Right-BAFGYpFE.js";import{t as u}from"./RenderTool-CqGg35qI.js";var d=e(t(),1);function f(e,t){let n=e==null?``:String(e);return n.includes(`"`)||n.includes(`
`)||n.includes(`\r`)||n.includes(t)?`"${n.replace(/"/g,`""`)}"`:n}function p(e,t){let n=[],r=e.querySelectorAll(`thead tr`),i=e.querySelectorAll(`tbody tr`),a=e.querySelectorAll(`tr`);return r.length>0||i.length>0?(r.forEach(e=>{n.push([...e.querySelectorAll(`th, td`)].map(e=>e.textContent?.trim()??``))}),i.forEach(e=>{n.push([...e.querySelectorAll(`th, td`)].map(e=>e.textContent?.trim()??``))})):a.forEach((e,r)=>{!t&&r===0&&a.length,n.push([...e.querySelectorAll(`th, td`)].map(e=>e.textContent?.trim()??``))}),n.filter(e=>e.some(e=>e!==``))}function m(e,t={}){let n=t.delimiter??`,`,r=t.useFirstRowAsHeader??!0;if(!e?.trim())return{error:`Paste an HTML table to convert.`,csv:``,rowCount:0};let i=new DOMParser().parseFromString(e,`text/html`).querySelector(`table`);if(!i)return{error:`No <table> element found in the HTML.`,csv:``,rowCount:0};let a=p(i,r);return a.length===0?{error:`The table has no rows to export.`,csv:``,rowCount:0}:(!r&&a.length,{error:null,csv:a.map(e=>e.map(e=>f(e,n)).join(n)).join(`
`),rowCount:a.length,columnCount:a[0]?.length??0})}var h=n(),g=`<table>
  <thead>
    <tr>
      <th>Product</th>
      <th>SKU</th>
      <th>Stock</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Notebook</td>
      <td>NB-120</td>
      <td>48</td>
    </tr>
    <tr>
      <td>Pen Pack</td>
      <td>PN-009</td>
      <td>120</td>
    </tr>
  </tbody>
</table>`,_=[{value:`,`,label:`Comma (,)`},{value:`	`,label:`Tab`},{value:`;`,label:`Semicolon (;)`},{value:`|`,label:`Pipe (|)`}];function v(){let[e,t]=(0,d.useState)(g),[n,u]=(0,d.useState)(`,`),[f,p]=(0,d.useState)(!0),v=(0,d.useMemo)(()=>m(e,{delimiter:n,useFirstRowAsHeader:f}),[e,n,f]);return(0,h.jsxs)(c,{children:[(0,h.jsxs)(s,{children:[(0,h.jsx)(r,{label:`HTML table`,language:`html`,name:`table-to-csv-input`,value:e,onChange:e=>t(e.target.value),rows:16,sample:g}),(0,h.jsx)(o,{label:`Delimiter`,value:n,onChange:e=>u(e.target.value),options:_}),(0,h.jsx)(i,{label:`Treat first row as header`,isChecked:f,onChange:()=>p(!f)})]}),(0,h.jsxs)(l,{children:[v.error?(0,h.jsx)(`p`,{className:`mb-4 text-sm text-red-600`,children:v.error}):(0,h.jsxs)(`div`,{className:`mb-4 rounded-lg bg-primary-50 p-4 text-center`,children:[(0,h.jsx)(`p`,{className:`text-sm text-gray-600`,children:`Export size`}),(0,h.jsxs)(`p`,{className:`text-3xl font-bold text-primary-600`,children:[v.rowCount,` × `,v.columnCount]}),(0,h.jsx)(`p`,{className:`mt-1 text-xs text-gray-500`,children:`rows × columns`})]}),(0,h.jsx)(r,{name:`table-to-csv-output`,label:`CSV output`,language:`text`,value:v.csv,readOnly:!0,rows:16,showCopyButton:!0}),(0,h.jsx)(a,{className:`mt-3`,onClick:()=>{if(!v.csv)return;let e=new Blob([v.csv],{type:`text/csv;charset=utf-8;`}),t=URL.createObjectURL(e),n=document.createElement(`a`);n.href=t,n.download=`table-export.csv`,n.click(),URL.revokeObjectURL(t)},disabled:!v.csv,children:`Download CSV`})]})]})}u(v);