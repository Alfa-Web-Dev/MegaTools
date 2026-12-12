import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./react-toastify.esm-DkPqw72L.js";import{t as i}from"./Textarea-D63d2z2u.js";import{t as a}from"./Checkbox-DdoanHl1.js";import{t as o}from"./Button-DIFakc1b.js";import{n as s,r as c,t as l}from"./Right-BAFGYpFE.js";import{t as u}from"./RenderTool-CqGg35qI.js";var d=e(t(),1),f=n();u(()=>{let[e,t]=(0,d.useState)(``),[n,u]=(0,d.useState)(``),[p,m]=(0,d.useState)(``),[h,g]=(0,d.useState)(!0),[_,v]=(0,d.useState)(!0),y=e=>{if(!e.trim())return{valid:!0,doc:null};try{let t=new DOMParser().parseFromString(e,`text/xml`),n=t.querySelector(`parsererror`);return n?{valid:!1,error:n.textContent||`Invalid XML format`}:{valid:!0,doc:t}}catch(e){return{valid:!1,error:e.message||`Failed to parse XML`}}},b=e=>{let t=document.createElement(`div`);return t.textContent=e,t.innerHTML},x=e=>{if(!e||!e.documentElement)return``;let t=e.documentElement,n=`<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>XML to HTML Conversion</title>
    ${h?`
            <style>
                .xml-table { border-collapse: collapse; width: 100%; margin: 20px 0; }
                .xml-table th, .xml-table td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                .xml-table th { background-color: #4CAF50; color: white; }
                .xml-table tr:nth-child(even) { background-color: #f2f2f2; }
                .xml-table tr:hover { background-color: #ddd; }
                .xml-attr { color: #666; font-style: italic; }
                .xml-tag { color: #2196F3; font-weight: bold; }
            </style>
        `:``}
</head>
<body>
    <h1>XML Data</h1>
    <table class="xml-table">
        <thead>
            <tr>
                <th>Element</th>
                <th>Attributes</th>
                <th>Content</th>
            </tr>
        </thead>
        <tbody>`,r=(e,t=0)=>{if(e.nodeType===Node.ELEMENT_NODE){let i=e.tagName,a=Array.from(e.attributes).map(e=>`${e.name}="${b(e.value)}"`).join(` `),o=Array.from(e.childNodes).filter(e=>e.nodeType===Node.TEXT_NODE).map(e=>e.textContent.trim()).filter(e=>e).join(` `);n+=`
            <tr>
                <td class="xml-tag">${b(i)}</td>
                <td class="xml-attr">${a||`-`}</td>
                <td>${b(o||`-`)}</td>
            </tr>`,Array.from(e.childNodes).forEach(e=>{e.nodeType===Node.ELEMENT_NODE&&r(e,t+1)})}};return r(t),n+=`
        </tbody>
    </table>
</body>
</html>`,n},S=e=>{if(!e||!e.documentElement)return``;let t=`<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>XML to HTML Conversion</title>
    ${h?`
            <style>
                body { font-family: Arial, sans-serif; padding: 20px; background-color: #f5f5f5; }
                .xml-container { background-color: white; padding: 20px; border-radius: 5px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
                .xml-element { margin: 10px 0; padding: 10px; border-left: 3px solid #4CAF50; background-color: #f9f9f9; }
                .xml-tag { color: #2196F3; font-weight: bold; }
                .xml-attr { color: #666; font-style: italic; margin-left: 10px; }
                .xml-content { color: #333; margin-left: 20px; }
                h1 { color: #333; }
            </style>
        `:``}
</head>
<body>
    <div class="xml-container">
        <h1>XML Data</h1>`,n=(e,r=0)=>{if(e.nodeType===Node.ELEMENT_NODE){let i=e.tagName,a=Array.from(e.attributes).map(e=>`${e.name}="${b(e.value)}"`).join(` `),o=Array.from(e.childNodes).filter(e=>e.nodeType===Node.TEXT_NODE).map(e=>e.textContent.trim()).filter(e=>e).join(` `),s=`&nbsp;`.repeat(r*4);t+=`
        <div class="xml-element">
            <span class="xml-tag">${s}&lt;${b(i)}</span>`,a&&(t+=`<span class="xml-attr"> ${b(a)}</span>`),t+=`<span class="xml-tag">&gt;</span>`,o&&(t+=`<div class="xml-content">${b(o)}</div>`),Array.from(e.childNodes).some(e=>e.nodeType===Node.ELEMENT_NODE)&&Array.from(e.childNodes).forEach(e=>{e.nodeType===Node.ELEMENT_NODE&&n(e,r+1)}),t+=`
            <span class="xml-tag">${s}&lt;/${b(i)}&gt;</span>
        </div>`}};return n(e.documentElement),t+=`
    </div>
</body>
</html>`,t},C=(0,d.useCallback)(()=>{if(m(``),u(``),!e.trim())return;let t=y(e);if(!t.valid)m(t.error||`Invalid XML format`),r.error(t.error||`Invalid XML format`);else try{let e;e=_?x(t.doc):S(t.doc),u(e),r.success(`XML converted to HTML successfully!`)}catch(e){let t=e.message||`Failed to convert XML to HTML`;m(t),r.error(t)}},[e,h,_]);return(0,d.useEffect)(()=>{C()},[C]),(0,f.jsxs)(c,{children:[(0,f.jsx)(s,{children:(0,f.jsxs)(`div`,{className:`space-y-4`,children:[(0,f.jsx)(`h3`,{className:`text-lg font-semibold text-gray-800`,children:`XML Input`}),(0,f.jsx)(i,{label:`XML Code`,value:e,onChange:e=>t(e.target.value),placeholder:`Enter your XML code here...`,rows:15,sample:`<?xml version="1.0" encoding="UTF-8"?>
<catalog>
    <book id="1">
        <title>Introduction to XML</title>
        <author>John Doe</author>
        <price>29.99</price>
        <description>Learn XML basics</description>
    </book>
    <book id="2">
        <title>Advanced XML</title>
        <author>Jane Smith</author>
        <price>39.99</price>
        <description>Master XML techniques</description>
    </book>
</catalog>`,showFileUploadButton:!0,fileUploadAccepts:`.xml`,language:`xml`}),p&&(0,f.jsx)(`div`,{className:`bg-red-50 border border-red-200 p-3 rounded-lg`,children:(0,f.jsx)(`p`,{className:`text-sm text-red-800`,children:p})}),(0,f.jsxs)(`div`,{className:`space-y-2`,children:[(0,f.jsx)(a,{checked:h,onChange:e=>g(e.target.checked),label:`Include CSS Styles`}),(0,f.jsx)(a,{checked:_,onChange:e=>v(e.target.checked),label:`Table Format (uncheck for formatted view)`})]})]})}),(0,f.jsx)(l,{children:(0,f.jsxs)(`div`,{className:`space-y-4`,children:[(0,f.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,f.jsx)(`h3`,{className:`text-lg font-semibold text-gray-800`,children:`HTML Output`}),n&&(0,f.jsx)(o,{onClick:()=>{if(n){let e=window.open();e&&(e.document.write(n),e.document.close())}},className:`px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm`,children:`Preview HTML`})]}),(0,f.jsx)(i,{label:`HTML Code`,value:n,readOnly:!0,placeholder:`HTML output will appear here...`,rows:15,showCopyButton:!0,showDownloadButton:!0,downloadFileName:`output.html`,language:`html`})]})})]})});