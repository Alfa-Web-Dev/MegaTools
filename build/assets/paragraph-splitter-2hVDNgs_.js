import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Select-XOYaq_7P.js";import{n as a,r as o,t as s}from"./Right-BAFGYpFE.js";import{t as c}from"./RenderTool-CqGg35qI.js";var l=e(t(),1);function u(e){if(!e.trim())return{paragraphs:[],count:0};let t=e.split(/\n\s*\n/).map(e=>e.trim()).filter(Boolean);return{paragraphs:t,count:t.length}}function d(e){if(!e.trim())return{output:``,paragraphCount:0};let t=e.split(/\n\s*\n/).map(e=>e.split(/\n/).map(e=>e.trim()).filter(Boolean).join(` `)).filter(Boolean).join(`

`);return{output:t,paragraphCount:t?t.split(/\n\s*\n/).length:0}}function f(e,t={}){let n=t.separator??`

`;return e.join(n)}function p(e,t={}){let n=t.mode??`split`;if(n===`split`){let{paragraphs:n,count:r}=u(e);return{output:f(n,{separator:t.paragraphSeparator??`

---

`}),count:r,error:``}}if(n===`join-wrapped`){let t=d(e);return{output:t.output,count:t.paragraphCount,error:``}}if(n===`normalize-spacing`){let{paragraphs:t,count:n}=u(e);return{output:f(t,{separator:`

`}),count:n,error:``}}return{output:``,count:0,error:`Unknown mode.`}}var m=n(),h=`First paragraph stays on one visual block until a blank line appears.

Second paragraph can include
soft line breaks that should be merged later.

Third paragraph for testing counts.`,g=[{value:`split`,label:`Split on blank lines (mark sections)`},{value:`join-wrapped`,label:`Join soft line breaks inside paragraphs`},{value:`normalize-spacing`,label:`Normalize to double-spaced paragraphs`}];function _(){let[e,t]=(0,l.useState)(`split`),[n,c]=(0,l.useState)(h),u=(0,l.useMemo)(()=>p(n,{mode:e}),[n,e]);return(0,m.jsxs)(o,{children:[(0,m.jsxs)(a,{children:[(0,m.jsx)(i,{label:`Operation`,value:e,options:g,onChange:e=>t(e.target.value)}),(0,m.jsx)(r,{name:`paragraph-splitter-input`,label:`Text`,value:n,onChange:e=>c(e.target.value),rows:18,language:`text`,sample:h})]}),(0,m.jsxs)(s,{children:[u.error?(0,m.jsx)(`p`,{className:`mb-3 text-sm text-red-600`,children:u.error}):(0,m.jsxs)(`div`,{className:`p-4 bg-primary-50 rounded-lg text-center mb-4`,children:[(0,m.jsx)(`p`,{className:`text-sm text-gray-600 mb-1`,children:`Paragraphs`}),(0,m.jsx)(`p`,{className:`text-3xl font-bold text-primary-600`,children:u.count})]}),(0,m.jsx)(r,{name:`paragraph-splitter-output`,label:`Output`,value:u.output,readOnly:!0,rows:18,language:`text`,showCopyButton:!0})]})]})}c(_);