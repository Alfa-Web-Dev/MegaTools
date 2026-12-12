import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Checkbox-DdoanHl1.js";import{n as a,r as o,t as s}from"./Right-BAFGYpFE.js";import{t as c}from"./RenderTool-CqGg35qI.js";var l=e(t(),1),u=n(),d=`<!DOCTYPE html>
<html>
<head>
    <title>Sample document</title>


    <!-- Top-level layout -->
</head>
<body>
    <header>
        <h1>Welcome   to   the   site</h1>

        <p>This  paragraph  has    extra      spaces.</p>

    </header>
    <main>
        <p>Visit <a href="https://example.com">example.com</a> for more.</p>


        <p>&nbsp;&nbsp;Indented text.</p>
    </main>
</body>
</html>`,f=e=>{if(typeof window>`u`||typeof document>`u`)return e;let t=document.createElement(`textarea`);return t.innerHTML=e,t.value},p=e=>e.replace(/<\/?[^>]+>/g,``),m=(e,t)=>{if(!e)return``;let n=e;return t.removeComments&&(n=n.replace(/<!--[\s\S]*?-->/g,``)),t.collapseSpaces&&(n=n.replace(/[ \t]+/g,` `),n=n.replace(/ ?\n ?/g,`
`)),t.collapseBlankLines&&(n=n.replace(/\n{2,}/g,`

`)),t.trimLines&&(n=n.split(`
`).map(e=>e.replace(/\s+$/g,``)).join(`
`)),t.removeAllBlankLines&&(n=n.split(`
`).filter(e=>e.trim().length>0).join(`
`)),t.removeTags&&(n=p(n),n=f(n),n=n.split(`
`).map(e=>e.replace(/[ \t]+/g,` `).trim()).filter(Boolean).join(`
`)),n.trim()};function h(){let[e,t]=(0,l.useState)(d),[n,c]=(0,l.useState)({removeComments:!0,collapseSpaces:!0,collapseBlankLines:!0,trimLines:!0,removeAllBlankLines:!1,removeTags:!1}),f=(0,l.useMemo)(()=>m(e,n),[e,n]),p=(0,l.useMemo)(()=>{let t=new Blob([e]).size,n=new Blob([f]).size,r=t-n;return{inSize:t,outSize:n,diff:r,pct:t>0?r/t*100:0}},[e,f]),h=e=>c(t=>({...t,[e]:!t[e]})),g=n.removeTags?`text`:`html`,_=n.removeTags?`cleaned.txt`:`cleaned.html`;return(0,u.jsxs)(`div`,{className:`space-y-6`,children:[(0,u.jsxs)(`div`,{className:`flex flex-wrap gap-x-6 gap-y-3 rounded border border-gray-200 bg-gray-50 p-4`,children:[(0,u.jsx)(i,{label:`Remove HTML comments`,isChecked:n.removeComments,onChange:()=>h(`removeComments`)}),(0,u.jsx)(i,{label:`Collapse repeated spaces`,isChecked:n.collapseSpaces,onChange:()=>h(`collapseSpaces`)}),(0,u.jsx)(i,{label:`Collapse blank lines`,isChecked:n.collapseBlankLines,onChange:()=>h(`collapseBlankLines`)}),(0,u.jsx)(i,{label:`Trim trailing whitespace`,isChecked:n.trimLines,onChange:()=>h(`trimLines`)}),(0,u.jsx)(i,{label:`Remove all blank lines`,isChecked:n.removeAllBlankLines,onChange:()=>h(`removeAllBlankLines`)}),(0,u.jsx)(i,{label:`Strip HTML tags (extract text)`,isChecked:n.removeTags,onChange:()=>h(`removeTags`)})]}),(0,u.jsxs)(o,{children:[(0,u.jsx)(a,{children:(0,u.jsx)(r,{label:`Input HTML`,value:e,onChange:e=>t(e.target.value),placeholder:`Paste HTML here...`,rows:18,language:`html`,sample:d,showFileUploadButton:!0,fileUploadAccepts:`.html,.htm,.txt,text/html`,downloadFileName:`input.html`})}),(0,u.jsx)(s,{children:(0,u.jsx)(r,{name:`html-cleaner-output`,label:n.removeTags?`Plain text output`:`Cleaned HTML`,value:f,readOnly:!0,rows:18,language:g,showClearButton:!1,downloadFileName:_})})]}),(0,u.jsxs)(`div`,{className:`grid grid-cols-1 gap-4 text-sm text-gray-700 md:grid-cols-3`,children:[(0,u.jsxs)(`div`,{className:`rounded border border-gray-200 bg-white p-3`,children:[(0,u.jsx)(`p`,{className:`font-semibold text-gray-900`,children:`Original size`}),(0,u.jsxs)(`p`,{children:[(p.inSize/1024).toFixed(2),` KB`]}),(0,u.jsxs)(`p`,{children:[e.length,` characters`]})]}),(0,u.jsxs)(`div`,{className:`rounded border border-gray-200 bg-white p-3`,children:[(0,u.jsx)(`p`,{className:`font-semibold text-gray-900`,children:`Cleaned size`}),(0,u.jsxs)(`p`,{children:[(p.outSize/1024).toFixed(2),` KB`]}),(0,u.jsxs)(`p`,{children:[f.length,` characters`]})]}),(0,u.jsxs)(`div`,{className:`rounded border border-green-200 bg-green-50 p-3`,children:[(0,u.jsx)(`p`,{className:`font-semibold text-green-900`,children:`Reduction`}),(0,u.jsxs)(`p`,{children:[(p.diff/1024).toFixed(2),` KB removed`]}),(0,u.jsxs)(`p`,{children:[p.pct.toFixed(2),`% smaller`]})]})]})]})}c(h);