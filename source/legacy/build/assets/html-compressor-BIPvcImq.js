import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Checkbox-DdoanHl1.js";import{n as a,r as o,t as s}from"./Right-BAFGYpFE.js";import{t as c}from"./RenderTool-CqGg35qI.js";var l=e(t(),1),u=n(),d=`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Page</title>
</head>
<body>
    <!-- Header Section -->
    <header>
        <h1>Welcome to My Website</h1>
        <nav>
            <a href="/">Home</a>
            <a href="/about">About</a>
        </nav>
    </header>

    <!-- Main Content -->
    <main>
        <p>This is a sample HTML page for compression testing.</p>
    </main>
</body>
</html>`;function f(){let[e,t]=(0,l.useState)(d),[n,c]=(0,l.useState)(``),[f,p]=(0,l.useState)({removeComments:!0,collapseWhitespace:!0,removeLineBreaks:!1}),m=(0,l.useCallback)((e,t)=>{let n=e;return t.removeComments&&(n=n.replace(/<!--[\s\S]*?-->/g,``)),t.collapseWhitespace&&(n=n.replace(/\s{2,}/g,` `),n=n.replace(/>\s+</g,`><`),n=n.replace(/\s+>/g,`>`),n=n.replace(/>\s+/g,`>`)),t.removeLineBreaks&&(n=n.replace(/\r?\n/g,``),n=n.replace(/\r/g,``)),n.trim()},[]);(0,l.useEffect)(()=>{if(!e.trim()){c(``);return}let t=m(e,f);c(t)},[e,f,m]);let h=(0,l.useCallback)(e=>{p(t=>({...t,[e]:!t[e]}))},[]),g=new Blob([e]).size,_=new Blob([n]).size,v=g-_,y=g>0?(v/g*100).toFixed(1):0;return(0,u.jsxs)(o,{children:[(0,u.jsxs)(a,{children:[(0,u.jsx)(r,{label:`HTML Source Code`,value:e,onChange:e=>t(e.target.value),language:`html`,rows:14,showFileUploadButton:!0,showCopyButton:!1,downloadFileName:`source.html`,placeholder:`Paste your HTML code here...`}),(0,u.jsxs)(`div`,{className:`flex flex-wrap gap-3 pt-2`,children:[(0,u.jsx)(i,{label:`Remove Comments`,isChecked:f.removeComments,onChange:()=>h(`removeComments`)}),(0,u.jsx)(i,{label:`Collapse Whitespace`,isChecked:f.collapseWhitespace,onChange:()=>h(`collapseWhitespace`)}),(0,u.jsx)(i,{label:`Remove Line Breaks`,isChecked:f.removeLineBreaks,onChange:()=>h(`removeLineBreaks`)})]})]}),(0,u.jsxs)(s,{children:[n&&(0,u.jsxs)(`div`,{className:`p-4 bg-blue-50 rounded-lg text-center mb-4`,children:[(0,u.jsx)(`p`,{className:`text-sm text-gray-600 mb-1`,children:`Compression Result`}),(0,u.jsxs)(`p`,{className:`text-3xl font-bold text-primary-600`,children:[y,`%`]}),(0,u.jsxs)(`p`,{className:`text-xs text-gray-500 mt-1`,children:[g.toLocaleString(),` bytes →`,` `,_.toLocaleString(),` bytes (`,v.toLocaleString(),` saved)`]})]}),(0,u.jsx)(r,{name:`html-compressor-output`,label:`Compressed HTML`,value:n,readOnly:!0,language:`html`,rows:14,showCopyButton:!0,showDownloadButton:!0,downloadFileName:`compressed.html`,placeholder:`Compressed HTML will appear here...`})]})]})}c(f);