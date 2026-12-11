const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/babel-tKOZLinh.js","assets/rolldown-runtime-BCiCTKAo.js"])))=>i.map(i=>d[i]);
import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Checkbox-DdoanHl1.js";import{n as a,t as o}from"./preload-helper-C9GL6vw5.js";import{n as s,r as c,t as l}from"./Right-BAFGYpFE.js";import{t as u}from"./RenderTool-CqGg35qI.js";var d=e(t(),1),f=n();a();var p=`type Product = {
  id: number;
  name: string;
  price: number;
  inStock: boolean;
};

interface CartItem {
  product: Product;
  quantity: number;
}

export function getLineTotal(item: CartItem): number {
  return item.product.price * item.quantity;
}

const greeting: string = 'Hello from TypeScript';
const ids: Array<number> = [1, 2, 3];

export { greeting, ids };`;function m(){let[t,n]=(0,d.useState)(p),[a,u]=(0,d.useState)(``),[m,h]=(0,d.useState)(``),[g,_]=(0,d.useState)(!0),v=(0,d.useCallback)(async()=>{if(!t.trim())u(``),h(``);else try{let n=(await o(()=>import(`./babel-tKOZLinh.js`).then(t=>e(t.default,1)),__vite__mapDeps([0,1]))).transform(t,{filename:`input.ts`,presets:[],plugins:[[`transform-typescript`,{isTSX:!0,allExtensions:!0}]],parserOpts:{plugins:[`typescript`,`jsx`]},generatorOpts:{retainLines:!g,compact:!1,comments:!0}});u(n.code??``),h(``)}catch(e){u(``),h(e instanceof Error?e.message:`Failed to convert TypeScript to JavaScript.`)}},[t,g]);return(0,d.useEffect)(()=>{let e=setTimeout(()=>{v()},300);return()=>clearTimeout(e)},[v]),(0,f.jsxs)(c,{children:[(0,f.jsxs)(s,{children:[(0,f.jsx)(`div`,{className:`mb-4`,children:(0,f.jsx)(i,{id:`pretty-output`,label:`Pretty output (remove types instead of preserving spacing)`,isChecked:g,onChange:_})}),(0,f.jsx)(r,{label:`TypeScript Input`,value:t,onChange:e=>n(e.target.value),language:`typescript`,rows:16,sample:p,showFileUploadButton:!0,fileUploadAccepts:`.ts,.tsx,.txt`,downloadFileName:`input.ts`})]}),(0,f.jsx)(l,{children:(0,f.jsx)(r,{name:`typescript-to-javascript-output`,label:`JavaScript Output`,value:m?`Error: ${m}`:a,language:`javascript`,readOnly:!0,rows:20,showClearButton:!1,showCopyButton:!m,showDownloadButton:!m,downloadFileName:`output.js`,placeholder:`Converted JavaScript will appear here...`})})]})}u(m);