import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Input-Dr9wXVXA.js";import{t as a}from"./Select-XOYaq_7P.js";import{t as o}from"./RenderTool-CqGg35qI.js";var s=e(t(),1),c=n(),l=[{label:`Subtle`,value:`subtle`},{label:`Medium`,value:`medium`},{label:`Heavy`,value:`heavy`}],u=[{label:`Slow (3s)`,value:`3`},{label:`Normal (1.5s)`,value:`1.5`},{label:`Fast (0.8s)`,value:`0.8`},{label:`Very Fast (0.3s)`,value:`0.3`}];function d(e,t,n,r,i){if(!e.trim())return`/* Enter some text to generate glitch effect */`;let a=`${n}s`,o=t===`heavy`?`4px`:`2px`,s=t===`heavy`?`8px`:`4px`,c=t===`subtle`?`1px`:`3px`,l=t===`heavy`?8:5;return`.glitch-text {
    position: relative;
    display: inline-block;
    font-size: 2rem;
    font-weight: bold;
    color: ${r};
    animation: glitch-skew ${a} infinite linear alternate-reverse;
}

.glitch-text::before,
.glitch-text::after {
    content: attr(data-text);
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
}

.glitch-text::before {
    color: ${i};
    animation: glitch-before ${a} infinite linear alternate-reverse;
    clip-path: inset(0 0 50% 0);
}

.glitch-text::after {
    color: ${r};
    animation: glitch-after ${a} infinite linear alternate-reverse;
    clip-path: inset(50% 0 0 0);
}

@keyframes glitch-skew {
${Array.from({length:l},(e,n)=>{let r=Math.round(n/(l-1)*100),i=(Math.random()*(t===`heavy`?8:4)-(t===`heavy`?4:2)).toFixed(1),a=(Math.random()*2-1).toFixed(1);(Math.random()*(t===`heavy`?8:4)-(t===`heavy`?4:2)).toFixed(1),(Math.random()*2-1).toFixed(1);let o=(Math.random()*(t===`heavy`?6:3)-(t===`heavy`?3:1.5)).toFixed(1);(Math.random()*(t===`heavy`?6:3)-(t===`heavy`?3:1.5)).toFixed(1);let s=Math.random()*100,c=Math.random()*100;return`    ${r}% {
        transform: translate(${i}px, ${a}px) skew(${o}deg);
        clip-path: inset(${Math.min(s,c)}% 0 ${100-Math.max(s,c)}% 0);
    }`}).join(`
`)}
}

@keyframes glitch-before {
    0% { transform: translate(0); }
    20% { transform: translate(-${o}, ${c}); }
    40% { transform: translate(${s}, -1px); }
    60% { transform: translate(-${c}, ${s}); }
    80% { transform: translate(${o}, -${c}); }
    100% { transform: translate(-${s}, ${o}); }
}

@keyframes glitch-after {
    0% { transform: translate(0); }
    20% { transform: translate(${s}, -${c}); }
    40% { transform: translate(-${o}, ${s}); }
    60% { transform: translate(${c}, -${o}); }
    80% { transform: translate(-${s}, ${c}); }
    100% { transform: translate(${o}, ${s}); }
}`}function f(e){return`<div class="glitch-text" data-text="${e.replace(/"/g,`&quot;`)}">${e}</div>`}function p(){let[e,t]=(0,s.useState)(`GLITCH`),[n,o]=(0,s.useState)(`medium`),[p,m]=(0,s.useState)(`1.5`),[h,g]=(0,s.useState)(`#ff0000`),[_,v]=(0,s.useState)(`#00ffff`),y=(0,s.useMemo)(()=>d(e,n,p,h,_),[e,n,p,h,_]);(0,s.useMemo)(()=>f(e),[e]);let b=(0,s.useMemo)(()=>{let e=document.createElement(`style`);return e.textContent=y,y},[y]);return(0,c.jsx)(`div`,{className:`mx-auto max-w-6xl`,id:`for-dusk-tests`,children:(0,c.jsxs)(`div`,{className:`grid grid-cols-1 gap-6 lg:grid-cols-2`,children:[(0,c.jsxs)(`div`,{className:`space-y-4`,children:[(0,c.jsx)(r,{id:`glitch-input`,label:`Input Text`,value:e,onChange:e=>t(e.target.value),placeholder:`Enter text to glitch...`,sample:`GLITCH EFFECT`,language:`text`,rows:3}),(0,c.jsxs)(`div`,{className:`grid grid-cols-1 gap-4 md:grid-cols-2`,children:[(0,c.jsx)(a,{id:`glitch-intensity`,label:`Intensity`,value:n,options:l,onChange:e=>o(e.target.value)}),(0,c.jsx)(a,{id:`glitch-speed`,label:`Speed`,value:p,options:u,onChange:e=>m(e.target.value)})]}),(0,c.jsxs)(`div`,{className:`grid grid-cols-1 gap-4 md:grid-cols-2`,children:[(0,c.jsx)(i,{id:`color1`,type:`color`,label:`Primary Color`,value:h,onChange:e=>g(e.target.value)}),(0,c.jsx)(i,{id:`color2`,type:`color`,label:`Secondary Color`,value:_,onChange:e=>v(e.target.value)})]})]}),(0,c.jsxs)(`div`,{className:`space-y-4`,children:[(0,c.jsxs)(`div`,{className:`space-y-2`,children:[(0,c.jsx)(`div`,{className:`text-lg font-semibold text-gray-800`,children:`Live Preview`}),(0,c.jsxs)(`div`,{className:`h-32 w-full rounded-md border border-gray-300 bg-gray-900 flex items-center justify-center overflow-hidden`,children:[(0,c.jsx)(`style`,{children:b}),(0,c.jsx)(`div`,{className:`glitch-text`,"data-text":e||`GLITCH`,style:{color:h,animation:`glitch-skew ${p}s infinite linear alternate-reverse`},children:e||`GLITCH`})]})]}),(0,c.jsx)(r,{name:`css-output`,label:`Generated CSS`,value:y,rows:8,language:`css`,readOnly:!0,showFileUploadButton:!1,downloadFileName:`glitch-effect.css`})]})]})})}o(p);