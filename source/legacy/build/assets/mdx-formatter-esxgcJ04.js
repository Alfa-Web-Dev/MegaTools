import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./react-toastify.esm-DkPqw72L.js";import{t as i}from"./Textarea-D63d2z2u.js";import{t as a}from"./Button-DIFakc1b.js";import{t as o}from"./Input-Dr9wXVXA.js";import{n as s,r as c,t as l}from"./Right-BAFGYpFE.js";import{t as u}from"./RenderTool-CqGg35qI.js";import{t as d}from"./js-Wgffvl_b.js";var f=e(t(),1),p=e(d(),1),m=n(),h=`# Hello, _world_!

Below is an example of JSX embedded in Markdown. <br /> **Try and change
the background color!**

<div style={{ padding: "20px", backgroundColor: "tomato" }}>
  <h3>This is JSX, Health is Wealth</h3>
</div>

## Features

- ✅ **Markdown** support
- ✅ **JSX** components
- ✅ **Interactive** elements

\`\`\`jsx
function MyComponent() {
  return <div>Hello World</div>;
}
\`\`\`
`;u(()=>{let[e,t]=(0,f.useState)(``),[n,u]=(0,f.useState)(``),[d,g]=(0,f.useState)(``),[_,v]=(0,f.useState)(!1),y=(0,f.useCallback)(e=>{if(!e.trim())return``;try{let t=e;return(e.match(/(<[^>]+>)/g)||[]).forEach(e=>{try{let n=p.default.html(e,{indent_size:2,wrap_line_length:80,preserve_newlines:!0,indent_inner_html:!0,wrap_attributes:`auto`,end_with_newline:!1,max_preserve_newlines:2,indent_char:` `,brace_style:`collapse`,indent_scripts:`normal`,wrap_attributes_indent_size:2});t=t.replace(e,n.trim())}catch(e){console.warn(`Failed to format JSX block:`,e)}}),t=t.split(`
`).map(e=>e.match(/^#+\s|^[-*+]\s|^```|^`/)?e:e.replace(/\s+$/,``)).join(`
`).replace(/\n{3,}/g,`

`),t}catch(e){throw console.error(`MDX formatting error:`,e),Error(`Error formatting MDX: `+e.message)}},[]),b=(0,f.useCallback)(async()=>{if(!d.trim())r.error(`Please enter a URL`);else{v(!0);try{let e=await fetch(d.trim());if(!e.ok)throw Error(`Failed to fetch: ${e.statusText}`);let n=await e.text();t(n),r.success(`MDX loaded from URL successfully`)}catch(e){console.error(`Error loading from URL:`,e),r.error(`Failed to load MDX from URL: `+e.message)}finally{v(!1)}}},[d]);return(0,f.useEffect)(()=>{let t=setTimeout(()=>{try{let t=y(e);u(t)}catch(e){r.error(e.message),u(``)}},400);return()=>clearTimeout(t)},[e,y]),(0,f.useEffect)(()=>{let e=new URLSearchParams(window.location.search).get(`url`);e&&(g(e),setTimeout(()=>{b()},100))},[]),(0,m.jsxs)(c,{children:[(0,m.jsxs)(s,{children:[(0,m.jsx)(`div`,{className:`mb-4`,children:(0,m.jsxs)(`div`,{className:`flex gap-2 mb-2`,children:[(0,m.jsx)(o,{type:`text`,label:`Load from URL`,value:d,onChange:e=>g(e.target.value),placeholder:`https://example.com/file.mdx`,className:`flex-1`}),(0,m.jsx)(`div`,{className:`flex items-end`,children:(0,m.jsx)(a,{onClick:b,disabled:_||!d.trim(),className:`px-4 py-2`,children:_?`Loading...`:`Load`})})]})}),(0,m.jsx)(i,{label:`MDX Input`,value:e,language:`markdown`,onChange:e=>t(e.target.value),placeholder:`Enter your MDX code here...`,sample:h,showFileUploadButton:!0,fileUploadAccepts:`.mdx,.md,text/markdown`,downloadFileName:`formatted.mdx`})]}),(0,m.jsx)(l,{children:(0,m.jsx)(i,{label:`Formatted MDX Output`,language:`markdown`,value:n,readOnly:!0,downloadFileName:`formatted.mdx`,showClearButton:!1})})]})});