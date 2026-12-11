import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";var c=e(t(),1),l=n(),u=`This is a sample text with multiple empty lines.

Here's another paragraph with some content.


And another one with even more empty lines.



This demonstrates how the tool works.

You can see the empty lines being removed in real-time!`;s(()=>{let[e,t]=(0,c.useState)(``),[n,s]=(0,c.useState)(``),d=e=>{if(!e.trim())return``;let t=e.split(`
`),n=[],r=!1;for(let e=0;e<t.length;e++){let i=t[e],a=i.trim()===``;a&&r||(n.push(i),r=a)}return n.join(`
`)};(0,c.useEffect)(()=>{let t=d(e);s(t)},[e]);let f=(0,c.useMemo)(()=>{if(!e)return null;let t=e.split(`
`).length,r=n?n.split(`
`).length:0;return{inputLines:t,outputLines:r,removed:t-r,characters:n.length}},[e,n]);return(0,l.jsxs)(a,{children:[(0,l.jsx)(i,{children:(0,l.jsx)(r,{label:`Input Text`,placeholder:`Paste your text with multiple empty lines here...`,value:e,onChange:e=>t(e.target.value),rows:15,sample:u})}),(0,l.jsxs)(o,{children:[f?(0,l.jsxs)(`div`,{className:`p-4 bg-blue-50 rounded-lg text-center mb-4`,children:[(0,l.jsx)(`p`,{className:`text-sm text-gray-600 mb-1`,children:`Summary`}),(0,l.jsxs)(`div`,{className:`grid grid-cols-2 gap-4 text-sm`,children:[(0,l.jsxs)(`div`,{children:[(0,l.jsx)(`p`,{className:`text-xs text-gray-500`,children:`Lines Removed`}),(0,l.jsx)(`p`,{className:`text-3xl font-bold text-primary-600`,children:f.removed})]}),(0,l.jsxs)(`div`,{children:[(0,l.jsx)(`p`,{className:`text-xs text-gray-500`,children:`Output Characters`}),(0,l.jsx)(`p`,{className:`text-3xl font-bold text-primary-600`,children:f.characters})]})]})]}):(0,l.jsx)(`div`,{className:`p-4 bg-gray-50 rounded-lg text-center mb-4`,children:(0,l.jsx)(`p`,{className:`text-sm text-gray-500`,children:`Enter text to see results`})}),(0,l.jsx)(r,{label:`Output Text`,placeholder:`Processed text will appear here automatically...`,value:n,readOnly:!0,rows:12,showCopyButton:!0})]})]})});