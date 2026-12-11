import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";var c=e(t(),1),l=n(),u=`<bookstore>
  <book id="bk101">
    <title>XML Developer's Guide</title>
    <author>Gambardella, Matthew</author>
    <price>44.95</price>
    <available>true</available>
  </book>
  <book id="bk102">
    <title>Midnight Rain</title>
    <author>Ralls, Kim</author>
    <price>5.95</price>
    <available>false</available>
  </book>
</bookstore>`,d=(e=`Root`)=>e.replace(/^[^a-zA-Z]+|[^a-zA-Z0-9]+/g,` `).trim().split(/\s+/).filter(Boolean).map(e=>e.charAt(0).toUpperCase()+e.slice(1)).join(``)||`Root`,f=(e=`field`)=>{let t=d(e);return t.charAt(0).toLowerCase()+t.slice(1)},p=e=>e==null||e===``?`String`:/^(true|false)$/i.test(e)?`Boolean`:/^-?\d+$/.test(e)?`Integer`:/^-?\d+\.\d+$/.test(e)?`Double`:`String`,m=e=>{let t=[...new Set(e)];return t.length===1?t[0]:t.includes(`String`)?`String`:t.includes(`Double`)&&t.includes(`Integer`)?`Double`:t.includes(`Boolean`)&&(t.includes(`Integer`)||t.includes(`Double`))?`String`:t[0]||`String`};s(()=>{let[e,t]=(0,c.useState)(u),[n,s]=(0,c.useState)(``),[h,g]=(0,c.useState)(``),_=(0,c.useMemo)(()=>{if(!e.trim())return{output:``,error:``};try{let t=new DOMParser().parseFromString(e,`application/xml`);if(t.getElementsByTagName(`parsererror`)[0])return{output:``,error:`Invalid XML. Please check the XML structure and try again.`};let n=new Map,r=(e,t=`Root`)=>{let i=d(t||e.tagName),a=n.get(i)||new Map;n.set(i,a),[...e.attributes].forEach(e=>{let t=f(e.name),n=a.get(t)||[];n.push(p(e.value)),a.set(t,n)});let o=[...e.children];if(o.length===0){let t=e.textContent?.trim();if(t){let e=`value`,n=a.get(e)||[];n.push(p(t)),a.set(e,n)}return i}let s=o.reduce((e,t)=>(e[t.tagName]||(e[t.tagName]=[]),e[t.tagName].push(t),e),{});Object.entries(s).forEach(([e,t])=>{let n=f(e),i=r(t[0],e),o=t.length>1?`List<${i}>`:i,s=a.get(n)||[];s.push(o),a.set(n,s)});let c=[...e.childNodes].filter(e=>e.nodeType===Node.TEXT_NODE).map(e=>e.textContent.trim()).join(``);if(c){let e=a.get(`value`)||[];e.push(p(c)),a.set(`value`,e)}return i},i=t.documentElement,a=r(i,i.tagName);return{output:[a,...[...n.keys()].filter(e=>e!==a)].map(e=>{let t=n.get(e);return`${[...t.values()].some(e=>m(e).startsWith(`List<`))?`import java.util.List;

`:``}public class ${e} {\n${[...t.entries()].map(([e,t])=>`    private ${m(t)} ${e};`).join(`
`)}\n}`}).join(`

`),error:``}}catch(e){return{output:``,error:e.message||`Unable to convert XML to Java.`}}},[e]);return(0,c.useEffect)(()=>{s(_.output),g(_.error)},[_]),(0,l.jsxs)(a,{children:[(0,l.jsxs)(i,{children:[(0,l.jsx)(r,{label:`XML Input`,value:e,onChange:e=>t(e.target.value),sample:u,rows:18,language:`text`,placeholder:`Paste XML here...`,showFileUploadButton:!0,fileUploadAccepts:`.xml,.txt`}),h&&(0,l.jsx)(`p`,{className:`mt-3 text-sm text-red-600`,children:h})]}),(0,l.jsx)(o,{children:(0,l.jsx)(r,{label:`Java Output`,value:n,onChange:()=>{},rows:18,language:`java`,readOnly:!0,placeholder:`Generated Java classes will appear here...`,downloadFileName:`xml-models.java`,showFullscreenButton:!0})})]})});