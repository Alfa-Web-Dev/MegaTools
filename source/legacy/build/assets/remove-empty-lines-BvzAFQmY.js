import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./ArrowPathIcon-CsrNgr2b.js";import{t as i}from"./Textarea-D63d2z2u.js";import{t as a}from"./Button-DIFakc1b.js";import{n as o,r as s,t as c}from"./Right-BAFGYpFE.js";import{t as l}from"./RenderTool-CqGg35qI.js";import{n as u}from"./useUrlSyncedState-DLqj5Qnw.js";var d=e(t(),1),f=n(),p={inputText:{default:``,type:`string`}};l(()=>{let{state:e,setField:t,reset:n}=u(p),{inputText:l}=e,[m,h]=(0,d.useState)(``);return(0,d.useEffect)(()=>{let e=l.split(`
`).filter(e=>e.trim()!==``);h(e.join(`
`))},[l]),(0,f.jsxs)(s,{children:[(0,f.jsxs)(o,{children:[(0,f.jsx)(i,{label:`Input Text`,rows:10,value:l,onChange:e=>t(`inputText`,e.target.value),placeholder:`Enter your text here...`,sample:`Line 1

Line 2

Line 3`}),(0,f.jsx)(a,{type:`button`,variant:`outline`,icon:r,onClick:n,fullWidth:!0,children:`Reset`})]}),(0,f.jsx)(c,{children:(0,f.jsx)(i,{label:`Result`,rows:10,value:m,readOnly:!0,showClearButton:!1,downloadFileName:`cleaned-text.txt`,placeholder:`Result will appear here...`})})]})});