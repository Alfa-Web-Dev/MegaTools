import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{t as c}from"./DataTable-aRVUwSku.js";var l=e(t(),1);function u(e,t){return(e?.getElementsByTagName(t)?.[0])?.textContent?.trim()??``}function d(e,t){let n=[],r=e.getElementsByTagName(t);for(let e=0;e<r.length;e+=1){let t=r[e];n.push({domain:u(t,`domain`),result:u(t,`result`),selector:u(t,`selector`)})}return n}function f(e=``){let t=e.trim();if(!t)return{error:`Paste DMARC aggregate report XML`,rows:[],meta:null};let n;try{n=new DOMParser().parseFromString(t,`application/xml`)}catch{return{error:`Could not parse XML`,rows:[],meta:null}}if(n.getElementsByTagName(`parsererror`)[0])return{error:`Invalid XML document`,rows:[],meta:null};let r=n.getElementsByTagName(`report_metadata`)[0],i=n.getElementsByTagName(`policy_published`)[0],a=n.getElementsByTagName(`record`),o={orgName:u(r,`org_name`),email:u(r,`email`),reportId:u(r,`report_id`),dateRangeBegin:u(r,`date_range_begin`)||u(r?.getElementsByTagName(`date_range`)[0],`begin`),dateRangeEnd:u(r,`date_range_end`)||u(r?.getElementsByTagName(`date_range`)[0],`end`),domain:u(i,`domain`),policy:u(i,`p`),subdomainPolicy:u(i,`sp`),percentage:u(i,`pct`)},s=[];for(let e=0;e<a.length;e+=1){let t=a[e],n=t.getElementsByTagName(`row`)[0],r=t.getElementsByTagName(`identifiers`)[0],i=t.getElementsByTagName(`policy_evaluated`)[0],o=t.getElementsByTagName(`auth_results`)[0];s.push({sourceIp:u(n,`source_ip`),count:u(n,`count`),disposition:u(i,`disposition`),dkim:u(i,`dkim`),spf:u(i,`spf`),headerFrom:u(r,`header_from`),dkimResults:o?d(o,`dkim`):[],spfResults:o?d(o,`spf`):[]})}return{error:null,meta:o,rows:s,totals:s.reduce((e,t)=>{let n=Number(t.count)||0;return e.messages+=n,t.dkim===`pass`&&(e.dkimPass+=n),t.spf===`pass`&&(e.spfPass+=n),e},{messages:0,dkimPass:0,spfPass:0}),recordCount:s.length}}var p=n(),m=`<?xml version="1.0"?>
<feedback>
  <report_metadata>
    <org_name>Example Corp</org_name>
    <email>dmarc@example.com</email>
    <report_id>12345</report_id>
    <date_range>
      <begin>1704067200</begin>
      <end>1704153600</end>
    </date_range>
  </report_metadata>
  <policy_published>
    <domain>example.com</domain>
    <p>none</p>
    <sp>none</sp>
    <pct>100</pct>
  </policy_published>
  <record>
    <row>
      <source_ip>192.0.2.1</source_ip>
      <count>10</count>
    </row>
    <identifiers>
      <header_from>example.com</header_from>
    </identifiers>
    <policy_evaluated>
      <disposition>none</disposition>
      <dkim>pass</dkim>
      <spf>pass</spf>
    </policy_evaluated>
  </record>
</feedback>`;function h(){let[e,t]=(0,l.useState)(m),n=(0,l.useMemo)(()=>f(e),[e]),s=n.rows.map((e,t)=>({id:t,sourceIp:e.sourceIp,count:e.count,headerFrom:e.headerFrom,dkim:e.dkim,spf:e.spf,disposition:e.disposition}));return(0,p.jsxs)(a,{children:[(0,p.jsx)(i,{children:(0,p.jsx)(r,{name:`dmarc-report-xml-parser-input`,label:`DMARC aggregate report XML`,language:`xml`,rows:14,value:e,onChange:e=>t(e.target.value),sample:m})}),(0,p.jsxs)(o,{children:[n.error?(0,p.jsx)(`div`,{className:`p-4 bg-red-50 text-red-700 rounded-lg mb-4`,children:n.error}):(0,p.jsxs)(`div`,{className:`p-4 bg-primary-50 rounded-lg text-center mb-4`,children:[(0,p.jsx)(`p`,{className:`text-sm text-gray-600 mb-1`,children:`Messages in report`}),(0,p.jsx)(`p`,{className:`text-3xl font-bold text-primary-600`,children:n.totals.messages}),(0,p.jsxs)(`p`,{className:`text-xs text-gray-500 mt-1`,children:[`DKIM pass: `,n.totals.dkimPass,` · SPF pass:`,` `,n.totals.spfPass]})]}),n.meta&&(0,p.jsx)(r,{name:`dmarc-report-xml-parser-meta`,label:`Report metadata`,language:`text`,rows:6,readOnly:!0,showCopyButton:!0,value:[`Organization: ${n.meta.orgName}`,`Domain: ${n.meta.domain}`,`Policy: ${n.meta.policy}`,`Report ID: ${n.meta.reportId}`,`Records: ${n.recordCount}`].join(`
`)}),s.length>0&&(0,p.jsx)(c,{columns:[{header:`Source IP`,accessorKey:`sourceIp`},{header:`Count`,accessorKey:`count`},{header:`Header From`,accessorKey:`headerFrom`},{header:`DKIM`,accessorKey:`dkim`},{header:`SPF`,accessorKey:`spf`}],data:s})]})]})}s(h);