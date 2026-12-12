const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/sass.default-z_6i5w_G.js","assets/rolldown-runtime-BCiCTKAo.js"])))=>i.map(i=>d[i]);
import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./react-toastify.esm-DkPqw72L.js";import{t as i}from"./ArrowRightCircleIcon-BtIQ02Cd.js";import{t as a}from"./Textarea-D63d2z2u.js";import{n as o,t as s}from"./preload-helper-C9GL6vw5.js";import{t as c}from"./Button-DIFakc1b.js";import{n as l,r as u,t as d}from"./Right-BAFGYpFE.js";import{t as f}from"./RenderTool-CqGg35qI.js";import{t as p}from"./Middle-BHOAE_w0.js";var m=e(t(),1),h=n();o();var g=`$font-stack: Helvetica, sans-serif
$primary-color: #123456

=rounded($radius)
  border-radius: $radius
  -webkit-border-radius: $radius
  -moz-border-radius: $radius

body
  font: 100% $font-stack
  color: $primary-color

.button
  +rounded(8px)
  background: lighten($primary-color, 15%)
  color: #fff
  padding: 10px 16px

  &:hover
    background: darken($primary-color, 10%)`;function _(){let[e,t]=(0,m.useState)(``),[n,o]=(0,m.useState)(``),[f,_]=(0,m.useState)(``),[v,y]=(0,m.useState)(!1),b=(0,m.useCallback)(async()=>{if(!e.trim())o(``),_(``);else{y(!0),_(``);try{let t=(await s(()=>import(`./sass.default-z_6i5w_G.js`),__vite__mapDeps([0,1]))).compileString(e,{syntax:`indented`,style:`expanded`,sourceMap:!1});o(t.css)}catch(e){let t=e.message||`Unable to compile SASS.`;_(t),o(``),r.error(t)}finally{y(!1)}}},[e]);return(0,m.useEffect)(()=>{let e=setTimeout(()=>{b()},400);return()=>clearTimeout(e)},[b]),(0,h.jsxs)(u,{children:[(0,h.jsxs)(l,{children:[(0,h.jsx)(a,{label:`SASS Input`,value:e,onChange:e=>t(e.target.value),placeholder:`Paste indented SASS syntax here...`,rows:16,language:`sass`,showFileUploadButton:!0,sample:g,downloadFileName:`input.sass`}),f?(0,h.jsx)(`div`,{className:`mt-3 rounded border border-red-300 bg-red-50 p-3 text-sm text-red-700`,children:f}):null]}),(0,h.jsx)(p,{children:(0,h.jsx)(c,{onClick:b,icon:i,iconPosition:`right`,disabled:!e.trim()||v,children:v?`Compiling...`:`Compile`})}),(0,h.jsx)(d,{children:(0,h.jsx)(a,{label:`Compiled CSS`,value:n,readOnly:!0,rows:16,language:`css`,showClearButton:!1,showCopyButton:!0,showDownloadButton:!0,downloadFileName:`compiled.css`,placeholder:`Compiled CSS output appears here...`})})]})}f(_);