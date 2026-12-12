import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./react-toastify.esm-DkPqw72L.js";import{t as i}from"./Textarea-D63d2z2u.js";import{t as a}from"./Button-DIFakc1b.js";import{n as o,r as s,t as c}from"./Right-BAFGYpFE.js";import{t as l}from"./RenderTool-CqGg35qI.js";import{t as u}from"./js-Wgffvl_b.js";var d=e(t(),1),f=e(u(),1),p=n();l(()=>{let[e,t]=(0,d.useState)(``),[n,l]=(0,d.useState)(``);return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)(s,{children:[(0,p.jsxs)(o,{children:[(0,p.jsx)(i,{name:`json-to-html-input`,label:`JSON Input`,value:e,onChange:e=>t(e.target.value),placeholder:`Enter JSON array of objects here...`,rows:20,showFileUploadButton:!0,sample:`[
  {
    "name": "John Doe",
    "age": 30,
    "email": "john.doe@example.com"
  },
  {
    "name": "Jane Smith",
    "age": 25,
    "email": "jane.smith@example.com",
    "phone": "123-456-7890"
  },
  {
    "name": "Alice Johnson",
    "age": 35,
    "email": "alice.johnson@example.com",
    "address": "123 Elm St, Springfield"
  }
]
`}),(0,p.jsx)(a,{onClick:()=>{try{let t=JSON.parse(e);if(!Array.isArray(t))throw Error(`JSON must be an array.`);if(t.length===0){l(`<p>No data available to display in the table.</p>`);return}if(!t.every(e=>typeof e==`object`&&!!e))throw Error(`Each item in the array must be a valid JSON object.`);let n=Array.from(new Set(t.flatMap(e=>Object.keys(e))));if(n.length===0){l(`<p>No headers found in the JSON objects to create a table.</p>`);return}let r=`<table>
    <thead>
        <tr>${n.map(e=>`<th>${e}</th>\n`).join(``)}</tr>
    </thead>
    <tbody>${t.map(e=>`<tr>${n.map(t=>`<td>${e[t]||``}</td>\n`).join(``)}</tr>\n`).join(``)}</tbody>
</table>

<style>
table {
    border: 1px solid #000;
    border-collapse: collapse;
    width: 100%;
}

thead tr {
    background-color: #f2f2f2;
}

th, td {
    border: 1px solid #000;
    padding: 8px;
}

</style>
`,i=f.default.html(r,{indent_size:2,wrap_line_length:80,preserve_newlines:!0});l(i)}catch(e){r.error(e.message||`Invalid JSON input. Please check your JSON format.`)}},children:`Convert to HTML Table`})]}),(0,p.jsx)(c,{children:(0,p.jsx)(i,{name:`json-to-html-output`,label:`HTML Output`,language:`html`,value:n,readOnly:!0,downloadFileName:`table.html`,placeholder:`Converted HTML table will appear here...`})})]}),n&&(0,p.jsxs)(`div`,{className:`mt-4`,children:[(0,p.jsx)(`p`,{className:`text-sm font-medium text-gray-700`,children:`HTML Table Preview:`}),(0,p.jsx)(`div`,{className:`overflow-auto border border-gray-300`,dangerouslySetInnerHTML:{__html:n}})]})]})});