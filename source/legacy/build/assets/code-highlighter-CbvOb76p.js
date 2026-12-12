import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Select-XOYaq_7P.js";import{t as a}from"./RenderTool-CqGg35qI.js";var o=e(t(),1),s=n();a(()=>{let[e,t]=(0,o.useState)(``),[n,a]=(0,o.useState)(`javascript`);return(0,s.jsxs)(`div`,{className:`w-full max-w-4xl mx-auto p-4`,children:[(0,s.jsx)(`div`,{className:`mb-6`,children:(0,s.jsx)(i,{label:`Programming Language`,value:n,onChange:e=>a(e.target.value),options:[{value:`text`,label:`Plain Text`},{value:`javascript`,label:`JavaScript`},{value:`typescript`,label:`TypeScript`},{value:`python`,label:`Python`},{value:`java`,label:`Java`},{value:`cpp`,label:`C++`},{value:`c`,label:`C`},{value:`csharp`,label:`C#`},{value:`php`,label:`PHP`},{value:`ruby`,label:`Ruby`},{value:`go`,label:`Go`},{value:`rust`,label:`Rust`},{value:`html`,label:`HTML`},{value:`css`,label:`CSS`},{value:`scss`,label:`SCSS`},{value:`sass`,label:`Sass`},{value:`less`,label:`Less`},{value:`xml`,label:`XML`},{value:`json`,label:`JSON`},{value:`yaml`,label:`YAML`},{value:`markdown`,label:`Markdown`},{value:`sql`,label:`SQL`},{value:`shell`,label:`Shell/Bash`},{value:`powershell`,label:`PowerShell`},{value:`dockerfile`,label:`Dockerfile`},{value:`ini`,label:`INI`},{value:`lua`,label:`Lua`},{value:`perl`,label:`Perl`},{value:`swift`,label:`Swift`},{value:`kotlin`,label:`Kotlin`}]})}),(0,s.jsx)(r,{label:`Code with Syntax Highlighting`,value:e,onChange:e=>t(e.target.value),placeholder:`Paste or type your code here... It will be highlighted automatically based on the selected language.`,language:n,rows:25,showFileUploadButton:!0,showClearButton:!0,showCopyButton:!0,showDownloadButton:!0,downloadFileName:`code.${n===`text`?`txt`:n}`,sample:{javascript:`function greet(name) {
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
    "name": "Code Highlighter",
    "version": "1.0.0",
    "features": ["syntax highlighting", "multiple languages"]
}`}[n]||``}),(0,s.jsxs)(`div`,{className:`mt-6 p-4 bg-blue-50 rounded-lg`,children:[(0,s.jsx)(`h3`,{className:`text-sm font-semibold text-blue-900 mb-2`,children:`💡 Tips:`}),(0,s.jsxs)(`ul`,{className:`text-sm text-blue-800 space-y-1`,children:[(0,s.jsx)(`li`,{children:`• Select the programming language from the dropdown to enable syntax highlighting`}),(0,s.jsx)(`li`,{children:`• Code is highlighted in real-time as you type or paste`}),(0,s.jsx)(`li`,{children:`• Use the file upload button to load code from a file`}),(0,s.jsx)(`li`,{children:`• Click "Sample" to load example code for the selected language`}),(0,s.jsx)(`li`,{children:`• Copy or download your code using the buttons in the toolbar`})]})]})]})});