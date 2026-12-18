/*! Sheikah+ © 2026 mikezheng. All rights reserved. This file is compiled output: no part of it may be reproduced, distributed or modified without prior written permission, and it may not be used to train machine learning or AI models. Unofficial fan project, not affiliated with or endorsed by Nintendo. The Legend of Zelda: Breath of the Wild is a trademark of Nintendo. */
const _beee8co=_beee8cb;(function(a,b){const n=_beee8cb,c=a();while(!![]){try{const d=-parseInt(n(0x196))/(0xeae+-0x14a9+0x5fc)+parseInt(n(0x193))/(0x338+0x43f*-0x1+0x109)+parseInt(n(0x1a5))/(-0x300+0x205e+-0x1d5b)+-parseInt(n(0x21d))/(-0x678*0x1+-0x1dce+0x244a)*(-parseInt(n(0x19f))/(-0x2b8+0xd1d+-0xa60))+parseInt(n(0x1a8))/(-0x1f88*-0x1+0x14*-0x3a+-0x1*0x1afa)*(-parseInt(n(0x1b6))/(0x2*0xb43+-0x16de+0x13*0x5))+-parseInt(n(0x1a0))/(0x10f*0xb+-0x1f0c+0x136f)+parseInt(n(0x1d3))/(0x21db+-0x11d0*-0x2+-0x4572)*(parseInt(n(0x21b))/(0x75a+-0x22+-0x72e));if(d===b)break;else c['push'](c['shift']());}catch(e){c['push'](c['shift']());}}}(_beee8ca,0x1c2*-0x14f+-0x2b66d+0x84f90));import{groupColor,isPending,toggleGroup}from'../app/groups.js';import{clearLayers,layerSections,removeLayerItem,removeLayerSection,resetLayerView,toggleHideAll,toggleLayerItem,toggleSolo,ui}from'../app/mapApp.js';import{registerExtra}from'../app/panes.js';import{cls,html}from'../core/html.js';import{reactive}from'../core/reactive.js';import{SEARCH_PRESETS}from'../data/searchPresets.js';import{t}from'../i18n/index.js';import{dropdown}from'../ui/dropdown.js';function _beee8ca(){const z=['mcbIywnRzhjVCa','ihjLBgf0AxzLia','ihbVAw50zxiTzq','ANvZDgLMEs1LBG','yxvSDa','zxjMBg93lwHPza','zxLLlw9MzG','oMP1C3rPzNKTzq','nJaW','ywX0s2v5','CMLNAhq','BtPTyI0Y','lvSXmNb4xsb0zq','uMvTB3zLigzYBW','rxnJyxbL','BwuGDg8GCMvTBW','DY0YEgWGC2HHza','DgfYz2v0','Bwf4lwGTnIbTyq','mNjLBsLDihCTwW','BgvUz3rO','yMCTyw1IzxiTmW','ChjLC2v0CW','lteUnsb0zxH0lq','lwz1BgWGBwf4lq','Dw5KzwqTzNvSBa','B3bHy2L0Es00nq','DgHPCYbNCM91Ca','Bwf4lxnToNrVCa','DMuGAxqUiefSDa','A3KTmtaW','zMLSDgvY','ndq1nZbhBNbsANi','B3CTyMXHy2SVnG','mJy1otzmz1bpvKG','Dgv4Dc1BmtrWEa','u2HVDYbVBMX5ia','ltiGBwf4lxnToG','CYbIzwvUigfKza','q2XVC2u','yMCTC2T5ltqWma','C3rVCfbYB3bHzW','BwfWlwXHEwvYCW','mcbZAgfKB3CTEa','C2L6zs0YlJuGCW','y3qTy29UDgfPBG','yM9YzgvYlwXPBG','zxH0lxnREs0Zma','DgvTCY1Jzw50zq','zc1SzYbZAgfKBW','yM9YzgvYlxrHBG','zxH0lxDOAxrL','Bgv4igGTosbJDq','Dgv4Dc1ZA3KTmW','ChjLC2v0CY0','sgLKzsbHBgW','CNmGAg92zxi6Da','mJi2mdaWBxvuDuzK','zwqGDg8GDgHLia','DhjHBNnPDgLVBG','ndiXmti4Cg5Lr3np','BhK6ihTUyw1LFq','y29SB3i','Bwf4lwGTwZyWza','C29SB0LK','CMvKDwnL','EhqTEMLUyY00ma','BwfW','lwfTyMvYlteWma','odvnDe5OCee','nta5nZzzz2zWB2i','DMHDihnToMjVDa','DgvYigL0zw1Zlq','DxjZB3iTCg9PBG','AxrLBxm','mtiZmJa3m0TxBgzQCa','mZaW','ChjLC2v0','mtiZodryB3zMD3e','BgfIzwW','igDYyxLZy2fSzq','zMXLEcbOltKGyW','Bg9HzgvY','tM90AgLUzYbOyq','zg9JA0jVDhrVBq','BIbZAxPLlty','iokaLca','AwnVBG','oMjNlxDOAxrLlW','CIbYB3vUzgvKlq','tgf5zxjZ','q2XLyxi','mJK0D1nzu2jQ','ixrLEhqTyw1Izq','AhjPBMSTmcbYBW','CI0Zmda','k2nSAwnRihnOBW','B3bLBG','zxLL','uMvZDg9Yzq','y2fSyYGXmdb2DW','yM90Dg9T','lwnVBg9YCW','EhqTEMLUyY0Yma','y291BNq','CYbNCM91CcbMCG','zMLUza','y29UzMLYBwLUzW','zsbIzY1IBgfJAW','AhKTCgfUzwWGzG','C2vJDgLVBJO','ChjLDMvUDerLzG','ywn0AxzL','Dgv4Dc1HBwjLCG','z3jVDxaVCM93ia','zw50zxiGz2fWlq','B3bHy2L0Es0Znq','CMLUzY1IBgfJAW','yMvYltmWmc84ma','Dgv4Dc1BmtfWEa','uMvTB3zLihrOAq','mtG5AeXSDe9d','lwjSDxiTBwq','y2TKCM9WlwjSDq','yxrPB24','Dgv4Dc1BmtnWEa','BcbZAgfKB3CTyG','A2v5','BwfWihLLDc4','lZqW','CxvLCNK','Dgv4Dc1BmtvWEa','Dgv4Dc14CYb0zq','C29Tzq','ig1HEc1ZBtPTDa','u2HVDYbHBgW','Dg9Nz2XLCW','u2HVD2LUzYbVBG','yNnVBhv0zsbMBa','Bsb0AguGBwfW','Aw5JBhvKzxm','yxj0','DwKTyNrUihvPlq','wZeXChHDihrHyG','DwKTAwnVBI1IDa','iwjVCMrLCI1HBq','mdaVmJaGDgv4Da','ihbYltaUnsbWBa','zMXLEcbOltCGAq','DgLMEs1Jzw50zq','vhvYBIbHBgWGBW','y2vUDgvYigP1CW','uhjLC2v0CW','igLZigHPzgrLBG','zxiGAxrLBxmTyW','DMvUDhmTyxv0BW','BwLUkde4CMvTla','rxzLCNL0AgLUzW','u3vYzt8','CI1Tzcb0CMfUCW','yM9YzgvYlxnREq'];_beee8ca=function(){return z;};return _beee8ca();}import{icon}from'../ui/icons.js';import{infoTip}from'../ui/widgets.js';const local=reactive({'open':![],'confirmingClear':![]});let confirmTimer=0x9d3+0x2*0xeb1+0x1*-0x2735;const activeKeys=a=>a['items'][_beee8co(0x21a)](b=>b[_beee8co(0x1ca)])['map'](b=>b[_beee8co(0x1d9)]);function onClear(){const p=_beee8co;clearTimeout(confirmTimer);if(!local['confirming'+'Clear']){local[p(0x1c5)+p(0x1b5)]=!![],confirmTimer=setTimeout(()=>local[p(0x1c5)+p(0x1b5)]=![],0x26ca+-0x2*0x595+0x8*-0x1fd);return;}local[p(0x1c5)+'Clear']=![],clearLayers();}function onItemClick(a,b){const q=_beee8co;if(a[q(0x204)]){if(b[q(0x1ca)])toggleSolo(b[q(0x1d9)],[b[q(0x1d9)]]);return;}toggleLayerItem(b[q(0x1d9)]);}function sectionRemoveLabel(a){const r=_beee8co;if(!a[r(0x1e2)])return t(r(0x1d2)+r(0x1c3)+'om\x20the\x20map');return activeKeys(a)[r(0x20f)]?t(r(0x1f0)+'ff'):t(r(0x1f0)+'n');}function presets(a){const s=_beee8co;return html`
    <div class="flex shrink-0 items-center gap-0.5 border-b border-line py-1 pr-1.5 pl-3">
      <span class="mr-auto text-[11px] font-semibold tracking-wide text-zinc-400 uppercase">${t(s(0x1f2))}</span>
      ${SEARCH_PRESETS[s(0x19d)](b=>dropdown({'id':s(0x190)+b[s(0x1b1)],'alignRight':a==='right','button':icon(b[s(0x1b1)],cls('text-[14px'+']',b[s(0x211)][s(0x1df)](c=>groupColor(c['query']))&&s(0x18f)+'00')),'items':()=>b[s(0x211)][s(0x19d)](c=>{const u=s,d=groupColor(c[u(0x1dc)]),e=f=>{const v=u;f[v(0x1c9)+v(0x1ff)](),toggleGroup(c[v(0x1dc)],t(c[v(0x1a9)]),v(0x1a7));};return html`
            <li role="presentation">
              <a role="menuitemcheckbox" href="#" class="ui-menu-item flex items-center gap-2" aria-checked=${String(!!d)} @click=${e}>
                <span class=${cls(u(0x186)+u(0x1b8)+u(0x214)+'\x20ring-1',d?u(0x1cf)+u(0x1db):'ring-zinc-'+u(0x203))}
                  style=${d?{'backgroundColor':d}:null}></span>
                <span class="min-w-0 flex-1">${t(c['label'])}</span>
                ${isPending(c[u(0x1dc)])?icon(u(0x1ac),{'spin':!![],'class':u(0x1d1)+']'}):''}
              </a>
            </li>`;})}))}
    </div>`;}function sectionView(a,b){const w=_beee8co,c=activeKeys(a),d=ui['soloId']===w(0x1c8)+a['id'],e=sectionRemoveLabel(a);return html`
    <div key=${a['id']}>
      <div class="group/sec mt-1.5 mb-1 flex h-6 items-center gap-1 pl-1">
        <h3 class="min-w-0 flex-1 truncate text-[11px] font-semibold tracking-wide text-zinc-400 uppercase">${a[w(0x1a9)]}</h3>
        ${a['toggles']?'':html`<span class="text-[11px] text-zinc-500 tabular-nums">${a[w(0x1a4)][w(0x20f)]}</span>`}
        <button type="button" class=${cls(w(0x1ea)+w(0x1af),d&&w(0x1b7)+w(0x1b9))} disabled=${!c[w(0x20f)]}
          aria-pressed=${String(d)} title=${t(w(0x21f)+w(0x216))} aria-label=${t(w(0x21f)+w(0x216))}
          @click=${()=>toggleSolo(w(0x1c8)+a['id'],c)}>
          ${icon(w(0x20c),w(0x1d7)+']')}
        </button>
        <button type="button" class="ui-icon-btn size-6 hover:!text-red-300" title=${e} aria-label=${e}
          @click=${()=>removeLayerSection(a['id'])}>
          ${icon(a['toggles']?c['length']?w(0x201):w(0x1bc):'x',w(0x21e)+']')}
        </button>
      </div>

      ${a[w(0x1e2)]?html`
        <!-- Fixed markers: always listed, switched on and off. -->
        <div class="grid grid-cols-4 gap-1">
          ${a[w(0x1a4)][w(0x19d)](f=>html`
            <button type="button" key=${f[w(0x1d9)]} title=${f[w(0x1a9)]} aria-pressed=${String(f[w(0x1ca)])} @click=${g=>onItemClick(g,f)}
              class=${cls(w(0x1ab)+w(0x1a3)+w(0x1a2)+w(0x1f1)+w(0x1ef)+w(0x1b3)+'md\x20border\x20'+w(0x195)+w(0x1c0),f[w(0x1ca)]?w(0x1fa)+'-400/50\x20bg'+'-sky-400/1'+'5':w(0x188)+w(0x1c6)+'/25\x20hover:'+w(0x18c)+'/40',f[w(0x1ca)]&&b(f[w(0x1d9)])&&'opacity-40',ui['soloId']===f[w(0x1d9)]&&w(0x1eb)+w(0x1d0))}>
              ${f['image']?html`<img src=${f['image']} alt="" class=${cls(w(0x20d)+'x-w-6\x20obje'+w(0x187),!f[w(0x1ca)]&&w(0x1ce)+w(0x1aa))}>`:''}
              <span class="sr-only">${f[w(0x1a9)]}</span>
            </button>`)}
        </div>`:html`
        <!-- Everything else: listed while on the map, clicked away. -->
        <ul>
          ${a['items'][w(0x19d)](f=>html`
            <li key=${f[w(0x1d9)]} class=${cls(w(0x1cc)+w(0x1ee)+w(0x18a)+'r\x20gap-1.5\x20'+'rounded-md'+w(0x1ed)+'-1.5\x20hover'+w(0x1b2)+'5',(b(f[w(0x1d9)])||f['dimmed'])&&w(0x215))}>
              ${f[w(0x198)]?html`<span class="size-2.5 shrink-0 rounded-full ring-1 ring-black/40" style=${{'backgroundColor':f[w(0x198)]}}></span>`:f['icon']?icon(f[w(0x1b1)],'w-2.5\x20text'+w(0x207)+w(0x19c)+'0'):''}
              <button type="button" class="min-w-0 flex-1 cursor-pointer truncate text-left text-xs text-zinc-200 hover:text-white"
                title=${f[w(0x1a9)]+w(0x1b0)+t(w(0x208)+w(0x1e5))} @click=${g=>onItemClick(g,f)}>${f[w(0x1a9)]}</button>
              ${f['count']!==undefined?html`<span class="shrink-0 text-[11px] text-zinc-500 tabular-nums">${f[w(0x1c2)]}</span>`:''}
              <button type="button" class=${cls(w(0x1ea)+'n\x20size-6',ui[w(0x19a)]===f[w(0x1d9)]&&'!text-ambe'+w(0x1b9))} aria-pressed=${String(ui[w(0x19a)]===f['key'])}
                title=${t(w(0x21f)+'this')} aria-label=${t(w(0x21f)+'this')} @click=${()=>toggleSolo(f[w(0x1d9)],[f[w(0x1d9)]])}>
                ${icon(w(0x20c),w(0x1d7)+']')}
              </button>
              <button type="button" class="ui-icon-btn size-6 hover:!text-red-300" title=${t(w(0x208)+w(0x1e5))} aria-label=${t('Remove\x20fro'+w(0x1e5))}
                @click=${()=>removeLayerItem(f[w(0x1d9)])}>
                ${icon('x',w(0x21e)+']')}
              </button>
            </li>`)}
        </ul>`}
    </div>`;}function render({align:a}){const x=_beee8co,b=layerSections(),{hideAll:c,soloId:d}=ui,e=b[x(0x19b)]((l,m)=>l+activeKeys(m)[x(0x20f)],-0x122+0x4f*0x79+-0x2435),f=b[x(0x19b)]((l,m)=>l+(m[x(0x1e2)]?0xae3*0x1+0x12*-0x179+-0x5d*-0x2b:m['items']['length']),0x1a69+-0x60c+0x1*-0x145d),g=b['find'](l=>d==='section:'+l['id']),h=g?g[x(0x1a9)]:b['flatMap'](l=>l[x(0x1a4)])[x(0x1c4)](l=>l[x(0x1d9)]===d)?.[x(0x1a9)]||'',i=g?activeKeys(g):[d],j=l=>c||!!d&&!i[x(0x1e6)](l),k=l=>{const y=x;if(l[y(0x1d9)]!==y(0x209))return;l[y(0x183)+y(0x1d6)](),local[y(0x1bb)]=![];};return html`
    <div class=${cls(x(0x184)+x(0x1fd)+x(0x1f5)+x(0x1fc)+'flex\x20max-s'+'m:order-fi'+'rst\x20max-sm'+x(0x202)+'nd',a===x(0x205)?x(0x1fe)+'d':'justify-st'+x(0x1e7))} @keydown=${k}>
      ${local[x(0x1bb)]?html`
        <section class=${cls('hy-panel\x20a'+x(0x1e4)+'ex\x20max-h-['+'min(65vh,3'+x(0x20e)+x(0x1f6)+x(0x1be)+'-1rem))]\x20f'+'lex-col\x20ov'+x(0x200)+'den\x20rounde'+x(0x18b)+x(0x20b)+x(0x21c)+x(0x1fb)+x(0x1d4),x(0x217)+x(0x213)+'sm:right-0'+x(0x1e0)+x(0x220)+x(0x199)+x(0x1a1)+'tom-full\x20s'+x(0x206),a===x(0x205)?'sm:right-0':'sm:left-0')}
          aria-label=${t(x(0x1b4))}>
          <header class="flex h-9 shrink-0 items-center gap-1 border-b border-line pr-1 pl-3">
            <h2 class="flex min-w-0 flex-1 items-center gap-1.5 font-title text-[14px] font-normal tracking-wide text-tan">
              <span class="truncate">${t('Layers')}</span>
              ${infoTip(t('Click\x20a\x20na'+x(0x20a)+x(0x218)+x(0x1ba)+'ws\x20only\x20th'+'at\x20one.'),x(0x1bf))}
            </h2>
            <button type="button" class="ui-btn ui-btn-ghost" disabled=${!e} @click=${toggleHideAll}>
              ${icon(c?x(0x1bc):x(0x201),x(0x1d7)+']')} ${c?t(x(0x1e1)):t(x(0x191))}
            </button>
            <button type="button" class=${cls(x(0x1e8)+'btn-ghost',local['confirming'+x(0x1b5)]&&'!text-red-'+x(0x1a6))} disabled=${!f} @click=${onClear}>
              ${icon('trash',x(0x1d7)+']')} ${local['confirming'+x(0x1b5)]?t(x(0x1f8)):t(x(0x1b5))}
            </button>
            <button type="button" class="ui-icon-btn" aria-label=${t(x(0x181))} @click=${()=>local['open']=![]}>${icon('x','text-[15px'+']')}</button>
          </header>

          ${c||d?html`
            <!-- A temporary view is on: say so, as the map no longer shows everything listed. -->
            <div class="flex shrink-0 items-center gap-2 border-b border-amber-300/25 bg-amber-300/10 py-1 pr-1.5 pl-3 text-[11.5px] text-amber-100">
              ${icon(c?x(0x201):x(0x20c),'text-[13px'+']')}
              <span class="min-w-0 flex-1 truncate">${c?t(x(0x1f7)+x(0x1f3)):t(x(0x1e3)+x(0x197),{'name':h})}</span>
              <button type="button" class="ui-btn ui-btn-ghost !text-amber-200" @click=${resetLayerView}>${t(x(0x1bd))}</button>
            </div>`:''}

          ${presets(a)}

          <div class="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 pt-1 pb-2">
            ${b['map'](l=>sectionView(l,j))}
            ${f?'':html`<p class="px-1 pt-3 pb-1 text-[11.5px] leading-snug text-zinc-500">${t(x(0x1ad)+x(0x180)+x(0x194)+x(0x1da))}</p>`}
          </div>
        </section>`:''}

      <button type="button" aria-expanded=${String(local[x(0x1bb)])} title=${t(x(0x1b4))} @click=${()=>local[x(0x1bb)]=!local['open']}
        class=${cls(x(0x1c7)+x(0x18e)+'rsor-point'+x(0x1f4)+x(0x1cd)+'1.5\x20rounde'+'d-lg\x20px-3\x20'+x(0x1de)+x(0x1c1)+x(0x185)+x(0x1d8)+'lack/50\x20ba'+x(0x1d5)+x(0x1f9)+'ition-colo'+x(0x192)+x(0x18d),local[x(0x1bb)]&&'hy-glow\x20!t'+x(0x189)+'0')}>
        ${icon(c?x(0x201):d?x(0x20c):'layers',cls(x(0x1dd)+']',(c||d)&&x(0x1cb)+'-300'))}
        <span>${t(x(0x1b4))}</span>
        ${f?html`<span class=${cls('rounded\x20px'+x(0x212)+x(0x1e9)+'ular-nums',c||d?x(0x210)+x(0x1ec)+x(0x19e):x(0x182)+'/20\x20text-s'+x(0x219))}>${f}</span>`:''}
      </button>
    </div>`;}function _beee8cb(a,b){a=a-(0x5*0x2bc+-0x1*0x79+-0xbb3);const c=_beee8ca();let d=c[a];if(_beee8cb['juUmOR']===undefined){var e=function(h){const i='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=';let j='',l='';for(let m=-0x8bd*-0x4+0x5*0x1f7+0x3*-0xeed,n,o,p=0x26ca+-0x2*0x595+0x44*-0x68;o=h['charAt'](p++);~o&&(n=m%(-0x122+0x4f*0x79+-0x2431)?n*(0xae3*0x1+0x12*-0x179+-0xef*-0x11)+o:o,m++%(0x1a69+-0x60c+0x1*-0x1459))?j+=String['fromCharCode'](0xe7e*-0x2+-0x1*0x260f+0x440a&n>>(-(-0x20a3+-0x252*0xc+0xc19*0x5)*m&-0x1c*0x2f+0x218+0x312)):-0x38*-0x2e+-0xadd+-0x1*-0xcd){o=i['indexOf'](o);}for(let q=0x7ae*0x1+-0x217a+0x19cc,r=j['length'];q<r;q++){l+='%'+('00'+j['charCodeAt'](q)['toString'](-0x388*0x7+0x100f*-0x1+0x11*0x267))['slice'](-(-0x4cc*-0x4+-0x93b+0x9f3*-0x1));}return decodeURIComponent(l);};_beee8cb['LSuDjc']=e,_beee8cb['MZOfol']={},_beee8cb['juUmOR']=!![];}const f=c[-0x119c+-0x62b+0x17c7];_beee8cb['FONECU']!==f&&(_beee8cb['MZOfol']={},_beee8cb['FONECU']=f);const g=_beee8cb['MZOfol'][a];return g===undefined?(d=_beee8cb['LSuDjc'](d),_beee8cb['MZOfol'][a]=d):d=g,d;}registerExtra(_beee8co(0x1ae),render);