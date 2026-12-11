import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Button-DIFakc1b.js";import{n as a,r as o,t as s}from"./Right-BAFGYpFE.js";import{t as c}from"./RenderTool-CqGg35qI.js";var l=e(t(),1),u=n(),d=`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sample HTML</title>
</head>
<body>
    <h1>Hello, World!</h1>
    <p>This is a sample HTML document. Edit the code to see live changes.</p>
</body>
</html>`;c(()=>{let[e,t]=(0,l.useState)(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sample HTML</title>
    <style>
        body { font-family: Arial, sans-serif; padding: 20px; }
        .container { max-width: 600px; margin: 0 auto; }
        h1 { color: #333; }
        p { line-height: 1.6; }
    </style>
</head>
<body>
    <div class="container">
        <h1>Welcome to HTML Viewer</h1>
        <p>This is a sample HTML document. You can edit the code and see the preview in real-time.</p>
        <ul>
            <li>Edit HTML code</li>
            <li>See live preview</li>
            <li>Perfect for testing</li>
        </ul>
    </div>
</body>
</html>`),[n,c]=(0,l.useState)(!1);return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(`div`,{className:`flex justify-end mb-4`,children:(0,u.jsx)(i,{onClick:()=>{c(!n)},size:`small`,variant:`primary`,children:n?`Exit Fullscreen`:`Fullscreen`})}),(0,u.jsx)(`div`,{className:n?`fixed inset-0 z-50 bg-white p-4 overflow-auto`:``,children:(0,u.jsxs)(o,{children:[(0,u.jsx)(a,{children:(0,u.jsx)(r,{label:`HTML Code`,value:e,onChange:e=>t(e.target.value),rows:20,language:`html`,sample:d,showCopyButton:!0,showDownloadButton:!0,showFileUploadButton:!0,fileUploadAccepts:`.html,.htm,.txt`,downloadFileName:`html-code.html`,aceEditorOptions:{fontSize:13,showGutter:!0,showPrintMargin:!1,setOptions:{enableBasicAutocompletion:!0,enableLiveAutocompletion:!0,enableSnippets:!0,tabSize:2}}})}),(0,u.jsx)(s,{children:(0,u.jsx)(`div`,{className:`border border-gray-300 rounded-lg overflow-hidden`,style:{minHeight:`400px`},children:(0,u.jsx)(`iframe`,{srcDoc:e,className:`w-full h-full border-0`,title:`HTML Preview`,sandbox:`allow-scripts allow-same-origin`,style:{minHeight:`400px`}})})})]})})]})});