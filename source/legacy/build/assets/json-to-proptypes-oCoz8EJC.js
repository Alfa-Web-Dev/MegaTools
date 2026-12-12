const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/babel-tKOZLinh.js","assets/rolldown-runtime-BCiCTKAo.js"])))=>i.map(i=>d[i]);
import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,t as a}from"./preload-helper-C9GL6vw5.js";import{t as o}from"./Input-Dr9wXVXA.js";import{n as s,r as c,t as l}from"./Right-BAFGYpFE.js";import{t as u}from"./RenderTool-CqGg35qI.js";var d=e(t(),1),f=n();i();var p=`{
  "product_id": "prd_204",
  "title": "Desk Lamp",
  "in_stock": true,
  "price": 49.99,
  "tags": ["home", "lighting"],
  "dimensions": {
    "width_cm": 18,
    "height_cm": 42
  },
  "reviews": [
    {
      "author": "Sam Rivera",
      "rating": 5,
      "comment": "Bright and sturdy."
    }
  ]
}`;function m(e){let t=e.trim().replace(/[^a-zA-Z0-9_]/g,``);return t?/^[A-Za-z_]/.test(t)?t:`PropTypes${t}`:`ComponentPropTypes`}function h(e){return(e.match(/PropTypes\./g)??[]).length}function g(){let[t,n]=(0,d.useState)(p),[i,u]=(0,d.useState)(`ProductPropTypes`),[g,_]=(0,d.useState)(``),[v,y]=(0,d.useState)(0),[b,x]=(0,d.useState)(``);return(0,d.useEffect)(()=>{let n=setTimeout(async()=>{if(!t.trim())_(``),y(0),x(``);else try{let n=JSON.parse(t);if(typeof n!=`object`||!n||Array.isArray(n))throw Error(`Input must be a JSON object at the root level.`);let r=await a(()=>import(`./babel-tKOZLinh.js`).then(t=>e(t.default,1)),__vite__mapDeps([0,1])),o=(await a(()=>import(`./babel-plugin-json-to-proptypes-BBqPVWdE.js`),[])).default,s=m(i),c=(r.transform(`export default ${JSON.stringify(n)}`,{plugins:[o],generatorOpts:{compact:!1,comments:!1}}).code??``).replace(/^export default /,`const ${s} = `).trim(),l=`import PropTypes from 'prop-types';\n\n${c}\n\nexport default ${s};`;_(l),y(h(c)),x(``)}catch(e){_(``),y(0),x(e instanceof Error?e.message:`Failed to convert JSON to React PropTypes.`)}},300);return()=>{clearTimeout(n)}},[t,i]),(0,f.jsxs)(c,{children:[(0,f.jsxs)(s,{children:[(0,f.jsx)(`div`,{className:`mb-4`,children:(0,f.jsx)(o,{id:`proptypes-export-name`,label:`PropTypes Export Name`,value:i,onChange:e=>u(e.target.value),placeholder:`ProductPropTypes`})}),(0,f.jsx)(r,{label:`JSON Input`,value:t,onChange:e=>n(e.target.value),language:`json`,rows:22,sample:p,showFileUploadButton:!0,fileUploadAccepts:`.json,.txt`,downloadFileName:`sample.json`,placeholder:`Paste JSON to generate React PropTypes shape definitions...`})]}),(0,f.jsxs)(l,{children:[(0,f.jsxs)(`div`,{className:`mb-4 rounded-lg bg-blue-50 p-4 text-center`,children:[(0,f.jsx)(`p`,{className:`mb-1 text-sm text-gray-600`,children:`PropTypes Validators`}),(0,f.jsx)(`p`,{className:`text-3xl font-bold text-primary-600`,children:b?`---`:v}),(0,f.jsx)(`p`,{className:`mt-1 text-xs text-gray-500`,children:`Runtime validators inferred from your JSON structure`})]}),(0,f.jsx)(r,{name:`json-to-proptypes-output`,label:`PropTypes Output`,value:b?`Error: ${b}`:g,language:`javascript`,readOnly:!0,rows:24,showClearButton:!1,showCopyButton:!b,showDownloadButton:!b,downloadFileName:`prop-types.js`,placeholder:`Generated React PropTypes definitions will appear here...`})]})]})}u(g);