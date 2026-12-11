import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{t as c}from"./DataTable-aRVUwSku.js";var l=e(t(),1),u=`http://schemas.xmlsoap.org/soap/envelope/`,d=`http://www.w3.org/2003/05/soap-envelope/`;function f(e){let t=e.trim();if(!t)return{error:``,version:``,code:``,reason:``,actor:``,role:``,detail:``};let n=new DOMParser().parseFromString(t,`text/xml`);if(n.querySelector(`parsererror`))return{error:`Invalid XML. Fix syntax and try again.`,version:``,code:``,reason:``,actor:``,role:``,detail:``};let r=n.getElementsByTagNameNS(d,`Fault`)[0]??n.getElementsByTagNameNS(u,`Fault`)[0]??n.querySelector(`Fault`);if(!r)return{error:`No SOAP Fault element found in this document.`,version:p(n),code:``,reason:``,actor:``,role:``,detail:``};let i=p(n),a=m(r.getElementsByTagNameNS(d,`Code`)[0]??r.querySelector(`faultcode, Code`))||h(r,i),o=m(r.getElementsByTagNameNS(d,`Reason`)[0]??r.querySelector(`faultstring, Reason`))||g(r,i),s=m(r.querySelector(`faultactor`))||m(r.getElementsByTagNameNS(d,`Node`)[0]),c=m(r.getElementsByTagNameNS(d,`Role`)[0]),l=r.getElementsByTagNameNS(d,`Detail`)[0]??r.querySelector(`detail, Detail`),f=l?new XMLSerializer().serializeToString(l).trim():``;return{error:``,version:i,code:a.trim(),reason:o.trim(),actor:s.trim(),role:c.trim(),detail:f}}function p(e){return e.documentElement?.namespaceURI===d?`SOAP 1.2`:e.documentElement?.namespaceURI===u?`SOAP 1.1`:e.getElementsByTagNameNS(d,`Envelope`).length?`SOAP 1.2`:e.getElementsByTagNameNS(u,`Envelope`).length?`SOAP 1.1`:`Unknown`}function m(e){return e?.textContent?.trim()??``}function h(e,t){return m(t===`SOAP 1.2`?e.querySelector(`Code Value, Value`):e.querySelector(`faultcode`))}function g(e,t){return m(t===`SOAP 1.2`?e.querySelector(`Reason Text, Text`):e.querySelector(`faultstring`))}var _=n(),v=`<?xml version="1.0"?>
<soap:Envelope xmlns:soap="http://www.w3.org/2003/05/soap-envelope/">
  <soap:Body>
    <soap:Fault>
      <soap:Code>
        <soap:Value>soap:Sender</soap:Value>
        <soap:Subcode>
          <soap:Value>InvalidSymbol</soap:Value>
        </soap:Subcode>
      </soap:Code>
      <soap:Reason>
        <soap:Text xml:lang="en">Unknown stock ticker</soap:Text>
      </soap:Reason>
      <soap:Node>http://stock.example.com/node</soap:Node>
      <soap:Role>ultimateReceiver</soap:Role>
      <soap:Detail>
        <err:Problem xmlns:err="http://example.org/errors">Ticker not listed</err:Problem>
      </soap:Detail>
    </soap:Fault>
  </soap:Body>
</soap:Envelope>`;function y(){let[e,t]=(0,l.useState)(v),[n,s]=(0,l.useState)(f(v));(0,l.useEffect)(()=>{let t=setTimeout(()=>{s(f(e))},120);return()=>clearTimeout(t)},[e]);let u=(0,l.useMemo)(()=>n.error?[]:[{field:`SOAP version`,value:n.version||`-`},{field:`Fault code`,value:n.code||`-`},{field:`Reason`,value:n.reason||`-`},{field:`Actor / Node`,value:n.actor||`-`},{field:`Role`,value:n.role||`-`}],[n]);return(0,_.jsxs)(a,{children:[(0,_.jsx)(i,{children:(0,_.jsx)(r,{language:`xml`,label:`SOAP fault XML`,value:e,onChange:e=>t(e.target.value),rows:14,sample:v,showFileUploadButton:!0,downloadFileName:`soap-fault.xml`})}),(0,_.jsxs)(o,{children:[n.error?(0,_.jsx)(`p`,{className:`text-red-600 text-sm`,children:n.error}):(0,_.jsx)(c,{caption:`Parsed fault fields`,columns:[{header:`Field`,accessorKey:`field`},{header:`Value`,accessorKey:`value`}],data:u}),n.detail&&!n.error&&(0,_.jsx)(r,{name:`soap-fault-parser-detail`,language:`xml`,label:`Detail payload`,value:n.detail,readOnly:!0,rows:8,showCopyButton:!0})]})]})}s(y);