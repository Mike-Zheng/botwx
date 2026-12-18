/*! Sheikah+ © 2026 mikezheng. All rights reserved. This file is compiled output: no part of it may be reproduced, distributed or modified without prior written permission, and it may not be used to train machine learning or AI models. Unofficial fan project, not affiliated with or endorsed by Nintendo. The Legend of Zelda: Breath of the Wild is a trademark of Nintendo. */
function _9b413eb(a,b){a=a-(-0x14*-0x1ba+0xbc5*-0x2+0x1*-0xa44);const c=_9b413ea();let d=c[a];if(_9b413eb['HFjIng']===undefined){var e=function(h){const i='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=';let j='',l='';for(let m=0x269e+-0x1*-0xceb+-0x3389,n,o,p=-0x22d5*-0x1+-0x869*0x4+-0x131;o=h['charAt'](p++);~o&&(n=m%(0x9bd+0xf6d*0x2+-0x2893)?n*(0xc*-0xd3+0xdb*-0x1a+0x2062)+o:o,m++%(-0x7b8+-0x2*0x22f+-0xc1a*-0x1))?j+=String['fromCharCode'](0x22df+0x303*0x6+0xda*-0x3d&n>>(-(-0x6b1+-0x86b*0x2+0x4b5*0x5)*m&0x1*-0x966+-0x6c0+0x102c)):-0x687+-0x1*0x91f+0xfa6){o=i['indexOf'](o);}for(let q=0x1*-0x836+0xf38+0x2e*-0x27,r=j['length'];q<r;q++){l+='%'+('00'+j['charCodeAt'](q)['toString'](-0x29*0xdb+-0x1*-0x224f+-0x1*-0xd4))['slice'](-(-0x1061+-0x11c3*0x1+-0x1*-0x2226));}return decodeURIComponent(l);};_9b413eb['clQWtK']=e,_9b413eb['xnnoHn']={},_9b413eb['HFjIng']=!![];}const f=c[-0x21a*-0x2+0x65*-0x4+-0xc*0x38];_9b413eb['SYvFvw']!==f&&(_9b413eb['xnnoHn']={},_9b413eb['SYvFvw']=f);const g=_9b413eb['xnnoHn'][a];return g===undefined?(d=_9b413eb['clQWtK'](d),_9b413eb['xnnoHn'][a]=d):d=g,d;}const _9b413ew=_9b413eb;(function(a,b){const h=_9b413eb,c=a();while(!![]){try{const d=-parseInt(h(0x12f))/(-0x61c*0x3+-0x90*-0x39+0x5*-0x2bf)+parseInt(h(0xe5))/(0xc76+-0xb77+-0xfd)+parseInt(h(0xd7))/(-0x15a5+-0xd77+0x231f)+-parseInt(h(0x120))/(-0x3b9*-0x9+-0x14d6*-0x1+-0x1*0x3653)*(-parseInt(h(0xc4))/(0xe*0x265+-0x1*-0x1247+-0x33c8))+-parseInt(h(0xee))/(-0x1*0x158a+-0x1175+0x2705)*(-parseInt(h(0xc8))/(0xa6c+-0xc2*0x4+-0x75d))+parseInt(h(0xd2))/(0xa*-0x8a+0x16bd+-0x1151)*(-parseInt(h(0xde))/(-0x115d+0x1d63+0x117*-0xb))+-parseInt(h(0x12d))/(-0x146b+-0x185+-0x1*-0x15fa);if(d===b)break;else c['push'](c['shift']());}catch(e){c['push'](c['shift']());}}}(_9b413ea,-0x2*-0x420b7+0x496b+-0x42b*0x74));import{addExcludeSet,excludeSets,groups,removeExcludeSet,removeGroup,setGroupEnabled}from'../app/groups.js';import{focusSearchBox,keepResults,linkSearch,MAX_SEARCH_RESULTS,openResult,setQuery,switchPane,ui}from'../app/mapApp.js';import{registerPane}from'../app/panes.js';import{cls,html,raw}from'../core/html.js';import{reactive,watch}from'../core/reactive.js';import{t}from'../i18n/index.js';import{CASTLE_LOCATIONS,KOROK_TYPES,SEARCH_COLUMNS,SEARCH_EXAMPLES,SEARCH_SYNTAX}from'../i18n/labels.js';import{objectName}from'../services/objects.js';import{DEFAULT_COLUMNS}from'../services/StaticRadar.js';import{icon}from'../ui/icons.js';import{objectInfo}from'../ui/objectInfo.js';function tryQuery(a){setQuery(a),focusSearchBox();}const PREVIEW=0x269e+-0x1*-0xceb+-0x3386,local=reactive({'expanded':new Set()});watch(()=>ui['results'],()=>local['expanded']=new Set());const helpOpen={'locations':![],'korokTypes':![]};watch(()=>ui['activePane'],a=>{const i=_9b413eb;if(a)return;local[i(0xbe)]=new Set(),helpOpen[i(0x119)]=![],helpOpen[i(0xc0)]=![];});function resultGroups(){const j=_9b413eb,a=new Map();return ui[j(0x118)]['forEach']((b,c)=>{const k=j,d=objectName(b,!![]);if(!a[k(0xeb)](d))a[k(0xfa)](d,{'label':d,'items':[]});a['get'](d)['items']['push']({'obj':b,'index':c});}),[...a['values']()];}function toggleExpanded(a){const l=_9b413eb,b=new Set(local[l(0xbe)]);if(!b[l(0xbd)](a))b['add'](a);local[l(0xbe)]=b;}function results(){const m=_9b413eb,a=resultGroups(),b=a[m(0x104)]===-0x22d5*-0x1+-0x869*0x4+-0x130;return html`
    <div class="space-y-2">
      ${a[m(0xf2)](c=>{const n=m,d=local['expanded'][n(0xeb)](c[n(0x102)]),e=b||d?c[n(0x101)]:c[n(0x101)][n(0x114)](0x9bd+0xf6d*0x2+-0x2897,PREVIEW);return html`
          <section key=${c[n(0x102)]} class="overflow-hidden rounded-lg border border-line bg-white/[0.025]">
            <header class="flex h-8 items-center gap-2 border-b border-line/70 bg-white/[0.03] px-2.5">
              <h3 class="min-w-0 flex-1 truncate text-[13px] font-medium text-zinc-50" title=${c[n(0x102)]}>${c['label']}</h3>
              <span class="shrink-0 rounded bg-white/8 px-1.5 text-[11px] text-zinc-400 tabular-nums">${c[n(0x101)]['length']}</span>
            </header>
            ${e[n(0xf2)](({obj:f,index:g})=>objectInfo({'obj':f,'key':f[n(0x110)],'isStatic':![],'hideName':!![],'className':n(0x108)+n(0xc7),'onClick':()=>openResult(g)}))}
            ${c[n(0x101)][n(0x104)]>PREVIEW&&!b?html`
              <button type="button" @click=${()=>toggleExpanded(c[n(0x102)])}
                class="flex w-full cursor-pointer items-center justify-center gap-1 border-t border-line/70 py-1 text-[11px] text-sky-300 hover:bg-sky-400/10">
                ${icon(d?'chevron-up':n(0x113)+'wn',n(0x117)+']')}
                ${d?t(n(0xc5)):t(n(0xec),{'n':c[n(0x101)]['length']-PREVIEW})}
              </button>`:''}
          </section>`;})}
    </div>`;}async function keep(){await keepResults();}function exclude(){const a=ui['query'];setQuery(''),addExcludeSet(a);}function clear(){const o=_9b413eb;setQuery(''),document[o(0xfc)+o(0x106)](o(0x122)+o(0xc3))?.[o(0x115)]();}function keptGroups(){const p=_9b413eb,a=groups(),b=a[p(0xc6)](d=>d['source']==='search'),c=excludeSets()[p(0xc6)](d=>!d[p(0x11a)]);if(!b[p(0x104)]&&!c[p(0x104)])return'';return html`
    <section class="search-groups ui-card mb-3 divide-y divide-line">
      ${b[p(0xf2)](d=>{const q=p,e=q(0xea)+q(0xed)+'-'+a[q(0xe2)](d);return html`
        <div class="search-group flex items-center gap-2 px-2.5 py-1.5" key=${q(0xff)+d['id']}>
          <input type="checkbox" class="ui-switch" id=${e} checked=${d[q(0xf4)]} aria-label=${d[q(0x102)]}
            @change=${f=>setGroupEnabled(d,f[q(0xdf)][q(0x124)])}>
          <span class="size-2.5 shrink-0 rounded-full ring-1 ring-black/40" style=${{'backgroundColor':d['color']}}></span>
          <label class="min-w-0 flex-1 cursor-pointer truncate font-mono text-[11.5px]" for=${e} title=${d['label']}>${d[q(0x102)]}</label>
          <span class="shrink-0 rounded bg-white/8 px-1.5 text-[11px] text-zinc-400 tabular-nums">${d[q(0x12a)]}</span>
          ${d[q(0xe4)]?html`<button type="button" class="ui-icon-btn size-6" aria-label=${t(q(0xdc))} @click=${()=>setQuery(d[q(0xe4)])}>${icon(q(0xd3),q(0xba)+']')}</button>`:''}
          <button type="button" class="ui-icon-btn size-6 hover:!text-red-300" aria-label=${t(q(0xe7))} @click=${()=>removeGroup(d)}>${icon('x',q(0xca)+']')}</button>
        </div>`;})}
      ${c[p(0xf2)]((d,e)=>html`
        <div class="search-group flex items-center gap-2 px-2.5 py-1.5" key=${p(0xf7)+e}>
          <span class="flex w-7 justify-center">${icon(p(0xf6),p(0xba)+p(0x11f)+'c-500')}</span>
          <span class="min-w-0 flex-1 truncate font-mono text-[11.5px] text-zinc-400" title=${d[p(0x102)]}>${d[p(0x102)]}</span>
          <span class="shrink-0 rounded bg-white/8 px-1.5 text-[11px] text-zinc-400 tabular-nums">${d[p(0x12a)]}</span>
          <button type="button" class="ui-icon-btn size-6 hover:!text-red-300" aria-label=${t(p(0xe7))} @click=${()=>removeExcludeSet(d)}>${icon('x',p(0xca)+']')}</button>
        </div>`)}
    </section>`;}function _9b413ea(){const x=['s29YB2SGvhLWzq','DwX0CY4','C2v0','BxqTmc41ihnOCG','CxvLCNLtzwXLyW','C2vHCMnOlwHLBa','C2vHCMnOlxG','z3jVDxa','C2uSihDOyxrLDG','AxrLBxm','BgfIzwW','DMfSDwu','BgvUz3rO','nhb4xq','Dg9Y','lZiGDgv4Dc1Bmq','C2vHCMnOlxjLCW','CgX1CW','ic8G','zxjMywnLigXHBG','yxjYB3CTBgvMDa','sgvSCa','rxHHBxbSzxm','y2HLDNjVBI1Szq','B2jQAwq','BIbfBMDSAxnOla','tg9JyxrPB25Z','y2HLDNjVBI1KBW','C2XPy2u','zM9JDxm','ywjZB2X1DguGDa','Dgv4Dc1BmtjWEa','CMvZDwX0CW','Bg9JyxrPB25Z','AgLKzgvU','y29YCMvJDgLVBG','B3iGvhjHzgL0Aq','wZiYChHDihrLEa','qMfJAW','xsb0zxH0lxPPBG','mta0DgHvDwD1','Bg9Hzcb0AguGCW','lNnLyxjJAc1Tyq','s29YB2SGChv6EG','y2HLy2TLza','FsWGyw5KigHHCW','Cg9PBNrLCI1LDG','BgvZ','B3aTms8YigXLzG','BgqGC2vHCMnOzq','C2L6zq','q2XLyxi','AcbjrhmU','nZaWmdq1mhzzthHdsG','Dgv4Dc1ZA3KTmW','ndK2ntq1u1jAuxzV','Dgv4Dc1BmtnWEa','rMLLBgrZ','B25HBcbdAgLUzq','zgvSzxrL','zxHWyw5Kzwq','Bwf0y2HLCW','A29YB2TuExbLCW','EhqTyw1IzxiTmW','EsbHz2fPBI4','Aw4TAw5WDxq','mtm3ndu1s1PfzKfp','u2HVDYbSzxnZ','zMLSDgvY','DwX0lxjVDW','n0z6Cg9Uva','AM9PBG','Dgv4Dc1BmtrWEa','BNnSyxrLlxKTmq','lvSXm3b4xsb0zq','DgvYBq','y29TCg9ZAw5N','E259ihjLC3vSDa','C2vHCMnOAw5N','u2HVD2LUzYbVBG','ntm2zKD6q3Lq','C3f1yxjLlxbLBG','tgLUAW','Dc16Aw5JltuWma','Dc0YlJuGlxrYyq','mteZnde3nhzrq3zRDG','y2LYy2XLlwHLBa','BgLUAW','D2fUzc1ZCgfYAW','wZeXChHDihrLEa','rwrPDa','y2fSAw5N','otGZn2DftKfYqq','DgfYz2v0','BxGTmsb0zxH0lq','C2vHCMnO','Aw5KzxHpzG','Dc16Aw5JltyWma','CxvLCNK','ndyXmZzRt2zsu3q','tMfTzxmGy2fUia','uMvTB3zL','Bg9HzgvY','zgf0yq','C2vHCMnOlwDYBW','AgfZ','E259ig1VCMu','DxaTzw5HyMXLza','mZuZotK0mgnxv3fkBG','AhrTBc5OzwXWuW','CZOGE2zPzwXKCW','DxiGy29UBMvJDa','BwfW','zwfYy2GGzgf0yq','zw5HyMXLza','qwrKihrVig1HCa','zxLLlw9MzG','zxHJBhvKzq'];_9b413ea=function(){return x;};return _9b413ea();}function corrections(){const r=_9b413eb;if(!ui[r(0x11b)+'s'][r(0x104)]||!ui[r(0x118)][r(0x104)])return'';return html`
    <div class="mb-2.5 flex gap-2 rounded-md border border-amber-300/20 bg-amber-300/[0.07] px-2.5 py-1.5 text-[11.5px] leading-relaxed text-zinc-300">
      ${icon(r(0xda)+r(0x127),r(0xfb)+'ink-0\x20text'+r(0xcc)+r(0xc1)+'00')}
      <div class="min-w-0">
        <span class="text-zinc-400">${t('Near\x20match'+'es')}</span>
        ${ui[r(0x11b)+'s'][r(0xf2)](a=>html`
          <div class="truncate">
            <span class="font-mono text-zinc-500 line-through">${a[r(0xcd)]}</span>
            ${icon('arrow-righ'+'t',r(0xe0)+r(0xdb)+r(0xd5))}
            <span class="font-medium text-amber-100">${a[r(0xbf)][r(0xc9)](r(0x10a))}</span>
          </div>`)}
      </div>
    </div>`;}function render(){const s=_9b413eb,a=ui[s(0xe4)],b=ui[s(0x118)][s(0x104)];return html`
    <div class="search-header sticky -top-2.5 z-10 -mx-2.5 -mt-2.5 mb-2.5 border-b border-line bg-panel-solid/95 px-2.5 pt-2.5 pb-2.5 backdrop-blur">
      <div class="relative">
        ${icon(s(0xe1),cls(s(0x126)+'ents-none\x20'+s(0x116)+s(0x128)+s(0xd6)+s(0xcb)+s(0x107)+s(0x105),a?s(0x12e)+'00':'text-zinc-'+'500'))}
        <input type="search" class="ui-input ui-input-lg search-main-input h-9 pr-16 pl-8 [&::-webkit-search-cancel-button]:hidden" placeholder=${t('Search')}
          spellcheck="false" autocomplete="off" value=${a} @input=${c=>setQuery(c['target'][s(0xce)]?ui['query']:c[s(0xdf)][s(0x103)])}>
        <div class="absolute inset-y-0 right-1 flex items-center">
          ${ui[s(0xd0)]&&a?icon(s(0xe8),{'spin':!![],'class':'mr-1\x20text-'+'[13px]\x20tex'+'t-zinc-500'}):a?html`<button type="button" class="ui-icon-btn size-7" aria-label=${t(s(0x12b))} @click=${clear}>${icon('x','text-[14px'+']')}</button>`:''}
          <button type="button" class="ui-icon-btn size-7" aria-label=${t('Help')} data-tip=${t(s(0x10d))} data-tip-side="bottom" data-tip-hover
            @click=${()=>switchPane(s(0xfd)+'p')}>${icon(s(0xd8)+'p',s(0xca)+']')}</button>
        </div>
      </div>
    </div>

    ${keptGroups()}

    ${a?'':html`
      <!-- Nothing searched yet: the Sheikah eye, and a few queries to try. -->
      <div class="flex flex-col items-center gap-5 pt-6 pb-4">
        <span class="hy-sheikah-eye w-24 text-sky-400/20" aria-hidden="true"></span>
        <div class="flex flex-wrap justify-center gap-1.5">
          ${SEARCH_EXAMPLES[s(0xf2)](([c,d])=>html`
            <button type="button" title=${t(d)} @click=${()=>tryQuery(t(c))}
              class="cursor-pointer rounded-full border border-line bg-black/25 px-2.5 py-1 font-mono text-[11.5px] text-zinc-300 transition-colors hover:border-sky-400/50 hover:bg-sky-400/10 hover:text-sky-100">${t(c)}</button>`)}
        </div>
      </div>`}

    ${!a?'':html`
      <section class="search-results">
        ${!ui[s(0xd0)]&&!b?html`
          <div class="py-8 text-center">
            ${icon(s(0xfe),'mb-2\x20text-'+s(0x11d)+s(0xe3))}
            <p class="text-sm text-zinc-400">${ui['searchFail'+'ed']?t('Could\x20not\x20'+s(0x121)+s(0xf3)+'.\x20Check\x20yo'+s(0xf1)+'ion\x20and\x20tr'+s(0xc2)):t('No\x20results'+'.')}</p>
          </div>`:''}
        ${corrections()}
        ${b?html`
          <div>
            <div class="mb-2.5 flex items-center gap-1">
              <span class="mr-auto text-[11px] text-zinc-400 tabular-nums">
                ${b>=MAX_SEARCH_RESULTS?t(s(0xd1)+'ly\x20the\x20fir'+'st\x20{n}\x20res'+s(0xf9),{'n':MAX_SEARCH_RESULTS}):t(s(0xcf)+'s',{'n':b})}
              </span>
              <button type="button" class="ui-icon-btn" aria-label=${t('Hide')} data-tip=${t('Hide')} data-tip-side="bottom" data-tip-hover @click=${exclude}>${icon(s(0xf6),s(0xca)+']')}</button>
              <button type="button" class="ui-icon-btn" aria-label=${t(s(0xd4))} data-tip=${t(s(0xd4))} data-tip-side="bottom" data-tip-hover @click=${linkSearch}>${icon(s(0xd9),'text-[14px'+']')}</button>
              <button type="button" class="ui-btn ui-btn-primary ml-1" @click=${keep}>${icon(s(0x109),s(0xba)+']')} ${t(s(0xf5))}</button>
            </div>
            ${results()}
          </div>`:''}
      </section>`}`;}function help(){const u=_9b413eb,a=DEFAULT_COLUMNS[u(0xc6)](b=>b!==u(0xe9))[u(0xc9)](',\x20');return html`
    <div>
      <h4 class="ui-section-title">${t('Syntax')}</h4>
      <dl class="ui-help mb-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
        ${SEARCH_SYNTAX['map'](([b,c])=>html`<dt><code class="whitespace-nowrap">${b}</code></dt><dd>${t(c)}</dd>`)}
      </dl>
      <p class="ui-help mb-2">${t(u(0xe6)+'be\x20typed\x20i'+u(0x111)+'\x20Japanese\x20'+u(0x11c)+u(0xbc)+u(0x100)+'er\x20the\x20int'+u(0x10b)+'guage\x20is.')}</p>

      <h4 class="ui-section-title">${t(u(0x10e))}</h4>
      <ul class="mb-2 space-y-1.5">
        ${SEARCH_EXAMPLES['map'](([b,c])=>html`
          <li>
            <button type="button" @click=${()=>{const v=u;switchPane(v(0xe1)),tryQuery(t(b));}}
              class="cursor-pointer rounded border border-line bg-black/25 px-1.5 py-0.5 text-left font-mono text-[11.5px] text-sky-300 transition-colors hover:border-sky-400/50 hover:bg-sky-400/10">${t(b)}</button>
            <div class="ui-help mt-0.5 pl-0.5">${t(c)}</div>
          </li>`)}
      </ul>

      <h4 class="ui-section-title">${t(u(0xbb))}</h4>
      <p class="ui-help mb-2">${t('A\x20word\x20wit'+'hout\x20a\x20fie'+u(0x129)+u(0xf0)+u(0x125)+u(0x12c),{'fields':a})}</p>

      <div class="ui-help space-y-0.5">
        ${SEARCH_COLUMNS[u(0xf2)](([b,c])=>html`<code>${b}</code>: <span>${raw(t(c))}</span><br>`)}

        <details class="my-1 ml-3" open=${helpOpen[u(0x119)]} @toggle=${(b,c)=>helpOpen[u(0x119)]=c['open']}>
          <summary>${t(u(0x112))}</summary>
          <ul class="mt-1 list-disc pl-5 text-[11.5px] text-zinc-400">
            ${CASTLE_LOCATIONS[u(0xf2)](b=>html`<li>${t(b)}</li>`)}
          </ul>
        </details>

        <code>korok_type</code>: ${t(u(0x123)+'le\x20type')}<br>
        <details class="my-1 ml-3" open=${helpOpen[u(0xc0)]} @toggle=${(b,c)=>helpOpen[u(0xc0)]=c['open']}>
          <summary>${t(u(0xf8)+'s')}</summary>
          <ul class="mt-1 list-disc pl-5 text-[11.5px] text-zinc-400">
            ${KOROK_TYPES['map'](([b,c])=>html`
              <li>${t(b)}${c?html`<ul class="list-[circle] pl-4"><li>${t(c)}</li></ul>`:''}</li>`)}
          </ul>
        </details>
      </div>
      <p class="ui-help mb-2">${raw(t(u(0xef)+u(0xdd)))}</p>

      <button type="button" class="ui-btn ui-btn-secondary ui-btn-block mt-4" @click=${()=>switchPane(u(0xe1))}>${icon(u(0x10f)+'ft',u(0xba)+']')} ${t(u(0x11e))}</button>
    </div>`;}registerPane({'id':'search','order':0xa,'icon':'search','label':'Search','render':render}),registerPane({'id':_9b413ew(0xfd)+'p','order':0xb,'hidden':!![],'parent':_9b413ew(0xe1),'label':'Help','render':help,'beforeTitle':()=>html`<button type="button" class="ui-icon-btn -ml-1.5 text-[15px]" aria-label=${t('Back')} @click=${()=>switchPane(_9b413ew(0xe1))}>${icon(_9b413ew(0x10c))}</button>`});