import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./react-toastify.esm-DkPqw72L.js";import{t as i}from"./ArrowRightCircleIcon-BtIQ02Cd.js";import{t as a}from"./Textarea-D63d2z2u.js";import{t as o}from"./Button-DIFakc1b.js";import{n as s,r as c,t as l}from"./Right-BAFGYpFE.js";import{t as u}from"./RenderTool-CqGg35qI.js";import{t as d}from"./Middle-BHOAE_w0.js";var f=e(t(),1),p=n();u(()=>{let[e,t]=(0,f.useState)(``),[n,u]=(0,f.useState)(``),[m,h]=(0,f.useState)(``),g=e=>{for(let t of e){if(!t.trim())continue;let e=t.match(/^ */)?.[0].length??0;if(e>0)return e}return 2},_=e=>{let t=e.trim();return t.startsWith(`//`)||t.startsWith(`/*`)||t.startsWith(`*`)||t.startsWith(`*/`)},v=e=>!e||e.startsWith(`$`)||e.startsWith(`@import`)||e.startsWith(`@use`)||e.startsWith(`@forward`)||e.startsWith(`@charset`)?!1:e.startsWith(`@if`)||e.startsWith(`@else`)||e.startsWith(`@for`)||e.startsWith(`@each`)||e.startsWith(`@while`)||e.startsWith(`@media`)||e.startsWith(`@supports`)?!0:e.startsWith(`=`)||e.startsWith(`+`)?!1:!e.includes(`:`),y=e=>e.startsWith(`=`)?`@mixin ${e.slice(1).trim()}`:e.startsWith(`+`)?`@include ${e.slice(1).trim()};`:e.startsWith(`$`)?e.endsWith(`;`)?e:`${e};`:v(e)||e.endsWith(`;`)?e:`${e};`,b=(0,f.useCallback)(()=>{if(!e.trim())u(``),h(``);else try{let t=e.replace(/\t/g,`  `).split(`
`),n=g(t),r=[],i=0;for(t.forEach((e,t)=>{let a=e.trim();if(!a){r.push(``);return}if(_(e)){r.push(`${`  `.repeat(i)}${a}`);return}let o=e.match(/^ */)?.[0].length??0;if(o%n!==0)throw Error(`Invalid indentation on line ${t+1}`);let s=Math.floor(o/n);for(;i>s;)--i,r.push(`${`  `.repeat(i)}}`);r.push(`${`  `.repeat(s)}${y(a)}`),v(a)?(r[r.length-1]+=` {`,i=s+1):i=s});i>0;)--i,r.push(`${`  `.repeat(i)}}`);u(r.join(`
`).trim()),h(``)}catch(e){h(e.message||`Failed to convert SASS to SCSS`),u(``)}},[e]);return(0,f.useEffect)(()=>{let e=setTimeout(()=>{b()},250);return()=>clearTimeout(e)},[e,b]),(0,p.jsxs)(c,{children:[(0,p.jsxs)(s,{children:[(0,p.jsx)(a,{label:`SASS Input`,value:e,onChange:e=>t(e.target.value),placeholder:`Enter indented SASS syntax...`,rows:16,showFileUploadButton:!0,fileUploadAccepts:`.sass`,language:`sass`,sample:`$primary-color: #ff6bcb
$spacing: 16px
$radius: 8px

=button-base($bg-color, $text-color: #fff)
  background-color: $bg-color
  color: $text-color
  border: none
  border-radius: $radius
  padding: $spacing

.card
  padding: $spacing
  border: 1px solid #eee

  .title
    color: $primary-color

  &:hover
    box-shadow: 0 4px 12px rgba(0, 0, 0, .15)

.button-primary
  +button-base($primary-color)
  font-weight: 600`,downloadFileName:`styles.sass`}),m&&(0,p.jsx)(`div`,{className:`p-3 mt-3 border border-red-200 rounded-md bg-red-50`,children:(0,p.jsx)(`p`,{className:`text-sm text-red-700`,children:m})})]}),(0,p.jsx)(d,{children:(0,p.jsx)(o,{icon:i,iconPosition:`right`,onClick:()=>{b(),m?r.error(m):e.trim()&&r.success(`SASS converted to SCSS`)},children:`Convert`})}),(0,p.jsx)(l,{children:(0,p.jsx)(a,{label:`SCSS Output`,value:n,readOnly:!0,rows:16,language:`scss`,placeholder:`Converted SCSS will appear here...`,showCopyButton:!0,showDownloadButton:!0,showClearButton:!1,downloadFileName:`styles.scss`})})]})});