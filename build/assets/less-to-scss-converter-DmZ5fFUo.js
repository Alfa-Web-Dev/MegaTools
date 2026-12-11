import{o as e,t}from"./rolldown-runtime-BCiCTKAo.js";import{a as n,t as r}from"./jsx-runtime-B2ExMGYk.js";import{t as i}from"./react-toastify.esm-DkPqw72L.js";import{t as a}from"./ArrowRightCircleIcon-BtIQ02Cd.js";import{t as o}from"./Textarea-D63d2z2u.js";import{t as s}from"./Button-DIFakc1b.js";import{n as c,r as l,t as u}from"./Right-BAFGYpFE.js";import{t as d}from"./RenderTool-CqGg35qI.js";import{t as f}from"./Middle-BHOAE_w0.js";var p=t(((e,t)=>{function n(){}n.prototype.convert=function(e){return this.file=e,this.convertInterpolatedVariables().convertVariables().convertTildaStrings().convertMixins().includeMixins().convertExtend().convertColourHelpers().convertFileExtensions().convertFunctionUnit(),this.file},n.prototype.includeMixins=function(){var e=/^(\s*)\.([a-zA-Z][\w\-]*\(?[^;{}]*\)?;{1}$)/gm;return this.file=this.file.replace(e,`$1@include $2`),this},n.prototype.convertMixins=function(){let e=/^(\s*?)\.([\w\-]*?)\s*\(([\s\S][^\;]+?)?\)\s*\{$/gm;this.file=this.file.replace(e,`$1@mixin $2($3) {`);let t=/^(\s*?)\.([\w\-]*?)\s*\(([\s\S][^\,]+?)?\)\s*\{$/gm;return this.file=this.file.replace(t,function(e,t,n,r){return t+`@mixin `+n+`(`+r.replace(/;/g,`,`)+`) {`}),this},n.prototype.convertFunctionUnit=function(){let e=/unit\((\S+),(\S+)\)/g;this.file=this.file.replace(e,`0$2 + $1`);let t=/unit\(([^,]+)\)/g;return this.file=this.file.replace(t,`unit-less($1)`),this},n.prototype.convertExtend=function(){let e=/&:extend\((.[\w]*)\);/g;return this.file=this.file.replace(e,`@extend $1;`),this},n.prototype.convertColourHelpers=function(){var e=/spin\(/g;return this.file=this.file.replace(e,`adjust-hue(`),this},n.prototype.convertTildaStrings=function(){var e=/~("|')/g;return this.file=this.file.replace(e,`$1`),this},n.prototype.convertInterpolatedVariables=function(){var e=/@\{(?!(\s|\())/g;return this.file=this.file.replace(e,`#{$`),this},n.prototype.convertVariables=function(){var e=/@(?!(media|import|mixin|font-face|keyframes)(\s|\())/g;return this.file=this.file.replace(e,`$`),this},n.prototype.convertFileExtensions=function(){var e=/\.less/g;return this.file=this.file.replace(e,`.scss`),this},t.exports=new n})),m=e(n(),1),h=e(p(),1),g=r();d(()=>{let[e,t]=(0,m.useState)(``),[n,r]=(0,m.useState)(``),d=(0,m.useCallback)(()=>{if(!e.trim())r(``);else try{let t=h.default.convert(e);r(t)}catch(e){console.error(`Conversion error:`,e),i.error(`Error converting LESS to SCSS: `+e.message),r(``)}},[e]);return(0,m.useEffect)(()=>{d()},[d]),(0,m.useCallback)(()=>{n&&navigator.clipboard.writeText(n).then(()=>{i.success(`SCSS code copied to clipboard!`)}).catch(()=>{i.error(`Failed to copy to clipboard.`)})},[n]),(0,g.jsxs)(l,{children:[(0,g.jsx)(c,{children:(0,g.jsx)(o,{label:`LESS Input`,value:e,onChange:e=>t(e.target.value),placeholder:`Enter your LESS code here...`,rows:15,showFileUploadButton:!0,fileUploadAccepts:`.less`,language:`less`,downloadFileName:`style.less`,sample:`// Variables
@primary-color: #3498db;
@secondary-color: #2ecc71;
@font-size-base: 16px;
@margin-base: 20px;

// Mixin
.border-radius(@radius: 5px) {
  border-radius: @radius;
  -webkit-border-radius: @radius;
  -moz-border-radius: @radius;
}

// Usage
.button {
  .border-radius(10px);
  background-color: @primary-color;
  color: white;
  padding: 10px @margin-base;
  font-size: @font-size-base;
  
  &:hover {
    background-color: darken(@primary-color, 10%);
  }
  
  &.large {
    font-size: @font-size-base * 1.5;
    padding: 15px @margin-base * 1.5;
  }
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  
  .header {
    background: @secondary-color;
    padding: @margin-base;
  }
}`})}),(0,g.jsx)(f,{children:(0,g.jsx)(s,{icon:a,iconPosition:`right`,onClick:d,children:`Convert`})}),(0,g.jsx)(u,{children:(0,g.jsx)(`div`,{className:`flex flex-col gap-2`,children:(0,g.jsx)(o,{label:`SCSS Output`,value:n,readOnly:!0,rows:15,showClearButton:!1,language:`scss`,downloadFileName:`style.scss`,placeholder:`Converted SCSS code will appear here...`,showCopyButton:!0,showDownloadButton:!0})})})]})});