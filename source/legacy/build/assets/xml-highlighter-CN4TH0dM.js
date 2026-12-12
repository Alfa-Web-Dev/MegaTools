import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{n as i,r as a,t as o}from"./Right-BAFGYpFE.js";import{t as s}from"./RenderTool-CqGg35qI.js";var c=e(t(),1),l=n();s(()=>{let[e,t]=(0,c.useState)(``);return(0,l.jsxs)(a,{children:[(0,l.jsx)(i,{children:(0,l.jsx)(r,{label:`XML Code Input`,value:e,onChange:e=>t(e.target.value),placeholder:`Paste or type your XML code here... It will be highlighted automatically.`,language:`xml`,rows:20,showFileUploadButton:!0,showClearButton:!0,sample:`<?xml version="1.0" encoding="UTF-8"?>
<bookstore>
    <book id="1" category="fiction">
        <title lang="en">The Great Gatsby</title>
        <author>F. Scott Fitzgerald</author>
        <year>1925</year>
        <price currency="USD">10.99</price>
        <description>
            <![CDATA[
            A classic American novel set in the Jazz Age.
            ]]>
        </description>
    </book>
    <book id="2" category="fiction">
        <title lang="en">To Kill a Mockingbird</title>
        <author>Harper Lee</author>
        <year>1960</year>
        <price currency="USD">12.99</price>
    </book>
    <!-- This is a comment -->
</bookstore>`})}),(0,l.jsxs)(o,{children:[(0,l.jsx)(r,{label:`Highlighted XML Output`,value:e,readOnly:!0,language:`xml`,rows:20,showClearButton:!1,showCopyButton:!0,showDownloadButton:!0,downloadFileName:`highlighted.xml`,placeholder:`Highlighted XML will appear here...`}),e&&(0,l.jsxs)(`div`,{className:`mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg`,children:[(0,l.jsx)(`h4`,{className:`font-semibold text-blue-900 mb-2 text-sm`,children:`💡 XML Highlighting Features:`}),(0,l.jsxs)(`ul`,{className:`text-xs text-blue-800 space-y-1`,children:[(0,l.jsxs)(`li`,{children:[`• `,(0,l.jsx)(`strong`,{children:`Tags:`}),` Highlighted in blue`]}),(0,l.jsxs)(`li`,{children:[`• `,(0,l.jsx)(`strong`,{children:`Attributes:`}),` Highlighted in red`]}),(0,l.jsxs)(`li`,{children:[`• `,(0,l.jsx)(`strong`,{children:`Attribute Values:`}),` Highlighted in green`]}),(0,l.jsxs)(`li`,{children:[`• `,(0,l.jsx)(`strong`,{children:`Text Content:`}),` Highlighted in black`]}),(0,l.jsxs)(`li`,{children:[`• `,(0,l.jsx)(`strong`,{children:`Comments:`}),` Highlighted in gray`]}),(0,l.jsxs)(`li`,{children:[`• `,(0,l.jsx)(`strong`,{children:`CDATA Sections:`}),` Highlighted with special formatting`]}),(0,l.jsxs)(`li`,{children:[`• `,(0,l.jsx)(`strong`,{children:`XML Declaration:`}),` Highlighted distinctly`]})]})]})]})]})});