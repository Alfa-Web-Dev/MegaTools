import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,t as n}from"./jsx-runtime-B2ExMGYk.js";import{t as r}from"./Textarea-D63d2z2u.js";import{t as i}from"./Checkbox-DdoanHl1.js";import{t as a}from"./Input-Dr9wXVXA.js";import{t as o}from"./Select-XOYaq_7P.js";import{n as s,r as c,t as l}from"./Right-BAFGYpFE.js";import{t as u}from"./RenderTool-CqGg35qI.js";var d=e(t(),1);function f(e){return`on:
  push:
    branches: [${e}]
  pull_request:
    branches: [${e}]`}function p(e,t){let n=String(t.branch||`main`).trim()||`main`,r=String(t.nodeVersions||`18, 20, 22`).trim(),i=String(t.packageManager||`npm`),a=!!t.runLint,o=!!t.runBuild,s=String(t.pythonVersion||`3.12`).trim(),c=String(t.cron||`0 6 * * 1-5`).trim(),l=String(t.cronCommand||`npm run nightly`).trim(),u=String(t.vercelOrgId||`VERCEL_ORG_ID`).trim(),d=String(t.vercelProjectId||`VERCEL_PROJECT_ID`).trim(),p=r.split(`,`).map(e=>e.trim()).filter(Boolean).map(e=>`'${e}'`).join(`, `),m=i===`yarn`?`yarn`:i===`pnpm`?`pnpm`:`npm`,h=i===`yarn`?`yarn install --frozen-lockfile`:i===`pnpm`?`pnpm install --frozen-lockfile`:`npm ci`;if(e===`nodejs-ci`){let e=[`      - uses: actions/checkout@v4`,`      - name: Use Node.js \${{ matrix.node-version }}
        uses: actions/setup-node@v4
        with:
          node-version: \${{ matrix.node-version }}
          cache: '${m}'`,`      - name: Install dependencies
        run: ${h}`];return a&&e.push(`      - name: Lint
        run: ${i===`npm`?`npm run lint`:`${i} lint`}`),e.push(`      - name: Test
        run: ${i===`npm`?`npm test`:`${i} test`}`),o&&e.push(`      - name: Build
        run: ${i===`npm`?`npm run build`:`${i} build`}`),`name: Node.js CI

${f(n)}

jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        node-version: [${p}]
    steps:
${e.join(`
`)}
`}return e===`python-ci`?`name: Python CI

${f(n)}

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Set up Python ${s}
        uses: actions/setup-python@v5
        with:
          python-version: '${s}'
          cache: 'pip'
      - name: Install dependencies
        run: |
          python -m pip install --upgrade pip
          pip install -r requirements.txt
      - name: Run tests
        run: pytest
`:e===`vercel-deploy`?`name: Deploy to Vercel

on:
  push:
    branches: [${n}]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Install Vercel CLI
        run: npm install --global vercel@latest
      - name: Pull Vercel Environment
        run: vercel pull --yes --environment=production --token=\${{ secrets.VERCEL_TOKEN }}
        env:
          VERCEL_ORG_ID: \${{ secrets.${u} }}
          VERCEL_PROJECT_ID: \${{ secrets.${d} }}
      - name: Build Project
        run: vercel build --prod --token=\${{ secrets.VERCEL_TOKEN }}
        env:
          VERCEL_ORG_ID: \${{ secrets.${u} }}
          VERCEL_PROJECT_ID: \${{ secrets.${d} }}
      - name: Deploy
        run: vercel deploy --prebuilt --prod --token=\${{ secrets.VERCEL_TOKEN }}
        env:
          VERCEL_ORG_ID: \${{ secrets.${u} }}
          VERCEL_PROJECT_ID: \${{ secrets.${d} }}
`:`name: Scheduled job

on:
  schedule:
    - cron: '${c}'

jobs:
  run:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Run scheduled command
        run: ${l}
`}var m=[{value:`nodejs-ci`,label:`Node.js CI (test matrix)`},{value:`python-ci`,label:`Python CI (pytest)`},{value:`vercel-deploy`,label:`Deploy to Vercel`},{value:`cron-schedule`,label:`Scheduled cron job`}],h=n();function g(){let[e,t]=(0,d.useState)(`nodejs-ci`),[n,u]=(0,d.useState)(`main`),[f,g]=(0,d.useState)(`18, 20, 22`),[_,v]=(0,d.useState)(`npm`),[y,b]=(0,d.useState)(!0),[x,S]=(0,d.useState)(!0),[C,w]=(0,d.useState)(`3.12`),[T,E]=(0,d.useState)(`0 6 * * 1-5`),[D,O]=(0,d.useState)(`npm run nightly`),k=(0,d.useMemo)(()=>p(e,{branch:n,nodeVersions:f,packageManager:_,runLint:y,runBuild:x,pythonVersion:C,cron:T,cronCommand:D}),[e,n,f,_,y,x,C,T,D]);return(0,h.jsxs)(c,{children:[(0,h.jsxs)(s,{children:[(0,h.jsx)(o,{label:`Workflow template`,value:e,onChange:e=>t(e.target.value),options:m}),(0,h.jsx)(a,{id:`gha-branch`,label:`Trigger branch`,value:n,onChange:e=>u(e.target.value)}),e===`nodejs-ci`?(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(a,{id:`gha-node-versions`,label:`Node versions (comma separated)`,value:f,onChange:e=>g(e.target.value)}),(0,h.jsx)(o,{label:`Package manager`,value:_,onChange:e=>v(e.target.value),options:[{value:`npm`,label:`npm`},{value:`yarn`,label:`yarn`},{value:`pnpm`,label:`pnpm`}]}),(0,h.jsx)(i,{label:`Run lint step`,checked:y,onChange:e=>b(e)}),(0,h.jsx)(i,{label:`Run build step`,checked:x,onChange:e=>S(e)})]}):null,e===`python-ci`?(0,h.jsx)(a,{id:`gha-python-version`,label:`Python version`,value:C,onChange:e=>w(e.target.value)}):null,e===`cron-schedule`?(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(a,{id:`gha-cron`,label:`Cron expression (UTC)`,value:T,onChange:e=>E(e.target.value)}),(0,h.jsx)(a,{id:`gha-cron-command`,label:`Shell command`,value:D,onChange:e=>O(e.target.value)})]}):null]}),(0,h.jsxs)(l,{children:[(0,h.jsxs)(`div`,{className:`mb-4 rounded-lg bg-primary-50 p-4 text-center`,children:[(0,h.jsx)(`p`,{className:`mb-1 text-sm text-gray-600`,children:`Workflow file`}),(0,h.jsxs)(`p`,{className:`text-lg font-semibold text-primary-600`,children:[`.github/workflows/`,e.replace(/-/g,`_`),`.yml`]})]}),(0,h.jsx)(r,{name:`github-actions-workflow-output`,label:`Generated YAML`,value:k,readOnly:!0,rows:18,language:`yaml`,showCopyButton:!0,showDownloadButton:!0,downloadFilename:`${e}.yml`})]})]})}u(g);