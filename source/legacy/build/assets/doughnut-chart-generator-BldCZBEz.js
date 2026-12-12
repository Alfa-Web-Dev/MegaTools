import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Checkbox-DdoanHl1.js";import{t as a}from"./Button-DIFakc1b.js";import{t as o}from"./Input-Dr9wXVXA.js";import{n as s,r as c,t as l}from"./Right-BAFGYpFE.js";import{t as u}from"./RenderTool-CqGg35qI.js";import{n as d}from"./useUrlSyncedState-DLqj5Qnw.js";import{g as f,m as p,o as m,t as h}from"./chart-CsQpunv5.js";import{r as g}from"./dist-cNmXhUoD.js";import{t as _}from"./chartjs-plugin-datalabels.esm-HB3Aq69a.js";var v=e(t(),1),y=n();m.register(h,f,p,_);var b={dataInput:{default:`Desktop:45
Mobile:35
Tablet:20`,type:`string`},colors:{default:`#3B82F6,#10B981,#F59E0B`,type:`string`},title:{default:`Device Usage`,type:`string`},innerRadius:{default:50,type:`int`,min:0,max:90},showLabelsInChart:{default:!1,type:`bool`},showAsPercentage:{default:!1,type:`bool`}},x=[`#3B82F6`,`#10B981`,`#F59E0B`,`#EF4444`,`#8B5CF6`,`#06B6D4`,`#84CC16`,`#F97316`,`#EC4899`,`#6366F1`];u(()=>{let{state:e,setField:t,reset:n}=d(b),{dataInput:u,colors:f,title:p,innerRadius:m,showLabelsInChart:h,showAsPercentage:_}=e,[S,C]=(0,v.useState)({labels:[`Desktop`,`Mobile`,`Tablet`],datasets:[{data:[45,35,20],backgroundColor:[`#3B82F6`,`#10B981`,`#F59E0B`],borderColor:[`#1E40AF`,`#059669`,`#D97706`],borderWidth:2}]}),[w,T]=(0,v.useState)(``),E=(0,v.useRef)(null),D=e=>{let t=e.trim().split(`
`),n=[],r=[];return t.forEach(e=>{let[t,i]=e.split(`:`);t&&i&&(n.push(t.trim()),r.push(parseFloat(i.trim())||0))}),{labels:n,data:r}},O=e=>e.split(`,`).map(e=>e.trim()),k=(e,t)=>{let n=e[0]===`#`,r=n?e.slice(1):e,i=parseInt(r,16),a=(i>>16)+t,o=(i>>8&255)+t,s=(i&255)+t;return a=a>255?255:a<0?0:a,o=o>255?255:o<0?0:o,s=s>255?255:s<0?0:s,(n?`#`:``)+(a<<16|o<<8|s).toString(16).padStart(6,`0`)},A=()=>{let{labels:e,data:t}=D(u),n=O(f),r=[],i=[];for(let t=0;t<e.length;t++){let e=n[t]||x[t%x.length];r.push(e),i.push(k(e,-20))}let a=t;if(_){let e=t.reduce((e,t)=>e+t,0);a=t.map(t=>(t/e*100).toFixed(1))}C({labels:e,datasets:[{data:a,backgroundColor:r,borderColor:i,borderWidth:2}]})};(0,v.useEffect)(()=>{A()},[u,f,_]);let j={responsive:!0,maintainAspectRatio:!1,cutout:`${m}%`,plugins:{title:{display:!0,text:p,font:{size:16,weight:`bold`}},legend:{display:!h,position:`bottom`,labels:{padding:20,usePointStyle:!0}},tooltip:{callbacks:{label:function(e){if(_)return`${e.label}: ${e.parsed}%`;let t=e.dataset.data.reduce((e,t)=>e+t,0),n=(e.parsed/t*100).toFixed(1);return`${e.label}: ${e.parsed} (${n}%)`}}},datalabels:{display:h,color:`white`,font:{weight:`bold`,size:12},formatter:(e,t)=>{if(_)return`${t.chart.data.labels[t.dataIndex]}\n${e}%`;let n=(e/t.dataset.data.reduce((e,t)=>e+t,0)*100).toFixed(1);return`${t.chart.data.labels[t.dataIndex]}\n${n}%`}}}};return(0,y.jsxs)(c,{children:[(0,y.jsxs)(s,{children:[(0,y.jsx)(o,{label:`Chart Title`,value:p,onChange:e=>t(`title`,e.target.value),placeholder:`Enter chart title`}),(0,y.jsxs)(`div`,{children:[(0,y.jsx)(r,{label:`Data (Format: Label:Value)`,value:u,onChange:e=>t(`dataInput`,e.target.value),placeholder:`Desktop:45
Mobile:35
Tablet:20`,rows:6}),(0,y.jsx)(`p`,{className:`text-sm text-gray-600 mt-1`,children:`Enter each data point on a new line in the format: Label:Value`})]}),(0,y.jsxs)(`div`,{children:[(0,y.jsx)(o,{label:`Colors (comma-separated hex codes)`,value:f,onChange:e=>t(`colors`,e.target.value),placeholder:`#3B82F6,#10B981,#F59E0B`}),(0,y.jsx)(`p`,{className:`text-sm text-gray-600 mt-1`,children:`Enter hex color codes separated by commas`})]}),(0,y.jsx)(o,{label:`Inner Radius (%)`,type:`number`,value:m,onChange:e=>t(`innerRadius`,parseInt(e.target.value)||50),min:0,max:90}),(0,y.jsx)(i,{label:`Show labels inside chart segments`,checked:h,onChange:e=>t(`showLabelsInChart`,e)}),(0,y.jsx)(i,{label:`Display values as percentages`,checked:_,onChange:e=>t(`showAsPercentage`,e)}),(0,y.jsxs)(`div`,{className:`flex flex-wrap gap-3`,children:[(0,y.jsx)(a,{onClick:()=>{if(E.current){let e=E.current.canvas.toDataURL(`image/png`),t=document.createElement(`a`);t.download=`${p.replace(/\s+/g,`_`)}_doughnut_chart.png`,t.href=e,t.click()}},variant:`primary`,children:`Download PNG`}),(0,y.jsx)(a,{onClick:()=>{let{labels:e,data:t}=D(u),n=O(f),r=t;if(_){let e=t.reduce((e,t)=>e+t,0);r=t.map(t=>(t/e*100).toFixed(1))}let i=`<!-- Doughnut Chart Embed Code -->
<div id="doughnut-chart-container" style="width: 100%; max-width: 500px; margin: 0 auto;">
    <canvas id="doughnut-chart"></canvas>
</div>

<script src="https://cdn.jsdelivr.net/npm/chart.js"><\/script>
<script src="https://cdn.jsdelivr.net/npm/chartjs-plugin-datalabels@2"><\/script>
<script>
    const ctx = document.getElementById('doughnut-chart').getContext('2d');
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ${JSON.stringify(e)},
            datasets: [{
                data: ${JSON.stringify(r)},
                backgroundColor: ${JSON.stringify(n)},
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            cutout: '${m}%',
            plugins: {
                title: { display: true, text: '${p}' },
                legend: { display: ${!h}, position: 'bottom' },
                datalabels: { display: ${h}, color: 'white', font: { weight: 'bold' } }
            }
        },
        plugins: [ChartDataLabels]
    });
<\/script>`;T(i)},variant:`secondary`,children:`Generate Embed Code`}),(0,y.jsx)(a,{variant:`outline`,onClick:n,children:`Reset`})]})]}),(0,y.jsxs)(l,{children:[(0,y.jsx)(`div`,{className:`bg-white border border-gray-200 rounded-lg p-6 mb-6`,children:(0,y.jsx)(`div`,{style:{height:`400px`},children:(0,y.jsx)(g,{ref:E,data:S,options:j})})}),w&&(0,y.jsx)(r,{label:`Embed Code`,value:w,readOnly:!0,rows:10,language:`html`,showCopyButton:!0})]})]})});