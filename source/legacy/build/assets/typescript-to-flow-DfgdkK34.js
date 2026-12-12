const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/lib-CZT55Lnq.js","assets/rolldown-runtime-BCiCTKAo.js","assets/lib-CmyzJ44V.js","assets/picocolors.browser-B0YPIbk5.js","assets/path-QPKTQdof.js","assets/util-B5GNKmEC.js","assets/inherits_browser-eEJO7r4I.js","assets/is-typed-array-B176gS5h.js","assets/lodash-DUeH4qlV.js","assets/typescript-CXeIvL6x.js","assets/crypto-CtVvfIKn.js","assets/buffer-DYc1ZdWz.js","assets/fs-DUxZ2pu7.js","assets/__vite-browser-external-BwpP9LFt.js"])))=>i.map(i=>d[i]);
import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,t as a}from"./preload-helper-C9GL6vw5.js";import{n as o,r as s,t as c}from"./Right-BAFGYpFE.js";import{t as l}from"./RenderTool-CqGg35qI.js";var u=e(t(),1);i();var d=async t=>{let[n,r]=await Promise.all([a(()=>import(`./lib-CZT55Lnq.js`).then(t=>e(t.default,1)),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13])),a(()=>import(`./typescript-CXeIvL6x.js`).then(t=>e(t.t(),1)),__vite__mapDeps([9,1,10,11,12,4,13]))]),i=n.default??n,o=r.default??r,{compiler:s,beautify:c}=i,l={noLib:!0,target:o.ScriptTarget.Latest},u=(e,t,n,r)=>{let i=o.transform(o.createSourceFile(e,t,n,!0),s.getTransformers(r),l).transformed[0],a=o.createPrinter().printFile(i);return o.createSourceFile(e,a,n,!0)};s.reset();let d=o.createProgram([`file.ts`],l,{getSourceFile(e,n){if(e===`file.ts`)return u(`file.ts`,t,n)},writeFile(){},getCurrentDirectory(){return`/`},getCanonicalFileName(e){return e},useCaseSensitiveFileNames(){return!0},getNewLine(){return`
`},fileExists(e){return e===`file.ts`},readFile(e){return e===`file.ts`?t:void 0},directoryExists(){return!1},getDefaultLibFileName(e){return o.getDefaultLibFileName(e)},getDefaultLibLocation(){return``}});s.setChecker(d.getTypeChecker());let f=d.getSourceFile(`file.ts`);if(!f)throw Error(`Failed to parse TypeScript input.`);let p=s.compile(f);if(!p?.trim())throw Error(`Failed to convert TypeScript to Flow.`);try{return c(p)}catch{return p}},f=n(),p=`export type UserRole = 'admin' | 'editor' | 'viewer';

export interface UserProfile {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  active: boolean;
  tags?: string[];
}

export type UserMap = Record<string, UserProfile>;

export function formatUser(user: UserProfile): string {
  return user.active ? user.name : 'Inactive user';
}`;function m(){let[e,t]=(0,u.useState)(p),[n,i]=(0,u.useState)(``),[a,l]=(0,u.useState)(``);return(0,u.useEffect)(()=>{let t=!1,n=async()=>{if(!e.trim())i(``),l(``);else try{let n=await d(e);t||(i(n),l(``))}catch(e){t||(i(``),l(e instanceof Error?e.message:`Failed to convert TypeScript to Flow.`))}},r=setTimeout(()=>{n()},300);return()=>{t=!0,clearTimeout(r)}},[e]),(0,f.jsxs)(s,{children:[(0,f.jsx)(o,{children:(0,f.jsx)(r,{label:`TypeScript Input`,value:e,onChange:e=>t(e.target.value),language:`typescript`,rows:18,sample:p,showFileUploadButton:!0,fileUploadAccepts:`.ts,.tsx,.txt`,downloadFileName:`input.ts`})}),(0,f.jsx)(c,{children:(0,f.jsx)(r,{name:`typescript-to-flow-output`,label:`Flow Output`,value:a?`Error: ${a}`:n,language:`javascript`,readOnly:!0,rows:22,showClearButton:!1,showCopyButton:!a,showDownloadButton:!a,downloadFileName:`output.flow.js`,placeholder:`Converted Flow definitions will appear here...`})})]})}l(m);