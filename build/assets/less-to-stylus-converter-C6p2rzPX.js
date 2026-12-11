import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./react-toastify.esm-DkPqw72L.js";import{t as i}from"./ArrowRightCircleIcon-BtIQ02Cd.js";import{t as a}from"./Textarea-D63d2z2u.js";import{t as o}from"./Button-DIFakc1b.js";import{n as s,r as c,t as l}from"./Right-BAFGYpFE.js";import{t as u}from"./RenderTool-CqGg35qI.js";import{t as d}from"./Middle-BHOAE_w0.js";var f=e(t(),1),p=n();u(()=>{let[e,t]=(0,f.useState)(``),[n,u]=(0,f.useState)(``),m=(0,f.useCallback)(()=>{if(!e.trim())r.error(`Please enter LESS code to convert`);else try{let t=e;t=t.replace(/@([a-zA-Z0-9_-]+)/g,`$$1`),t=t.replace(/\.([a-zA-Z0-9_-]+)\(([^)]*)\)\s*\{/g,(e,t,n)=>`${t}(${n.replace(/@([a-zA-Z0-9_-]+)/g,`$1`).replace(/([a-zA-Z0-9_-]+):\s*([^,)]+)/g,`$1 = $2`)})\n  `),t=t.replace(/\.([a-zA-Z0-9_-]+)\(([^)]*)\);/g,(e,t,n)=>`${t}(${n.replace(/@([a-zA-Z0-9_-]+)/g,`$$1`)})`),t=t.replace(/percentage\(([^)]+)\)/g,`($1 * 100)%`),t=t.replace(/;/g,``),t=t.replace(/&:/g,`&:`),t=t.replace(/\n\s*\n\s*\n/g,`

`);let n=t.split(`
`),i=[],a=0;n.forEach(e=>{let t=e.trim();if(!t){i.push(``);return}if(t===`}`){a=Math.max(0,a-1);return}let n=` `.repeat(a*2);i.push(n+t),t.endsWith(`{`)&&a++}),t=i.join(`
`),t=t.replace(/\{/g,``),t=t.replace(/\}/g,``),t=t.replace(/\n{3,}/g,`

`),u(t.trim()),r.success(`LESS code converted to Stylus successfully`)}catch(e){r.error(`Conversion error: ${e.message}`),u(``)}},[e]);return(0,f.useCallback)(()=>{n&&(navigator.clipboard.writeText(n),r.success(`Stylus code copied to clipboard`))},[n]),(0,p.jsxs)(c,{children:[(0,p.jsx)(s,{children:(0,p.jsx)(a,{label:`LESS Input`,value:e,onChange:e=>t(e.target.value),placeholder:`Enter your LESS code here...`,rows:15,showFileUploadButton:!0,language:`less`,downloadFileName:`style.less`,sample:`// Variables
@primary-color: #3498db;
@secondary-color: #2ecc71;
@font-size-base: 16px;
@margin-base: 20px;

// Mixin
.border-radius(@radius: 5px) {
  border-radius: @radius;
  -webkit-border-radius: @radius;
  -moz-border-radius: @radius;
}

// Usage
.button {
  .border-radius(10px);
  background-color: @primary-color;
  color: white;
  padding: 10px @margin-base;
  font-size: @font-size-base;
  
  &:hover {
    background-color: darken(@primary-color, 10%);
  }
  
  &.large {
    font-size: @font-size-base * 1.5;
    padding: 15px @margin-base * 1.5;
  }
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  
  .header {
    background: @secondary-color;
    padding: @margin-base;
  }
}`})}),(0,p.jsx)(d,{children:(0,p.jsx)(o,{icon:i,iconPosition:`right`,onClick:m,children:`Convert`})}),(0,p.jsx)(l,{children:(0,p.jsx)(`div`,{className:`flex flex-col gap-2`,children:(0,p.jsx)(a,{label:`Stylus Output`,value:n,readOnly:!0,rows:15,showClearButton:!1,language:`stylus`,downloadFileName:`style.styl`,placeholder:`Converted Stylus code will appear here...`,className:`w-full p-2 border rounded bg-gray-50/50`})})})]})});