import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./ArrowPathIcon-CsrNgr2b.js";import{t as i}from"./Textarea-D63d2z2u.js";import{t as a}from"./Checkbox-DdoanHl1.js";import{t as o}from"./Button-DIFakc1b.js";import{n as s,r as c,t as l}from"./Right-BAFGYpFE.js";import{t as u}from"./RenderTool-CqGg35qI.js";import{n as d}from"./useUrlSyncedState-DLqj5Qnw.js";import{t as f}from"./Middle-BHOAE_w0.js";import{t as p}from"./lib-D8cxKDgj.js";var m=e(t(),1),h=n(),g={preserveComments:{default:!1,type:`bool`}};u(()=>{let{state:e,setField:t,reset:n}=d(g),{preserveComments:u}=e,[_,v]=(0,m.useState)(``),[y,b]=(0,m.useState)(``);(0,m.useEffect)(()=>{if(_.trim())try{let e=p(_,{comments:u}).css;b(e)}catch{b(``)}else b(``)},[_,u]);let{inputSize:x,outputSize:S,difference:C}=(()=>{let e=new Blob([_]).size,t=new Blob([y]).size;return{inputSize:e,outputSize:t,difference:e-t}})();return(0,h.jsxs)(c,{children:[(0,h.jsx)(s,{children:(0,h.jsx)(i,{label:`Input CSS`,value:_,onChange:e=>v(e.target.value),placeholder:`Paste your CSS here...`,rows:10,showFileUploadButton:!0,language:`css`,downloadFileName:`style.css`,sample:`/* Global Styles */
body {
    margin: 0;
    padding: 0;
    font-family: 'Arial', sans-serif;
    background-color: #f5f5f5;
    color: #333333;
}

/* Header Styles */
header {
    background-color: #4CAF50;
    padding: 20px;
    text-align: center;
    color: white;
}

header h1 {
    margin: 0;
    font-size: 2em;
}

/* Navigation Styles */
nav {
    background-color: #333333;
    padding: 10px;
}

nav ul {
    margin: 0;
    padding: 0;
    list-style-type: none;
    display: flex;
    justify-content: space-around;
}

nav ul li {
    margin: 0;
}

nav ul li a {
    color: white;
    text-decoration: none;
    padding: 10px 20px;
    display: block;
}

nav ul li a:hover {
    background-color: #575757;
}

/* Main Content Styles */
main {
    padding: 20px;
}

main h2 {
    font-size: 1.5em;
    color: #4CAF50;
}

main p {
    line-height: 1.6;
    margin-bottom: 20px;
}

/* Button Styles */
button {
    background-color: #4CAF50;
    border: none;
    color: white;
    padding: 10px 20px;
    text-align: center;
    text-decoration: none;
    display: inline-block;
    font-size: 16px;
    margin: 4px 2px;
    cursor: pointer;
}

button:hover {
    background-color: #45a049;
}

/* Footer Styles */
footer {
    background-color: #333333;
    color: white;
    text-align: center;
    padding: 10px;
    position: fixed;
    left: 0;
    bottom: 0;
    width: 100%;
}
`})}),(0,h.jsxs)(f,{children:[(0,h.jsx)(a,{label:`Preserve comments`,isChecked:u,onChange:()=>t(`preserveComments`,!u)}),(0,h.jsxs)(`div`,{className:`flex justify-between gap-4 text-sm text-gray-700 md:flex-col`,style:{width:`100px`},children:[(0,h.jsxs)(`div`,{children:[(0,h.jsx)(`p`,{children:(0,h.jsx)(`strong`,{children:`Original Size:`})}),(0,h.jsxs)(`p`,{className:`text-gray-600`,children:[(x/1024).toFixed(2),` KB`]}),(0,h.jsxs)(`p`,{className:`text-gray-600`,children:[_.length,` characters`]})]}),(0,h.jsxs)(`div`,{children:[(0,h.jsx)(`p`,{children:(0,h.jsx)(`strong`,{children:`Minified Size:`})}),(0,h.jsxs)(`p`,{className:`text-gray-600`,children:[(S/1024).toFixed(2),` KB`]}),(0,h.jsxs)(`p`,{className:`text-gray-600`,children:[y.length,` characters`]})]}),(0,h.jsxs)(`div`,{children:[(0,h.jsx)(`p`,{children:(0,h.jsx)(`strong`,{children:`Size Reduction:`})}),(0,h.jsxs)(`p`,{className:`text-green-600`,children:[(C/1024).toFixed(2),` KB`]}),(0,h.jsxs)(`p`,{className:`text-green-600`,children:[C,` characters`]}),(0,h.jsx)(`p`,{className:`text-green-600`,children:x>0?`${(C/x*100).toFixed(2)}% reduction`:`0% reduction`})]})]}),(0,h.jsx)(o,{type:`button`,variant:`outline`,icon:r,onClick:n,fullWidth:!0,children:`Reset`})]}),(0,h.jsx)(l,{children:(0,h.jsx)(i,{label:`Minified CSS`,language:`css`,value:y,readOnly:!0,downloadFileName:`styles.css`,showClearButton:!1,rows:10,className:`w-full p-2 bg-gray-100 border rounded`})})]})});