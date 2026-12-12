import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Select-XOYaq_7P.js";import{n as a,r as o,t as s}from"./Right-BAFGYpFE.js";import{t as c}from"./RenderTool-CqGg35qI.js";var l=e(t(),1),u=n();c(()=>{let[e,t]=(0,l.useState)(``),[n,c]=(0,l.useState)(`javascript`),[d,f]=(0,l.useState)(14);return(0,u.jsxs)(o,{children:[(0,u.jsx)(a,{children:(0,u.jsxs)(`div`,{className:`space-y-4`,children:[(0,u.jsx)(`div`,{className:`flex items-center justify-between`,children:(0,u.jsx)(i,{label:`Programming Language`,value:n,onChange:e=>c(e.target.value),options:[{value:`text`,label:`Plain Text`},{value:`javascript`,label:`JavaScript`},{value:`typescript`,label:`TypeScript`},{value:`python`,label:`Python`},{value:`java`,label:`Java`},{value:`cpp`,label:`C++`},{value:`c`,label:`C`},{value:`csharp`,label:`C#`},{value:`php`,label:`PHP`},{value:`ruby`,label:`Ruby`},{value:`go`,label:`Go`},{value:`rust`,label:`Rust`},{value:`html`,label:`HTML`},{value:`css`,label:`CSS`},{value:`scss`,label:`SCSS`},{value:`sass`,label:`Sass`},{value:`less`,label:`Less`},{value:`xml`,label:`XML`},{value:`json`,label:`JSON`},{value:`yaml`,label:`YAML`},{value:`markdown`,label:`Markdown`},{value:`sql`,label:`SQL`},{value:`shell`,label:`Shell/Bash`},{value:`powershell`,label:`PowerShell`},{value:`dockerfile`,label:`Dockerfile`},{value:`ini`,label:`INI`},{value:`lua`,label:`Lua`},{value:`perl`,label:`Perl`},{value:`swift`,label:`Swift`},{value:`kotlin`,label:`Kotlin`}],className:`flex-1`})}),(0,u.jsx)(r,{label:`Source Code Input`,value:e,onChange:e=>t(e.target.value),placeholder:`Paste or type your source code here...`,language:n,rows:20,showFileUploadButton:!0,showClearButton:!0,sample:{javascript:`function greet(name) {
    return \`Hello, \${name}!\`;
}

console.log(greet('World'));`,python:`def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)

print(fibonacci(10))`,html:`<!DOCTYPE html>
<html>
<head>
    <title>Hello World</title>
</head>
<body>
    <h1>Welcome!</h1>
    <p>This is a sample HTML document.</p>
</body>
</html>`,css:`.container {
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: #f0f0f0;
}`,json:`{
    "name": "Source Code Viewer",
    "version": "1.0.0",
    "features": ["syntax highlighting", "multiple languages"]
}`}[n]||``,aceEditorOptions:{theme:`github`,fontSize:d,showGutter:!0,highlightActiveLine:!0}})]})}),(0,u.jsx)(s,{children:(0,u.jsxs)(`div`,{className:`space-y-4`,children:[(0,u.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,u.jsx)(`h3`,{className:`text-lg font-semibold text-gray-800`,children:`Code Viewer`}),(0,u.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,u.jsx)(`label`,{className:`text-sm text-gray-700`,children:`Font Size:`}),(0,u.jsx)(`input`,{type:`range`,min:`10`,max:`20`,value:d,onChange:e=>f(parseInt(e.target.value)),className:`w-20`}),(0,u.jsxs)(`span`,{className:`text-sm text-gray-600`,children:[d,`px`]})]})]}),(0,u.jsx)(r,{label:`Formatted Output`,value:e,readOnly:!0,language:n,rows:20,showCopyButton:!0,showDownloadButton:!0,downloadFileName:`source-code.${n===`text`?`txt`:n}`,placeholder:`Your source code will appear here with syntax highlighting...`,aceEditorOptions:{theme:`monokai`,fontSize:d,showGutter:!0,highlightActiveLine:!0,readOnly:!0},className:`bg-gray-50`})]})})]})});