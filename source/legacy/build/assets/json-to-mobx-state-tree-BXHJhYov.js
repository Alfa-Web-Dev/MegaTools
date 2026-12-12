const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/babel-tKOZLinh.js","assets/rolldown-runtime-BCiCTKAo.js"])))=>i.map(i=>d[i]);
import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,t as a}from"./preload-helper-C9GL6vw5.js";import{n as o,r as s,t as c}from"./Right-BAFGYpFE.js";import{t as l}from"./RenderTool-CqGg35qI.js";var u=e(t(),1),d=n();i();var f=`{
  "id": 1042,
  "title": "Weekly Planner",
  "isPublished": true,
  "tags": ["productivity", "notes"],
  "author": {
    "name": "Alex Morgan",
    "email": "alex.morgan@example.com"
  },
  "tasks": [
    {
      "id": 1,
      "label": "Draft outline",
      "done": false
    },
    {
      "id": 2,
      "label": "Review feedback",
      "done": true
    }
  ]
}`,p=e=>typeof e!=`object`||!e||Array.isArray(e)?0:Object.keys(e).length;function m(){let[t,n]=(0,u.useState)(f),[i,l]=(0,u.useState)(``),[m,h]=(0,u.useState)(0),[g,_]=(0,u.useState)(``);return(0,u.useEffect)(()=>{let n=setTimeout(async()=>{if(!t.trim())l(``),h(0),_(``);else try{let n=JSON.parse(t);if(typeof n!=`object`||!n||Array.isArray(n))throw Error(`Input must be a JSON object at the root level.`);let r=await a(()=>import(`./babel-tKOZLinh.js`).then(t=>e(t.default,1)),__vite__mapDeps([0,1])),i=(await a(()=>import(`./babel-plugin-js-to-mobx-state-tree-BSl2KHeY.js`),[])).default,o=`import { types as t } from 'mobx-state-tree';\n\n${r.transform(`const MyModel = ${JSON.stringify(n)}`,{plugins:[i],generatorOpts:{compact:!1,comments:!1}}).code??``}`;l(o),h(p(n)),_(``)}catch(e){l(``),h(0),_(e instanceof Error?e.message:`Failed to convert JSON to MobX State Tree model.`)}},300);return()=>{clearTimeout(n)}},[t]),(0,d.jsxs)(s,{children:[(0,d.jsx)(o,{children:(0,d.jsx)(r,{label:`JSON Input`,value:t,onChange:e=>n(e.target.value),language:`json`,rows:26,sample:f,showFileUploadButton:!0,fileUploadAccepts:`.json,.txt`,downloadFileName:`sample.json`,placeholder:`Paste sample JSON to generate a MobX State Tree model...`})}),(0,d.jsxs)(c,{children:[(0,d.jsxs)(`div`,{className:`p-4 bg-blue-50 rounded-lg text-center mb-4`,children:[(0,d.jsx)(`p`,{className:`text-sm text-gray-600 mb-1`,children:`Root Model Fields`}),(0,d.jsx)(`p`,{className:`text-3xl font-bold text-primary-600`,children:g?`---`:m}),(0,d.jsx)(`p`,{className:`text-xs text-gray-500 mt-1`,children:`Top-level properties mapped to MST types`})]}),(0,d.jsx)(r,{name:`json-to-mobx-state-tree-output`,label:`MobX State Tree Output`,value:g?`Error: ${g}`:i,language:`javascript`,readOnly:!0,rows:22,showClearButton:!1,showCopyButton:!g,showDownloadButton:!g,downloadFileName:`mobx-state-tree-model.js`,placeholder:`Generated MobX State Tree model code will appear here...`})]})]})}l(m);