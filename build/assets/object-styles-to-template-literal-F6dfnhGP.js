const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/babel-tKOZLinh.js","assets/rolldown-runtime-BCiCTKAo.js","assets/babel-plugin-object-styles-to-template-CS6tCJco.js"])))=>i.map(i=>d[i]);
import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Checkbox-DdoanHl1.js";import{n as a,t as o}from"./preload-helper-C9GL6vw5.js";import{n as s,r as c,t as l}from"./Right-BAFGYpFE.js";import{t as u}from"./RenderTool-CqGg35qI.js";var d=e(t(),1),f=n();a();var p=`import styled from 'styled-components';
import { css } from '@emotion/react';

const colors = {
  white: '#ffffff',
};

const container = css({
  flex: 1,
  padding: 10,
  backgroundColor: 'orange',
  color: colors.white,

  '&:hover': {
    backgroundColor: 'tomato',
  },
});

const FancyButton = styled.button({
  backgroundColor: 'papayawhip',
  borderRadius: 8,
  padding: '12px 20px',
  fontWeight: 600,
});`;function m(){let[t,n]=(0,d.useState)(p),[a,u]=(0,d.useState)(``),[m,h]=(0,d.useState)(``),[g,_]=(0,d.useState)(!0),[v,y]=(0,d.useState)(!0),b=(0,d.useCallback)(async()=>{if(!t.trim())u(``),h(``);else if(!g&&!v)u(t),h(``);else try{let n=await o(()=>import(`./babel-tKOZLinh.js`).then(t=>e(t.default,1)),__vite__mapDeps([0,1])),r=await o(()=>import(`./babel-plugin-object-styles-to-template-CS6tCJco.js`).then(t=>e(t.default,1)),__vite__mapDeps([2,1])),i=r.default??r,a=n.transform(t,{parserOpts:{plugins:[`jsx`]},plugins:[[i,{css:g,styled:v}]],generatorOpts:{compact:!1,comments:!0}});u(a.code??``),h(``)}catch(e){u(``),h(e instanceof Error?e.message:`Failed to convert object styles to template literals.`)}},[t,g,v]);return(0,d.useEffect)(()=>{let e=setTimeout(()=>{b()},300);return()=>clearTimeout(e)},[b]),(0,f.jsxs)(c,{children:[(0,f.jsxs)(s,{children:[(0,f.jsxs)(`div`,{className:`mb-4 flex flex-col gap-3`,children:[(0,f.jsx)(i,{id:`transpile-css-tags`,label:`Transpile css tags`,isChecked:g,onChange:_}),(0,f.jsx)(i,{id:`transpile-styled-tags`,label:`Transpile styled tags`,isChecked:v,onChange:y})]}),(0,f.jsx)(r,{label:`Object Styles Input`,value:t,onChange:e=>n(e.target.value),language:`javascript`,rows:18,sample:p,showFileUploadButton:!0,fileUploadAccepts:`.js,.jsx,.ts,.tsx,.txt`,downloadFileName:`input-styles.js`})]}),(0,f.jsx)(l,{children:(0,f.jsx)(r,{name:`object-styles-output`,label:`Template Literal Output`,value:m?`Error: ${m}`:a,language:`javascript`,readOnly:!0,rows:22,showClearButton:!1,showCopyButton:!m,showDownloadButton:!m,downloadFileName:`output-styles.js`,placeholder:`Converted template literal styles will appear here...`})})]})}u(m);