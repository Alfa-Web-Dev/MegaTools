import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";var c=e(t(),1),l=n();s(()=>{let[e,t]=(0,c.useState)(``),[n,s]=(0,c.useState)(``),[u,d]=(0,c.useState)(``),f=(0,c.useCallback)(e=>{if(!e.trim())return s(``),d(``),``;try{let t=new DOMParser().parseFromString(e,`text/html`),n=[`p`,`div`,`br`,`h1`,`h2`,`h3`,`h4`,`h5`,`h6`,`li`,`tr`,`ul`,`ol`,`dl`,`table`,`blockquote`,`pre`,`hr`,`section`,`article`,`nav`,`header`,`footer`,`figure`,`figcaption`],r=e=>{if(e.nodeType===Node.TEXT_NODE)return e.textContent;if(e.nodeType===Node.ELEMENT_NODE){let t=e.tagName.toLowerCase();if(t===`br`)return`
`;if(t===`hr`)return`
---
`;let i=``;for(let t of e.childNodes)i+=r(t);return n.includes(t)&&(i=`
`+i.trim()+`
`),t===`li`&&(i=`  - `+i.trim()+`
`),(t===`td`||t===`th`)&&(i=i.trim()+`	`),i}return``},i=r(t.body);return i=i.replace(/\n{3,}/g,`

`).replace(/^\n+|\n+$/g,``),i=i.replace(/[ \t]+/g,` `),s(i),d(``),i}catch(e){return d(e.message||`Error processing HTML`),s(``),``}},[]);return(0,c.useEffect)(()=>{let t=setTimeout(()=>{f(e)},300);return()=>clearTimeout(t)},[e,f]),(0,l.jsxs)(a,{children:[(0,l.jsxs)(i,{children:[(0,l.jsx)(r,{language:`html`,label:`HTML Input`,value:e,onChange:e=>t(e.target.value),placeholder:`Paste your HTML code here...`,rows:12,showFileUploadButton:!0,sample:`<h1>Welcome to Our Website</h1>
<p>This is a <strong>paragraph</strong> with some <em>formatted</em> text.</p>
<ul>
  <li>Item 1</li>
  <li>Item 2</li>
  <li>Item 3</li>
</ul>
<p>Visit <a href="https://example.com">our page</a> for more information.</p>`}),u&&(0,l.jsx)(`div`,{className:`mt-4 p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded`,children:u})]}),(0,l.jsxs)(o,{children:[(0,l.jsx)(r,{language:`text`,label:`Plain Text Output`,value:n,readOnly:!0,rows:12,showCopyButton:!0,showDownloadButton:!0,downloadFileName:`extracted-text.txt`,placeholder:`Extracted text will appear here...`}),n&&!u&&(0,l.jsxs)(`div`,{className:`mt-4 p-4 bg-green-50 border border-green-200 rounded-lg`,children:[(0,l.jsx)(`h4`,{className:`text-sm font-semibold text-green-900 mb-2`,children:`Conversion Info`}),(0,l.jsxs)(`div`,{className:`text-xs text-green-800 space-y-1`,children:[(0,l.jsxs)(`div`,{children:[(0,l.jsx)(`strong`,{children:`Original length:`}),` `,e.length,` `,`characters`]}),(0,l.jsxs)(`div`,{children:[(0,l.jsx)(`strong`,{children:`Text length:`}),` `,n.length,` `,`characters`]}),(0,l.jsxs)(`div`,{children:[(0,l.jsx)(`strong`,{children:`Tags removed:`}),` `,e.length-n.length,` characters`]})]})]})]})]})});