const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/lib-6v83-P4R.js","assets/rolldown-runtime-BCiCTKAo.js","assets/path-QPKTQdof.js","assets/typescript-BgUFaV8g.js","assets/crypto-CtVvfIKn.js","assets/buffer-DYc1ZdWz.js","assets/fs-DUxZ2pu7.js","assets/__vite-browser-external-BwpP9LFt.js"])))=>i.map(i=>d[i]);
import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Checkbox-DdoanHl1.js";import{n as a,t as o}from"./preload-helper-C9GL6vw5.js";import{n as s,r as c,t as l}from"./Right-BAFGYpFE.js";import{t as u}from"./RenderTool-CqGg35qI.js";var d=e(t(),1),f=n();a();var p=`export interface Product {
  /** Unique product identifier */
  id: number;
  name: string;
  price: number;
  tags: string[];
  inStock?: boolean;
}

export type ProductList = Product[];

export interface CartItem {
  product: Product;
  quantity: number;
}`;function m(){let[e,t]=(0,d.useState)(p),[n,a]=(0,d.useState)(!1),[u,m]=(0,d.useState)(!1),[h,g]=(0,d.useState)(``),[_,v]=(0,d.useState)(0),[y,b]=(0,d.useState)(``);return(0,d.useEffect)(()=>{let t=!1,r=async()=>{if(!e.trim())t||(g(``),v(0),b(``));else try{let{generate:r}=await o(async()=>{let{generate:e}=await import(`./lib-6v83-P4R.js`);return{generate:e}},__vite__mapDeps([0,1,2,3,4,5,6,7])),i=r({sourceText:e,keepComments:n,skipParseJSDoc:u});if(i.errors.length>0)throw Error(i.errors.join(`
`));let a=i.getZodSchemasFile(`./types`).trim(),s=(a.match(/Schema\s*=/g)??[]).length;t||(g(a),v(s),b(``))}catch(e){t||(g(``),v(0),b(e instanceof Error?e.message:`Failed to convert TypeScript to Zod schema.`))}},i=setTimeout(()=>{r()},300);return()=>{t=!0,clearTimeout(i)}},[e,n,u]),(0,f.jsxs)(c,{children:[(0,f.jsxs)(s,{children:[(0,f.jsx)(r,{name:`typescript-to-zod-input`,label:`TypeScript Input`,value:e,onChange:e=>t(e.target.value),language:`typescript`,rows:16,sample:p,showClearButton:!0}),(0,f.jsxs)(`div`,{className:`mt-4 space-y-4`,children:[(0,f.jsx)(i,{id:`keep-tsdoc-comments`,label:`Keep TSDoc comments in generated schemas`,checked:n,onChange:e=>a(e.target.checked)}),(0,f.jsx)(i,{id:`skip-jsdoc-validators`,label:`Skip Zod validators from JSDoc annotations`,checked:u,onChange:e=>m(e.target.checked)})]})]}),(0,f.jsxs)(l,{children:[y?(0,f.jsx)(`div`,{className:`p-4 mb-4 text-sm text-red-700 bg-red-50 rounded-lg`,children:y}):(0,f.jsxs)(`div`,{className:`p-4 bg-blue-50 rounded-lg text-center mb-4`,children:[(0,f.jsx)(`p`,{className:`text-sm text-gray-600 mb-1`,children:`Zod Schemas`}),(0,f.jsx)(`p`,{className:`text-3xl font-bold text-primary-600`,children:_>0?_:`---`}),(0,f.jsx)(`p`,{className:`text-xs text-gray-500 mt-1`,children:_===1?`schema generated`:`schemas generated`})]}),(0,f.jsx)(r,{name:`typescript-to-zod-output`,label:`Zod Schema Output`,value:h,readOnly:!0,language:`typescript`,rows:16,showCopyButton:!0,showDownloadButton:!0})]})]})}u(m);