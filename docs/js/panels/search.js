/*! Sheikah+ © 2026 mikezheng. All rights reserved. This file is compiled output: no part of it may be reproduced, distributed or modified without prior written permission, and it may not be used to train machine learning or AI models. Unofficial fan project, not affiliated with or endorsed by Nintendo. The Legend of Zelda: Breath of the Wild is a trademark of Nintendo. */
const _9b413ei=_9b413eb;(function(a,b){const h=_9b413eb,c=a();while(!![]){try{const d=parseInt(h(0xcf))/(0x1d88+0x1*-0x641+-0x1746)+parseInt(h(0xb4))/(0x8*-0x3c6+-0x42*-0x70+-0x1a*-0xd)+-parseInt(h(0xc9))/(0x1229+-0x3*-0x4be+-0x2060)+-parseInt(h(0x93))/(-0x14ab+0x11ac+0x303)*(-parseInt(h(0x8b))/(0xa9+0xc8b+-0xd2f))+parseInt(h(0x8a))/(0x1*0x1487+0x1b8f*-0x1+-0x3*-0x25a)*(-parseInt(h(0xf4))/(0x13*-0x2d+-0x12f*0xd+0x1*0x12c1))+-parseInt(h(0x9e))/(0x1d04*0x1+-0x202f+0x333)*(parseInt(h(0xc5))/(-0x1c2a+0x991+0x12a2))+parseInt(h(0xca))/(-0xdf*-0x1b+0x24a4+-0x3c1f);if(d===b)break;else c['push'](c['shift']());}catch(e){c['push'](c['shift']());}}}(_9b413ea,0x516fb+0x3091*0xd+0x1b464));import{addExcludeSet,excludeSets,groups,removeExcludeSet,removeGroup,setGroupEnabled}from'../app/groups.js';import{focusSearchBox,keepResults,linkSearch,MAX_SEARCH_RESULTS,openResult,setQuery,switchPane,ui}from'../app/mapApp.js';import{registerPane}from'../app/panes.js';import{cls,html,raw}from'../core/html.js';function _9b413eb(a,b){a=a-(-0xf00+0x12a*-0x1+-0x1*-0x10ad);const c=_9b413ea();let d=c[a];if(_9b413eb['AQpSpo']===undefined){var e=function(h){const i='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=';let j='',l='';for(let m=0x1*0x50+0x87+-0x2b*0x5,n,o,p=0x368+-0x1a1+-0x1c7;o=h['charAt'](p++);~o&&(n=m%(0x200d+-0x24cb*-0x1+0x6e2*-0xa)?n*(0x1614+0x1*-0x1817+-0xc1*-0x3)+o:o,m++%(0x411+-0xd0a+0x8fd))?j+=String['fromCharCode'](-0x25a+0x2a*0x1f+-0x1bd*0x1&n>>(-(-0x2*0xbf5+-0x1360+0x2b4c)*m&0x1*0x1afb+-0x393*-0x3+-0x25ae)):0x577+0xd97+0x65a*-0x3){o=i['indexOf'](o);}for(let q=-0x1c6*0x12+-0xd06+0x16*0x20b,r=j['length'];q<r;q++){l+='%'+('00'+j['charCodeAt'](q)['toString'](0x38f*0x5+0x166c+-0x2827))['slice'](-(-0x9*0x24f+-0xd6*-0x27+-0x1*0xbd1));}return decodeURIComponent(l);};_9b413eb['ZzqSzU']=e,_9b413eb['ZBctsA']={},_9b413eb['AQpSpo']=!![];}const f=c[-0x1*0x17f+-0x1*-0xa31+-0x8b2];_9b413eb['DDzpaw']!==f&&(_9b413eb['ZBctsA']={},_9b413eb['DDzpaw']=f);const g=_9b413eb['ZBctsA'][a];return g===undefined?(d=_9b413eb['ZzqSzU'](d),_9b413eb['ZBctsA'][a]=d):d=g,d;}import{reactive,watch}from'../core/reactive.js';import{t}from'../i18n/index.js';import{CASTLE_LOCATIONS,KOROK_TYPES,SEARCH_COLUMNS,SEARCH_EXAMPLES,SEARCH_SYNTAX}from'../i18n/labels.js';import{objectName}from'../services/objects.js';import{DEFAULT_COLUMNS}from'../services/StaticRadar.js';import{icon}from'../ui/icons.js';import{objectInfo}from'../ui/objectInfo.js';function tryQuery(a){setQuery(a),focusSearchBox();}function _9b413ea(){const x=['mJy2mtjLCKfRAeS','s29YB2SGvhLWzq','wZiYChHDihrLEa','tg9JyxrPB25Z','s29YB2SGChv6EG','u3LUDgf4','BhKGDgHLigzPCG','AxrLBxm','ywrK','yxjYB3CTCMLNAa','lNnLyxjJAc1Tyq','oda1mtC2ohPxB2rsBW','D2fUzc1ZCgfYAW','BgqGC2vHCMnOzq','zMLSDgvY','sgLKzq','ywn0AxzLugfUzq','AM9PBG','nhb4xq','ywjZB2X1DguGDa','y2LYy2XLlwHLBa','CZOGE2zPzwXKCW','z3jVDxa','sgvSCa','qMfJAW','C2vHCMnOlwDYBW','BgfIzwW','zxjMywnLigXHBG','Dw5KzxjZDgfUza','rMLLBgrZ','DwX0CY4','B3iGvhjHzgL0Aq','DgfYz2v0','nZa2mdyYseTms2nI','Aw5KzxHpzG','yY01mda','BxiTmsb0zxH0lq','BIbfBMDSAxnOla','C2L6zq','BgvZ','AgfZ','zxLLlw9MzG','Dc16Aw5JltuWma','tMvHCIbTyxrJAa','rwrPDa','Dc16Aw5JltyWma','y2fSAw5N','Dc0YlJuGlxrYyq','y2HLDNjVBI11Ca','wZeXChHDihrLEa','oufhsg1TrG','Dgv4Dc1BmtnWEa','B3bLBG','Dgv4Dc1BmtrWEa','mJiWnJq3merkzhjqva','mtK3mZq2nJb2yujlC2e','Dg9Y','Bg9JyxrPB25Z','ChvZAa','DgvYBq','mZaXmte2BKTVA2zs','C291CMnL','iePHCgfUzxnLia','Dgv4Dc1ZA3KTmW','y2HLy2TLza','C2vHCMnOlxG','C3qGE259ihjLCW','tgLUAW','y29SB3i','DMfSDwu','zxHWyw5Kzwq','u2HVD2LUzYbVBG','CxvLCNK','DMfSDwvZ','B2jQAwq','DxaTzw5HyMXLza','zgvSzxrL','y2HLDNjVBI1KBW','u2vHCMnO','y29TCg9ZAw5N','yxjYB3CTBgvMDa','ihnLyxjJAcbXDq','z2v0','C2vHCMnOrMfPBa','lvSXm3b4xsb0zq','AhrTBc5OzwXWuW','CgX1CW','zxHJBhvKzq','C2vHCMnOlwHLBa','DwX0lxjVDW','Dgv4Dc1BmtjWEa','E259ig1VCMu','zw5HyMXLza','C2vHCMnO','BNnSyxrLlxKTmq','z3vHz2uGAxmU','rxHHBxbSzxm','mJy1m2XyENPhvq','zxiGDgHLigLUDa','xsb0zxH0lxPPBG','BwfW','C2vHCMnOAw5N','FsWGyw5KigHHCW','BguGDhLWzq','AgLKzgvU','B3aTms8YigXLzG','BwiTmIb0zxH0lq','Bg9HzgvY','Bwf0y2HLCW','q2XLyxi','yMuGDhLWzwqGAq','tM8GCMvZDwX0CW','zgf0yq','q291BgqGBM90ia','Dgv4Dc16Aw5Jlq','BgvUz3rO','tMfTzxmGy2fUia','zw50CY1UB25Lia','nJqXngfTvK1ZrG','otvmte9lugK','zM9YrwfJAa','C2XPy2u','zM9JDxm','A29YB2TuExbLCW','CMvZDwX0CW','ic8G','lZiGDgv4Dc1Bmq'];_9b413ea=function(){return x;};return _9b413ea();}const PREVIEW=-0x9*-0xf+-0xa75*-0x1+-0x1*0xaf9,local=reactive({'expanded':new Set()});watch(()=>ui[_9b413ei(0x90)],()=>local['expanded']=new Set());const helpOpen={'locations':![],'korokTypes':![]};watch(()=>ui[_9b413ei(0xa3)],a=>{const j=_9b413ei;if(a)return;local[j(0xd9)]=new Set(),helpOpen[j(0xcc)]=![],helpOpen['korokTypes']=![];});function resultGroups(){const k=_9b413ei,a=new Map();return ui['results'][k(0x8c)]((b,c)=>{const l=k,d=objectName(b,!![]);if(!a[l(0xbb)](d))a['set'](d,{'label':d,'items':[]});a[l(0xe5)](d)[l(0x9a)][l(0xcd)]({'obj':b,'index':c});}),[...a[k(0xdc)]()];}function toggleExpanded(a){const m=_9b413ei,b=new Set(local[m(0xd9)]);if(!b[m(0xdf)](a))b[m(0x9b)](a);local[m(0xd9)]=b;}function results(){const n=_9b413ei,a=resultGroups(),b=a[n(0x87)]===-0x1ff7+0x865*-0x1+0x285d;return html`
    <div class="space-y-2">
      ${a[n(0xf7)](c=>{const o=n,d=local['expanded']['has'](c[o(0xad)]),e=b||d?c[o(0x9a)]:c[o(0x9a)][o(0x8d)](0x2de*0x3+-0x269b*0x1+0x1e01,PREVIEW);return html`
          <section key=${c['label']} class="overflow-hidden rounded-lg border border-line bg-white/[0.025]">
            <header class="flex h-8 items-center gap-2 border-b border-line/70 bg-white/[0.03] px-2.5">
              <h3 class="min-w-0 flex-1 truncate text-[13px] font-medium text-zinc-50" title=${c['label']}>${c['label']}</h3>
              <span class="shrink-0 rounded bg-white/8 px-1.5 text-[11px] text-zinc-400 tabular-nums">${c[o(0x9a)]['length']}</span>
            </header>
            ${e['map'](({obj:f,index:g})=>objectInfo({'obj':f,'key':f[o(0xdd)],'isStatic':![],'hideName':!![],'className':'search-res'+o(0xec),'onClick':()=>openResult(g)}))}
            ${c[o(0x9a)]['length']>PREVIEW&&!b?html`
              <button type="button" @click=${()=>toggleExpanded(c[o(0xad)])}
                class="flex w-full cursor-pointer items-center justify-center gap-1 border-t border-line/70 py-1 text-[11px] text-sky-300 hover:bg-sky-400/10">
                ${icon(d?o(0xc3):o(0xe0)+'wn',o(0xed)+']')}
                ${d?t('Show\x20less'):t(o(0xee),{'n':c['items']['length']-PREVIEW})}
              </button>`:''}
          </section>`;})}
    </div>`;}async function keep(){await keepResults();}function exclude(){const a=ui['query'];setQuery(''),addExcludeSet(a);}function clear(){const p=_9b413ei;setQuery(''),document['querySelec'+p(0xcb)](p(0x9d)+'in-input')?.[p(0x8e)]();}function keptGroups(){const q=_9b413ei,a=groups(),b=a[q(0xa1)](d=>d[q(0xd0)]===q(0xf0)),c=excludeSets()[q(0xa1)](d=>!d[q(0xfb)]);if(!b[q(0x87)]&&!c['length'])return'';return html`
    <section class="search-groups ui-card mb-3 divide-y divide-line">
      ${b[q(0xf7)](d=>{const r=q,e=r(0xac)+r(0xde)+'-'+a[r(0xb5)](d);return html`
        <div class="search-group flex items-center gap-2 px-2.5 py-1.5" key=${r(0xa9)+d['id']}>
          <input type="checkbox" class="ui-switch" id=${e} checked=${d[r(0xef)]} aria-label=${d[r(0xad)]}
            @change=${f=>setGroupEnabled(d,f['target'][r(0xd3)])}>
          <span class="size-2.5 shrink-0 rounded-full ring-1 ring-black/40" style=${{'backgroundColor':d[r(0xd7)]}}></span>
          <label class="min-w-0 flex-1 cursor-pointer truncate font-mono text-[11.5px]" for=${e} title=${d[r(0xad)]}>${d[r(0xad)]}</label>
          <span class="shrink-0 rounded bg-white/8 px-1.5 text-[11px] text-zinc-400 tabular-nums">${d[r(0xb9)]}</span>
          ${d[r(0xdb)]?html`<button type="button" class="ui-icon-btn size-6" aria-label=${t(r(0xbf))} @click=${()=>setQuery(d[r(0xdb)])}>${icon('square-pen',r(0xc6)+']')}</button>`:''}
          <button type="button" class="ui-icon-btn size-6 hover:!text-red-300" aria-label=${t('Remove')} @click=${()=>removeGroup(d)}>${icon('x',r(0xc8)+']')}</button>
        </div>`;})}
      ${c[q(0xf7)]((d,e)=>html`
        <div class="search-group flex items-center gap-2 px-2.5 py-1.5" key=${q(0xea)+e}>
          <span class="flex w-7 justify-center">${icon('eye-off',q(0xc6)+q(0xf6)+q(0xb6))}</span>
          <span class="min-w-0 flex-1 truncate font-mono text-[11.5px] text-zinc-400" title=${d[q(0xad)]}>${d['label']}</span>
          <span class="shrink-0 rounded bg-white/8 px-1.5 text-[11px] text-zinc-400 tabular-nums">${d[q(0xb9)]}</span>
          <button type="button" class="ui-icon-btn size-6 hover:!text-red-300" aria-label=${t('Remove')} @click=${()=>removeExcludeSet(d)}>${icon('x',q(0xc8)+']')}</button>
        </div>`)}
    </section>`;}function corrections(){const s=_9b413ei;if(!ui['correction'+'s'][s(0x87)]||!ui['results'][s(0x87)])return'';return html`
    <div class="mb-2.5 flex gap-2 rounded-md border border-amber-300/20 bg-amber-300/[0.07] px-2.5 py-1.5 text-[11.5px] leading-relaxed text-zinc-300">
      ${icon(s(0x9f)+s(0xba),'mt-0.5\x20shr'+'ink-0\x20text'+s(0xe7)+'xt-amber-3'+'00')}
      <div class="min-w-0">
        <span class="text-zinc-400">${t(s(0xbe)+'es')}</span>
        ${ui['correction'+'s'][s(0xf7)](a=>html`
          <div class="truncate">
            <span class="font-mono text-zinc-500 line-through">${a[s(0xce)]}</span>
            ${icon(s(0x9c)+'t','mx-1\x20text-'+s(0xc4)+'t-zinc-500')}
            <span class="font-medium text-amber-100">${a[s(0xff)]['join'](s(0x91))}</span>
          </div>`)}
      </div>
    </div>`;}function render(){const u=_9b413ei,a=ui[u(0xdb)],b=ui[u(0x90)][u(0x87)];return html`
    <div class="search-header sticky -top-2.5 z-10 -mx-2.5 -mt-2.5 mb-2.5 border-b border-line bg-panel-solid/95 px-2.5 pt-2.5 pb-2.5 backdrop-blur">
      <div class="relative">
        ${icon('search',cls('pointer-ev'+u(0x89)+u(0xa6)+u(0xfc)+u(0xc2)+u(0xf1)+u(0x92)+u(0xa5),a?u(0xd2)+'00':u(0x86)+'500'))}
        <input type="search" class="ui-input ui-input-lg search-main-input h-9 pr-16 pl-8 [&::-webkit-search-cancel-button]:hidden" placeholder=${t(u(0xe1))}
          spellcheck="false" autocomplete="off" value=${a} @input=${c=>setQuery(c[u(0xb3)][u(0xe2)]?ui[u(0xdb)]:c['target'][u(0xd8)])}>
        <div class="absolute inset-y-0 right-1 flex items-center">
          ${ui[u(0xf8)]&&a?icon(u(0xfe),{'spin':!![],'class':u(0xb7)+'[13px]\x20tex'+u(0xbd)}):a?html`<button type="button" class="ui-icon-btn size-7" aria-label=${t(u(0x100))} @click=${clear}>${icon('x',u(0xc8)+']')}</button>`:''}
          <button type="button" class="ui-icon-btn size-7" aria-label=${t(u(0xaa))} data-tip=${t(u(0xaa))} data-tip-side="bottom" data-tip-hover
            @click=${()=>switchPane(u(0xeb)+'p')}>${icon(u(0xa7)+'p',u(0xc8)+']')}</button>
        </div>
      </div>
    </div>

    ${keptGroups()}

    ${a?'':html`
      <!-- Nothing searched yet: the Sheikah eye, and a few queries to try. -->
      <div class="flex flex-col items-center gap-5 pt-6 pb-4">
        <span class="hy-sheikah-eye w-24 text-sky-400/20" aria-hidden="true"></span>
        <div class="flex flex-wrap justify-center gap-1.5">
          ${SEARCH_EXAMPLES[u(0xf7)](([c,d])=>html`
            <button type="button" title=${t(d)} @click=${()=>tryQuery(t(c))}
              class="cursor-pointer rounded-full border border-line bg-black/25 px-2.5 py-1 font-mono text-[11.5px] text-zinc-300 transition-colors hover:border-sky-400/50 hover:bg-sky-400/10 hover:text-sky-100">${t(c)}</button>`)}
        </div>
      </div>`}

    ${!a?'':html`
      <section class="search-results">
        ${!ui['searching']&&!b?html`
          <div class="py-8 text-center">
            ${icon(u(0xd4),u(0xfd)+u(0x95)+u(0xc0))}
            <p class="text-sm text-zinc-400">${ui[u(0xe6)+'ed']?t(u(0x85)+u(0xaf)+u(0xe4)+'ery.'):t(u(0x83)+'.')}</p>
          </div>`:''}
        ${corrections()}
        ${b?html`
          <div>
            <div class="mb-2.5 flex items-center gap-1">
              <span class="mr-auto text-[11px] text-zinc-400 tabular-nums">
                ${b>=MAX_SEARCH_RESULTS?t(u(0xda)+u(0x99)+u(0xd5)+u(0xb1),{'n':MAX_SEARCH_RESULTS}):t('{n}\x20result'+'s',{'n':b})}
              </span>
              <button type="button" class="ui-icon-btn" aria-label=${t(u(0xa2))} data-tip=${t('Hide')} data-tip-side="bottom" data-tip-hover @click=${exclude}>${icon(u(0xbc),u(0xc8)+']')}</button>
              <button type="button" class="ui-icon-btn" aria-label=${t(u(0xd6))} data-tip=${t(u(0xd6))} data-tip-side="bottom" data-tip-hover @click=${linkSearch}>${icon('link','text-[14px'+']')}</button>
              <button type="button" class="ui-btn ui-btn-primary ml-1" @click=${keep}>${icon(u(0xe9),u(0xc6)+']')} ${t('Add\x20to\x20map')}</button>
            </div>
            ${results()}
          </div>`:''}
      </section>`}`;}function help(){const v=_9b413ei,a=DEFAULT_COLUMNS[v(0xa1)](b=>b!==v(0x84))[v(0xa4)](',\x20');return html`
    <div>
      <h4 class="ui-section-title">${t(v(0x98))}</h4>
      <dl class="ui-help mb-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
        ${SEARCH_SYNTAX['map'](([b,c])=>html`<dt><code class="whitespace-nowrap">${b}</code></dt><dd>${t(c)}</dd>`)}
      </dl>
      <p class="ui-help mb-2">${t(v(0x88)+v(0x101)+v(0xb8)+v(0xd1)+v(0xb2)+'onal\x20Chine'+'se,\x20whatev'+v(0xf5)+v(0xae)+v(0xf2))}</p>

      <h4 class="ui-section-title">${t(v(0xf3))}</h4>
      <ul class="mb-2 space-y-1.5">
        ${SEARCH_EXAMPLES[v(0xf7)](([b,c])=>html`
          <li>
            <button type="button" @click=${()=>{const w=v;switchPane(w(0xf0)),tryQuery(t(b));}}
              class="cursor-pointer rounded border border-line bg-black/25 px-1.5 py-0.5 text-left font-mono text-[11.5px] text-sky-300 transition-colors hover:border-sky-400/50 hover:bg-sky-400/10">${t(b)}</button>
            <div class="ui-help mt-0.5 pl-0.5">${t(c)}</div>
          </li>`)}
      </ul>

      <h4 class="ui-section-title">${t(v(0xb0))}</h4>
      <p class="ui-help mb-2">${t('A\x20word\x20wit'+'hout\x20a\x20fie'+v(0xa0)+v(0xa8)+v(0xf9)+'h\x20IDs.',{'fields':a})}</p>

      <div class="ui-help space-y-0.5">
        ${SEARCH_COLUMNS[v(0xf7)](([b,c])=>html`<code>${b}</code>: <span>${raw(t(c))}</span><br>`)}

        <details class="my-1 ml-3" open=${helpOpen[v(0xcc)]} @toggle=${(b,c)=>helpOpen[v(0xcc)]=c[v(0xc7)]}>
          <summary>${t(v(0x96))}</summary>
          <ul class="mt-1 list-disc pl-5 text-[11.5px] text-zinc-400">
            ${CASTLE_LOCATIONS[v(0xf7)](b=>html`<li>${t(b)}</li>`)}
          </ul>
        </details>

        <code>korok_type</code>: ${t(v(0x97)+v(0xfa))}<br>
        <details class="my-1 ml-3" open=${helpOpen['korokTypes']} @toggle=${(b,c)=>helpOpen[v(0x8f)]=c[v(0xc7)]}>
          <summary>${t(v(0x94)+'s')}</summary>
          <ul class="mt-1 list-disc pl-5 text-[11.5px] text-zinc-400">
            ${KOROK_TYPES['map'](([b,c])=>html`
              <li>${t(b)}${c?html`<ul class="list-[circle] pl-4"><li>${t(c)}</li></ul>`:''}</li>`)}
          </ul>
        </details>
      </div>
      <p class="ui-help mb-2">${raw(t(v(0xe8)+v(0xc1)))}</p>

      <button type="button" class="ui-btn ui-btn-secondary ui-btn-block mt-4" @click=${()=>switchPane('search')}>${icon('chevron-le'+'ft',v(0xc6)+']')} ${t(v(0xab))}</button>
    </div>`;}registerPane({'id':'search','order':0xa,'icon':_9b413ei(0xf0),'label':'Search','render':render}),registerPane({'id':'search-hel'+'p','order':0xb,'hidden':!![],'parent':_9b413ei(0xf0),'label':_9b413ei(0xaa),'render':help,'beforeTitle':()=>html`<button type="button" class="ui-icon-btn -ml-1.5 text-[15px]" aria-label=${t('Back')} @click=${()=>switchPane(_9b413ei(0xf0))}>${icon(_9b413ei(0xe3))}</button>`});