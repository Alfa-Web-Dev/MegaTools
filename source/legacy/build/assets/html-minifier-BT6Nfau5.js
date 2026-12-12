import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./react-toastify.esm-DkPqw72L.js";import{t as i}from"./Textarea-D63d2z2u.js";import{t as a}from"./Checkbox-DdoanHl1.js";import{n as o,r as s,t as c}from"./Right-BAFGYpFE.js";import{t as l}from"./RenderTool-YAIM1mRL.js";var u=e(t(),1),d=n();l(()=>{let[e,t]=(0,u.useState)(``),[n,l]=(0,u.useState)(``),[f,p]=(0,u.useState)({removeComments:!0,removeWhitespace:!0,removeEmptyAttributes:!0});(0,u.useEffect)(()=>{e.trim()?m():l(``)},[e,f]);let m=()=>{try{let t=e;f.removeComments&&(t=t.replace(/<!--[\s\S]*?-->/g,``)),f.removeWhitespace&&(t=t.replace(/\s+/g,` `).trim(),t=t.replace(/>\s+</g,`><`)),f.removeEmptyAttributes&&(t=t.replace(/(\w+)="\s*"/g,``)),f.removeQuotes&&(t=t.replace(/(\w+)="(\w+)"/g,`$1=$2`)),l(t)}catch(e){l(``),r.error(`Failed to minify HTML: `+e.message)}},h=e=>{p(t=>({...t,[e]:!t[e]}))},{inputSize:g,outputSize:_,difference:v}=(()=>{let t=new Blob([e]).size,r=new Blob([n]).size;return{inputSize:t,outputSize:r,difference:t-r}})();return(0,d.jsxs)(s,{children:[(0,d.jsxs)(o,{children:[(0,d.jsx)(i,{name:`html-minifier-input`,label:`Input HTML`,value:e,onChange:e=>t(e.target.value),placeholder:`Paste your HTML here...`,rows:10,showFileUploadButton:!0,language:`html`,downloadFileName:`index.html`,sample:`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sample HTML</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
        }
    </style>
</head>
<body>
    <header>
        <h1>Welcome to My Website</h1>
        <nav>
            <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
        </nav>
    </header>

    <main>
        <section id="home">
            <h2>Home</h2>
            <p>Welcome to our homepage. Here you'll find all the latest information.</p>
        </section>

        <section id="about">
            <h2>About Us</h2>
            <p>We are a company dedicated to providing the best service to our customers.</p>
        </section>

        <section id="contact">
            <h2>Contact Us</h2>
            <form>
                <label for="name">Name:</label>
                <input type="text" id="name" name="name" required>

                <label for="email">Email:</label>
                <input type="email" id="email" name="email" required>

                <label for="message">Message:</label>
                <textarea id="message" name="message" required></textarea>

                <button type="submit">Send</button>
            </form>
        </section>
    </main>

    <footer>
        <p>&copy; 2024 My Website. All rights reserved.</p>
    </footer>
</body>
</html>`}),(0,d.jsx)(`div`,{className:`flex flex-col gap-2`,children:Object.keys(f).map(e=>(0,d.jsx)(a,{label:e.replace(/([A-Z])/g,` $1`).replace(/^./,e=>e.toUpperCase()),isChecked:f[e],onChange:()=>h(e)},e))}),(0,d.jsxs)(`div`,{className:`flex flex-col gap-1 text-sm text-gray-700`,children:[(0,d.jsxs)(`p`,{className:`font-medium`,children:[`Original: `,(g/1024).toFixed(2),` KB (`,e.length,` chars)`]}),(0,d.jsxs)(`p`,{className:`font-medium`,children:[`Minified: `,(_/1024).toFixed(2),` KB (`,n.length,` chars)`]}),(0,d.jsxs)(`p`,{className:`font-medium text-green-600`,children:[`Saved: `,(v/1024).toFixed(2),` KB (`,v,` `,`chars,`,` `,g>0?`${(v/g*100).toFixed(2)}%`:`0%`,`)`]})]})]}),(0,d.jsx)(c,{children:(0,d.jsx)(i,{name:`html-minifier-output`,label:`Minified HTML`,language:`html`,value:n,readOnly:!0,downloadFileName:`index.min.html`,rows:10})})]})});