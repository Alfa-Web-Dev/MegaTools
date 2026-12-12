import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./react-toastify.esm-DkPqw72L.js";import{t as i}from"./Textarea-D63d2z2u.js";import{t as a}from"./Checkbox-DdoanHl1.js";import{t as o}from"./Button-DIFakc1b.js";import{t as s}from"./Input-Dr9wXVXA.js";import{t as c}from"./Select-XOYaq_7P.js";import{t as l}from"./RenderTool-CqGg35qI.js";var u=e(t(),1),d=n();l(()=>{let[e,t]=(0,u.useState)(``),[n,l]=(0,u.useState)(`json`),[f,p]=(0,u.useState)(`java`),[m,h]=(0,u.useState)(`Example`),[g,_]=(0,u.useState)(`com.example`),[v,y]=(0,u.useState)(!0),[b,x]=(0,u.useState)(!0),[S,C]=(0,u.useState)(!0),[w,T]=(0,u.useState)(!0),[E,D]=(0,u.useState)(!0),[O,k]=(0,u.useState)(!1),[A,j]=(0,u.useState)(``),[M,N]=(0,u.useState)(!1),P=[{value:`json`,label:`JSON`},{value:`xml`,label:`XML`},{value:`yaml`,label:`YAML`}],F=[{value:`java`,label:`Java`},{value:`typescript`,label:`TypeScript`},{value:`python`,label:`Python`},{value:`csharp`,label:`C#`},{value:`go`,label:`Go`},{value:`dart`,label:`Dart`},{value:`javascript`,label:`JavaScript`},{value:`objective-c`,label:`Objective-C`}],I={json:`{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "age": 30,
  "address": {
    "street": "123 Main St",
    "city": "New York",
    "zipCode": "10001"
  },
  "hobbies": ["reading", "swimming", "coding"],
  "isActive": true
}`,xml:`<?xml version="1.0" encoding="UTF-8"?>
<person>
    <id>1</id>
    <name>John Doe</name>
    <email>john@example.com</email>
    <age>30</age>
    <address>
        <street>123 Main St</street>
        <city>New York</city>
        <zipCode>10001</zipCode>
    </address>
    <hobbies>
        <hobby>reading</hobby>
        <hobby>swimming</hobby>
        <hobby>coding</hobby>
    </hobbies>
    <isActive>true</isActive>
</person>`,yaml:`id: 1
name: John Doe
email: john@example.com
age: 30
address:
  street: 123 Main St
  city: New York
  zipCode: 10001
hobbies:
  - reading
  - swimming
  - coding
isActive: true`},L=e=>{try{return JSON.parse(e)}catch{throw Error(`Invalid JSON format`)}},R=e=>{let t=new DOMParser().parseFromString(e,`text/xml`);if(t.getElementsByTagName(`parsererror`).length>0)throw Error(`Invalid XML format`);return t},z=e=>{let t=e.split(`
`),n={},r=[];for(let e of t){if(e.trim()===``)continue;let t=e.match(/^(\s*)/)[1].length,i=e.trim();if(i.startsWith(`-`)){let e=i.substring(1).trim();n[r.join(`.`)]||(n[r.join(`.`)]=[]),n[r.join(`.`)].push(e)}else if(i.includes(`:`)){let[e,a]=i.split(`:`,2),o=e.trim(),s=a?a.trim():``;r=r.slice(0,t/2),r.push(o),s!==``&&(n[r.join(`.`)]=s)}}return n},B=(e,t)=>{let n=[];if(t===`json`){let t=(e,r=``)=>{for(let[r,i]of Object.entries(e))i===null?n.push({name:r,type:`Object`,nullable:!0}):typeof i==`string`?n.push({name:r,type:`String`,nullable:!1}):typeof i==`number`?n.push({name:r,type:`Integer`,nullable:!1}):typeof i==`boolean`?n.push({name:r,type:`Boolean`,nullable:!1}):Array.isArray(i)?n.push({name:r,type:`List<String>`,nullable:!1}):typeof i==`object`&&t(i,r)};t(e)}else if(t===`xml`){let t=e.getElementsByTagName(`*`);for(let e=0;e<t.length;e++){let r=t[e];if(r.parentNode&&r.parentNode.nodeName!==`person`)continue;let i=r.nodeName,a=r.textContent;if(a&&!a.includes(`<`)){let e=`String`;isNaN(a)?(a===`true`||a===`false`)&&(e=`Boolean`):e=`Integer`,n.push({name:i,type:e,nullable:!1})}}}else if(t===`yaml`)for(let[t,r]of Object.entries(e))typeof r==`string`?n.push({name:t,type:`String`,nullable:!1}):typeof r==`number`?n.push({name:t,type:`Integer`,nullable:!1}):typeof r==`boolean`?n.push({name:t,type:`Boolean`,nullable:!1}):Array.isArray(r)&&n.push({name:t,type:`List<String>`,nullable:!1});return n},V=e=>{let t=`package ${g};\n\n`;if(O&&(t+=`import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

`,t+=`@Data
@NoArgsConstructor
@AllArgsConstructor
`),t+=`public class ${m} {\n\n`,e.forEach(e=>{let n=e.name.charAt(0).toLowerCase()+e.name.slice(1);t+=`    private ${e.type} ${n};\n`}),t+=`
`,!O){t+=`    public ${m}() {\n    }\n\n`,t+=`    public ${m}(`;let n=e.map(e=>{let t=e.name.charAt(0).toLowerCase()+e.name.slice(1);return`${e.type} ${t}`}).join(`, `);if(t+=`${n}) {\n`,e.forEach(e=>{let n=e.name.charAt(0).toLowerCase()+e.name.slice(1);t+=`        this.${n} = ${n};\n`}),t+=`    }

`,v&&e.forEach(e=>{let n=e.name.charAt(0).toLowerCase()+e.name.slice(1),r=`get`+e.name.charAt(0).toUpperCase()+e.name.slice(1);t+=`    public ${e.type} ${r}() {\n`,t+=`        return ${n};\n`,t+=`    }

`}),b&&e.forEach(e=>{let n=e.name.charAt(0).toLowerCase()+e.name.slice(1),r=`set`+e.name.charAt(0).toUpperCase()+e.name.slice(1);t+=`    public void ${r}(${e.type} ${n}) {\n`,t+=`        this.${n} = ${n};\n`,t+=`    }

`}),S){t+=`    @Override
`,t+=`    public String toString() {
`,t+=`        return "${m}{" +\n`;let n=e.map(e=>{let t=e.name.charAt(0).toLowerCase()+e.name.slice(1);return`                "${t}=" + ${t} +`}).join(`
`);t+=n.slice(0,-1)+`
`,t+=`                '}';
`,t+=`    }

`}w&&(t+=`    @Override
`,t+=`    public boolean equals(Object o) {
`,t+=`        if (this == o) return true;
`,t+=`        if (o == null || getClass() != o.getClass()) return false;
`,t+=`        ${m} that = (${m}) o;\n`,t+=`        return Objects.equals(${e.map(e=>e.name.charAt(0).toLowerCase()+e.name.slice(1)).join(`, that.`)}, that.${e[e.length-1].name.charAt(0).toLowerCase()+e[e.length-1].name.slice(1)});\n`,t+=`    }

`),E&&(t+=`    @Override
`,t+=`    public int hashCode() {
`,t+=`        return Objects.hash(${e.map(e=>e.name.charAt(0).toLowerCase()+e.name.slice(1)).join(`, `)});\n`,t+=`    }
`)}return t+=`}
`,t},H=e=>{let t=`export interface ${m} {\n`;return e.forEach(e=>{let n=e.name.charAt(0).toLowerCase()+e.name.slice(1),r=`string`;e.type===`Integer`?r=`number`:e.type===`Boolean`?r=`boolean`:e.type===`List<String>`&&(r=`string[]`),t+=`    ${n}: ${r};\n`}),t+=`}
`,t},U=e=>{let t=`from dataclasses import dataclass
from typing import List, Optional

`;return t+=`@dataclass
`,t+=`class ${m}:\n`,e.forEach(e=>{let n=e.name.charAt(0).toLowerCase()+e.name.slice(1),r=`str`;e.type===`Integer`?r=`int`:e.type===`Boolean`?r=`bool`:e.type===`List<String>`&&(r=`List[str]`),t+=`    ${n}: ${r}\n`}),t},W=e=>{let t=`using System;
using System.Collections.Generic;

`;return t+=`namespace ${g}\n{\n`,t+=`    public class ${m}\n`,t+=`    {
`,e.forEach(e=>{let n=e.name.charAt(0).toUpperCase()+e.name.slice(1),r=`string`;e.type===`Integer`?r=`int`:e.type===`Boolean`?r=`bool`:e.type===`List<String>`&&(r=`List<string>`),t+=`        public ${r} ${n} { get; set; }\n`}),t+=`    }
`,t+=`}
`,t},G=e=>{let t=`package ${g}\n\n`;return t+=`type ${m} struct {\n`,e.forEach(e=>{let n=e.name.charAt(0).toUpperCase()+e.name.slice(1),r=`string`;e.type===`Integer`?r=`int`:e.type===`Boolean`?r=`bool`:e.type===`List<String>`&&(r=`[]string`),t+=`    ${n} ${r} \`json:"${e.name.charAt(0).toLowerCase()+e.name.slice(1)}"\`\n`}),t+=`}
`,t},K=e=>{let t=`class ${m} {\n`;e.forEach(e=>{let n=e.name.charAt(0).toLowerCase()+e.name.slice(1),r=`String`;e.type===`Integer`?r=`int`:e.type===`Boolean`?r=`bool`:e.type===`List<String>`&&(r=`List<String>`),t+=`  final ${r} ${n};\n`}),t+=`\n  const ${m}({`;let n=e.map(e=>`required this.${e.name.charAt(0).toLowerCase()+e.name.slice(1)}`).join(`, `);return t+=`${n});\n`,t+=`}
`,t},q=e=>{let t=`class ${m} {\n`;t+=`  constructor({
`;let n=e.map(e=>`    ${e.name.charAt(0).toLowerCase()+e.name.slice(1)} = null`).join(`,
`);return t+=`${n}\n  }) {\n`,e.forEach(e=>{let n=e.name.charAt(0).toLowerCase()+e.name.slice(1);t+=`    this.${n} = ${n};\n`}),t+=`  }

`,v&&e.forEach(e=>{let n=e.name.charAt(0).toLowerCase()+e.name.slice(1),r=`get`+e.name.charAt(0).toUpperCase()+e.name.slice(1);t+=`  ${r}() {\n`,t+=`    return this.${n};\n`,t+=`  }

`}),b&&e.forEach(e=>{let n=e.name.charAt(0).toLowerCase()+e.name.slice(1),r=`set`+e.name.charAt(0).toUpperCase()+e.name.slice(1);t+=`  ${r}(${n}) {\n`,t+=`    this.${n} = ${n};\n`,t+=`  }

`}),t+=`}
`,t},J=e=>{let t=`// ${m}.h\n`;return t+=`#import <Foundation/Foundation.h>

`,t+=`@interface ${m} : NSObject\n\n`,e.forEach(e=>{let n=e.name.charAt(0).toLowerCase()+e.name.slice(1),r=`NSString *`;e.type===`Integer`?r=`NSInteger`:e.type===`Boolean`?r=`BOOL`:e.type===`List<String>`&&(r=`NSArray<NSString *> *`),t+=`@property (nonatomic, strong) ${r} ${n};\n`}),t+=`
@end

`,t+=`// ${m}.m\n`,t+=`#import "${m}.h"\n\n`,t+=`@implementation ${m}\n\n`,t+=`@end
`,t};return(0,u.useEffect)(()=>{t(I[n])},[n]),(0,d.jsx)(`div`,{className:`container max-w-6xl mx-auto`,children:(0,d.jsxs)(`div`,{className:`grid grid-cols-1 gap-8 lg:grid-cols-2`,children:[(0,d.jsxs)(`div`,{className:`space-y-6`,children:[(0,d.jsxs)(`div`,{className:`grid grid-cols-1 gap-4 md:grid-cols-2`,children:[(0,d.jsx)(c,{id:`inputType`,label:`Input Format`,value:n,onChange:e=>l(e.target.value),options:P}),(0,d.jsx)(c,{id:`outputLanguage`,label:`Output Language`,value:f,onChange:e=>p(e.target.value),options:F})]}),(0,d.jsxs)(`div`,{className:`grid grid-cols-1 gap-4 md:grid-cols-2`,children:[(0,d.jsx)(s,{id:`className`,label:`Class Name`,value:m,onChange:e=>h(e.target.value),placeholder:`Enter class name`}),(0,d.jsx)(s,{id:`packageName`,label:`Package/Namespace`,value:g,onChange:e=>_(e.target.value),placeholder:`com.example`})]}),(0,d.jsx)(i,{language:n,label:`Input Data`,value:e,onChange:e=>t(e.target.value),rows:12,placeholder:`Enter your JSON, XML, or YAML data here`}),(0,d.jsxs)(`div`,{className:`flex flex-wrap gap-4`,children:[(0,d.jsx)(a,{label:`Include Getters`,isChecked:v,onChange:()=>y(!v)}),(0,d.jsx)(a,{label:`Include Setters`,isChecked:b,onChange:()=>x(!b)}),(0,d.jsx)(a,{label:`Include toString()`,isChecked:S,onChange:()=>C(!S)}),(0,d.jsx)(a,{label:`Include equals()`,isChecked:w,onChange:()=>T(!w)}),(0,d.jsx)(a,{label:`Include hashCode()`,isChecked:E,onChange:()=>D(!E)}),f===`java`&&(0,d.jsx)(a,{label:`Use Lombok`,isChecked:O,onChange:()=>k(!O)})]}),(0,d.jsx)(o,{onClick:async()=>{if(!e.trim())r.error(`Please enter input data`);else{N(!0);try{let t;n===`json`?t=L(e):n===`xml`?t=R(e):n===`yaml`&&(t=z(e));let i=B(t,n),a=``;switch(f){case`java`:a=V(i);break;case`typescript`:a=H(i);break;case`python`:a=U(i);break;case`csharp`:a=W(i);break;case`go`:a=G(i);break;case`dart`:a=K(i);break;case`javascript`:a=q(i);break;case`objective-c`:a=J(i);break;default:a=V(i)}j(a),r.success(`Code generated successfully!`)}catch(e){r.error(e.message),j(``)}finally{N(!1)}}},disabled:M,className:`w-full px-4 py-2 font-medium text-white rounded-lg bg-primary-500 hover:bg-primary-600 disabled:opacity-50`,children:M?`Generating...`:`Generate POJO`})]}),(0,d.jsxs)(`div`,{className:`space-y-4`,children:[(0,d.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,d.jsx)(`h3`,{className:`text-lg font-semibold text-gray-900`,children:`Generated Code`}),(0,d.jsxs)(`div`,{className:`flex gap-2`,children:[(0,d.jsx)(o,{onClick:()=>{navigator.clipboard.writeText(A).then(()=>{r.success(`Code copied to clipboard!`)}).catch(()=>{r.error(`Failed to copy code`)})},disabled:!A,className:`px-3 py-1 text-sm text-white bg-green-500 rounded hover:bg-green-600 disabled:opacity-50`,children:`Copy`}),(0,d.jsx)(o,{onClick:()=>{j(``)},disabled:!A,className:`px-3 py-1 text-sm text-white bg-red-500 rounded hover:bg-red-600 disabled:opacity-50`,children:`Clear`})]})]}),(0,d.jsx)(i,{language:f,value:A,rows:40,readOnly:!0,className:`w-full font-mono text-sm`,showClearButton:!1})]})]})})});