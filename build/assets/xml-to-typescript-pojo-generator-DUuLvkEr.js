import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./ArrowPathIcon-CsrNgr2b.js";import{t as i}from"./Textarea-D63d2z2u.js";import{t as a}from"./Button-DIFakc1b.js";import{t as o}from"./Input-Dr9wXVXA.js";import{n as s,r as c,t as l}from"./Right-BAFGYpFE.js";import{t as u}from"./RenderTool-CqGg35qI.js";import{n as d}from"./useUrlSyncedState-DLqj5Qnw.js";import{t as f}from"./XMLParser-CAcsqrRq.js";import{t as p}from"./src-DxuGmGXl.js";var m=e(t(),1),h=e(p(),1),g=n(),_=`<?xml version="1.0" encoding="UTF-8"?>
<bookstore>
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
</bookstore>`,v={ignoreAttributes:!1,attributeNamePrefix:`@_`,textNodeName:`#text`,parseAttributeValue:!0,parseTagValue:!0,trimValues:!0},y=e=>{let t=String(e).trim().replace(/[^a-zA-Z0-9_]/g,``);return t?/^[A-Za-z_]/.test(t)?t:`Type${t}`:`RootObject`},b=e=>typeof e==`object`&&!!e&&!Array.isArray(e),x=e=>{let t=new f(v).parse(e.trim());t&&typeof t==`object`&&`?xml`in t&&delete t[`?xml`];let n=Object.keys(t||{});return n.length===1?t[n[0]]:t},S=e=>Array.isArray(e)||b(e)?e:{value:e},C={rootName:{default:`Bookstore`,type:`string`}};function w(){let{state:e,setField:t,reset:n}=d(C),{rootName:u}=e,[f,p]=(0,m.useState)(_),v=(0,m.useMemo)(()=>{let e=f.trim();if(!e)return{error:``,typescript:``};try{let t=x(e);if(t==null)return{error:`Parsed XML is empty.`,typescript:``};let n=y(u),r=S(t);return{error:``,typescript:(0,h.default)(r,{rootName:n}).join(`

`)}}catch(e){return{error:e instanceof Error?e.message:`Invalid XML input.`,typescript:``}}},[f,u]);return(0,g.jsxs)(c,{children:[(0,g.jsxs)(s,{children:[(0,g.jsx)(o,{id:`xml-ts-root-name`,label:`Root interface name`,value:u,onChange:e=>t(`rootName`,e.target.value),placeholder:`Bookstore`}),(0,g.jsx)(i,{label:`XML input`,value:f,onChange:e=>p(e.target.value),language:`xml`,rows:18,sample:_,showFileUploadButton:!0,fileUploadAccepts:`.xml,.txt,application/xml,text/xml`,downloadFileName:`input.xml`}),(0,g.jsx)(a,{type:`button`,variant:`secondary`,icon:r,onClick:n,fullWidth:!0,children:`Reset`})]}),(0,g.jsx)(l,{children:(0,g.jsx)(i,{name:`xml-ts-pojo-output`,label:`TypeScript output`,value:v.error?`Error: ${v.error}`:v.typescript,language:`typescript`,readOnly:!0,rows:22,showClearButton:!1,showDownloadButton:!v.error&&!!v.typescript,downloadFileName:`types.ts`})})]})}u(w);