import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./ArrowPathIcon-CsrNgr2b.js";import{t as i}from"./Textarea-D63d2z2u.js";import{t as a}from"./Button-DIFakc1b.js";import{t as o}from"./Select-XOYaq_7P.js";import{n as s,r as c,t as l}from"./Right-BAFGYpFE.js";import{t as u}from"./RenderTool-CqGg35qI.js";import{n as d}from"./useUrlSyncedState-DLqj5Qnw.js";var f=e(t(),1),p=n(),m={inputDates:{default:``,type:`string`},sortOrder:{default:`ascending`,type:`string`}},h=[{value:`ascending`,label:`Ascending (Earliest to Latest)`},{value:`descending`,label:`Descending (Latest to Earliest)`}],g=[{input:`2024-01-15
2024-03-07
2024-06-22
2024-09-15`,label:`Mixed Dates`},{input:`2024-01-01
2024-04-01
2024-07-01
2024-10-01`,label:`Quarterly Dates`},{input:`2024-12-31
2024-01-01
2024-06-15
2024-03-15`,label:`Edge Cases`},{input:`2024-01-15
2024-01-15
2024-01-15`,label:`Duplicate Dates`},{input:`2024-01-01
2024-02-01
2024-03-01`,label:`Already Sorted`},{input:`2024-03-01
2024-02-01
2024-01-01`,label:`Reverse Sorted`}];u(()=>{let{state:e,setField:t,reset:n}=d(m),{inputDates:u,sortOrder:_}=e,[v,y]=(0,f.useState)(``),[b,x]=(0,f.useState)(``),S=e=>{if(!e.trim())return null;let t=e.match(/^(\d{4})-(\d{2})-(\d{2})$/);if(t){let n=parseInt(t[1]),r=parseInt(t[2])-1,i=parseInt(t[3]),a=new Date(n,r,i);if(!isNaN(a.getTime()))return{date:a,original:e}}return null},C=e=>`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`;return(0,f.useEffect)(()=>{if(!u.trim()){x(``),y(``);return}let e=u.trim().split(`
`).filter(e=>e.trim()),t=[],n=[];if(e.forEach((e,r)=>{let i=S(e.trim());i?t.push(i):n.push(`Line ${r+1}: Invalid date format`)}),n.length>0){x(n.join(`
`)),y(``);return}if(t.length===0){x(`No valid dates found`),y(``);return}x(``);let r=[...t].sort((e,t)=>{let n=e.date.getTime(),r=t.date.getTime();return _===`ascending`?n-r:r-n}),i=`Original Dates (${t.length}):\n`;if(t.forEach((e,t)=>{i+=`${t+1}. ${e.original}\n`}),i+=`\nSorted Dates (${_}):\n`,r.forEach((e,t)=>{i+=`${t+1}. ${e.original}\n`}),i+=`
Sorting Analysis:
`,i+=`- Total Dates: ${t.length}\n`,i+=`- Sort Order: ${h.find(e=>e.value===_)?.label}\n`,i+=`- Earliest Date: ${C(r[0].date)}\n`,i+=`- Latest Date: ${C(r[r.length-1].date)}\n`,r.length>1){let e=[];for(let t=1;t<r.length;t++){let n=r[t-1].date.getTime(),i=r[t].date.getTime();e.push(Math.abs(i-n))}let t=e.reduce((e,t)=>e+t,0)/e.length;i+=`
Date Differences:
`,i+=`- Total Span: ${Math.abs(r[r.length-1].date.getTime()-r[0].date.getTime())} ms\n`,i+=`- Total Span: ${Math.abs(Math.round((r[r.length-1].date.getTime()-r[0].date.getTime())/864e5))} days\n`,i+=`- Average Gap: ${(t/864e5).toFixed(1)} days\n`,i+=`- Average Gap: ${(t/6048e5).toFixed(1)} weeks\n`}let a=[],o=new Set;t.forEach(e=>{let t=C(e.date);o.has(t)?a.push(t):o.add(t)}),a.length>0&&(i+=`
Duplicate Dates Found:
`,a.forEach(e=>{i+=`- ${e}\n`})),i+=`
Date Details:
`,r.forEach((e,t)=>{let n=e.date;i+=`${t+1}. ${e.original} (${[`Sunday`,`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`][n.getDay()]}, ${[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`][n.getMonth()]} ${n.getDate()}, ${n.getFullYear()})\n`}),y(i)},[u,_]),(0,p.jsxs)(c,{children:[(0,p.jsxs)(s,{children:[(0,p.jsx)(i,{label:`Input Dates (one per line)`,value:u,onChange:e=>t(`inputDates`,e.target.value),placeholder:`2024-01-15
2024-03-07
2024-06-22`,rows:6}),(0,p.jsx)(o,{label:`Sort Order`,value:_,onChange:e=>t(`sortOrder`,e.target.value),options:h}),(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`p`,{className:`mb-1 text-sm font-semibold text-gray-700`,children:`Quick Examples`}),(0,p.jsx)(`div`,{className:`grid grid-cols-1 gap-1`,children:g.map((e,n)=>(0,p.jsx)(a,{variant:`ghost`,size:`sm`,onClick:()=>t(`inputDates`,e.input),fullWidth:!0,children:e.label},n))})]}),(0,p.jsx)(a,{type:`button`,variant:`outline`,icon:r,onClick:n,fullWidth:!0,children:`Reset`})]}),(0,p.jsx)(l,{children:b?(0,p.jsxs)(`div`,{className:`p-4 border border-red-200 rounded bg-red-50`,children:[(0,p.jsx)(`p`,{className:`font-medium text-red-800`,children:`Error`}),(0,p.jsx)(`p`,{className:`text-red-700 whitespace-pre-wrap`,children:b})]}):v?(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)(`div`,{className:`p-4 bg-blue-50 rounded-lg text-center`,children:[(0,p.jsx)(`p`,{className:`text-sm text-gray-600 mb-1`,children:`Sorted Result`}),(0,p.jsx)(`p`,{className:`text-2xl font-bold text-primary-600`,children:(()=>{if(!v)return`---`;let e=v.split(`
`);for(let t of e)if(t.startsWith(`- Earliest Date:`))return`${t.replace(`- Earliest Date: `,``)} → ${e.find(e=>e.startsWith(`- Latest Date:`))?.replace(`- Latest Date: `,``)}`;let t=v.split(`Sorted Dates`)[1];if(t){let e=t.split(`
`)[1];if(e)return e.replace(/^\d+\.\s*/,``)}return e[0]})()})]}),(0,p.jsx)(i,{label:`Full Breakdown`,value:v,readOnly:!0,rows:10,showCopyButton:!0})]}):(0,p.jsx)(`div`,{className:`p-4 text-center text-gray-500 rounded bg-gray-50`,children:`Enter dates to sort`})})]})});