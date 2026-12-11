const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/less-6hqWBjrY.js","assets/rolldown-runtime-BCiCTKAo.js"])))=>i.map(i=>d[i]);
import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./react-toastify.esm-DkPqw72L.js";import{t as i}from"./ArrowRightCircleIcon-BtIQ02Cd.js";import{t as a}from"./Textarea-D63d2z2u.js";import{n as o,t as s}from"./preload-helper-C9GL6vw5.js";import{t as c}from"./Button-DIFakc1b.js";import{n as l,r as u,t as d}from"./Right-BAFGYpFE.js";import{t as f}from"./RenderTool-CqGg35qI.js";import{t as p}from"./Middle-BHOAE_w0.js";var m=e(t(),1),h=n();o(),f(()=>{let[t,n]=(0,m.useState)(``),[o,f]=(0,m.useState)(``),[g,_]=(0,m.useState)(!1),[v,y]=(0,m.useState)(``),b=(0,m.useCallback)(async()=>{if(!t.trim())f(``),y(``);else{_(!0),y(``);try{let n=await(await s(()=>import(`./less-6hqWBjrY.js`).then(t=>e(t.default,1)),__vite__mapDeps([0,1]))).default.render(t,{compress:!1,sourceMap:!1});f(n.css),y(``)}catch(e){let t=e.message||`Failed to compile LESS code`;y(t),f(``),r.error(t)}finally{_(!1)}}},[t]);return(0,m.useEffect)(()=>{let e=setTimeout(()=>{b()},500);return()=>clearTimeout(e)},[b]),(0,h.jsxs)(u,{children:[(0,h.jsxs)(l,{children:[(0,h.jsx)(a,{label:`LESS Input`,value:t,onChange:e=>n(e.target.value),placeholder:`Enter your LESS code here...`,rows:15,showFileUploadButton:!0,language:`less`,downloadFileName:`style.less`,sample:`// Variables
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

// Nested rules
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
}`}),v&&(0,h.jsxs)(`div`,{className:`mt-2 p-3 bg-red-50 border border-red-200 rounded text-red-700 text-sm`,children:[(0,h.jsx)(`strong`,{children:`Compilation Error:`}),` `,v]})]}),(0,h.jsx)(p,{children:(0,h.jsx)(c,{icon:i,iconPosition:`right`,onClick:()=>{b()},disabled:g||!t.trim(),children:g?`Compiling...`:`Compile`})}),(0,h.jsx)(d,{children:(0,h.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,h.jsx)(a,{label:`CSS Output`,value:o,readOnly:!0,rows:15,showClearButton:!1,language:`css`,downloadFileName:`style.css`,placeholder:`Compiled CSS will appear here...`,className:`w-full p-2 border rounded bg-gray-50/50`}),o&&(0,h.jsxs)(`div`,{className:`text-sm text-gray-600`,children:[(0,h.jsx)(`strong`,{children:`Output Size:`}),` `,new Blob([o]).size,` bytes`]})]})})]})});