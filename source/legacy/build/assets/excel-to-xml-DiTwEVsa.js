import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./react-toastify.esm-DkPqw72L.js";import{t as i}from"./Textarea-D63d2z2u.js";import{t as a}from"./Input-Dr9wXVXA.js";import{n as o,r as s,t as c}from"./Right-BAFGYpFE.js";import{t as l}from"./RenderTool-CqGg35qI.js";import{n as u,t as d}from"./xlsx-C1lBUHZl.js";import{t as f}from"./json2xml-B1_a90Lb.js";var p=e(t(),1),m=n(),h=`<?xml version="1.0" encoding="UTF-8"?>
<workbook>
  <sheet name="Employees">
    <row>
      <Name>Ana</Name>
      <Role>Engineer</Role>
      <Location>Pune</Location>
    </row>
    <row>
      <Name>Rahul</Name>
      <Role>Designer</Role>
      <Location>Mumbai</Location>
    </row>
  </sheet>
</workbook>`;function g(){let[e,t]=(0,p.useState)(``),[n,l]=(0,p.useState)(``),[g,_]=(0,p.useState)(`workbook`),[v,y]=(0,p.useState)(``),b=(0,p.useMemo)(()=>`.xls,.xlsx,.csv`,[]),x=(e,t)=>{let r=n.trim()||e.SheetNames[0];if(!e.SheetNames.includes(r))throw Error(`Sheet "${r}" not found in uploaded file.`);let i=e.Sheets[r],a=u.sheet_to_json(i,{defval:``,raw:!1}),o=new f({ignoreAttributes:!1,format:!0,suppressEmptyNode:!0}),s={[g.trim()||`workbook`]:{sheet:{"@_name":r,"@_sourceFile":t,row:a}}};return`<?xml version="1.0" encoding="UTF-8"?>\n${o.build(s)}`};return(0,m.jsxs)(s,{children:[(0,m.jsxs)(o,{children:[(0,m.jsxs)(`div`,{className:`grid gap-3 mb-3 md:grid-cols-2`,children:[(0,m.jsx)(a,{label:`Sheet Name (optional)`,value:n,onChange:e=>l(e.target.value),placeholder:`Example: Sheet1`}),(0,m.jsx)(a,{label:`Root XML Node`,value:g,onChange:e=>_(e.target.value),placeholder:`workbook`})]}),(0,m.jsx)(a,{type:`file`,accept:b,onChange:e=>{let n=e.target.files[0];if(!n)return;y(``);let i=new FileReader;i.onload=e=>{try{let r=e.target?.result,i=d(r,{type:`binary`}),a=x(i,n.name);t(a)}catch(e){let n=e instanceof Error?e.message:`Unable to convert file to XML.`;y(n),t(``),r.error(n)}},i.onerror=()=>{let e=`Unable to read selected file.`;y(e),t(``),r.error(e)},i.readAsBinaryString(n)},label:`Upload Excel or CSV File`}),v&&(0,m.jsx)(`p`,{className:`mt-2 text-sm text-red-600`,children:v})]}),(0,m.jsx)(c,{children:(0,m.jsx)(i,{label:`XML Output`,language:`xml`,value:e,readOnly:!0,rows:18,sample:h,showClearButton:!1,downloadFileName:`excel-to-xml.xml`,placeholder:`Converted XML appears here after file upload...`})})]})}l(g);