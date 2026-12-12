const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/sass.default-z_6i5w_G.js","assets/rolldown-runtime-BCiCTKAo.js"])))=>i.map(i=>d[i]);
import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./react-toastify.esm-DkPqw72L.js";import{t as i}from"./ArrowRightCircleIcon-BtIQ02Cd.js";import{t as a}from"./Textarea-D63d2z2u.js";import{n as o,t as s}from"./preload-helper-C9GL6vw5.js";import{t as c}from"./Button-DIFakc1b.js";import{n as l,r as u,t as d}from"./Right-BAFGYpFE.js";import{t as f}from"./RenderTool-CqGg35qI.js";import{t as p}from"./Middle-BHOAE_w0.js";var m=e(t(),1),h=n();o(),f(()=>{let[e,t]=(0,m.useState)(``),[n,o]=(0,m.useState)(``),[f,g]=(0,m.useState)(!1),[_,v]=(0,m.useState)(``),y=(0,m.useCallback)(async()=>{if(!e.trim())o(``),v(``);else{g(!0),v(``);try{let t=(await s(()=>import(`./sass.default-z_6i5w_G.js`),__vite__mapDeps([0,1]))).compileString(e,{style:`expanded`,sourceMap:!1});o(t.css),v(``)}catch(e){let t=e.message||`Failed to compile SCSS code`;v(t),o(``),r.error(t)}finally{g(!1)}}},[e]);return(0,m.useEffect)(()=>{let e=setTimeout(()=>{y()},500);return()=>clearTimeout(e)},[y]),(0,h.jsxs)(u,{children:[(0,h.jsxs)(l,{children:[(0,h.jsx)(a,{label:`SCSS Input`,value:e,onChange:e=>t(e.target.value),placeholder:`Enter your SCSS code here...`,rows:15,showFileUploadButton:!0,language:`scss`,downloadFileName:`style.scss`,sample:`// Variables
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

// Nested rules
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
}`}),_&&(0,h.jsxs)(`div`,{className:`mt-2 p-3 bg-red-50 border border-red-200 rounded text-red-700 text-sm`,children:[(0,h.jsx)(`strong`,{children:`Compilation Error:`}),` `,_]})]}),(0,h.jsx)(p,{children:(0,h.jsx)(c,{icon:i,iconPosition:`right`,onClick:()=>{y()},disabled:f||!e.trim(),children:f?`Compiling...`:`Compile`})}),(0,h.jsx)(d,{children:(0,h.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,h.jsx)(a,{label:`CSS Output`,value:n,readOnly:!0,rows:15,showClearButton:!1,language:`css`,downloadFileName:`style.css`,placeholder:`Compiled CSS will appear here...`,className:`w-full p-2 border rounded bg-gray-50/50`}),n&&(0,h.jsxs)(`div`,{className:`text-sm text-gray-600`,children:[(0,h.jsx)(`strong`,{children:`Output Size:`}),` `,new Blob([n]).size,` bytes`]})]})})]})});