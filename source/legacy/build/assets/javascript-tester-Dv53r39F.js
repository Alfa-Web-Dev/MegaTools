import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./react-toastify.esm-DkPqw72L.js";import{t as i}from"./PlayIcon-RAHbV9nk.js";import{t as a}from"./TrashIcon-BgNfncY-.js";import{t as o}from"./Textarea-D63d2z2u.js";import{t as s}from"./Button-DIFakc1b.js";import{t as c}from"./RenderTool-CqGg35qI.js";var l=e(t(),1),u=n();c(()=>{let[e,t]=(0,l.useState)(`// Welcome to JavaScript Tester
// Write your JavaScript code here and click "Run Code" to execute it

console.log('Hello, World!');
console.log('Current time:', new Date().toLocaleString());

// Example: Simple calculation
const a = 10;
const b = 20;
console.log(\`\${a} + \${b} = \${a + b}\`);

// Example: Array operations
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);
console.log('Original:', numbers);
console.log('Doubled:', doubled);

// Example: Function
function greet(name) {
    return \`Hello, \${name}!\`;
}
console.log(greet('JavaScript Tester'));`),[n,c]=(0,l.useState)([]),[d,f]=(0,l.useState)(!1),p=(0,l.useRef)(null);(0,l.useEffect)(()=>{p.current&&p.current.scrollIntoView({behavior:`smooth`})},[n]);let m=()=>{if(!e.trim()){r.warning(`Please enter some JavaScript code to run.`);return}f(!0),c([]);let t=console.log,n=console.error,i=console.warn,a=console.info,o=console.debug,s=[],l=(e,t)=>(...e)=>{let n=e.map(e=>{if(typeof e==`object`)try{return JSON.stringify(e,null,2)}catch{return String(e)}return String(e)}).join(` `);s.push({type:t,message:n,timestamp:new Date().toLocaleTimeString()})};console.log=l(console.log,`log`),console.error=l(console.error,`error`),console.warn=l(console.warn,`warn`),console.info=l(console.info,`info`),console.debug=l(console.debug,`debug`);try{let l=Function(e)();l!==void 0&&s.push({type:`return`,message:typeof l==`object`?JSON.stringify(l,null,2):String(l),timestamp:new Date().toLocaleTimeString()}),console.log=t,console.error=n,console.warn=i,console.info=a,console.debug=o,c(s),r.success(`Code executed successfully!`)}catch(e){console.log=t,console.error=n,console.warn=i,console.info=a,console.debug=o;let l=e.message||String(e),u=e.stack||``;c([...s,{type:`error`,message:`Error: ${l}${u?`
`+u:``}`,timestamp:new Date().toLocaleTimeString()}]),r.error(`Error executing code: `+l)}finally{f(!1)}},h=()=>{c([]),r.success(`Console cleared!`)},g=e=>{switch(e){case`error`:return`text-red-600`;case`warn`:return`text-yellow-600`;case`info`:return`text-blue-600`;case`debug`:return`text-gray-600`;case`return`:return`text-purple-600`;default:return`text-gray-800`}},_=e=>{switch(e){case`error`:return`❌`;case`warn`:return`⚠️`;case`info`:return`ℹ️`;case`debug`:return`🔍`;case`return`:return`↩️`;default:return`📝`}};return(0,u.jsx)(`div`,{className:`container max-w-7xl mx-auto`,children:(0,u.jsxs)(`div`,{className:`grid grid-cols-1 lg:grid-cols-2 gap-6`,children:[(0,u.jsxs)(`div`,{className:`space-y-4`,children:[(0,u.jsxs)(`div`,{className:`flex justify-between items-center`,children:[(0,u.jsx)(`h3`,{className:`text-lg font-semibold text-gray-800`,children:`JavaScript Code`}),(0,u.jsx)(`div`,{className:`flex gap-2`,children:(0,u.jsxs)(s,{onClick:m,disabled:d,className:`px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center`,children:[(0,u.jsx)(i,{className:`w-4 h-4 mr-2 flex-shrink-0`}),(0,u.jsx)(`span`,{children:d?`Running...`:`Run Code`})]})})]}),(0,u.jsx)(o,{language:`javascript`,value:e,onChange:e=>t(e.target.value),placeholder:`Enter your JavaScript code here...`,rows:25,showFileUploadButton:!0,sample:`// Sample JavaScript Code
console.log('=== JavaScript Tester Demo ===');

// Variables and Data Types
const name = 'JavaScript';
let version = 'ES2023';
var isAwesome = true;

console.log('Language:', name);
console.log('Version:', version);
console.log('Is Awesome?', isAwesome);

// Arrays
const fruits = ['Apple', 'Banana', 'Orange'];
console.log('Fruits:', fruits);
console.log('First fruit:', fruits[0]);

// Objects
const person = {
    name: 'John Doe',
    age: 30,
    city: 'New York'
};
console.log('Person:', person);
console.log('Name:', person.name);

// Functions
function calculateSum(a, b) {
    return a + b;
}

const multiply = (x, y) => x * y;

console.log('Sum of 5 and 3:', calculateSum(5, 3));
console.log('Product of 4 and 7:', multiply(4, 7));

// Loops
console.log('\\nCounting from 1 to 5:');
for (let i = 1; i <= 5; i++) {
    console.log(\`Count: \${i}\`);
}

// Array Methods
const numbers = [1, 2, 3, 4, 5];
const squared = numbers.map(n => n * n);
const sum = numbers.reduce((acc, n) => acc + n, 0);

console.log('\\nNumbers:', numbers);
console.log('Squared:', squared);
console.log('Sum:', sum);

// Error Handling
try {
    const result = 10 / 0;
    if (!isFinite(result)) {
        throw new Error('Division by zero');
    }
    console.log('Result:', result);
} catch (error) {
    console.error('Error caught:', error.message);
}

console.log('\\n=== Demo Complete ===');`,downloadFileName:`javascript-code.js`})]}),(0,u.jsxs)(`div`,{className:`space-y-4`,children:[(0,u.jsxs)(`div`,{className:`flex justify-between items-center`,children:[(0,u.jsx)(`h3`,{className:`text-lg font-semibold text-gray-800`,children:`Console Output`}),(0,u.jsxs)(s,{onClick:h,disabled:n.length===0,className:`px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center`,children:[(0,u.jsx)(a,{className:`w-4 h-4 mr-2 flex-shrink-0`}),(0,u.jsx)(`span`,{children:`Clear`})]})]}),(0,u.jsx)(`div`,{className:`bg-white border border-gray-300 rounded-lg p-4 font-mono text-sm overflow-y-auto`,style:{height:`600px`},children:n.length===0?(0,u.jsx)(`div`,{className:`text-gray-500 italic`,children:`Console output will appear here when you run your code...`}):(0,u.jsxs)(`div`,{className:`space-y-1`,children:[n.map((e,t)=>(0,u.jsxs)(`div`,{className:`${g(e.type)} whitespace-pre-wrap break-words`,children:[(0,u.jsxs)(`span`,{className:`text-gray-500 text-xs mr-2`,children:[`[`,e.timestamp,`]`]}),(0,u.jsx)(`span`,{className:`mr-2`,children:_(e.type)}),(0,u.jsx)(`span`,{children:e.message})]},t)),(0,u.jsx)(`div`,{ref:p})]})}),(0,u.jsxs)(`div`,{className:`bg-blue-50 p-4 rounded-lg border border-blue-200`,children:[(0,u.jsx)(`h4`,{className:`font-semibold text-blue-800 mb-2`,children:`Console Features`}),(0,u.jsxs)(`ul`,{className:`text-sm text-blue-700 space-y-1`,children:[(0,u.jsx)(`li`,{children:`✅ Supports console.log(), console.error(), console.warn(), console.info()`}),(0,u.jsx)(`li`,{children:`✅ Captures return values from your code`}),(0,u.jsx)(`li`,{children:`✅ Displays errors with stack traces`}),(0,u.jsx)(`li`,{children:`✅ Timestamps for each output line`}),(0,u.jsx)(`li`,{children:`✅ Color-coded output types`})]})]})]})]})})});