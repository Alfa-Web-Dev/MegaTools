import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Input-Dr9wXVXA.js";import{n as a,r as o,t as s}from"./Right-BAFGYpFE.js";import{t as c}from"./RenderTool-CqGg35qI.js";var l=e(t(),1),u=n(),d=`<bookstore>
  <book category="fiction">
    <title lang="en">Harry Potter</title>
    <author>J K. Rowling</author>
    <year>2005</year>
    <price>29.99</price>
  </book>
  <book category="web">
    <title lang="en">Learning XML</title>
    <author>Erik T. Ray</author>
    <year>2003</year>
    <price>39.95</price>
  </book>
</bookstore>`,f=`//book[price > 30]/title/text()`,p=e=>e.nodeType===Node.ATTRIBUTE_NODE?`@${e.nodeName}="${e.nodeValue??``}"`:e.nodeType===Node.TEXT_NODE?e.nodeValue?.trim()??``:e.nodeType===Node.ELEMENT_NODE?e.outerHTML:e.textContent??``;function m(){let[e,t]=(0,l.useState)(d),[n,c]=(0,l.useState)(f),[m,h]=(0,l.useState)(``),[g,_]=(0,l.useState)(``),[v,y]=(0,l.useState)(0),b=(0,l.useMemo)(()=>e.trim()&&n.trim(),[e,n]);return(0,l.useEffect)(()=>{if(!b)h(``),_(``),y(0);else try{let t=new DOMParser().parseFromString(e,`application/xml`);if(t.querySelector(`parsererror`)){h(``),y(0),_(`Invalid XML input. Please correct syntax and try again.`);return}let r=new XPathEvaluator().createExpression(n).evaluate(t,XPathResult.ORDERED_NODE_SNAPSHOT_TYPE,null),i=[];for(let e=0;e<r.snapshotLength;e+=1){let t=r.snapshotItem(e);if(t){let e=p(t);e&&i.push(e)}}y(i.length),h(i.join(`

`)),_(``)}catch(e){h(``),y(0),_(e instanceof Error?e.message:`Invalid XPath expression.`)}},[b,e,n]),(0,u.jsxs)(o,{children:[(0,u.jsxs)(a,{children:[(0,u.jsx)(i,{label:`XPath Expression`,value:n,onChange:e=>c(e.target.value),placeholder:`//book/title`}),(0,u.jsx)(`div`,{className:`mt-3`,children:(0,u.jsx)(r,{label:`XML Input`,language:`xml`,value:e,onChange:e=>t(e.target.value),sample:d,showFileUploadButton:!0,fileUploadAccepts:`.xml,text/xml,application/xml,text/plain`,rows:18,downloadFileName:`input.xml`,placeholder:`Paste XML content here...`})})]}),(0,u.jsxs)(s,{children:[(0,u.jsx)(r,{label:`XPath Result${v===1?``:`s`} (${v})`,language:`xml`,value:m,readOnly:!0,showClearButton:!1,rows:18,downloadFileName:`xpath-results.txt`,placeholder:`Matching nodes and values will appear here...`}),g&&(0,u.jsx)(`p`,{className:`mt-2 text-sm text-red-600`,children:g})]})]})}c(m);