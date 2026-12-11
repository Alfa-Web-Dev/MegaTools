import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{t as c}from"./DataTable-aRVUwSku.js";import{o as l,s as u}from"./samlXmlDom-D3oLiv9k.js";var d=e(t(),1),f=`http://www.w3.org/2000/09/xmldsig#`;function p(e,t,n=f){let r=Array.from(e.getElementsByTagNameNS(n,t));return r.length>0?r:Array.from(e.getElementsByTagName(t))}function m(e,t,n=f){let r=p(e,t,n);return r.length>0?r[0]:null}function h(e,t=48){return!e||e.length<=t?e:`${e.slice(0,t)}…`}function g(e){let t=e.trim();if(!t)return{signatures:[],references:[],error:``};let{document:n,error:r}=l(t);if(r||!n)return{signatures:[],references:[],error:r};let i=p(n,`Signature`);if(i.length===0)return{signatures:[],references:[],error:`No XML Signature (ds:Signature) element found`};let a=[],o=[];return i.forEach((e,t)=>{let n=m(e,`SignedInfo`),r=m(n,`CanonicalizationMethod`)?.getAttribute(`Algorithm`)??``,i=m(n,`SignatureMethod`)?.getAttribute(`Algorithm`)??``,s=u(m(e,`SignatureValue`)),c=m(e,`KeyInfo`),l=c?m(c,`X509Certificate`):null,d=u(l).replace(/\s+/g,``);a.push({index:t+1,canonicalization:h(r,72),signatureMethod:h(i,72),signatureValuePreview:h(s,40),certificatePreview:h(d,32),certificateLength:d.length});let f=n?p(n,`Reference`):[];for(let e of f){let n=p(e,`Transform`).map(e=>e.getAttribute(`Algorithm`)??``).filter(Boolean).join(`; `);o.push({signatureIndex:t+1,uri:e.getAttribute(`URI`)??`(document)`,transforms:h(n,120)||`-`,digestMethod:m(e,`DigestMethod`)?.getAttribute(`Algorithm`)??`-`,digestValue:h(u(m(e,`DigestValue`)),44)})}}),{signatures:a,references:o,error:``}}var _=n(),v=`<saml:Assertion xmlns:saml="urn:oasis:names:tc:SAML:2.0:assertion"
  xmlns:ds="http://www.w3.org/2000/09/xmldsig#"
  ID="_assertion-sig-demo" Version="2.0" IssueInstant="2026-02-01T10:00:00Z">
  <saml:Issuer>https://idp.example.com/metadata</saml:Issuer>
  <ds:Signature>
    <ds:SignedInfo>
      <ds:CanonicalizationMethod Algorithm="http://www.w3.org/2001/10/xml-exc-c14n#"/>
      <ds:SignatureMethod Algorithm="http://www.w3.org/2001/04/xmldsig-more#rsa-sha256"/>
      <ds:Reference URI="#_assertion-sig-demo">
        <ds:Transforms>
          <ds:Transform Algorithm="http://www.w3.org/2000/09/xmldsig#enveloped-signature"/>
          <ds:Transform Algorithm="http://www.w3.org/2001/10/xml-exc-c14n#"/>
        </ds:Transforms>
        <ds:DigestMethod Algorithm="http://www.w3.org/2001/04/xmlenc#sha256"/>
        <ds:DigestValue>Y2hhbmdlLW1lLWRlbW8=</ds:DigestValue>
      </ds:Reference>
    </ds:SignedInfo>
    <ds:SignatureValue>c2lnbmF0dXJlLXZhbHVlLWRlbW8=</ds:SignatureValue>
    <ds:KeyInfo>
      <ds:X509Data>
        <ds:X509Certificate>MIICdemoCERTIFICATEbase64placeholder</ds:X509Certificate>
      </ds:X509Data>
    </ds:KeyInfo>
  </ds:Signature>
  <saml:Subject>
    <saml:NameID>user@example.com</saml:NameID>
  </saml:Subject>
</saml:Assertion>`;function y(){let[e,t]=(0,d.useState)(v),[n,s]=(0,d.useState)({signatures:[],references:[],error:``});(0,d.useEffect)(()=>{let t=setTimeout(()=>{s(g(e))},150);return()=>clearTimeout(t)},[e]);let l=(0,d.useMemo)(()=>[{header:`#`,accessorKey:`index`},{header:`Canonicalization`,accessorKey:`canonicalization`},{header:`Signature method`,accessorKey:`signatureMethod`},{header:`Sig. value (preview)`,accessorKey:`signatureValuePreview`},{header:`X509 (preview)`,accessorKey:`certificatePreview`},{header:`Cert chars`,accessorKey:`certificateLength`}],[]),u=(0,d.useMemo)(()=>[{header:`Sig #`,accessorKey:`signatureIndex`},{header:`Reference URI`,accessorKey:`uri`},{header:`Transforms`,accessorKey:`transforms`},{header:`Digest method`,accessorKey:`digestMethod`},{header:`Digest value`,accessorKey:`digestValue`}],[]),f=n.error?`Inspection error`:e.trim()?n.signatures.length>0?`${n.signatures.length} signature block(s) found`:`No signatures`:`-`;return(0,_.jsxs)(a,{children:[(0,_.jsx)(i,{children:(0,_.jsx)(r,{name:`saml-signature-xml-input`,label:`SAML XML with embedded XML Signature`,language:`xml`,rows:18,value:e,onChange:e=>t(e.target.value),sample:v})}),(0,_.jsxs)(o,{children:[(0,_.jsxs)(`div`,{className:`p-4 bg-slate-50 rounded-lg mb-4`,children:[(0,_.jsx)(`p`,{className:`text-sm text-slate-600`,children:`Status`}),(0,_.jsx)(`p`,{className:`text-lg font-semibold text-slate-900`,children:f}),n.error?(0,_.jsx)(`p`,{className:`text-sm text-red-600 mt-2`,children:n.error}):null]}),n.signatures.length>0?(0,_.jsx)(c,{caption:`Signature blocks`,columns:l,data:n.signatures}):null,n.references.length>0?(0,_.jsx)(c,{caption:`Reference elements`,columns:u,data:n.references}):null]})]})}s(y);