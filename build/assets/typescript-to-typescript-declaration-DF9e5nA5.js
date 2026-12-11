const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/typescript-BgUFaV8g.js","assets/rolldown-runtime-BCiCTKAo.js","assets/crypto-CtVvfIKn.js","assets/buffer-DYc1ZdWz.js","assets/fs-DUxZ2pu7.js","assets/path-QPKTQdof.js","assets/__vite-browser-external-BwpP9LFt.js"])))=>i.map(i=>d[i]);
import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,t as a}from"./preload-helper-C9GL6vw5.js";import{n as o,r as s,t as c}from"./Right-BAFGYpFE.js";import{t as l}from"./RenderTool-CqGg35qI.js";var u=e(t(),1);i();var d=(e,t,n)=>{let r=``;return{host:{getSourceFile:(r,i)=>r===t?e.createSourceFile(r,n,i,!0):e.createSourceFile(r,``,i,!0),writeFile:(e,t)=>{r=t},getCurrentDirectory:()=>`/`,getCanonicalFileName:e=>e,useCaseSensitiveFileNames:()=>!0,getNewLine:()=>`
`,fileExists:e=>e===t||e.endsWith(`.d.ts`),readFile:e=>e===t?n:``,directoryExists:()=>!0,getDefaultLibFileName:t=>e.getDefaultLibFileName(t),getDefaultLibLocation:()=>`/`},getOutput:()=>r}},f=async t=>{let n=await a(()=>import(`./typescript-BgUFaV8g.js`).then(t=>e(t.t(),1)),__vite__mapDeps([0,1,2,3,4,5,6])),r=n.default??n,i=`input.ts`,o={allowJs:!1,declaration:!0,emitDeclarationOnly:!0,jsx:r.JsxEmit.React,skipDefaultLibCheck:!0,skipLibCheck:!0},{host:s,getOutput:c}=d(r,i,t),l=r.createProgram([i],o,s).emit();if(l.diagnostics.length>0){let e=l.diagnostics.map(e=>typeof e.messageText==`string`?e.messageText:e.messageText.messageText).join(`
`);throw Error(e)}let u=c();if(!u.trim())throw Error(`Failed to generate TypeScript declarations.`);return u},p=n(),m=`export interface Product {
  id: number;
  name: string;
  price: number;
  tags: string[];
  inStock?: boolean;
}

export type ProductList = Product[];

export function formatPrice(product: Product): string {
  return \`\${product.name}: $\${product.price.toFixed(2)}\`;
}

export const DEFAULT_TAGS: string[] = ['featured', 'sale'];`;function h(){let[e,t]=(0,u.useState)(m),[n,i]=(0,u.useState)(``),[a,l]=(0,u.useState)(``);(0,u.useEffect)(()=>{let t=!1,n=async()=>{if(!e.trim())t||(i(``),l(``));else try{let n=await f(e);t||(i(n),l(``))}catch(e){t||(i(``),l(e instanceof Error?e.message:`Failed to generate TypeScript declarations.`))}},r=setTimeout(()=>{n()},300);return()=>{t=!0,clearTimeout(r)}},[e]);let d=n?n.split(`
`).filter(e=>e.trim()).length:0;return(0,p.jsxs)(s,{children:[(0,p.jsx)(o,{children:(0,p.jsx)(r,{name:`typescript-to-typescript-declaration-input`,label:`TypeScript Source`,value:e,onChange:e=>t(e.target.value),language:`typescript`,rows:16,sample:m,showClearButton:!0})}),(0,p.jsxs)(c,{children:[a?(0,p.jsx)(`div`,{className:`p-4 mb-4 text-sm text-red-700 bg-red-50 rounded-lg`,children:a}):(0,p.jsxs)(`div`,{className:`p-4 bg-blue-50 rounded-lg text-center mb-4`,children:[(0,p.jsx)(`p`,{className:`text-sm text-gray-600 mb-1`,children:`Declaration File`}),(0,p.jsx)(`p`,{className:`text-3xl font-bold text-primary-600`,children:d>0?`${d} lines`:`---`}),(0,p.jsx)(`p`,{className:`text-xs text-gray-500 mt-1`,children:`emitDeclarationOnly output (.d.ts)`})]}),(0,p.jsx)(r,{name:`typescript-to-typescript-declaration-output`,label:`TypeScript Declaration Output`,value:n,readOnly:!0,language:`typescript`,rows:16,showCopyButton:!0,showDownloadButton:!0})]})]})}l(h);