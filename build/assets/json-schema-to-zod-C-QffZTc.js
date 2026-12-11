import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Input-Dr9wXVXA.js";import{t as a}from"./Select-XOYaq_7P.js";import{n as o,r as s,t as c}from"./Right-BAFGYpFE.js";import{t as l}from"./RenderTool-CqGg35qI.js";var u=(e,t)=>e.anyOf.length?e.anyOf.length===1?I(e.anyOf[0],{...t,path:[...t.path,`anyOf`,0]}):`z.union([${e.anyOf.map((e,n)=>I(e,{...t,path:[...t.path,`anyOf`,n]})).join(`, `)}])`:`z.any()`,d=e=>`z.boolean()`,f=e=>`z.any()`,p=(e,t)=>`z.union([${e.type.map(n=>I({...e,type:n},{...t,withoutDefaults:!0})).join(`, `)}])`,m=(e,t)=>`z.any().refine((value) => !${I(e.not,{...t,path:[...t.path,`not`]})}.safeParse(value).success, "Invalid input: Should NOT be valid against schema")`,h=e=>`z.null()`,g=e=>[e.slice(0,e.length/2),e.slice(e.length/2)],_=Symbol(`Original index`),v=e=>{let t=[];for(let n=0;n<e.length;n++){let r=e[n];if(typeof r==`boolean`)t.push(r?{[_]:n}:{[_]:n,not:{}});else if(_ in r)return e;else t.push({...r,[_]:n})}return t};function y(e,t){if(e.allOf.length===0)return`z.never()`;if(e.allOf.length===1){let n=e.allOf[0];return I(n,{...t,path:[...t.path,`allOf`,n[_]]})}{let[n,r]=g(v(e.allOf));return`z.intersection(${y({allOf:n},t)}, ${y({allOf:r},t)})`}}function b(e,t,n,r){let i=e[t],a=``;if(i!==void 0){let o=n({value:i,json:JSON.stringify(i)});if(o){let n=o[0],i=o.length===3?o[1]:``,s=o.length===3?o[2]:o[1];a+=n;let c=e.errorMessage?.[t]??r;c!==void 0&&(a+=i+JSON.stringify(c)),a+=s}}return a}var x=(e,t)=>{if(Array.isArray(e.items))return`z.tuple([${e.items.map((e,n)=>I(e,{...t,path:[...t.path,`items`,n]}))}])`;let n=e.items?`z.array(${I(e.items,{...t,path:[...t.path,`items`]})})`:`z.array(z.any())`;return n+=b(e,`minItems`,({json:e})=>[`.min(${e}`,`, `,`)`]),n+=b(e,`maxItems`,({json:e})=>[`.max(${e}`,`, `,`)`]),e.uniqueItems===!0&&(n+=b(e,`uniqueItems`,()=>[`.refine((arr) => arr.every((item, i) => arr.indexOf(item) == i)`,`, `,`)`],`All items must be unique!`)),n},S=e=>`z.literal(${JSON.stringify(e.const)})`,C=e=>e.enum.length===0?`z.never()`:e.enum.length===1?`z.literal(${JSON.stringify(e.enum[0])})`:e.enum.every(e=>typeof e==`string`)?`z.enum([${e.enum.map(e=>JSON.stringify(e))}])`:`z.union([${e.enum.map(e=>`z.literal(${JSON.stringify(e)})`).join(`, `)}])`,w=(e,t)=>{let n=I(e.if,{...t,path:[...t.path,`if`]}),r=I(e.then,{...t,path:[...t.path,`then`]}),i=I(e.else,{...t,path:[...t.path,`else`]});return`z.union([${r}, ${i}]).superRefine((value,ctx) => {
  const result = ${n}.safeParse(value).success
    ? ${r}.safeParse(value)
    : ${i}.safeParse(value);
  if (!result.success) {
    result.error.errors.forEach((error) => ctx.addIssue(error))
  }
})`},T=e=>{let t=`z.number()`;return e.type===`integer`?t+=b(e,`type`,()=>[`.int(`,`)`]):t+=b(e,`format`,({value:e})=>{if(e===`int64`)return[`.int(`,`)`]}),t+=b(e,`multipleOf`,({value:e,json:n})=>e===1?t.startsWith(`z.number().int(`)?void 0:[`.int(`,`)`]:[`.multipleOf(${n}`,`, `,`)`]),typeof e.minimum==`number`?e.exclusiveMinimum===!0?t+=b(e,`minimum`,({json:e})=>[`.gt(${e}`,`, `,`)`]):t+=b(e,`minimum`,({json:e})=>[`.gte(${e}`,`, `,`)`]):typeof e.exclusiveMinimum==`number`&&(t+=b(e,`exclusiveMinimum`,({json:e})=>[`.gt(${e}`,`, `,`)`])),typeof e.maximum==`number`?e.exclusiveMaximum===!0?t+=b(e,`maximum`,({json:e})=>[`.lt(${e}`,`, `,`)`]):t+=b(e,`maximum`,({json:e})=>[`.lte(${e}`,`, `,`)`]):typeof e.exclusiveMaximum==`number`&&(t+=b(e,`exclusiveMaximum`,({json:e})=>[`.lt(${e}`,`, `,`)`])),t},E=(e,t)=>{let n=t.zodVersion===3;return e.oneOf.length?e.oneOf.length===1?I(e.oneOf[0],{...t,path:[...t.path,`oneOf`,0]}):`z.any().superRefine((x, ctx) => {
    const schemas = [${e.oneOf.map((e,n)=>I(e,{...t,path:[...t.path,`oneOf`,n]})).join(`, `)}];
    const { errors, failed } = schemas.reduce<{
      errors: z.${n?`ZodError`:`core.$ZodIssue`}[];
      failed: number;
    }>(
      ({ errors, failed }, schema) =>
        ((result) =>
          result.error
            ? {
                errors: [...errors, ${n?`result.error`:`...result.error.issues`}],
                failed: failed + 1,
              }
            : { errors, failed })(
          schema.safeParse(x),
        ),
      { errors: [], failed: 0 },
    );
    const passed = schemas.length - failed;
    if (passed !== 1) {
      ctx.addIssue(errors.length ? {
        path: ${n?`ctx.path`:`[]`},
        code: "invalid_union",
        ${n?`unionErrors: errors`:`errors: [errors]`},
        message: "Invalid input: Should pass single schema. Passed " + passed,
      } : {
        path: ${n?`ctx.path`:`[]`},
        code: "custom",${n?``:`
        errors: [errors],`}
        message: "Invalid input: Should pass single schema. Passed " + passed,
      });
    }
  })`:`z.any()`},D=e=>{let t=e.split(`
`);return`/**${t.length===1?t[0]:`\n${t.map(e=>`* ${e}`).join(`
`)}\n`}*/\n`},O=(e,t)=>{let n=e.description;return n?`\n${D(n)}${t}`:t};function k(e,t){return t.zodVersion===3?`z.record(${e})`:`z.record(z.string(), ${e})`}function A(e){return e.zodVersion===3?`path: [...ctx.path, key]`:`path: [key]`}function j(e,t){let n;e.properties&&(Object.keys(e.properties).length?(n=`z.object({ `,n+=Object.keys(e.properties).map(n=>{let r=e.properties[n],i=`${JSON.stringify(n)}: ${I(r,{...t,path:[...t.path,`properties`,n]})}`;t.withJsdocs&&typeof r==`object`&&(i=O(r,i));let a=typeof r==`object`&&r.default!==void 0,o=Array.isArray(e.required)?e.required.includes(n):typeof r==`object`&&r.required===!0;return!a&&!o?`${i}.optional()`:i}).join(`, `),n+=` })`):n=`z.object({})`);let r=e.additionalProperties===void 0?void 0:I(e.additionalProperties,{...t,path:[...t.path,`additionalProperties`]}),i;if(e.patternProperties){let a=Object.fromEntries(Object.entries(e.patternProperties).map(([e,n])=>[e,I(n,{...t,path:[...t.path,`patternProperties`,e]})],{}));i=``,n?r?i+=`.catchall(z.union([${[...Object.values(a),r].join(`, `)}]))`:Object.keys(a).length>1?i+=`.catchall(z.union([${Object.values(a).join(`, `)}]))`:i+=`.catchall(${Object.values(a)})`:r?i+=k(`z.union([${[...Object.values(a),r].join(`, `)}])`,t):Object.keys(a).length>1?i+=k(`z.union([${Object.values(a).join(`, `)}])`,t):i+=k(`${Object.values(a)}`,t),i+=`.superRefine((value, ctx) => {
`,i+=`for (const key in value) {
`,r&&(e.properties?i+=`let evaluated = [${Object.keys(e.properties).map(e=>JSON.stringify(e)).join(`, `)}].includes(key)\n`:i+=`let evaluated = false
`);for(let n in e.patternProperties)i+=`if (key.match(new RegExp(`+JSON.stringify(n)+`))) {
`,r&&(i+=`evaluated = true
`),i+=`const result = `+a[n]+`.safeParse(value[key])
`,i+=`if (!result.success) {
`,i+=`ctx.addIssue({
          ${A(t)},
          code: 'custom',
          message: \`Invalid input: Key matching regex /\${key}/ must match schema\`,
          params: {
            issues: result.error.issues
          }
        })\n`,i+=`}
`,i+=`}
`;r&&(i+=`if (!evaluated) {
`,i+=`const result = `+r+`.safeParse(value[key])
`,i+=`if (!result.success) {
`,i+=`ctx.addIssue({
          ${A(t)},
          code: 'custom',
          message: \`Invalid input: must match catchall schema\`,
          params: {
            issues: result.error.issues
          }
        })\n`,i+=`}
`,i+=`}
`),i+=`}
`,i+=`})`}let a=n?i?n+i:r?r===`z.never()`?n+`.strict()`:n+`.catchall(${r})`:n:i||k(r||`z.any()`,t);return V.an.anyOf(e)&&(a+=`.and(${u({...e,anyOf:e.anyOf.map(e=>typeof e==`object`&&!e.type&&(e.properties||e.additionalProperties||e.patternProperties)?{...e,type:`object`}:e)},t)})`),V.a.oneOf(e)&&(a+=`.and(${E({...e,oneOf:e.oneOf.map(e=>typeof e==`object`&&!e.type&&(e.properties||e.additionalProperties||e.patternProperties)?{...e,type:`object`}:e)},t)})`),V.an.allOf(e)&&(a+=`.and(${y({...e,allOf:e.allOf.map(e=>typeof e==`object`&&!e.type&&(e.properties||e.additionalProperties||e.patternProperties)?{...e,type:`object`}:e)},t)})`),a}var M=e=>{let t=`z.string()`;t+=b(e,`format`,({value:e})=>{switch(e){case`email`:return[`.email(`,`)`];case`ip`:return[`.ip(`,`)`];case`ipv4`:return[`.ip({ version: "v4"`,`, message: `,` })`];case`ipv6`:return[`.ip({ version: "v6"`,`, message: `,` })`];case`uri`:return[`.url(`,`)`];case`uuid`:return[`.uuid(`,`)`];case`date-time`:return[`.datetime({ offset: true`,`, message: `,` })`];case`time`:return[`.time(`,`)`];case`date`:return[`.date(`,`)`];case`binary`:return[`.base64(`,`)`];case`duration`:return[`.duration(`,`)`]}}),t+=b(e,`pattern`,({json:e})=>[`.regex(new RegExp(${e})`,`, `,`)`]),t+=b(e,`minLength`,({json:e})=>[`.min(${e}`,`, `,`)`]),t+=b(e,`maxLength`,({json:e})=>[`.max(${e}`,`, `,`)`]),t+=b(e,`contentEncoding`,({value:e})=>{if(e===`base64`)return[`.base64(`,`)`]});let n=b(e,`contentMediaType`,({value:e})=>{if(e===`application/json`)return[`.transform((str, ctx) => { try { return JSON.parse(str); } catch (err) { ctx.addIssue({ code: "custom", message: "Invalid JSON" }); }}`,`, `,`)`]});return n!=``&&(t+=n,t+=b(e,`contentSchema`,({value:e})=>{if(e&&e instanceof Object)return[`.pipe(${I(e)}`,`, `,`)`]})),t},N=(e,t)=>e.oneOf.length?e.oneOf.length===1?I(e.oneOf[0],{...t,path:[...t.path,`oneOf`,0]}):`z.discriminatedUnion("${e.discriminator.propertyName}", [${e.oneOf.map((e,n)=>I(e,{...t,path:[...t.path,`oneOf`,n]})).join(`, `)}])`:`z.any()`,P=(e,...t)=>Object.keys(e).reduce((n,r)=>(t.includes(r)||(n[r]=e[r]),n),{}),F=(e,t)=>`${I(P(e,`nullable`),t,!0)}.nullable()`,I=(e,t={seen:new Map,path:[]},n)=>{if(typeof e!=`object`)return e?`z.any()`:`z.never()`;if(t.parserOverride){let n=t.parserOverride(e,t);if(typeof n==`string`)return n}let r=t.seen.get(e);if(r){if(r.r!==void 0)return r.r;if(t.depth===void 0||r.n>=t.depth)return`z.any()`;r.n+=1}else r={r:void 0,n:0},t.seen.set(e,r);let i=B(e,t);return n||(t.withoutDescribes||(i=L(e,i)),t.withoutDefaults||(i=R(e,i)),i=z(e,i)),r.r=i,i},L=(e,t)=>(e.description&&(t+=`.describe(${JSON.stringify(e.description)})`),t),R=(e,t)=>(e.default!==void 0&&(t+=`.default(${JSON.stringify(e.default)})`),t),z=(e,t)=>(e.readOnly&&(t+=`.readonly()`),t),B=(e,t)=>V.a.nullable(e)?F(e,t):V.an.object(e)?j(e,t):V.an.array(e)?x(e,t):V.an.anyOf(e)?u(e,t):V.an.allOf(e)?y(e,t):V.a.simpleDiscriminatedOneOf(e)?N(e,t):V.a.oneOf(e)?E(e,t):V.a.not(e)?m(e,t):V.an.enum(e)?C(e):V.a.const(e)?S(e):V.a.multipleType(e)?p(e,t):V.a.primitive(e,`string`)?M(e):V.a.primitive(e,`number`)||V.a.primitive(e,`integer`)?T(e):V.a.primitive(e,`boolean`)?d(e):V.a.primitive(e,`null`)?h(e):V.a.conditional(e)?w(e,t):f(e),V={an:{object:e=>e.type===`object`,array:e=>e.type===`array`,anyOf:e=>e.anyOf!==void 0,allOf:e=>e.allOf!==void 0,enum:e=>e.enum!==void 0},a:{nullable:e=>e.nullable===!0,multipleType:e=>Array.isArray(e.type),not:e=>e.not!==void 0,const:e=>e.const!==void 0,primitive:(e,t)=>e.type===t,conditional:e=>!!(`if`in e&&e.if&&`then`in e&&`else`in e&&e.then&&e.else),simpleDiscriminatedOneOf:e=>{if(!e.oneOf||!Array.isArray(e.oneOf)||e.oneOf.length===0||!e.discriminator||typeof e.discriminator!=`object`||!(`propertyName`in e.discriminator)||typeof e.discriminator.propertyName!=`string`)return!1;let t=e.discriminator.propertyName;return e.oneOf.every(e=>{if(!e||typeof e!=`object`||e.type!==`object`||!e.properties||typeof e.properties!=`object`||!(t in e.properties))return!1;let n=e.properties[t];return n&&typeof n==`object`&&n.type===`string`&&(n.const!==void 0||n.enum&&Array.isArray(n.enum)&&n.enum.length===1)&&Array.isArray(e.required)&&e.required.includes(t)})},oneOf:e=>e.oneOf!==void 0}},H=(e,{module:t,name:n,type:r,noImport:i,zodVersion:a=4,...o}={})=>{if(r&&(!n||t!==`esm`))throw Error("Option `type` requires `name` to be set and `module` to be `esm`");let s=I(e,{module:t,name:n,path:[],seen:new Map,zodVersion:a,...o}),c=o.withJsdocs&&typeof e!=`boolean`&&e.description?D(e.description):``;if(t===`cjs`?(s=`${c}module.exports = ${n?`{ ${JSON.stringify(n)}: ${s} }`:s}
`,i||(s=`${c}const { z } = require("zod")

${s}`)):t===`esm`?(s=`${c}export ${n?`const ${n} =`:`default`} ${s}
`,i||(s=`import { z } from "zod"

${s}`)):n&&(s=`${c}const ${n} = ${s}`),r&&n){let e=typeof r==`string`?r:`${n[0].toUpperCase()}${n.substring(1)}`;s+=`export type ${e} = z.infer<typeof ${n}>
`}return s},U=e(t(),1),W=n(),G=`{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "Product",
  "type": "object",
  "required": ["id", "name", "price"],
  "properties": {
    "id": {
      "type": "integer",
      "minimum": 1
    },
    "name": {
      "type": "string",
      "minLength": 1
    },
    "price": {
      "type": "number",
      "minimum": 0
    },
    "tags": {
      "type": "array",
      "items": {
        "type": "string"
      }
    },
    "inStock": {
      "type": "boolean"
    },
    "category": {
      "type": "string",
      "enum": ["electronics", "books", "clothing"]
    }
  }
}`,K=e=>{let t=e.trim().replace(/[^a-zA-Z0-9_]/g,``);return t?/^[A-Za-z_]/.test(t)?t:`schema${t}`:`schema`},q=[{value:`esm`,label:`ES Module (import z from "zod")`},{value:`cjs`,label:`CommonJS (const { z } = require("zod"))`},{value:`none`,label:`No import (schema only)`}],J=[{value:`3`,label:`Zod v3`},{value:`4`,label:`Zod v4`}];function Y(){let[e,t]=(0,U.useState)(G),[n,l]=(0,U.useState)(`Product`),[u,d]=(0,U.useState)(`esm`),[f,p]=(0,U.useState)(`3`),[m,h]=(0,U.useState)(``),[g,_]=(0,U.useState)(``);return(0,U.useEffect)(()=>{let t=setTimeout(()=>{if(!e.trim())h(``),_(``);else try{let t=JSON.parse(e),r=H(t,{name:K(n||t.title||`schema`),module:u,zodVersion:Number(f)});h(r.trim()),_(``)}catch(e){h(``),_(e instanceof Error?e.message:`Failed to convert JSON Schema to Zod.`)}},300);return()=>{clearTimeout(t)}},[e,n,u,f]),(0,W.jsxs)(s,{children:[(0,W.jsxs)(o,{children:[(0,W.jsxs)(`div`,{className:`mb-4 flex flex-col gap-4`,children:[(0,W.jsx)(i,{id:`zod-root-schema-name`,label:`Root Schema Name`,value:n,onChange:e=>l(e.target.value),placeholder:`Product`}),(0,W.jsx)(a,{label:`Module Format`,value:u,onChange:e=>d(e.target.value),options:q}),(0,W.jsx)(a,{label:`Zod Version`,value:f,onChange:e=>p(e.target.value),options:J})]}),(0,W.jsx)(r,{label:`JSON Schema Input`,value:e,onChange:e=>t(e.target.value),language:`json`,rows:22,sample:G,showFileUploadButton:!0,fileUploadAccepts:`.json,.txt`,downloadFileName:`schema.json`,placeholder:`Paste a JSON Schema document...`})]}),(0,W.jsx)(c,{children:(0,W.jsx)(r,{name:`json-schema-to-zod-output`,label:`Zod Schema Output`,value:g?`Error: ${g}`:m,language:`typescript`,readOnly:!0,rows:26,showClearButton:!1,showCopyButton:!g,showDownloadButton:!g,downloadFileName:`schema.ts`,placeholder:`Generated Zod schema code will appear here...`})})]})}l(Y);