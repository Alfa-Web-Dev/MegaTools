import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./ArrowPathIcon-CsrNgr2b.js";import{t as i}from"./Textarea-D63d2z2u.js";import{t as a}from"./Checkbox-DdoanHl1.js";import{t as o}from"./Button-DIFakc1b.js";import{t as s}from"./Input-Dr9wXVXA.js";import{t as c}from"./Select-XOYaq_7P.js";import{n as l,r as u,t as d}from"./Right-BAFGYpFE.js";import{t as f}from"./RenderTool-CqGg35qI.js";import{n as p}from"./useUrlSyncedState-DLqj5Qnw.js";var m=e(t(),1),h=n(),g=[{value:`static`,label:`Static site`},{value:`spa`,label:`Single page app (SPA)`},{value:`proxy`,label:`Reverse proxy`}],_={siteType:{default:`static`,type:`string`,parse:e=>g.some(t=>t.value===e)?e:`static`},serverName:{default:`example.com`,type:`string`},listenPort:{default:80,type:`int`,min:1,max:65535},rootDirectory:{default:`/var/www/example.com`,type:`string`},proxyPass:{default:`http://127.0.0.1:3000`,type:`string`},enableSsl:{default:!1,type:`bool`},redirectHttp:{default:!0,type:`bool`},redirectWww:{default:!1,type:`bool`},enableGzip:{default:!0,type:`bool`},cacheAssets:{default:!0,type:`bool`},sslCertPath:{default:`/etc/letsencrypt/live/example.com/fullchain.pem`,type:`string`,includeInUrl:e=>e.enableSsl},sslKeyPath:{default:`/etc/letsencrypt/live/example.com/privkey.pem`,type:`string`,includeInUrl:e=>e.enableSsl}},v=e=>e===`spa`?`try_files $uri /index.html;`:`try_files $uri $uri/ =404;`,y=e=>`    location / {
        proxy_pass ${e};
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }`,b=`    gzip on;
    gzip_comp_level 5;
    gzip_min_length 256;
    gzip_proxied any;
    gzip_vary on;
    gzip_types
        text/plain
        text/css
        text/javascript
        application/javascript
        application/json
        application/xml
        image/svg+xml;`,x=`    location ~* \\.(?:css|js|mjs|jpg|jpeg|png|gif|svg|webp|avif|ico|woff|woff2)$ {
        expires 30d;
        add_header Cache-Control "public, immutable";
        access_log off;
    }`,S=(e,t)=>t?`    listen 443 ssl http2;
    listen [::]:443 ssl http2;`:`    listen ${e};
    listen [::]:${e};`,C=(e,t)=>`    ssl_certificate ${e};
    ssl_certificate_key ${t};
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_prefer_server_ciphers off;
    ssl_session_timeout 1d;
    ssl_session_cache shared:SSL:10m;`,w=(e={})=>{let{siteType:t=`static`,serverName:n=`example.com`,listenPort:r=80,rootDirectory:i=`/var/www/example.com`,proxyPass:a=`http://127.0.0.1:3000`,enableSsl:o=!1,redirectHttp:s=!0,redirectWww:c=!1,enableGzip:l=!0,cacheAssets:u=!0,sslCertPath:d=`/etc/letsencrypt/live/example.com/fullchain.pem`,sslKeyPath:f=`/etc/letsencrypt/live/example.com/privkey.pem`}=e,p=String(n).trim()||`example.com`,m=Math.max(1,Math.min(65535,parseInt(r,10)||80)),h=String(i).trim()||`/var/www/example.com`,g=String(a).trim()||`http://127.0.0.1:3000`,_=String(d).trim()||`/etc/ssl/certs/example.com.crt`,w=String(f).trim()||`/etc/ssl/private/example.com.key`,T=o?80:m,E=p,D=[];if(o&&s){let e=c?`server {
    listen ${T};
    listen [::]:${T};
    server_name ${p} www.${p};

    if ($host = www.${p}) {
        return 301 https://${p}$request_uri;
    }

    return 301 https://$host$request_uri;
}`:`server {
    listen ${T};
    listen [::]:${T};
    server_name ${E};

    return 301 https://$host$request_uri;
}`;D.push(e)}o&&c&&D.push(`server {
${S(m,!0)}
    server_name www.${p};

${C(_,w)}

    return 301 https://${p}$request_uri;
}`),!o&&c&&D.push(`server {
    listen ${m};
    listen [::]:${m};
    server_name www.${p};

    return 301 http://${p}$request_uri;
}`);let O=[`server {`];return O.push(S(m,o)),O.push(`    server_name ${E};`),o&&(O.push(``),O.push(C(_,w))),l&&(O.push(``),O.push(b)),t===`proxy`?(O.push(``),O.push(y(g))):(O.push(``),O.push(`    root ${h};`),O.push(`    index index.html;`),O.push(``),O.push(`    location / {`),O.push(`        ${v(t)}`),O.push(`    }`),u&&(O.push(``),O.push(x))),O.push(`}`),D.push(O.join(`
`)),`${D.join(`

`)}\n`};f(()=>{let{state:e,setField:t,reset:n}=p(_),{siteType:f,serverName:v,listenPort:y,rootDirectory:b,proxyPass:x,enableSsl:S,redirectHttp:C,redirectWww:T,enableGzip:E,cacheAssets:D,sslCertPath:O,sslKeyPath:k}=e,A=(0,m.useMemo)(()=>w({siteType:f,serverName:v,listenPort:y,rootDirectory:b,proxyPass:x,enableSsl:S,redirectHttp:C,redirectWww:T,enableGzip:E,cacheAssets:D,sslCertPath:O,sslKeyPath:k}),[f,v,y,b,x,S,C,T,E,D,O,k]);return(0,h.jsxs)(u,{children:[(0,h.jsx)(l,{children:(0,h.jsxs)(`div`,{className:`space-y-4`,children:[(0,h.jsx)(c,{id:`nginx-site-type`,label:`Site Type`,value:f,onChange:e=>t(`siteType`,e.target.value),options:g}),(0,h.jsx)(s,{id:`nginx-server-name`,label:`Server Name`,value:v,onChange:e=>t(`serverName`,e.target.value),placeholder:`example.com`}),(0,h.jsx)(s,{id:`nginx-listen-port`,label:`Listen Port`,type:`number`,min:1,max:65535,value:y,onChange:e=>t(`listenPort`,parseInt(e.target.value,10)||80)}),f===`proxy`?(0,h.jsx)(s,{id:`nginx-proxy-pass`,label:`Proxy Pass`,value:x,onChange:e=>t(`proxyPass`,e.target.value),placeholder:`http://127.0.0.1:3000`}):(0,h.jsx)(s,{id:`nginx-root-directory`,label:`Root Directory`,value:b,onChange:e=>t(`rootDirectory`,e.target.value),placeholder:`/var/www/example.com`}),(0,h.jsxs)(`div`,{className:`flex flex-wrap gap-3`,children:[(0,h.jsx)(a,{label:`Enable SSL (HTTPS)`,isChecked:S,onChange:e=>t(`enableSsl`,e)}),S&&(0,h.jsx)(a,{label:`Redirect HTTP to HTTPS`,isChecked:C,onChange:e=>t(`redirectHttp`,e)}),(0,h.jsx)(a,{label:`Redirect www to non-www`,isChecked:T,onChange:e=>t(`redirectWww`,e)}),(0,h.jsx)(a,{label:`Enable gzip compression`,isChecked:E,onChange:e=>t(`enableGzip`,e)}),f!==`proxy`&&(0,h.jsx)(a,{label:`Cache static assets`,isChecked:D,onChange:e=>t(`cacheAssets`,e)})]}),S&&(0,h.jsxs)(`div`,{className:`space-y-4`,children:[(0,h.jsx)(s,{id:`nginx-ssl-cert-path`,label:`SSL Certificate Path`,value:O,onChange:e=>t(`sslCertPath`,e.target.value)}),(0,h.jsx)(s,{id:`nginx-ssl-key-path`,label:`SSL Key Path`,value:k,onChange:e=>t(`sslKeyPath`,e.target.value)})]}),(0,h.jsx)(o,{type:`button`,variant:`outline`,icon:r,onClick:n,fullWidth:!0,children:`Reset`})]})}),(0,h.jsx)(d,{children:(0,h.jsx)(i,{name:`nginx-config-output`,label:`nginx.conf`,value:A,rows:22,language:`text`,readOnly:!0,showFileUploadButton:!1,downloadFileName:`nginx.conf`})})]})});