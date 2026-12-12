const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/babel-tKOZLinh.js","assets/rolldown-runtime-BCiCTKAo.js"])))=>i.map(i=>d[i]);
import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Checkbox-DdoanHl1.js";import{n as a,t as o}from"./preload-helper-C9GL6vw5.js";import{n as s,r as c,t as l}from"./Right-BAFGYpFE.js";import{t as u}from"./RenderTool-CqGg35qI.js";var d=e(t(),1),f=n();a();var p=`// @flow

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

export { formatUser, type User };`,m=e=>e.replace(/^\s*export\s+type\s+\{[^}]*\}\s*;?\s*$/gm,``).replace(/export\s*\{([^}]*)\}/g,(e,t)=>{let n=t.split(`,`).map(e=>e.trim()).filter(e=>e&&!/^type\s/.test(e)).join(`, `);return n?`export { ${n} }`:``}).replace(/import\s*\{([^}]*)\}\s*from/g,(e,t)=>{let n=t.split(`,`).map(e=>e.trim()).filter(e=>e&&!/^type\s/.test(e)).join(`, `);return n?`import { ${n} } from`:`/* type-only import removed */ void 0; //`});function h(){let[t,n]=(0,d.useState)(p),[a,u]=(0,d.useState)(``),[h,g]=(0,d.useState)(``),[_,v]=(0,d.useState)(!0),[y,b]=(0,d.useState)(!0),x=(0,d.useCallback)(async()=>{if(!t.trim())u(``),g(``);else if(!_&&!/@flow\b/.test(t))u(t),g(``);else try{let n=await o(()=>import(`./babel-tKOZLinh.js`).then(t=>e(t.default,1)),__vite__mapDeps([0,1])),r=m(t),i=n.transform(r,{parserOpts:{plugins:[`flow`,`flowComments`,`jsx`]},plugins:[[`transform-flow-strip-types`,{all:_}]],generatorOpts:{retainLines:!y,compact:!1,comments:!0}});u(i.code??``),g(``)}catch(e){u(``),g(e instanceof Error?e.message:`Failed to convert Flow to JavaScript.`)}},[t,_,y]);return(0,d.useEffect)(()=>{let e=setTimeout(()=>{x()},300);return()=>clearTimeout(e)},[x]),(0,f.jsxs)(c,{children:[(0,f.jsxs)(s,{children:[(0,f.jsxs)(`div`,{className:`mb-4 flex flex-col gap-3`,children:[(0,f.jsx)(i,{id:`strip-all-annotations`,label:`Strip annotations without @flow pragma`,checked:_,onChange:e=>v(e.target.checked)}),(0,f.jsx)(i,{id:`pretty-output`,label:`Pretty output (remove types instead of spacing)`,checked:y,onChange:e=>b(e.target.checked)})]}),(0,f.jsx)(r,{label:`Flow Input`,value:t,onChange:e=>n(e.target.value),language:`javascript`,rows:16,sample:p,showFileUploadButton:!0,fileUploadAccepts:`.js,.jsx,.flow,.txt`,downloadFileName:`input.flow.js`})]}),(0,f.jsx)(l,{children:(0,f.jsx)(r,{name:`flow-to-js-output`,label:`JavaScript Output`,value:h?`Error: ${h}`:a,language:`javascript`,readOnly:!0,rows:20,showClearButton:!1,showCopyButton:!h,showDownloadButton:!h,downloadFileName:`output.js`,placeholder:`Converted JavaScript will appear here...`})})]})}u(h);