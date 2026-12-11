import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./react-toastify.esm-DkPqw72L.js";import{t as i}from"./ArrowPathIcon-CsrNgr2b.js";import{t as a}from"./Textarea-D63d2z2u.js";import{t as o}from"./Button-DIFakc1b.js";import{n as s,r as c,t as l}from"./Right-BAFGYpFE.js";import{t as u}from"./RenderTool-CqGg35qI.js";import{n as d,t as f}from"./js-yaml-Du5uMZuU.js";var p=e(t(),1);f();var m=n();u(()=>{let[e,t]=(0,p.useState)(``),[n,u]=(0,p.useState)(``),[f,h]=(0,p.useState)(!1),g=(0,p.useCallback)(e=>{t(e.target.value)},[]),_=(0,p.useCallback)(()=>{if(e.trim()===``)r.warning(`Please enter HTML content to convert.`);else{h(!0);try{let t=new DOMParser().parseFromString(e,`text/html`),n=e=>{let t={};if(e.nodeType===Node.TEXT_NODE)return e.textContent?.trim()||null;if(e.nodeType===Node.ELEMENT_NODE){let r=e.tagName.toLowerCase(),i={};for(let t=0;t<e.attributes.length;t++){let n=e.attributes[t];i[n.name]=n.value}let a=[];for(let t=0;t<e.childNodes.length;t++){let r=n(e.childNodes[t]);r!==null&&a.push(r)}return Object.keys(i).length>0&&(t[`@attributes`]=i),a.length===1&&typeof a[0]==`string`?t[`@text`]=a[0]:a.length>0&&(t[`@children`]=a),{[r]:t}}return null},i=t.documentElement,a=n(i),o=d.dump(a,{indent:2,lineWidth:-1,noRefs:!0,sortKeys:!1});u(o),r.success(`HTML converted to YAML successfully!`)}catch(e){console.error(`Conversion error:`,e),r.error(`Error converting HTML to YAML. Please check your HTML syntax.`)}finally{h(!1)}}},[e]);(0,p.useCallback)(()=>{n&&navigator.clipboard.writeText(n).then(()=>{r.success(`YAML copied to clipboard!`)}).catch(()=>{r.error(`Failed to copy to clipboard.`)})},[n]);let v=(0,p.useCallback)(()=>{t(``),u(``),r.info(`All fields cleared.`)},[]),y=(0,p.useCallback)(()=>{t(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sample Page</title>
</head>
<body>
    <div class="container">
        <header>
            <h1>Welcome to Our Website</h1>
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
                <h2>Home Section</h2>
                <p>This is a sample paragraph with <strong>bold text</strong> and <em>italic text</em>.</p>
                <div class="features">
                    <h3>Features</h3>
                    <ul>
                        <li>Feature 1</li>
                        <li>Feature 2</li>
                        <li>Feature 3</li>
                    </ul>
                </div>
            </section>
        </main>
        <footer>
            <p>&copy; 2024 Sample Website. All rights reserved.</p>
        </footer>
    </div>
</body>
</html>`),r.info(`Sample HTML loaded!`)},[]);return(0,m.jsx)(`div`,{className:`container max-w-6xl mx-auto`,children:(0,m.jsxs)(c,{children:[(0,m.jsx)(s,{children:(0,m.jsxs)(`div`,{className:`space-y-4`,children:[(0,m.jsx)(`div`,{children:(0,m.jsx)(a,{label:`HTML Input`,value:e,onChange:g,placeholder:`Enter your HTML content here...`,rows:15,language:`html`,showFileUploadButton:!0,showClearButton:!0,showSampleButton:!0,onSampleClick:y,className:`w-full`})}),(0,m.jsxs)(`div`,{className:`flex gap-2`,children:[(0,m.jsx)(o,{onClick:_,disabled:f||!e.trim(),className:`flex-1 px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed`,children:f?(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(i,{className:`w-4 h-4 mr-2 animate-spin`}),`Converting...`]}):`Convert to YAML`}),(0,m.jsx)(o,{onClick:v,className:`px-4 py-2 text-white bg-gray-500 rounded-md hover:bg-gray-600`,children:`Clear All`})]})]})}),(0,m.jsx)(l,{children:(0,m.jsx)(`div`,{className:`space-y-4`,children:(0,m.jsx)(a,{label:`YAML Output`,value:n,readOnly:!0,placeholder:`YAML output will appear here...`,rows:15,language:`yaml`,showDownloadButton:!0,downloadFileName:`converted.yaml`,className:`w-full`})})})]})})});