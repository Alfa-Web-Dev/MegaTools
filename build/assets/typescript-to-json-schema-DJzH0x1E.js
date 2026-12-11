import{o as e,t}from"./rolldown-runtime-BCiCTKAo.js";import{a as n,t as r}from"./jsx-runtime-B2ExMGYk.js";import{t as i}from"./Textarea-D63d2z2u.js";import{t as a}from"./Checkbox-DdoanHl1.js";import{t as o}from"./Select-XOYaq_7P.js";import{n as s,r as c,t as l}from"./Right-BAFGYpFE.js";import{t as u}from"./RenderTool-CqGg35qI.js";import{t as d}from"./dist-BFZ0QLxv.js";import{t as f}from"./typescript-BgUFaV8g.js";var p=e(f(),1),m=class e extends Error{diagnostic;constructor(t){super(p.default.flattenDiagnosticMessageText(t.messageText,`
`)),this.diagnostic=e.createDiagnostic(t)}static createDiagnostic(e){return e.node&&e.node.pos!==-1&&(e.file=e.node.getSourceFile(),e.start=e.node.getStart(),e.length=e.node.getWidth(),e.node=void 0),e.code=`J - ${e.code}`,Object.assign({category:p.default.DiagnosticCategory.Error,file:void 0,length:0,start:0},e)}format(e=!1){return(e?p.default.formatDiagnosticsWithColorAndContext:p.default.formatDiagnostics)([this.diagnostic],{getCanonicalFileName:e=>e,getCurrentDirectory:()=>``,getNewLine:()=>`
`})}},h=class extends m{node;constructor(e){super({code:100,node:e,messageText:`Unknown node of kind "${p.default.SyntaxKind[e.kind]}"`}),this.node=e}},g=class extends m{type;constructor(e){super({code:101,messageText:`Unknown type "${e?.getId()}"`}),this.type=e}},_=class extends m{fullName;constructor(e){super({code:102,messageText:`No root type "${e}" found`}),this.fullName=e}},v=class extends m{name;defA;defB;constructor(e,t,n){super({code:103,messageText:`Type "${e}" has multiple definitions.`}),this.name=e,this.defA=t,this.defB=n}},y=class extends m{node;constructor(e,t){super({code:104,messageText:t,node:e}),this.node=e}},b=class extends m{node;constructor(e,t){super({code:105,messageText:e,node:t}),this.node=t}},x=class extends m{type;constructor(e,t){super({code:106,messageText:e}),this.type=t}},S=class extends m{definition;constructor(e,t){super({code:107,messageText:e}),this.definition=t}},ee=class extends m{constructor(e){super({code:108,...e})}},te=class e extends m{cause;constructor(e,t,n){super({code:109,messageText:e,node:t}),this.cause=n}static from(t,n,r){return r instanceof m?r:new e(t,n,r)}},ne={expose:`export`,topRef:!0,jsDoc:`extended`,markdownDescription:!1,fullDescription:!1,sortProps:!0,strictTuples:!1,skipTypeCheck:!1,encodeRefs:!0,minify:!1,extraTags:[],additionalProperties:!1,discriminatorType:`json-schema`,functions:`comment`};function C(e){return e.filter((t,n)=>e.indexOf(t)===n)}var re=e(t(((e,t)=>{var{hasOwnProperty:n}=Object.prototype,r=_();r.configure=_,r.stringify=r,r.default=r,e.stringify=r,e.configure=_,t.exports=r;var i=/[\u0000-\u001f\u0022\u005c\ud800-\udfff]/;function a(e){return e.length<5e3&&!i.test(e)?`"${e}"`:JSON.stringify(e)}function o(e,t){if(e.length>200||t)return e.sort(t);for(let t=1;t<e.length;t++){let n=e[t],r=t;for(;r!==0&&e[r-1]>n;)e[r]=e[r-1],r--;e[r]=n}return e}var s=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Object.getPrototypeOf(new Int8Array)),Symbol.toStringTag).get;function c(e){return s.call(e)!==void 0&&e.length!==0}function l(e,t,n){e.length<n&&(n=e.length);let r=t===`,`?``:` `,i=`"0":${r}${e[0]}`;for(let a=1;a<n;a++)i+=`${t}"${a}":${r}${e[a]}`;return i}function u(e){if(n.call(e,`circularValue`)){let t=e.circularValue;if(typeof t==`string`)return`"${t}"`;if(t==null)return t;if(t===Error||t===TypeError)return{toString(){throw TypeError(`Converting circular structure to JSON`)}};throw TypeError(`The "circularValue" argument must be of type string or the value null or undefined`)}return`"[Circular]"`}function d(e){let t;if(n.call(e,`deterministic`)&&(t=e.deterministic,typeof t!=`boolean`&&typeof t!=`function`))throw TypeError(`The "deterministic" argument must be of type boolean or comparator function`);return t===void 0||t}function f(e,t){let r;if(n.call(e,t)&&(r=e[t],typeof r!=`boolean`))throw TypeError(`The "${t}" argument must be of type boolean`);return r===void 0||r}function p(e,t){let r;if(n.call(e,t)){if(r=e[t],typeof r!=`number`)throw TypeError(`The "${t}" argument must be of type number`);if(!Number.isInteger(r))throw TypeError(`The "${t}" argument must be an integer`);if(r<1)throw RangeError(`The "${t}" argument must be >= 1`)}return r===void 0?1/0:r}function m(e){return e===1?`1 item`:`${e} items`}function h(e){let t=new Set;for(let n of e)(typeof n==`string`||typeof n==`number`)&&t.add(String(n));return t}function g(e){if(n.call(e,`strict`)){let t=e.strict;if(typeof t!=`boolean`)throw TypeError(`The "strict" argument must be of type boolean`);if(t)return e=>{let t=`Object can not safely be stringified. Received type ${typeof e}`;throw typeof e!=`function`&&(t+=` (${e.toString()})`),Error(t)}}}function _(e){e={...e};let t=g(e);t&&(e.bigint===void 0&&(e.bigint=!1),`circularValue`in e||(e.circularValue=Error));let n=u(e),r=f(e,`bigint`),i=d(e),s=typeof i==`function`?i:void 0,_=p(e,`maximumDepth`),v=p(e,`maximumBreadth`);function y(e,l,u,d,f,p){let h=l[e];switch(typeof h==`object`&&h&&typeof h.toJSON==`function`&&(h=h.toJSON(e)),h=d.call(l,e,h),typeof h){case`string`:return a(h);case`object`:{if(h===null)return`null`;if(u.indexOf(h)!==-1)return n;let e=``,t=`,`,r=p;if(Array.isArray(h)){if(h.length===0)return`[]`;if(_<u.length+1)return`"[Array]"`;u.push(h),f!==``&&(p+=f,e+=`\n${p}`,t=`,\n${p}`);let n=Math.min(h.length,v),i=0;for(;i<n-1;i++){let n=y(String(i),h,u,d,f,p);e+=n===void 0?`null`:n,e+=t}let a=y(String(i),h,u,d,f,p);if(e+=a===void 0?`null`:a,h.length-1>v){let n=h.length-v-1;e+=`${t}"... ${m(n)} not stringified"`}return f!==``&&(e+=`\n${r}`),u.pop(),`[${e}]`}let l=Object.keys(h),g=l.length;if(g===0)return`{}`;if(_<u.length+1)return`"[Object]"`;let b=``,x=``;f!==``&&(p+=f,t=`,\n${p}`,b=` `);let S=Math.min(g,v);i&&!c(h)&&(l=o(l,s)),u.push(h);for(let n=0;n<S;n++){let r=l[n],i=y(r,h,u,d,f,p);i!==void 0&&(e+=`${x}${a(r)}:${b}${i}`,x=t)}if(g>v){let n=g-v;e+=`${x}"...":${b}"${m(n)} not stringified"`,x=t}return f!==``&&x.length>1&&(e=`\n${p}${e}\n${r}`),u.pop(),`{${e}}`}case`number`:return isFinite(h)?String(h):t?t(h):`null`;case`boolean`:return h===!0?`true`:`false`;case`undefined`:return;case`bigint`:if(r)return String(h);default:return t?t(h):void 0}}function b(e,i,o,s,c,l){switch(typeof i==`object`&&i&&typeof i.toJSON==`function`&&(i=i.toJSON(e)),typeof i){case`string`:return a(i);case`object`:{if(i===null)return`null`;if(o.indexOf(i)!==-1)return n;let e=l,t=``,r=`,`;if(Array.isArray(i)){if(i.length===0)return`[]`;if(_<o.length+1)return`"[Array]"`;o.push(i),c!==``&&(l+=c,t+=`\n${l}`,r=`,\n${l}`);let n=Math.min(i.length,v),a=0;for(;a<n-1;a++){let e=b(String(a),i[a],o,s,c,l);t+=e===void 0?`null`:e,t+=r}let u=b(String(a),i[a],o,s,c,l);if(t+=u===void 0?`null`:u,i.length-1>v){let e=i.length-v-1;t+=`${r}"... ${m(e)} not stringified"`}return c!==``&&(t+=`\n${e}`),o.pop(),`[${t}]`}o.push(i);let u=``;c!==``&&(l+=c,r=`,\n${l}`,u=` `);let d=``;for(let e of s){let n=b(e,i[e],o,s,c,l);n!==void 0&&(t+=`${d}${a(e)}:${u}${n}`,d=r)}return c!==``&&d.length>1&&(t=`\n${l}${t}\n${e}`),o.pop(),`{${t}}`}case`number`:return isFinite(i)?String(i):t?t(i):`null`;case`boolean`:return i===!0?`true`:`false`;case`undefined`:return;case`bigint`:if(r)return String(i);default:return t?t(i):void 0}}function x(e,u,d,f,p){switch(typeof u){case`string`:return a(u);case`object`:{if(u===null)return`null`;if(typeof u.toJSON==`function`){if(u=u.toJSON(e),typeof u!=`object`)return x(e,u,d,f,p);if(u===null)return`null`}if(d.indexOf(u)!==-1)return n;let t=p;if(Array.isArray(u)){if(u.length===0)return`[]`;if(_<d.length+1)return`"[Array]"`;d.push(u),p+=f;let e=`\n${p}`,n=`,\n${p}`,r=Math.min(u.length,v),i=0;for(;i<r-1;i++){let t=x(String(i),u[i],d,f,p);e+=t===void 0?`null`:t,e+=n}let a=x(String(i),u[i],d,f,p);if(e+=a===void 0?`null`:a,u.length-1>v){let t=u.length-v-1;e+=`${n}"... ${m(t)} not stringified"`}return e+=`\n${t}`,d.pop(),`[${e}]`}let r=Object.keys(u),h=r.length;if(h===0)return`{}`;if(_<d.length+1)return`"[Object]"`;p+=f;let g=`,\n${p}`,y=``,b=``,S=Math.min(h,v);c(u)&&(y+=l(u,g,v),r=r.slice(u.length),S-=u.length,b=g),i&&(r=o(r,s)),d.push(u);for(let e=0;e<S;e++){let t=r[e],n=x(t,u[t],d,f,p);n!==void 0&&(y+=`${b}${a(t)}: ${n}`,b=g)}if(h>v){let e=h-v;y+=`${b}"...": "${m(e)} not stringified"`,b=g}return b!==``&&(y=`\n${p}${y}\n${t}`),d.pop(),`{${y}}`}case`number`:return isFinite(u)?String(u):t?t(u):`null`;case`boolean`:return u===!0?`true`:`false`;case`undefined`:return;case`bigint`:if(r)return String(u);default:return t?t(u):void 0}}function S(e,u,d){switch(typeof u){case`string`:return a(u);case`object`:{if(u===null)return`null`;if(typeof u.toJSON==`function`){if(u=u.toJSON(e),typeof u!=`object`)return S(e,u,d);if(u===null)return`null`}if(d.indexOf(u)!==-1)return n;let t=``,r=u.length!==void 0;if(r&&Array.isArray(u)){if(u.length===0)return`[]`;if(_<d.length+1)return`"[Array]"`;d.push(u);let e=Math.min(u.length,v),n=0;for(;n<e-1;n++){let e=S(String(n),u[n],d);t+=e===void 0?`null`:e,t+=`,`}let r=S(String(n),u[n],d);if(t+=r===void 0?`null`:r,u.length-1>v){let e=u.length-v-1;t+=`,"... ${m(e)} not stringified"`}return d.pop(),`[${t}]`}let f=Object.keys(u),p=f.length;if(p===0)return`{}`;if(_<d.length+1)return`"[Object]"`;let h=``,g=Math.min(p,v);r&&c(u)&&(t+=l(u,`,`,v),f=f.slice(u.length),g-=u.length,h=`,`),i&&(f=o(f,s)),d.push(u);for(let e=0;e<g;e++){let n=f[e],r=S(n,u[n],d);r!==void 0&&(t+=`${h}${a(n)}:${r}`,h=`,`)}if(p>v){let e=p-v;t+=`${h}"...":"${m(e)} not stringified"`}return d.pop(),`{${t}}`}case`number`:return isFinite(u)?String(u):t?t(u):`null`;case`boolean`:return u===!0?`true`:`false`;case`undefined`:return;case`bigint`:if(r)return String(u);default:return t?t(u):void 0}}function ee(e,t,n){if(arguments.length>1){let r=``;if(typeof n==`number`?r=` `.repeat(Math.min(n,10)):typeof n==`string`&&(r=n.slice(0,10)),t!=null){if(typeof t==`function`)return y(``,{"":e},[],t,r,``);if(Array.isArray(t))return b(``,e,[],h(t),r,``)}if(r.length!==0)return x(``,e,[],r,``)}return S(``,e,[])}return ee}}))());re.configure;var ie=re.default;function ae(e,t){let n=[],r=new Set(e.map(e=>ie(e)));for(let e of t)r.has(ie(e))&&n.push(e);return n}function oe(e,t){let n={...structuredClone(e),...structuredClone(t)};for(let r in e)if(t.hasOwnProperty(r)){let i=e[r],a=t[r];if(i!=null&&a!=null&&typeof i==`object`&&typeof a==`object`&&`type`in i&&`type`in a&&i.type==a.type){let e=se(i,a);if(e!=null){let t=e.length===1;n[r][t?`const`:`enum`]=t?e[0]:e,delete n[r][t?`enum`:`const`]}}}return n}function se(e,t){let n=e.const===void 0?e.enum:[e.const],r=t.const===void 0?t.enum:[t.const];if(n==null&&r!=null)return r;if(n!=null&&r==null)return n;if(n!=null&&r!=null)return ae(n,r)}var w=class{getName(){return this.getId()}},T=class extends w{id;type;constructor(e,t){super(),this.id=e,this.type=t}getId(){return this.id}getType(){return this.type}};function ce(e){if(typeof e==`number`)return e;let t=typeof e==`string`?e:ie(e);if(t.length<20)return t;let n=0;for(let e=0;e<t.length;e++){let r=t.charCodeAt(e);n=(n<<5)-n+r,n&=n}return n<0?-n:n}function E(e,t){let n=[];for(;e;){let t=e.getSourceFile();if(!t)n.push(Math.random());else{let r=t.fileName.replace(/[\\/]/g,`_`);n.push(ce(r),e.pos,e.end)}e=e.parent}let r=n.join(`-`),i=t.getArguments();return i.length?`${r}<${i.map(e=>e?.getId()).join(`,`)}>`:r}var D=class extends w{type;annotations;nullable;constructor(e,t,n){super(),this.type=e,this.annotations=t,this.nullable=n}getId(){return this.type.getId()+ce([this.isNullable(),this.annotations])}getType(){return this.type}getAnnotations(){return this.annotations}isNullable(){return this.nullable}},O=class extends w{name;type;constructor(e,t){super(),this.name=e,this.type=t}getId(){return`def-${this.type.getId()}`}getName(){return this.name||super.getName()}getType(){return this.type}},k=class extends w{getId(){return`never`}},le=class extends k{getId(){return`hidden`}},A=class extends w{value;constructor(e){super(),this.value=e}getId(){return JSON.stringify(this.value)}getValue(){return this.value}isString(){return typeof this.value==`string`}},ue=class extends w{type=null;id=null;name=null;getId(){if(this.id==null)throw new x(`Reference type ID not set yet`,this);return this.id}setId(e){this.id=e}getName(){if(this.name==null)throw new x(`Reference type name not set yet`,this);return this.name}setName(e){this.name=e}getType(){if(this.type==null)throw new x(`Reference type not set yet`,this);return this.type}hasType(){return this.type!=null}setType(e){this.type=e,this.setId(e.getId()),this.setName(e.getName())}};function de(e){let t=new Map;for(let n of e)t.set(n.getId(),n);return Array.from(t.values())}var j=class e extends w{types;discriminator=void 0;constructor(t){super(),this.types=de(t.reduce((t,n)=>(n instanceof e?t.push(...n.getTypes()):n instanceof k||t.push(n),t),[]))}setDiscriminator(e){this.discriminator=e}getDiscriminator(){return this.discriminator}getId(){return`(${this.types.map(e=>e.getId()).join(`|`)})`}getName(){return`(${this.types.map(e=>e.getName()).join(`|`)})`}getTypes(){return this.types}normalize(){if(this.types.length===0)return new k;if(this.types.length===1)return this.types[0];{let t=new e(this.types.filter(e=>!(M(e)instanceof k)));return t.getTypes().length>1?t:t.normalize()}}getFlattenedTypes(t=he){return this.getTypes().filter(e=>!pe(e)).map(t).flatMap(n=>n instanceof e?n.getFlattenedTypes(t):n)}};function M(e){return e instanceof O||e instanceof T||e instanceof D||e instanceof ue&&e.hasType()?M(e.getType()):e}function fe(e){return e instanceof D||e instanceof T?fe(e.getType()):e}function pe(e){return e instanceof le||e instanceof k?!0:e instanceof O||e instanceof T||e instanceof D?pe(e.getType()):!1}function me(e){let t=M(e);return t instanceof A||t instanceof j&&t.getTypes().every(e=>me(e))}function he(e){return e instanceof T?he(e.getType()):e}function ge(e){return(t,n)=>{let r=e.getDefinition(M(n));t.properties=oe(r.properties||{},t.properties||{});function i(e){return e!==void 0&&e!==!0}if(i(t.additionalProperties)&&i(r.additionalProperties)){let e=[],n=[],i=t=>{if(t){if(t.anyOf)for(let r of t.anyOf)r.type?n=n.concat(Array.isArray(r.type)?r.type:[r.type]):e.push(r);else t.type?n=n.concat(Array.isArray(t.type)?t.type:[t.type]):e.push(t)}};i(t.additionalProperties),i(r.additionalProperties),n=C(n),e=C(e),n.length>1?e.push({type:n}):n.length===1&&e.push({type:n[0]}),e.length>1?t.additionalProperties={anyOf:e}:e.length===1?Object.keys(e[0]).length===0?delete t.additionalProperties:t.additionalProperties=e[0]:t.additionalProperties=!1}return r.required&&(t.required=C((t.required||[]).concat(r.required)).sort()),(r.additionalProperties||r.additionalProperties===void 0)&&t.additionalProperties==0&&delete t.additionalProperties,t}}var _e=class extends w{},N=class extends _e{getId(){return`boolean`}},P=class extends _e{getId(){return`null`}},F=class extends w{id;values;types;constructor(e,t){super(),this.id=e,this.values=t,this.types=t.map(e=>e==null?new P:new A(e))}getId(){return this.id}getValues(){return this.values}getTypes(){return this.types}};function*ve(e){if(!e)return;let t=fe(e);if(t instanceof A)yield t.getValue().toString();else if(t instanceof j||t instanceof F)for(let e of t.getTypes())yield*ve(e);else if(t instanceof T||t instanceof O)yield*ve(t.getType());else if(t instanceof N)yield*ve(new j([new A(`true`),new A(`false`)]));else throw new g(t)}function ye(e){return[...ve(e)]}function I(e){return e.symbol}function be(e,t){let n=I(e);return n?n.getJsDocTags()?.some(e=>e.name===t):!1}var L=class extends w{getId(){return`any`}},R=class extends w{item;constructor(e){super(),this.item=e}getId(){return`${this.item.getId()}[]`}getItem(){return this.item}},z=class extends w{types;constructor(e){super(),this.types=e}getId(){return`(${this.types.map(e=>e.getId()).join(`&`)})`}getTypes(){return this.types}},xe=new Set([`'`,`"`]);function Se(e,t=xe){let n=e.length,r=e.charAt(0),i=e.charAt(n-1);return n>=2&&r===i&&t.has(r)?e.substring(1,n-1):e}var B=class{name;type;required;constructor(e,t,n){this.name=e,this.type=t,this.required=n}getName(){return Se(this.name)}getType(){return this.type}isRequired(){return this.required}},V=class extends w{id;baseTypes;properties;additionalProperties;nonPrimitive;constructor(e,t,n,r,i=!1){super(),this.id=e,this.baseTypes=t,this.properties=n,this.additionalProperties=r,this.nonPrimitive=i}getId(){return this.id}getBaseTypes(){return this.baseTypes}getProperties(){return this.properties}getAdditionalProperties(){return this.additionalProperties}getNonPrimitive(){return this.nonPrimitive}},Ce=class extends w{item;constructor(e){super(),this.item=e}getId(){return`${this.item.getId()}?`}getType(){return this.item}},H=class extends w{item;title;constructor(e,t=null){super(),this.item=e,this.title=t}getId(){return`...${this.item.getId()}${this.title||``}`}getTitle(){return this.title}getType(){return this.item}};function we(e){let t=[];for(let n of e)if(n instanceof H){let e=M(n.getType());t=[...t,...e instanceof U?we(e.getTypes()):[n]]}else t.push(n);return t}var U=class extends w{types;constructor(e){super(),this.types=we(e)}getId(){return`[${this.types.map(e=>e?.getId()??`never`).join(`,`)}]`}getTypes(){return this.types}},W=class extends w{getId(){return`undefined`}},G=class extends w{erroredSource;constructor(e=!1){super(),this.erroredSource=e}getId(){return`unknown`}};function Te(e){return e instanceof G&&e.erroredSource}var Ee=class extends w{getId(){return`void`}},K=class extends _e{preserveLiterals;constructor(e=!1){super(),this.preserveLiterals=e}getId(){return`string`}getPreserveLiterals(){return this.preserveLiterals}},q=class extends _e{getId(){return`number`}},De=class extends w{id;constructor(e){super(),this.id=e}getId(){return this.id}};function Oe(e){let t=[],n=e.getTypes().filter(e=>{if(e instanceof V)t.push(e);else return!0;return!1});return t.length===1?n.push(t[0]):t.length>1&&n.push(new V(`combined-objects-${e.getId()}`,t,[],!1)),n}function ke(e){e=M(e);let t=[];if(e instanceof V){t.push(...e.getProperties());for(let n of e.getBaseTypes())t.push(...ke(n))}return t}function Ae(e){switch(typeof e){case`string`:return new K;case`number`:return new q;case`boolean`:return new N}}function J(e,t,n=new Map,r=new Set){if(t=M(t),e=M(e),t instanceof k)return!0;if(e instanceof k)return!1;if(e instanceof De){let r=e.getName(),i=n.get(r);return i===void 0?n.set(r,t):n.set(r,new j([i,t])),!0}if(t.getId()===e.getId()||r.has(t)||r.has(e)||t instanceof L||e instanceof L||e instanceof G)return!0;if(e instanceof Ee)return t instanceof P||t instanceof W;if(t instanceof j||t instanceof F)return t.getTypes().every(t=>J(e,t,n,r));if(t instanceof z)return Oe(t).some(t=>J(e,t,n,r));if(e instanceof R){let i=e.getItem();return t instanceof R?J(i,t.getItem(),n,r):t instanceof U&&J(i,new j(t.getTypes()),n,r)}if(e instanceof j||e instanceof F)return e.getTypes().some(e=>J(e,t,n,r));if(e instanceof z)return Oe(e).every(e=>J(e,t,n,r));if(t instanceof A)return J(e,Ae(t.getValue()),n);if(e instanceof V){if(e.getNonPrimitive()&&(t instanceof q||t instanceof K||t instanceof N))return!1;let i=ke(e);if(i.length===0)return!J(new j([new W,new P]),t,n,r);if(t instanceof V){let a=ke(t),o=i.some(e=>a.some(t=>e.getName()===t.getName()));return i.every(e=>a.find(t=>e.getName()===t.getName())!=null||o&&!e.isRequired())&&a.every(a=>{let o=i.find(e=>e.getName()===a.getName());return o==null||J(o.getType(),a.getType(),n,new Set(r).add(t).add(e))})}if(t instanceof R||t instanceof U){let e=i.find(e=>e.getName()===`length`&&e.isRequired())?.getType();if(t instanceof R)return e instanceof q;if(t instanceof U&&e instanceof A){let n=t.getTypes(),r=e.getValue();return n.length===r}}}if(e instanceof U&&t instanceof U){let i=t.getTypes(),a=e.getTypes();return a.every((e,t)=>{let o=a.length,s=i.length;if(t==o-1&&o<=s+1){if(e instanceof H){let a=[];for(let e=t;e<s;e++)a.push(i[e]);return J(e.getType(),new U(a),n,r)}if(o<s)return!1}let c=i[t];return e instanceof Ce?!c||J(e,c,n,r)||J(e.getType(),c,n,r):c!==void 0&&J(e,c,n,r)})}return!1}function je(e){return be(e,`hidden`)}function Me(e,t){let n=e.modifiers;return n!=null&&n.some(e=>e.kind===t)}function Ne(e){return!(Me(e,p.default.SyntaxKind.PrivateKeyword)||Me(e,p.default.SyntaxKind.ProtectedKeyword))}function Pe(e){return Me(e,p.default.SyntaxKind.StaticKeyword)}function Fe(e,t){let n=M(e);if(n instanceof j||n instanceof F){let r=!1,i=[];for(let e of n.getTypes()){let n=M(e),a=Fe(n,t);a instanceof k?r=!0:a===n?i.push(e):(i.push(a),r=!0)}return r?i.length===0?new k:i.length===1?i[0]:new j(i):e}return t(n)?e:new k}function Ie(e){return!(e instanceof k)}function Le(e,t){return e instanceof D?new D(t,e.getAnnotations(),e.isNullable()):t}function Re(e){let t=[],n=0;for(let r of e.getTypes()){let e=fe(r);if(e instanceof W)n++;else if(e instanceof j){let i=Re(e);n+=i.numRemoved,t.push(Le(r,i.newType))}else t.push(r)}let r=t.length==0?new W:t.length==1?t[0]:new j(t);return{numRemoved:n,newType:r}}var ze=14;function Y(e,t,n){if(typeof e!=`boolean`){if(e.$ref){let r=decodeURIComponent(e.$ref.slice(ze));if(n.has(r)||!Ve(e.$ref))return;n.add(r);let i=t[r];if(!i)throw new S(`Encountered a reference to a missing definition, this is a bug.`,e);Y(i,t,n)}else if(e.anyOf)for(let r of e.anyOf)Y(r,t,n);else if(e.allOf)for(let r of e.allOf)Y(r,t,n);else if(e.oneOf)for(let r of e.oneOf)Y(r,t,n);else if(e.not)Y(e.not,t,n);else if(e.type?.includes(`object`)){for(let r in e.properties||{}){let i=e.properties[r];Y(i,t,n)}let r=e.additionalProperties;r&&Y(r,t,n)}else if(e.type?.includes(`array`)){let r=e.items;if(Array.isArray(r))for(let e of r)Y(e,t,n);else r&&Y(r,t,n)}else e.then&&Y(e.then,t,n)}}function Be(e,t){if(!e)return t;let n=new Set;Y(e,t,n);let r={};for(let e of n)r[e]=t[e];return r}function Ve(e){return e.charAt(0)===`#`}function He(e){if(e===null)return`null`;let t=typeof e;if(t===`string`||t===`number`||t===`boolean`)return t;if(Array.isArray(e))return`array`;if(t===`object`)return`object`;throw new b(`JavaScript type "typeof " can't be converted to JSON type name`)}var Ue=class{supportsType(e){return e instanceof F}getDefinition(e){let t=C(e.getValues()),n=C(t.map(He));return t.length===1?{type:n[0],const:t[0]}:{type:We(n),enum:t}}getChildren(e){return[]}};function We(e){return e.length===1?e[0]:e}var Ge=class{supportsType(e){return e instanceof j&&e.getTypes().length>0&&Ke(e)}getDefinition(e){let t=!1,n=!1,r=!0,i=!1,a=e.getFlattenedTypes().filter(e=>e instanceof K?(t=!0,n||=e.getPreserveLiterals(),!1):e instanceof P?(i=!0,!0):(e instanceof A&&!e.isString()&&(r=!1),!0));if(r&&t&&!n)return i?{type:[`string`,`null`]}:{type:`string`};let o=new Set,s=new Set;for(let e of a)qe(e,s),Je(e,o);let c=s.size===1&&o.size===1?{type:We(Array.from(s)),const:Array.from(o)[0]}:{type:We(Array.from(s)),enum:Array.from(o)};return t?{anyOf:[{type:`string`},c]}:c}getChildren(){return[]}};function Ke(e){return e.getFlattenedTypes().every(e=>e instanceof A||e instanceof P||e instanceof K||e instanceof F)}function qe(e,t){if(e instanceof F)for(let n of e.getValues())t.add(He(n));else e instanceof A?t.add(He(e.getValue())):t.add(He(null))}function Je(e,t){if(e instanceof F)for(let n of e.getValues())t.add(n);else e instanceof A?t.add(e.getValue()):t.add(null)}var Ye=class{typeChecker;childNodeParser;constructor(e,t){this.typeChecker=e,this.childNodeParser=t}supportsNode(e){return e.kind===p.default.SyntaxKind.IntersectionType}createType(e,t){let n=e.types.map(e=>this.childNodeParser.createType(e,t));if(n.filter(e=>e instanceof k).length)return new k;if(n.length===2&&n.some(e=>Xe(e))){if(n.some(e=>e instanceof K))return new K(!0);let e=n.find(e=>!Xe(e));if(e instanceof A||e instanceof j&&Ke(e))return e}return Qe(n)}};function Xe(e){let t=M(e);return t instanceof V&&!t.getAdditionalProperties()&&!t.getProperties().length}function Ze(e){let t=M(e);return t instanceof j?t.getTypes().reduce((e,t)=>(e.push(...Ze(t)),e),[]):[e]}function Qe(e){if(e=de(e),e.length===1)return e[0];let t=e.map(Ze),n=[];function r(e,i=[]){for(let a of t[e]){let o=[...i,a];if(e<t.length-1)r(e+1,o);else if(o=de(o),o.some(e=>e instanceof W))n.push(new W);else{let e=o.filter(e=>e instanceof _e);if(e.length===1){let t=e[0],r=o.filter(e=>e instanceof A).filter(e=>{let n=e.getValue();return t instanceof K&&typeof n==`string`});r.length===1?n.push(r[0]):r.length>1?n.push(new j(de(r))):n.push(t)}else e.length>1||(o.length===1?n.push(o[0]):n.push(new z(o)))}}}if(r(0),n.length===1)return n[0];if(n.length>1)return new j(n);throw new b(`Could not translate intersection to union.`)}function $e(e){return C(e.map(e=>e.getValue())).map(e=>new A(e))}function et(e){if(e=M(e),e instanceof z||e instanceof j)return $e(e.getTypes().reduce((e,t)=>[...e,...et(t)],[]));if(e instanceof U)return e.getTypes().map((e,t)=>new A(t));if(e instanceof V){let t=e.getProperties().map(e=>new A(e.getName()));return $e(e.getBaseTypes().reduce((e,t)=>[...e,...et(t)],t))}return[]}function tt(e,t){if(e=M(e),e instanceof z||e instanceof j){let n=[],r;for(let i of e.getTypes()){let e=tt(i,t);e&&(n.push(e),r||=e)}n=de(n);let i;return n.length==1?r:(n.length>1&&(i=e instanceof j?new j(n):Qe(n)),i?r?Le(r,i):i:void 0)}if(e instanceof U&&t instanceof A)return e.getTypes().find((e,n)=>n===t.getValue());if(e instanceof R&&t instanceof q)return e.getItem();if(e instanceof V){if(t instanceof A){let n=e.getProperties().find(e=>e.getName()===t.getValue());if(n){let e=n.getType();if(e===void 0)return;let t=fe(e);return n.isRequired()||(t instanceof j?t.getTypes().some(e=>e instanceof W)||(t=new j([...t.getTypes(),new W])):t=new j([t,new W])),Le(e,t)}}let n=e.getAdditionalProperties();if(n instanceof w)return n;if(n===!0)return new L;for(let n of e.getBaseTypes()){let e=tt(n,t);if(e)return e}}}var nt=class extends w{namedArguments;comment;constructor(e,t){super(),this.namedArguments=t,e&&(this.comment=`(${e.parameters.map(e=>e.getFullText()).join(`,`)}) =>${e.type?.getFullText()}`)}getId(){return`function`}getComment(){return this.comment}getNamedArguments(){return this.namedArguments}},rt=class extends _e{getId(){return`symbol`}},it=e(d(),1),at=class e{extraTags;static requiresDollar=new Set([`id`,`comment`,`ref`]);static textTags=new Set([`title`,`description`,`id`,`format`,`pattern`,`ref`,`comment`,`contentMediaType`,`contentEncoding`,`discriminator`]);static jsonTags=new Set([`minimum`,`exclusiveMinimum`,`maximum`,`exclusiveMaximum`,`multipleOf`,`minLength`,`maxLength`,`minProperties`,`maxProperties`,`minItems`,`maxItems`,`uniqueItems`,`propertyNames`,`contains`,`const`,`examples`,`default`,`required`,`if`,`then`,`else`,`readOnly`,`writeOnly`,`deprecated`]);constructor(e){this.extraTags=e}getAnnotations(t){let n=I(t);if(!n)return;let r=n.getJsDocTags();if(!r||!r.length)return;let i=r.reduce((t,n)=>{let r=this.parseJsDocTag(n);return r!==void 0&&(e.requiresDollar.has(n.name)?t[`$`+n.name]=r:t[n.name]=r),t},{});return Object.keys(i).length?i:void 0}parseJsDocTag(t){let n=e.textTags.has(t.name),r=n?``:`true`,i=t.text?.map(e=>e.text).join(``)||r;if(n)return i;let a=this.parseJson(i);if(a=a===void 0?i:a,e.jsonTags.has(t.name)||this.extraTags?.has(t.name))return a}parseJson(e){try{return it.default.parse(e)}catch{return}}};function ot(e){let t=e.getSourceFile(),n=p.default.getJSDocCommentsAndTags(e);if(!n||n.length===0)return;let r=``;for(let e of n)r+=e.getFullText(t)+`
`;return r=r.trim(),st(r).trim()}function st(e){return e.replace(/^\/\*\*[^\S\n]*\n?/,``).replace(/(\r?\n)?[^\S\n]*\*\/$/,``).split(/\n/).map(e=>{let t=e.trimStart();if(t[0]!==`*`)return e;let n=t[1]===` `?2:1;return t.substring(n)}).join(`
`)}var ct=class extends at{typeChecker;markdownDescription;fullDescription;constructor(e,t,n,r){super(t),this.typeChecker=e,this.markdownDescription=n,this.fullDescription=r}getAnnotations(e){let t={...this.getDescriptionAnnotation(e),...this.getTypeAnnotation(e),...this.getExampleAnnotation(e),...super.getAnnotations(e)};return Object.keys(t).length?t:void 0}isNullable(e){let t=I(e);if(!t)return!1;let n=t.getJsDocTags();return!n||!n.length?!1:!!n.find(e=>e.name===`nullable`)}getDescriptionAnnotation(e){let t=I(e);if(!t)return;let n={},r=t.getDocumentationComment(this.typeChecker);if(r&&r.length){let e=r.map(e=>e.text).join(` `).replace(/\r/g,``).trim();n.description=e.replace(/(?<=[^\n])\n(?=[^\n*-])/g,` `).trim(),this.markdownDescription&&(n.markdownDescription=e)}if(this.fullDescription){let t=ot(e)?.trim();t&&(n.fullDescription=t)}return Object.keys(n).length?n:void 0}getTypeAnnotation(e){let t=I(e);if(!t)return;let n=t.getJsDocTags();if(!n||!n.length)return;let r=n.find(e=>e.name===`asType`);if(r)return{type:(r.text??[]).map(e=>e.text).join(``)}}getExampleAnnotation(e){let t=I(e);if(!t)return;let n=t.getJsDocTags();if(!n||!n.length)return;let r=[];for(let e of n.filter(e=>e.name===`example`)){let t=(e.text??[]).map(e=>e.text).join(``);try{r.push(it.default.parse(t))}catch{}}if(r.length!==0)return{examples:r}}},lt=class{typeFormatters;constructor(e){this.typeFormatters=e}addTypeFormatter(e){return this.typeFormatters.push(e),this}supportsType(e){return this.typeFormatters.some(t=>t.supportsType(e))}getDefinition(e){return this.getTypeFormatter(e).getDefinition(e)}getChildren(e){return this.getTypeFormatter(e).getChildren(e)}getTypeFormatter(e){for(let t of this.typeFormatters)if(t.supportsType(e))return t;throw new g(e)}},ut=class{childTypeFormatter;definition=new Map;children=new Map;constructor(e){this.childTypeFormatter=e}supportsType(e){return this.childTypeFormatter.supportsType(e)}getDefinition(e){if(this.definition.has(e))return this.definition.get(e);let t={};return this.definition.set(e,t),Object.assign(t,this.childTypeFormatter.getDefinition(e)),t}getChildren(e){if(this.children.has(e))return this.children.get(e);let t=[];return this.children.set(e,t),t.push(...this.childTypeFormatter.getChildren(e)),C(t)}},dt=class{childTypeFormatter;constructor(e){this.childTypeFormatter=e}supportsType(e){return e instanceof T}getDefinition(e){return this.childTypeFormatter.getDefinition(e.getType())}getChildren(e){return this.childTypeFormatter.getChildren(e.getType())}};function ft(e){let t=e.oneOf||e.anyOf;if(t&&t.filter(e=>e.type===`null`).length===0)t.push({type:`null`});else if(e.type&&e.type!==`object`)Array.isArray(e.type)?e.type.indexOf(`null`)===-1&&e.type.push(`null`):e.type!==`null`&&(e.type=[e.type,`null`]),e.enum&&e.enum.indexOf(null)===-1&&e.enum.push(null);else{let t={};if(`anyOf`in e){for(let t of e.anyOf)if(t.type===`null`)return e}for(let n of Object.keys(e))n!==`description`&&n!==`title`&&n!=="default"&&(t[n]=e[n],delete e[n]);e.anyOf=[t,{type:`null`}]}return e}var pt=class{childTypeFormatter;constructor(e){this.childTypeFormatter=e}supportsType(e){return e instanceof D}getDefinition(e){let t=e.getAnnotations();if(`discriminator`in t){let n=M(e.getType());if(n instanceof j)n.setDiscriminator(t.discriminator),delete t.discriminator;else throw new x(`Cannot assign discriminator tag to type: ${n.getName()}. This tag can only be assigned to union types.`,n)}let n={...this.childTypeFormatter.getDefinition(e.getType()),...e.getAnnotations()};return`$ref`in n&&`type`in n&&delete n.$ref,e.isNullable()?ft(n):n}getChildren(e){return this.childTypeFormatter.getChildren(e.getType())}},mt=class{supportsType(e){return e instanceof L}getDefinition(e){return{}}getChildren(e){return[]}},ht=class{childTypeFormatter;constructor(e){this.childTypeFormatter=e}supportsType(e){return e instanceof R}getDefinition(e){return{type:`array`,items:this.childTypeFormatter.getDefinition(e.getItem())}}getChildren(e){return this.childTypeFormatter.getChildren(e.getItem())}},gt=class{supportsType(e){return e instanceof N}getDefinition(e){return{type:`boolean`}}getChildren(e){return[]}},_t=class{childTypeFormatter;encodeRefs;constructor(e,t){this.childTypeFormatter=e,this.encodeRefs=t}supportsType(e){return e instanceof O}getDefinition(e){let t=e.getName();return{$ref:`#/definitions/${this.encodeRefs?encodeURIComponent(t):t}`}}getChildren(e){return C([e,...this.childTypeFormatter.getChildren(e.getType())])}},vt=class{supportsType(e){return e instanceof le}getDefinition(e){return{additionalProperties:!1}}getChildren(e){return[]}},yt=class{childTypeFormatter;constructor(e){this.childTypeFormatter=e}supportsType(e){return e instanceof z}getDefinition(e){let t=[],n=[];for(let r of e.getTypes())r instanceof R||r instanceof U?t.push(this.childTypeFormatter.getDefinition(r)):n.push(r);return n.length&&t.push(n.reduce(ge(this.childTypeFormatter),{type:`object`,additionalProperties:!1})),t.length===1?t[0]:{allOf:t}}getChildren(e){return C(e.getTypes().reduce((e,t)=>[...e,...this.childTypeFormatter.getChildren(t)],[]))}},bt=class{supportsType(e){return e instanceof A}getDefinition(e){return{type:He(e.getValue()),const:e.getValue()}}getChildren(e){return[]}},xt=class{supportsType(e){return e instanceof k}getDefinition(e){return{not:{}}}getChildren(e){return[]}},St=class{supportsType(e){return e instanceof P}getDefinition(e){return{type:`null`}}getChildren(e){return[]}},Ct=class{supportsType(e){return e instanceof q}getDefinition(e){return{type:`number`}}getChildren(e){return[]}},wt=class{childTypeFormatter;constructor(e){this.childTypeFormatter=e}supportsType(e){return e instanceof V}getDefinition(e){let t=e.getBaseTypes();return t.length===0?this.getObjectDefinition(e):t.reduce(ge(this.childTypeFormatter),this.getObjectDefinition(e))}getChildren(e){let t=e.getProperties(),n=e.getAdditionalProperties(),r=e.getBaseTypes().reduce((e,t)=>[...e,...this.childTypeFormatter.getChildren(t)],[]),i=n instanceof w?this.childTypeFormatter.getChildren(n):[],a=t.reduce((e,t)=>{let n=t.getType();return n instanceof k?e:[...e,...this.childTypeFormatter.getChildren(n)]},[]);return C([...r,...i,...a])}getObjectDefinition(e){let t=e.getProperties(),n=e.getAdditionalProperties();n===!1&&(t=t.filter(e=>!(M(e.getType())instanceof k)));let r=t.map(e=>this.prepareObjectProperty(e)),i=r.filter(e=>e.isRequired()).map(e=>e.getName()),a=r.reduce((e,t)=>(e[t.getName()]=this.childTypeFormatter.getDefinition(t.getType()),e),{});return{type:`object`,...Object.keys(a).length>0?{properties:a}:{},...i.length>0?{required:i}:{},...n===!0||n instanceof L||n instanceof rt?{}:{additionalProperties:n instanceof w?this.childTypeFormatter.getDefinition(n):n}}}prepareObjectProperty(e){let t=e.getType(),n=M(t);if(n instanceof W)return new B(e.getName(),t,!1);if(!(n instanceof j))return e;let{newType:r,numRemoved:i}=Re(n);return i==0?e:new B(e.getName(),Le(t,r),!1)}},Tt=class{childTypeFormatter;constructor(e){this.childTypeFormatter=e}supportsType(e){return e instanceof Ce}getDefinition(e){return this.childTypeFormatter.getDefinition(e.getType())}getChildren(e){return this.childTypeFormatter.getChildren(e.getType())}},Et=class{supportsType(e){return e instanceof j&&e.getTypes().length>0&&this.isPrimitiveUnion(e)}getDefinition(e){return{type:C(e.getTypes().map(e=>this.getPrimitiveType(e)))}}getChildren(e){return[]}isPrimitiveUnion(e){return e.getTypes().every(e=>e instanceof K||e instanceof q||e instanceof N||e instanceof P)}getPrimitiveType(e){if(e instanceof K)return`string`;if(e instanceof q)return`number`;if(e instanceof N)return`boolean`;if(e instanceof P)return`null`;throw new x(`Unexpected code branch`,e)}},Dt=class{childTypeFormatter;encodeRefs;constructor(e,t){this.childTypeFormatter=e,this.encodeRefs=t}supportsType(e){return e instanceof ue}getDefinition(e){let t=e.getName();return{$ref:`#/definitions/${this.encodeRefs?encodeURIComponent(t):t}`}}getChildren(e){let t=e.getType();return t instanceof O?this.childTypeFormatter.getChildren(t):this.childTypeFormatter.getChildren(new O(e.getName(),e.getType()))}},Ot=class{childTypeFormatter;constructor(e){this.childTypeFormatter=e}supportsType(e){return e instanceof H}getDefinition(e){let t=this.childTypeFormatter.getDefinition(e.getType()),n=e.getTitle();return n!==null&&typeof t.items==`object`?{...t,items:{...t.items,title:n}}:t}getChildren(e){return this.childTypeFormatter.getChildren(e.getType())}},kt=class{supportsType(e){return e instanceof K}getDefinition(e){return{type:`string`}}getChildren(e){return[]}},At=class{supportsType(e){return e instanceof rt}getDefinition(e){return{}}getChildren(e){return[]}};function jt(e,t){let n=e.getType();return n instanceof R&&n.getItem().getId()===t.getId()||n instanceof U&&n.getTypes().every(e=>e instanceof H?jt(e,t):e?.getId()===t.getId())}var Mt=class{childTypeFormatter;constructor(e){this.childTypeFormatter=e}supportsType(e){return e instanceof U}getDefinition(e){let t=e.getTypes().filter(Ie),n=t.filter(e=>!(e instanceof Ce)&&!(e instanceof H)),r=t.filter(e=>e instanceof Ce),i=t.find(e=>e instanceof H),a=n.length>0?n[0]:r[0]?.getType();if(a&&n.every(e=>e.getId()===a.getId())&&r.every(e=>e.getType().getId()===a.getId())&&(!i||jt(i,a)))return{type:`array`,items:this.childTypeFormatter.getDefinition(a),minItems:n.length,...i?{}:{maxItems:n.length+r.length}};let o=n.map(e=>this.childTypeFormatter.getDefinition(e)),s=r.map(e=>this.childTypeFormatter.getDefinition(e)),c=o.length+s.length,l=i?this.childTypeFormatter.getDefinition(i).items:void 0;return{type:`array`,minItems:o.length,...c?{items:o.concat(s)}:{},...!c&&l?{items:l}:{},...!c&&!l?{maxItems:0}:{},...l&&!Array.isArray(l)&&c?{additionalItems:l}:{},...!l&&c?{maxItems:c}:{}}}getChildren(e){return C(e.getTypes().filter(Ie).reduce((e,t)=>[...e,...this.childTypeFormatter.getChildren(t)],[]))}},Nt=class{supportsType(e){return e instanceof W}getDefinition(e){return{not:{}}}getChildren(e){return[]}},Pt=class{childTypeFormatter;discriminatorType;constructor(e,t){this.childTypeFormatter=e,this.discriminatorType=t}supportsType(e){return e instanceof j}getTypeDefinitions(e){return e.getTypes().filter(e=>!(M(e)instanceof k)).map(e=>this.childTypeFormatter.getDefinition(e))}getJsonSchemaDiscriminatorDefinition(e){let t=this.getTypeDefinitions(e),n=e.getDiscriminator();if(!n)throw new x(`discriminator is undefined`,e);let r=e.getTypes().filter(e=>!(M(e)instanceof k)).map(e=>tt(e,new A(n))),i=r.findIndex(e=>e===void 0);if(i!==-1)throw new x(`Cannot find discriminator keyword "${n}" in type ${e.getTypes()[i].getName()}.`,e);let a=r.map(e=>this.childTypeFormatter.getDefinition(e)),o=[];for(let e=0;e<t.length;e++)o.push({if:{properties:{[n]:a[e]}},then:t[e]});let s=a.flatMap(e=>e.const??e.enum).filter(e=>e!==void 0),c=s.filter((e,t)=>s.indexOf(e)!==t);if(c.length>0)throw new x(`Duplicate discriminator values: ${c.join(`, `)} in type ${JSON.stringify(e.getName())}.`,e);return{type:`object`,properties:{[n]:{enum:s}},required:[n],allOf:o}}getOpenApiDiscriminatorDefinition(e){let t=this.getTypeDefinitions(e),n=e.getDiscriminator();if(!n)throw new x(`discriminator is undefined`,e);return{type:`object`,discriminator:{propertyName:n},required:[n],oneOf:t}}getDefinition(e){if(e.getDiscriminator()!==void 0)return this.discriminatorType===`open-api`?this.getOpenApiDiscriminatorDefinition(e):this.getJsonSchemaDiscriminatorDefinition(e);let t=this.getTypeDefinitions(e),n=[];for(let e of t){let t=Object.keys(e);t.length===1&&t[0]===`anyOf`?n.push(...e.anyOf):n.push(e)}return n.length>1?{anyOf:n}:n[0]}getChildren(e){return C(e.getTypes().reduce((e,t)=>[...e,...this.childTypeFormatter.getChildren(t)],[]))}},Ft=class{supportsType(e){return e instanceof G}getDefinition(e){return e.erroredSource?{description:`Failed to correctly infer type`}:{}}getChildren(){return[]}},It=class{supportsType(e){return e instanceof Ee}getDefinition(e){return{type:`null`}}getChildren(e){return[]}},Lt=class{childTypeFormatter;functions;constructor(e,t){this.childTypeFormatter=e,this.functions=t}supportsType(e){return e instanceof nt}getDefinition(e){let t=e.getNamedArguments();return t?{$comment:e.getComment(),type:`object`,properties:{namedArgs:this.childTypeFormatter.getDefinition(t)}}:{$comment:e.getComment()}}getChildren(e){let t=e.getNamedArguments();return t?this.childTypeFormatter.getChildren(t):[]}},X=class{cacheKey=null;arguments=[];parameters=[];reference;defaultArgument=new Map;constructor(e){this.reference=e}pushArgument(e){this.arguments.push(e),this.cacheKey=null}pushParameter(e){this.parameters.push(e)}setDefault(e,t){this.defaultArgument.set(e,t)}getCacheKey(){return this.cacheKey??=ie([this.reference?E(this.reference,this):``,this.arguments.map(e=>e?.getId())]),this.cacheKey}getArgument(e){let t=this.parameters.indexOf(e);return(t<0||!this.arguments[t])&&this.defaultArgument.has(e)?this.defaultArgument.get(e):this.arguments[t]}getParameters(){return this.parameters}getArguments(){return this.arguments}getReference(){return this.reference}},Rt=class{typeChecker;nodeParsers;typeCaches=new WeakMap;constructor(e,t){this.typeChecker=e,this.nodeParsers=t}addNodeParser(e){return this.nodeParsers.push(e),this}supportsNode(e){return this.nodeParsers.some(t=>t.supportsNode(e))}createType(e,t,n){let r=this.typeCaches.get(e);r??(r=new Map,this.typeCaches.set(e,r));let i=t.getCacheKey(),a=r.get(i);if(!a){try{a=this.getNodeParser(e).createType(e,t,n)}catch(t){throw te.from(`Unhandled error while creating Base Type.`,e,t)}a instanceof ue||r.set(i,a)}if(!a)throw new h(e);return a}getNodeParser(e){for(let t of this.nodeParsers)if(t.supportsNode(e))return t;throw new h(e)}},zt=class{typeChecker;subNodeParser;expose;jsDoc;constructor(e,t,n,r){this.typeChecker=e,this.subNodeParser=t,this.expose=n,this.jsDoc=r}supportsNode(e){return this.subNodeParser.supportsNode(e)}createType(e,t,n){let r=this.subNodeParser.createType(e,t,n);return this.isExportNode(e)?new O(this.getDefinitionName(e,t),r):r}isExportNode(e){if(this.expose===`all`)return e.kind!==p.default.SyntaxKind.TypeLiteral;if(this.expose===`none`||this.jsDoc!==`none`&&be(e,`internal`))return!1;let t=e.localSymbol;return t?`exportSymbol`in t:!1}getDefinitionName(e,t){let n=I(e),r=this.typeChecker.getFullyQualifiedName(n).replace(/^".*"\./,``),i=t.getArguments().map(e=>e?.getName());return i.length?`${r}<${i.join(`,`)}>`:r}},Bt=class{childNodeParser;fullName;topRef;constructor(e,t,n){this.childNodeParser=e,this.fullName=t,this.topRef=n}createType(e,t){let n=this.childNodeParser.createType(e,t);return this.topRef&&!(n instanceof O)?new O(this.fullName,n):!this.topRef&&n instanceof O?n.getType():n}},Vt=class{childNodeParser;circular=new Map;constructor(e){this.childNodeParser=e}supportsNode(e){return this.childNodeParser.supportsNode(e)}createType(e,t){let n=E(e,t);if(this.circular.has(n))return this.circular.get(n);let r=new ue;this.circular.set(n,r);let i=this.childNodeParser.createType(e,t,r);return i&&r.setType(i),this.circular.delete(n),i}},Ht=class{childNodeParser;annotationsReader;constructor(e,t){this.childNodeParser=e,this.annotationsReader=t}supportsNode(e){return this.childNodeParser.supportsNode(e)}createType(e,t,n){let r=this.getAnnotatedNode(e),i=this.annotationsReader.getAnnotations(r),a=this.getNullable(r);if(i&&`$ref`in i)return new D(new L,i,a);let o=this.childNodeParser.createType(e,t,n);if(e.getSourceFile()?.fileName.match(/[/\\]typescript[/\\]lib[/\\]lib\.[^/\\]+\.d\.ts$/i)){let n=!1;if(e.kind===p.default.SyntaxKind.TypeAliasDeclaration&&e.name.text===`Exclude`){let e=t.getArgument(`T`);e instanceof j&&(e=Re(e).newType),e instanceof O&&(e=e.getType()),e instanceof D&&(i=e.getAnnotations(),n=!0)}if(!n)return o}return!i&&!a?o:new D(o,i||{},a)}getNullable(e){return this.annotationsReader instanceof ct&&this.annotationsReader.isNullable(e)}getAnnotatedNode(e){return e.parent&&(e.parent.kind===p.default.SyntaxKind.PropertySignature||e.parent.kind===p.default.SyntaxKind.PropertyDeclaration||e.parent.kind===p.default.SyntaxKind.IndexSignature||e.parent.kind===p.default.SyntaxKind.Parameter)?e.parent:e}},Ut=class{supportsNode(e){return e.kind===p.default.SyntaxKind.AnyKeyword||e.kind===p.default.SyntaxKind.SymbolKeyword}createType(e,t){return new L}},Wt=class{childNodeParser;constructor(e){this.childNodeParser=e}supportsNode(e){return e.kind===p.default.SyntaxKind.ArrayLiteralExpression}createType(e,t){return new U(e.elements.map(e=>this.childNodeParser.createType(e,t)))}},Gt=class{childNodeParser;constructor(e){this.childNodeParser=e}supportsNode(e){return e.kind===p.default.SyntaxKind.ArrayType}createType(e,t){return new R(this.childNodeParser.createType(e.elementType,t)??new L)}},Kt=class{childNodeParser;constructor(e){this.childNodeParser=e}supportsNode(e){return e.kind===p.default.SyntaxKind.AsExpression}createType(e,t){return this.childNodeParser.createType(e.expression,t)}},qt=class{supportsNode(e){return e.kind===p.default.SyntaxKind.TrueKeyword||e.kind===p.default.SyntaxKind.FalseKeyword}createType(e,t){return new A(e.kind===p.default.SyntaxKind.TrueKeyword)}},Jt=class{supportsNode(e){return e.kind===p.default.SyntaxKind.BooleanKeyword}createType(e,t){return new N}},Yt=class{typeChecker;childNodeParser;constructor(e,t){this.typeChecker=e,this.childNodeParser=t}supportsNode(e){return e.kind===p.default.SyntaxKind.CallExpression}createType(e,t){let n=this.typeChecker.getTypeAtLocation(e);if(Array.isArray(n?.typeArguments?.[0]?.types))return new U([new j(n.typeArguments[0].types.map(e=>new A(e.value)))]);if(n.flags===p.default.TypeFlags.UniqueESSymbol)return new rt;let r=n.symbol||n.aliasSymbol,i=this.typeChecker.typeToTypeNode(n,e,p.default.NodeBuilderFlags.IgnoreErrors)||r.valueDeclaration||r.declarations?.[0];if(!i)throw new h(e);return this.childNodeParser.createType(i,this.createSubContext(e,t))}createSubContext(e,t){let n=new X(e);for(let r of e.arguments){let e=this.childNodeParser.createType(r,t);n.pushArgument(e)}return n}},Xt=class{parameterName;type;constructor(e,t){this.parameterName=e,this.type=t}},Zt=class{typeChecker;childNodeParser;constructor(e,t){this.typeChecker=e,this.childNodeParser=t}supportsNode(e){return e.kind===p.default.SyntaxKind.ConditionalType}createType(e,t){let n=this.childNodeParser.createType(e.checkType,t),r=this.childNodeParser.createType(e.extendsType,t),i=this.getTypeParameterName(e.checkType),a=new Map;if(i==null){let i=J(r,n,a);return this.childNodeParser.createType(i?e.trueType:e.falseType,this.createSubContext(e,t,void 0,i?a:new Map))}let o=Fe(n,e=>J(r,e,a)),s=Fe(n,e=>!J(r,e)),c=[];if(!(o instanceof k)){let n=this.childNodeParser.createType(e.trueType,this.createSubContext(e,t,new Xt(i,o),a));n&&c.push(n)}if(!(s instanceof k)){let n=this.childNodeParser.createType(e.falseType,this.createSubContext(e,t,new Xt(i,s)));n&&c.push(n)}return new j(c).normalize()}getTypeParameterName(e){if(p.default.isTypeReferenceNode(e)){let t=this.typeChecker.getSymbolAtLocation(e.typeName);if(t.flags&p.default.SymbolFlags.TypeParameter)return t.name}return null}createSubContext(e,t,n,r=new Map){let i=new X(e);return r.forEach((e,t)=>{i.pushParameter(t),i.pushArgument(e)}),n!==void 0&&(n.parameterName in r||(i.pushParameter(n.parameterName),i.pushArgument(n.type))),t.getParameters().forEach(e=>{e!==n?.parameterName&&!(e in r)&&(i.pushParameter(e),i.pushArgument(t.getArgument(e)))}),i}},Qt=class{typeChecker;constructor(e){this.typeChecker=e}supportsNode(e){return e.kind===p.default.SyntaxKind.EnumDeclaration||e.kind===p.default.SyntaxKind.EnumMember}createType(e,t){let n=e.kind===p.default.SyntaxKind.EnumDeclaration?e.members.slice():[e];return new F(`enum-${E(e,t)}`,n.filter(e=>!je(e)).map((e,t)=>this.getMemberValue(e,t)))}getMemberValue(e,t){let n=this.typeChecker.getConstantValue(e);if(n!==void 0)return n;let r=e.initializer;return r?r.kind===p.default.SyntaxKind.NoSubstitutionTemplateLiteral?e.name.getText():this.parseInitializer(r):t}parseInitializer(e){return e.kind===p.default.SyntaxKind.TrueKeyword?!0:e.kind===p.default.SyntaxKind.FalseKeyword?!1:e.kind===p.default.SyntaxKind.NullKeyword?null:e.kind===p.default.SyntaxKind.StringLiteral?e.text:e.kind===p.default.SyntaxKind.ParenthesizedExpression||e.kind===p.default.SyntaxKind.AsExpression||e.kind===p.default.SyntaxKind.TypeAssertionExpression?this.parseInitializer(e.expression):e.getText()}},$t=class{typeChecker;childNodeParser;constructor(e,t){this.typeChecker=e,this.childNodeParser=t}supportsNode(e){return e.kind===p.default.SyntaxKind.ExpressionWithTypeArguments}createType(e,t){let n=this.typeChecker.getSymbolAtLocation(e.expression);if(n.flags&p.default.SymbolFlags.Alias){let r=this.typeChecker.getAliasedSymbol(n);return this.childNodeParser.createType(r.declarations[0],this.createSubContext(e,t))}return n.flags&p.default.SymbolFlags.TypeParameter?t.getArgument(n.name):this.childNodeParser.createType(n.declarations[0],this.createSubContext(e,t))}createSubContext(e,t){let n=new X(e);return e.typeArguments?.length&&e.typeArguments.forEach(e=>{let r=this.childNodeParser.createType(e,t);n.pushArgument(r)}),n}},en=class{childNodeParser;functions;constructor(e,t){this.childNodeParser=e,this.functions=t}supportsNode(e){return e.kind===p.default.SyntaxKind.FunctionType||e.kind===p.default.SyntaxKind.FunctionExpression||e.kind===p.default.SyntaxKind.ArrowFunction||e.kind===p.default.SyntaxKind.FunctionDeclaration}createType(e,t){if(this.functions===`hide`)return new k;let n=nn(e),r=new nt(e,tn(this.childNodeParser,e,t));return n?new O(n,r):r}};function tn(e,t,n){if(t.parameters.length===0)return;let r=t.parameters.map(t=>e.createType(t,n));return new V(`object-${E(t,n)}`,[],r.map((e,n)=>{let r=!t.parameters[n].questionToken&&!t.parameters[n].initializer;return new B(t.parameters[n].name.getText(),e,r)}),!1)}function nn(e){if(p.default.isArrowFunction(e)||p.default.isFunctionExpression(e)||p.default.isFunctionTypeNode(e)){let t=e.parent;if(p.default.isVariableDeclaration(t))return t.name.getText()}if(p.default.isFunctionDeclaration(e))return e.name?.getText()}var rn=class extends w{namedArguments;comment;constructor(e,t){super(),this.namedArguments=t,e&&(this.comment=`new (${e.parameters.map(e=>e.getFullText()).join(`,`)}) =>${e.type?.getFullText()}`)}getId(){return`constructor`}getComment(){return this.comment}getNamedArguments(){return this.namedArguments}},an=class{childNodeParser;functions;constructor(e,t){this.childNodeParser=e,this.functions=t}supportsNode(e){return e.kind===p.default.SyntaxKind.ConstructorType}createType(e,t){if(this.functions===`hide`)return new k;let n=nn(e),r=new rn(e,tn(this.childNodeParser,e,t));return n?new O(n,r):r}},on=class{typeChecker;constructor(e){this.typeChecker=e}supportsNode(e){return je(e)}createType(e,t){return new le}},sn=class{typeChecker;childNodeParser;constructor(e,t){this.typeChecker=e,this.childNodeParser=t}supportsNode(e){return e.kind===p.default.SyntaxKind.IndexedAccessType}createIndexedType(e,t,n){if(p.default.isTypeReferenceNode(e)&&n instanceof A){let r=this.typeChecker.getSymbolAtLocation(e.typeName)?.declarations?.[0];if(!r||!p.default.isTypeAliasDeclaration(r)||!p.default.isTypeLiteralNode(r.type))return;let i=r.type.members.find(e=>p.default.isPropertySignature(e)&&!!e.type&&p.default.isIdentifier(e.name)&&e.name.text===n.getValue());return i&&this.childNodeParser.createType(i.type,t)}}createType(e,t){let n=M(this.childNodeParser.createType(e.indexType,t)),r=this.createIndexedType(e.objectType,t,n);if(r&&!Te(r))return r;let i=M(this.childNodeParser.createType(e.objectType,t));if(i instanceof k||n instanceof k)return new k;let a=(n instanceof j?n.getTypes():[n]).map(t=>{if(!(t instanceof A||t instanceof K||t instanceof q))throw new y(e,`Unexpected type "${t.getId()}" (expected "LiteralType.js" or "StringType.js" or "NumberType.js")`);let n=tt(i,t);if(!n){if(t instanceof q&&i instanceof U)return new j(i.getTypes());if(t instanceof A)return i instanceof ue?i:new k;throw new y(e,`No additional properties in type "${i.getId()}"`)}return n});return a.length===1?a[0]:new j(a)}},cn=class{typeChecker;childNodeParser;additionalProperties;constructor(e,t,n){this.typeChecker=e,this.childNodeParser=t,this.additionalProperties=n}supportsNode(e){return e.kind===p.default.SyntaxKind.InterfaceDeclaration||e.kind===p.default.SyntaxKind.ClassDeclaration}createType(e,t,n){e.typeParameters?.length&&e.typeParameters.forEach(e=>{let n=this.typeChecker.getSymbolAtLocation(e.name);if(t.pushParameter(n.name),e.default){let r=this.childNodeParser.createType(e.default,t);t.setDefault(n.name,r)}});let r=this.getTypeId(e,t);n&&(n.setId(r),n.setName(r));let i=this.getProperties(e,t);if(i===void 0)return new k;let a=this.getAdditionalProperties(e,t);if(i.length===0&&a===!1){let n=this.getArrayItemType(e);if(n)return new R(this.childNodeParser.createType(n,t))}return new V(r,this.getBaseTypes(e,t),i,a)}getArrayItemType(e){if(e.heritageClauses&&e.heritageClauses.length===1){let t=e.heritageClauses[0];if(t.types.length===1){let e=t.types[0],n=this.typeChecker.getSymbolAtLocation(e.expression);if(n&&(n.name===`Array`||n.name===`ReadonlyArray`)){let t=e.typeArguments;if(t?.length===1)return t[0]}}}return null}getBaseTypes(e,t){return e.heritageClauses?e.heritageClauses.reduce((e,n)=>[...e,...n.types.map(e=>this.childNodeParser.createType(e,t))],[]):[]}getProperties(e,t){let n=!1,r=e.members.reduce((e,t)=>{if(p.default.isConstructorDeclaration(t)){let n=t.parameters.filter(e=>p.default.isParameterPropertyDeclaration(e,e.parent));e.push(...n)}else(p.default.isPropertySignature(t)||p.default.isPropertyDeclaration(t))&&e.push(t);return e},[]).filter(e=>Ne(e)&&!Pe(e)&&!je(e)).reduce((t,n)=>{let r=n.type;if(r===void 0&&n?.initializer!==void 0){let t=this.typeChecker.getTypeAtLocation(n);r=this.typeChecker.typeToTypeNode(t,e,p.default.NodeBuilderFlags.NoTruncation)}return r===void 0?t:[...t,{member:n,memberType:r}]},[]).map(({member:e,memberType:n})=>new B(this.getPropertyName(e.name),this.childNodeParser.createType(n,t),!e.questionToken)).filter(e=>{let t=e.getType();return e.isRequired()&&t instanceof k&&(n=!0),!(t instanceof k)});if(!n)return r}getAdditionalProperties(e,t){let n=e.members.find(p.default.isIndexSignatureDeclaration);return n?this.childNodeParser.createType(n.type,t)??this.additionalProperties:this.additionalProperties}getTypeId(e,t){return`${p.default.isInterfaceDeclaration(e)?`interface`:`class`}-${E(e,t)}`}getPropertyName(e){if(e.kind===p.default.SyntaxKind.ComputedPropertyName){let t=this.typeChecker.getSymbolAtLocation(e);if(t)return t.getName()}return e.getText()}},ln={Uppercase:e=>e.toUpperCase(),Lowercase:e=>e.toLowerCase(),Capitalize:e=>e[0].toUpperCase()+e.slice(1),Uncapitalize:e=>e[0].toLowerCase()+e.slice(1)},un=class{supportsNode(e){return e.kind===p.default.SyntaxKind.IntrinsicKeyword}createType(e,t){let n=dn(e),r=ln[n];if(!r)throw new y(e,`Unknown intrinsic method: ${n}`);let i=ye(t.getArguments()[0]).map(r).map(e=>new A(e));return i.length===1?i[0]:new j(i)}};function dn(e){let t=e.parent;if(!p.default.isTypeAliasDeclaration(t))throw new y(e,`Only intrinsics part of a TypeAliasDeclaration are supported.`);return t.name.text}var fn=class{childNodeParser;constructor(e){this.childNodeParser=e}supportsNode(e){return e.kind===p.default.SyntaxKind.LiteralType}createType(e,t){return this.childNodeParser.createType(e.literal,t)}},pn=class{childNodeParser;additionalProperties;constructor(e,t){this.childNodeParser=e,this.additionalProperties=t}supportsNode(e){return e.kind===p.default.SyntaxKind.MappedType}createType(e,t){let n=this.childNodeParser.createType(e.typeParameter.constraint,t),r=M(n),i=`indexed-type-${E(e,t)}`;if(r instanceof j)return new V(i,[],this.getProperties(e,r,t),this.getAdditionalProperties(e,r,t));if(r instanceof A)return new V(i,[],this.getProperties(e,new j([r]),t),!1);let a=this.childNodeParser.createType(e.type,this.createSubContext(e,r,t));if(a instanceof j&&n?.getId()===`number`)return a instanceof k?new k:new R(a);if(r instanceof K||r instanceof q||r instanceof rt||r instanceof L){let a=new V(i,[],[],this.childNodeParser.createType(e.type,this.createSubContext(e,r,t)));if(a){let e;if(n instanceof D)e=n.getAnnotations();else if(n instanceof O){let t=n.getType();t instanceof D&&(e=t.getAnnotations())}if(e)return new D(a,{propertyNames:e},!1)}return a}if(r instanceof F)return new V(i,[],this.getValues(e,r,t),!1);if(r instanceof k)return new V(i,[],[],!1);throw new b(`Unexpected key type "${n&&n.getId()}" for this node. (expected "UnionType" or "StringType")`,e)}mapKey(e,t,n){return e.nameType?M(this.childNodeParser.createType(e.nameType,this.createSubContext(e,t,n))):t}getProperties(e,t,n){return de(t.getFlattenedTypes(M)).filter(e=>e instanceof A).map(t=>[t,this.mapKey(e,t,n)]).filter(e=>e[1]instanceof A).reduce((t,[r,i])=>{let a=this.childNodeParser.createType(e.type,this.createSubContext(e,r,n)),o=fe(a),s=!1;if(o instanceof j){let{newType:e,numRemoved:t}=Re(o);s=t>0,o=e}let c=new B(i.getValue().toString(),Le(a,o),!e.questionToken&&!s);return t.push(c),t},[])}getValues(e,t,n){return t.getValues().filter(e=>e!=null).map(t=>{let r=this.childNodeParser.createType(e.type,this.createSubContext(e,new A(t),n));return new B(t.toString(),r,!e.questionToken)})}getAdditionalProperties(e,t,n){if(me(t))return this.additionalProperties;let r=t.getTypes().filter(e=>!(M(e)instanceof A))[0];return r?this.childNodeParser.createType(e.type,this.createSubContext(e,r,n))??this.additionalProperties:this.additionalProperties}createSubContext(e,t,n){let r=new X(e);for(let e of n.getParameters())r.pushParameter(e),r.pushArgument(n.getArgument(e));return r.pushParameter(e.typeParameter.name.text),r.pushArgument(t),r}},mn=class{supportsNode(e){return e.kind===p.default.SyntaxKind.NeverKeyword}createType(e,t){return new k}},hn=class{supportsNode(e){return e.kind===p.default.SyntaxKind.NullKeyword}createType(e,t){return new P}},gn=class{supportsNode(e){return e.kind===p.default.SyntaxKind.NumericLiteral}createType(e,t){return new A(parseFloat(e.text))}},_n=class{supportsNode(e){return e.kind===p.default.SyntaxKind.NumberKeyword||e.kind===p.default.SyntaxKind.BigIntKeyword}createType(e,t){return new q}},vn=class{childNodeParser;checker;constructor(e,t){this.childNodeParser=e,this.checker=t}supportsNode(e){return e.kind===p.default.SyntaxKind.ObjectLiteralExpression}createType(e,t){let n=[],r=[];for(let t of e.properties)p.default.isSpreadAssignment(t)?n.push(t):r.push(t);let i=this.parseProperties(r,t),a=new V(`object-${E(e,t)}`,[],i,!1);if(!n.length)return a;let o=[a];for(let e of n){let n=this.checker.typeToTypeNode(this.checker.getTypeAtLocation(e.expression),void 0,p.default.NodeBuilderFlags.NoTruncation);if(!n)throw new b(`Could not find reference for spread type`,e);o.push(this.childNodeParser.createType(n,t))}return new z(o)}parseProperties(e,t){return e.flatMap(e=>{if(p.default.isSpreadAssignment(e))return[];if(!e.name)throw new h(e);let n;if(n=p.default.isShorthandPropertyAssignment(e)?this.checker.typeToTypeNode(this.checker.getTypeAtLocation(e),void 0,p.default.NodeBuilderFlags.NoTruncation):p.default.isPropertyAssignment(e)?e.initializer:e,!n)throw new b(`Could not find type for property`,e);return new B(e.name.getText(),this.childNodeParser.createType(n,t),!e.questionToken)})}},yn=class{supportsNode(e){return e.kind===p.default.SyntaxKind.ObjectKeyword}createType(e,t){return new V(`object-${E(e,t)}`,[],[],!0,!0)}},bn=class{childNodeParser;constructor(e){this.childNodeParser=e}supportsNode(e){return e.kind===p.default.SyntaxKind.OptionalType}createType(e,t){return new Ce(this.childNodeParser.createType(e.type,t))}},xn=class{childNodeParser;constructor(e){this.childNodeParser=e}supportsNode(e){return e.kind===p.default.SyntaxKind.Parameter}createType(e,t){return this.childNodeParser.createType(e.type,t)}},Sn=class{childNodeParser;constructor(e){this.childNodeParser=e}supportsNode(e){return e.kind===p.default.SyntaxKind.ParenthesizedType}createType(e,t){return this.childNodeParser.createType(e.type,t)}},Cn=class{childNodeParser;constructor(e){this.childNodeParser=e}supportsNode(e){return e.kind===p.default.SyntaxKind.PrefixUnaryExpression}createType(e,t){let n=this.childNodeParser.createType(e.operand,t);if(n instanceof A){switch(e.operator){case p.default.SyntaxKind.PlusToken:return new A(+n.getValue());case p.default.SyntaxKind.MinusToken:return new A(-n.getValue());case p.default.SyntaxKind.TildeToken:return new A(~n.getValue());case p.default.SyntaxKind.ExclamationToken:return new A(!n.getValue())}throw new b(`Unsupported prefix unary operator`,e)}throw new b(`Expected operand to be "LiteralType" but is "${n&&n.constructor.name}"`,e)}},wn=class{typeChecker;childNodeParser;constructor(e,t){this.typeChecker=e,this.childNodeParser=t}supportsNode(e){return e.kind===p.default.SyntaxKind.PropertyAccessExpression}createType(e,t){let n=this.typeChecker.getTypeAtLocation(e);return this.childNodeParser.createType(n.symbol.declarations[0],t)}},Tn=class{childNodeParser;constructor(e){this.childNodeParser=e}supportsNode(e){return e.kind===p.default.SyntaxKind.RestType}createType(e,t){return new H(this.childNodeParser.createType(e.type,t))}},En=class{supportsNode(e){return e.kind===p.default.SyntaxKind.StringLiteral}createType(e,t){return new A(e.text)}},Dn=class{childNodeParser;constructor(e){this.childNodeParser=e}supportsNode(e){return e.kind===p.default.SyntaxKind.NoSubstitutionTemplateLiteral||e.kind===p.default.SyntaxKind.TemplateLiteralType}createType(e,t){if(e.kind===p.default.SyntaxKind.NoSubstitutionTemplateLiteral)return new A(e.text);try{let n=On([[e.head.text]].concat(e.templateSpans.map(e=>{let n=e.literal.text;return ye(this.childNodeParser.createType(e.type,t)).map(e=>e+n)}))).map(e=>new A(e));return n.length===1?n[0]:new j(n)}catch(e){if(e instanceof g)return new K;throw e}}};function On(e){if(e.length===1)return e[0];let t=e[0],n=On(e.slice(1)),r=t.map(e=>n.map(t=>e+t));return[].concat(...r)}var kn=class{supportsNode(e){return e.kind===p.default.SyntaxKind.StringKeyword}createType(e,t){return new K}},An=class{supportsNode(e){return e.kind===p.default.SyntaxKind.SymbolKeyword}createType(e,t){return new rt}},jn=class{typeChecker;childNodeParser;constructor(e,t){this.typeChecker=e,this.childNodeParser=t}supportsNode(e){return e.kind===p.default.SyntaxKind.TupleType}createType(e,t){return new U(e.elements.map(e=>this.childNodeParser.createType(e,t)))}},Mn=class{typeChecker;childNodeParser;constructor(e,t){this.typeChecker=e,this.childNodeParser=t}supportsNode(e){return e.kind===p.default.SyntaxKind.TypeAliasDeclaration}createType(e,t,n){if(e.typeParameters?.length)for(let n of e.typeParameters){let e=this.typeChecker.getSymbolAtLocation(n.name);if(t.pushParameter(e.name),n.default){let r=this.childNodeParser.createType(n.default,t);t.setDefault(e.name,r)}}let r=this.getTypeId(e,t),i=this.getTypeName(e,t);n&&(n.setId(r),n.setName(i));let a=this.childNodeParser.createType(e.type,t);return a instanceof k?new k:new T(r,a)}getTypeId(e,t){return`alias-${E(e,t)}`}getTypeName(e,t){let n=t.getArguments().map(e=>e?.getName()),r=e.name.getText();return n.length?`${r}<${n.join(`,`)}>`:r}},Nn=class{typeChecker;childNodeParser;additionalProperties;constructor(e,t,n){this.typeChecker=e,this.childNodeParser=t,this.additionalProperties=n}supportsNode(e){return e.kind===p.default.SyntaxKind.TypeLiteral}createType(e,t,n){let r=this.getTypeId(e,t);n&&(n.setId(r),n.setName(r));let i=this.getProperties(e,t);return i===void 0?new k:new V(r,[],i,this.getAdditionalProperties(e,t))}getProperties(e,t){let n=!1,r=e.members.filter(e=>p.default.isPropertySignature(e)||p.default.isMethodSignature(e)).filter(e=>!je(e)).map(e=>new B(this.getPropertyName(e.name),this.childNodeParser.createType(e.type,t),!e.questionToken)).filter(e=>{let t=e.getType();return e.isRequired()&&t instanceof k&&(n=!0),!(t instanceof k)});if(!n)return r}getAdditionalProperties(e,t){let n=e.members.find(p.default.isIndexSignatureDeclaration);return n?this.childNodeParser.createType(n.type,t)??this.additionalProperties:this.additionalProperties}getTypeId(e,t){return`structure-${E(e,t)}`}getPropertyName(e){if(e.kind===p.default.SyntaxKind.ComputedPropertyName){let t=this.typeChecker.getSymbolAtLocation(e);if(t)return t.getName()}try{return e.getText()}catch{return e.escapedText??e.text}}},Pn=class{typeChecker;childNodeParser;constructor(e,t){this.typeChecker=e,this.childNodeParser=t}supportsNode(e){return e.kind===p.default.SyntaxKind.TypeQuery}createType(e,t,n){if(e.pos!==-1&&e.typeArguments?.length)try{let r=this.typeChecker.getTypeFromTypeNode(e),i=this.typeChecker.typeToTypeNode(r,e,p.default.NodeBuilderFlags.NoTruncation|p.default.NodeBuilderFlags.IgnoreErrors);if(i&&!(p.default.isTypeQueryNode(i)&&p.default.isIdentifier(i.exprName)&&p.default.isIdentifier(e.exprName)&&i.exprName.escapedText===e.exprName.escapedText&&(i.typeArguments?.length??0)===(e.typeArguments?.length??0)))return this.childNodeParser.createType(i,t,n)}catch{}let r=this.typeChecker.getSymbolAtLocation(e.exprName);r.flags&p.default.SymbolFlags.Alias&&(r=this.typeChecker.getAliasedSymbol(r));let i=r.valueDeclaration;if(!i){if(r.name===`globalThis`)return new k;throw new y(e,`No value declaration found for symbol "${r.name}"`)}if(p.default.isEnumDeclaration(i))return this.createObjectFromEnum(i,t,n);if(p.default.isVariableDeclaration(i)||p.default.isPropertySignature(i)||p.default.isPropertyDeclaration(i)){let e;if(i.type)return this.childNodeParser.createType(i.type,t);if(e=i?.initializer)return this.childNodeParser.createType(e,t)}if(p.default.isClassDeclaration(i))return this.childNodeParser.createType(i,t);if(p.default.isPropertyAssignment(i))return this.childNodeParser.createType(i.initializer,t);if(i.kind===p.default.SyntaxKind.FunctionDeclaration)return new nt(i);throw new y(i,`Invalid type query for this declaration. (ts.SyntaxKind = ${i.kind})`)}createObjectFromEnum(e,t,n){let r=`typeof-enum-${E(e,t)}`;n&&(n.setId(r),n.setName(r));let i=null;return new V(r,[],e.members.map(e=>{let n=e.name.getText();if(e.initializer)i=this.childNodeParser.createType(e.initializer,t);else if(i===null)i=new A(0);else if(i instanceof A&&typeof i.getValue()==`number`)i=new A(+i.getValue()+1);else throw new y(e.name,`Enum initializer missing for "${n}"`);return new B(n,i,!0)}),!1)}},Fn=class{childNodeParser;constructor(e){this.childNodeParser=e}supportsNode(e){return e.kind===p.default.SyntaxKind.TypeOperator}createType(e,t){let n=this.childNodeParser.createType(e.type,t),r=M(n);if(e.operator===p.default.SyntaxKind.ReadonlyKeyword&&r)return r;if(r instanceof R)return new q;let i=et(n);return r instanceof V&&r.getAdditionalProperties()instanceof w?new j([...i,new K]):i.length===1?i[0]:new j(i)}},In={[p.default.SyntaxKind.ModuleDeclaration]:!0,[p.default.SyntaxKind.VariableDeclaration]:!0};function Ln(e,t){if(e.kind===t)return!0;let n=!1;return p.default.forEachChild(e,e=>{!n&&Ln(e,t)&&(n=!0)}),n}var Rn=class{typeChecker;childNodeParser;constructor(e,t){this.typeChecker=e,this.childNodeParser=t}supportsNode(e){return e.kind===p.default.SyntaxKind.TypeReference}createType(e,t){let n=this.typeChecker.getSymbolAtLocation(e.typeName)??I(e.typeName);if(!n)return new G(!0);let r=new Set([`ReturnType`,`Parameters`,`ConstructorParameters`,`InstanceType`,`ThisParameterType`,`OmitThisParameter`,`Awaited`]).has(n.name)||(()=>{if(!(n.flags&p.default.SymbolFlags.Alias))return!1;let e=this.typeChecker.getAliasedSymbol(n).declarations?.filter(e=>!In[e.kind])[0];return!!(e&&p.default.isTypeAliasDeclaration(e)&&Ln(e.type,p.default.SyntaxKind.InferType))})();if(e.pos!==-1&&e.typeArguments?.length&&r)try{let n=this.typeChecker.getTypeFromTypeNode(e);if(n.flags&p.default.TypeFlags.TypeParameter&&n.symbol?.name){let e=t.getArgument(n.symbol.name);if(e)return e}let r=this.typeChecker.typeToTypeNode(n,e,p.default.NodeBuilderFlags.NoTruncation|p.default.NodeBuilderFlags.IgnoreErrors);if(r&&!(p.default.isTypeReferenceNode(r)&&p.default.isIdentifier(r.typeName)&&p.default.isIdentifier(e.typeName)&&r.typeName.escapedText===e.typeName.escapedText&&(r.typeArguments?.length??0)===(e.typeArguments?.length??0)))return this.childNodeParser.createType(r,t)}catch{}if(n.flags&p.default.SymbolFlags.Alias){let r=this.typeChecker.getAliasedSymbol(n).declarations?.filter(e=>!In[e.kind])[0];return r?this.childNodeParser.createType(r,this.createSubContext(e,t)):new L}if(n.flags&p.default.SymbolFlags.TypeParameter)return t.getArgument(n.name)??new G(!0);if(n.name===`Promise`||n.name===`PromiseLike`)return!e.typeArguments||e.typeArguments.length===0?new L:this.childNodeParser.createType(e.typeArguments[0],t);if(n.name===`Array`||n.name===`ReadonlyArray`){let n=this.createSubContext(e,t).getArguments()[0];return n===void 0?new L:new R(n)}if(n.name===`Date`)return new D(new K,{format:`date-time`},!1);if(n.name===`RegExp`)return new D(new K,{format:`regex`},!1);if(n.name===`URL`)return new D(new K,{format:`uri`},!1);let i=n.declarations?.filter(e=>!In[e.kind])[0];return i?this.childNodeParser.createType(i,this.createSubContext(e,t)):new L}createSubContext(e,t){let n=new X(e);if(e.typeArguments?.length)for(let r of e.typeArguments)n.pushArgument(this.childNodeParser.createType(r,t));return n}},zn=class{supportsNode(e){return e.kind===p.default.SyntaxKind.UndefinedKeyword}createType(e,t){return new W}},Bn=class{typeChecker;childNodeParser;constructor(e,t){this.typeChecker=e,this.childNodeParser=t}supportsNode(e){return e.kind===p.default.SyntaxKind.UnionType}createType(e,t){let n=e.types.map(e=>this.childNodeParser.createType(e,t)).filter(Ie);return n.length===1?n[0]:n.length===0?new k:new j(n)}},Vn=class{supportsNode(e){return e.kind===p.default.SyntaxKind.UnknownKeyword}createType(){return new G(!1)}},Hn=class{supportsNode(e){return e.kind===p.default.SyntaxKind.VoidKeyword}createType(e,t){return new Ee}};function Un(e){if(e!==void 0)return Array.isArray(e)?e:[e]}var Wn=class{program;nodeParser;typeFormatter;config;constructor(e,t,n,r){this.program=e,this.nodeParser=t,this.typeFormatter=n,this.config=r}createSchema(e){let t=this.getRootNodes(Un(e));return this.createSchemaFromNodes(t)}createSchemaFromNodes(e){let t=e.map(e=>({rootNode:e,rootType:this.nodeParser.createType(e,new X)})),n=t.map(e=>this.getRootTypeDefinition(e.rootType,e.rootNode)),r=n.length===1?n[0]:void 0,i={};for(let e of t)try{this.appendRootChildDefinitions(e.rootType,i)}catch(t){throw te.from(`Unhandled error while appending Child Type Definition.`,e.rootNode,t)}let a=n.reduce((e,t)=>Object.assign(e,Be(t,i)),{});return{...this.config?.schemaId?{$id:this.config.schemaId}:{},$schema:`http://json-schema.org/draft-07/schema#`,...r??{},definitions:a}}getRootNodes(e){if(e&&e.includes(`*`)&&e.length>1)throw Error(`Cannot mix '*' with specific type names`);if(!(!e||e.length===0||e.length===1&&e[0]===`*`))return e.map(e=>this.findNamedNode(e));let t=this.program.getRootFileNames(),n=this.program.getSourceFiles().filter(e=>t.includes(e.fileName)),r=new Map;return this.appendTypes(n,this.program.getTypeChecker(),r),[...r.values()]}findNamedNode(e){let t=this.program.getTypeChecker(),n=new Map,{projectFiles:r,externalFiles:i}=this.partitionFiles();if(this.appendTypes(r,t,n),n.has(e)||(this.appendTypes(i,t,n),n.has(e)))return n.get(e);throw new _(e)}getRootTypeDefinition(e,t){try{return this.typeFormatter.getDefinition(e)}catch(e){throw te.from(`Unhandled error while creating Root Type Definition.`,t,e)}}appendRootChildDefinitions(e,t){let n=new Set,r=this.typeFormatter.getChildren(e).filter(e=>e instanceof O).filter(e=>!n.has(e.getId())&&(n.add(e.getId()),!0)),i=new Map;for(let e of r){let t=e.getName(),n=i.get(t),a=e.getId().replace(/def-/g,``);if(n&&a!==n)throw new v(t,e,r.find(e=>e.getId()===n));i.set(t,a)}r.reduce((e,t)=>{let n=t.getName();return n in e||(e[n]=this.typeFormatter.getDefinition(t.getType())),e},t)}partitionFiles(){let e=[],t=[];for(let n of this.program.getSourceFiles())(n.fileName.includes(`/node_modules/`)?t:e).push(n);return{projectFiles:e,externalFiles:t}}appendTypes(e,t,n){for(let r of e)this.inspectNode(r,t,n)}inspectNode(e,t,n){if(p.default.isVariableDeclaration(e))(e.initializer?.kind===p.default.SyntaxKind.ArrowFunction||e.initializer?.kind===p.default.SyntaxKind.FunctionExpression)&&this.inspectNode(e.initializer,t,n);else if(p.default.isInterfaceDeclaration(e)||p.default.isClassDeclaration(e)||p.default.isEnumDeclaration(e)||p.default.isTypeAliasDeclaration(e)){if((this.config?.expose===`all`||this.isExportType(e))&&!this.isGenericType(e)){n.set(this.getFullName(e,t),e);return}}else if(p.default.isFunctionDeclaration(e)||p.default.isFunctionExpression(e)||p.default.isArrowFunction(e)||p.default.isConstructorTypeNode(e))n.set(this.getFullName(e,t),e);else if(p.default.isExportSpecifier(e)){let r=t.getExportSpecifierLocalTargetSymbol(e);if(r?.declarations?.length===1){let e=r.declarations[0];if(p.default.isImportSpecifier(e)){let r=t.getTypeAtLocation(e);r.symbol?.declarations?.length===1&&this.inspectNode(r.symbol.declarations[0],t,n)}else this.inspectNode(e,t,n)}}else if(p.default.isExportDeclaration(e)){if(!p.default.isExportDeclaration(e))return;if(e.exportClause){p.default.forEachChild(e.exportClause,e=>this.inspectNode(e,t,n));return}if(!e.moduleSpecifier)return;let r=t.getSymbolAtLocation(e.moduleSpecifier);if(!r||!r.declarations)return;for(let e of r.declarations){let r=t.getSymbolAtLocation(e);if(!r)return;let i=t.getExportsOfModule(r);for(let e of i){let r=e.declarations||!!e.valueDeclaration&&[e.valueDeclaration];if(!r)return;for(let e of r)this.inspectNode(e,t,n)}}}else p.default.forEachChild(e,e=>this.inspectNode(e,t,n))}isExportType(e){return this.config?.jsDoc!==`none`&&be(e,`internal`)?!1:!!e.localSymbol?.exportSymbol}isGenericType(e){return!!(e.typeParameters&&e.typeParameters.length>0)}getFullName(e,t){return t.getFullyQualifiedName(I(e)).replace(/".*"\./,``)}},Gn=class extends Lt{supportsType(e){return e instanceof rn}};function Kn(e,t){let n=new lt([]),r=new ut(n);return t&&t(n,r),n.addTypeFormatter(new pt(r)).addTypeFormatter(new kt).addTypeFormatter(new Ct).addTypeFormatter(new gt).addTypeFormatter(new St).addTypeFormatter(new At).addTypeFormatter(new mt).addTypeFormatter(new Nt).addTypeFormatter(new Ft).addTypeFormatter(new It).addTypeFormatter(new vt).addTypeFormatter(new xt).addTypeFormatter(new bt).addTypeFormatter(new Ue).addTypeFormatter(new Dt(r,e.encodeRefs??!0)).addTypeFormatter(new _t(r,e.encodeRefs??!0)).addTypeFormatter(new wt(r)).addTypeFormatter(new dt(r)).addTypeFormatter(new Et).addTypeFormatter(new Ge).addTypeFormatter(new Gn(r,e.functions)).addTypeFormatter(new Lt(r,e.functions)).addTypeFormatter(new Tt(r)).addTypeFormatter(new Ot(r)).addTypeFormatter(new ht(r)).addTypeFormatter(new Mt(r)).addTypeFormatter(new Pt(r,e.discriminatorType)).addTypeFormatter(new yt(r)),r}var qn=class{childNodeParser;constructor(e){this.childNodeParser=e}supportsNode(e){return e.kind===p.default.SyntaxKind.BinaryExpression}createType(e,t){let n=this.childNodeParser.createType(e.left,t),r=this.childNodeParser.createType(e.right,t);return n instanceof L||r instanceof L?new L:this.isStringLike(n)||this.isStringLike(r)?new K:this.isDefinitelyNumberLike(n)&&this.isDefinitelyNumberLike(r)?new q:this.isBooleanLike(n)&&this.isBooleanLike(r)?new N:new K}isStringLike(e){return e instanceof T?this.isStringLike(e.getType()):e instanceof K||e instanceof A&&e.isString()?!0:e instanceof j&&e.getTypes().some(e=>this.isStringLike(e))}isBooleanLike(e){return e instanceof N||e instanceof A&&typeof e.getValue()==`boolean`}isDefinitelyNumberLike(e){return e instanceof T?this.isDefinitelyNumberLike(e.getType()):e instanceof q||e instanceof A&&typeof e.getValue()==`number`||e instanceof j&&e.getTypes().every(e=>this.isDefinitelyNumberLike(e))}},Jn=class{typeChecker;childNodeParser;constructor(e,t){this.typeChecker=e,this.childNodeParser=t}supportsNode(e){return e.kind===p.default.SyntaxKind.NewExpression}createType(e,t){let n=this.typeChecker.getTypeAtLocation(e),r=n.symbol||n.aliasSymbol,i=this.typeChecker.typeToTypeNode(n,e,p.default.NodeBuilderFlags.IgnoreErrors)||r?.valueDeclaration||r?.declarations?.[0];if(!i)throw new h(e);return this.childNodeParser.createType(i,this.createSubContext(e,t))}createSubContext(e,t){let n=new X(e);if(e.arguments)for(let r of e.arguments){let e=this.childNodeParser.createType(r,t);n.pushArgument(e)}return n}},Yn=class{typeChecker;childNodeParser;constructor(e,t){this.typeChecker=e,this.childNodeParser=t}supportsNode(e){return e.kind===p.default.SyntaxKind.InferType}createType(e,t){return new De(e.typeParameter.name.escapedText.toString())}},Xn=class{childNodeParser;constructor(e){this.childNodeParser=e}supportsNode(e){return e.kind===p.default.SyntaxKind.NamedTupleMember}createType(e,t,n){let r=this.childNodeParser.createType(e.type,t,n);return r instanceof R&&e.getChildAt(0).kind===p.default.SyntaxKind.DotDotDotToken?new H(r,e.name.text):r&&new D(r,{title:e.name.text},!1)}},Zn=class{childNodeParser;constructor(e){this.childNodeParser=e}supportsNode(e){return e.kind===p.default.SyntaxKind.SatisfiesExpression}createType(e,t){return this.childNodeParser.createType(e.expression,t)}},Qn=class{typeChecker;childNodeParser;constructor(e,t){this.typeChecker=e,this.childNodeParser=t}supportsNode(e){if(!p.default.isInterfaceDeclaration(e)&&!p.default.isClassDeclaration(e)&&!p.default.isExpressionWithTypeArguments(e)&&!p.default.isTypeAliasDeclaration(e))return!1;let t=this.typeChecker.getTypeAtLocation(e),n=this.typeChecker.getAwaitedType(t);return!n||n===t?!1:!this.typeChecker.isTypeAssignableTo(t,n)&&!this.typeChecker.isTypeAssignableTo(n,t)}createType(e,t){let n=this.typeChecker.getTypeAtLocation(e),r=this.typeChecker.getAwaitedType(n),i=this.typeChecker.typeToTypeNode(r,void 0,p.default.NodeBuilderFlags.IgnoreErrors);if(!i)throw new b(`Could not find awaited node`,e);let a=this.childNodeParser.createType(i,new X(e)),o=this.getNodeName(e);return o?new O(o,new T(`promise-${E(e,t)}`,a)):a}getNodeName(e){if(p.default.isExpressionWithTypeArguments(e)){if(!p.default.isHeritageClause(e.parent))throw new b(`Expected ExpressionWithTypeArguments to have a HeritageClause parent`,e.parent);return e.parent.parent.name?.getText()}return e.name?.getText()}},$n=class{childNodeParser;constructor(e){this.childNodeParser=e}supportsNode(e){return e.kind===p.default.SyntaxKind.SpreadElement}createType(e,t){return new H(this.childNodeParser.createType(e.expression,t))}},er=class{childNodeParser;checker;constructor(e,t){this.childNodeParser=e,this.checker=t}supportsNode(e){return e.kind===p.default.SyntaxKind.Identifier}createType(e,t){let n=this.checker.getSymbolAtLocation(e);if(!n)throw new h(e);let r=n.valueDeclaration;if(r&&p.default.isVariableDeclaration(r)&&r.initializer&&p.default.getCombinedNodeFlags(r)&p.default.NodeFlags.Const)return this.childNodeParser.createType(r.initializer,t);throw new h(e)}},tr=class{typeChecker;childNodeParser;constructor(e,t){this.typeChecker=e,this.childNodeParser=t}supportsNode(e){return e.kind===p.default.SyntaxKind.ImportType}createType(e,t){try{if(e.qualifier){let n=this.typeChecker.getSymbolAtLocation(e.qualifier);n&&n.flags&p.default.SymbolFlags.Alias&&(n=this.typeChecker.getAliasedSymbol(n));let r=e.isTypeOf?n?.valueDeclaration??n?.declarations?.[0]:n?.declarations?.[0];if(r)return this.childNodeParser.createType(r,this.createSubContext(e,t))}}catch{}if(e.pos!==-1)try{let n=this.typeChecker.getTypeFromTypeNode(e);if(n.flags&p.default.TypeFlags.TypeParameter&&n.symbol?.name){let e=t.getArgument(n.symbol.name);if(e)return e}let r=this.typeChecker.typeToTypeNode(n,e,p.default.NodeBuilderFlags.NoTruncation|p.default.NodeBuilderFlags.IgnoreErrors);if(r&&!this.isSameImportTypeNode(e,r))return this.childNodeParser.createType(r,t)}catch{}return new G(!0)}createSubContext(e,t){let n=new X(e);if(e.typeArguments?.length)for(let r of e.typeArguments)n.pushArgument(this.childNodeParser.createType(r,t));return n}isSameImportTypeNode(e,t){if(!p.default.isImportTypeNode(t)||e.isTypeOf!==t.isTypeOf)return!1;let n=this.getImportArgLiteralText(e),r=this.getImportArgLiteralText(t);if(n!==void 0&&r!==void 0&&n!==r)return!1;if(e.qualifier&&t.qualifier){if(p.default.isIdentifier(e.qualifier)&&p.default.isIdentifier(t.qualifier)){if(e.qualifier.escapedText!==t.qualifier.escapedText)return!1}else return!1}else if(!!e.qualifier!=!!t.qualifier)return!1;return(e.typeArguments?.length??0)===(t.typeArguments?.length??0)}getImportArgLiteralText(e){let t=e.argument;if(!p.default.isLiteralTypeNode(t))return;let n=t.literal;if(p.default.isStringLiteral(n))return n.text}};function nr(e,t,n){let r=e.getTypeChecker(),i=new Rt(r,[]);function a(e){return new zt(r,e,t.expose,t.jsDoc)}function o(e){let n=Un(t.type),r=n&&n.length===1?n[0]:void 0;return new Bt(i,r,t.topRef)}function s(e){let n=new Set(t.extraTags);return t.jsDoc===`extended`?new Ht(e,new ct(r,n,t.markdownDescription,t.fullDescription)):t.jsDoc===`basic`?new Ht(e,new at(n)):e}function c(e){return new Vt(e)}return n&&n(i),i.addNodeParser(new on(r)).addNodeParser(new kn).addNodeParser(new An).addNodeParser(new _n).addNodeParser(new Jt).addNodeParser(new Ut).addNodeParser(new Vn).addNodeParser(new Hn).addNodeParser(new zn).addNodeParser(new mn).addNodeParser(new yn).addNodeParser(new Kt(i)).addNodeParser(new qn(i)).addNodeParser(new Zn(i)).addNodeParser(s(new xn(i))).addNodeParser(new En).addNodeParser(new Dn(i)).addNodeParser(new un).addNodeParser(new gn).addNodeParser(new qt).addNodeParser(new hn).addNodeParser(new vn(i,r)).addNodeParser(new Wt(i)).addNodeParser(new Cn(i)).addNodeParser(new fn(i)).addNodeParser(new Sn(i)).addNodeParser(new Qn(r,i)).addNodeParser(new Rn(r,i)).addNodeParser(new tr(r,i)).addNodeParser(new $t(r,i)).addNodeParser(new sn(r,i)).addNodeParser(new Yn(r,i)).addNodeParser(new Pn(r,i)).addNodeParser(new pn(i,t.additionalProperties)).addNodeParser(new Zt(r,i)).addNodeParser(new Fn(i)).addNodeParser(new Bn(r,i)).addNodeParser(new Ye(r,i)).addNodeParser(new jn(r,i)).addNodeParser(new Xn(i)).addNodeParser(new bn(i)).addNodeParser(new Tn(i)).addNodeParser(new er(i,r)).addNodeParser(new $n(i)).addNodeParser(new Yt(r,i)).addNodeParser(new Jn(r,i)).addNodeParser(new wn(r,i)).addNodeParser(c(a(s(new Mn(r,i))))).addNodeParser(a(s(new Qt(r)))).addNodeParser(c(a(s(new cn(r,s(i),t.additionalProperties))))).addNodeParser(c(a(s(new Nn(r,s(i),t.additionalProperties))))).addNodeParser(new Gt(i)),t.functions!==`fail`&&i.addNodeParser(new an(i,t.functions)).addNodeParser(new en(i,t.functions)),o(i)}var Z=p.default;function rr(e){return e.replace(/\\/g,`/`)}function ir(e,t){let n={};for(let[t,r]of Object.entries(e))n[rr(t)]=r;let r=e=>n[rr(e)],i=e=>r(e)!==void 0,a=e=>{for(let t of e){let e=rr(t);if(i(e))return e}},o=e=>{let t=rr(Z.getDefaultLibFileName(e));if(r(t)!==void 0)return t;let i=Object.keys(n).find(e=>/(^|\/)lib\.d\.ts$/.test(e));if(i&&r(i)!==void 0)return i;let a=Object.keys(n).filter(e=>/(^|\/)lib\..*\.d\.ts$/.test(e)).sort();return a.length&&r(a[0])!==void 0?a[0]:t},s={fileExists:e=>i(e),readFile:e=>r(e),getSourceFile:(e,t,n)=>{let i=r(e);if(i===void 0)n?.(`File not found: ${e}`);else return Z.createSourceFile(e,i,t,!0)},getDefaultLibFileName:e=>o(e),writeFile:()=>{},getCurrentDirectory:()=>`/`,getDirectories:()=>[],directoryExists:()=>!0,getCanonicalFileName:e=>rr(e),useCaseSensitiveFileNames:()=>!0,getNewLine:()=>`
`},c={fileExists:s.fileExists,readFile:s.readFile,directoryExists:s.directoryExists,getCurrentDirectory:s.getCurrentDirectory,getDirectories:s.getDirectories,realpath:e=>e};return s.resolveModuleNames=(e,n)=>e.map(e=>Z.resolveModuleName(e,n,t,c).resolvedModule),s.resolveTypeReferenceDirectives=(e,t,n,r,i)=>e.map(e=>{let t=rr(typeof e==`string`?e:e.fileName),n=[];n.push(t),n.push(`/`+t.replace(/^\//,``)),/\.d\.ts$/.test(t)||(n.push(t+`.d.ts`),n.push(`/`+t.replace(/^\//,``)+`.d.ts`)),n.push(t.replace(/\/?$/,`/`)+`index.d.ts`),n.push(`/`+t.replace(/^\//,``).replace(/\/?$/,`/`)+`index.d.ts`);let r=a(n);if(r)return{resolvedFileName:r,primary:!0}}),s}function ar(){return{noEmit:!0,emitDecoratorMetadata:!0,experimentalDecorators:!0,target:Z.ScriptTarget.ES2022,module:Z.ModuleKind.ESNext,strictNullChecks:!1,skipLibCheck:!0,skipDefaultLibCheck:!0,esModuleInterop:!0,moduleResolution:Z.ModuleResolutionKind.Bundler}}function or(e){let t=e.lib??{},n=e.files??{};return{...t,...n}}function sr(e){let t=or(e),n=(e.rootNames===void 0?Object.keys(e.files??{}):e.rootNames).map(rr);if(!n.length)throw new ee({messageText:"No input files. In browser mode, provide `config.files` (and optionally `config.rootNames`) or pass an existing `config.tsProgram`."});let r={...ar(),...e.compilerOptions??{}},i=ir(t,r),a=Z.createProgram(n,r,i);if(!e.skipTypeCheck&&!r.noLib){let e=Z.getPreEmitDiagnostics(a);if(e.length)throw new ee({messageText:`Type check error`,relatedInformation:[...e]})}return a}function cr(e){let t={...ne,...e},n=e.tsProgram||sr(t);return new Wn(n,nr(n,t),Kn(t),t)}var Q=e(n(),1),lr=`/*! *****************************************************************************
Copyright (c) Microsoft Corporation. All rights reserved.
Licensed under the Apache License, Version 2.0 (the "License"); you may not use
this file except in compliance with the License. You may obtain a copy of the
License at http://www.apache.org/licenses/LICENSE-2.0

THIS CODE IS PROVIDED ON AN *AS IS* BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
KIND, EITHER EXPRESS OR IMPLIED, INCLUDING WITHOUT LIMITATION ANY IMPLIED
WARRANTIES OR CONDITIONS OF TITLE, FITNESS FOR A PARTICULAR PURPOSE,
MERCHANTABLITY OR NON-INFRINGEMENT.

See the Apache Version 2.0 License for specific language governing permissions
and limitations under the License.
***************************************************************************** */


/// <reference no-default-lib="true"/>

/// <reference lib="decorators" />
/// <reference lib="decorators.legacy" />

/////////////////////////////
/// ECMAScript APIs
/////////////////////////////

declare var NaN: number;
declare var Infinity: number;

/**
 * Evaluates JavaScript code and executes it.
 * @param x A String value that contains valid JavaScript code.
 */
declare function eval(x: string): any;

/**
 * Converts a string to an integer.
 * @param string A string to convert into a number.
 * @param radix A value between 2 and 36 that specifies the base of the number in \`string\`.
 * If this argument is not supplied, strings with a prefix of '0x' are considered hexadecimal.
 * All other strings are considered decimal.
 */
declare function parseInt(string: string, radix?: number): number;

/**
 * Converts a string to a floating-point number.
 * @param string A string that contains a floating-point number.
 */
declare function parseFloat(string: string): number;

/**
 * Returns a Boolean value that indicates whether a value is the reserved value NaN (not a number).
 * @param number A numeric value.
 */
declare function isNaN(number: number): boolean;

/**
 * Determines whether a supplied number is finite.
 * @param number Any numeric value.
 */
declare function isFinite(number: number): boolean;

/**
 * Gets the unencoded version of an encoded Uniform Resource Identifier (URI).
 * @param encodedURI A value representing an encoded URI.
 */
declare function decodeURI(encodedURI: string): string;

/**
 * Gets the unencoded version of an encoded component of a Uniform Resource Identifier (URI).
 * @param encodedURIComponent A value representing an encoded URI component.
 */
declare function decodeURIComponent(encodedURIComponent: string): string;

/**
 * Encodes a text string as a valid Uniform Resource Identifier (URI)
 * @param uri A value representing an unencoded URI.
 */
declare function encodeURI(uri: string): string;

/**
 * Encodes a text string as a valid component of a Uniform Resource Identifier (URI).
 * @param uriComponent A value representing an unencoded URI component.
 */
declare function encodeURIComponent(uriComponent: string | number | boolean): string;

/**
 * Computes a new string in which certain characters have been replaced by a hexadecimal escape sequence.
 * @deprecated A legacy feature for browser compatibility
 * @param string A string value
 */
declare function escape(string: string): string;

/**
 * Computes a new string in which hexadecimal escape sequences are replaced with the character that it represents.
 * @deprecated A legacy feature for browser compatibility
 * @param string A string value
 */
declare function unescape(string: string): string;

interface Symbol {
    /** Returns a string representation of an object. */
    toString(): string;

    /** Returns the primitive value of the specified object. */
    valueOf(): symbol;
}

declare type PropertyKey = string | number | symbol;

interface PropertyDescriptor {
    configurable?: boolean;
    enumerable?: boolean;
    value?: any;
    writable?: boolean;
    get?(): any;
    set?(v: any): void;
}

interface PropertyDescriptorMap {
    [key: PropertyKey]: PropertyDescriptor;
}

interface Object {
    /** The initial value of Object.prototype.constructor is the standard built-in Object constructor. */
    constructor: Function;

    /** Returns a string representation of an object. */
    toString(): string;

    /** Returns a date converted to a string using the current locale. */
    toLocaleString(): string;

    /** Returns the primitive value of the specified object. */
    valueOf(): Object;

    /**
     * Determines whether an object has a property with the specified name.
     * @param v A property name.
     */
    hasOwnProperty(v: PropertyKey): boolean;

    /**
     * Determines whether an object exists in another object's prototype chain.
     * @param v Another object whose prototype chain is to be checked.
     */
    isPrototypeOf(v: Object): boolean;

    /**
     * Determines whether a specified property is enumerable.
     * @param v A property name.
     */
    propertyIsEnumerable(v: PropertyKey): boolean;
}

interface ObjectConstructor {
    new (value?: any): Object;
    (): any;
    (value: any): any;

    /** A reference to the prototype for a class of objects. */
    readonly prototype: Object;

    /**
     * Returns the prototype of an object.
     * @param o The object that references the prototype.
     */
    getPrototypeOf(o: any): any;

    /**
     * Gets the own property descriptor of the specified object.
     * An own property descriptor is one that is defined directly on the object and is not inherited from the object's prototype.
     * @param o Object that contains the property.
     * @param p Name of the property.
     */
    getOwnPropertyDescriptor(o: any, p: PropertyKey): PropertyDescriptor | undefined;

    /**
     * Returns the names of the own properties of an object. The own properties of an object are those that are defined directly
     * on that object, and are not inherited from the object's prototype. The properties of an object include both fields (objects) and functions.
     * @param o Object that contains the own properties.
     */
    getOwnPropertyNames(o: any): string[];

    /**
     * Creates an object that has the specified prototype or that has null prototype.
     * @param o Object to use as a prototype. May be null.
     */
    create(o: object | null): any;

    /**
     * Creates an object that has the specified prototype, and that optionally contains specified properties.
     * @param o Object to use as a prototype. May be null
     * @param properties JavaScript object that contains one or more property descriptors.
     */
    create(o: object | null, properties: PropertyDescriptorMap & ThisType<any>): any;

    /**
     * Adds a property to an object, or modifies attributes of an existing property.
     * @param o Object on which to add or modify the property. This can be a native JavaScript object (that is, a user-defined object or a built in object) or a DOM object.
     * @param p The property name.
     * @param attributes Descriptor for the property. It can be for a data property or an accessor property.
     */
    defineProperty<T>(o: T, p: PropertyKey, attributes: PropertyDescriptor & ThisType<any>): T;

    /**
     * Adds one or more properties to an object, and/or modifies attributes of existing properties.
     * @param o Object on which to add or modify the properties. This can be a native JavaScript object or a DOM object.
     * @param properties JavaScript object that contains one or more descriptor objects. Each descriptor object describes a data property or an accessor property.
     */
    defineProperties<T>(o: T, properties: PropertyDescriptorMap & ThisType<any>): T;

    /**
     * Prevents the modification of attributes of existing properties, and prevents the addition of new properties.
     * @param o Object on which to lock the attributes.
     */
    seal<T>(o: T): T;

    /**
     * Prevents the modification of existing property attributes and values, and prevents the addition of new properties.
     * @param f Object on which to lock the attributes.
     */
    freeze<T extends Function>(f: T): T;

    /**
     * Prevents the modification of existing property attributes and values, and prevents the addition of new properties.
     * @param o Object on which to lock the attributes.
     */
    freeze<T extends { [idx: string]: U | null | undefined | object; }, U extends string | bigint | number | boolean | symbol>(o: T): Readonly<T>;

    /**
     * Prevents the modification of existing property attributes and values, and prevents the addition of new properties.
     * @param o Object on which to lock the attributes.
     */
    freeze<T>(o: T): Readonly<T>;

    /**
     * Prevents the addition of new properties to an object.
     * @param o Object to make non-extensible.
     */
    preventExtensions<T>(o: T): T;

    /**
     * Returns true if existing property attributes cannot be modified in an object and new properties cannot be added to the object.
     * @param o Object to test.
     */
    isSealed(o: any): boolean;

    /**
     * Returns true if existing property attributes and values cannot be modified in an object, and new properties cannot be added to the object.
     * @param o Object to test.
     */
    isFrozen(o: any): boolean;

    /**
     * Returns a value that indicates whether new properties can be added to an object.
     * @param o Object to test.
     */
    isExtensible(o: any): boolean;

    /**
     * Returns the names of the enumerable string properties and methods of an object.
     * @param o Object that contains the properties and methods. This can be an object that you created or an existing Document Object Model (DOM) object.
     */
    keys(o: object): string[];
}

/**
 * Provides functionality common to all JavaScript objects.
 */
declare var Object: ObjectConstructor;

/**
 * Creates a new function.
 */
interface Function {
    /**
     * Calls the function, substituting the specified object for the this value of the function, and the specified array for the arguments of the function.
     * @param thisArg The object to be used as the this object.
     * @param argArray A set of arguments to be passed to the function.
     */
    apply(this: Function, thisArg: any, argArray?: any): any;

    /**
     * Calls a method of an object, substituting another object for the current object.
     * @param thisArg The object to be used as the current object.
     * @param argArray A list of arguments to be passed to the method.
     */
    call(this: Function, thisArg: any, ...argArray: any[]): any;

    /**
     * For a given function, creates a bound function that has the same body as the original function.
     * The this object of the bound function is associated with the specified object, and has the specified initial parameters.
     * @param thisArg An object to which the this keyword can refer inside the new function.
     * @param argArray A list of arguments to be passed to the new function.
     */
    bind(this: Function, thisArg: any, ...argArray: any[]): any;

    /** Returns a string representation of a function. */
    toString(): string;

    prototype: any;
    readonly length: number;

    // Non-standard extensions
    arguments: any;
    caller: Function;
}

interface FunctionConstructor {
    /**
     * Creates a new function.
     * @param args A list of arguments the function accepts.
     */
    new (...args: string[]): Function;
    (...args: string[]): Function;
    readonly prototype: Function;
}

declare var Function: FunctionConstructor;

/**
 * Extracts the type of the 'this' parameter of a function type, or 'unknown' if the function type has no 'this' parameter.
 */
type ThisParameterType<T> = T extends (this: infer U, ...args: never) => any ? U : unknown;

/**
 * Removes the 'this' parameter from a function type.
 */
type OmitThisParameter<T> = unknown extends ThisParameterType<T> ? T : T extends (...args: infer A) => infer R ? (...args: A) => R : T;

interface CallableFunction extends Function {
    /**
     * Calls the function with the specified object as the this value and the elements of specified array as the arguments.
     * @param thisArg The object to be used as the this object.
     */
    apply<T, R>(this: (this: T) => R, thisArg: T): R;

    /**
     * Calls the function with the specified object as the this value and the elements of specified array as the arguments.
     * @param thisArg The object to be used as the this object.
     * @param args An array of argument values to be passed to the function.
     */
    apply<T, A extends any[], R>(this: (this: T, ...args: A) => R, thisArg: T, args: A): R;

    /**
     * Calls the function with the specified object as the this value and the specified rest arguments as the arguments.
     * @param thisArg The object to be used as the this object.
     * @param args Argument values to be passed to the function.
     */
    call<T, A extends any[], R>(this: (this: T, ...args: A) => R, thisArg: T, ...args: A): R;

    /**
     * For a given function, creates a bound function that has the same body as the original function.
     * The this object of the bound function is associated with the specified object, and has the specified initial parameters.
     * @param thisArg The object to be used as the this object.
     */
    bind<T>(this: T, thisArg: ThisParameterType<T>): OmitThisParameter<T>;

    /**
     * For a given function, creates a bound function that has the same body as the original function.
     * The this object of the bound function is associated with the specified object, and has the specified initial parameters.
     * @param thisArg The object to be used as the this object.
     * @param args Arguments to bind to the parameters of the function.
     */
    bind<T, A extends any[], B extends any[], R>(this: (this: T, ...args: [...A, ...B]) => R, thisArg: T, ...args: A): (...args: B) => R;
}

interface NewableFunction extends Function {
    /**
     * Calls the function with the specified object as the this value and the elements of specified array as the arguments.
     * @param thisArg The object to be used as the this object.
     */
    apply<T>(this: new () => T, thisArg: T): void;
    /**
     * Calls the function with the specified object as the this value and the elements of specified array as the arguments.
     * @param thisArg The object to be used as the this object.
     * @param args An array of argument values to be passed to the function.
     */
    apply<T, A extends any[]>(this: new (...args: A) => T, thisArg: T, args: A): void;

    /**
     * Calls the function with the specified object as the this value and the specified rest arguments as the arguments.
     * @param thisArg The object to be used as the this object.
     * @param args Argument values to be passed to the function.
     */
    call<T, A extends any[]>(this: new (...args: A) => T, thisArg: T, ...args: A): void;

    /**
     * For a given function, creates a bound function that has the same body as the original function.
     * The this object of the bound function is associated with the specified object, and has the specified initial parameters.
     * @param thisArg The object to be used as the this object.
     */
    bind<T>(this: T, thisArg: any): T;

    /**
     * For a given function, creates a bound function that has the same body as the original function.
     * The this object of the bound function is associated with the specified object, and has the specified initial parameters.
     * @param thisArg The object to be used as the this object.
     * @param args Arguments to bind to the parameters of the function.
     */
    bind<A extends any[], B extends any[], R>(this: new (...args: [...A, ...B]) => R, thisArg: any, ...args: A): new (...args: B) => R;
}

interface IArguments {
    [index: number]: any;
    length: number;
    callee: Function;
}

interface String {
    /** Returns a string representation of a string. */
    toString(): string;

    /**
     * Returns the character at the specified index.
     * @param pos The zero-based index of the desired character.
     */
    charAt(pos: number): string;

    /**
     * Returns the Unicode value of the character at the specified location.
     * @param index The zero-based index of the desired character. If there is no character at the specified index, NaN is returned.
     */
    charCodeAt(index: number): number;

    /**
     * Returns a string that contains the concatenation of two or more strings.
     * @param strings The strings to append to the end of the string.
     */
    concat(...strings: string[]): string;

    /**
     * Returns the position of the first occurrence of a substring.
     * @param searchString The substring to search for in the string
     * @param position The index at which to begin searching the String object. If omitted, search starts at the beginning of the string.
     */
    indexOf(searchString: string, position?: number): number;

    /**
     * Returns the last occurrence of a substring in the string.
     * @param searchString The substring to search for.
     * @param position The index at which to begin searching. If omitted, the search begins at the end of the string.
     */
    lastIndexOf(searchString: string, position?: number): number;

    /**
     * Determines whether two strings are equivalent in the current locale.
     * @param that String to compare to target string
     */
    localeCompare(that: string): number;

    /**
     * Matches a string with a regular expression, and returns an array containing the results of that search.
     * @param regexp A variable name or string literal containing the regular expression pattern and flags.
     */
    match(regexp: string | RegExp): RegExpMatchArray | null;

    /**
     * Replaces text in a string, using a regular expression or search string.
     * @param searchValue A string or regular expression to search for.
     * @param replaceValue A string containing the text to replace. When the {@linkcode searchValue} is a \`RegExp\`, all matches are replaced if the \`g\` flag is set (or only those matches at the beginning, if the \`y\` flag is also present). Otherwise, only the first match of {@linkcode searchValue} is replaced.
     */
    replace(searchValue: string | RegExp, replaceValue: string): string;

    /**
     * Replaces text in a string, using a regular expression or search string.
     * @param searchValue A string to search for.
     * @param replacer A function that returns the replacement text.
     */
    replace(searchValue: string | RegExp, replacer: (substring: string, ...args: any[]) => string): string;

    /**
     * Finds the first substring match in a regular expression search.
     * @param regexp The regular expression pattern and applicable flags.
     */
    search(regexp: string | RegExp): number;

    /**
     * Returns a section of a string.
     * @param start The index to the beginning of the specified portion of stringObj.
     * @param end The index to the end of the specified portion of stringObj. The substring includes the characters up to, but not including, the character indicated by end.
     * If this value is not specified, the substring continues to the end of stringObj.
     */
    slice(start?: number, end?: number): string;

    /**
     * Split a string into substrings using the specified separator and return them as an array.
     * @param separator A string that identifies character or characters to use in separating the string. If omitted, a single-element array containing the entire string is returned.
     * @param limit A value used to limit the number of elements returned in the array.
     */
    split(separator: string | RegExp, limit?: number): string[];

    /**
     * Returns the substring at the specified location within a String object.
     * @param start The zero-based index number indicating the beginning of the substring.
     * @param end Zero-based index number indicating the end of the substring. The substring includes the characters up to, but not including, the character indicated by end.
     * If end is omitted, the characters from start through the end of the original string are returned.
     */
    substring(start: number, end?: number): string;

    /** Converts all the alphabetic characters in a string to lowercase. */
    toLowerCase(): string;

    /** Converts all alphabetic characters to lowercase, taking into account the host environment's current locale. */
    toLocaleLowerCase(locales?: string | string[]): string;

    /** Converts all the alphabetic characters in a string to uppercase. */
    toUpperCase(): string;

    /** Returns a string where all alphabetic characters have been converted to uppercase, taking into account the host environment's current locale. */
    toLocaleUpperCase(locales?: string | string[]): string;

    /** Removes the leading and trailing white space and line terminator characters from a string. */
    trim(): string;

    /** Returns the length of a String object. */
    readonly length: number;

    // IE extensions
    /**
     * Gets a substring beginning at the specified location and having the specified length.
     * @deprecated A legacy feature for browser compatibility
     * @param from The starting position of the desired substring. The index of the first character in the string is zero.
     * @param length The number of characters to include in the returned substring.
     */
    substr(from: number, length?: number): string;

    /** Returns the primitive value of the specified object. */
    valueOf(): string;

    readonly [index: number]: string;
}

interface StringConstructor {
    new (value?: any): String;
    (value?: any): string;
    readonly prototype: String;
    fromCharCode(...codes: number[]): string;
}

/**
 * Allows manipulation and formatting of text strings and determination and location of substrings within strings.
 */
declare var String: StringConstructor;

interface Boolean {
    /** Returns the primitive value of the specified object. */
    valueOf(): boolean;
}

interface BooleanConstructor {
    new (value?: any): Boolean;
    <T>(value?: T): boolean;
    readonly prototype: Boolean;
}

declare var Boolean: BooleanConstructor;

interface Number {
    /**
     * Returns a string representation of an object.
     * @param radix Specifies a radix for converting numeric values to strings. This value is only used for numbers.
     */
    toString(radix?: number): string;

    /**
     * Returns a string representing a number in fixed-point notation.
     * @param fractionDigits Number of digits after the decimal point. Must be in the range 0 - 20, inclusive.
     */
    toFixed(fractionDigits?: number): string;

    /**
     * Returns a string containing a number represented in exponential notation.
     * @param fractionDigits Number of digits after the decimal point. Must be in the range 0 - 20, inclusive.
     */
    toExponential(fractionDigits?: number): string;

    /**
     * Returns a string containing a number represented either in exponential or fixed-point notation with a specified number of digits.
     * @param precision Number of significant digits. Must be in the range 1 - 21, inclusive.
     */
    toPrecision(precision?: number): string;

    /** Returns the primitive value of the specified object. */
    valueOf(): number;
}

interface NumberConstructor {
    new (value?: any): Number;
    (value?: any): number;
    readonly prototype: Number;

    /** The largest number that can be represented in JavaScript. Equal to approximately 1.79E+308. */
    readonly MAX_VALUE: number;

    /** The closest number to zero that can be represented in JavaScript. Equal to approximately 5.00E-324. */
    readonly MIN_VALUE: number;

    /**
     * A value that is not a number.
     * In equality comparisons, NaN does not equal any value, including itself. To test whether a value is equivalent to NaN, use the isNaN function.
     */
    readonly NaN: number;

    /**
     * A value that is less than the largest negative number that can be represented in JavaScript.
     * JavaScript displays NEGATIVE_INFINITY values as -infinity.
     */
    readonly NEGATIVE_INFINITY: number;

    /**
     * A value greater than the largest number that can be represented in JavaScript.
     * JavaScript displays POSITIVE_INFINITY values as infinity.
     */
    readonly POSITIVE_INFINITY: number;
}

/** An object that represents a number of any kind. All JavaScript numbers are 64-bit floating-point numbers. */
declare var Number: NumberConstructor;

interface TemplateStringsArray extends ReadonlyArray<string> {
    readonly raw: readonly string[];
}

/**
 * The type of \`import.meta\`.
 *
 * If you need to declare that a given property exists on \`import.meta\`,
 * this type may be augmented via interface merging.
 */
interface ImportMeta {
}

/**
 * The type for the optional second argument to \`import()\`.
 *
 * If your host environment supports additional options, this type may be
 * augmented via interface merging.
 */
interface ImportCallOptions {
    /** @deprecated*/ assert?: ImportAssertions;
    with?: ImportAttributes;
}

/**
 * The type for the \`assert\` property of the optional second argument to \`import()\`.
 * @deprecated
 */
interface ImportAssertions {
    [key: string]: string;
}

/**
 * The type for the \`with\` property of the optional second argument to \`import()\`.
 */
interface ImportAttributes {
    [key: string]: string;
}

interface Math {
    /** The mathematical constant e. This is Euler's number, the base of natural logarithms. */
    readonly E: number;
    /** The natural logarithm of 10. */
    readonly LN10: number;
    /** The natural logarithm of 2. */
    readonly LN2: number;
    /** The base-2 logarithm of e. */
    readonly LOG2E: number;
    /** The base-10 logarithm of e. */
    readonly LOG10E: number;
    /** Pi. This is the ratio of the circumference of a circle to its diameter. */
    readonly PI: number;
    /** The square root of 0.5, or, equivalently, one divided by the square root of 2. */
    readonly SQRT1_2: number;
    /** The square root of 2. */
    readonly SQRT2: number;
    /**
     * Returns the absolute value of a number (the value without regard to whether it is positive or negative).
     * For example, the absolute value of -5 is the same as the absolute value of 5.
     * @param x A numeric expression for which the absolute value is needed.
     */
    abs(x: number): number;
    /**
     * Returns the arc cosine (or inverse cosine) of a number.
     * @param x A numeric expression.
     */
    acos(x: number): number;
    /**
     * Returns the arcsine of a number.
     * @param x A numeric expression.
     */
    asin(x: number): number;
    /**
     * Returns the arctangent of a number.
     * @param x A numeric expression for which the arctangent is needed.
     */
    atan(x: number): number;
    /**
     * Returns the angle (in radians) between the X axis and the line going through both the origin and the given point.
     * @param y A numeric expression representing the cartesian y-coordinate.
     * @param x A numeric expression representing the cartesian x-coordinate.
     */
    atan2(y: number, x: number): number;
    /**
     * Returns the smallest integer greater than or equal to its numeric argument.
     * @param x A numeric expression.
     */
    ceil(x: number): number;
    /**
     * Returns the cosine of a number.
     * @param x A numeric expression that contains an angle measured in radians.
     */
    cos(x: number): number;
    /**
     * Returns e (the base of natural logarithms) raised to a power.
     * @param x A numeric expression representing the power of e.
     */
    exp(x: number): number;
    /**
     * Returns the greatest integer less than or equal to its numeric argument.
     * @param x A numeric expression.
     */
    floor(x: number): number;
    /**
     * Returns the natural logarithm (base e) of a number.
     * @param x A numeric expression.
     */
    log(x: number): number;
    /**
     * Returns the larger of a set of supplied numeric expressions.
     * @param values Numeric expressions to be evaluated.
     */
    max(...values: number[]): number;
    /**
     * Returns the smaller of a set of supplied numeric expressions.
     * @param values Numeric expressions to be evaluated.
     */
    min(...values: number[]): number;
    /**
     * Returns the value of a base expression taken to a specified power.
     * @param x The base value of the expression.
     * @param y The exponent value of the expression.
     */
    pow(x: number, y: number): number;
    /** Returns a pseudorandom number between 0 and 1. */
    random(): number;
    /**
     * Returns a supplied numeric expression rounded to the nearest integer.
     * @param x The value to be rounded to the nearest integer.
     */
    round(x: number): number;
    /**
     * Returns the sine of a number.
     * @param x A numeric expression that contains an angle measured in radians.
     */
    sin(x: number): number;
    /**
     * Returns the square root of a number.
     * @param x A numeric expression.
     */
    sqrt(x: number): number;
    /**
     * Returns the tangent of a number.
     * @param x A numeric expression that contains an angle measured in radians.
     */
    tan(x: number): number;
}
/** An intrinsic object that provides basic mathematics functionality and constants. */
declare var Math: Math;

/** Enables basic storage and retrieval of dates and times. */
interface Date {
    /** Returns a string representation of a date. The format of the string depends on the locale. */
    toString(): string;
    /** Returns a date as a string value. */
    toDateString(): string;
    /** Returns a time as a string value. */
    toTimeString(): string;
    /** Returns a value as a string value appropriate to the host environment's current locale. */
    toLocaleString(): string;
    /** Returns a date as a string value appropriate to the host environment's current locale. */
    toLocaleDateString(): string;
    /** Returns a time as a string value appropriate to the host environment's current locale. */
    toLocaleTimeString(): string;
    /** Returns the stored time value in milliseconds since midnight, January 1, 1970 UTC. */
    valueOf(): number;
    /** Returns the stored time value in milliseconds since midnight, January 1, 1970 UTC. */
    getTime(): number;
    /** Gets the year, using local time. */
    getFullYear(): number;
    /** Gets the year using Universal Coordinated Time (UTC). */
    getUTCFullYear(): number;
    /** Gets the month, using local time. */
    getMonth(): number;
    /** Gets the month of a Date object using Universal Coordinated Time (UTC). */
    getUTCMonth(): number;
    /** Gets the day-of-the-month, using local time. */
    getDate(): number;
    /** Gets the day-of-the-month, using Universal Coordinated Time (UTC). */
    getUTCDate(): number;
    /** Gets the day of the week, using local time. */
    getDay(): number;
    /** Gets the day of the week using Universal Coordinated Time (UTC). */
    getUTCDay(): number;
    /** Gets the hours in a date, using local time. */
    getHours(): number;
    /** Gets the hours value in a Date object using Universal Coordinated Time (UTC). */
    getUTCHours(): number;
    /** Gets the minutes of a Date object, using local time. */
    getMinutes(): number;
    /** Gets the minutes of a Date object using Universal Coordinated Time (UTC). */
    getUTCMinutes(): number;
    /** Gets the seconds of a Date object, using local time. */
    getSeconds(): number;
    /** Gets the seconds of a Date object using Universal Coordinated Time (UTC). */
    getUTCSeconds(): number;
    /** Gets the milliseconds of a Date, using local time. */
    getMilliseconds(): number;
    /** Gets the milliseconds of a Date object using Universal Coordinated Time (UTC). */
    getUTCMilliseconds(): number;
    /** Gets the difference in minutes between Universal Coordinated Time (UTC) and the time on the local computer. */
    getTimezoneOffset(): number;
    /**
     * Sets the date and time value in the Date object.
     * @param time A numeric value representing the number of elapsed milliseconds since midnight, January 1, 1970 GMT.
     */
    setTime(time: number): number;
    /**
     * Sets the milliseconds value in the Date object using local time.
     * @param ms A numeric value equal to the millisecond value.
     */
    setMilliseconds(ms: number): number;
    /**
     * Sets the milliseconds value in the Date object using Universal Coordinated Time (UTC).
     * @param ms A numeric value equal to the millisecond value.
     */
    setUTCMilliseconds(ms: number): number;

    /**
     * Sets the seconds value in the Date object using local time.
     * @param sec A numeric value equal to the seconds value.
     * @param ms A numeric value equal to the milliseconds value.
     */
    setSeconds(sec: number, ms?: number): number;
    /**
     * Sets the seconds value in the Date object using Universal Coordinated Time (UTC).
     * @param sec A numeric value equal to the seconds value.
     * @param ms A numeric value equal to the milliseconds value.
     */
    setUTCSeconds(sec: number, ms?: number): number;
    /**
     * Sets the minutes value in the Date object using local time.
     * @param min A numeric value equal to the minutes value.
     * @param sec A numeric value equal to the seconds value.
     * @param ms A numeric value equal to the milliseconds value.
     */
    setMinutes(min: number, sec?: number, ms?: number): number;
    /**
     * Sets the minutes value in the Date object using Universal Coordinated Time (UTC).
     * @param min A numeric value equal to the minutes value.
     * @param sec A numeric value equal to the seconds value.
     * @param ms A numeric value equal to the milliseconds value.
     */
    setUTCMinutes(min: number, sec?: number, ms?: number): number;
    /**
     * Sets the hour value in the Date object using local time.
     * @param hours A numeric value equal to the hours value.
     * @param min A numeric value equal to the minutes value.
     * @param sec A numeric value equal to the seconds value.
     * @param ms A numeric value equal to the milliseconds value.
     */
    setHours(hours: number, min?: number, sec?: number, ms?: number): number;
    /**
     * Sets the hours value in the Date object using Universal Coordinated Time (UTC).
     * @param hours A numeric value equal to the hours value.
     * @param min A numeric value equal to the minutes value.
     * @param sec A numeric value equal to the seconds value.
     * @param ms A numeric value equal to the milliseconds value.
     */
    setUTCHours(hours: number, min?: number, sec?: number, ms?: number): number;
    /**
     * Sets the numeric day-of-the-month value of the Date object using local time.
     * @param date A numeric value equal to the day of the month.
     */
    setDate(date: number): number;
    /**
     * Sets the numeric day of the month in the Date object using Universal Coordinated Time (UTC).
     * @param date A numeric value equal to the day of the month.
     */
    setUTCDate(date: number): number;
    /**
     * Sets the month value in the Date object using local time.
     * @param month A numeric value equal to the month. The value for January is 0, and other month values follow consecutively.
     * @param date A numeric value representing the day of the month. If this value is not supplied, the value from a call to the getDate method is used.
     */
    setMonth(month: number, date?: number): number;
    /**
     * Sets the month value in the Date object using Universal Coordinated Time (UTC).
     * @param month A numeric value equal to the month. The value for January is 0, and other month values follow consecutively.
     * @param date A numeric value representing the day of the month. If it is not supplied, the value from a call to the getUTCDate method is used.
     */
    setUTCMonth(month: number, date?: number): number;
    /**
     * Sets the year of the Date object using local time.
     * @param year A numeric value for the year.
     * @param month A zero-based numeric value for the month (0 for January, 11 for December). Must be specified if numDate is specified.
     * @param date A numeric value equal for the day of the month.
     */
    setFullYear(year: number, month?: number, date?: number): number;
    /**
     * Sets the year value in the Date object using Universal Coordinated Time (UTC).
     * @param year A numeric value equal to the year.
     * @param month A numeric value equal to the month. The value for January is 0, and other month values follow consecutively. Must be supplied if numDate is supplied.
     * @param date A numeric value equal to the day of the month.
     */
    setUTCFullYear(year: number, month?: number, date?: number): number;
    /** Returns a date converted to a string using Universal Coordinated Time (UTC). */
    toUTCString(): string;
    /** Returns a date as a string value in ISO format. */
    toISOString(): string;
    /** Used by the JSON.stringify method to enable the transformation of an object's data for JavaScript Object Notation (JSON) serialization. */
    toJSON(key?: any): string;
}

interface DateConstructor {
    new (): Date;
    new (value: number | string): Date;
    /**
     * Creates a new Date.
     * @param year The full year designation is required for cross-century date accuracy. If year is between 0 and 99 is used, then year is assumed to be 1900 + year.
     * @param monthIndex The month as a number between 0 and 11 (January to December).
     * @param date The date as a number between 1 and 31.
     * @param hours Must be supplied if minutes is supplied. A number from 0 to 23 (midnight to 11pm) that specifies the hour.
     * @param minutes Must be supplied if seconds is supplied. A number from 0 to 59 that specifies the minutes.
     * @param seconds Must be supplied if milliseconds is supplied. A number from 0 to 59 that specifies the seconds.
     * @param ms A number from 0 to 999 that specifies the milliseconds.
     */
    new (year: number, monthIndex: number, date?: number, hours?: number, minutes?: number, seconds?: number, ms?: number): Date;
    (): string;
    readonly prototype: Date;
    /**
     * Parses a string containing a date, and returns the number of milliseconds between that date and midnight, January 1, 1970.
     * @param s A date string
     */
    parse(s: string): number;
    /**
     * Returns the number of milliseconds between midnight, January 1, 1970 Universal Coordinated Time (UTC) (or GMT) and the specified date.
     * @param year The full year designation is required for cross-century date accuracy. If year is between 0 and 99 is used, then year is assumed to be 1900 + year.
     * @param monthIndex The month as a number between 0 and 11 (January to December).
     * @param date The date as a number between 1 and 31.
     * @param hours Must be supplied if minutes is supplied. A number from 0 to 23 (midnight to 11pm) that specifies the hour.
     * @param minutes Must be supplied if seconds is supplied. A number from 0 to 59 that specifies the minutes.
     * @param seconds Must be supplied if milliseconds is supplied. A number from 0 to 59 that specifies the seconds.
     * @param ms A number from 0 to 999 that specifies the milliseconds.
     */
    UTC(year: number, monthIndex: number, date?: number, hours?: number, minutes?: number, seconds?: number, ms?: number): number;
    /** Returns the number of milliseconds elapsed since midnight, January 1, 1970 Universal Coordinated Time (UTC). */
    now(): number;
}

declare var Date: DateConstructor;

interface RegExpMatchArray extends Array<string> {
    /**
     * The index of the search at which the result was found.
     */
    index?: number;
    /**
     * A copy of the search string.
     */
    input?: string;
    /**
     * The first match. This will always be present because \`null\` will be returned if there are no matches.
     */
    0: string;
}

interface RegExpExecArray extends Array<string> {
    /**
     * The index of the search at which the result was found.
     */
    index: number;
    /**
     * A copy of the search string.
     */
    input: string;
    /**
     * The first match. This will always be present because \`null\` will be returned if there are no matches.
     */
    0: string;
}

interface RegExp {
    /**
     * Executes a search on a string using a regular expression pattern, and returns an array containing the results of that search.
     * @param string The String object or string literal on which to perform the search.
     */
    exec(string: string): RegExpExecArray | null;

    /**
     * Returns a Boolean value that indicates whether or not a pattern exists in a searched string.
     * @param string String on which to perform the search.
     */
    test(string: string): boolean;

    /** Returns a copy of the text of the regular expression pattern. Read-only. The regExp argument is a Regular expression object. It can be a variable name or a literal. */
    readonly source: string;

    /** Returns a Boolean value indicating the state of the global flag (g) used with a regular expression. Default is false. Read-only. */
    readonly global: boolean;

    /** Returns a Boolean value indicating the state of the ignoreCase flag (i) used with a regular expression. Default is false. Read-only. */
    readonly ignoreCase: boolean;

    /** Returns a Boolean value indicating the state of the multiline flag (m) used with a regular expression. Default is false. Read-only. */
    readonly multiline: boolean;

    lastIndex: number;

    // Non-standard extensions
    /** @deprecated A legacy feature for browser compatibility */
    compile(pattern: string, flags?: string): this;
}

interface RegExpConstructor {
    new (pattern: RegExp | string): RegExp;
    new (pattern: string, flags?: string): RegExp;
    (pattern: RegExp | string): RegExp;
    (pattern: string, flags?: string): RegExp;
    readonly "prototype": RegExp;

    // Non-standard extensions
    /** @deprecated A legacy feature for browser compatibility */
    "$1": string;
    /** @deprecated A legacy feature for browser compatibility */
    "$2": string;
    /** @deprecated A legacy feature for browser compatibility */
    "$3": string;
    /** @deprecated A legacy feature for browser compatibility */
    "$4": string;
    /** @deprecated A legacy feature for browser compatibility */
    "$5": string;
    /** @deprecated A legacy feature for browser compatibility */
    "$6": string;
    /** @deprecated A legacy feature for browser compatibility */
    "$7": string;
    /** @deprecated A legacy feature for browser compatibility */
    "$8": string;
    /** @deprecated A legacy feature for browser compatibility */
    "$9": string;
    /** @deprecated A legacy feature for browser compatibility */
    "input": string;
    /** @deprecated A legacy feature for browser compatibility */
    "$_": string;
    /** @deprecated A legacy feature for browser compatibility */
    "lastMatch": string;
    /** @deprecated A legacy feature for browser compatibility */
    "$&": string;
    /** @deprecated A legacy feature for browser compatibility */
    "lastParen": string;
    /** @deprecated A legacy feature for browser compatibility */
    "$+": string;
    /** @deprecated A legacy feature for browser compatibility */
    "leftContext": string;
    /** @deprecated A legacy feature for browser compatibility */
    "$\`": string;
    /** @deprecated A legacy feature for browser compatibility */
    "rightContext": string;
    /** @deprecated A legacy feature for browser compatibility */
    "$'": string;
}

declare var RegExp: RegExpConstructor;

interface Error {
    name: string;
    message: string;
    stack?: string;
}

interface ErrorConstructor {
    new (message?: string): Error;
    (message?: string): Error;
    readonly prototype: Error;
}

declare var Error: ErrorConstructor;

interface EvalError extends Error {
}

interface EvalErrorConstructor extends ErrorConstructor {
    new (message?: string): EvalError;
    (message?: string): EvalError;
    readonly prototype: EvalError;
}

declare var EvalError: EvalErrorConstructor;

interface RangeError extends Error {
}

interface RangeErrorConstructor extends ErrorConstructor {
    new (message?: string): RangeError;
    (message?: string): RangeError;
    readonly prototype: RangeError;
}

declare var RangeError: RangeErrorConstructor;

interface ReferenceError extends Error {
}

interface ReferenceErrorConstructor extends ErrorConstructor {
    new (message?: string): ReferenceError;
    (message?: string): ReferenceError;
    readonly prototype: ReferenceError;
}

declare var ReferenceError: ReferenceErrorConstructor;

interface SyntaxError extends Error {
}

interface SyntaxErrorConstructor extends ErrorConstructor {
    new (message?: string): SyntaxError;
    (message?: string): SyntaxError;
    readonly prototype: SyntaxError;
}

declare var SyntaxError: SyntaxErrorConstructor;

interface TypeError extends Error {
}

interface TypeErrorConstructor extends ErrorConstructor {
    new (message?: string): TypeError;
    (message?: string): TypeError;
    readonly prototype: TypeError;
}

declare var TypeError: TypeErrorConstructor;

interface URIError extends Error {
}

interface URIErrorConstructor extends ErrorConstructor {
    new (message?: string): URIError;
    (message?: string): URIError;
    readonly prototype: URIError;
}

declare var URIError: URIErrorConstructor;

interface JSON {
    /**
     * Converts a JavaScript Object Notation (JSON) string into an object.
     * @param text A valid JSON string.
     * @param reviver A function that transforms the results. This function is called for each member of the object.
     * If a member contains nested objects, the nested objects are transformed before the parent object is.
     * @throws {SyntaxError} If \`text\` is not valid JSON.
     */
    parse(text: string, reviver?: (this: any, key: string, value: any) => any): any;
    /**
     * Converts a JavaScript value to a JavaScript Object Notation (JSON) string.
     * @param value A JavaScript value, usually an object or array, to be converted.
     * @param replacer A function that transforms the results.
     * @param space Adds indentation, white space, and line break characters to the return-value JSON text to make it easier to read.
     * @throws {TypeError} If a circular reference or a BigInt value is found.
     */
    stringify(value: any, replacer?: (this: any, key: string, value: any) => any, space?: string | number): string;
    /**
     * Converts a JavaScript value to a JavaScript Object Notation (JSON) string.
     * @param value A JavaScript value, usually an object or array, to be converted.
     * @param replacer An array of strings and numbers that acts as an approved list for selecting the object properties that will be stringified.
     * @param space Adds indentation, white space, and line break characters to the return-value JSON text to make it easier to read.
     * @throws {TypeError} If a circular reference or a BigInt value is found.
     */
    stringify(value: any, replacer?: (number | string)[] | null, space?: string | number): string;
}

/**
 * An intrinsic object that provides functions to convert JavaScript values to and from the JavaScript Object Notation (JSON) format.
 */
declare var JSON: JSON;

/////////////////////////////
/// ECMAScript Array API (specially handled by compiler)
/////////////////////////////

interface ReadonlyArray<T> {
    /**
     * Gets the length of the array. This is a number one higher than the highest element defined in an array.
     */
    readonly length: number;
    /**
     * Returns a string representation of an array.
     */
    toString(): string;
    /**
     * Returns a string representation of an array. The elements are converted to string using their toLocaleString methods.
     */
    toLocaleString(): string;
    /**
     * Combines two or more arrays.
     * @param items Additional items to add to the end of array1.
     */
    concat(...items: ConcatArray<T>[]): T[];
    /**
     * Combines two or more arrays.
     * @param items Additional items to add to the end of array1.
     */
    concat(...items: (T | ConcatArray<T>)[]): T[];
    /**
     * Adds all the elements of an array separated by the specified separator string.
     * @param separator A string used to separate one element of an array from the next in the resulting String. If omitted, the array elements are separated with a comma.
     */
    join(separator?: string): string;
    /**
     * Returns a section of an array.
     * @param start The beginning of the specified portion of the array.
     * @param end The end of the specified portion of the array. This is exclusive of the element at the index 'end'.
     */
    slice(start?: number, end?: number): T[];
    /**
     * Returns the index of the first occurrence of a value in an array.
     * @param searchElement The value to locate in the array.
     * @param fromIndex The array index at which to begin the search. If fromIndex is omitted, the search starts at index 0.
     */
    indexOf(searchElement: T, fromIndex?: number): number;
    /**
     * Returns the index of the last occurrence of a specified value in an array.
     * @param searchElement The value to locate in the array.
     * @param fromIndex The array index at which to begin the search. If fromIndex is omitted, the search starts at the last index in the array.
     */
    lastIndexOf(searchElement: T, fromIndex?: number): number;
    /**
     * Determines whether all the members of an array satisfy the specified test.
     * @param predicate A function that accepts up to three arguments. The every method calls
     * the predicate function for each element in the array until the predicate returns a value
     * which is coercible to the Boolean value false, or until the end of the array.
     * @param thisArg An object to which the this keyword can refer in the predicate function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    every<S extends T>(predicate: (value: T, index: number, array: readonly T[]) => value is S, thisArg?: any): this is readonly S[];
    /**
     * Determines whether all the members of an array satisfy the specified test.
     * @param predicate A function that accepts up to three arguments. The every method calls
     * the predicate function for each element in the array until the predicate returns a value
     * which is coercible to the Boolean value false, or until the end of the array.
     * @param thisArg An object to which the this keyword can refer in the predicate function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    every(predicate: (value: T, index: number, array: readonly T[]) => unknown, thisArg?: any): boolean;
    /**
     * Determines whether the specified callback function returns true for any element of an array.
     * @param predicate A function that accepts up to three arguments. The some method calls
     * the predicate function for each element in the array until the predicate returns a value
     * which is coercible to the Boolean value true, or until the end of the array.
     * @param thisArg An object to which the this keyword can refer in the predicate function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    some(predicate: (value: T, index: number, array: readonly T[]) => unknown, thisArg?: any): boolean;
    /**
     * Performs the specified action for each element in an array.
     * @param callbackfn A function that accepts up to three arguments. forEach calls the callbackfn function one time for each element in the array.
     * @param thisArg An object to which the this keyword can refer in the callbackfn function. If thisArg is omitted, undefined is used as the this value.
     */
    forEach(callbackfn: (value: T, index: number, array: readonly T[]) => void, thisArg?: any): void;
    /**
     * Calls a defined callback function on each element of an array, and returns an array that contains the results.
     * @param callbackfn A function that accepts up to three arguments. The map method calls the callbackfn function one time for each element in the array.
     * @param thisArg An object to which the this keyword can refer in the callbackfn function. If thisArg is omitted, undefined is used as the this value.
     */
    map<U>(callbackfn: (value: T, index: number, array: readonly T[]) => U, thisArg?: any): U[];
    /**
     * Returns the elements of an array that meet the condition specified in a callback function.
     * @param predicate A function that accepts up to three arguments. The filter method calls the predicate function one time for each element in the array.
     * @param thisArg An object to which the this keyword can refer in the predicate function. If thisArg is omitted, undefined is used as the this value.
     */
    filter<S extends T>(predicate: (value: T, index: number, array: readonly T[]) => value is S, thisArg?: any): S[];
    /**
     * Returns the elements of an array that meet the condition specified in a callback function.
     * @param predicate A function that accepts up to three arguments. The filter method calls the predicate function one time for each element in the array.
     * @param thisArg An object to which the this keyword can refer in the predicate function. If thisArg is omitted, undefined is used as the this value.
     */
    filter(predicate: (value: T, index: number, array: readonly T[]) => unknown, thisArg?: any): T[];
    /**
     * Calls the specified callback function for all the elements in an array. The return value of the callback function is the accumulated result, and is provided as an argument in the next call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduce method calls the callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start the accumulation. The first call to the callbackfn function provides this value as an argument instead of an array value.
     */
    reduce(callbackfn: (previousValue: T, currentValue: T, currentIndex: number, array: readonly T[]) => T): T;
    reduce(callbackfn: (previousValue: T, currentValue: T, currentIndex: number, array: readonly T[]) => T, initialValue: T): T;
    /**
     * Calls the specified callback function for all the elements in an array. The return value of the callback function is the accumulated result, and is provided as an argument in the next call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduce method calls the callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start the accumulation. The first call to the callbackfn function provides this value as an argument instead of an array value.
     */
    reduce<U>(callbackfn: (previousValue: U, currentValue: T, currentIndex: number, array: readonly T[]) => U, initialValue: U): U;
    /**
     * Calls the specified callback function for all the elements in an array, in descending order. The return value of the callback function is the accumulated result, and is provided as an argument in the next call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduceRight method calls the callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start the accumulation. The first call to the callbackfn function provides this value as an argument instead of an array value.
     */
    reduceRight(callbackfn: (previousValue: T, currentValue: T, currentIndex: number, array: readonly T[]) => T): T;
    reduceRight(callbackfn: (previousValue: T, currentValue: T, currentIndex: number, array: readonly T[]) => T, initialValue: T): T;
    /**
     * Calls the specified callback function for all the elements in an array, in descending order. The return value of the callback function is the accumulated result, and is provided as an argument in the next call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduceRight method calls the callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start the accumulation. The first call to the callbackfn function provides this value as an argument instead of an array value.
     */
    reduceRight<U>(callbackfn: (previousValue: U, currentValue: T, currentIndex: number, array: readonly T[]) => U, initialValue: U): U;

    readonly [n: number]: T;
}

interface ConcatArray<T> {
    readonly length: number;
    readonly [n: number]: T;
    join(separator?: string): string;
    slice(start?: number, end?: number): T[];
}

interface Array<T> {
    /**
     * Gets or sets the length of the array. This is a number one higher than the highest index in the array.
     */
    length: number;
    /**
     * Returns a string representation of an array.
     */
    toString(): string;
    /**
     * Returns a string representation of an array. The elements are converted to string using their toLocaleString methods.
     */
    toLocaleString(): string;
    /**
     * Removes the last element from an array and returns it.
     * If the array is empty, undefined is returned and the array is not modified.
     */
    pop(): T | undefined;
    /**
     * Appends new elements to the end of an array, and returns the new length of the array.
     * @param items New elements to add to the array.
     */
    push(...items: T[]): number;
    /**
     * Combines two or more arrays.
     * This method returns a new array without modifying any existing arrays.
     * @param items Additional arrays and/or items to add to the end of the array.
     */
    concat(...items: ConcatArray<T>[]): T[];
    /**
     * Combines two or more arrays.
     * This method returns a new array without modifying any existing arrays.
     * @param items Additional arrays and/or items to add to the end of the array.
     */
    concat(...items: (T | ConcatArray<T>)[]): T[];
    /**
     * Adds all the elements of an array into a string, separated by the specified separator string.
     * @param separator A string used to separate one element of the array from the next in the resulting string. If omitted, the array elements are separated with a comma.
     */
    join(separator?: string): string;
    /**
     * Reverses the elements in an array in place.
     * This method mutates the array and returns a reference to the same array.
     */
    reverse(): T[];
    /**
     * Removes the first element from an array and returns it.
     * If the array is empty, undefined is returned and the array is not modified.
     */
    shift(): T | undefined;
    /**
     * Returns a copy of a section of an array.
     * For both start and end, a negative index can be used to indicate an offset from the end of the array.
     * For example, -2 refers to the second to last element of the array.
     * @param start The beginning index of the specified portion of the array.
     * If start is undefined, then the slice begins at index 0.
     * @param end The end index of the specified portion of the array. This is exclusive of the element at the index 'end'.
     * If end is undefined, then the slice extends to the end of the array.
     */
    slice(start?: number, end?: number): T[];
    /**
     * Sorts an array in place.
     * This method mutates the array and returns a reference to the same array.
     * @param compareFn Function used to determine the order of the elements. It is expected to return
     * a negative value if the first argument is less than the second argument, zero if they're equal, and a positive
     * value otherwise. If omitted, the elements are sorted in ascending, UTF-16 code unit order.
     * \`\`\`ts
     * [11,2,22,1].sort((a, b) => a - b)
     * \`\`\`
     */
    sort(compareFn?: (a: T, b: T) => number): this;
    /**
     * Removes elements from an array and, if necessary, inserts new elements in their place, returning the deleted elements.
     * @param start The zero-based location in the array from which to start removing elements.
     * @param deleteCount The number of elements to remove. Omitting this argument will remove all elements from the start
     * paramater location to end of the array. If value of this argument is either a negative number, zero, undefined, or a type
     * that cannot be converted to an integer, the function will evaluate the argument as zero and not remove any elements.
     * @returns An array containing the elements that were deleted.
     */
    splice(start: number, deleteCount?: number): T[];
    /**
     * Removes elements from an array and, if necessary, inserts new elements in their place, returning the deleted elements.
     * @param start The zero-based location in the array from which to start removing elements.
     * @param deleteCount The number of elements to remove. If value of this argument is either a negative number, zero,
     * undefined, or a type that cannot be converted to an integer, the function will evaluate the argument as zero and
     * not remove any elements.
     * @param items Elements to insert into the array in place of the deleted elements.
     * @returns An array containing the elements that were deleted.
     */
    splice(start: number, deleteCount: number, ...items: T[]): T[];
    /**
     * Inserts new elements at the start of an array, and returns the new length of the array.
     * @param items Elements to insert at the start of the array.
     */
    unshift(...items: T[]): number;
    /**
     * Returns the index of the first occurrence of a value in an array, or -1 if it is not present.
     * @param searchElement The value to locate in the array.
     * @param fromIndex The array index at which to begin the search. If fromIndex is omitted, the search starts at index 0.
     */
    indexOf(searchElement: T, fromIndex?: number): number;
    /**
     * Returns the index of the last occurrence of a specified value in an array, or -1 if it is not present.
     * @param searchElement The value to locate in the array.
     * @param fromIndex The array index at which to begin searching backward. If fromIndex is omitted, the search starts at the last index in the array.
     */
    lastIndexOf(searchElement: T, fromIndex?: number): number;
    /**
     * Determines whether all the members of an array satisfy the specified test.
     * @param predicate A function that accepts up to three arguments. The every method calls
     * the predicate function for each element in the array until the predicate returns a value
     * which is coercible to the Boolean value false, or until the end of the array.
     * @param thisArg An object to which the this keyword can refer in the predicate function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    every<S extends T>(predicate: (value: T, index: number, array: T[]) => value is S, thisArg?: any): this is S[];
    /**
     * Determines whether all the members of an array satisfy the specified test.
     * @param predicate A function that accepts up to three arguments. The every method calls
     * the predicate function for each element in the array until the predicate returns a value
     * which is coercible to the Boolean value false, or until the end of the array.
     * @param thisArg An object to which the this keyword can refer in the predicate function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    every(predicate: (value: T, index: number, array: T[]) => unknown, thisArg?: any): boolean;
    /**
     * Determines whether the specified callback function returns true for any element of an array.
     * @param predicate A function that accepts up to three arguments. The some method calls
     * the predicate function for each element in the array until the predicate returns a value
     * which is coercible to the Boolean value true, or until the end of the array.
     * @param thisArg An object to which the this keyword can refer in the predicate function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    some(predicate: (value: T, index: number, array: T[]) => unknown, thisArg?: any): boolean;
    /**
     * Performs the specified action for each element in an array.
     * @param callbackfn A function that accepts up to three arguments. forEach calls the callbackfn function one time for each element in the array.
     * @param thisArg An object to which the this keyword can refer in the callbackfn function. If thisArg is omitted, undefined is used as the this value.
     */
    forEach(callbackfn: (value: T, index: number, array: T[]) => void, thisArg?: any): void;
    /**
     * Calls a defined callback function on each element of an array, and returns an array that contains the results.
     * @param callbackfn A function that accepts up to three arguments. The map method calls the callbackfn function one time for each element in the array.
     * @param thisArg An object to which the this keyword can refer in the callbackfn function. If thisArg is omitted, undefined is used as the this value.
     */
    map<U>(callbackfn: (value: T, index: number, array: T[]) => U, thisArg?: any): U[];
    /**
     * Returns the elements of an array that meet the condition specified in a callback function.
     * @param predicate A function that accepts up to three arguments. The filter method calls the predicate function one time for each element in the array.
     * @param thisArg An object to which the this keyword can refer in the predicate function. If thisArg is omitted, undefined is used as the this value.
     */
    filter<S extends T>(predicate: (value: T, index: number, array: T[]) => value is S, thisArg?: any): S[];
    /**
     * Returns the elements of an array that meet the condition specified in a callback function.
     * @param predicate A function that accepts up to three arguments. The filter method calls the predicate function one time for each element in the array.
     * @param thisArg An object to which the this keyword can refer in the predicate function. If thisArg is omitted, undefined is used as the this value.
     */
    filter(predicate: (value: T, index: number, array: T[]) => unknown, thisArg?: any): T[];
    /**
     * Calls the specified callback function for all the elements in an array. The return value of the callback function is the accumulated result, and is provided as an argument in the next call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduce method calls the callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start the accumulation. The first call to the callbackfn function provides this value as an argument instead of an array value.
     */
    reduce(callbackfn: (previousValue: T, currentValue: T, currentIndex: number, array: T[]) => T): T;
    reduce(callbackfn: (previousValue: T, currentValue: T, currentIndex: number, array: T[]) => T, initialValue: T): T;
    /**
     * Calls the specified callback function for all the elements in an array. The return value of the callback function is the accumulated result, and is provided as an argument in the next call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduce method calls the callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start the accumulation. The first call to the callbackfn function provides this value as an argument instead of an array value.
     */
    reduce<U>(callbackfn: (previousValue: U, currentValue: T, currentIndex: number, array: T[]) => U, initialValue: U): U;
    /**
     * Calls the specified callback function for all the elements in an array, in descending order. The return value of the callback function is the accumulated result, and is provided as an argument in the next call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduceRight method calls the callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start the accumulation. The first call to the callbackfn function provides this value as an argument instead of an array value.
     */
    reduceRight(callbackfn: (previousValue: T, currentValue: T, currentIndex: number, array: T[]) => T): T;
    reduceRight(callbackfn: (previousValue: T, currentValue: T, currentIndex: number, array: T[]) => T, initialValue: T): T;
    /**
     * Calls the specified callback function for all the elements in an array, in descending order. The return value of the callback function is the accumulated result, and is provided as an argument in the next call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduceRight method calls the callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start the accumulation. The first call to the callbackfn function provides this value as an argument instead of an array value.
     */
    reduceRight<U>(callbackfn: (previousValue: U, currentValue: T, currentIndex: number, array: T[]) => U, initialValue: U): U;

    [n: number]: T;
}

interface ArrayConstructor {
    new (arrayLength?: number): any[];
    new <T>(arrayLength: number): T[];
    new <T>(...items: T[]): T[];
    (arrayLength?: number): any[];
    <T>(arrayLength: number): T[];
    <T>(...items: T[]): T[];
    isArray(arg: any): arg is any[];
    readonly prototype: any[];
}

declare var Array: ArrayConstructor;

interface TypedPropertyDescriptor<T> {
    enumerable?: boolean;
    configurable?: boolean;
    writable?: boolean;
    value?: T;
    get?: () => T;
    set?: (value: T) => void;
}

declare type PromiseConstructorLike = new <T>(executor: (resolve: (value: T | PromiseLike<T>) => void, reject: (reason?: any) => void) => void) => PromiseLike<T>;

interface PromiseLike<T> {
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): PromiseLike<TResult1 | TResult2>;
}

/**
 * Represents the completion of an asynchronous operation
 */
interface Promise<T> {
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): Promise<TResult1 | TResult2>;

    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): Promise<T | TResult>;
}

/**
 * Recursively unwraps the "awaited type" of a type. Non-promise "thenables" should resolve to \`never\`. This emulates the behavior of \`await\`.
 */
type Awaited<T> = T extends null | undefined ? T : // special case for \`null | undefined\` when not in \`--strictNullChecks\` mode
    T extends object & { then(onfulfilled: infer F, ...args: infer _): any; } ? // \`await\` only unwraps object types with a callable \`then\`. Non-object types are not unwrapped
        F extends ((value: infer V, ...args: infer _) => any) ? // if the argument to \`then\` is callable, extracts the first argument
            Awaited<V> : // recursively unwrap the value
        never : // the argument to \`then\` was not callable
    T; // non-object or non-thenable

interface ArrayLike<T> {
    readonly length: number;
    readonly [n: number]: T;
}

/**
 * Make all properties in T optional
 */
type Partial<T> = {
    [P in keyof T]?: T[P];
};

/**
 * Make all properties in T required
 */
type Required<T> = {
    [P in keyof T]-?: T[P];
};

/**
 * Make all properties in T readonly
 */
type Readonly<T> = {
    readonly [P in keyof T]: T[P];
};

/**
 * From T, pick a set of properties whose keys are in the union K
 */
type Pick<T, K extends keyof T> = {
    [P in K]: T[P];
};

/**
 * Construct a type with a set of properties K of type T
 */
type Record<K extends keyof any, T> = {
    [P in K]: T;
};

/**
 * Exclude from T those types that are assignable to U
 */
type Exclude<T, U> = T extends U ? never : T;

/**
 * Extract from T those types that are assignable to U
 */
type Extract<T, U> = T extends U ? T : never;

/**
 * Construct a type with the properties of T except for those in type K.
 */
type Omit<T, K extends keyof any> = Pick<T, Exclude<keyof T, K>>;

/**
 * Exclude null and undefined from T
 */
type NonNullable<T> = T & {};

/**
 * Obtain the parameters of a function type in a tuple
 */
type Parameters<T extends (...args: any) => any> = T extends (...args: infer P) => any ? P : never;

/**
 * Obtain the parameters of a constructor function type in a tuple
 */
type ConstructorParameters<T extends abstract new (...args: any) => any> = T extends abstract new (...args: infer P) => any ? P : never;

/**
 * Obtain the return type of a function type
 */
type ReturnType<T extends (...args: any) => any> = T extends (...args: any) => infer R ? R : any;

/**
 * Obtain the return type of a constructor function type
 */
type InstanceType<T extends abstract new (...args: any) => any> = T extends abstract new (...args: any) => infer R ? R : any;

/**
 * Convert string literal type to uppercase
 */
type Uppercase<S extends string> = intrinsic;

/**
 * Convert string literal type to lowercase
 */
type Lowercase<S extends string> = intrinsic;

/**
 * Convert first character of string literal type to uppercase
 */
type Capitalize<S extends string> = intrinsic;

/**
 * Convert first character of string literal type to lowercase
 */
type Uncapitalize<S extends string> = intrinsic;

/**
 * Marker for non-inference type position
 */
type NoInfer<T> = intrinsic;

/**
 * Marker for contextual 'this' type
 */
interface ThisType<T> {}

/**
 * Stores types to be used with WeakSet, WeakMap, WeakRef, and FinalizationRegistry
 */
interface WeakKeyTypes {
    object: object;
}

type WeakKey = WeakKeyTypes[keyof WeakKeyTypes];

/**
 * Represents a raw buffer of binary data, which is used to store data for the
 * different typed arrays. ArrayBuffers cannot be read from or written to directly,
 * but can be passed to a typed array or DataView Object to interpret the raw
 * buffer as needed.
 */
interface ArrayBuffer {
    /**
     * Read-only. The length of the ArrayBuffer (in bytes).
     */
    readonly byteLength: number;

    /**
     * Returns a section of an ArrayBuffer.
     */
    slice(begin?: number, end?: number): ArrayBuffer;
}

/**
 * Allowed ArrayBuffer types for the buffer of an ArrayBufferView and related Typed Arrays.
 */
interface ArrayBufferTypes {
    ArrayBuffer: ArrayBuffer;
}
type ArrayBufferLike = ArrayBufferTypes[keyof ArrayBufferTypes];

interface ArrayBufferConstructor {
    readonly prototype: ArrayBuffer;
    new (byteLength: number): ArrayBuffer;
    isView(arg: any): arg is ArrayBufferView;
}
declare var ArrayBuffer: ArrayBufferConstructor;

interface ArrayBufferView<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
    /**
     * The ArrayBuffer instance referenced by the array.
     */
    readonly buffer: TArrayBuffer;

    /**
     * The length in bytes of the array.
     */
    readonly byteLength: number;

    /**
     * The offset in bytes of the array.
     */
    readonly byteOffset: number;
}

interface DataView<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
    readonly buffer: TArrayBuffer;
    readonly byteLength: number;
    readonly byteOffset: number;
    /**
     * Gets the Float32 value at the specified byte offset from the start of the view. There is
     * no alignment constraint; multi-byte values may be fetched from any offset.
     * @param byteOffset The place in the buffer at which the value should be retrieved.
     * @param littleEndian If false or undefined, a big-endian value should be read.
     */
    getFloat32(byteOffset: number, littleEndian?: boolean): number;

    /**
     * Gets the Float64 value at the specified byte offset from the start of the view. There is
     * no alignment constraint; multi-byte values may be fetched from any offset.
     * @param byteOffset The place in the buffer at which the value should be retrieved.
     * @param littleEndian If false or undefined, a big-endian value should be read.
     */
    getFloat64(byteOffset: number, littleEndian?: boolean): number;

    /**
     * Gets the Int8 value at the specified byte offset from the start of the view. There is
     * no alignment constraint; multi-byte values may be fetched from any offset.
     * @param byteOffset The place in the buffer at which the value should be retrieved.
     */
    getInt8(byteOffset: number): number;

    /**
     * Gets the Int16 value at the specified byte offset from the start of the view. There is
     * no alignment constraint; multi-byte values may be fetched from any offset.
     * @param byteOffset The place in the buffer at which the value should be retrieved.
     * @param littleEndian If false or undefined, a big-endian value should be read.
     */
    getInt16(byteOffset: number, littleEndian?: boolean): number;
    /**
     * Gets the Int32 value at the specified byte offset from the start of the view. There is
     * no alignment constraint; multi-byte values may be fetched from any offset.
     * @param byteOffset The place in the buffer at which the value should be retrieved.
     * @param littleEndian If false or undefined, a big-endian value should be read.
     */
    getInt32(byteOffset: number, littleEndian?: boolean): number;

    /**
     * Gets the Uint8 value at the specified byte offset from the start of the view. There is
     * no alignment constraint; multi-byte values may be fetched from any offset.
     * @param byteOffset The place in the buffer at which the value should be retrieved.
     */
    getUint8(byteOffset: number): number;

    /**
     * Gets the Uint16 value at the specified byte offset from the start of the view. There is
     * no alignment constraint; multi-byte values may be fetched from any offset.
     * @param byteOffset The place in the buffer at which the value should be retrieved.
     * @param littleEndian If false or undefined, a big-endian value should be read.
     */
    getUint16(byteOffset: number, littleEndian?: boolean): number;

    /**
     * Gets the Uint32 value at the specified byte offset from the start of the view. There is
     * no alignment constraint; multi-byte values may be fetched from any offset.
     * @param byteOffset The place in the buffer at which the value should be retrieved.
     * @param littleEndian If false or undefined, a big-endian value should be read.
     */
    getUint32(byteOffset: number, littleEndian?: boolean): number;

    /**
     * Stores an Float32 value at the specified byte offset from the start of the view.
     * @param byteOffset The place in the buffer at which the value should be set.
     * @param value The value to set.
     * @param littleEndian If false or undefined, a big-endian value should be written.
     */
    setFloat32(byteOffset: number, value: number, littleEndian?: boolean): void;

    /**
     * Stores an Float64 value at the specified byte offset from the start of the view.
     * @param byteOffset The place in the buffer at which the value should be set.
     * @param value The value to set.
     * @param littleEndian If false or undefined, a big-endian value should be written.
     */
    setFloat64(byteOffset: number, value: number, littleEndian?: boolean): void;

    /**
     * Stores an Int8 value at the specified byte offset from the start of the view.
     * @param byteOffset The place in the buffer at which the value should be set.
     * @param value The value to set.
     */
    setInt8(byteOffset: number, value: number): void;

    /**
     * Stores an Int16 value at the specified byte offset from the start of the view.
     * @param byteOffset The place in the buffer at which the value should be set.
     * @param value The value to set.
     * @param littleEndian If false or undefined, a big-endian value should be written.
     */
    setInt16(byteOffset: number, value: number, littleEndian?: boolean): void;

    /**
     * Stores an Int32 value at the specified byte offset from the start of the view.
     * @param byteOffset The place in the buffer at which the value should be set.
     * @param value The value to set.
     * @param littleEndian If false or undefined, a big-endian value should be written.
     */
    setInt32(byteOffset: number, value: number, littleEndian?: boolean): void;

    /**
     * Stores an Uint8 value at the specified byte offset from the start of the view.
     * @param byteOffset The place in the buffer at which the value should be set.
     * @param value The value to set.
     */
    setUint8(byteOffset: number, value: number): void;

    /**
     * Stores an Uint16 value at the specified byte offset from the start of the view.
     * @param byteOffset The place in the buffer at which the value should be set.
     * @param value The value to set.
     * @param littleEndian If false or undefined, a big-endian value should be written.
     */
    setUint16(byteOffset: number, value: number, littleEndian?: boolean): void;

    /**
     * Stores an Uint32 value at the specified byte offset from the start of the view.
     * @param byteOffset The place in the buffer at which the value should be set.
     * @param value The value to set.
     * @param littleEndian If false or undefined, a big-endian value should be written.
     */
    setUint32(byteOffset: number, value: number, littleEndian?: boolean): void;
}
interface DataViewConstructor {
    readonly prototype: DataView<ArrayBufferLike>;
    new <TArrayBuffer extends ArrayBufferLike & { BYTES_PER_ELEMENT?: never; }>(buffer: TArrayBuffer, byteOffset?: number, byteLength?: number): DataView<TArrayBuffer>;
}
declare var DataView: DataViewConstructor;

/**
 * A typed array of 8-bit integer values. The contents are initialized to 0. If the requested
 * number of bytes could not be allocated an exception is raised.
 */
interface Int8Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
    /**
     * The size in bytes of each element in the array.
     */
    readonly BYTES_PER_ELEMENT: number;

    /**
     * The ArrayBuffer instance referenced by the array.
     */
    readonly buffer: TArrayBuffer;

    /**
     * The length in bytes of the array.
     */
    readonly byteLength: number;

    /**
     * The offset in bytes of the array.
     */
    readonly byteOffset: number;

    /**
     * Returns the this object after copying a section of the array identified by start and end
     * to the same array starting at position target
     * @param target If target is negative, it is treated as length+target where length is the
     * length of the array.
     * @param start If start is negative, it is treated as length+start. If end is negative, it
     * is treated as length+end.
     * @param end If not specified, length of the this object is used as its default value.
     */
    copyWithin(target: number, start: number, end?: number): this;

    /**
     * Determines whether all the members of an array satisfy the specified test.
     * @param predicate A function that accepts up to three arguments. The every method calls
     * the predicate function for each element in the array until the predicate returns a value
     * which is coercible to the Boolean value false, or until the end of the array.
     * @param thisArg An object to which the this keyword can refer in the predicate function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    every(predicate: (value: number, index: number, array: this) => unknown, thisArg?: any): boolean;

    /**
     * Changes all array elements from \`start\` to \`end\` index to a static \`value\` and returns the modified array
     * @param value value to fill array section with
     * @param start index to start filling the array at. If start is negative, it is treated as
     * length+start where length is the length of the array.
     * @param end index to stop filling the array at. If end is negative, it is treated as
     * length+end.
     */
    fill(value: number, start?: number, end?: number): this;

    /**
     * Returns the elements of an array that meet the condition specified in a callback function.
     * @param predicate A function that accepts up to three arguments. The filter method calls
     * the predicate function one time for each element in the array.
     * @param thisArg An object to which the this keyword can refer in the predicate function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    filter(predicate: (value: number, index: number, array: this) => any, thisArg?: any): Int8Array<ArrayBuffer>;

    /**
     * Returns the value of the first element in the array where predicate is true, and undefined
     * otherwise.
     * @param predicate find calls predicate once for each element of the array, in ascending
     * order, until it finds one where predicate returns true. If such an element is found, find
     * immediately returns that element value. Otherwise, find returns undefined.
     * @param thisArg If provided, it will be used as the this value for each invocation of
     * predicate. If it is not provided, undefined is used instead.
     */
    find(predicate: (value: number, index: number, obj: this) => boolean, thisArg?: any): number | undefined;

    /**
     * Returns the index of the first element in the array where predicate is true, and -1
     * otherwise.
     * @param predicate find calls predicate once for each element of the array, in ascending
     * order, until it finds one where predicate returns true. If such an element is found,
     * findIndex immediately returns that element index. Otherwise, findIndex returns -1.
     * @param thisArg If provided, it will be used as the this value for each invocation of
     * predicate. If it is not provided, undefined is used instead.
     */
    findIndex(predicate: (value: number, index: number, obj: this) => boolean, thisArg?: any): number;

    /**
     * Performs the specified action for each element in an array.
     * @param callbackfn A function that accepts up to three arguments. forEach calls the
     * callbackfn function one time for each element in the array.
     * @param thisArg An object to which the this keyword can refer in the callbackfn function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    forEach(callbackfn: (value: number, index: number, array: this) => void, thisArg?: any): void;

    /**
     * Returns the index of the first occurrence of a value in an array.
     * @param searchElement The value to locate in the array.
     * @param fromIndex The array index at which to begin the search. If fromIndex is omitted, the
     * search starts at index 0.
     */
    indexOf(searchElement: number, fromIndex?: number): number;

    /**
     * Adds all the elements of an array separated by the specified separator string.
     * @param separator A string used to separate one element of an array from the next in the
     * resulting String. If omitted, the array elements are separated with a comma.
     */
    join(separator?: string): string;

    /**
     * Returns the index of the last occurrence of a value in an array.
     * @param searchElement The value to locate in the array.
     * @param fromIndex The array index at which to begin the search. If fromIndex is omitted, the
     * search starts at index 0.
     */
    lastIndexOf(searchElement: number, fromIndex?: number): number;

    /**
     * The length of the array.
     */
    readonly length: number;

    /**
     * Calls a defined callback function on each element of an array, and returns an array that
     * contains the results.
     * @param callbackfn A function that accepts up to three arguments. The map method calls the
     * callbackfn function one time for each element in the array.
     * @param thisArg An object to which the this keyword can refer in the callbackfn function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    map(callbackfn: (value: number, index: number, array: this) => number, thisArg?: any): Int8Array<ArrayBuffer>;

    /**
     * Calls the specified callback function for all the elements in an array. The return value of
     * the callback function is the accumulated result, and is provided as an argument in the next
     * call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduce method calls the
     * callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start
     * the accumulation. The first call to the callbackfn function provides this value as an argument
     * instead of an array value.
     */
    reduce(callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: this) => number): number;
    reduce(callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: this) => number, initialValue: number): number;

    /**
     * Calls the specified callback function for all the elements in an array. The return value of
     * the callback function is the accumulated result, and is provided as an argument in the next
     * call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduce method calls the
     * callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start
     * the accumulation. The first call to the callbackfn function provides this value as an argument
     * instead of an array value.
     */
    reduce<U>(callbackfn: (previousValue: U, currentValue: number, currentIndex: number, array: this) => U, initialValue: U): U;

    /**
     * Calls the specified callback function for all the elements in an array, in descending order.
     * The return value of the callback function is the accumulated result, and is provided as an
     * argument in the next call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduceRight method calls
     * the callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start
     * the accumulation. The first call to the callbackfn function provides this value as an
     * argument instead of an array value.
     */
    reduceRight(callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: this) => number): number;
    reduceRight(callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: this) => number, initialValue: number): number;

    /**
     * Calls the specified callback function for all the elements in an array, in descending order.
     * The return value of the callback function is the accumulated result, and is provided as an
     * argument in the next call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduceRight method calls
     * the callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start
     * the accumulation. The first call to the callbackfn function provides this value as an argument
     * instead of an array value.
     */
    reduceRight<U>(callbackfn: (previousValue: U, currentValue: number, currentIndex: number, array: this) => U, initialValue: U): U;

    /**
     * Reverses the elements in an Array.
     */
    reverse(): this;

    /**
     * Sets a value or an array of values.
     * @param array A typed or untyped array of values to set.
     * @param offset The index in the current array at which the values are to be written.
     */
    set(array: ArrayLike<number>, offset?: number): void;

    /**
     * Returns a section of an array.
     * @param start The beginning of the specified portion of the array.
     * @param end The end of the specified portion of the array. This is exclusive of the element at the index 'end'.
     */
    slice(start?: number, end?: number): Int8Array<ArrayBuffer>;

    /**
     * Determines whether the specified callback function returns true for any element of an array.
     * @param predicate A function that accepts up to three arguments. The some method calls
     * the predicate function for each element in the array until the predicate returns a value
     * which is coercible to the Boolean value true, or until the end of the array.
     * @param thisArg An object to which the this keyword can refer in the predicate function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    some(predicate: (value: number, index: number, array: this) => unknown, thisArg?: any): boolean;

    /**
     * Sorts an array.
     * @param compareFn Function used to determine the order of the elements. It is expected to return
     * a negative value if first argument is less than second argument, zero if they're equal and a positive
     * value otherwise. If omitted, the elements are sorted in ascending order.
     * \`\`\`ts
     * [11,2,22,1].sort((a, b) => a - b)
     * \`\`\`
     */
    sort(compareFn?: (a: number, b: number) => number): this;

    /**
     * Gets a new Int8Array view of the ArrayBuffer store for this array, referencing the elements
     * at begin, inclusive, up to end, exclusive.
     * @param begin The index of the beginning of the array.
     * @param end The index of the end of the array.
     */
    subarray(begin?: number, end?: number): Int8Array<TArrayBuffer>;

    /**
     * Converts a number to a string by using the current locale.
     */
    toLocaleString(): string;

    /**
     * Returns a string representation of an array.
     */
    toString(): string;

    /** Returns the primitive value of the specified object. */
    valueOf(): this;

    [index: number]: number;
}
interface Int8ArrayConstructor {
    readonly prototype: Int8Array<ArrayBufferLike>;
    new (length: number): Int8Array<ArrayBuffer>;
    new (array: ArrayLike<number>): Int8Array<ArrayBuffer>;
    new <TArrayBuffer extends ArrayBufferLike = ArrayBuffer>(buffer: TArrayBuffer, byteOffset?: number, length?: number): Int8Array<TArrayBuffer>;
    new (buffer: ArrayBuffer, byteOffset?: number, length?: number): Int8Array<ArrayBuffer>;
    new (array: ArrayLike<number> | ArrayBuffer): Int8Array<ArrayBuffer>;

    /**
     * The size in bytes of each element in the array.
     */
    readonly BYTES_PER_ELEMENT: number;

    /**
     * Returns a new array from a set of elements.
     * @param items A set of elements to include in the new array object.
     */
    of(...items: number[]): Int8Array<ArrayBuffer>;

    /**
     * Creates an array from an array-like or iterable object.
     * @param arrayLike An array-like object to convert to an array.
     */
    from(arrayLike: ArrayLike<number>): Int8Array<ArrayBuffer>;

    /**
     * Creates an array from an array-like or iterable object.
     * @param arrayLike An array-like object to convert to an array.
     * @param mapfn A mapping function to call on every element of the array.
     * @param thisArg Value of 'this' used to invoke the mapfn.
     */
    from<T>(arrayLike: ArrayLike<T>, mapfn: (v: T, k: number) => number, thisArg?: any): Int8Array<ArrayBuffer>;
}
declare var Int8Array: Int8ArrayConstructor;

/**
 * A typed array of 8-bit unsigned integer values. The contents are initialized to 0. If the
 * requested number of bytes could not be allocated an exception is raised.
 */
interface Uint8Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
    /**
     * The size in bytes of each element in the array.
     */
    readonly BYTES_PER_ELEMENT: number;

    /**
     * The ArrayBuffer instance referenced by the array.
     */
    readonly buffer: TArrayBuffer;

    /**
     * The length in bytes of the array.
     */
    readonly byteLength: number;

    /**
     * The offset in bytes of the array.
     */
    readonly byteOffset: number;

    /**
     * Returns the this object after copying a section of the array identified by start and end
     * to the same array starting at position target
     * @param target If target is negative, it is treated as length+target where length is the
     * length of the array.
     * @param start If start is negative, it is treated as length+start. If end is negative, it
     * is treated as length+end.
     * @param end If not specified, length of the this object is used as its default value.
     */
    copyWithin(target: number, start: number, end?: number): this;

    /**
     * Determines whether all the members of an array satisfy the specified test.
     * @param predicate A function that accepts up to three arguments. The every method calls
     * the predicate function for each element in the array until the predicate returns a value
     * which is coercible to the Boolean value false, or until the end of the array.
     * @param thisArg An object to which the this keyword can refer in the predicate function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    every(predicate: (value: number, index: number, array: this) => unknown, thisArg?: any): boolean;

    /**
     * Changes all array elements from \`start\` to \`end\` index to a static \`value\` and returns the modified array
     * @param value value to fill array section with
     * @param start index to start filling the array at. If start is negative, it is treated as
     * length+start where length is the length of the array.
     * @param end index to stop filling the array at. If end is negative, it is treated as
     * length+end.
     */
    fill(value: number, start?: number, end?: number): this;

    /**
     * Returns the elements of an array that meet the condition specified in a callback function.
     * @param predicate A function that accepts up to three arguments. The filter method calls
     * the predicate function one time for each element in the array.
     * @param thisArg An object to which the this keyword can refer in the predicate function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    filter(predicate: (value: number, index: number, array: this) => any, thisArg?: any): Uint8Array<ArrayBuffer>;

    /**
     * Returns the value of the first element in the array where predicate is true, and undefined
     * otherwise.
     * @param predicate find calls predicate once for each element of the array, in ascending
     * order, until it finds one where predicate returns true. If such an element is found, find
     * immediately returns that element value. Otherwise, find returns undefined.
     * @param thisArg If provided, it will be used as the this value for each invocation of
     * predicate. If it is not provided, undefined is used instead.
     */
    find(predicate: (value: number, index: number, obj: this) => boolean, thisArg?: any): number | undefined;

    /**
     * Returns the index of the first element in the array where predicate is true, and -1
     * otherwise.
     * @param predicate find calls predicate once for each element of the array, in ascending
     * order, until it finds one where predicate returns true. If such an element is found,
     * findIndex immediately returns that element index. Otherwise, findIndex returns -1.
     * @param thisArg If provided, it will be used as the this value for each invocation of
     * predicate. If it is not provided, undefined is used instead.
     */
    findIndex(predicate: (value: number, index: number, obj: this) => boolean, thisArg?: any): number;

    /**
     * Performs the specified action for each element in an array.
     * @param callbackfn A function that accepts up to three arguments. forEach calls the
     * callbackfn function one time for each element in the array.
     * @param thisArg An object to which the this keyword can refer in the callbackfn function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    forEach(callbackfn: (value: number, index: number, array: this) => void, thisArg?: any): void;

    /**
     * Returns the index of the first occurrence of a value in an array.
     * @param searchElement The value to locate in the array.
     * @param fromIndex The array index at which to begin the search. If fromIndex is omitted, the
     * search starts at index 0.
     */
    indexOf(searchElement: number, fromIndex?: number): number;

    /**
     * Adds all the elements of an array separated by the specified separator string.
     * @param separator A string used to separate one element of an array from the next in the
     * resulting String. If omitted, the array elements are separated with a comma.
     */
    join(separator?: string): string;

    /**
     * Returns the index of the last occurrence of a value in an array.
     * @param searchElement The value to locate in the array.
     * @param fromIndex The array index at which to begin the search. If fromIndex is omitted, the
     * search starts at index 0.
     */
    lastIndexOf(searchElement: number, fromIndex?: number): number;

    /**
     * The length of the array.
     */
    readonly length: number;

    /**
     * Calls a defined callback function on each element of an array, and returns an array that
     * contains the results.
     * @param callbackfn A function that accepts up to three arguments. The map method calls the
     * callbackfn function one time for each element in the array.
     * @param thisArg An object to which the this keyword can refer in the callbackfn function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    map(callbackfn: (value: number, index: number, array: this) => number, thisArg?: any): Uint8Array<ArrayBuffer>;

    /**
     * Calls the specified callback function for all the elements in an array. The return value of
     * the callback function is the accumulated result, and is provided as an argument in the next
     * call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduce method calls the
     * callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start
     * the accumulation. The first call to the callbackfn function provides this value as an argument
     * instead of an array value.
     */
    reduce(callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: this) => number): number;
    reduce(callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: this) => number, initialValue: number): number;

    /**
     * Calls the specified callback function for all the elements in an array. The return value of
     * the callback function is the accumulated result, and is provided as an argument in the next
     * call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduce method calls the
     * callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start
     * the accumulation. The first call to the callbackfn function provides this value as an argument
     * instead of an array value.
     */
    reduce<U>(callbackfn: (previousValue: U, currentValue: number, currentIndex: number, array: this) => U, initialValue: U): U;

    /**
     * Calls the specified callback function for all the elements in an array, in descending order.
     * The return value of the callback function is the accumulated result, and is provided as an
     * argument in the next call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduceRight method calls
     * the callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start
     * the accumulation. The first call to the callbackfn function provides this value as an
     * argument instead of an array value.
     */
    reduceRight(callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: this) => number): number;
    reduceRight(callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: this) => number, initialValue: number): number;

    /**
     * Calls the specified callback function for all the elements in an array, in descending order.
     * The return value of the callback function is the accumulated result, and is provided as an
     * argument in the next call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduceRight method calls
     * the callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start
     * the accumulation. The first call to the callbackfn function provides this value as an argument
     * instead of an array value.
     */
    reduceRight<U>(callbackfn: (previousValue: U, currentValue: number, currentIndex: number, array: this) => U, initialValue: U): U;

    /**
     * Reverses the elements in an Array.
     */
    reverse(): this;

    /**
     * Sets a value or an array of values.
     * @param array A typed or untyped array of values to set.
     * @param offset The index in the current array at which the values are to be written.
     */
    set(array: ArrayLike<number>, offset?: number): void;

    /**
     * Returns a section of an array.
     * @param start The beginning of the specified portion of the array.
     * @param end The end of the specified portion of the array. This is exclusive of the element at the index 'end'.
     */
    slice(start?: number, end?: number): Uint8Array<ArrayBuffer>;

    /**
     * Determines whether the specified callback function returns true for any element of an array.
     * @param predicate A function that accepts up to three arguments. The some method calls
     * the predicate function for each element in the array until the predicate returns a value
     * which is coercible to the Boolean value true, or until the end of the array.
     * @param thisArg An object to which the this keyword can refer in the predicate function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    some(predicate: (value: number, index: number, array: this) => unknown, thisArg?: any): boolean;

    /**
     * Sorts an array.
     * @param compareFn Function used to determine the order of the elements. It is expected to return
     * a negative value if first argument is less than second argument, zero if they're equal and a positive
     * value otherwise. If omitted, the elements are sorted in ascending order.
     * \`\`\`ts
     * [11,2,22,1].sort((a, b) => a - b)
     * \`\`\`
     */
    sort(compareFn?: (a: number, b: number) => number): this;

    /**
     * Gets a new Uint8Array view of the ArrayBuffer store for this array, referencing the elements
     * at begin, inclusive, up to end, exclusive.
     * @param begin The index of the beginning of the array.
     * @param end The index of the end of the array.
     */
    subarray(begin?: number, end?: number): Uint8Array<TArrayBuffer>;

    /**
     * Converts a number to a string by using the current locale.
     */
    toLocaleString(): string;

    /**
     * Returns a string representation of an array.
     */
    toString(): string;

    /** Returns the primitive value of the specified object. */
    valueOf(): this;

    [index: number]: number;
}
interface Uint8ArrayConstructor {
    readonly prototype: Uint8Array<ArrayBufferLike>;
    new (length: number): Uint8Array<ArrayBuffer>;
    new (array: ArrayLike<number>): Uint8Array<ArrayBuffer>;
    new <TArrayBuffer extends ArrayBufferLike = ArrayBuffer>(buffer: TArrayBuffer, byteOffset?: number, length?: number): Uint8Array<TArrayBuffer>;
    new (buffer: ArrayBuffer, byteOffset?: number, length?: number): Uint8Array<ArrayBuffer>;
    new (array: ArrayLike<number> | ArrayBuffer): Uint8Array<ArrayBuffer>;

    /**
     * The size in bytes of each element in the array.
     */
    readonly BYTES_PER_ELEMENT: number;

    /**
     * Returns a new array from a set of elements.
     * @param items A set of elements to include in the new array object.
     */
    of(...items: number[]): Uint8Array<ArrayBuffer>;

    /**
     * Creates an array from an array-like or iterable object.
     * @param arrayLike An array-like object to convert to an array.
     */
    from(arrayLike: ArrayLike<number>): Uint8Array<ArrayBuffer>;

    /**
     * Creates an array from an array-like or iterable object.
     * @param arrayLike An array-like object to convert to an array.
     * @param mapfn A mapping function to call on every element of the array.
     * @param thisArg Value of 'this' used to invoke the mapfn.
     */
    from<T>(arrayLike: ArrayLike<T>, mapfn: (v: T, k: number) => number, thisArg?: any): Uint8Array<ArrayBuffer>;
}
declare var Uint8Array: Uint8ArrayConstructor;

/**
 * A typed array of 8-bit unsigned integer (clamped) values. The contents are initialized to 0.
 * If the requested number of bytes could not be allocated an exception is raised.
 */
interface Uint8ClampedArray<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
    /**
     * The size in bytes of each element in the array.
     */
    readonly BYTES_PER_ELEMENT: number;

    /**
     * The ArrayBuffer instance referenced by the array.
     */
    readonly buffer: TArrayBuffer;

    /**
     * The length in bytes of the array.
     */
    readonly byteLength: number;

    /**
     * The offset in bytes of the array.
     */
    readonly byteOffset: number;

    /**
     * Returns the this object after copying a section of the array identified by start and end
     * to the same array starting at position target
     * @param target If target is negative, it is treated as length+target where length is the
     * length of the array.
     * @param start If start is negative, it is treated as length+start. If end is negative, it
     * is treated as length+end.
     * @param end If not specified, length of the this object is used as its default value.
     */
    copyWithin(target: number, start: number, end?: number): this;

    /**
     * Determines whether all the members of an array satisfy the specified test.
     * @param predicate A function that accepts up to three arguments. The every method calls
     * the predicate function for each element in the array until the predicate returns a value
     * which is coercible to the Boolean value false, or until the end of the array.
     * @param thisArg An object to which the this keyword can refer in the predicate function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    every(predicate: (value: number, index: number, array: this) => unknown, thisArg?: any): boolean;

    /**
     * Changes all array elements from \`start\` to \`end\` index to a static \`value\` and returns the modified array
     * @param value value to fill array section with
     * @param start index to start filling the array at. If start is negative, it is treated as
     * length+start where length is the length of the array.
     * @param end index to stop filling the array at. If end is negative, it is treated as
     * length+end.
     */
    fill(value: number, start?: number, end?: number): this;

    /**
     * Returns the elements of an array that meet the condition specified in a callback function.
     * @param predicate A function that accepts up to three arguments. The filter method calls
     * the predicate function one time for each element in the array.
     * @param thisArg An object to which the this keyword can refer in the predicate function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    filter(predicate: (value: number, index: number, array: this) => any, thisArg?: any): Uint8ClampedArray<ArrayBuffer>;

    /**
     * Returns the value of the first element in the array where predicate is true, and undefined
     * otherwise.
     * @param predicate find calls predicate once for each element of the array, in ascending
     * order, until it finds one where predicate returns true. If such an element is found, find
     * immediately returns that element value. Otherwise, find returns undefined.
     * @param thisArg If provided, it will be used as the this value for each invocation of
     * predicate. If it is not provided, undefined is used instead.
     */
    find(predicate: (value: number, index: number, obj: this) => boolean, thisArg?: any): number | undefined;

    /**
     * Returns the index of the first element in the array where predicate is true, and -1
     * otherwise.
     * @param predicate find calls predicate once for each element of the array, in ascending
     * order, until it finds one where predicate returns true. If such an element is found,
     * findIndex immediately returns that element index. Otherwise, findIndex returns -1.
     * @param thisArg If provided, it will be used as the this value for each invocation of
     * predicate. If it is not provided, undefined is used instead.
     */
    findIndex(predicate: (value: number, index: number, obj: this) => boolean, thisArg?: any): number;

    /**
     * Performs the specified action for each element in an array.
     * @param callbackfn A function that accepts up to three arguments. forEach calls the
     * callbackfn function one time for each element in the array.
     * @param thisArg An object to which the this keyword can refer in the callbackfn function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    forEach(callbackfn: (value: number, index: number, array: this) => void, thisArg?: any): void;

    /**
     * Returns the index of the first occurrence of a value in an array.
     * @param searchElement The value to locate in the array.
     * @param fromIndex The array index at which to begin the search. If fromIndex is omitted, the
     * search starts at index 0.
     */
    indexOf(searchElement: number, fromIndex?: number): number;

    /**
     * Adds all the elements of an array separated by the specified separator string.
     * @param separator A string used to separate one element of an array from the next in the
     * resulting String. If omitted, the array elements are separated with a comma.
     */
    join(separator?: string): string;

    /**
     * Returns the index of the last occurrence of a value in an array.
     * @param searchElement The value to locate in the array.
     * @param fromIndex The array index at which to begin the search. If fromIndex is omitted, the
     * search starts at index 0.
     */
    lastIndexOf(searchElement: number, fromIndex?: number): number;

    /**
     * The length of the array.
     */
    readonly length: number;

    /**
     * Calls a defined callback function on each element of an array, and returns an array that
     * contains the results.
     * @param callbackfn A function that accepts up to three arguments. The map method calls the
     * callbackfn function one time for each element in the array.
     * @param thisArg An object to which the this keyword can refer in the callbackfn function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    map(callbackfn: (value: number, index: number, array: this) => number, thisArg?: any): Uint8ClampedArray<ArrayBuffer>;

    /**
     * Calls the specified callback function for all the elements in an array. The return value of
     * the callback function is the accumulated result, and is provided as an argument in the next
     * call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduce method calls the
     * callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start
     * the accumulation. The first call to the callbackfn function provides this value as an argument
     * instead of an array value.
     */
    reduce(callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: this) => number): number;
    reduce(callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: this) => number, initialValue: number): number;

    /**
     * Calls the specified callback function for all the elements in an array. The return value of
     * the callback function is the accumulated result, and is provided as an argument in the next
     * call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduce method calls the
     * callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start
     * the accumulation. The first call to the callbackfn function provides this value as an argument
     * instead of an array value.
     */
    reduce<U>(callbackfn: (previousValue: U, currentValue: number, currentIndex: number, array: this) => U, initialValue: U): U;

    /**
     * Calls the specified callback function for all the elements in an array, in descending order.
     * The return value of the callback function is the accumulated result, and is provided as an
     * argument in the next call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduceRight method calls
     * the callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start
     * the accumulation. The first call to the callbackfn function provides this value as an
     * argument instead of an array value.
     */
    reduceRight(callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: this) => number): number;
    reduceRight(callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: this) => number, initialValue: number): number;

    /**
     * Calls the specified callback function for all the elements in an array, in descending order.
     * The return value of the callback function is the accumulated result, and is provided as an
     * argument in the next call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduceRight method calls
     * the callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start
     * the accumulation. The first call to the callbackfn function provides this value as an argument
     * instead of an array value.
     */
    reduceRight<U>(callbackfn: (previousValue: U, currentValue: number, currentIndex: number, array: this) => U, initialValue: U): U;

    /**
     * Reverses the elements in an Array.
     */
    reverse(): this;

    /**
     * Sets a value or an array of values.
     * @param array A typed or untyped array of values to set.
     * @param offset The index in the current array at which the values are to be written.
     */
    set(array: ArrayLike<number>, offset?: number): void;

    /**
     * Returns a section of an array.
     * @param start The beginning of the specified portion of the array.
     * @param end The end of the specified portion of the array. This is exclusive of the element at the index 'end'.
     */
    slice(start?: number, end?: number): Uint8ClampedArray<ArrayBuffer>;

    /**
     * Determines whether the specified callback function returns true for any element of an array.
     * @param predicate A function that accepts up to three arguments. The some method calls
     * the predicate function for each element in the array until the predicate returns a value
     * which is coercible to the Boolean value true, or until the end of the array.
     * @param thisArg An object to which the this keyword can refer in the predicate function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    some(predicate: (value: number, index: number, array: this) => unknown, thisArg?: any): boolean;

    /**
     * Sorts an array.
     * @param compareFn Function used to determine the order of the elements. It is expected to return
     * a negative value if first argument is less than second argument, zero if they're equal and a positive
     * value otherwise. If omitted, the elements are sorted in ascending order.
     * \`\`\`ts
     * [11,2,22,1].sort((a, b) => a - b)
     * \`\`\`
     */
    sort(compareFn?: (a: number, b: number) => number): this;

    /**
     * Gets a new Uint8ClampedArray view of the ArrayBuffer store for this array, referencing the elements
     * at begin, inclusive, up to end, exclusive.
     * @param begin The index of the beginning of the array.
     * @param end The index of the end of the array.
     */
    subarray(begin?: number, end?: number): Uint8ClampedArray<TArrayBuffer>;

    /**
     * Converts a number to a string by using the current locale.
     */
    toLocaleString(): string;

    /**
     * Returns a string representation of an array.
     */
    toString(): string;

    /** Returns the primitive value of the specified object. */
    valueOf(): this;

    [index: number]: number;
}
interface Uint8ClampedArrayConstructor {
    readonly prototype: Uint8ClampedArray<ArrayBufferLike>;
    new (length: number): Uint8ClampedArray<ArrayBuffer>;
    new (array: ArrayLike<number>): Uint8ClampedArray<ArrayBuffer>;
    new <TArrayBuffer extends ArrayBufferLike = ArrayBuffer>(buffer: TArrayBuffer, byteOffset?: number, length?: number): Uint8ClampedArray<TArrayBuffer>;
    new (buffer: ArrayBuffer, byteOffset?: number, length?: number): Uint8ClampedArray<ArrayBuffer>;
    new (array: ArrayLike<number> | ArrayBuffer): Uint8ClampedArray<ArrayBuffer>;

    /**
     * The size in bytes of each element in the array.
     */
    readonly BYTES_PER_ELEMENT: number;

    /**
     * Returns a new array from a set of elements.
     * @param items A set of elements to include in the new array object.
     */
    of(...items: number[]): Uint8ClampedArray<ArrayBuffer>;

    /**
     * Creates an array from an array-like or iterable object.
     * @param arrayLike An array-like object to convert to an array.
     */
    from(arrayLike: ArrayLike<number>): Uint8ClampedArray<ArrayBuffer>;

    /**
     * Creates an array from an array-like or iterable object.
     * @param arrayLike An array-like object to convert to an array.
     * @param mapfn A mapping function to call on every element of the array.
     * @param thisArg Value of 'this' used to invoke the mapfn.
     */
    from<T>(arrayLike: ArrayLike<T>, mapfn: (v: T, k: number) => number, thisArg?: any): Uint8ClampedArray<ArrayBuffer>;
}
declare var Uint8ClampedArray: Uint8ClampedArrayConstructor;

/**
 * A typed array of 16-bit signed integer values. The contents are initialized to 0. If the
 * requested number of bytes could not be allocated an exception is raised.
 */
interface Int16Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
    /**
     * The size in bytes of each element in the array.
     */
    readonly BYTES_PER_ELEMENT: number;

    /**
     * The ArrayBuffer instance referenced by the array.
     */
    readonly buffer: TArrayBuffer;

    /**
     * The length in bytes of the array.
     */
    readonly byteLength: number;

    /**
     * The offset in bytes of the array.
     */
    readonly byteOffset: number;

    /**
     * Returns the this object after copying a section of the array identified by start and end
     * to the same array starting at position target
     * @param target If target is negative, it is treated as length+target where length is the
     * length of the array.
     * @param start If start is negative, it is treated as length+start. If end is negative, it
     * is treated as length+end.
     * @param end If not specified, length of the this object is used as its default value.
     */
    copyWithin(target: number, start: number, end?: number): this;

    /**
     * Determines whether all the members of an array satisfy the specified test.
     * @param predicate A function that accepts up to three arguments. The every method calls
     * the predicate function for each element in the array until the predicate returns a value
     * which is coercible to the Boolean value false, or until the end of the array.
     * @param thisArg An object to which the this keyword can refer in the predicate function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    every(predicate: (value: number, index: number, array: this) => unknown, thisArg?: any): boolean;

    /**
     * Changes all array elements from \`start\` to \`end\` index to a static \`value\` and returns the modified array
     * @param value value to fill array section with
     * @param start index to start filling the array at. If start is negative, it is treated as
     * length+start where length is the length of the array.
     * @param end index to stop filling the array at. If end is negative, it is treated as
     * length+end.
     */
    fill(value: number, start?: number, end?: number): this;

    /**
     * Returns the elements of an array that meet the condition specified in a callback function.
     * @param predicate A function that accepts up to three arguments. The filter method calls
     * the predicate function one time for each element in the array.
     * @param thisArg An object to which the this keyword can refer in the predicate function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    filter(predicate: (value: number, index: number, array: this) => any, thisArg?: any): Int16Array<ArrayBuffer>;

    /**
     * Returns the value of the first element in the array where predicate is true, and undefined
     * otherwise.
     * @param predicate find calls predicate once for each element of the array, in ascending
     * order, until it finds one where predicate returns true. If such an element is found, find
     * immediately returns that element value. Otherwise, find returns undefined.
     * @param thisArg If provided, it will be used as the this value for each invocation of
     * predicate. If it is not provided, undefined is used instead.
     */
    find(predicate: (value: number, index: number, obj: this) => boolean, thisArg?: any): number | undefined;

    /**
     * Returns the index of the first element in the array where predicate is true, and -1
     * otherwise.
     * @param predicate find calls predicate once for each element of the array, in ascending
     * order, until it finds one where predicate returns true. If such an element is found,
     * findIndex immediately returns that element index. Otherwise, findIndex returns -1.
     * @param thisArg If provided, it will be used as the this value for each invocation of
     * predicate. If it is not provided, undefined is used instead.
     */
    findIndex(predicate: (value: number, index: number, obj: this) => boolean, thisArg?: any): number;

    /**
     * Performs the specified action for each element in an array.
     * @param callbackfn A function that accepts up to three arguments. forEach calls the
     * callbackfn function one time for each element in the array.
     * @param thisArg An object to which the this keyword can refer in the callbackfn function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    forEach(callbackfn: (value: number, index: number, array: this) => void, thisArg?: any): void;
    /**
     * Returns the index of the first occurrence of a value in an array.
     * @param searchElement The value to locate in the array.
     * @param fromIndex The array index at which to begin the search. If fromIndex is omitted, the
     * search starts at index 0.
     */
    indexOf(searchElement: number, fromIndex?: number): number;

    /**
     * Adds all the elements of an array separated by the specified separator string.
     * @param separator A string used to separate one element of an array from the next in the
     * resulting String. If omitted, the array elements are separated with a comma.
     */
    join(separator?: string): string;

    /**
     * Returns the index of the last occurrence of a value in an array.
     * @param searchElement The value to locate in the array.
     * @param fromIndex The array index at which to begin the search. If fromIndex is omitted, the
     * search starts at index 0.
     */
    lastIndexOf(searchElement: number, fromIndex?: number): number;

    /**
     * The length of the array.
     */
    readonly length: number;

    /**
     * Calls a defined callback function on each element of an array, and returns an array that
     * contains the results.
     * @param callbackfn A function that accepts up to three arguments. The map method calls the
     * callbackfn function one time for each element in the array.
     * @param thisArg An object to which the this keyword can refer in the callbackfn function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    map(callbackfn: (value: number, index: number, array: this) => number, thisArg?: any): Int16Array<ArrayBuffer>;

    /**
     * Calls the specified callback function for all the elements in an array. The return value of
     * the callback function is the accumulated result, and is provided as an argument in the next
     * call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduce method calls the
     * callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start
     * the accumulation. The first call to the callbackfn function provides this value as an argument
     * instead of an array value.
     */
    reduce(callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: this) => number): number;
    reduce(callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: this) => number, initialValue: number): number;

    /**
     * Calls the specified callback function for all the elements in an array. The return value of
     * the callback function is the accumulated result, and is provided as an argument in the next
     * call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduce method calls the
     * callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start
     * the accumulation. The first call to the callbackfn function provides this value as an argument
     * instead of an array value.
     */
    reduce<U>(callbackfn: (previousValue: U, currentValue: number, currentIndex: number, array: this) => U, initialValue: U): U;

    /**
     * Calls the specified callback function for all the elements in an array, in descending order.
     * The return value of the callback function is the accumulated result, and is provided as an
     * argument in the next call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduceRight method calls
     * the callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start
     * the accumulation. The first call to the callbackfn function provides this value as an
     * argument instead of an array value.
     */
    reduceRight(callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: this) => number): number;
    reduceRight(callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: this) => number, initialValue: number): number;

    /**
     * Calls the specified callback function for all the elements in an array, in descending order.
     * The return value of the callback function is the accumulated result, and is provided as an
     * argument in the next call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduceRight method calls
     * the callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start
     * the accumulation. The first call to the callbackfn function provides this value as an argument
     * instead of an array value.
     */
    reduceRight<U>(callbackfn: (previousValue: U, currentValue: number, currentIndex: number, array: this) => U, initialValue: U): U;

    /**
     * Reverses the elements in an Array.
     */
    reverse(): this;

    /**
     * Sets a value or an array of values.
     * @param array A typed or untyped array of values to set.
     * @param offset The index in the current array at which the values are to be written.
     */
    set(array: ArrayLike<number>, offset?: number): void;

    /**
     * Returns a section of an array.
     * @param start The beginning of the specified portion of the array.
     * @param end The end of the specified portion of the array. This is exclusive of the element at the index 'end'.
     */
    slice(start?: number, end?: number): Int16Array<ArrayBuffer>;

    /**
     * Determines whether the specified callback function returns true for any element of an array.
     * @param predicate A function that accepts up to three arguments. The some method calls
     * the predicate function for each element in the array until the predicate returns a value
     * which is coercible to the Boolean value true, or until the end of the array.
     * @param thisArg An object to which the this keyword can refer in the predicate function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    some(predicate: (value: number, index: number, array: this) => unknown, thisArg?: any): boolean;

    /**
     * Sorts an array.
     * @param compareFn Function used to determine the order of the elements. It is expected to return
     * a negative value if first argument is less than second argument, zero if they're equal and a positive
     * value otherwise. If omitted, the elements are sorted in ascending order.
     * \`\`\`ts
     * [11,2,22,1].sort((a, b) => a - b)
     * \`\`\`
     */
    sort(compareFn?: (a: number, b: number) => number): this;

    /**
     * Gets a new Int16Array view of the ArrayBuffer store for this array, referencing the elements
     * at begin, inclusive, up to end, exclusive.
     * @param begin The index of the beginning of the array.
     * @param end The index of the end of the array.
     */
    subarray(begin?: number, end?: number): Int16Array<TArrayBuffer>;

    /**
     * Converts a number to a string by using the current locale.
     */
    toLocaleString(): string;

    /**
     * Returns a string representation of an array.
     */
    toString(): string;

    /** Returns the primitive value of the specified object. */
    valueOf(): this;

    [index: number]: number;
}
interface Int16ArrayConstructor {
    readonly prototype: Int16Array<ArrayBufferLike>;
    new (length: number): Int16Array<ArrayBuffer>;
    new (array: ArrayLike<number>): Int16Array<ArrayBuffer>;
    new <TArrayBuffer extends ArrayBufferLike = ArrayBuffer>(buffer: TArrayBuffer, byteOffset?: number, length?: number): Int16Array<TArrayBuffer>;
    new (buffer: ArrayBuffer, byteOffset?: number, length?: number): Int16Array<ArrayBuffer>;
    new (array: ArrayLike<number> | ArrayBuffer): Int16Array<ArrayBuffer>;

    /**
     * The size in bytes of each element in the array.
     */
    readonly BYTES_PER_ELEMENT: number;

    /**
     * Returns a new array from a set of elements.
     * @param items A set of elements to include in the new array object.
     */
    of(...items: number[]): Int16Array<ArrayBuffer>;

    /**
     * Creates an array from an array-like or iterable object.
     * @param arrayLike An array-like object to convert to an array.
     */
    from(arrayLike: ArrayLike<number>): Int16Array<ArrayBuffer>;

    /**
     * Creates an array from an array-like or iterable object.
     * @param arrayLike An array-like object to convert to an array.
     * @param mapfn A mapping function to call on every element of the array.
     * @param thisArg Value of 'this' used to invoke the mapfn.
     */
    from<T>(arrayLike: ArrayLike<T>, mapfn: (v: T, k: number) => number, thisArg?: any): Int16Array<ArrayBuffer>;
}
declare var Int16Array: Int16ArrayConstructor;

/**
 * A typed array of 16-bit unsigned integer values. The contents are initialized to 0. If the
 * requested number of bytes could not be allocated an exception is raised.
 */
interface Uint16Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
    /**
     * The size in bytes of each element in the array.
     */
    readonly BYTES_PER_ELEMENT: number;

    /**
     * The ArrayBuffer instance referenced by the array.
     */
    readonly buffer: TArrayBuffer;

    /**
     * The length in bytes of the array.
     */
    readonly byteLength: number;

    /**
     * The offset in bytes of the array.
     */
    readonly byteOffset: number;

    /**
     * Returns the this object after copying a section of the array identified by start and end
     * to the same array starting at position target
     * @param target If target is negative, it is treated as length+target where length is the
     * length of the array.
     * @param start If start is negative, it is treated as length+start. If end is negative, it
     * is treated as length+end.
     * @param end If not specified, length of the this object is used as its default value.
     */
    copyWithin(target: number, start: number, end?: number): this;

    /**
     * Determines whether all the members of an array satisfy the specified test.
     * @param predicate A function that accepts up to three arguments. The every method calls
     * the predicate function for each element in the array until the predicate returns a value
     * which is coercible to the Boolean value false, or until the end of the array.
     * @param thisArg An object to which the this keyword can refer in the predicate function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    every(predicate: (value: number, index: number, array: this) => unknown, thisArg?: any): boolean;

    /**
     * Changes all array elements from \`start\` to \`end\` index to a static \`value\` and returns the modified array
     * @param value value to fill array section with
     * @param start index to start filling the array at. If start is negative, it is treated as
     * length+start where length is the length of the array.
     * @param end index to stop filling the array at. If end is negative, it is treated as
     * length+end.
     */
    fill(value: number, start?: number, end?: number): this;

    /**
     * Returns the elements of an array that meet the condition specified in a callback function.
     * @param predicate A function that accepts up to three arguments. The filter method calls
     * the predicate function one time for each element in the array.
     * @param thisArg An object to which the this keyword can refer in the predicate function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    filter(predicate: (value: number, index: number, array: this) => any, thisArg?: any): Uint16Array<ArrayBuffer>;

    /**
     * Returns the value of the first element in the array where predicate is true, and undefined
     * otherwise.
     * @param predicate find calls predicate once for each element of the array, in ascending
     * order, until it finds one where predicate returns true. If such an element is found, find
     * immediately returns that element value. Otherwise, find returns undefined.
     * @param thisArg If provided, it will be used as the this value for each invocation of
     * predicate. If it is not provided, undefined is used instead.
     */
    find(predicate: (value: number, index: number, obj: this) => boolean, thisArg?: any): number | undefined;

    /**
     * Returns the index of the first element in the array where predicate is true, and -1
     * otherwise.
     * @param predicate find calls predicate once for each element of the array, in ascending
     * order, until it finds one where predicate returns true. If such an element is found,
     * findIndex immediately returns that element index. Otherwise, findIndex returns -1.
     * @param thisArg If provided, it will be used as the this value for each invocation of
     * predicate. If it is not provided, undefined is used instead.
     */
    findIndex(predicate: (value: number, index: number, obj: this) => boolean, thisArg?: any): number;

    /**
     * Performs the specified action for each element in an array.
     * @param callbackfn A function that accepts up to three arguments. forEach calls the
     * callbackfn function one time for each element in the array.
     * @param thisArg An object to which the this keyword can refer in the callbackfn function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    forEach(callbackfn: (value: number, index: number, array: this) => void, thisArg?: any): void;

    /**
     * Returns the index of the first occurrence of a value in an array.
     * @param searchElement The value to locate in the array.
     * @param fromIndex The array index at which to begin the search. If fromIndex is omitted, the
     * search starts at index 0.
     */
    indexOf(searchElement: number, fromIndex?: number): number;

    /**
     * Adds all the elements of an array separated by the specified separator string.
     * @param separator A string used to separate one element of an array from the next in the
     * resulting String. If omitted, the array elements are separated with a comma.
     */
    join(separator?: string): string;

    /**
     * Returns the index of the last occurrence of a value in an array.
     * @param searchElement The value to locate in the array.
     * @param fromIndex The array index at which to begin the search. If fromIndex is omitted, the
     * search starts at index 0.
     */
    lastIndexOf(searchElement: number, fromIndex?: number): number;

    /**
     * The length of the array.
     */
    readonly length: number;

    /**
     * Calls a defined callback function on each element of an array, and returns an array that
     * contains the results.
     * @param callbackfn A function that accepts up to three arguments. The map method calls the
     * callbackfn function one time for each element in the array.
     * @param thisArg An object to which the this keyword can refer in the callbackfn function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    map(callbackfn: (value: number, index: number, array: this) => number, thisArg?: any): Uint16Array<ArrayBuffer>;

    /**
     * Calls the specified callback function for all the elements in an array. The return value of
     * the callback function is the accumulated result, and is provided as an argument in the next
     * call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduce method calls the
     * callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start
     * the accumulation. The first call to the callbackfn function provides this value as an argument
     * instead of an array value.
     */
    reduce(callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: this) => number): number;
    reduce(callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: this) => number, initialValue: number): number;

    /**
     * Calls the specified callback function for all the elements in an array. The return value of
     * the callback function is the accumulated result, and is provided as an argument in the next
     * call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduce method calls the
     * callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start
     * the accumulation. The first call to the callbackfn function provides this value as an argument
     * instead of an array value.
     */
    reduce<U>(callbackfn: (previousValue: U, currentValue: number, currentIndex: number, array: this) => U, initialValue: U): U;

    /**
     * Calls the specified callback function for all the elements in an array, in descending order.
     * The return value of the callback function is the accumulated result, and is provided as an
     * argument in the next call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduceRight method calls
     * the callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start
     * the accumulation. The first call to the callbackfn function provides this value as an
     * argument instead of an array value.
     */
    reduceRight(callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: this) => number): number;
    reduceRight(callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: this) => number, initialValue: number): number;

    /**
     * Calls the specified callback function for all the elements in an array, in descending order.
     * The return value of the callback function is the accumulated result, and is provided as an
     * argument in the next call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduceRight method calls
     * the callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start
     * the accumulation. The first call to the callbackfn function provides this value as an argument
     * instead of an array value.
     */
    reduceRight<U>(callbackfn: (previousValue: U, currentValue: number, currentIndex: number, array: this) => U, initialValue: U): U;

    /**
     * Reverses the elements in an Array.
     */
    reverse(): this;

    /**
     * Sets a value or an array of values.
     * @param array A typed or untyped array of values to set.
     * @param offset The index in the current array at which the values are to be written.
     */
    set(array: ArrayLike<number>, offset?: number): void;

    /**
     * Returns a section of an array.
     * @param start The beginning of the specified portion of the array.
     * @param end The end of the specified portion of the array. This is exclusive of the element at the index 'end'.
     */
    slice(start?: number, end?: number): Uint16Array<ArrayBuffer>;

    /**
     * Determines whether the specified callback function returns true for any element of an array.
     * @param predicate A function that accepts up to three arguments. The some method calls
     * the predicate function for each element in the array until the predicate returns a value
     * which is coercible to the Boolean value true, or until the end of the array.
     * @param thisArg An object to which the this keyword can refer in the predicate function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    some(predicate: (value: number, index: number, array: this) => unknown, thisArg?: any): boolean;

    /**
     * Sorts an array.
     * @param compareFn Function used to determine the order of the elements. It is expected to return
     * a negative value if first argument is less than second argument, zero if they're equal and a positive
     * value otherwise. If omitted, the elements are sorted in ascending order.
     * \`\`\`ts
     * [11,2,22,1].sort((a, b) => a - b)
     * \`\`\`
     */
    sort(compareFn?: (a: number, b: number) => number): this;

    /**
     * Gets a new Uint16Array view of the ArrayBuffer store for this array, referencing the elements
     * at begin, inclusive, up to end, exclusive.
     * @param begin The index of the beginning of the array.
     * @param end The index of the end of the array.
     */
    subarray(begin?: number, end?: number): Uint16Array<TArrayBuffer>;

    /**
     * Converts a number to a string by using the current locale.
     */
    toLocaleString(): string;

    /**
     * Returns a string representation of an array.
     */
    toString(): string;

    /** Returns the primitive value of the specified object. */
    valueOf(): this;

    [index: number]: number;
}
interface Uint16ArrayConstructor {
    readonly prototype: Uint16Array<ArrayBufferLike>;
    new (length: number): Uint16Array<ArrayBuffer>;
    new (array: ArrayLike<number>): Uint16Array<ArrayBuffer>;
    new <TArrayBuffer extends ArrayBufferLike = ArrayBuffer>(buffer: TArrayBuffer, byteOffset?: number, length?: number): Uint16Array<TArrayBuffer>;
    new (buffer: ArrayBuffer, byteOffset?: number, length?: number): Uint16Array<ArrayBuffer>;
    new (array: ArrayLike<number> | ArrayBuffer): Uint16Array<ArrayBuffer>;

    /**
     * The size in bytes of each element in the array.
     */
    readonly BYTES_PER_ELEMENT: number;

    /**
     * Returns a new array from a set of elements.
     * @param items A set of elements to include in the new array object.
     */
    of(...items: number[]): Uint16Array<ArrayBuffer>;

    /**
     * Creates an array from an array-like or iterable object.
     * @param arrayLike An array-like object to convert to an array.
     */
    from(arrayLike: ArrayLike<number>): Uint16Array<ArrayBuffer>;

    /**
     * Creates an array from an array-like or iterable object.
     * @param arrayLike An array-like object to convert to an array.
     * @param mapfn A mapping function to call on every element of the array.
     * @param thisArg Value of 'this' used to invoke the mapfn.
     */
    from<T>(arrayLike: ArrayLike<T>, mapfn: (v: T, k: number) => number, thisArg?: any): Uint16Array<ArrayBuffer>;
}
declare var Uint16Array: Uint16ArrayConstructor;
/**
 * A typed array of 32-bit signed integer values. The contents are initialized to 0. If the
 * requested number of bytes could not be allocated an exception is raised.
 */
interface Int32Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
    /**
     * The size in bytes of each element in the array.
     */
    readonly BYTES_PER_ELEMENT: number;

    /**
     * The ArrayBuffer instance referenced by the array.
     */
    readonly buffer: TArrayBuffer;

    /**
     * The length in bytes of the array.
     */
    readonly byteLength: number;

    /**
     * The offset in bytes of the array.
     */
    readonly byteOffset: number;

    /**
     * Returns the this object after copying a section of the array identified by start and end
     * to the same array starting at position target
     * @param target If target is negative, it is treated as length+target where length is the
     * length of the array.
     * @param start If start is negative, it is treated as length+start. If end is negative, it
     * is treated as length+end.
     * @param end If not specified, length of the this object is used as its default value.
     */
    copyWithin(target: number, start: number, end?: number): this;

    /**
     * Determines whether all the members of an array satisfy the specified test.
     * @param predicate A function that accepts up to three arguments. The every method calls
     * the predicate function for each element in the array until the predicate returns a value
     * which is coercible to the Boolean value false, or until the end of the array.
     * @param thisArg An object to which the this keyword can refer in the predicate function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    every(predicate: (value: number, index: number, array: this) => unknown, thisArg?: any): boolean;

    /**
     * Changes all array elements from \`start\` to \`end\` index to a static \`value\` and returns the modified array
     * @param value value to fill array section with
     * @param start index to start filling the array at. If start is negative, it is treated as
     * length+start where length is the length of the array.
     * @param end index to stop filling the array at. If end is negative, it is treated as
     * length+end.
     */
    fill(value: number, start?: number, end?: number): this;

    /**
     * Returns the elements of an array that meet the condition specified in a callback function.
     * @param predicate A function that accepts up to three arguments. The filter method calls
     * the predicate function one time for each element in the array.
     * @param thisArg An object to which the this keyword can refer in the predicate function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    filter(predicate: (value: number, index: number, array: this) => any, thisArg?: any): Int32Array<ArrayBuffer>;

    /**
     * Returns the value of the first element in the array where predicate is true, and undefined
     * otherwise.
     * @param predicate find calls predicate once for each element of the array, in ascending
     * order, until it finds one where predicate returns true. If such an element is found, find
     * immediately returns that element value. Otherwise, find returns undefined.
     * @param thisArg If provided, it will be used as the this value for each invocation of
     * predicate. If it is not provided, undefined is used instead.
     */
    find(predicate: (value: number, index: number, obj: this) => boolean, thisArg?: any): number | undefined;

    /**
     * Returns the index of the first element in the array where predicate is true, and -1
     * otherwise.
     * @param predicate find calls predicate once for each element of the array, in ascending
     * order, until it finds one where predicate returns true. If such an element is found,
     * findIndex immediately returns that element index. Otherwise, findIndex returns -1.
     * @param thisArg If provided, it will be used as the this value for each invocation of
     * predicate. If it is not provided, undefined is used instead.
     */
    findIndex(predicate: (value: number, index: number, obj: this) => boolean, thisArg?: any): number;

    /**
     * Performs the specified action for each element in an array.
     * @param callbackfn A function that accepts up to three arguments. forEach calls the
     * callbackfn function one time for each element in the array.
     * @param thisArg An object to which the this keyword can refer in the callbackfn function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    forEach(callbackfn: (value: number, index: number, array: this) => void, thisArg?: any): void;

    /**
     * Returns the index of the first occurrence of a value in an array.
     * @param searchElement The value to locate in the array.
     * @param fromIndex The array index at which to begin the search. If fromIndex is omitted, the
     * search starts at index 0.
     */
    indexOf(searchElement: number, fromIndex?: number): number;

    /**
     * Adds all the elements of an array separated by the specified separator string.
     * @param separator A string used to separate one element of an array from the next in the
     * resulting String. If omitted, the array elements are separated with a comma.
     */
    join(separator?: string): string;

    /**
     * Returns the index of the last occurrence of a value in an array.
     * @param searchElement The value to locate in the array.
     * @param fromIndex The array index at which to begin the search. If fromIndex is omitted, the
     * search starts at index 0.
     */
    lastIndexOf(searchElement: number, fromIndex?: number): number;

    /**
     * The length of the array.
     */
    readonly length: number;

    /**
     * Calls a defined callback function on each element of an array, and returns an array that
     * contains the results.
     * @param callbackfn A function that accepts up to three arguments. The map method calls the
     * callbackfn function one time for each element in the array.
     * @param thisArg An object to which the this keyword can refer in the callbackfn function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    map(callbackfn: (value: number, index: number, array: this) => number, thisArg?: any): Int32Array<ArrayBuffer>;

    /**
     * Calls the specified callback function for all the elements in an array. The return value of
     * the callback function is the accumulated result, and is provided as an argument in the next
     * call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduce method calls the
     * callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start
     * the accumulation. The first call to the callbackfn function provides this value as an argument
     * instead of an array value.
     */
    reduce(callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: this) => number): number;
    reduce(callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: this) => number, initialValue: number): number;

    /**
     * Calls the specified callback function for all the elements in an array. The return value of
     * the callback function is the accumulated result, and is provided as an argument in the next
     * call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduce method calls the
     * callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start
     * the accumulation. The first call to the callbackfn function provides this value as an argument
     * instead of an array value.
     */
    reduce<U>(callbackfn: (previousValue: U, currentValue: number, currentIndex: number, array: this) => U, initialValue: U): U;

    /**
     * Calls the specified callback function for all the elements in an array, in descending order.
     * The return value of the callback function is the accumulated result, and is provided as an
     * argument in the next call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduceRight method calls
     * the callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start
     * the accumulation. The first call to the callbackfn function provides this value as an
     * argument instead of an array value.
     */
    reduceRight(callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: this) => number): number;
    reduceRight(callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: this) => number, initialValue: number): number;

    /**
     * Calls the specified callback function for all the elements in an array, in descending order.
     * The return value of the callback function is the accumulated result, and is provided as an
     * argument in the next call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduceRight method calls
     * the callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start
     * the accumulation. The first call to the callbackfn function provides this value as an argument
     * instead of an array value.
     */
    reduceRight<U>(callbackfn: (previousValue: U, currentValue: number, currentIndex: number, array: this) => U, initialValue: U): U;

    /**
     * Reverses the elements in an Array.
     */
    reverse(): this;

    /**
     * Sets a value or an array of values.
     * @param array A typed or untyped array of values to set.
     * @param offset The index in the current array at which the values are to be written.
     */
    set(array: ArrayLike<number>, offset?: number): void;

    /**
     * Returns a section of an array.
     * @param start The beginning of the specified portion of the array.
     * @param end The end of the specified portion of the array. This is exclusive of the element at the index 'end'.
     */
    slice(start?: number, end?: number): Int32Array<ArrayBuffer>;

    /**
     * Determines whether the specified callback function returns true for any element of an array.
     * @param predicate A function that accepts up to three arguments. The some method calls
     * the predicate function for each element in the array until the predicate returns a value
     * which is coercible to the Boolean value true, or until the end of the array.
     * @param thisArg An object to which the this keyword can refer in the predicate function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    some(predicate: (value: number, index: number, array: this) => unknown, thisArg?: any): boolean;

    /**
     * Sorts an array.
     * @param compareFn Function used to determine the order of the elements. It is expected to return
     * a negative value if first argument is less than second argument, zero if they're equal and a positive
     * value otherwise. If omitted, the elements are sorted in ascending order.
     * \`\`\`ts
     * [11,2,22,1].sort((a, b) => a - b)
     * \`\`\`
     */
    sort(compareFn?: (a: number, b: number) => number): this;

    /**
     * Gets a new Int32Array view of the ArrayBuffer store for this array, referencing the elements
     * at begin, inclusive, up to end, exclusive.
     * @param begin The index of the beginning of the array.
     * @param end The index of the end of the array.
     */
    subarray(begin?: number, end?: number): Int32Array<TArrayBuffer>;

    /**
     * Converts a number to a string by using the current locale.
     */
    toLocaleString(): string;

    /**
     * Returns a string representation of an array.
     */
    toString(): string;

    /** Returns the primitive value of the specified object. */
    valueOf(): this;

    [index: number]: number;
}
interface Int32ArrayConstructor {
    readonly prototype: Int32Array<ArrayBufferLike>;
    new (length: number): Int32Array<ArrayBuffer>;
    new (array: ArrayLike<number>): Int32Array<ArrayBuffer>;
    new <TArrayBuffer extends ArrayBufferLike = ArrayBuffer>(buffer: TArrayBuffer, byteOffset?: number, length?: number): Int32Array<TArrayBuffer>;
    new (buffer: ArrayBuffer, byteOffset?: number, length?: number): Int32Array<ArrayBuffer>;
    new (array: ArrayLike<number> | ArrayBuffer): Int32Array<ArrayBuffer>;

    /**
     * The size in bytes of each element in the array.
     */
    readonly BYTES_PER_ELEMENT: number;

    /**
     * Returns a new array from a set of elements.
     * @param items A set of elements to include in the new array object.
     */
    of(...items: number[]): Int32Array<ArrayBuffer>;

    /**
     * Creates an array from an array-like or iterable object.
     * @param arrayLike An array-like object to convert to an array.
     */
    from(arrayLike: ArrayLike<number>): Int32Array<ArrayBuffer>;

    /**
     * Creates an array from an array-like or iterable object.
     * @param arrayLike An array-like object to convert to an array.
     * @param mapfn A mapping function to call on every element of the array.
     * @param thisArg Value of 'this' used to invoke the mapfn.
     */
    from<T>(arrayLike: ArrayLike<T>, mapfn: (v: T, k: number) => number, thisArg?: any): Int32Array<ArrayBuffer>;
}
declare var Int32Array: Int32ArrayConstructor;

/**
 * A typed array of 32-bit unsigned integer values. The contents are initialized to 0. If the
 * requested number of bytes could not be allocated an exception is raised.
 */
interface Uint32Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
    /**
     * The size in bytes of each element in the array.
     */
    readonly BYTES_PER_ELEMENT: number;

    /**
     * The ArrayBuffer instance referenced by the array.
     */
    readonly buffer: TArrayBuffer;

    /**
     * The length in bytes of the array.
     */
    readonly byteLength: number;

    /**
     * The offset in bytes of the array.
     */
    readonly byteOffset: number;

    /**
     * Returns the this object after copying a section of the array identified by start and end
     * to the same array starting at position target
     * @param target If target is negative, it is treated as length+target where length is the
     * length of the array.
     * @param start If start is negative, it is treated as length+start. If end is negative, it
     * is treated as length+end.
     * @param end If not specified, length of the this object is used as its default value.
     */
    copyWithin(target: number, start: number, end?: number): this;

    /**
     * Determines whether all the members of an array satisfy the specified test.
     * @param predicate A function that accepts up to three arguments. The every method calls
     * the predicate function for each element in the array until the predicate returns a value
     * which is coercible to the Boolean value false, or until the end of the array.
     * @param thisArg An object to which the this keyword can refer in the predicate function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    every(predicate: (value: number, index: number, array: this) => unknown, thisArg?: any): boolean;

    /**
     * Changes all array elements from \`start\` to \`end\` index to a static \`value\` and returns the modified array
     * @param value value to fill array section with
     * @param start index to start filling the array at. If start is negative, it is treated as
     * length+start where length is the length of the array.
     * @param end index to stop filling the array at. If end is negative, it is treated as
     * length+end.
     */
    fill(value: number, start?: number, end?: number): this;

    /**
     * Returns the elements of an array that meet the condition specified in a callback function.
     * @param predicate A function that accepts up to three arguments. The filter method calls
     * the predicate function one time for each element in the array.
     * @param thisArg An object to which the this keyword can refer in the predicate function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    filter(predicate: (value: number, index: number, array: this) => any, thisArg?: any): Uint32Array<ArrayBuffer>;

    /**
     * Returns the value of the first element in the array where predicate is true, and undefined
     * otherwise.
     * @param predicate find calls predicate once for each element of the array, in ascending
     * order, until it finds one where predicate returns true. If such an element is found, find
     * immediately returns that element value. Otherwise, find returns undefined.
     * @param thisArg If provided, it will be used as the this value for each invocation of
     * predicate. If it is not provided, undefined is used instead.
     */
    find(predicate: (value: number, index: number, obj: this) => boolean, thisArg?: any): number | undefined;

    /**
     * Returns the index of the first element in the array where predicate is true, and -1
     * otherwise.
     * @param predicate find calls predicate once for each element of the array, in ascending
     * order, until it finds one where predicate returns true. If such an element is found,
     * findIndex immediately returns that element index. Otherwise, findIndex returns -1.
     * @param thisArg If provided, it will be used as the this value for each invocation of
     * predicate. If it is not provided, undefined is used instead.
     */
    findIndex(predicate: (value: number, index: number, obj: this) => boolean, thisArg?: any): number;

    /**
     * Performs the specified action for each element in an array.
     * @param callbackfn A function that accepts up to three arguments. forEach calls the
     * callbackfn function one time for each element in the array.
     * @param thisArg An object to which the this keyword can refer in the callbackfn function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    forEach(callbackfn: (value: number, index: number, array: this) => void, thisArg?: any): void;
    /**
     * Returns the index of the first occurrence of a value in an array.
     * @param searchElement The value to locate in the array.
     * @param fromIndex The array index at which to begin the search. If fromIndex is omitted, the
     * search starts at index 0.
     */
    indexOf(searchElement: number, fromIndex?: number): number;

    /**
     * Adds all the elements of an array separated by the specified separator string.
     * @param separator A string used to separate one element of an array from the next in the
     * resulting String. If omitted, the array elements are separated with a comma.
     */
    join(separator?: string): string;

    /**
     * Returns the index of the last occurrence of a value in an array.
     * @param searchElement The value to locate in the array.
     * @param fromIndex The array index at which to begin the search. If fromIndex is omitted, the
     * search starts at index 0.
     */
    lastIndexOf(searchElement: number, fromIndex?: number): number;

    /**
     * The length of the array.
     */
    readonly length: number;

    /**
     * Calls a defined callback function on each element of an array, and returns an array that
     * contains the results.
     * @param callbackfn A function that accepts up to three arguments. The map method calls the
     * callbackfn function one time for each element in the array.
     * @param thisArg An object to which the this keyword can refer in the callbackfn function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    map(callbackfn: (value: number, index: number, array: this) => number, thisArg?: any): Uint32Array<ArrayBuffer>;

    /**
     * Calls the specified callback function for all the elements in an array. The return value of
     * the callback function is the accumulated result, and is provided as an argument in the next
     * call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduce method calls the
     * callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start
     * the accumulation. The first call to the callbackfn function provides this value as an argument
     * instead of an array value.
     */
    reduce(callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: this) => number): number;
    reduce(callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: this) => number, initialValue: number): number;

    /**
     * Calls the specified callback function for all the elements in an array. The return value of
     * the callback function is the accumulated result, and is provided as an argument in the next
     * call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduce method calls the
     * callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start
     * the accumulation. The first call to the callbackfn function provides this value as an argument
     * instead of an array value.
     */
    reduce<U>(callbackfn: (previousValue: U, currentValue: number, currentIndex: number, array: this) => U, initialValue: U): U;

    /**
     * Calls the specified callback function for all the elements in an array, in descending order.
     * The return value of the callback function is the accumulated result, and is provided as an
     * argument in the next call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduceRight method calls
     * the callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start
     * the accumulation. The first call to the callbackfn function provides this value as an
     * argument instead of an array value.
     */
    reduceRight(callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: this) => number): number;
    reduceRight(callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: this) => number, initialValue: number): number;

    /**
     * Calls the specified callback function for all the elements in an array, in descending order.
     * The return value of the callback function is the accumulated result, and is provided as an
     * argument in the next call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduceRight method calls
     * the callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start
     * the accumulation. The first call to the callbackfn function provides this value as an argument
     * instead of an array value.
     */
    reduceRight<U>(callbackfn: (previousValue: U, currentValue: number, currentIndex: number, array: this) => U, initialValue: U): U;

    /**
     * Reverses the elements in an Array.
     */
    reverse(): this;

    /**
     * Sets a value or an array of values.
     * @param array A typed or untyped array of values to set.
     * @param offset The index in the current array at which the values are to be written.
     */
    set(array: ArrayLike<number>, offset?: number): void;

    /**
     * Returns a section of an array.
     * @param start The beginning of the specified portion of the array.
     * @param end The end of the specified portion of the array. This is exclusive of the element at the index 'end'.
     */
    slice(start?: number, end?: number): Uint32Array<ArrayBuffer>;

    /**
     * Determines whether the specified callback function returns true for any element of an array.
     * @param predicate A function that accepts up to three arguments. The some method calls
     * the predicate function for each element in the array until the predicate returns a value
     * which is coercible to the Boolean value true, or until the end of the array.
     * @param thisArg An object to which the this keyword can refer in the predicate function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    some(predicate: (value: number, index: number, array: this) => unknown, thisArg?: any): boolean;

    /**
     * Sorts an array.
     * @param compareFn Function used to determine the order of the elements. It is expected to return
     * a negative value if first argument is less than second argument, zero if they're equal and a positive
     * value otherwise. If omitted, the elements are sorted in ascending order.
     * \`\`\`ts
     * [11,2,22,1].sort((a, b) => a - b)
     * \`\`\`
     */
    sort(compareFn?: (a: number, b: number) => number): this;

    /**
     * Gets a new Uint32Array view of the ArrayBuffer store for this array, referencing the elements
     * at begin, inclusive, up to end, exclusive.
     * @param begin The index of the beginning of the array.
     * @param end The index of the end of the array.
     */
    subarray(begin?: number, end?: number): Uint32Array<TArrayBuffer>;

    /**
     * Converts a number to a string by using the current locale.
     */
    toLocaleString(): string;

    /**
     * Returns a string representation of an array.
     */
    toString(): string;

    /** Returns the primitive value of the specified object. */
    valueOf(): this;

    [index: number]: number;
}
interface Uint32ArrayConstructor {
    readonly prototype: Uint32Array<ArrayBufferLike>;
    new (length: number): Uint32Array<ArrayBuffer>;
    new (array: ArrayLike<number>): Uint32Array<ArrayBuffer>;
    new <TArrayBuffer extends ArrayBufferLike = ArrayBuffer>(buffer: TArrayBuffer, byteOffset?: number, length?: number): Uint32Array<TArrayBuffer>;
    new (buffer: ArrayBuffer, byteOffset?: number, length?: number): Uint32Array<ArrayBuffer>;
    new (array: ArrayLike<number> | ArrayBuffer): Uint32Array<ArrayBuffer>;

    /**
     * The size in bytes of each element in the array.
     */
    readonly BYTES_PER_ELEMENT: number;

    /**
     * Returns a new array from a set of elements.
     * @param items A set of elements to include in the new array object.
     */
    of(...items: number[]): Uint32Array<ArrayBuffer>;

    /**
     * Creates an array from an array-like or iterable object.
     * @param arrayLike An array-like object to convert to an array.
     */
    from(arrayLike: ArrayLike<number>): Uint32Array<ArrayBuffer>;

    /**
     * Creates an array from an array-like or iterable object.
     * @param arrayLike An array-like object to convert to an array.
     * @param mapfn A mapping function to call on every element of the array.
     * @param thisArg Value of 'this' used to invoke the mapfn.
     */
    from<T>(arrayLike: ArrayLike<T>, mapfn: (v: T, k: number) => number, thisArg?: any): Uint32Array<ArrayBuffer>;
}
declare var Uint32Array: Uint32ArrayConstructor;

/**
 * A typed array of 32-bit float values. The contents are initialized to 0. If the requested number
 * of bytes could not be allocated an exception is raised.
 */
interface Float32Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
    /**
     * The size in bytes of each element in the array.
     */
    readonly BYTES_PER_ELEMENT: number;

    /**
     * The ArrayBuffer instance referenced by the array.
     */
    readonly buffer: TArrayBuffer;

    /**
     * The length in bytes of the array.
     */
    readonly byteLength: number;

    /**
     * The offset in bytes of the array.
     */
    readonly byteOffset: number;

    /**
     * Returns the this object after copying a section of the array identified by start and end
     * to the same array starting at position target
     * @param target If target is negative, it is treated as length+target where length is the
     * length of the array.
     * @param start If start is negative, it is treated as length+start. If end is negative, it
     * is treated as length+end.
     * @param end If not specified, length of the this object is used as its default value.
     */
    copyWithin(target: number, start: number, end?: number): this;

    /**
     * Determines whether all the members of an array satisfy the specified test.
     * @param predicate A function that accepts up to three arguments. The every method calls
     * the predicate function for each element in the array until the predicate returns a value
     * which is coercible to the Boolean value false, or until the end of the array.
     * @param thisArg An object to which the this keyword can refer in the predicate function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    every(predicate: (value: number, index: number, array: this) => unknown, thisArg?: any): boolean;

    /**
     * Changes all array elements from \`start\` to \`end\` index to a static \`value\` and returns the modified array
     * @param value value to fill array section with
     * @param start index to start filling the array at. If start is negative, it is treated as
     * length+start where length is the length of the array.
     * @param end index to stop filling the array at. If end is negative, it is treated as
     * length+end.
     */
    fill(value: number, start?: number, end?: number): this;

    /**
     * Returns the elements of an array that meet the condition specified in a callback function.
     * @param predicate A function that accepts up to three arguments. The filter method calls
     * the predicate function one time for each element in the array.
     * @param thisArg An object to which the this keyword can refer in the predicate function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    filter(predicate: (value: number, index: number, array: this) => any, thisArg?: any): Float32Array<ArrayBuffer>;

    /**
     * Returns the value of the first element in the array where predicate is true, and undefined
     * otherwise.
     * @param predicate find calls predicate once for each element of the array, in ascending
     * order, until it finds one where predicate returns true. If such an element is found, find
     * immediately returns that element value. Otherwise, find returns undefined.
     * @param thisArg If provided, it will be used as the this value for each invocation of
     * predicate. If it is not provided, undefined is used instead.
     */
    find(predicate: (value: number, index: number, obj: this) => boolean, thisArg?: any): number | undefined;

    /**
     * Returns the index of the first element in the array where predicate is true, and -1
     * otherwise.
     * @param predicate find calls predicate once for each element of the array, in ascending
     * order, until it finds one where predicate returns true. If such an element is found,
     * findIndex immediately returns that element index. Otherwise, findIndex returns -1.
     * @param thisArg If provided, it will be used as the this value for each invocation of
     * predicate. If it is not provided, undefined is used instead.
     */
    findIndex(predicate: (value: number, index: number, obj: this) => boolean, thisArg?: any): number;

    /**
     * Performs the specified action for each element in an array.
     * @param callbackfn A function that accepts up to three arguments. forEach calls the
     * callbackfn function one time for each element in the array.
     * @param thisArg An object to which the this keyword can refer in the callbackfn function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    forEach(callbackfn: (value: number, index: number, array: this) => void, thisArg?: any): void;

    /**
     * Returns the index of the first occurrence of a value in an array.
     * @param searchElement The value to locate in the array.
     * @param fromIndex The array index at which to begin the search. If fromIndex is omitted, the
     * search starts at index 0.
     */
    indexOf(searchElement: number, fromIndex?: number): number;

    /**
     * Adds all the elements of an array separated by the specified separator string.
     * @param separator A string used to separate one element of an array from the next in the
     * resulting String. If omitted, the array elements are separated with a comma.
     */
    join(separator?: string): string;

    /**
     * Returns the index of the last occurrence of a value in an array.
     * @param searchElement The value to locate in the array.
     * @param fromIndex The array index at which to begin the search. If fromIndex is omitted, the
     * search starts at index 0.
     */
    lastIndexOf(searchElement: number, fromIndex?: number): number;

    /**
     * The length of the array.
     */
    readonly length: number;

    /**
     * Calls a defined callback function on each element of an array, and returns an array that
     * contains the results.
     * @param callbackfn A function that accepts up to three arguments. The map method calls the
     * callbackfn function one time for each element in the array.
     * @param thisArg An object to which the this keyword can refer in the callbackfn function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    map(callbackfn: (value: number, index: number, array: this) => number, thisArg?: any): Float32Array<ArrayBuffer>;

    /**
     * Calls the specified callback function for all the elements in an array. The return value of
     * the callback function is the accumulated result, and is provided as an argument in the next
     * call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduce method calls the
     * callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start
     * the accumulation. The first call to the callbackfn function provides this value as an argument
     * instead of an array value.
     */
    reduce(callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: this) => number): number;
    reduce(callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: this) => number, initialValue: number): number;

    /**
     * Calls the specified callback function for all the elements in an array. The return value of
     * the callback function is the accumulated result, and is provided as an argument in the next
     * call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduce method calls the
     * callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start
     * the accumulation. The first call to the callbackfn function provides this value as an argument
     * instead of an array value.
     */
    reduce<U>(callbackfn: (previousValue: U, currentValue: number, currentIndex: number, array: this) => U, initialValue: U): U;

    /**
     * Calls the specified callback function for all the elements in an array, in descending order.
     * The return value of the callback function is the accumulated result, and is provided as an
     * argument in the next call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduceRight method calls
     * the callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start
     * the accumulation. The first call to the callbackfn function provides this value as an
     * argument instead of an array value.
     */
    reduceRight(callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: this) => number): number;
    reduceRight(callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: this) => number, initialValue: number): number;

    /**
     * Calls the specified callback function for all the elements in an array, in descending order.
     * The return value of the callback function is the accumulated result, and is provided as an
     * argument in the next call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduceRight method calls
     * the callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start
     * the accumulation. The first call to the callbackfn function provides this value as an argument
     * instead of an array value.
     */
    reduceRight<U>(callbackfn: (previousValue: U, currentValue: number, currentIndex: number, array: this) => U, initialValue: U): U;

    /**
     * Reverses the elements in an Array.
     */
    reverse(): this;

    /**
     * Sets a value or an array of values.
     * @param array A typed or untyped array of values to set.
     * @param offset The index in the current array at which the values are to be written.
     */
    set(array: ArrayLike<number>, offset?: number): void;

    /**
     * Returns a section of an array.
     * @param start The beginning of the specified portion of the array.
     * @param end The end of the specified portion of the array. This is exclusive of the element at the index 'end'.
     */
    slice(start?: number, end?: number): Float32Array<ArrayBuffer>;

    /**
     * Determines whether the specified callback function returns true for any element of an array.
     * @param predicate A function that accepts up to three arguments. The some method calls
     * the predicate function for each element in the array until the predicate returns a value
     * which is coercible to the Boolean value true, or until the end of the array.
     * @param thisArg An object to which the this keyword can refer in the predicate function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    some(predicate: (value: number, index: number, array: this) => unknown, thisArg?: any): boolean;

    /**
     * Sorts an array.
     * @param compareFn Function used to determine the order of the elements. It is expected to return
     * a negative value if first argument is less than second argument, zero if they're equal and a positive
     * value otherwise. If omitted, the elements are sorted in ascending order.
     * \`\`\`ts
     * [11,2,22,1].sort((a, b) => a - b)
     * \`\`\`
     */
    sort(compareFn?: (a: number, b: number) => number): this;

    /**
     * Gets a new Float32Array view of the ArrayBuffer store for this array, referencing the elements
     * at begin, inclusive, up to end, exclusive.
     * @param begin The index of the beginning of the array.
     * @param end The index of the end of the array.
     */
    subarray(begin?: number, end?: number): Float32Array<TArrayBuffer>;

    /**
     * Converts a number to a string by using the current locale.
     */
    toLocaleString(): string;

    /**
     * Returns a string representation of an array.
     */
    toString(): string;

    /** Returns the primitive value of the specified object. */
    valueOf(): this;

    [index: number]: number;
}
interface Float32ArrayConstructor {
    readonly prototype: Float32Array<ArrayBufferLike>;
    new (length: number): Float32Array<ArrayBuffer>;
    new (array: ArrayLike<number>): Float32Array<ArrayBuffer>;
    new <TArrayBuffer extends ArrayBufferLike = ArrayBuffer>(buffer: TArrayBuffer, byteOffset?: number, length?: number): Float32Array<TArrayBuffer>;
    new (buffer: ArrayBuffer, byteOffset?: number, length?: number): Float32Array<ArrayBuffer>;
    new (array: ArrayLike<number> | ArrayBuffer): Float32Array<ArrayBuffer>;

    /**
     * The size in bytes of each element in the array.
     */
    readonly BYTES_PER_ELEMENT: number;

    /**
     * Returns a new array from a set of elements.
     * @param items A set of elements to include in the new array object.
     */
    of(...items: number[]): Float32Array<ArrayBuffer>;

    /**
     * Creates an array from an array-like or iterable object.
     * @param arrayLike An array-like object to convert to an array.
     */
    from(arrayLike: ArrayLike<number>): Float32Array<ArrayBuffer>;

    /**
     * Creates an array from an array-like or iterable object.
     * @param arrayLike An array-like object to convert to an array.
     * @param mapfn A mapping function to call on every element of the array.
     * @param thisArg Value of 'this' used to invoke the mapfn.
     */
    from<T>(arrayLike: ArrayLike<T>, mapfn: (v: T, k: number) => number, thisArg?: any): Float32Array<ArrayBuffer>;
}
declare var Float32Array: Float32ArrayConstructor;

/**
 * A typed array of 64-bit float values. The contents are initialized to 0. If the requested
 * number of bytes could not be allocated an exception is raised.
 */
interface Float64Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
    /**
     * The size in bytes of each element in the array.
     */
    readonly BYTES_PER_ELEMENT: number;

    /**
     * The ArrayBuffer instance referenced by the array.
     */
    readonly buffer: TArrayBuffer;

    /**
     * The length in bytes of the array.
     */
    readonly byteLength: number;

    /**
     * The offset in bytes of the array.
     */
    readonly byteOffset: number;

    /**
     * Returns the this object after copying a section of the array identified by start and end
     * to the same array starting at position target
     * @param target If target is negative, it is treated as length+target where length is the
     * length of the array.
     * @param start If start is negative, it is treated as length+start. If end is negative, it
     * is treated as length+end.
     * @param end If not specified, length of the this object is used as its default value.
     */
    copyWithin(target: number, start: number, end?: number): this;

    /**
     * Determines whether all the members of an array satisfy the specified test.
     * @param predicate A function that accepts up to three arguments. The every method calls
     * the predicate function for each element in the array until the predicate returns a value
     * which is coercible to the Boolean value false, or until the end of the array.
     * @param thisArg An object to which the this keyword can refer in the predicate function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    every(predicate: (value: number, index: number, array: this) => unknown, thisArg?: any): boolean;

    /**
     * Changes all array elements from \`start\` to \`end\` index to a static \`value\` and returns the modified array
     * @param value value to fill array section with
     * @param start index to start filling the array at. If start is negative, it is treated as
     * length+start where length is the length of the array.
     * @param end index to stop filling the array at. If end is negative, it is treated as
     * length+end.
     */
    fill(value: number, start?: number, end?: number): this;

    /**
     * Returns the elements of an array that meet the condition specified in a callback function.
     * @param predicate A function that accepts up to three arguments. The filter method calls
     * the predicate function one time for each element in the array.
     * @param thisArg An object to which the this keyword can refer in the predicate function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    filter(predicate: (value: number, index: number, array: this) => any, thisArg?: any): Float64Array<ArrayBuffer>;

    /**
     * Returns the value of the first element in the array where predicate is true, and undefined
     * otherwise.
     * @param predicate find calls predicate once for each element of the array, in ascending
     * order, until it finds one where predicate returns true. If such an element is found, find
     * immediately returns that element value. Otherwise, find returns undefined.
     * @param thisArg If provided, it will be used as the this value for each invocation of
     * predicate. If it is not provided, undefined is used instead.
     */
    find(predicate: (value: number, index: number, obj: this) => boolean, thisArg?: any): number | undefined;

    /**
     * Returns the index of the first element in the array where predicate is true, and -1
     * otherwise.
     * @param predicate find calls predicate once for each element of the array, in ascending
     * order, until it finds one where predicate returns true. If such an element is found,
     * findIndex immediately returns that element index. Otherwise, findIndex returns -1.
     * @param thisArg If provided, it will be used as the this value for each invocation of
     * predicate. If it is not provided, undefined is used instead.
     */
    findIndex(predicate: (value: number, index: number, obj: this) => boolean, thisArg?: any): number;

    /**
     * Performs the specified action for each element in an array.
     * @param callbackfn A function that accepts up to three arguments. forEach calls the
     * callbackfn function one time for each element in the array.
     * @param thisArg An object to which the this keyword can refer in the callbackfn function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    forEach(callbackfn: (value: number, index: number, array: this) => void, thisArg?: any): void;

    /**
     * Returns the index of the first occurrence of a value in an array.
     * @param searchElement The value to locate in the array.
     * @param fromIndex The array index at which to begin the search. If fromIndex is omitted, the
     * search starts at index 0.
     */
    indexOf(searchElement: number, fromIndex?: number): number;

    /**
     * Adds all the elements of an array separated by the specified separator string.
     * @param separator A string used to separate one element of an array from the next in the
     * resulting String. If omitted, the array elements are separated with a comma.
     */
    join(separator?: string): string;

    /**
     * Returns the index of the last occurrence of a value in an array.
     * @param searchElement The value to locate in the array.
     * @param fromIndex The array index at which to begin the search. If fromIndex is omitted, the
     * search starts at index 0.
     */
    lastIndexOf(searchElement: number, fromIndex?: number): number;

    /**
     * The length of the array.
     */
    readonly length: number;

    /**
     * Calls a defined callback function on each element of an array, and returns an array that
     * contains the results.
     * @param callbackfn A function that accepts up to three arguments. The map method calls the
     * callbackfn function one time for each element in the array.
     * @param thisArg An object to which the this keyword can refer in the callbackfn function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    map(callbackfn: (value: number, index: number, array: this) => number, thisArg?: any): Float64Array<ArrayBuffer>;

    /**
     * Calls the specified callback function for all the elements in an array. The return value of
     * the callback function is the accumulated result, and is provided as an argument in the next
     * call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduce method calls the
     * callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start
     * the accumulation. The first call to the callbackfn function provides this value as an argument
     * instead of an array value.
     */
    reduce(callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: this) => number): number;
    reduce(callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: this) => number, initialValue: number): number;

    /**
     * Calls the specified callback function for all the elements in an array. The return value of
     * the callback function is the accumulated result, and is provided as an argument in the next
     * call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduce method calls the
     * callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start
     * the accumulation. The first call to the callbackfn function provides this value as an argument
     * instead of an array value.
     */
    reduce<U>(callbackfn: (previousValue: U, currentValue: number, currentIndex: number, array: this) => U, initialValue: U): U;

    /**
     * Calls the specified callback function for all the elements in an array, in descending order.
     * The return value of the callback function is the accumulated result, and is provided as an
     * argument in the next call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduceRight method calls
     * the callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start
     * the accumulation. The first call to the callbackfn function provides this value as an
     * argument instead of an array value.
     */
    reduceRight(callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: this) => number): number;
    reduceRight(callbackfn: (previousValue: number, currentValue: number, currentIndex: number, array: this) => number, initialValue: number): number;

    /**
     * Calls the specified callback function for all the elements in an array, in descending order.
     * The return value of the callback function is the accumulated result, and is provided as an
     * argument in the next call to the callback function.
     * @param callbackfn A function that accepts up to four arguments. The reduceRight method calls
     * the callbackfn function one time for each element in the array.
     * @param initialValue If initialValue is specified, it is used as the initial value to start
     * the accumulation. The first call to the callbackfn function provides this value as an argument
     * instead of an array value.
     */
    reduceRight<U>(callbackfn: (previousValue: U, currentValue: number, currentIndex: number, array: this) => U, initialValue: U): U;

    /**
     * Reverses the elements in an Array.
     */
    reverse(): this;

    /**
     * Sets a value or an array of values.
     * @param array A typed or untyped array of values to set.
     * @param offset The index in the current array at which the values are to be written.
     */
    set(array: ArrayLike<number>, offset?: number): void;

    /**
     * Returns a section of an array.
     * @param start The beginning of the specified portion of the array.
     * @param end The end of the specified portion of the array. This is exclusive of the element at the index 'end'.
     */
    slice(start?: number, end?: number): Float64Array<ArrayBuffer>;

    /**
     * Determines whether the specified callback function returns true for any element of an array.
     * @param predicate A function that accepts up to three arguments. The some method calls
     * the predicate function for each element in the array until the predicate returns a value
     * which is coercible to the Boolean value true, or until the end of the array.
     * @param thisArg An object to which the this keyword can refer in the predicate function.
     * If thisArg is omitted, undefined is used as the this value.
     */
    some(predicate: (value: number, index: number, array: this) => unknown, thisArg?: any): boolean;

    /**
     * Sorts an array.
     * @param compareFn Function used to determine the order of the elements. It is expected to return
     * a negative value if first argument is less than second argument, zero if they're equal and a positive
     * value otherwise. If omitted, the elements are sorted in ascending order.
     * \`\`\`ts
     * [11,2,22,1].sort((a, b) => a - b)
     * \`\`\`
     */
    sort(compareFn?: (a: number, b: number) => number): this;

    /**
     * Gets a new Float64Array view of the ArrayBuffer store for this array, referencing the elements
     * at begin, inclusive, up to end, exclusive.
     * @param begin The index of the beginning of the array.
     * @param end The index of the end of the array.
     */
    subarray(begin?: number, end?: number): Float64Array<TArrayBuffer>;

    /**
     * Converts a number to a string by using the current locale.
     */
    toLocaleString(): string;

    /**
     * Returns a string representation of an array.
     */
    toString(): string;

    /** Returns the primitive value of the specified object. */
    valueOf(): this;

    [index: number]: number;
}
interface Float64ArrayConstructor {
    readonly prototype: Float64Array<ArrayBufferLike>;
    new (length: number): Float64Array<ArrayBuffer>;
    new (array: ArrayLike<number>): Float64Array<ArrayBuffer>;
    new <TArrayBuffer extends ArrayBufferLike = ArrayBuffer>(buffer: TArrayBuffer, byteOffset?: number, length?: number): Float64Array<TArrayBuffer>;
    new (buffer: ArrayBuffer, byteOffset?: number, length?: number): Float64Array<ArrayBuffer>;
    new (array: ArrayLike<number> | ArrayBuffer): Float64Array<ArrayBuffer>;

    /**
     * The size in bytes of each element in the array.
     */
    readonly BYTES_PER_ELEMENT: number;

    /**
     * Returns a new array from a set of elements.
     * @param items A set of elements to include in the new array object.
     */
    of(...items: number[]): Float64Array<ArrayBuffer>;

    /**
     * Creates an array from an array-like or iterable object.
     * @param arrayLike An array-like object to convert to an array.
     */
    from(arrayLike: ArrayLike<number>): Float64Array<ArrayBuffer>;

    /**
     * Creates an array from an array-like or iterable object.
     * @param arrayLike An array-like object to convert to an array.
     * @param mapfn A mapping function to call on every element of the array.
     * @param thisArg Value of 'this' used to invoke the mapfn.
     */
    from<T>(arrayLike: ArrayLike<T>, mapfn: (v: T, k: number) => number, thisArg?: any): Float64Array<ArrayBuffer>;
}
declare var Float64Array: Float64ArrayConstructor;

/////////////////////////////
/// ECMAScript Internationalization API
/////////////////////////////

declare namespace Intl {
    interface CollatorOptions {
        usage?: "sort" | "search" | undefined;
        localeMatcher?: "lookup" | "best fit" | undefined;
        numeric?: boolean | undefined;
        caseFirst?: "upper" | "lower" | "false" | undefined;
        sensitivity?: "base" | "accent" | "case" | "variant" | undefined;
        collation?: "big5han" | "compat" | "dict" | "direct" | "ducet" | "emoji" | "eor" | "gb2312" | "phonebk" | "phonetic" | "pinyin" | "reformed" | "searchjl" | "stroke" | "trad" | "unihan" | "zhuyin" | undefined;
        ignorePunctuation?: boolean | undefined;
    }

    interface ResolvedCollatorOptions {
        locale: string;
        usage: string;
        sensitivity: string;
        ignorePunctuation: boolean;
        collation: string;
        caseFirst: string;
        numeric: boolean;
    }

    interface Collator {
        compare(x: string, y: string): number;
        resolvedOptions(): ResolvedCollatorOptions;
    }

    interface CollatorConstructor {
        new (locales?: string | string[], options?: CollatorOptions): Collator;
        (locales?: string | string[], options?: CollatorOptions): Collator;
        supportedLocalesOf(locales: string | string[], options?: CollatorOptions): string[];
    }

    var Collator: CollatorConstructor;

    interface NumberFormatOptionsStyleRegistry {
        decimal: never;
        percent: never;
        currency: never;
    }

    type NumberFormatOptionsStyle = keyof NumberFormatOptionsStyleRegistry;

    interface NumberFormatOptionsCurrencyDisplayRegistry {
        code: never;
        symbol: never;
        name: never;
    }

    type NumberFormatOptionsCurrencyDisplay = keyof NumberFormatOptionsCurrencyDisplayRegistry;

    interface NumberFormatOptionsUseGroupingRegistry {}

    type NumberFormatOptionsUseGrouping = {} extends NumberFormatOptionsUseGroupingRegistry ? boolean : keyof NumberFormatOptionsUseGroupingRegistry | "true" | "false" | boolean;
    type ResolvedNumberFormatOptionsUseGrouping = {} extends NumberFormatOptionsUseGroupingRegistry ? boolean : keyof NumberFormatOptionsUseGroupingRegistry | false;

    interface NumberFormatOptions {
        localeMatcher?: "lookup" | "best fit" | undefined;
        style?: NumberFormatOptionsStyle | undefined;
        currency?: string | undefined;
        currencyDisplay?: NumberFormatOptionsCurrencyDisplay | undefined;
        useGrouping?: NumberFormatOptionsUseGrouping | undefined;
        minimumIntegerDigits?: number | undefined;
        minimumFractionDigits?: number | undefined;
        maximumFractionDigits?: number | undefined;
        minimumSignificantDigits?: number | undefined;
        maximumSignificantDigits?: number | undefined;
    }

    interface ResolvedNumberFormatOptions {
        locale: string;
        numberingSystem: string;
        style: NumberFormatOptionsStyle;
        currency?: string;
        currencyDisplay?: NumberFormatOptionsCurrencyDisplay;
        minimumIntegerDigits: number;
        minimumFractionDigits?: number;
        maximumFractionDigits?: number;
        minimumSignificantDigits?: number;
        maximumSignificantDigits?: number;
        useGrouping: ResolvedNumberFormatOptionsUseGrouping;
    }

    interface NumberFormat {
        format(value: number): string;
        resolvedOptions(): ResolvedNumberFormatOptions;
    }

    interface NumberFormatConstructor {
        new (locales?: string | string[], options?: NumberFormatOptions): NumberFormat;
        (locales?: string | string[], options?: NumberFormatOptions): NumberFormat;
        supportedLocalesOf(locales: string | string[], options?: NumberFormatOptions): string[];
        readonly prototype: NumberFormat;
    }

    var NumberFormat: NumberFormatConstructor;

    interface DateTimeFormatOptions {
        localeMatcher?: "best fit" | "lookup" | undefined;
        weekday?: "long" | "short" | "narrow" | undefined;
        era?: "long" | "short" | "narrow" | undefined;
        year?: "numeric" | "2-digit" | undefined;
        month?: "numeric" | "2-digit" | "long" | "short" | "narrow" | undefined;
        day?: "numeric" | "2-digit" | undefined;
        hour?: "numeric" | "2-digit" | undefined;
        minute?: "numeric" | "2-digit" | undefined;
        second?: "numeric" | "2-digit" | undefined;
        timeZoneName?: "short" | "long" | "shortOffset" | "longOffset" | "shortGeneric" | "longGeneric" | undefined;
        formatMatcher?: "best fit" | "basic" | undefined;
        hour12?: boolean | undefined;
        timeZone?: string | undefined;
    }

    interface ResolvedDateTimeFormatOptions {
        locale: string;
        calendar: string;
        numberingSystem: string;
        timeZone: string;
        hour12?: boolean;
        weekday?: string;
        era?: string;
        year?: string;
        month?: string;
        day?: string;
        hour?: string;
        minute?: string;
        second?: string;
        timeZoneName?: string;
    }

    interface DateTimeFormat {
        format(date?: Date | number): string;
        resolvedOptions(): ResolvedDateTimeFormatOptions;
    }

    interface DateTimeFormatConstructor {
        new (locales?: string | string[], options?: DateTimeFormatOptions): DateTimeFormat;
        (locales?: string | string[], options?: DateTimeFormatOptions): DateTimeFormat;
        supportedLocalesOf(locales: string | string[], options?: DateTimeFormatOptions): string[];
        readonly prototype: DateTimeFormat;
    }

    var DateTimeFormat: DateTimeFormatConstructor;
}

interface String {
    /**
     * Determines whether two strings are equivalent in the current or specified locale.
     * @param that String to compare to target string
     * @param locales A locale string or array of locale strings that contain one or more language or locale tags. If you include more than one locale string, list them in descending order of priority so that the first entry is the preferred locale. If you omit this parameter, the default locale of the JavaScript runtime is used. This parameter must conform to BCP 47 standards; see the Intl.Collator object for details.
     * @param options An object that contains one or more properties that specify comparison options. see the Intl.Collator object for details.
     */
    localeCompare(that: string, locales?: string | string[], options?: Intl.CollatorOptions): number;
}

interface Number {
    /**
     * Converts a number to a string by using the current or specified locale.
     * @param locales A locale string or array of locale strings that contain one or more language or locale tags. If you include more than one locale string, list them in descending order of priority so that the first entry is the preferred locale. If you omit this parameter, the default locale of the JavaScript runtime is used.
     * @param options An object that contains one or more properties that specify comparison options.
     */
    toLocaleString(locales?: string | string[], options?: Intl.NumberFormatOptions): string;
}

interface Date {
    /**
     * Converts a date and time to a string by using the current or specified locale.
     * @param locales A locale string or array of locale strings that contain one or more language or locale tags. If you include more than one locale string, list them in descending order of priority so that the first entry is the preferred locale. If you omit this parameter, the default locale of the JavaScript runtime is used.
     * @param options An object that contains one or more properties that specify comparison options.
     */
    toLocaleString(locales?: string | string[], options?: Intl.DateTimeFormatOptions): string;
    /**
     * Converts a date to a string by using the current or specified locale.
     * @param locales A locale string or array of locale strings that contain one or more language or locale tags. If you include more than one locale string, list them in descending order of priority so that the first entry is the preferred locale. If you omit this parameter, the default locale of the JavaScript runtime is used.
     * @param options An object that contains one or more properties that specify comparison options.
     */
    toLocaleDateString(locales?: string | string[], options?: Intl.DateTimeFormatOptions): string;

    /**
     * Converts a time to a string by using the current or specified locale.
     * @param locales A locale string or array of locale strings that contain one or more language or locale tags. If you include more than one locale string, list them in descending order of priority so that the first entry is the preferred locale. If you omit this parameter, the default locale of the JavaScript runtime is used.
     * @param options An object that contains one or more properties that specify comparison options.
     */
    toLocaleTimeString(locales?: string | string[], options?: Intl.DateTimeFormatOptions): string;
}
`,ur=`/input.ts`,dr=e=>{let t=new Set,n=/export\s+(?:type|interface)\s+([A-Za-z_$][\w$]*)/g,r=/export\s*\{([^}]+)\}/g,i=n.exec(e);for(;i;)t.add(i[1]),i=n.exec(e);for(i=r.exec(e);i;)i[1].split(`,`).map(e=>e.trim()).filter(Boolean).forEach(e=>{let n=e.replace(/^type\s+/,``).split(/\s+as\s+/)[0].trim();/^[A-Za-z_$][\w$]*$/.test(n)&&t.add(n)}),i=r.exec(e);return[...t]},fr=(e,t)=>cr({type:t,files:{[ur]:e},rootNames:[ur],compilerOptions:{target:Z.ScriptTarget.ES5,module:Z.ModuleKind.ESNext,strictNullChecks:!0},lib:{"lib.es5.d.ts":lr},skipTypeCheck:!0}).createSchema(t),$=r(),pr=`export interface Product {
  id: number;
  name: string;
  price: number;
  tags: string[];
  inStock?: boolean;
}

export type ProductList = Product[];

export interface CartItem {
  product: Product;
  quantity: number;
}`;function mr(){let[e,t]=(0,Q.useState)(pr),[n,r]=(0,Q.useState)(`Product`),[u,d]=(0,Q.useState)(!1),[f,p]=(0,Q.useState)(``),[m,h]=(0,Q.useState)(``),g=(0,Q.useMemo)(()=>dr(e),[e]);(0,Q.useEffect)(()=>{!u&&g.length>0&&!g.includes(n)&&r(g[0])},[g,u,n]),(0,Q.useEffect)(()=>{let t=setTimeout(()=>{if(!e.trim())p(``),h(``);else if(!u&&g.length===0)p(``),h(`No exported interface or type alias found in the source.`);else try{if(u){let t={};for(let n of g)t[n]=fr(e,n);let n=JSON.stringify({$schema:`http://json-schema.org/draft-07/schema#`,definitions:t},null,2);p(n),h(``);return}let t=fr(e,n);p(JSON.stringify(t,null,2)),h(``)}catch(e){p(``),h(e instanceof Error?e.message:`Failed to convert TypeScript to JSON Schema.`)}},300);return()=>{clearTimeout(t)}},[e,n,u,g]);let _=g.map(e=>({value:e,label:e}));return(0,$.jsxs)(c,{children:[(0,$.jsxs)(s,{children:[(0,$.jsx)(i,{name:`typescript-to-json-schema-input`,label:`TypeScript Input`,value:e,onChange:e=>t(e.target.value),language:`typescript`,rows:16,sample:pr,showClearButton:!0}),(0,$.jsxs)(`div`,{className:`mt-4 space-y-4`,children:[(0,$.jsx)(a,{id:`include-all-types`,label:`Generate schema for all exported types`,checked:u,onChange:e=>d(e.target.checked)}),!u&&(0,$.jsx)(o,{label:`Target Type`,value:n,onChange:e=>r(e.target.value),options:_.length>0?_:[{value:``,label:`No exported types found`}],disabled:_.length===0})]})]}),(0,$.jsxs)(l,{children:[m?(0,$.jsx)(`div`,{className:`p-4 mb-4 text-sm text-red-700 bg-red-50 rounded-lg`,children:m}):(0,$.jsxs)(`div`,{className:`p-4 bg-blue-50 rounded-lg text-center mb-4`,children:[(0,$.jsx)(`p`,{className:`text-sm text-gray-600 mb-1`,children:`JSON Schema`}),(0,$.jsx)(`p`,{className:`text-3xl font-bold text-primary-600`,children:u?`${g.length} type${g.length===1?``:`s`}`:n||`---`}),(0,$.jsx)(`p`,{className:`text-xs text-gray-500 mt-1`,children:u?`Combined definitions object`:`Draft-07 compatible schema`})]}),(0,$.jsx)(i,{name:`typescript-to-json-schema-output`,label:`JSON Schema Output`,value:f,readOnly:!0,language:`json`,rows:16,showCopyButton:!0,showDownloadButton:!0})]})]})}u(mr);