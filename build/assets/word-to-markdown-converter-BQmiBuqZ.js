import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";var c=e(t(),1),l=n();function u(e){if(!e.trim())return``;let t=e.split(`
`),n=[],r=!1;for(let e=0;e<t.length;e++){let i=t[e].trim();if(i===``){r&&(r=!1,n.push(``)),n.push(``);continue}if(/^[-*]\s/.test(i)||/^\d+[.)]\s/.test(i)){r=!0,n.push(i);continue}r&&(r=!1,n.push(``));let a=i.replace(/(https?:\/\/[^\s]+)/g,e=>`[${e.replace(/^https?:\/\//,``).replace(/\/$/,``)}](${e})`);n.push(a)}return n.join(`
`)}function d(){let[e,t]=(0,c.useState)(``),n=(0,c.useMemo)(()=>u(e),[e]);return(0,l.jsxs)(a,{children:[(0,l.jsx)(i,{children:(0,l.jsx)(r,{label:`Plain Text Input`,placeholder:`Paste your plain text here...`,value:e,onChange:e=>t(e.target.value),rows:10,sample:`Hello World

This is the first paragraph.

- Item one
- Item two
- Item three

Check out https://example.com for more info.`})}),(0,l.jsx)(o,{children:(0,l.jsx)(r,{label:`Markdown Output`,value:n,readOnly:!0,language:`text`,rows:10,downloadFileName:`output.md`})})]})}s(d);