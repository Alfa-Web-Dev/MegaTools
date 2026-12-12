import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Input-Dr9wXVXA.js";import{t as a}from"./Select-XOYaq_7P.js";import{t as o}from"./RenderTool-CqGg35qI.js";var s=e(t(),1),c=n(),l=[{label:`Spinning ring`,value:`ring`},{label:`Dual ring`,value:`dual-ring`},{label:`Bouncing dots`,value:`dots`},{label:`Pulse circle`,value:`pulse`},{label:`Bar stripe`,value:`bar`},{label:`Orbit dots`,value:`orbit`}];function u(e,t,n,r){let i=Math.max(16,t),a=Math.max(.4,r),o=Math.max(6,Math.round(i/3)),s=`<div class="omt-loader" role="status" aria-label="Loading">
  <span class="omt-loader__spinner"></span>
</div>`,c=``;switch(e){case`dual-ring`:c=`.omt-loader__spinner {
  width: ${i}px;
  height: ${i}px;
  border-radius: 50%;
  border: 3px solid transparent;
  border-top-color: ${n};
  border-bottom-color: ${n};
  animation: omt-dual-spin ${a}s linear infinite;
}

@keyframes omt-dual-spin {
  to { transform: rotate(360deg); }
}`;break;case`dots`:s=`<div class="omt-loader omt-loader--dots" role="status" aria-label="Loading">
  <span></span><span></span><span></span>
</div>`,c=`.omt-loader--dots {
  display: inline-flex;
  gap: ${Math.round(o/2)}px;
  align-items: center;
}

.omt-loader--dots span {
  width: ${o}px;
  height: ${o}px;
  border-radius: 50%;
  background: ${n};
  animation: omt-dots-bounce ${a}s ease-in-out infinite;
}

.omt-loader--dots span:nth-child(2) {
  animation-delay: ${(a/3).toFixed(2)}s;
}

.omt-loader--dots span:nth-child(3) {
  animation-delay: ${(a*2/3).toFixed(2)}s;
}

@keyframes omt-dots-bounce {
  0%, 80%, 100% { transform: translateY(0); opacity: 0.45; }
  40% { transform: translateY(-${Math.round(o/2)}px); opacity: 1; }
}`;break;case`pulse`:c=`.omt-loader__spinner {
  width: ${i}px;
  height: ${i}px;
  border-radius: 50%;
  background: ${n};
  animation: omt-pulse ${a}s ease-in-out infinite;
}

@keyframes omt-pulse {
  0% { transform: scale(0.75); opacity: 0.6; }
  50% { transform: scale(1); opacity: 1; }
  100% { transform: scale(0.75); opacity: 0.6; }
}`;break;case`bar`:c=`.omt-loader__spinner {
  width: ${i*2}px;
  height: ${Math.max(4,Math.round(i/6))}px;
  background: linear-gradient(90deg, ${n} 25%, transparent 25%, transparent 50%, ${n} 50%, ${n} 75%, transparent 75%);
  background-size: ${i}px 100%;
  animation: omt-bar-slide ${a}s linear infinite;
}

@keyframes omt-bar-slide {
  to { background-position: ${i}px 0; }
}`;break;case`orbit`:c=`.omt-loader__spinner {
  width: ${i}px;
  height: ${i}px;
  position: relative;
  animation: omt-orbit-spin ${a*1.5}s linear infinite;
}

.omt-loader__spinner::before,
.omt-loader__spinner::after {
  content: "";
  position: absolute;
  width: ${Math.round(i/4)}px;
  height: ${Math.round(i/4)}px;
  border-radius: 50%;
  background: ${n};
  top: 50%;
  left: 50%;
  margin: -${Math.round(i/8)}px 0 0 -${Math.round(i/8)}px;
}

.omt-loader__spinner::after {
  transform: rotate(120deg) translate(${Math.round(i/2.2)}px);
}

.omt-loader__spinner::before {
  transform: rotate(240deg) translate(${Math.round(i/2.2)}px);
}

@keyframes omt-orbit-spin {
  to { transform: rotate(360deg); }
}`;break;default:c=`.omt-loader__spinner {
  width: ${i}px;
  height: ${i}px;
  border-radius: 50%;
  border: 3px solid ${n}33;
  border-top-color: ${n};
  animation: omt-ring-spin ${a}s linear infinite;
}

@keyframes omt-ring-spin {
  to { transform: rotate(360deg); }
}`}let l=e===`dots`?c:`.omt-loader {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.omt-loader__spinner {
  display: inline-block;
}\n\n${c}`;return{html:s,css:l}}function d(){let[e,t]=(0,s.useState)(`ring`),[n,o]=(0,s.useState)(40),[d,f]=(0,s.useState)(`#2563eb`),[p,m]=(0,s.useState)(.9),{html:h,css:g}=(0,s.useMemo)(()=>u(e,n,d,p),[e,n,d,p]),_=(0,s.useMemo)(()=>`${h}\n\n<style>\n${g}\n</style>`,[h,g]);return(0,c.jsxs)(`div`,{className:`mx-auto max-w-6xl`,id:`for-dusk-tests`,children:[(0,c.jsx)(`style`,{children:g}),(0,c.jsxs)(`div`,{className:`grid grid-cols-1 gap-6 lg:grid-cols-2`,children:[(0,c.jsxs)(`div`,{className:`space-y-4`,children:[(0,c.jsx)(a,{id:`loader-type`,label:`Loader type`,value:e,options:l,onChange:e=>t(e.target.value)}),(0,c.jsx)(i,{id:`loader-size`,type:`number`,min:`16`,max:`120`,label:`Size (px)`,value:n,onChange:e=>o(Math.max(16,Number(e.target.value)||40))}),(0,c.jsx)(i,{id:`loader-color`,type:`color`,label:`Color`,value:d,onChange:e=>f(e.target.value)}),(0,c.jsx)(i,{id:`loader-speed`,type:`number`,min:`0.4`,max:`4`,step:`0.1`,label:`Animation duration (s)`,value:p,onChange:e=>m(Math.max(.4,Number(e.target.value)||.9))})]}),(0,c.jsxs)(`div`,{className:`space-y-4`,children:[(0,c.jsxs)(`div`,{className:`space-y-2`,children:[(0,c.jsx)(`div`,{className:`text-lg font-semibold text-gray-800`,children:`Preview`}),(0,c.jsx)(`div`,{className:`flex min-h-[10rem] items-center justify-center rounded-md border border-gray-300 bg-gray-50 p-6`,children:e===`dots`?(0,c.jsxs)(`div`,{className:`omt-loader omt-loader--dots`,role:`status`,"aria-label":`Loading`,children:[(0,c.jsx)(`span`,{}),(0,c.jsx)(`span`,{}),(0,c.jsx)(`span`,{})]}):(0,c.jsx)(`div`,{className:`omt-loader`,role:`status`,"aria-label":`Loading`,children:(0,c.jsx)(`span`,{className:`omt-loader__spinner`})})})]}),(0,c.jsx)(r,{name:`css-loader-output`,label:`HTML & CSS`,value:_,rows:14,language:`html`,readOnly:!0,showCopyButton:!0,downloadFileName:`loader.html`})]})]})]})}o(d);