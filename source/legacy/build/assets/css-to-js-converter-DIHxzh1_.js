const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/postcss-68tkNZmk.js","assets/rolldown-runtime-BCiCTKAo.js","assets/postcss-9cPHAEIp.js","assets/fs-DUxZ2pu7.js","assets/picocolors.browser-B0YPIbk5.js","assets/path-QPKTQdof.js","assets/__vite-browser-external-BwpP9LFt.js","assets/postcss-js-CRMDMeyQ.js"])))=>i.map(i=>d[i]);
import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Checkbox-DdoanHl1.js";import{n as a,t as o}from"./preload-helper-C9GL6vw5.js";import{n as s,r as c,t as l}from"./Right-BAFGYpFE.js";import{t as u}from"./RenderTool-CqGg35qI.js";var d=e(t(),1),f=n();a();var p=`.card {
  display: flex;
  flex-direction: column;
  background-color: #ffffff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.card-title {
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 8px;
}

.card:hover {
  transform: translateY(-2px);
}`,m=e=>e.replace(/-([a-z])/g,(e,t)=>t.toUpperCase()),h=e=>Array.isArray(e)?e.map(e=>h(e)):e&&typeof e==`object`?Object.fromEntries(Object.entries(e).map(([e,t])=>[m(e),h(t)])):e;function g(){let[e,t]=(0,d.useState)(p),[n,a]=(0,d.useState)(``),[u,m]=(0,d.useState)(``),[g,_]=(0,d.useState)(!1),[v,y]=(0,d.useState)(!1),b=(0,d.useCallback)(async()=>{if(!e.trim())a(``),m(``);else try{let t=(await o(async()=>{let{default:e}=await import(`./postcss-68tkNZmk.js`);return{default:e}},__vite__mapDeps([0,1,2,3,4,5,6]))).default,n=(await o(async()=>{let{default:e}=await import(`./postcss-js-CRMDMeyQ.js`);return{default:e}},__vite__mapDeps([7,1,2,3,4,5,6]))).default,r=t.parse(e),i=n.objectify(r);(g||v)&&(i=h(i));let s=JSON.stringify(i,null,2);a(`const converted = ${s};`),m(``)}catch(e){a(``),m(e instanceof Error?e.message:`Failed to convert CSS to JavaScript.`)}},[e,g,v]);return(0,d.useEffect)(()=>{let e=setTimeout(()=>{b()},300);return()=>clearTimeout(e)},[b]),(0,f.jsxs)(c,{children:[(0,f.jsxs)(s,{children:[(0,f.jsxs)(`div`,{className:`mb-4 flex flex-col gap-3`,children:[(0,f.jsx)(i,{id:`react-native-compatible`,label:`React Native compatible (camelCase property names)`,checked:g,onChange:e=>_(e.target.checked)}),(0,f.jsx)(i,{id:`clean-property-names`,label:`Clean property names (camelCase keys)`,checked:v,onChange:e=>y(e.target.checked)})]}),(0,f.jsx)(r,{label:`CSS Input`,value:e,onChange:e=>t(e.target.value),language:`css`,rows:16,sample:p,showFileUploadButton:!0,fileUploadAccepts:`.css`,downloadFileName:`styles.css`})]}),(0,f.jsx)(l,{children:(0,f.jsx)(r,{name:`css-to-js-output`,label:`JavaScript Output`,value:u?`Error: ${u}`:n,language:`javascript`,readOnly:!0,rows:20,showClearButton:!1,showCopyButton:!u,showDownloadButton:!u,downloadFileName:`styles.js`,placeholder:`Converted JavaScript style object will appear here...`})})]})}u(g);