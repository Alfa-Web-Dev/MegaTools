import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./react-toastify.esm-DkPqw72L.js";import{t as i}from"./ArrowRightCircleIcon-BtIQ02Cd.js";import{t as a}from"./Textarea-D63d2z2u.js";import{t as o}from"./Button-DIFakc1b.js";import{n as s,r as c,t as l}from"./Right-BAFGYpFE.js";import{t as u}from"./RenderTool-CqGg35qI.js";import{t as d}from"./Middle-BHOAE_w0.js";var f=e(t(),1),p=n();u(()=>{let[e,t]=(0,f.useState)(``),[n,u]=(0,f.useState)(``),[m,h]=(0,f.useState)(!1),[g,_]=(0,f.useState)(``),v=(0,f.useCallback)(async()=>{if(!e.trim())u(``),_(``);else{h(!0),_(``);try{if(typeof window>`u`)throw Error(`Stylus compiler requires browser environment`);window.StylusRenderer||await new Promise((e,t)=>{window.__stylusLoading||(window.__stylusLoading=new Promise((e,t)=>{let n=document.createElement(`script`);n.src=`https://unpkg.com/stylus-lang-bundle@0.64.0/dist/stylus-renderer.min.js`,n.onload=()=>{window.StylusRenderer?e():t(Error(`StylusRenderer not found after script load`))},n.onerror=()=>t(Error(`Failed to load StylusRenderer script`)),document.head.appendChild(n)})),window.__stylusLoading.then(e).catch(t)});let t=new window.StylusRenderer(e).render();u(t),_(``)}catch(e){let t=e.message||`Failed to compile Stylus code`;_(t),u(``),r.error(t)}finally{h(!1)}}},[e]);return(0,f.useEffect)(()=>{let e=setTimeout(()=>{v()},500);return()=>clearTimeout(e)},[v]),(0,p.jsxs)(c,{children:[(0,p.jsxs)(s,{children:[(0,p.jsx)(a,{label:`Stylus Input`,value:e,onChange:e=>t(e.target.value),placeholder:`Enter your Stylus code here...`,rows:15,showFileUploadButton:!0,language:`stylus`,downloadFileName:`style.styl`,sample:`// Variables
primary-color = #3498db
secondary-color = #2ecc71
font-size-base = 16px
margin-base = 20px

// Mixin
border-radius(radius = 5px)
  border-radius: radius
  -webkit-border-radius: radius
  -moz-border-radius: radius

// Nested rules
.button
  border-radius(10px)
  background-color: primary-color
  color: white
  padding: 10px margin-base
  font-size: font-size-base
  
  &:hover
    background-color: darken(primary-color, 10%)
  
  &.large
    font-size: font-size-base * 1.5
    padding: 15px margin-base * 1.5

.container
  max-width: 1200px
  margin: 0 auto
  
  .header
    background: secondary-color
    padding: margin-base`}),g&&(0,p.jsxs)(`div`,{className:`mt-2 p-3 bg-red-50 border border-red-200 rounded text-red-700 text-sm`,children:[(0,p.jsx)(`strong`,{children:`Compilation Error:`}),` `,g]})]}),(0,p.jsx)(d,{children:(0,p.jsx)(o,{icon:i,iconPosition:`right`,onClick:()=>{v()},disabled:m||!e.trim(),children:m?`Compiling...`:`Compile`})}),(0,p.jsx)(l,{children:(0,p.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,p.jsx)(a,{label:`CSS Output`,value:n,readOnly:!0,rows:15,showClearButton:!1,language:`css`,downloadFileName:`style.css`,showCopyButton:!0,showDownloadButton:!0,placeholder:`Compiled CSS will appear here...`,className:`w-full p-2 border rounded bg-gray-50/50`}),n&&(0,p.jsxs)(`div`,{className:`text-sm text-gray-600`,children:[(0,p.jsx)(`strong`,{children:`Output Size:`}),` `,new Blob([n]).size,` bytes`]})]})})]})});