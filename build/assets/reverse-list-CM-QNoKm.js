import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Input-Dr9wXVXA.js";import{t as a}from"./Select-XOYaq_7P.js";import{n as o,r as s,t as c}from"./Right-BAFGYpFE.js";import{t as l}from"./RenderTool-CqGg35qI.js";var u=e(t(),1),d=n(),f=`argument
pollution
emphasis
vehicle
family
property
preference
studio
suggestion
accident
analyst
permission
reaction
promotion
quantity
inspection
chemistry
conclusion
confusion
memory`;l(()=>{let[e,t]=(0,u.useState)(``),[n,l]=(0,u.useState)(`character`),[p,m]=(0,u.useState)(`
`),[h,g]=(0,u.useState)(`
`),[_,v]=(0,u.useState)(``),y=[{value:`character`,label:`String Separator`},{value:`regex`,label:`Regexp Separator`}],b=()=>{if(!e.trim()){v(``);return}let t;try{if(n===`regex`){let n=new RegExp(p);t=e.split(n)}else t=e.split(p)}catch{v(`Invalid separator`);return}t=t.filter(e=>e!==void 0),t.length===0?v(``):v(t.reverse().join(h))};return(0,u.useEffect)(()=>{b()},[e,n,p,h]),(0,d.jsxs)(s,{children:[(0,d.jsx)(o,{children:(0,d.jsxs)(`div`,{className:`space-y-5`,children:[(0,d.jsx)(r,{label:`Input List`,placeholder:`Enter your list items...`,value:e,onChange:e=>t(e.target.value),rows:10,showClearButton:!0,sample:f}),(0,d.jsxs)(`div`,{className:`grid grid-cols-1 md:grid-cols-2 gap-4`,children:[(0,d.jsx)(a,{label:`Split Mode`,value:n,onChange:e=>l(e.target.value),options:y}),(0,d.jsx)(i,{label:`Input Separator`,value:p,onChange:e=>m(e.target.value),placeholder:n===`regex`?`e.g., /[;,]/`:`e.g., \\n`})]}),(0,d.jsx)(i,{label:`Output Separator`,value:h,onChange:e=>g(e.target.value),placeholder:`e.g., \\\\n or , `})]})}),(0,d.jsxs)(c,{children:[(0,d.jsx)(r,{label:`Reversed List`,value:_,onChange:()=>{},rows:14,readOnly:!0,downloadFileName:`reversed-list.txt`}),_&&(0,d.jsxs)(`div`,{className:`text-sm text-gray-500 mt-2`,children:[`Items:`,` `,_.split(h).filter(e=>e.trim()).length]})]})]})});