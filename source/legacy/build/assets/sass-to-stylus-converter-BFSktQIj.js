import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./react-toastify.esm-DkPqw72L.js";import{t as i}from"./ArrowRightCircleIcon-BtIQ02Cd.js";import{t as a}from"./Textarea-D63d2z2u.js";import{t as o}from"./Button-DIFakc1b.js";import{n as s,r as c,t as l}from"./Right-BAFGYpFE.js";import{t as u}from"./RenderTool-CqGg35qI.js";import{t as d}from"./Middle-BHOAE_w0.js";var f=e(t(),1),p=n();u(()=>{let[e,t]=(0,f.useState)(``),[n,u]=(0,f.useState)(``),m=(0,f.useCallback)(()=>{if(!e.trim())u(``);else try{let t=e;t=t.replace(/@mixin\s+([a-zA-Z0-9_-]+)\s*\(([^)]*)\)\s*\{/g,(e,t,n)=>`${t}(${n.replace(/([a-zA-Z0-9_-]+):\s*([^,)]+)/g,`$1 = $2`)})\n  `),t=t.replace(/@include\s+([a-zA-Z0-9_-]+)\s*\(([^)]*)\)\s*;/g,(e,t,n)=>`${t}(${n})`),t=t.replace(/;/g,``),t=t.replace(/\n\s*\n\s*\n/g,`

`);let n=t.split(`
`),r=[],i=0;n.forEach(e=>{let t=e.trim();if(!t){r.push(``);return}if(t===`}`){i=Math.max(0,i-1);return}let n=` `.repeat(i*2);r.push(n+t),t.endsWith(`{`)&&i++}),t=r.join(`
`),t=t.replace(/\{/g,``),t=t.replace(/\}/g,``),t=t.replace(/\n{3,}/g,`

`),u(t.trim())}catch(e){console.error(`Conversion error:`,e),r.error(`Error converting SASS to Stylus: `+e.message),u(``)}},[e]);return(0,f.useEffect)(()=>{m()},[m]),(0,p.jsxs)(c,{children:[(0,p.jsx)(s,{children:(0,p.jsx)(a,{label:`SASS/SCSS Input`,value:e,onChange:e=>t(e.target.value),placeholder:`Enter your SASS/SCSS code here...`,rows:15,showFileUploadButton:!0,fileUploadAccepts:`.sass,.scss`,language:`scss`,downloadFileName:`style.scss`,sample:`// Variables
$primary-color: #3498db;
$secondary-color: #2ecc71;
$font-size-base: 16px;
$margin-base: 20px;

// Mixin
@mixin border-radius($radius: 5px) {
  border-radius: $radius;
  -webkit-border-radius: $radius;
  -moz-border-radius: $radius;
}

// Usage
.button {
  @include border-radius(10px);
  background-color: $primary-color;
  color: white;
  padding: 10px $margin-base;
  font-size: $font-size-base;
  
  &:hover {
    background-color: darken($primary-color, 10%);
  }
  
  &.large {
    font-size: $font-size-base * 1.5;
    padding: 15px $margin-base * 1.5;
  }
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  
  .header {
    background: $secondary-color;
    padding: $margin-base;
  }
}`})}),(0,p.jsx)(d,{children:(0,p.jsx)(o,{icon:i,iconPosition:`right`,onClick:m,children:`Convert`})}),(0,p.jsx)(l,{children:(0,p.jsx)(`div`,{className:`flex flex-col gap-2`,children:(0,p.jsx)(a,{label:`Stylus Output`,value:n,readOnly:!0,rows:15,showClearButton:!1,language:`stylus`,downloadFileName:`style.styl`,placeholder:`Converted Stylus code will appear here...`,showCopyButton:!0,showDownloadButton:!0})})})]})});