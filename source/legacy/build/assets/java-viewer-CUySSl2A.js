import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import"./Button-DIFakc1b.js";import"./Input-Dr9wXVXA.js";import{t as i}from"./RenderTool-CqGg35qI.js";var a=e(t(),1),o=n();i(()=>{let[e,t]=(0,a.useState)(``),[n,i]=(0,a.useState)(14),[s,c]=(0,a.useState)(``),l=e=>{let t=e.replace(/\s*{\s*/g,` {
    `).replace(/;\s*/g,`;
`).replace(/\s*}\s*/g,`
}
`).replace(/\n\s*\n/g,`
`).trim().split(`
`),n=0;return t.map(e=>{let t=e.trim();if(t===``)return``;t.includes(`}`)&&(n=Math.max(0,n-1));let r=`    `.repeat(n)+t;return t.includes(`{`)&&n++,r}).join(`
`)};return(0,a.useEffect)(()=>{let t=l(e);c(t)},[e]),(0,o.jsxs)(`div`,{className:`container max-w-6xl mx-auto`,children:[(0,o.jsxs)(`div`,{className:`grid grid-cols-1 gap-6 lg:grid-cols-2`,children:[(0,o.jsxs)(`div`,{className:`space-y-4`,children:[(0,o.jsx)(`h3`,{className:`text-lg font-semibold text-gray-800`,children:`Java Code Input`}),(0,o.jsx)(r,{value:e,showFullscreenButton:!0,onChange:e=>t(e.target.value),language:`java`,sample:`public class Calculator {
    private double result;
    
    public Calculator() {
        this.result = 0.0;}
    
    public double add(double a, double b) {
result = a + b;
        return result;}
    
    public double subtract(double a, double b) { result = a - b; return result;}
    
    public double multiply(double a, double b) {
        result = a * b;
        return result;
    }
    
    public double divide(double a, double b) {
        if (b != 0) {
            result = a / b;
        } else {
            throw new IllegalArgumentException("Division by zero");
        }
        return result;
    }
    
    public double getResult() {
        return result;
    }
}`,downloadFileName:`java-code.java`,aceEditorOptions:{theme:`tomorrow`,fontSize:n,showGutter:!0,highlightActiveLine:!0},rows:20,placeholder:`Paste your Java code here or click 'Load Sample' to get started...`,className:`font-mono`})]}),(0,o.jsxs)(`div`,{className:`space-y-4`,children:[(0,o.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,o.jsx)(`h3`,{className:`text-lg font-semibold text-gray-800`,children:`Formatted Java Code (Live)`}),(0,o.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,o.jsx)(`label`,{className:`text-sm text-gray-700`,children:`Font Size:`}),(0,o.jsx)(`input`,{type:`range`,min:`10`,max:`20`,value:n,onChange:e=>i(parseInt(e.target.value)),className:`w-20`}),(0,o.jsxs)(`span`,{className:`text-sm text-gray-600`,children:[n,`px`]})]})]}),(0,o.jsx)(r,{value:s,showFullscreenButton:!0,language:`java`,downloadFileName:`formatted-java-code.java`,aceEditorOptions:{theme:`tomorrow`,fontSize:n,showGutter:!0,highlightActiveLine:!0,readOnly:!0},rows:20,placeholder:`Formatted Java code will appear here automatically...`,className:`font-mono`})]})]}),(0,o.jsxs)(`div`,{className:`p-4 mt-8 rounded-lg bg-blue-50`,children:[(0,o.jsx)(`h4`,{className:`mb-2 font-semibold text-blue-800`,children:`Java Viewer Features`}),(0,o.jsxs)(`ul`,{className:`space-y-1 text-sm text-blue-700`,children:[(0,o.jsx)(`li`,{children:`• Professional syntax highlighting for Java code`}),(0,o.jsx)(`li`,{children:`• Live automatic code formatting and indentation`}),(0,o.jsx)(`li`,{children:`• Real-time formatting as you type`}),(0,o.jsx)(`li`,{children:`• Adjustable font size and line numbers`}),(0,o.jsx)(`li`,{children:`• Copy and download formatted code`}),(0,o.jsx)(`li`,{children:`• Load sample Java code to get started`}),(0,o.jsx)(`li`,{children:`• Built-in Ace Editor with Java language support`})]})]})]})});