import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Input-Dr9wXVXA.js";import{t as a}from"./Select-XOYaq_7P.js";import{t as o}from"./RenderTool-CqGg35qI.js";var s=e(t(),1),c=n(),l=[{label:`Classic checkmark`,value:`classic`},{label:`Filled rounded`,value:`filled`},{label:`Animated bounce`,value:`bounce`},{label:`Material ripple`,value:`material`}];function u(e,t,n,r,i,a){let o=Math.max(14,t),s=n,c=r,l=Math.max(0,i),u=Math.max(.1,a),d=`.omt-checkbox {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  cursor: pointer;
  user-select: none;
}

.omt-checkbox__input {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
}

.omt-checkbox__box {
  position: relative;
  display: inline-block;
  width: ${o}px;
  height: ${o}px;
  border: 2px solid ${c};
  border-radius: ${l}px;
  background: #fff;
  transition: background ${u}s ease, border-color ${u}s ease, transform ${u}s ease;
  flex-shrink: 0;
}

.omt-checkbox__input:focus-visible + .omt-checkbox__box {
  outline: 2px solid ${s};
  outline-offset: 2px;
}

.omt-checkbox__label {
  font-size: 0.95rem;
  color: #374151;
}`,f=``;return f=e===`classic`?`
.omt-checkbox__box::after {
  content: "";
  position: absolute;
  left: ${Math.round(o*.28)}px;
  top: ${Math.round(o*.12)}px;
  width: ${Math.round(o*.25)}px;
  height: ${Math.round(o*.45)}px;
  border: solid #fff;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg) scale(0);
  transition: transform ${u}s ease;
}

.omt-checkbox__input:checked + .omt-checkbox__box {
  background: ${s};
  border-color: ${s};
}

.omt-checkbox__input:checked + .omt-checkbox__box::after {
  transform: rotate(45deg) scale(1);
}`:e===`filled`?`
.omt-checkbox__box::after {
  content: "";
  position: absolute;
  inset: ${Math.round(o*.22)}px;
  background: #fff;
  border-radius: ${Math.max(1,l-2)}px;
  transform: scale(0);
  transition: transform ${u}s ease;
}

.omt-checkbox__input:checked + .omt-checkbox__box {
  background: ${s};
  border-color: ${s};
}

.omt-checkbox__input:checked + .omt-checkbox__box::after {
  transform: scale(1);
}`:e===`bounce`?`
.omt-checkbox__box::after {
  content: "✓";
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: ${Math.round(o*.62)}px;
  line-height: 1;
  transform: scale(0);
  transition: transform ${u}s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.omt-checkbox__input:checked + .omt-checkbox__box {
  background: ${s};
  border-color: ${s};
  animation: omt-checkbox-pop ${u}s ease;
}

.omt-checkbox__input:checked + .omt-checkbox__box::after {
  transform: scale(1);
}

@keyframes omt-checkbox-pop {
  0% { transform: scale(1); }
  40% { transform: scale(1.12); }
  100% { transform: scale(1); }
}`:`
.omt-checkbox__box::before {
  content: "";
  position: absolute;
  inset: -6px;
  border-radius: 50%;
  background: ${s};
  opacity: 0;
  transform: scale(0.4);
  transition: opacity ${u}s ease, transform ${u}s ease;
}

.omt-checkbox__box::after {
  content: "";
  position: absolute;
  left: ${Math.round(o*.28)}px;
  top: ${Math.round(o*.12)}px;
  width: ${Math.round(o*.25)}px;
  height: ${Math.round(o*.45)}px;
  border: solid ${s};
  border-width: 0 2px 2px 0;
  transform: rotate(45deg) scale(0);
  transition: transform ${u}s ease;
}

.omt-checkbox__input:checked + .omt-checkbox__box {
  border-color: ${s};
}

.omt-checkbox__input:checked + .omt-checkbox__box::before {
  opacity: 0.15;
  transform: scale(1);
}

.omt-checkbox__input:checked + .omt-checkbox__box::after {
  transform: rotate(45deg) scale(1);
}`,{html:`<label class="omt-checkbox">
  <input type="checkbox" class="omt-checkbox__input" />
  <span class="omt-checkbox__box" aria-hidden="true"></span>
  <span class="omt-checkbox__label">Accept terms</span>
</label>`,css:`${d}${f}`}}function d(){let[e,t]=(0,s.useState)(`classic`),[n,o]=(0,s.useState)(22),[d,f]=(0,s.useState)(`#2563eb`),[p,m]=(0,s.useState)(`#9ca3af`),[h,g]=(0,s.useState)(4),[_,v]=(0,s.useState)(.25),[y,b]=(0,s.useState)(!0),{html:x,css:S}=(0,s.useMemo)(()=>u(e,n,d,p,h,_),[e,n,d,p,h,_]),C=(0,s.useMemo)(()=>`${x}\n\n<style>\n${S}\n</style>`,[x,S]);return(0,c.jsxs)(`div`,{className:`mx-auto max-w-6xl`,id:`for-dusk-tests`,children:[(0,c.jsx)(`style`,{children:S}),(0,c.jsxs)(`div`,{className:`grid grid-cols-1 gap-6 lg:grid-cols-2`,children:[(0,c.jsxs)(`div`,{className:`space-y-4`,children:[(0,c.jsx)(a,{id:`checkbox-style`,label:`Checkbox style`,value:e,options:l,onChange:e=>t(e.target.value)}),(0,c.jsx)(i,{id:`checkbox-size`,type:`number`,min:`14`,max:`48`,label:`Size (px)`,value:n,onChange:e=>o(Math.max(14,Number(e.target.value)||22))}),(0,c.jsxs)(`div`,{className:`grid grid-cols-1 gap-4 md:grid-cols-2`,children:[(0,c.jsx)(i,{id:`checkbox-accent`,type:`color`,label:`Accent color`,value:d,onChange:e=>f(e.target.value)}),(0,c.jsx)(i,{id:`checkbox-border`,type:`color`,label:`Border color`,value:p,onChange:e=>m(e.target.value)})]}),(0,c.jsxs)(`div`,{className:`grid grid-cols-1 gap-4 md:grid-cols-2`,children:[(0,c.jsx)(i,{id:`checkbox-radius`,type:`number`,min:`0`,max:`24`,label:`Border radius (px)`,value:h,onChange:e=>g(Math.max(0,Number(e.target.value)||0))}),(0,c.jsx)(i,{id:`checkbox-duration`,type:`number`,min:`0.1`,max:`2`,step:`0.05`,label:`Animation duration (s)`,value:_,onChange:e=>v(Math.max(.1,Number(e.target.value)||.25))})]})]}),(0,c.jsxs)(`div`,{className:`space-y-4`,children:[(0,c.jsxs)(`div`,{className:`space-y-2`,children:[(0,c.jsx)(`div`,{className:`text-lg font-semibold text-gray-800`,children:`Preview`}),(0,c.jsx)(`div`,{className:`flex min-h-[10rem] items-center justify-center rounded-md border border-gray-300 bg-gray-50 p-6`,children:(0,c.jsxs)(`label`,{className:`omt-checkbox`,children:[(0,c.jsx)(`input`,{type:`checkbox`,className:`omt-checkbox__input`,checked:y,onChange:e=>b(e.target.checked)}),(0,c.jsx)(`span`,{className:`omt-checkbox__box`,"aria-hidden":`true`}),(0,c.jsx)(`span`,{className:`omt-checkbox__label`,children:`Sample checkbox`})]})})]}),(0,c.jsx)(r,{name:`css-checkbox-output`,label:`HTML & CSS`,value:C,rows:14,language:`html`,readOnly:!0,showCopyButton:!0,downloadFileName:`checkbox.html`})]})]})]})}o(d);