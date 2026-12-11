import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Input-Dr9wXVXA.js";import{t as a}from"./Select-XOYaq_7P.js";import{n as o,r as s,t as c}from"./Right-BAFGYpFE.js";import{t as l}from"./RenderTool-CqGg35qI.js";import{t as u}from"./wsdlOperationExplorer-UATvo2ff.js";var d=e(t(),1);function f(e){return String(e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}function p(e){if(!e)return``;let t=String(e).split(`:`);return t[t.length-1]}function m(e,t){let n=p(e),r=t.find(t=>t.name===n||t.name===e);if(!r||r.parts.length===0)return null;let i=r.parts[0];return p(i.element||i.type)||null}function h(e,t=``){let n=u(e);if(n.error)return{error:n.error,soap:``,operations:[],soapAction:``,endpoint:``,operation:``};let r=n.rows.map(e=>e.operation).filter(Boolean),i=t||r[0]||``;if(!i)return{error:`No SOAP operations were found in this WSDL.`,soap:``,operations:r,soapAction:``,endpoint:``,operation:``};let a=n.rows.find(e=>e.operation===i),o=(n.bindings??[]).find(e=>e.name===i),s=n.services?.[0]?.location??``,c=n.summary?.targetNamespace??`http://example.com/service`,l=m(a?.inputMessage??``,n.messages??[])??i,d=o?.soapAction??``;return{error:null,soap:`<?xml version="1.0" encoding="UTF-8"?>
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:tns="${f(c)}">
  <soapenv:Header/>
  <soapenv:Body>
    <tns:${f(l)}>
      <!-- Replace with fields from your XSD or sample payload -->
    </tns:${f(l)}>
  </soapenv:Body>
</soapenv:Envelope>`,operations:r,soapAction:d,endpoint:s,operation:i,targetNamespace:c,inputMessage:a?.inputMessage??``}}var g=n(),_=`<?xml version="1.0" encoding="UTF-8"?>
<definitions xmlns="http://schemas.xmlsoap.org/wsdl/"
  xmlns:soap="http://schemas.xmlsoap.org/wsdl/soap/"
  targetNamespace="http://example.com/stock">
  <message name="GetPriceRequest">
    <part name="body" element="GetPrice"/>
  </message>
  <message name="GetPriceResponse">
    <part name="body" element="Price"/>
  </message>
  <portType name="StockPortType">
    <operation name="GetPrice">
      <input message="GetPriceRequest"/>
      <output message="GetPriceResponse"/>
    </operation>
  </portType>
  <binding name="StockBinding" type="tns:StockPortType">
    <soap:binding transport="http://schemas.xmlsoap.org/soap/http" style="document"/>
    <operation name="GetPrice">
      <soap:operation soapAction="http://example.com/GetPrice"/>
    </operation>
  </binding>
  <service name="StockService">
    <port name="StockPort" binding="tns:StockBinding">
      <soap:address location="https://example.com/stock"/>
    </port>
  </service>
</definitions>`;function v(){let[e,t]=(0,d.useState)(_),[n,l]=(0,d.useState)(``),u=(0,d.useMemo)(()=>h(e,n),[e,n]);(0,d.useEffect)(()=>{!n&&u.operations.length>0&&l(u.operations[0])},[n,u.operations]);let f=u.operations.map(e=>({value:e,label:e}));return(0,g.jsxs)(s,{children:[(0,g.jsxs)(o,{children:[(0,g.jsx)(r,{label:`WSDL XML`,name:`wsdl-to-sample-soap-input`,language:`xml`,value:e,onChange:e=>t(e.target.value),rows:14,sample:_}),f.length>0?(0,g.jsx)(a,{label:`Operation`,value:n||u.operations[0]||``,onChange:e=>l(e.target.value),options:f}):null]}),(0,g.jsx)(c,{children:u.error?(0,g.jsx)(`p`,{className:`text-sm text-red-600`,role:`alert`,children:u.error}):(0,g.jsxs)(g.Fragment,{children:[(0,g.jsxs)(`div`,{className:`mb-4 rounded-lg bg-primary-50 p-4 text-center`,children:[(0,g.jsx)(`p`,{className:`mb-1 text-sm text-gray-600`,children:`SOAP body element`}),(0,g.jsx)(`p`,{className:`text-3xl font-bold text-primary-600`,children:u.operation}),(0,g.jsx)(`p`,{className:`mt-1 text-xs text-gray-500`,children:u.soapAction?`soapAction: ${u.soapAction}`:`No soapAction in binding`})]}),u.endpoint?(0,g.jsx)(i,{id:`wsdl-sample-endpoint`,label:`Service endpoint (from WSDL)`,value:u.endpoint,readOnly:!0}):null,(0,g.jsx)(r,{name:`wsdl-to-sample-soap-output`,label:`Sample SOAP envelope`,language:`xml`,value:u.soap,readOnly:!0,rows:16,showCopyButton:!0,downloadFileName:`sample-soap-request.xml`})]})})]})}l(v);