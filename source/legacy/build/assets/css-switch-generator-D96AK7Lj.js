import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Input-Dr9wXVXA.js";import{t as a}from"./Select-XOYaq_7P.js";import{t as o}from"./RenderTool-CqGg35qI.js";var s=e(t(),1),c=n(),l=[{label:`iOS style`,value:`ios`},{label:`Material Design`,value:`material`},{label:`Minimal flat`,value:`minimal`},{label:`Neon glow`,value:`neon`}];function u(e,t,n,r,i,a){let o=Math.max(36,t),s=Math.max(18,n),c=s-4,l=o-s,u=Math.max(.1,a),d=`.omt-switch {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  user-select: none;
}

.omt-switch__input {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
}

.omt-switch__track {
  position: relative;
  display: inline-block;
  width: ${o}px;
  height: ${s}px;
  border-radius: ${s}px;
  background: ${i};
  transition: background ${u}s ease, box-shadow ${u}s ease;
  flex-shrink: 0;
}

.omt-switch__knob {
  position: absolute;
  top: 2px;
  left: 2px;
  width: ${c}px;
  height: ${c}px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
  transition: transform ${u}s ease, width ${u}s ease;
}

.omt-switch__input:focus-visible + .omt-switch__track {
  outline: 2px solid ${r};
  outline-offset: 2px;
}

.omt-switch__input:checked + .omt-switch__track {
  background: ${r};
}

.omt-switch__input:checked + .omt-switch__track .omt-switch__knob {
  transform: translateX(${l}px);
}

.omt-switch__label {
  font-size: 0.95rem;
  color: #374151;
}`,f=``;return e===`material`?f=`
.omt-switch__track {
  opacity: 0.85;
}

.omt-switch__input:checked + .omt-switch__track .omt-switch__knob {
  width: ${c+6}px;
  border-radius: ${c/2}px;
}

.omt-switch__input:not(:checked) + .omt-switch__track .omt-switch__knob {
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.35);
}`:e===`minimal`?f=`
.omt-switch__track {
  border: 2px solid ${i};
  background: transparent;
  box-sizing: border-box;
}

.omt-switch__knob {
  background: ${i};
  box-shadow: none;
  top: 50%;
  left: 2px;
  transform: translateY(-50%);
}

.omt-switch__input:checked + .omt-switch__track {
  border-color: ${r};
  background: transparent;
}

.omt-switch__input:checked + .omt-switch__track .omt-switch__knob {
  background: ${r};
  transform: translate(${l}px, -50%);
}`:e===`neon`&&(f=`
.omt-switch__track {
  background: #1f2937;
}

.omt-switch__input:checked + .omt-switch__track {
  background: ${r};
  box-shadow: 0 0 12px ${r}, 0 0 24px ${r}55;
}

.omt-switch__input:checked + .omt-switch__track .omt-switch__knob {
  box-shadow: 0 0 8px #fff;
}`),{html:`<label class="omt-switch">
  <input type="checkbox" class="omt-switch__input" role="switch" />
  <span class="omt-switch__track" aria-hidden="true">
    <span class="omt-switch__knob"></span>
  </span>
  <span class="omt-switch__label">Enable notifications</span>
</label>`,css:`${d}${f}`}}function d(){let[e,t]=(0,s.useState)(`ios`),[n,o]=(0,s.useState)(52),[d,f]=(0,s.useState)(28),[p,m]=(0,s.useState)(`#22c55e`),[h,g]=(0,s.useState)(`#d1d5db`),[_,v]=(0,s.useState)(.25),[y,b]=(0,s.useState)(!0),{html:x,css:S}=(0,s.useMemo)(()=>u(e,n,d,p,h,_),[e,n,d,p,h,_]),C=(0,s.useMemo)(()=>`${x}\n\n<style>\n${S}\n</style>`,[x,S]);return(0,c.jsxs)(`div`,{className:`mx-auto max-w-6xl`,id:`for-dusk-tests`,children:[(0,c.jsx)(`style`,{children:S}),(0,c.jsxs)(`div`,{className:`grid grid-cols-1 gap-6 lg:grid-cols-2`,children:[(0,c.jsxs)(`div`,{className:`space-y-4`,children:[(0,c.jsx)(a,{id:`switch-style`,label:`Switch style`,value:e,options:l,onChange:e=>t(e.target.value)}),(0,c.jsxs)(`div`,{className:`grid grid-cols-1 gap-4 md:grid-cols-2`,children:[(0,c.jsx)(i,{id:`switch-width`,type:`number`,min:`36`,max:`80`,label:`Track width (px)`,value:n,onChange:e=>o(Math.max(36,Number(e.target.value)||52))}),(0,c.jsx)(i,{id:`switch-height`,type:`number`,min:`18`,max:`40`,label:`Track height (px)`,value:d,onChange:e=>f(Math.max(18,Number(e.target.value)||28))})]}),(0,c.jsxs)(`div`,{className:`grid grid-cols-1 gap-4 md:grid-cols-2`,children:[(0,c.jsx)(i,{id:`switch-on-color`,type:`color`,label:`On color`,value:p,onChange:e=>m(e.target.value)}),(0,c.jsx)(i,{id:`switch-off-color`,type:`color`,label:`Off color`,value:h,onChange:e=>g(e.target.value)})]}),(0,c.jsx)(i,{id:`switch-duration`,type:`number`,min:`0.1`,max:`2`,step:`0.05`,label:`Transition duration (s)`,value:_,onChange:e=>v(Math.max(.1,Number(e.target.value)||.25))})]}),(0,c.jsxs)(`div`,{className:`space-y-4`,children:[(0,c.jsxs)(`div`,{className:`space-y-2`,children:[(0,c.jsx)(`div`,{className:`text-lg font-semibold text-gray-800`,children:`Preview`}),(0,c.jsx)(`div`,{className:`flex min-h-[10rem] items-center justify-center rounded-md border border-gray-300 p-6 ${e===`neon`?`bg-gray-900`:`bg-gray-50`}`,children:(0,c.jsxs)(`label`,{className:`omt-switch`,children:[(0,c.jsx)(`input`,{type:`checkbox`,className:`omt-switch__input`,role:`switch`,checked:y,onChange:e=>b(e.target.checked)}),(0,c.jsx)(`span`,{className:`omt-switch__track`,"aria-hidden":`true`,children:(0,c.jsx)(`span`,{className:`omt-switch__knob`})}),(0,c.jsx)(`span`,{className:`omt-switch__label ${e===`neon`?`text-gray-100`:``}`,children:`Sample switch`})]})})]}),(0,c.jsx)(r,{name:`css-switch-output`,label:`HTML & CSS`,value:C,rows:14,language:`html`,readOnly:!0,showCopyButton:!0,downloadFileName:`switch.html`})]})]})]})}o(d);