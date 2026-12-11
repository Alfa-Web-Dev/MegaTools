import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Input-Dr9wXVXA.js";import{t as a}from"./Select-XOYaq_7P.js";import{n as o,r as s,t as c}from"./Right-BAFGYpFE.js";import{t as l}from"./RenderTool-CqGg35qI.js";var u=e(t(),1);function d({version:e,namespaceUri:t,operation:n,bodyXml:r,prefix:i=`m`}){let a=t.trim()||`http://www.example.org/service`,o=n.trim()||`Operation`,s=r.trim(),c=i.trim().replace(/[^a-zA-Z0-9_]/g,``)||`m`,l=s?`    <${c}:${o}>\n${f(s,6)}\n    </${c}:${o}>`:`    <${c}:${o}/>`;return e===`1.1`?`<?xml version="1.0" encoding="UTF-8"?>
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:${c}="${a}">
  <soapenv:Header/>
  <soapenv:Body>
${l}
  </soapenv:Body>
</soapenv:Envelope>
`:`<?xml version="1.0" encoding="UTF-8"?>
<soap:Envelope xmlns:soap="http://www.w3.org/2003/05/soap-envelope/" xmlns:${c}="${a}">
  <soap:Header/>
  <soap:Body>
${l}
  </soap:Body>
</soap:Envelope>
`}function f(e,t){let n=` `.repeat(t);return e.split(`
`).map(e=>e.trim()===``?``:`${n}${e}`).join(`
`)}var p=n(),m=`<StockName>MSFT</StockName>
<StockName>GOOG</StockName>`;function h(){let[e,t]=(0,u.useState)(`1.2`),[n,l]=(0,u.useState)(`http://www.example.org/stock`),[f,h]=(0,u.useState)(`GetStockPrice`),[g,_]=(0,u.useState)(`m`),[v,y]=(0,u.useState)(m),[b,x]=(0,u.useState)(``);return(0,u.useEffect)(()=>{x(d({version:e,namespaceUri:n,operation:f,bodyXml:v,prefix:g}))},[v,n,f,g,e]),(0,p.jsxs)(s,{children:[(0,p.jsxs)(o,{children:[(0,p.jsx)(a,{label:`SOAP version`,value:e,onChange:e=>t(e.target.value),options:[{value:`1.2`,label:`SOAP 1.2`},{value:`1.1`,label:`SOAP 1.1`}]}),(0,p.jsx)(i,{label:`Target namespace URI`,value:n,onChange:e=>l(e.target.value)}),(0,p.jsx)(i,{label:`Operation element name`,value:f,onChange:e=>h(e.target.value)}),(0,p.jsx)(i,{label:`Namespace prefix`,value:g,onChange:e=>_(e.target.value)}),(0,p.jsx)(r,{language:`xml`,label:`Inner body XML`,value:v,onChange:e=>y(e.target.value),rows:8,sample:m,placeholder:`Child elements inside the operation wrapper`})]}),(0,p.jsx)(c,{children:(0,p.jsx)(r,{name:`soap-envelope-builder-output`,language:`xml`,label:`SOAP envelope`,value:b,readOnly:!0,rows:18,showCopyButton:!0,downloadFileName:`soap-envelope.xml`})})]})}l(h);