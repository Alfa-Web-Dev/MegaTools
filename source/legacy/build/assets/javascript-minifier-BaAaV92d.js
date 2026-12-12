import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./react-toastify.esm-DkPqw72L.js";import{t as i}from"./Textarea-D63d2z2u.js";import{t as a}from"./Button-DIFakc1b.js";import{n as o,r as s,t as c}from"./Right-BAFGYpFE.js";import{t as l}from"./RenderTool-CqGg35qI.js";var u=e(t(),1),d=n(),f=`function greet(name) {
  // This is a comment
  console.log("Hello, " + name + "!");
  /*
   * Multi-line comment block
   */
  const message = "Welcome to JavaScript";
  return message;
}

const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(function(n) {
  return n * 2;
});

class Calculator {
  add(a, b) {
    return a + b;
  }
}

const calc = new Calculator();
console.log(calc.add(5, 10));
`;function p(e){if(!e.trim())return``;try{let t=e;return t=t.replace(/\/\/.*$/gm,``),t=t.replace(/\/\*[\s\S]*?\*\//g,``),t=t.replace(/^\s*[\r\n]/gm,``),t=t.replace(/\s*([{}();,+\-*/=%!<>?:&|^~])\s*/g,`$1`),t=t.replace(/}\s*else\s*{/g,`}else{`),t=t.replace(/}\s*catch\s*\(/g,`}catch(`),t=t.replace(/}\s*finally\s*{/g,`}finally{`),t=t.replace(/;\s*}/g,`}`),t=t.replace(/\s+/g,` `).trim(),t}catch(e){throw Error(`Failed to minify JavaScript: `+e.message)}}function m(e){try{return Function(e),!0}catch{return!1}}function h(){let[e,t]=(0,u.useState)(``),[n,l]=(0,u.useState)(``),h=(0,u.useCallback)(()=>{if(!e.trim())r.warning(`Please enter some JavaScript code to minify.`);else try{let t=p(e);l(t);let n=new Blob([e]).size,i=new Blob([t]).size,a=n>0?Math.round((1-i/n)*100):0;r.success(`Minified! Reduced by ${a}% (${n} -> ${i} bytes)`)}catch(e){r.error(e.message||`Failed to minify JavaScript.`)}},[e]),g=n&&e.trim()?m(n):null;return(0,d.jsxs)(s,{children:[(0,d.jsxs)(o,{children:[(0,d.jsx)(i,{language:`javascript`,label:`Raw JavaScript Code`,value:e,onChange:e=>t(e.target.value),placeholder:`Enter your JavaScript code here...`,rows:14,sample:f,showFileUploadButton:!0}),(0,d.jsx)(`div`,{className:`mt-4`,children:(0,d.jsx)(a,{onClick:h,size:`large`,children:`Minify`})})]}),(0,d.jsxs)(c,{children:[(0,d.jsx)(i,{language:`javascript`,label:`Minified JavaScript`,value:n,readOnly:!0,rows:14,showClearButton:!1,downloadFileName:`script.min.js`}),e.trim()&&n&&(0,d.jsxs)(`div`,{className:`mt-4 space-y-2`,children:[(0,d.jsxs)(`div`,{className:`flex gap-4 text-sm`,children:[(0,d.jsxs)(`span`,{className:`text-gray-600`,children:[`Original:`,` `,(0,d.jsxs)(`strong`,{children:[new Blob([e]).size.toLocaleString(),` `,`bytes`]})]}),(0,d.jsxs)(`span`,{className:`text-gray-600`,children:[`Minified:`,` `,(0,d.jsxs)(`strong`,{children:[new Blob([n]).size.toLocaleString(),` `,`bytes`]})]}),(0,d.jsxs)(`span`,{className:`text-green-600`,children:[`Saved:`,` `,(0,d.jsxs)(`strong`,{children:[Math.round((1-new Blob([n]).size/new Blob([e]).size)*100),`%`]})]})]}),g!==null&&(0,d.jsx)(`div`,{className:`text-sm ${g?`text-green-600`:`text-red-600`}`,children:g?`JavaScript syntax is valid`:`Warning: syntax issues detected in output`})]})]})]})}l(h);