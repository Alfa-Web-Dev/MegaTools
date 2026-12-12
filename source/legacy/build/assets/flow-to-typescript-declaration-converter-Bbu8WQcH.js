import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";import{n as c}from"./flowToTypescript-BVxLChLy.js";var l=e(t(),1),u=n(),d=`// @flow

export type Product = {
  sku: string,
  title: string,
  price: number,
  tags: Array<string>,
};

export function formatPrice(product: Product): string {
  return \`\${product.title}: $\${product.price.toFixed(2)}\`;
}

export const DEFAULT_TAGS: Array<string> = ['featured', 'sale'];`;function f(){let[e,t]=(0,l.useState)(d),[n,s]=(0,l.useState)(``),[f,p]=(0,l.useState)(``);return(0,l.useEffect)(()=>{let t=!1,n=async()=>{if(!e.trim())s(``),p(``);else try{let n=await c(e);t||(s(n),p(``))}catch(e){t||(s(``),p(e instanceof Error?e.message:`Failed to convert Flow to TypeScript declarations.`))}},r=setTimeout(()=>{n()},300);return()=>{t=!0,clearTimeout(r)}},[e]),(0,u.jsxs)(a,{children:[(0,u.jsx)(i,{children:(0,u.jsx)(r,{label:`Flow Input`,value:e,onChange:e=>t(e.target.value),language:`javascript`,rows:18,sample:d,showFileUploadButton:!0,fileUploadAccepts:`.js,.jsx,.flow,.txt`,downloadFileName:`input.flow.js`})}),(0,u.jsx)(o,{children:(0,u.jsx)(r,{name:`flow-to-typescript-declaration-output`,label:`TypeScript Declaration Output (.d.ts)`,value:f?`Error: ${f}`:n,language:`typescript`,readOnly:!0,rows:22,showClearButton:!1,showCopyButton:!f,showDownloadButton:!f,downloadFileName:`output.d.ts`,placeholder:`Generated declaration file will appear here...`})})]})}s(f);