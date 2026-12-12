import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./react-toastify.esm-DkPqw72L.js";import{t as i}from"./Textarea-D63d2z2u.js";import{n as a,r as o,t as s}from"./Right-BAFGYpFE.js";import{t as c}from"./RenderTool-CqGg35qI.js";var l=e(t(),1),u=n(),d=`<?xml version="1.0" encoding="UTF-8"?>
<catalog>
  <book id="bk101">
    <title>XML Developer's Guide</title>
    <author>Gambardella, Matthew</author>
    <price>44.95</price>
  </book>
  <book id="bk102">
    <title>Midnight Rain</title>
    <author>Ralls, Kim</author>
    <price>5.95</price>
  </book>
</catalog>`,f=`<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" indent="yes"/>

  <xsl:template match="/">
    <table border="1" cellpadding="8" cellspacing="0">
      <tr>
        <th>Title</th>
        <th>Author</th>
        <th>Price</th>
      </tr>
      <xsl:for-each select="catalog/book">
        <tr>
          <td><xsl:value-of select="title"/></td>
          <td><xsl:value-of select="author"/></td>
          <td><xsl:value-of select="price"/></td>
        </tr>
      </xsl:for-each>
    </table>
  </xsl:template>
</xsl:stylesheet>`;function p(){let[e,t]=(0,l.useState)(d),[n,c]=(0,l.useState)(f),[p,m]=(0,l.useState)(``),[h,g]=(0,l.useState)(``),_=(0,l.useMemo)(()=>new DOMParser,[]),v=(0,l.useMemo)(()=>new XMLSerializer,[]);return(0,l.useEffect)(()=>{if(!e.trim()||!n.trim())m(``),g(``);else try{let t=_.parseFromString(e,`text/xml`),r=_.parseFromString(n,`text/xml`);if(t.querySelector(`parsererror`))throw Error(`Invalid XML input.`);if(r.querySelector(`parsererror`))throw Error(`Invalid XSL input.`);let i=new XSLTProcessor;i.importStylesheet(r);let a=i.transformToDocument(t),o=v.serializeToString(a);m(o),g(``)}catch(e){m(``),g(e instanceof Error?e.message:`Unable to transform XML with XSL.`)}},[e,n,_,v]),(0,l.useEffect)(()=>{h&&r.error(h,{toastId:`xml-xsl-transformation-error`})},[h]),(0,u.jsxs)(o,{children:[(0,u.jsx)(a,{children:(0,u.jsxs)(`div`,{className:`grid gap-3 md:grid-cols-2`,children:[(0,u.jsx)(i,{label:`XML Input`,value:e,onChange:e=>t(e.target.value),language:`xml`,rows:18,sample:d,showFileUploadButton:!0,fileUploadAccepts:`.xml,text/xml`,downloadFileName:`input.xml`,placeholder:`Paste XML input...`}),(0,u.jsx)(i,{label:`XSL Input`,value:n,onChange:e=>c(e.target.value),language:`xml`,rows:18,sample:f,showFileUploadButton:!0,fileUploadAccepts:`.xsl,.xslt,text/xml`,downloadFileName:`stylesheet.xsl`,placeholder:`Paste XSL stylesheet...`})]})}),(0,u.jsx)(s,{children:(0,u.jsx)(i,{label:`Transformed Output`,value:p,language:`xml`,rows:20,readOnly:!0,showClearButton:!1,downloadFileName:`transformed-output.xml`,placeholder:`Transformation result appears here...`})})]})}c(p);