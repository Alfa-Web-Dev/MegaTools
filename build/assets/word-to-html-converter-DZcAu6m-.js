import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";var c=e(t(),1),l=n();function u(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}function d(e){if(!e.trim())return``;let t=e.split(`
`),n=``,r=!1;for(let e=0;e<t.length;e++){let i=t[e];if(i.trim()===``){r&&=(n+=`</p>
`,!1);continue}let a=u(i).replace(/(https?:\/\/[^\s<]+)/g,`<a href="$1" target="_blank" rel="noopener">$1</a>`);r?n+=`<br>
`+a:(n+=`<p>`+a,r=!0)}return r&&(n+=`</p>
`),n}function f(){let[e,t]=(0,c.useState)(``),n=(0,c.useMemo)(()=>d(e),[e]);return(0,l.jsxs)(a,{children:[(0,l.jsx)(i,{children:(0,l.jsx)(r,{label:`Plain Text Input`,placeholder:`Paste your plain text here...`,value:e,onChange:e=>t(e.target.value),rows:10,sample:`Hello World

This is a paragraph.
This is still the same paragraph.

Another paragraph with a link: https://example.com`})}),(0,l.jsx)(o,{children:(0,l.jsx)(r,{label:`HTML Output`,value:n,readOnly:!0,language:`html`,rows:10,downloadFileName:`output.html`})})]})}s(f);