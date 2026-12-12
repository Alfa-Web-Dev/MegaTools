import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./react-toastify.esm-DkPqw72L.js";import{t as i}from"./Textarea-D63d2z2u.js";import{t as a}from"./Checkbox-DdoanHl1.js";import{t as o}from"./Button-DIFakc1b.js";import{n as s,r as c,t as l}from"./Right-BAFGYpFE.js";import{t as u}from"./RenderTool-CqGg35qI.js";var d=e(t(),1);function f(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e}function p(e,t){return Array(t+1).join(e)}function m(e){return e.replace(/^\n*/,``)}function h(e){for(var t=e.length;t>0&&e[t-1]===`
`;)t--;return e.substring(0,t)}function g(e){return h(m(e))}var ee=`ADDRESS.ARTICLE.ASIDE.AUDIO.BLOCKQUOTE.BODY.CANVAS.CENTER.DD.DIR.DIV.DL.DT.FIELDSET.FIGCAPTION.FIGURE.FOOTER.FORM.FRAMESET.H1.H2.H3.H4.H5.H6.HEADER.HGROUP.HR.HTML.ISINDEX.LI.MAIN.MENU.NAV.NOFRAMES.NOSCRIPT.OL.OUTPUT.P.PRE.SECTION.TABLE.TBODY.TD.TFOOT.TH.THEAD.TR.UL`.split(`.`);function _(e){return C(e,ee)}var v=[`AREA`,`BASE`,`BR`,`COL`,`COMMAND`,`EMBED`,`HR`,`IMG`,`INPUT`,`KEYGEN`,`LINK`,`META`,`PARAM`,`SOURCE`,`TRACK`,`WBR`];function y(e){return C(e,v)}function te(e){return w(e,v)}var b=[`A`,`TABLE`,`THEAD`,`TBODY`,`TFOOT`,`TH`,`TD`,`IFRAME`,`SCRIPT`,`AUDIO`,`VIDEO`];function x(e){return C(e,b)}function S(e){return w(e,b)}function C(e,t){return t.indexOf(e.nodeName)>=0}function w(e,t){return e.getElementsByTagName&&t.some(function(t){return e.getElementsByTagName(t).length})}var ne=[[/\\/g,`\\\\`],[/\*/g,`\\*`],[/^-/g,`\\-`],[/^\+ /g,`\\+ `],[/^(=+)/g,`\\$1`],[/^(#{1,6}) /g,`\\$1 `],[/`/g,"\\`"],[/^~~~/g,`\\~~~`],[/\[/g,`\\[`],[/\]/g,`\\]`],[/^>/g,`\\>`],[/_/g,`\\_`],[/^(\d+)\. /g,`$1\\. `]];function T(e){return ne.reduce(function(e,t){return e.replace(t[0],t[1])},e)}var E={};E.paragraph={filter:`p`,replacement:function(e){return`

`+e+`

`}},E.lineBreak={filter:`br`,replacement:function(e,t,n){return n.br+`
`}},E.heading={filter:[`h1`,`h2`,`h3`,`h4`,`h5`,`h6`],replacement:function(e,t,n){var r=Number(t.nodeName.charAt(1));if(n.headingStyle===`setext`&&r<3){var i=p(r===1?`=`:`-`,e.length);return`

`+e+`
`+i+`

`}return`

`+p(`#`,r)+` `+e+`

`}},E.blockquote={filter:`blockquote`,replacement:function(e){return e=g(e).replace(/^/gm,`> `),`

`+e+`

`}},E.list={filter:[`ul`,`ol`],replacement:function(e,t){var n=t.parentNode;return n.nodeName===`LI`&&n.lastElementChild===t?`
`+e:`

`+e+`

`}},E.listItem={filter:`li`,replacement:function(e,t,n){var r=n.bulletListMarker+`   `,i=t.parentNode;if(i.nodeName===`OL`){var a=i.getAttribute(`start`),o=Array.prototype.indexOf.call(i.children,t);r=(a?Number(a)+o:o+1)+`.  `}var s=/\n$/.test(e);return e=g(e)+(s?`
`:``),e=e.replace(/\n/gm,`
`+` `.repeat(r.length)),r+e+(t.nextSibling?`
`:``)}},E.indentedCodeBlock={filter:function(e,t){return t.codeBlockStyle===`indented`&&e.nodeName===`PRE`&&e.firstChild&&e.firstChild.nodeName===`CODE`},replacement:function(e,t,n){return`

    `+t.firstChild.textContent.replace(/\n/g,`
    `)+`

`}},E.fencedCodeBlock={filter:function(e,t){return t.codeBlockStyle===`fenced`&&e.nodeName===`PRE`&&e.firstChild&&e.firstChild.nodeName===`CODE`},replacement:function(e,t,n){for(var r=((t.firstChild.getAttribute(`class`)||``).match(/language-(\S+)/)||[null,``])[1],i=t.firstChild.textContent,a=n.fence.charAt(0),o=3,s=RegExp(`^`+a+`{3,}`,`gm`),c;c=s.exec(i);)c[0].length>=o&&(o=c[0].length+1);var l=p(a,o);return`

`+l+r+`
`+i.replace(/\n$/,``)+`
`+l+`

`}},E.horizontalRule={filter:`hr`,replacement:function(e,t,n){return`

`+n.hr+`

`}},E.inlineLink={filter:function(e,t){return t.linkStyle===`inlined`&&e.nodeName===`A`&&e.getAttribute(`href`)},replacement:function(e,t){var n=O(t.getAttribute(`href`)),r=k(D(t.getAttribute(`title`))),i=r?` "`+r+`"`:``;return`[`+e+`](`+n+i+`)`}},E.referenceLink={filter:function(e,t){return t.linkStyle===`referenced`&&e.nodeName===`A`&&e.getAttribute(`href`)},replacement:function(e,t,n){var r=O(t.getAttribute(`href`)),i=D(t.getAttribute(`title`));i&&=` "`+k(i)+`"`;var a,o;switch(n.linkReferenceStyle){case`collapsed`:a=`[`+e+`][]`,o=`[`+e+`]: `+r+i;break;case`shortcut`:a=`[`+e+`]`,o=`[`+e+`]: `+r+i;break;default:var s=this.references.length+1;a=`[`+e+`][`+s+`]`,o=`[`+s+`]: `+r+i}return this.references.push(o),a},references:[],append:function(e){var t=``;return this.references.length&&(t=`

`+this.references.join(`
`)+`

`,this.references=[]),t}},E.emphasis={filter:[`em`,`i`],replacement:function(e,t,n){return e.trim()?n.emDelimiter+e+n.emDelimiter:``}},E.strong={filter:[`strong`,`b`],replacement:function(e,t,n){return e.trim()?n.strongDelimiter+e+n.strongDelimiter:``}},E.code={filter:function(e){var t=e.previousSibling||e.nextSibling,n=e.parentNode.nodeName===`PRE`&&!t;return e.nodeName===`CODE`&&!n},replacement:function(e){if(!e)return``;e=e.replace(/\r?\n|\r/g,` `);for(var t=/^`|^ .*?[^ ].* $|`$/.test(e)?` `:``,n="`",r=e.match(/`+/gm)||[];r.indexOf(n)!==-1;)n+="`";return n+t+e+t+n}},E.image={filter:`img`,replacement:function(e,t){var n=T(D(t.getAttribute(`alt`))),r=O(t.getAttribute(`src`)||``),i=D(t.getAttribute(`title`)),a=i?` "`+k(i)+`"`:``;return r?`![`+n+`](`+r+a+`)`:``}};function D(e){return e?e.replace(/(\n+\s*)+/g,`
`):``}function O(e){var t=e.replace(/([<>()])/g,`\\$1`);return t.indexOf(` `)>=0?`<`+t+`>`:t}function k(e){return e.replace(/"/g,`\\"`)}function A(e){for(var t in this.options=e,this._keep=[],this._remove=[],this.blankRule={replacement:e.blankReplacement},this.keepReplacement=e.keepReplacement,this.defaultRule={replacement:e.defaultReplacement},this.array=[],e.rules)this.array.push(e.rules[t])}A.prototype={add:function(e,t){this.array.unshift(t)},keep:function(e){this._keep.unshift({filter:e,replacement:this.keepReplacement})},remove:function(e){this._remove.unshift({filter:e,replacement:function(){return``}})},forNode:function(e){if(e.isBlank)return this.blankRule;var t;return(t=j(this.array,e,this.options))||(t=j(this._keep,e,this.options))||(t=j(this._remove,e,this.options))?t:this.defaultRule},forEach:function(e){for(var t=0;t<this.array.length;t++)e(this.array[t],t)}};function j(e,t,n){for(var r=0;r<e.length;r++){var i=e[r];if(re(i,t,n))return i}}function re(e,t,n){var r=e.filter;if(typeof r==`string`){if(r===t.nodeName.toLowerCase())return!0}else if(Array.isArray(r)){if(r.indexOf(t.nodeName.toLowerCase())>-1)return!0}else if(typeof r==`function`){if(r.call(e,t,n))return!0}else throw TypeError("`filter` needs to be a string, array, or function")}function ie(e){var t=e.element,n=e.isBlock,r=e.isVoid,i=e.isPre||function(e){return e.nodeName===`PRE`};if(t.firstChild&&!i(t)){for(var a=null,o=!1,s=null,c=N(s,t,i);c!==t;){if(c.nodeType===3||c.nodeType===4){var l=c.data.replace(/[ \r\n\t]+/g,` `);if((!a||/ $/.test(a.data))&&!o&&l[0]===` `&&(l=l.substr(1)),!l){c=M(c);continue}c.data=l,a=c}else if(c.nodeType===1)n(c)||c.nodeName===`BR`?(a&&(a.data=a.data.replace(/ $/,``)),a=null,o=!1):r(c)||i(c)?(a=null,o=!0):a&&(o=!1);else{c=M(c);continue}var u=N(s,c,i);s=c,c=u}a&&(a.data=a.data.replace(/ $/,``),a.data||M(a))}}function M(e){var t=e.nextSibling||e.parentNode;return e.parentNode.removeChild(e),t}function N(e,t,n){return e&&e.parentNode===t||n(t)?t.nextSibling||t.parentNode:t.firstChild||t.nextSibling||t.parentNode}var P=typeof window<`u`?window:{};function ae(){var e=P.DOMParser,t=!1;try{new e().parseFromString(``,`text/html`)&&(t=!0)}catch{}return t}function oe(){var e=function(){};return se()?e.prototype.parseFromString=function(e){var t=new window.ActiveXObject(`htmlfile`);return t.designMode=`on`,t.open(),t.write(e),t.close(),t}:e.prototype.parseFromString=function(e){var t=document.implementation.createHTMLDocument(``);return t.open(),t.write(e),t.close(),t},e}function se(){var e=!1;try{document.implementation.createHTMLDocument(``).open()}catch{P.ActiveXObject&&(e=!0)}return e}var ce=ae()?P.DOMParser:oe();function F(e,t){var n=typeof e==`string`?L().parseFromString(`<x-turndown id="turndown-root">`+e+`</x-turndown>`,`text/html`).getElementById(`turndown-root`):e.cloneNode(!0);return ie({element:n,isBlock:_,isVoid:y,isPre:t.preformattedCode?R:null}),n}var I;function L(){return I||=new ce,I}function R(e){return e.nodeName===`PRE`||e.nodeName===`CODE`}function z(e,t){return e.isBlock=_(e),e.isCode=e.nodeName===`CODE`||e.parentNode.isCode,e.isBlank=B(e),e.flankingWhitespace=V(e,t),e}function B(e){return!y(e)&&!x(e)&&/^\s*$/i.test(e.textContent)&&!te(e)&&!S(e)}function V(e,t){if(e.isBlock||t.preformattedCode&&e.isCode)return{leading:``,trailing:``};var n=H(e.textContent);return n.leadingAscii&&U(`left`,e,t)&&(n.leading=n.leadingNonAscii),n.trailingAscii&&U(`right`,e,t)&&(n.trailing=n.trailingNonAscii),{leading:n.leading,trailing:n.trailing}}function H(e){var t=e.match(/^(([ \t\r\n]*)(\s*))(?:(?=\S)[\s\S]*\S)?((\s*?)([ \t\r\n]*))$/);return{leading:t[1],leadingAscii:t[2],leadingNonAscii:t[3],trailing:t[4],trailingNonAscii:t[5],trailingAscii:t[6]}}function U(e,t,n){var r,i,a;return e===`left`?(r=t.previousSibling,i=/ $/):(r=t.nextSibling,i=/^ /),r&&(r.nodeType===3?a=i.test(r.nodeValue):n.preformattedCode&&r.nodeName===`CODE`?a=!1:r.nodeType===1&&!_(r)&&(a=i.test(r.textContent))),a}var W=Array.prototype.reduce;function G(e){if(!(this instanceof G))return new G(e);var t={rules:E,headingStyle:`setext`,hr:`* * *`,bulletListMarker:`*`,codeBlockStyle:`indented`,fence:"```",emDelimiter:`_`,strongDelimiter:`**`,linkStyle:`inlined`,linkReferenceStyle:`full`,br:`  `,preformattedCode:!1,blankReplacement:function(e,t){return t.isBlock?`

`:``},keepReplacement:function(e,t){return t.isBlock?`

`+t.outerHTML+`

`:t.outerHTML},defaultReplacement:function(e,t){return t.isBlock?`

`+e+`

`:e}};this.options=f({},t,e),this.rules=new A(this.options)}G.prototype={turndown:function(e){if(!de(e))throw TypeError(e+` is not a string, or an element/document/fragment node.`);if(e===``)return``;var t=K.call(this,new F(e,this.options));return le.call(this,t)},use:function(e){if(Array.isArray(e))for(var t=0;t<e.length;t++)this.use(e[t]);else if(typeof e==`function`)e(this);else throw TypeError(`plugin must be a Function or an Array of Functions`);return this},addRule:function(e,t){return this.rules.add(e,t),this},keep:function(e){return this.rules.keep(e),this},remove:function(e){return this.rules.remove(e),this},escape:function(e){return T(e)}};function K(e){var t=this;return W.call(e.childNodes,function(e,n){n=new z(n,t.options);var r=``;return n.nodeType===3?r=n.isCode?n.nodeValue:t.escape(n.nodeValue):n.nodeType===1&&(r=ue.call(t,n)),q(e,r)},``)}function le(e){var t=this;return this.rules.forEach(function(n){typeof n.append==`function`&&(e=q(e,n.append(t.options)))}),e.replace(/^[\t\r\n]+/,``).replace(/[\t\r\n\s]+$/,``)}function ue(e){var t=this.rules.forNode(e),n=K.call(this,e),r=e.flankingWhitespace;return(r.leading||r.trailing)&&(n=n.trim()),r.leading+t.replacement(n,e,this.options)+r.trailing}function q(e,t){var n=h(e),r=m(t),i=Math.max(e.length-n.length,t.length-r.length);return n+`

`.substring(0,i)+r}function de(e){return e!=null&&(typeof e==`string`||e.nodeType&&(e.nodeType===1||e.nodeType===9||e.nodeType===11))}var J=/highlight-(?:text|source)-([a-z0-9]+)/;function fe(e){e.addRule(`highlightedCodeBlock`,{filter:function(e){var t=e.firstChild;return e.nodeName===`DIV`&&J.test(e.className)&&t&&t.nodeName===`PRE`},replacement:function(e,t,n){var r=((t.className||``).match(J)||[null,``])[1];return`

`+n.fence+r+`
`+t.firstChild.textContent+`
`+n.fence+`

`}})}function pe(e){e.addRule(`strikethrough`,{filter:[`del`,`s`,`strike`],replacement:function(e){return`~`+e+`~`}})}var me=Array.prototype.indexOf,he=Array.prototype.every,Y={};Y.tableCell={filter:[`th`,`td`],replacement:function(e,t){return Q(e,t)}},Y.tableRow={filter:`tr`,replacement:function(e,t){var n=``,r={left:`:--`,right:`--:`,center:`:-:`};if(X(t))for(var i=0;i<t.childNodes.length;i++){var a=`---`,o=(t.childNodes[i].getAttribute(`align`)||``).toLowerCase();o&&(a=r[o]||a),n+=Q(a,t.childNodes[i])}return`
`+e+(n?`
`+n:``)}},Y.table={filter:function(e){return e.nodeName===`TABLE`&&X(e.rows[0])},replacement:function(e){return e=e.replace(`

`,`
`),`

`+e+`

`}},Y.tableSection={filter:[`thead`,`tbody`,`tfoot`],replacement:function(e){return e}};function X(e){var t=e.parentNode;return t.nodeName===`THEAD`||t.firstChild===e&&(t.nodeName===`TABLE`||Z(t))&&he.call(e.childNodes,function(e){return e.nodeName===`TH`})}function Z(e){var t=e.previousSibling;return e.nodeName===`TBODY`&&(!t||t.nodeName===`THEAD`&&/^\s*$/i.test(t.textContent))}function Q(e,t){var n=me.call(t.parentNode.childNodes,t),r=` `;return n===0&&(r=`| `),r+e+` |`}function ge(e){for(var t in e.keep(function(e){return e.nodeName===`TABLE`&&!X(e.rows[0])}),Y)e.addRule(t,Y[t])}function _e(e){e.addRule(`taskListItems`,{filter:function(e){return e.type===`checkbox`&&e.parentNode.nodeName===`LI`},replacement:function(e,t){return(t.checked?`[x]`:`[ ]`)+` `}})}function ve(e){e.use([fe,pe,ge,_e])}var $=n();u(()=>{let[e,t]=(0,d.useState)(``),[n,u]=(0,d.useState)(``),[f,p]=(0,d.useState)(!0),m=(0,d.useMemo)(()=>{let e=new G({headingStyle:`atx`,bulletListMarker:`-`,codeBlockStyle:`fenced`,emDelimiter:`*`,strongDelimiter:`**`,linkStyle:`inlined`,linkReferenceStyle:`full`,fence:"```",fences:!0,hr:`---`,preformattedCode:!1});return f?e.use(ve):e.addRule(`strikethrough`,{filter:[`del`,`s`,`strike`],replacement:function(e){return`~~`+e+`~~`}}),e},[f]),h=e=>{if(!e.trim())u(``);else try{let t=m.turndown(e);u(t)}catch(e){r.error(`Error converting HTML to Markdown: `+e.message),u(``)}};return(0,d.useEffect)(()=>{let t=setTimeout(()=>{h(e)},300);return()=>clearTimeout(t)},[e,m]),(0,$.jsxs)(c,{children:[(0,$.jsxs)(s,{children:[(0,$.jsx)(i,{label:`HTML Input`,value:e,onChange:e=>t(e.target.value),placeholder:`Enter HTML code here...`,rows:12,showFileUploadButton:!0,language:`html`,sample:`<h1>Sample Heading</h1>
<p>This is a <strong>bold</strong> and <em>italic</em> text.</p>
<p>This is <del>deleted</del> text with <s>strikethrough</s>.</p>
<ul>
    <li>Item 1</li>
    <li>Item 2</li>
</ul>
<ol>
    <li>Ordered item 1</li>
    <li>Ordered item 2</li>
</ol>
<a href="https://example.com">Link</a>
<code>inline code</code>
<pre><code>code block</code></pre>
<blockquote>This is a quote</blockquote>
<table>
    <thead>
        <tr><th>Header 1</th><th>Header 2</th></tr>
    </thead>
    <tbody>
        <tr><td>Cell 1</td><td>Cell 2</td></tr>
    </tbody>
</table>`}),(0,$.jsxs)(`div`,{className:`mt-4 space-y-2`,children:[(0,$.jsx)(a,{label:`GitHub Flavored Markdown (GFM) - Tables, Strikethrough, Task Lists`,isChecked:f,onChange:e=>p(e)}),(0,$.jsxs)(`p`,{className:`text-xs text-gray-500`,children:[`GFM adds support for tables, strikethrough, task lists, and more. Uses`,` `,(0,$.jsx)(`a`,{href:`https://github.com/mixmark-io/turndown`,target:`_blank`,rel:`noopener noreferrer`,className:`text-blue-600 hover:underline`,children:`turndown`}),` `,`package.`]})]}),(0,$.jsx)(`div`,{className:`mt-4`,children:(0,$.jsx)(o,{onClick:()=>{t(``),u(``)},variant:`outline`,className:`w-full`,children:`Clear All`})})]}),(0,$.jsxs)(l,{children:[(0,$.jsx)(i,{label:`Markdown Output`,value:n,readOnly:!0,rows:12,showCopyButton:!0,showDownloadButton:!0,downloadFileName:`output.md`,language:`markdown`,placeholder:`Markdown output will appear here...`}),n&&(0,$.jsxs)(`div`,{className:`mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg`,children:[(0,$.jsx)(`h4`,{className:`font-semibold text-blue-900 mb-2 text-sm`,children:`Conversion Info:`}),(0,$.jsxs)(`div`,{className:`text-xs text-blue-800 space-y-1`,children:[(0,$.jsxs)(`div`,{children:[(0,$.jsx)(`strong`,{children:`Original length:`}),` `,e.length,` characters`]}),(0,$.jsxs)(`div`,{children:[(0,$.jsx)(`strong`,{children:`Markdown length:`}),` `,n.length,` characters`]}),(0,$.jsxs)(`div`,{children:[(0,$.jsx)(`strong`,{children:`Size reduction:`}),` `,e.length>0?((1-n.length/e.length)*100).toFixed(1):0,`%`]}),(0,$.jsxs)(`div`,{children:[(0,$.jsx)(`strong`,{children:`GFM enabled:`}),` `,f?`Yes`:`No`]}),(0,$.jsxs)(`p`,{className:`text-gray-600 mt-2 text-xs`,children:[`Powered by`,` `,(0,$.jsx)(`a`,{href:`https://github.com/mixmark-io/turndown`,target:`_blank`,rel:`noopener noreferrer`,className:`text-blue-600 hover:underline`,children:`turndown`}),` `,`- An HTML to Markdown converter written in JavaScript`]})]})]})]})]})});