import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./react-toastify.esm-DkPqw72L.js";import{t as i}from"./Textarea-D63d2z2u.js";import{t as a}from"./Checkbox-DdoanHl1.js";import{n as o,r as s,t as c}from"./Right-BAFGYpFE.js";import{t as l}from"./RenderTool-CqGg35qI.js";import{t as u}from"./Middle-BHOAE_w0.js";var d=e(t(),1),f=n();l(()=>{let[e,t]=(0,d.useState)(``),[n,l]=(0,d.useState)(``),[p,m]=(0,d.useState)(!0),[h,g]=(0,d.useState)(!0),[_,v]=(0,d.useState)(!0),y=()=>{if(!e.trim())l(``);else try{let t=e;if(p){let e=[],n=0;t=t.replace(/(["'])(?:(?=(\\?))\2.)*?\1/g,t=>{let r=`__STRING_${n}__`;return e[n]=t,n++,r}),t=t.replace(/--[^\n]*/g,``),t=t.replace(/--\[\[[\s\S]*?\]\]/g,``),e.forEach((e,n)=>{t=t.replace(`__STRING_${n}__`,e)})}if(h&&(t=t.replace(/^\s*[\r\n]/gm,``)),_){let e=[],n=0;t=t.replace(/(["'])(?:(?=(\\?))\2.)*?\1/g,t=>{let r=`__STRING_${n}__`;return e[n]=t,n++,r}),t=t.split(`
`).map(e=>e.trim()).join(`
`),t=t.replace(/[ \t]+/g,` `),t=t.replace(/\s*([=+\-*/%^<>~])\s*/g,`$1`),t=t.replace(/\s*([,;:()\[\]{}])\s*/g,`$1`),t=t.replace(/\s*\.\.\s*/g,`..`),t=t.replace(/^\s+|\s+$/gm,``),e.forEach((e,n)=>{t=t.replace(`__STRING_${n}__`,e)})}t=t.replace(/\n{3,}/g,`

`),t=t.trim(),l(t)}catch(e){l(``),r.error(`Error minifying Lua code: `+e.message)}};(0,d.useEffect)(()=>{let e=setTimeout(()=>{y()},300);return()=>clearTimeout(e)},[e,p,h,_]);let{inputSize:b,outputSize:x,difference:S,reductionPercentage:C,inputChars:w,outputChars:T,charsSaved:E}=(()=>{let t=new Blob([e]).size,r=new Blob([n]).size,i=t-r;return{inputSize:t,outputSize:r,difference:i,reductionPercentage:t>0?(i/t*100).toFixed(2):0,inputChars:e.length,outputChars:n.length,charsSaved:e.length-n.length}})();return(0,f.jsxs)(s,{children:[(0,f.jsx)(o,{children:(0,f.jsx)(i,{label:`Lua Code Input`,value:e,onChange:e=>t(e.target.value),placeholder:`Paste your Lua code here...`,rows:15,showFileUploadButton:!0,language:`lua`,downloadFileName:`script.lua`,sample:`-- This is a sample Lua script
-- Function to calculate factorial
function factorial(n)
    if n == 0 then
        return 1
    else
        return n * factorial(n - 1)
    end
end

-- Main program
local number = 5
local result = factorial(number)

print("Factorial of " .. number .. " is " .. result)

-- Table example
local person = {
    name = "John",
    age = 30,
    city = "New York"
}

print(person.name .. " is " .. person.age .. " years old")`})}),(0,f.jsxs)(u,{children:[(0,f.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,f.jsx)(a,{label:`Remove Comments`,checked:p,onChange:()=>m(!p)}),(0,f.jsx)(a,{label:`Remove Empty Lines`,checked:h,onChange:()=>g(!h)}),(0,f.jsx)(a,{label:`Remove Extra Spaces`,checked:_,onChange:()=>v(!_)})]}),(0,f.jsxs)(`div`,{className:`mt-6 flex flex-col gap-2 text-sm text-gray-700`,children:[(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`p`,{children:(0,f.jsx)(`strong`,{children:`Original Size:`})}),(0,f.jsxs)(`p`,{className:`text-gray-600`,children:[(b/1024).toFixed(2),` KB`]}),(0,f.jsxs)(`p`,{className:`text-gray-600`,children:[w,` characters`]})]}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`p`,{children:(0,f.jsx)(`strong`,{children:`Minified Size:`})}),(0,f.jsxs)(`p`,{className:`text-gray-600`,children:[(x/1024).toFixed(2),` KB`]}),(0,f.jsxs)(`p`,{className:`text-gray-600`,children:[T,` characters`]})]}),(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`p`,{children:(0,f.jsx)(`strong`,{children:`Size Reduction:`})}),(0,f.jsxs)(`p`,{className:`text-green-600`,children:[(S/1024).toFixed(2),` KB`]}),(0,f.jsxs)(`p`,{className:`text-green-600`,children:[E,` characters saved`]}),(0,f.jsxs)(`p`,{className:`text-green-600`,children:[C,`% reduction`]})]})]})]}),(0,f.jsx)(c,{children:(0,f.jsx)(i,{label:`Minified Lua Code`,language:`lua`,value:n,readOnly:!0,downloadFileName:`minified.lua`,showClearButton:!1,rows:15})})]})});