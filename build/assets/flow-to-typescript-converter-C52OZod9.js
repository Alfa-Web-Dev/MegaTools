import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{t as c}from"./flowToTypescript-BVxLChLy.js";var l=e(t(),1),u=n(),d=`// @flow

type User = {
  id: number,
  name: string,
  active: boolean,
};

function formatUser(user: User): string {
  return user.active ? user.name : 'Inactive user';
}

const count: number = 3;
const labels: Array<string> = ['alpha', 'beta', 'gamma'];

export { formatUser, type User };`;function f(){let[e,t]=(0,l.useState)(d),[n,s]=(0,l.useState)(``),[f,p]=(0,l.useState)(``);return(0,l.useEffect)(()=>{let t=!1,n=async()=>{if(!e.trim())s(``),p(``);else try{let n=await c(e);t||(s(n),p(``))}catch(e){t||(s(``),p(e instanceof Error?e.message:`Failed to convert Flow to TypeScript.`))}},r=setTimeout(()=>{n()},300);return()=>{t=!0,clearTimeout(r)}},[e]),(0,u.jsxs)(a,{children:[(0,u.jsx)(i,{children:(0,u.jsx)(r,{label:`Flow Input`,value:e,onChange:e=>t(e.target.value),language:`javascript`,rows:18,sample:d,showFileUploadButton:!0,fileUploadAccepts:`.js,.jsx,.flow,.txt`,downloadFileName:`input.flow.js`})}),(0,u.jsx)(o,{children:(0,u.jsx)(r,{name:`flow-to-typescript-output`,label:`TypeScript Output`,value:f?`Error: ${f}`:n,language:`typescript`,readOnly:!0,rows:22,showClearButton:!1,showCopyButton:!f,showDownloadButton:!f,downloadFileName:`output.ts`,placeholder:`Converted TypeScript will appear here...`})})]})}s(f);