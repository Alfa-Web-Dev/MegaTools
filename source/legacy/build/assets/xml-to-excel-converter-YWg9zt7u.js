import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./react-toastify.esm-DkPqw72L.js";import{t as i}from"./Textarea-D63d2z2u.js";import{t as a}from"./Button-DIFakc1b.js";import{t as o}from"./Input-Dr9wXVXA.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{n as c,r as l}from"./xlsx-C1lBUHZl.js";var u=e(t(),1),d=n();s(()=>{let[e,t]=(0,u.useState)(``),[n,s]=(0,u.useState)(`converted_data.xlsx`),f=e=>{try{let t=new DOMParser().parseFromString(e,`text/xml`);if(t.querySelector(`parsererror`))throw Error(`Invalid XML format. Please check your XML syntax.`);let n=(e,t=``)=>{let r=[],i=Array.from(e.children);if(i.length===0){let n=e.textContent?.trim();n&&r.push({path:t||e.tagName,value:n})}else i.forEach(e=>{let i=t?`${t}.${e.tagName}`:e.tagName,a=n(e,i);r.push(...a)});return r},r=t.documentElement,i=n(r);if(i.length===0)throw Error(`No data found in XML. Please provide valid XML with content.`);let a=new Map;i.forEach(e=>{a.has(e.path)||a.set(e.path,[]),a.get(e.path).push(e.value)});let o=Array.from(a.keys()),s=Math.max(...Array.from(a.values()).map(e=>e.length),1),c=[];for(let e=0;e<s;e++){let t=o.map(t=>{let n=a.get(t);return n&&n[e]!==void 0?n[e]:``});c.push(t)}return[o,...c]}catch(e){throw e}};return(0,d.jsxs)(`div`,{className:`w-full max-w-3xl mx-auto`,children:[(0,d.jsx)(i,{language:`xml`,label:`XML Input`,value:e,onChange:e=>t(e.target.value),showDownloadButton:!1,showCopyButton:!1,showFileUploadButton:!0,className:`mb-4`,placeholder:`Paste your XML data here...`,sample:`<?xml version="1.0" encoding="UTF-8"?>
<users>
    <user>
        <id>1</id>
        <name>John Doe</name>
        <email>john.doe@example.com</email>
        <age>30</age>
        <city>New York</city>
    </user>
    <user>
        <id>2</id>
        <name>Jane Smith</name>
        <email>jane.smith@example.com</email>
        <age>25</age>
        <city>Los Angeles</city>
    </user>
    <user>
        <id>3</id>
        <name>Bob Johnson</name>
        <email>bob.johnson@example.com</email>
        <age>35</age>
        <city>Chicago</city>
    </user>
</users>`}),(0,d.jsx)(o,{label:`Output File Name`,value:n,onChange:e=>s(e.target.value),className:`mb-4`}),(0,d.jsx)(a,{onClick:()=>{if(!e.trim())r.error(`Please enter XML data`);else try{let t=f(e),i=c.aoa_to_sheet(t),a=c.book_new();c.book_append_sheet(a,i,`Sheet1`),l(a,n),r.success(`XML successfully converted to Excel!`)}catch(e){r.error(`Error converting XML to Excel: `+e.message)}},children:`Convert and Download Excel`})]})});