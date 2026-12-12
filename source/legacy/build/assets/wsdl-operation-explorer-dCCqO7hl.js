import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{t as c}from"./DataTable-aRVUwSku.js";import{t as l}from"./wsdlOperationExplorer-UATvo2ff.js";var u=e(t(),1),d=n(),f=`<?xml version="1.0" encoding="UTF-8"?>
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
</definitions>`;function p(){let[e,t]=(0,u.useState)(f),n=(0,u.useMemo)(()=>l(e),[e]),s=(n.services??[]).map((e,t)=>({index:t+1,service:e.service,port:e.port,binding:e.binding,location:e.location}));return(0,d.jsxs)(a,{children:[(0,d.jsx)(i,{children:(0,d.jsx)(r,{label:`WSDL XML`,name:`wsdl-operation-explorer-input`,language:`xml`,value:e,onChange:e=>t(e.target.value),rows:14,sample:f})}),(0,d.jsx)(o,{children:n.error?(0,d.jsx)(`p`,{className:`text-sm text-red-600`,role:`alert`,children:n.error}):(0,d.jsxs)(d.Fragment,{children:[n.summary?(0,d.jsxs)(`div`,{className:`mb-4 rounded-lg bg-primary-50 p-4 text-center`,children:[(0,d.jsx)(`p`,{className:`mb-1 text-sm text-gray-600`,children:n.summary.targetNamespace||`No targetNamespace`}),(0,d.jsx)(`p`,{className:`text-3xl font-bold text-primary-600`,children:n.summary.operationCount}),(0,d.jsxs)(`p`,{className:`text-xs text-gray-500`,children:[`operations · `,n.summary.messageCount,` messages ·`,` `,n.summary.serviceCount,` service ports`]})]}):null,(0,d.jsx)(c,{columns:[{header:`Operation`,accessorKey:`operation`},{header:`Port type`,accessorKey:`portType`},{header:`Input`,accessorKey:`inputMessage`},{header:`Output`,accessorKey:`outputMessage`}],data:n.rows}),s.length>0?(0,d.jsx)(`div`,{className:`mt-4`,children:(0,d.jsx)(c,{columns:[{header:`#`,accessorKey:`index`},{header:`Service`,accessorKey:`service`},{header:`Port`,accessorKey:`port`},{header:`Endpoint`,accessorKey:`location`}],data:s})}):null]})})]})}s(p);