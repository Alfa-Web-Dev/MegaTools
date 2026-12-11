import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Button-DIFakc1b.js";import"./Input-Dr9wXVXA.js";import{t as a}from"./Select-XOYaq_7P.js";import{t as o}from"./RenderTool-CqGg35qI.js";var s=e(t(),1),c=n();o(()=>{let[e,t]=(0,s.useState)(``),[n,o]=(0,s.useState)(`ascending`),[l,u]=(0,s.useState)(``),[d,f]=(0,s.useState)(``),[p,m]=(0,s.useState)(new Date),h=[{value:`ascending`,label:`Ascending (Shortest to Longest)`},{value:`descending`,label:`Descending (Longest to Shortest)`}],g=[{input:`2h 30m
45m
1h 15m
3h 45m`,label:`Mixed Intervals`},{input:`30m
1h
2h
4h`,label:`Regular Intervals`},{input:`5m
10m
15m
30m`,label:`Short Intervals`},{input:`1d 2h
2d 4h
3d 6h
4d 8h`,label:`Long Intervals`},{input:`1h 30m
1h 30m
1h 30m`,label:`Duplicate Intervals`},{input:`15m
30m
45m
1h`,label:`Already Sorted`},{input:`1h
45m
30m
15m`,label:`Reverse Sorted`}];(0,s.useEffect)(()=>{let e=setInterval(()=>{m(new Date)},1e3);return()=>clearInterval(e)},[]);let _=e=>{if(!e.trim())return null;try{let t=e.trim().toLowerCase(),n=0,r=[{regex:/(\d+)d\s*(\d+)h\s*(\d+)m/,multiplier:[1440,60,1]},{regex:/(\d+)d\s*(\d+)h/,multiplier:[1440,60]},{regex:/(\d+)d\s*(\d+)m/,multiplier:[1440,1]},{regex:/(\d+)d/,multiplier:[1440]},{regex:/(\d+)h\s*(\d+)m/,multiplier:[60,1]},{regex:/(\d+)h/,multiplier:[60]},{regex:/(\d+)m/,multiplier:[1]}],i=!1;for(let e of r){let r=t.match(e.regex);if(r){for(let t=1;t<r.length;t++)n+=parseInt(r[t])*e.multiplier[t-1];i=!0;break}}if(!i)throw Error(`Invalid interval format`);if(n<0)throw Error(`Interval cannot be negative`);return{totalMinutes:n,original:e,hours:Math.floor(n/60),minutes:n%60}}catch(e){throw Error(`Parse error: ${e.message}`)}},v=e=>{let{hours:t,minutes:n}=e,r=``;return t>0&&(r+=`${t}h`),n>0&&(r&&(r+=` `),r+=`${n}m`),r||`0m`},y=()=>{if(!e.trim())f(``),u(``);else try{let t=e.trim().split(`
`).filter(e=>e.trim()),r=[],i=[];if(t.forEach((e,t)=>{try{let t=_(e.trim());t&&r.push(t)}catch(e){i.push(`Line ${t+1}: ${e.message}`)}}),i.length>0){f(i.join(`
`)),u(``);return}if(r.length===0){f(`No valid intervals found`),u(``);return}f(``);let a=[...r].sort((e,t)=>n===`ascending`?e.totalMinutes-t.totalMinutes:t.totalMinutes-e.totalMinutes),o=`Original Intervals (${r.length}):\n`;if(r.forEach((e,t)=>{o+=`${t+1}. ${e.original}\n`}),o+=`\nSorted Intervals (${n}):\n`,a.forEach((e,t)=>{o+=`${t+1}. ${e.original}\n`}),o+=`
Sorting Analysis:
`,o+=`- Total Intervals: ${r.length}\n`,o+=`- Sort Order: ${h.find(e=>e.value===n)?.label}\n`,o+=`- Shortest Interval: ${v(a[0])}\n`,o+=`- Longest Interval: ${v(a[a.length-1])}\n`,a.length>1){let e=[];for(let t=1;t<a.length;t++){let n=a[t-1].totalMinutes,r=a[t].totalMinutes,i=Math.abs(r-n);e.push(i)}let t=e.reduce((e,t)=>e+t,0)/e.length;o+=`
Interval Differences:
`,o+=`- Total Span: ${Math.abs(a[a.length-1].totalMinutes-a[0].totalMinutes)} minutes\n`,o+=`- Total Span: ${(Math.abs(a[a.length-1].totalMinutes-a[0].totalMinutes)/60).toFixed(1)} hours\n`,o+=`- Average Gap: ${t.toFixed(1)} minutes\n`,o+=`- Average Gap: ${(t/60).toFixed(1)} hours\n`}let s=[],c=new Set;r.forEach(e=>{let t=v(e);c.has(t)?s.push(t):c.add(t)}),s.length>0&&(o+=`
Duplicate Intervals Found:
`,s.forEach(e=>{o+=`- ${e}\n`})),o+=`
Interval Details:
`,a.forEach((e,t)=>{let{totalMinutes:n,hours:r,minutes:i}=e;o+=`${t+1}. ${e.original} (${v(e)} - ${n} minutes)\n`}),u(o)}catch(e){f(e.message),u(``)}};(0,s.useEffect)(()=>{y()},[e,n]);let b=()=>{t(``),u(``),f(``)},x=()=>{let e=new Date,n=`${e.getHours()}h ${e.getMinutes()}m`;t(n)},S=e=>{t(e.input)};return(0,c.jsxs)(`div`,{className:`container max-w-4xl mx-auto`,children:[(0,c.jsxs)(`div`,{className:`grid grid-cols-1 md:grid-cols-2 gap-6`,children:[(0,c.jsxs)(`div`,{className:`space-y-4`,children:[(0,c.jsx)(`div`,{children:(0,c.jsx)(r,{id:`inputIntervals`,label:`Input Time Intervals (one per line)`,value:e,onChange:e=>t(e.target.value),placeholder:`2h 30m
45m
1h 15m
3h 45m`,rows:6})}),(0,c.jsx)(`div`,{children:(0,c.jsx)(a,{id:`sortOrder`,label:`Sort Order`,value:n,onChange:e=>o(e.target.value),options:h})}),(0,c.jsxs)(`div`,{className:`flex flex-wrap gap-2`,children:[(0,c.jsx)(i,{onClick:x,className:`px-4 py-2 text-sm bg-blue-500 text-white rounded hover:bg-blue-600`,children:`Use Current Time`}),(0,c.jsx)(i,{onClick:b,className:`px-4 py-2 text-sm bg-gray-500 text-white rounded hover:bg-gray-600`,children:`Clear All`})]})]}),(0,c.jsxs)(`div`,{className:`space-y-4`,children:[(0,c.jsx)(`h3`,{className:`text-lg font-semibold text-gray-700`,children:`Quick Examples`}),(0,c.jsx)(`div`,{className:`grid grid-cols-1 gap-2`,children:g.map((e,t)=>(0,c.jsx)(i,{onClick:()=>S(e),className:`px-3 py-2 text-sm bg-green-500 text-white rounded hover:bg-green-600`,children:e.label},t))})]})]}),d&&(0,c.jsx)(`div`,{className:`mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded`,children:d}),(0,c.jsx)(`div`,{className:`mt-6`,children:(0,c.jsx)(r,{placeholder:`Sorted time intervals result will appear here...`,value:l,rows:12,showCopyButton:!0,showClearButton:!0,onClear:()=>u(``)})})]})});