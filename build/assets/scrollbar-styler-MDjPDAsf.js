import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./ArrowPathIcon-CsrNgr2b.js";import{t as i}from"./Textarea-D63d2z2u.js";import{t as a}from"./Button-DIFakc1b.js";import{t as o}from"./Input-Dr9wXVXA.js";import{n as s,r as c,t as l}from"./Right-BAFGYpFE.js";import{t as u}from"./RenderTool-CqGg35qI.js";import{n as d}from"./useUrlSyncedState-DLqj5Qnw.js";var f=e(t(),1);function p({width:e,trackColor:t,thumbColor:n,thumbHoverColor:r,radius:i,selector:a}){let o=a?.trim()||`.styled-scroll`,s=Math.max(6,Math.min(24,Number(e)||12)),c=Math.max(0,Math.min(20,Number(i)||8));return`${o} {
  scrollbar-width: thin;
  scrollbar-color: ${n} ${t};
}

${o}::-webkit-scrollbar {
  width: ${s}px;
  height: ${s}px;
}

${o}::-webkit-scrollbar-track {
  background: ${t};
  border-radius: ${c}px;
}

${o}::-webkit-scrollbar-thumb {
  background: ${n};
  border-radius: ${c}px;
}

${o}::-webkit-scrollbar-thumb:hover {
  background: ${r};
}
`}var m=n(),h={width:{default:12,type:`int`,min:6,max:24},radius:{default:8,type:`int`,min:0,max:20},trackColor:{default:`#f1f5f9`,type:`string`},thumbColor:{default:`#64748b`,type:`string`},thumbHoverColor:{default:`#334155`,type:`string`},selector:{default:`.styled-scroll`,type:`string`}};function g(){let{state:e,setField:t,reset:n}=d(h),{width:u,radius:g,trackColor:_,thumbColor:v,thumbHoverColor:y,selector:b}=e,x=(0,f.useMemo)(()=>p({width:u,radius:g,trackColor:_,thumbColor:v,thumbHoverColor:y,selector:b}),[u,g,_,v,y,b]),S=(0,f.useMemo)(()=>({scrollbarWidth:`thin`,scrollbarColor:`${v} ${_}`}),[v,_]);return(0,m.jsxs)(c,{children:[(0,m.jsxs)(s,{children:[(0,m.jsx)(o,{id:`scrollbar-selector`,label:`CSS selector`,value:b,onChange:e=>t(`selector`,e.target.value)}),(0,m.jsx)(o,{id:`scrollbar-width`,label:`Scrollbar width (px)`,type:`number`,min:`6`,max:`24`,value:u,onChange:e=>t(`width`,parseInt(e.target.value,10)||12)}),(0,m.jsx)(o,{id:`scrollbar-radius`,label:`Thumb radius (px)`,type:`number`,min:`0`,max:`20`,value:g,onChange:e=>t(`radius`,parseInt(e.target.value,10)||0)}),(0,m.jsx)(o,{id:`scrollbar-track`,label:`Track color`,value:_,onChange:e=>t(`trackColor`,e.target.value)}),(0,m.jsx)(o,{id:`scrollbar-thumb`,label:`Thumb color`,value:v,onChange:e=>t(`thumbColor`,e.target.value)}),(0,m.jsx)(o,{id:`scrollbar-thumb-hover`,label:`Thumb hover color`,value:y,onChange:e=>t(`thumbHoverColor`,e.target.value)}),(0,m.jsx)(a,{type:`button`,variant:`outline`,icon:r,onClick:n,fullWidth:!0,className:`mt-4`,children:`Reset`})]}),(0,m.jsxs)(l,{children:[(0,m.jsxs)(`div`,{className:`mb-4 overflow-y-auto rounded-lg border border-gray-200 p-3 styled-scroll`,style:{...S,maxHeight:`180px`},children:[(0,m.jsx)(`style`,{children:p({width:u,radius:g,trackColor:_,thumbColor:v,thumbHoverColor:y,selector:`.styled-scroll`})}),Array.from({length:24}).map((e,t)=>(0,m.jsxs)(`p`,{className:`text-sm text-gray-600`,children:[`Scroll preview line `,t+1,`: adjust colors and width, then copy the CSS for your site.`]},t))]}),(0,m.jsx)(i,{name:`scrollbar-styler-output`,label:`Generated CSS`,language:`css`,value:x,readOnly:!0,rows:14,showCopyButton:!0})]})]})}u(g);