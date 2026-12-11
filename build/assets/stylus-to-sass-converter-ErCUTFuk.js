import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./react-toastify.esm-DkPqw72L.js";import{t as i}from"./ArrowRightCircleIcon-BtIQ02Cd.js";import{t as a}from"./Textarea-D63d2z2u.js";import{t as o}from"./Button-DIFakc1b.js";import{n as s,r as c,t as l}from"./Right-BAFGYpFE.js";import{t as u}from"./RenderTool-CqGg35qI.js";import{t as d}from"./Middle-BHOAE_w0.js";var f=e(t(),1),p=n(),m=`$primary = #4f46e5
$spacing = 16px

rounded($radius = 8px)
  border-radius $radius
  -webkit-border-radius $radius

button
  rounded()
  color white
  background $primary
  padding $spacing
  &:hover
    background darken($primary, 15%)`;function h(){let[e,t]=(0,f.useState)(``),[n,u]=(0,f.useState)(``),h=(0,f.useCallback)(()=>{if(!e.trim())u(``);else try{let t=e.replace(/\r\n/g,`
`).split(`
`),n=[],r=[];for(t.forEach(e=>{let t=e.replace(/\t/g,`    `),i=t.trim();if(!i){n.push(``);return}let a=t.match(/^ */)?.[0].length??0,o=Math.floor(a/2);for(;r.length>o;)n.push(`${`  `.repeat(r.length-1)}}`),r.pop();if(i.startsWith(`//`)||i.startsWith(`/*`)||i.startsWith(`*`)){n.push(`${`  `.repeat(o)}${i}`);return}let s=i.match(/^([a-zA-Z-][a-zA-Z0-9-]*)\s+(.+)$/),c=i.startsWith(`@`),l=i.startsWith(`$`),u=/\w+\(.*\)$/.test(i),d=i.includes(`,`)||i.startsWith(`&`)||i.startsWith(`.`)||i.startsWith(`#`);l?n.push(`${`  `.repeat(o)}${i.replace(/\s*=\s*/g,`: `)};`):!c&&s&&!u&&!d?n.push(`${`  `.repeat(o)}${s[1]}: ${s[2]};`):(n.push(`${`  `.repeat(o)}${i} {`),r.push(i))});r.length>0;)n.push(`${`  `.repeat(r.length-1)}}`),r.pop();u(n.join(`
`).replace(/\n{3,}/g,`

`).trim())}catch{r.error(`Unable to convert Stylus to Sass.`),u(``)}},[e]);return(0,f.useEffect)(()=>{let e=setTimeout(()=>{h()},250);return()=>clearTimeout(e)},[h]),(0,p.jsxs)(c,{children:[(0,p.jsx)(s,{children:(0,p.jsx)(a,{label:`Stylus Input`,value:e,onChange:e=>t(e.target.value),placeholder:`Enter Stylus code...`,rows:14,language:`stylus`,showFileUploadButton:!0,fileUploadAccepts:`.styl,.stylus`,sample:m})}),(0,p.jsx)(d,{children:(0,p.jsx)(o,{icon:i,iconPosition:`right`,onClick:h,children:`Convert`})}),(0,p.jsx)(l,{children:(0,p.jsx)(a,{label:`Sass Output`,value:n,readOnly:!0,rows:14,language:`scss`,showCopyButton:!0,showDownloadButton:!0,showClearButton:!1,downloadFileName:`converted.sass`,placeholder:`Converted Sass will appear here...`})})]})}u(h);