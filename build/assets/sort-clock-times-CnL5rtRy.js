import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./ArrowPathIcon-CsrNgr2b.js";import{t as i}from"./Textarea-D63d2z2u.js";import{t as a}from"./Button-DIFakc1b.js";import{t as o}from"./Select-XOYaq_7P.js";import{n as s,r as c,t as l}from"./Right-BAFGYpFE.js";import{t as u}from"./RenderTool-CqGg35qI.js";import{n as d}from"./useUrlSyncedState-DLqj5Qnw.js";var f=e(t(),1),p=n(),m={inputTimes:{default:``,type:`string`},sortOrder:{default:`ascending`,type:`string`}},h=[{value:`ascending`,label:`Ascending (Earliest to Latest)`},{value:`descending`,label:`Descending (Latest to Earliest)`}],g=[{input:`14:30:45
09:15:30
16:45:12
11:58:59`,label:`Mixed Times`},{input:`08:00:00
12:00:00
18:00:00
22:00:00`,label:`Even Hours`},{input:`23:59:59
00:00:00
12:00:00
06:30:00`,label:`Edge Cases`},{input:`14:30:45
14:30:45
14:30:45`,label:`Duplicate Times`},{input:`09:15:30
14:30:45
16:45:12`,label:`Already Sorted`},{input:`16:45:12
14:30:45
09:15:30`,label:`Reverse Sorted`}];u(()=>{let{state:e,setField:t,reset:n}=d(m),{inputTimes:u,sortOrder:_}=e,[v,y]=(0,f.useState)(``),[b,x]=(0,f.useState)(``),S=e=>{if(!e.trim())return null;let t=e.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/);if(t){let n=parseInt(t[1]),r=parseInt(t[2]),i=t[3]?parseInt(t[3]):0;if(n>=0&&n<=23&&r>=0&&r<=59&&i>=0&&i<=59)return{hours:n,minutes:r,seconds:i,original:e}}return null},C=e=>e.hours*3600+e.minutes*60+e.seconds,w=e=>`${e.hours.toString().padStart(2,`0`)}:${e.minutes.toString().padStart(2,`0`)}:${e.seconds.toString().padStart(2,`0`)}`;return(0,f.useEffect)(()=>{if(!u.trim()){x(``),y(``);return}let e=u.trim().split(`
`).filter(e=>e.trim()),t=[],n=[];if(e.forEach((e,r)=>{let i=S(e.trim());i?t.push(i):n.push(`Line ${r+1}: Invalid time format`)}),n.length>0){x(n.join(`
`)),y(``);return}if(t.length===0){x(`No valid times found`),y(``);return}x(``);let r=[...t].sort((e,t)=>{let n=C(e),r=C(t);return _===`ascending`?n-r:r-n}),i=`Original Times (${t.length}):\n`;if(t.forEach((e,t)=>{i+=`${t+1}. ${e.original}\n`}),i+=`\nSorted Times (${_}):\n`,r.forEach((e,t)=>{i+=`${t+1}. ${e.original}\n`}),i+=`
Sorting Analysis:
`,i+=`- Total Times: ${t.length}\n`,i+=`- Sort Order: ${h.find(e=>e.value===_)?.label}\n`,i+=`- Earliest Time: ${w(r[0])}\n`,i+=`- Latest Time: ${w(r[r.length-1])}\n`,r.length>1){let e=[];for(let t=1;t<r.length;t++){let n=C(r[t-1]),i=C(r[t]);e.push(Math.abs(i-n))}let t=e.reduce((e,t)=>e+t,0)/e.length;i+=`
Time Differences:
`,i+=`- Total Span: ${Math.abs(C(r[r.length-1])-C(r[0]))} seconds\n`,i+=`- Average Gap: ${t.toFixed(1)} seconds\n`,i+=`- Average Gap: ${(t/60).toFixed(1)} minutes\n`}let a=[],o=new Set;t.forEach(e=>{let t=w(e);o.has(t)?a.push(t):o.add(t)}),a.length>0&&(i+=`
Duplicate Times Found:
`,a.forEach(e=>{i+=`- ${e}\n`})),y(i)},[u,_]),(0,p.jsxs)(c,{children:[(0,p.jsxs)(s,{children:[(0,p.jsx)(i,{label:`Input Times (one per line)`,value:u,onChange:e=>t(`inputTimes`,e.target.value),placeholder:`14:30:45
09:15:30
16:45:12`,rows:6}),(0,p.jsx)(o,{label:`Sort Order`,value:_,onChange:e=>t(`sortOrder`,e.target.value),options:h}),(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`p`,{className:`mb-1 text-sm font-semibold text-gray-700`,children:`Quick Examples`}),(0,p.jsx)(`div`,{className:`grid grid-cols-1 gap-1`,children:g.map((e,n)=>(0,p.jsx)(a,{variant:`ghost`,size:`sm`,onClick:()=>t(`inputTimes`,e.input),fullWidth:!0,children:e.label},n))})]}),(0,p.jsx)(a,{type:`button`,variant:`outline`,icon:r,onClick:n,fullWidth:!0,children:`Reset`})]}),(0,p.jsx)(l,{children:b?(0,p.jsxs)(`div`,{className:`p-4 border border-red-200 rounded bg-red-50`,children:[(0,p.jsx)(`p`,{className:`font-medium text-red-800`,children:`Error`}),(0,p.jsx)(`p`,{className:`text-red-700 whitespace-pre-wrap`,children:b})]}):v?(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)(`div`,{className:`p-4 bg-blue-50 rounded-lg text-center`,children:[(0,p.jsx)(`p`,{className:`text-sm text-gray-600 mb-1`,children:`Sorted Result`}),(0,p.jsx)(`p`,{className:`text-2xl font-bold text-primary-600`,children:(()=>{if(!v)return`---`;let e=v.split(`
`);for(let t of e)if(t.startsWith(`- Earliest Time:`))return`${t.replace(`- Earliest Time: `,``)} → ${e.find(e=>e.startsWith(`- Latest Time:`))?.replace(`- Latest Time: `,``)}`;let t=v.split(`Sorted Times`)[1];if(t){let e=t.split(`
`)[1];if(e)return e.replace(/^\d+\.\s*/,``)}return e[0]})()})]}),(0,p.jsx)(i,{label:`Full Breakdown`,value:v,readOnly:!0,rows:10,showCopyButton:!0})]}):(0,p.jsx)(`div`,{className:`p-4 text-center text-gray-500 rounded bg-gray-50`,children:`Enter times to sort`})})]})});