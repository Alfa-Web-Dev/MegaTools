const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/lib-DcAxILLZ.js","assets/rolldown-runtime-BCiCTKAo.js","assets/picocolors.browser-B0YPIbk5.js","assets/colors-R__0nss3.js","assets/postcss-9cPHAEIp.js","assets/fs-DUxZ2pu7.js","assets/path-QPKTQdof.js","assets/__vite-browser-external-BwpP9LFt.js","assets/es-BpqCsIvF.js","assets/postcss-nested-x0ToWsPX.js"])))=>i.map(i=>d[i]);
import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Checkbox-DdoanHl1.js";import{n as a,t as o}from"./preload-helper-C9GL6vw5.js";import{t as s}from"./Input-Dr9wXVXA.js";import{n as c,r as l,t as u}from"./Right-BAFGYpFE.js";import{t as d}from"./RenderTool-CqGg35qI.js";var f=e(t(),1),p=n();a();var m=`.hero {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 20rem;
  background-color: #1d4ed8;
  color: #ffffff;
  padding: 2rem;
}

.hero-title {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
}`,h=e=>`/*
 Based on TailwindCSS recommendations,
 consider using classes instead of the \`@apply\` directive
 @see https://tailwindcss.com/docs/reusing-styles#avoiding-premature-abstraction
*/
${e}`;function g(){let[t,n]=(0,f.useState)(m),[a,d]=(0,f.useState)(``),[g,_]=(0,f.useState)(``),[v,y]=(0,f.useState)(`16`),[b,x]=(0,f.useState)(!1),S=(0,f.useRef)(null),C=(0,f.useRef)(``),w=(0,f.useMemo)(()=>{let e=v.trim()===``?null:parseInt(v,10);return{remInPx:Number.isNaN(e)?null:e,arbitraryPropertiesIsEnabled:b}},[v,b]),T=(0,f.useCallback)(async()=>{let t=JSON.stringify(w);if(S.current&&C.current===t)return S.current;let[{TailwindConverter:n},r]=await Promise.all([o(()=>import(`./lib-DcAxILLZ.js`).then(t=>e(t.default,1)),__vite__mapDeps([0,1,2,3,4,5,6,7,8])),o(()=>import(`./postcss-nested-x0ToWsPX.js`).then(t=>e(t.default,1)),__vite__mapDeps([9,1,4,5,2,6,7]))]);return S.current=new n({postCSSPlugins:[r.default],...w}),C.current=t,S.current},[w]),E=(0,f.useCallback)(async()=>{if(!t.trim())d(``),_(``);else try{let e=await(await T()).convertCSS(t);d(h(e.convertedRoot.toString())),_(``)}catch(e){d(``),_(e instanceof Error?e.message:`Failed to convert CSS to Tailwind.`)}},[t,T]);return(0,f.useEffect)(()=>{let e=setTimeout(()=>{E()},400);return()=>clearTimeout(e)},[E]),(0,p.jsxs)(l,{children:[(0,p.jsxs)(c,{children:[(0,p.jsxs)(`div`,{className:`mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2`,children:[(0,p.jsx)(s,{id:`rem-in-px`,label:`Root font size in pixels (rem conversion)`,type:`number`,min:1,value:v,onChange:e=>y(e.target.value),placeholder:`16`}),(0,p.jsx)(`div`,{className:`flex items-end`,children:(0,p.jsx)(i,{id:`arbitrary-properties`,label:`Enable arbitrary properties`,checked:b,onChange:e=>x(e.target.checked)})})]}),(0,p.jsx)(r,{label:`CSS Input`,value:t,onChange:e=>n(e.target.value),language:`css`,rows:16,sample:m,showFileUploadButton:!0,fileUploadAccepts:`.css`,downloadFileName:`styles.css`})]}),(0,p.jsx)(u,{children:(0,p.jsx)(r,{name:`css-to-tailwind-output`,label:`Tailwind CSS Output`,value:g?`Error: ${g}`:a,language:`css`,readOnly:!0,rows:20,showClearButton:!1,showCopyButton:!g,showDownloadButton:!g,downloadFileName:`tailwind.css`,placeholder:`Converted Tailwind @apply CSS will appear here...`})})]})}d(g);