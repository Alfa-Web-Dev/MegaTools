import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Checkbox-DdoanHl1.js";import{n as a,r as o,t as s}from"./Right-BAFGYpFE.js";import{t as c}from"./RenderTool-CqGg35qI.js";import{t as l}from"./XMLParser-CAcsqrRq.js";var u=e(t(),1),d=n(),f=`<?xml version="1.0" encoding="UTF-8"?>
<definitions xmlns="http://schemas.xmlsoap.org/wsdl/"
  xmlns:xsd="http://www.w3.org/2001/XMLSchema"
  targetNamespace="http://example.com/stock">
  <types>
    <xsd:schema targetNamespace="http://example.com/stock">
      <xsd:element name="GetPrice">
        <xsd:complexType>
          <xsd:sequence>
            <xsd:element name="symbol" type="xsd:string"/>
          </xsd:sequence>
        </xsd:complexType>
      </xsd:element>
    </xsd:schema>
  </types>
  <message name="GetPriceRequest">
    <part name="body" element="GetPrice"/>
  </message>
  <portType name="StockPortType">
    <operation name="GetPrice">
      <input message="GetPriceRequest"/>
    </operation>
  </portType>
</definitions>`,p={ignoreAttributes:!1,attributeNamePrefix:`@_`,textNodeName:`#text`,parseAttributeValue:!0,parseTrueNumberOnly:!1,trimValues:!0};function m(){let[e,t]=(0,u.useState)(``),[n,c]=(0,u.useState)(!0),m=(0,u.useMemo)(()=>{if(!e.trim())return``;try{let t=new l(p).parse(e.trim());return t&&typeof t==`object`&&`?xml`in t&&delete t[`?xml`],n&&t&&typeof t==`object`&&(t=h(t)),JSON.stringify(t,null,2)}catch(e){return`Error: ${e instanceof Error?e.message:`Invalid WSDL or XML.`}`}},[e,n]);return(0,d.jsxs)(o,{children:[(0,d.jsxs)(a,{children:[(0,d.jsx)(`div`,{className:`mb-4 flex flex-col gap-3`,children:(0,d.jsx)(i,{label:`Unwrap SOAP Envelope when root is an Envelope (keeps inner payload)`,isChecked:n,onChange:()=>c(!n)})}),(0,d.jsx)(r,{label:`WSDL / XML input`,value:e,onChange:e=>t(e.target.value),language:`xml`,rows:20,sample:f,downloadFileName:`service.wsdl`,showFileUploadButton:!0,fileUploadAccepts:`.wsdl,.xml,.txt`})]}),(0,d.jsx)(s,{children:(0,d.jsx)(r,{label:`JSON output`,name:`wsdl-to-json-output`,value:m,language:`json`,readOnly:!0,rows:22,showClearButton:!1,showDownloadButton:!!m&&!m.startsWith(`Error:`),downloadFileName:`wsdl-structure.json`})})]})}function h(e){let t=Object.keys(e);if(t.length!==1)return e;let n=e[t[0]];if(!n||typeof n!=`object`||Array.isArray(n))return e;let r=Object.keys(n).find(e=>e===`soap:Body`||e===`Body`||e.toLowerCase().endsWith(`:body`));if(!r)return e;let i=n[r];return!i||typeof i!=`object`||Array.isArray(i)?e:i}c(m);