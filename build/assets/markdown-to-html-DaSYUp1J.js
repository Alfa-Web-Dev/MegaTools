import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./react-toastify.esm-DkPqw72L.js";import{t as i}from"./Textarea-D63d2z2u.js";import{n as a,r as o,t as s}from"./Right-BAFGYpFE.js";import{t as c}from"./RenderTool-CqGg35qI.js";import{t as l}from"./showdown-Cuy4i6T1.js";import{t as u}from"./purify.es-C5NGWN1d.js";var d=e(t(),1),f=e(l(),1),p=n(),m=`# Sample Markdown File
This is a **sample** markdown file demonstrating common markdown elements.

## Table of Contents
1. [Headings](#headings)
2. [Text Formatting](#text-formatting)
3. [Lists](#lists)
4. [Links and Images](#links-and-images)
5. [Code Blocks](#code-blocks)
6. [Tables](#tables)
7. [Blockquotes](#blockquotes)

---

## Headings

You can create headings using the \`#\` symbol:

\`\`\`markdown
# Heading 1
## Heading 2
### Heading 3
\`\`\`
`;c(()=>{let[e,t]=(0,d.useState)(``),[n,c]=(0,d.useState)(``),l=new f.default.Converter,h=()=>{try{let t=l.makeHtml(e),n=u.sanitize(t);c(n)}catch(e){console.error(`Error converting markdown to HTML:`,e),r.error(`Failed to convert markdown to HTML. Please try again.`)}};return(0,d.useEffect)(()=>{e.trim()===``?c(``):h()},[e]),(0,p.jsxs)(o,{children:[(0,p.jsx)(a,{children:(0,p.jsx)(i,{label:`Markdown Input`,value:e,language:`markdown`,onChange:e=>t(e.target.value),className:`mb-4`,placeholder:`Enter your markdown here...`,sample:m,showDownloadButton:!1,showFileUploadButton:!0})}),(0,p.jsx)(s,{children:(0,p.jsx)(i,{label:`HTML Output`,language:`html`,value:n,downloadFileName:`download.html`,readOnly:!0,showClearButton:!1})})]})});