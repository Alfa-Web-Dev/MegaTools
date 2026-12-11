import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{t as c}from"./DataTable-aRVUwSku.js";import{a as l,n as u,o as d,s as f}from"./samlXmlDom-D3oLiv9k.js";import{i as p,r as m}from"./samlBindingCodec-CiB4tKcJ.js";var h=e(t(),1),g=`urn:oasis:names:tc:SAML:2.0:protocol`,_=`urn:oasis:names:tc:SAML:2.0:assertion`;function v(e){let{xml:t,method:n,error:r}=m(e);if(r||!t)return{xml:t,method:n,summary:{},error:r};let{document:i,error:a}=d(t);if(a||!i)return{xml:t,method:n,summary:{},error:a};let o=i.documentElement,s=o?.localName??o?.tagName??``,c=l(o,`Response`,g)??(s===`Response`?o:null),p=l(o,`Issuer`,g)??l(o,`Issuer`,_)??l(o,`Issuer`),h=l(o,`Status`,g),v=h?l(h,`StatusCode`,g):null,y=h?l(h,`StatusMessage`,g):null,b=l(o,`Assertion`,_)??l(o,`Assertion`),x={messageType:s||`Unknown`,id:o?.getAttribute(`ID`)??c?.getAttribute(`ID`)??``,version:o?.getAttribute(`Version`)??``,issueInstant:o?.getAttribute(`IssueInstant`)??``,destination:o?.getAttribute(`Destination`)??``,inResponseTo:o?.getAttribute(`InResponseTo`)??``,responseIssuer:f(p),statusCode:v?.getAttribute(`Value`)??``,statusMessage:f(y)};if(b){let e=l(b,`Issuer`,_),t=l(b,`Subject`,_),n=t?l(t,`NameID`,_):null,r=l(b,`Conditions`,_),i=u(b,`Audience`,_).map(f).filter(Boolean);x.assertionId=b.getAttribute(`ID`)??``,x.assertionIssuer=f(e),x.subjectNameId=f(n),x.nameIdFormat=n?.getAttribute(`Format`)??``,x.notBefore=r?.getAttribute(`NotBefore`)??``,x.notOnOrAfter=r?.getAttribute(`NotOnOrAfter`)??``,i.length>0&&(x.audience=i.join(`, `));let a=u(b,`Attribute`,_).length;a>0&&(x.attributeCount=String(a))}return Object.keys(x).forEach(e=>{x[e]===``&&delete x[e]}),{xml:t,method:n,summary:x,error:``}}var y=n(),b=p(`<samlp:Response xmlns:samlp="urn:oasis:names:tc:SAML:2.0:protocol"
  xmlns:saml="urn:oasis:names:tc:SAML:2.0:assertion"
  ID="_response-demo" Version="2.0" IssueInstant="2026-03-01T12:05:00Z"
  Destination="https://app.example.com/acs"
  InResponseTo="_authn-req-1">
  <saml:Issuer>https://idp.example.com/metadata</saml:Issuer>
  <samlp:Status>
    <samlp:StatusCode Value="urn:oasis:names:tc:SAML:2.0:status:Success"/>
  </samlp:Status>
  <saml:Assertion ID="_assertion-1" Version="2.0" IssueInstant="2026-03-01T12:05:00Z">
    <saml:Issuer>https://idp.example.com/metadata</saml:Issuer>
    <saml:Subject>
      <saml:NameID Format="urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress">
        user@example.com
      </saml:NameID>
    </saml:Subject>
    <saml:Conditions NotBefore="2026-03-01T12:00:00Z" NotOnOrAfter="2026-03-01T13:00:00Z">
      <saml:AudienceRestriction>
        <saml:Audience>https://app.example.com/metadata</saml:Audience>
      </saml:AudienceRestriction>
    </saml:Conditions>
    <saml:AttributeStatement>
      <saml:Attribute Name="department">
        <saml:AttributeValue>Engineering</saml:AttributeValue>
      </saml:Attribute>
    </saml:AttributeStatement>
  </saml:Assertion>
</samlp:Response>`).encoded;function x(){let[e,t]=(0,h.useState)(b),[n,s]=(0,h.useState)({xml:``,method:``,summary:{},error:``});(0,h.useEffect)(()=>{let t=setTimeout(()=>{s(v(e))},150);return()=>clearTimeout(t)},[e]);let l=(0,h.useMemo)(()=>Object.entries(n.summary).map(([e,t])=>({field:e,value:t})),[n.summary]),u=n.error?`Decode error`:e.trim()?n.xml?`SAML response decoded`:`Waiting for input`:`-`;return(0,y.jsxs)(a,{children:[(0,y.jsxs)(i,{children:[(0,y.jsx)(r,{name:`saml-response-encoded`,label:`SAMLResponse (Base64, URL-safe OK)`,language:`text`,rows:8,value:e,onChange:e=>t(e.target.value),sample:b}),n.method?(0,y.jsxs)(`p`,{className:`text-sm text-slate-600 mt-2`,children:[`Detected encoding: `,n.method]}):null]}),(0,y.jsxs)(o,{children:[(0,y.jsxs)(`div`,{className:`p-4 bg-slate-50 rounded-lg mb-4`,children:[(0,y.jsx)(`p`,{className:`text-sm text-slate-600`,children:`Status`}),(0,y.jsx)(`p`,{className:`text-lg font-semibold text-slate-900`,children:u}),n.error?(0,y.jsx)(`p`,{className:`text-sm text-red-600 mt-2`,children:n.error}):null]}),l.length>0?(0,y.jsx)(c,{caption:`Response summary`,columns:[{header:`Field`,accessorKey:`field`},{header:`Value`,accessorKey:`value`}],data:l}):null,(0,y.jsx)(r,{name:`saml-response-decoded-xml`,label:`Decoded XML`,language:`xml`,rows:16,readOnly:!0,value:n.xml})]})]})}s(x);