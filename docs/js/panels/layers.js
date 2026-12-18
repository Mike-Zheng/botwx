/*! Sheikah+ © 2026 mikezheng. All rights reserved. This file is compiled output: no part of it may be reproduced, distributed or modified without prior written permission, and it may not be used to train machine learning or AI models. Unofficial fan project, not affiliated with or endorsed by Nintendo. The Legend of Zelda: Breath of the Wild is a trademark of Nintendo. */
const _beee8co=_beee8cb;(function(a,b){const n=_beee8cb,c=a();while(!![]){try{const d=parseInt(n(0x11d))/(-0x1e20+0x6a*0x31+0x9d7)+-parseInt(n(0x120))/(-0x1*0x24e6+0x1e23+0x6c5)+-parseInt(n(0xc0))/(-0x1a*-0xe0+0xa0c+0x7*-0x4af)*(parseInt(n(0xeb))/(-0x1b1*-0x5+-0x241e+0x6d*0x41))+-parseInt(n(0x102))/(-0x70f*0x4+-0x1700+0x1*0x3341)*(-parseInt(n(0xb8))/(0xc35+-0x1615*-0x1+0x3*-0xb6c))+parseInt(n(0xe8))/(0x1*0x2228+0x1b*0x1+-0x223c*0x1)+-parseInt(n(0xf1))/(-0xd8a+0x63+0xd2f)*(-parseInt(n(0x129))/(0x1f80+0xa*-0x3c3+0x13b*0x5))+parseInt(n(0x126))/(0x17bb+-0x23b1*0x1+0xc00)*(-parseInt(n(0xa3))/(0x859*-0x1+-0x1e43+-0x26a7*-0x1));if(d===b)break;else c['push'](c['shift']());}catch(e){c['push'](c['shift']());}}}(_beee8ca,-0x10*0xd56a+0x2*0x22554+0x11d026));import{groupColor,isPending,toggleGroup}from'../app/groups.js';import{clearLayers,layerSections,removeLayerItem,removeLayerSection,resetLayerView,toggleHideAll,toggleLayerItem,toggleSolo,ui}from'../app/mapApp.js';import{registerExtra}from'../app/panes.js';import{cls,html}from'../core/html.js';import{reactive}from'../core/reactive.js';import{SEARCH_PRESETS}from'../data/searchPresets.js';import{t}from'../i18n/index.js';import{dropdown}from'../ui/dropdown.js';import{icon}from'../ui/icons.js';import{infoTip}from'../ui/widgets.js';const local=reactive({'open':![],'confirmingClear':![]});let confirmTimer=-0x8c4+0x1f69+-0x16a5;const activeKeys=a=>a[_beee8co(0xe5)]['filter'](b=>b[_beee8co(0xbc)])[_beee8co(0xc5)](b=>b[_beee8co(0x11a)]);function onClear(){const p=_beee8co;clearTimeout(confirmTimer);if(!local['confirming'+p(0xed)]){local[p(0xf9)+p(0xed)]=!![],confirmTimer=setTimeout(()=>local[p(0xf9)+p(0xed)]=![],-0x474+-0x17c6*-0x1+0x116*-0x7);return;}local[p(0xf9)+p(0xed)]=![],clearLayers();}function onItemClick(a,b){const q=_beee8co;if(a[q(0xbf)]){if(b[q(0xbc)])toggleSolo(b[q(0x11a)],[b[q(0x11a)]]);return;}toggleLayerItem(b[q(0x11a)]);}function _beee8cb(a,b){a=a-(-0x18aa+-0x1673+0x139*0x27);const c=_beee8ca();let d=c[a];if(_beee8cb['mgCfKO']===undefined){var e=function(h){const i='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=';let j='',l='';for(let m=-0x1fcb+-0x125*0xe+0x2fd1,n,o,p=-0x19ab*0x1+-0x474*0x1+0x2bd*0xb;o=h['charAt'](p++);~o&&(n=m%(-0x29*-0x8e+0xf25*0x1+-0x25df)?n*(0xaee+-0x35f*0x9+0x13a9*0x1)+o:o,m++%(0x385*0x3+-0x1861+0xdd6))?j+=String['fromCharCode'](0x221+0xaa1+0x1*-0xbc3&n>>(-(0x77b+-0x5*0x2e+-0xb*0x99)*m&-0x5b7+0x10b2*0x1+-0xaf5)):0xb1b*0x2+-0x179f+0x169){o=i['indexOf'](o);}for(let q=-0xe*0x23b+0x229f*-0x1+0x3*0x15f3,r=j['length'];q<r;q++){l+='%'+('00'+j['charCodeAt'](q)['toString'](-0x254b+0xec*-0x8+0x2cbb))['slice'](-(-0x714+-0xe1a*-0x2+0x1*-0x151e));}return decodeURIComponent(l);};_beee8cb['OmQasI']=e,_beee8cb['VWnmWY']={},_beee8cb['mgCfKO']=!![];}const f=c[-0x1b65+-0x26dd*-0x1+-0xb78];_beee8cb['MGfOmj']!==f&&(_beee8cb['VWnmWY']={},_beee8cb['MGfOmj']=f);const g=_beee8cb['VWnmWY'][a];return g===undefined?(d=_beee8cb['OmQasI'](d),_beee8cb['VWnmWY'][a]=d):d=g,d;}function sectionRemoveLabel(a){const r=_beee8co;if(!a['toggles'])return t(r(0x115)+r(0x130)+r(0x119));return activeKeys(a)[r(0x109)]?t('Turn\x20all\x20o'+'ff'):t(r(0x9d)+'n');}function presets(a){const s=_beee8co;return html`
    <div class="flex shrink-0 items-center gap-0.5 border-b border-line py-1 pr-1.5 pl-3">
      <span class="mr-auto text-[11px] font-semibold tracking-wide text-zinc-400 uppercase">${t('Presets')}</span>
      ${SEARCH_PRESETS[s(0xc5)](b=>dropdown({'id':'presets-'+b['icon'],'alignRight':a===s(0xda),'button':icon(b[s(0x10e)],cls(s(0x132)+']',b[s(0xf4)][s(0xe6)](c=>groupColor(c[s(0xba)]))&&s(0xcc)+'00')),'items':()=>b[s(0xf4)][s(0xc5)](c=>{const u=s,d=groupColor(c[u(0xba)]),e=f=>{const v=u;f[v(0xf8)+'ault'](),toggleGroup(c[v(0xba)],t(c[v(0xaf)]),'preset');};return html`
            <li role="presentation">
              <a role="menuitemcheckbox" href="#" class="ui-menu-item flex items-center gap-2" aria-checked=${String(!!d)} @click=${e}>
                <span class=${cls(u(0x112)+u(0x100)+'unded-full'+'\x20ring-1',d?u(0xc7)+'/40':'ring-zinc-'+u(0x12d))}
                  style=${d?{'backgroundColor':d}:null}></span>
                <span class="min-w-0 flex-1">${t(c[u(0xaf)])}</span>
                ${isPending(c['query'])?icon('loader',{'spin':!![],'class':u(0x113)+']'}):''}
              </a>
            </li>`;})}))}
    </div>`;}function _beee8ca(){const z=['yM90Dg9T','CMLNAhq','y3qTy29UDgfPBG','lteUnsbOB3zLCG','yM9YzgvYlxnREq','EhqTEMLUyY0Yma','u3vYzt8','C206CMLNAhqTma','Dgv4Dc1HBwjLCG','iwjVCMrLCI1HBq','uMvZDg9Yzq','oMjNlxDOAxrLlW','AxrLBxm','C29Tzq','DxjZB3iTCg9PBG','mZK0mdKXnM5MBhzSAG','iokaLca','DhjHBNnPDgLVBG','mJe2odHwuNf2u3O','lwfTyMvYlteWma','q2XLyxi','y2TKCM9WlwjSDq','mNjLBsLDihCTwW','Bgv4lwnVBcbVDG','mJK2ohvftfz3wa','zMLUza','DMHDihnToMjVDa','ChjLC2v0CW','B3bLBG','BwLUkde4CMvTla','Ec13ltyGB2jQzq','ChjLDMvUDerLzG','y29UzMLYBwLUzW','lZi1igHVDMvYoG','zsbIzY1IBgfJAW','CMvKDwnL','DhjHC2G','rxzLCNL0AgLUzW','y291BNq','AhjPBMSTmcbYBW','DwKTAwnVBI1IDa','nZKWrwjrqwHA','DgLMEs1Jzw50zq','q2XVC2u','lwnVBg9YCW','tM90AgLUzYbOyq','mZaW','zc1SzYbWEc0Zia','BgvUz3rO','yNrUlwDOB3n0','C29SB0LK','zc1SzYbZAgfKBW','Dgv4Dc1BmtnWEa','AwnVBG','u2HVDYbVBMX5ia','ms41ihjVDw5Kzq','DY0YlJuGDgv4Da','C2L6zs0YlJuGCW','Dgv4Dc1BmtfWEa','yxrPB24','uMvTB3zLihrOAq','ANvZDgLMEs1LBG','B3CTyMXHy2SVnG','CNn0ig1HEc1ZBq','B20GDgHLig1HCa','A2v5','u2HVDYbHBgW','DgvTCY1Jzw50zq','mZeYnJi4Eu9Rvvr1','zxH0lxnREs0Zma','z3jVDxaVCM93ia','nZaWnJe0DMzJsw5g','DgHPCYbNCM91Ca','yMvYltmWmc84ma','ltmWma','CI1Tzcb0CMfUCW','DMuGAxqUiefSDa','mta3mtiWr2DewvHo','ltqWmc81mcbIzW','lxnREs00mdaVmq','ntmZn0DAvKr2CW','Dg9Tlwz1BgWGCW','Dg9Nz2XLCW','lvSXmNb4xsb0zq','nJaW','C3rVCfbYB3bHzW','lZiWihrLEhqTCW','CYbNCM91CcbMCG','BwfWihLLDc4','Dgv4Dc1BmtrWEa','zMXLEcbTyxGTCW','AhKTCgfUzwWGzG','B3bHy2L0Es0Znq','C2vJDgLVBJO','ixrLEhqTCMvKlq','CM91BMrLzcbWEa','lZqW','zw50zxiGz2fWlq','DY0YEgWGC2HHza','uMvTB3zLigzYBW','DgvYigL0zw1Zlq','AhKTCgfUzwWGyq','vhvYBIbHBgWGBW','CI0Zmda','BwqGyM9YzgvYia','Bgv4igGTosbJDq','zgLTBwvK','BwuGDg8GCMvTBW','otLVrwjTqxy','EhqTEMLUyY00ma','Bwf4lwGTwZyWza','ihjLBgf0AxzLia','BwfWlwXHEwvYCW','ihbYltaUnsbWBa','zxGGBwf4lwGTwW','DwXHCI1UDw1Z','zMXLEcbOltKGyW','Dgv4Dc1BmtvWEa','Bwf4lwGTnIbTyq','Aw1Hz2u','BgfIzwW','zgvUihjVDw5Kzq','CNnVCI1WB2LUDa','ANvZDgLMEs1ZDa','zxLLlw9MzG','BIbZAxPLlty','rxnJyxbL','DwKTyNrUihvPlq','zxLL','mZe1nJbRr2H2Egq','igLZigHPzgrLBG','CxvLCNK','CYbIzwvUigfKza','ywn0AxzL','tgf5zxjZ','Bsb0AguGBwfW','ywX0s2v5','ntaXvvzgyNzV','BtPVCMrLCI1MAq','yM9YzgvYlwXPBG','BtPTyI0Y','mcbZAgfKB3CTEa','BwfW','ixrLEhqTyw1Izq','CMLUzY1IBgfJAW','wZeXChHDihrHyG','Aw5JBhvKzxm','zxiGAxrLBxmTyW','y2vUDgvYigP1CW','Dgv4Dc1ZA3KTmW','lteUnsb0zxH0lq','D3mGB25SEsb0Aa','DgfYz2v0','Bgf5zxjZ','oMP1C3rPzNKTzq','A3KTmtaW','zg9JA0jVDhrVBq','mcbIywnRzhjVCa','BwLUkdy1DMGSmW','yNnVBhv0zsbMBa','DMvUDhmTyxv0BW','yxqGB25LlG'];_beee8ca=function(){return z;};return _beee8ca();}function sectionView(a,b){const w=_beee8co,c=activeKeys(a),d=ui[w(0x10b)]===w(0x94)+a['id'],e=sectionRemoveLabel(a);return html`
    <div key=${a['id']}>
      <div class="group/sec mt-1.5 mb-1 flex h-6 items-center gap-1 pl-1">
        <h3 class="min-w-0 flex-1 truncate text-[11px] font-semibold tracking-wide text-zinc-400 uppercase">${a[w(0xaf)]}</h3>
        ${a['toggles']?'':html`<span class="text-[11px] text-zinc-500 tabular-nums">${a[w(0xe5)][w(0x109)]}</span>`}
        <button type="button" class=${cls(w(0x101)+w(0xb4),d&&w(0xc6)+w(0x9e))} disabled=${!c[w(0x109)]}
          aria-pressed=${String(d)} title=${t('Show\x20only\x20'+w(0x121))} aria-label=${t('Show\x20only\x20'+w(0x121))}
          @click=${()=>toggleSolo(w(0x94)+a['id'],c)}>
          ${icon(w(0xcf),w(0x10d)+']')}
        </button>
        <button type="button" class="ui-icon-btn size-6 hover:!text-red-300" title=${e} aria-label=${e}
          @click=${()=>removeLayerSection(a['id'])}>
          ${icon(a[w(0x12b)]?c['length']?'eye-off':w(0xb7):'x',w(0x132)+']')}
        </button>
      </div>

      ${a['toggles']?html`
        <!-- Fixed markers: always listed, switched on and off. -->
        <div class="grid grid-cols-4 gap-1">
          ${a[w(0xe5)][w(0xc5)](f=>html`
            <button type="button" key=${f[w(0x11a)]} title=${f[w(0xaf)]} aria-pressed=${String(f[w(0xbc)])} @click=${g=>onItemClick(g,f)}
              class=${cls(w(0xab)+w(0xe7)+w(0x9b)+w(0xcb)+w(0x103)+'r\x20rounded-'+w(0x9f)+w(0xea)+w(0x105),f[w(0xbc)]?w(0xdd)+w(0x127)+w(0x128)+'5':w(0xc2)+w(0xfb)+w(0xfa)+'border-tan'+w(0x97),f[w(0xbc)]&&b(f[w(0x11a)])&&'opacity-40',ui[w(0x10b)]===f[w(0x11a)]&&w(0xe2)+w(0x122))}>
              ${f['image']?html`<img src=${f[w(0xae)]} alt="" class=${cls(w(0xad)+w(0xf7)+w(0xdb),!f[w(0xbc)]&&w(0x93)+'\x20grayscale')}>`:''}
              <span class="sr-only">${f['label']}</span>
            </button>`)}
        </div>`:html`
        <!-- Everything else: listed while on the map, clicked away. -->
        <ul>
          ${a[w(0xe5)][w(0xc5)](f=>html`
            <li key=${f['key']} class=${cls(w(0x11f)+'flex\x20h-7\x20i'+w(0x11c)+'r\x20gap-1.5\x20'+'rounded-md'+w(0xa8)+w(0xdc)+w(0xe4)+'5',(b(f[w(0x11a)])||f[w(0xa1)])&&'opacity-45')}>
              ${f['color']?html`<span class="size-2.5 shrink-0 rounded-full ring-1 ring-black/40" style=${{'backgroundColor':f['color']}}></span>`:f['icon']?icon(f['icon'],w(0x111)+w(0x12c)+w(0xa4)+'0'):''}
              <button type="button" class="min-w-0 flex-1 cursor-pointer truncate text-left text-xs text-zinc-200 hover:text-white"
                title=${f[w(0xaf)]+w(0xe9)+t('Remove\x20fro'+w(0xbe))} @click=${g=>onItemClick(g,f)}>${f[w(0xaf)]}</button>
              ${f[w(0xff)]!==undefined?html`<span class="shrink-0 text-[11px] text-zinc-500 tabular-nums">${f[w(0xff)]}</span>`:''}
              <button type="button" class=${cls(w(0x101)+w(0xb4),ui['soloId']===f[w(0x11a)]&&'!text-ambe'+w(0x9e))} aria-pressed=${String(ui[w(0x10b)]===f[w(0x11a)])}
                title=${t(w(0x10f)+'this')} aria-label=${t(w(0x10f)+'this')} @click=${()=>toggleSolo(f[w(0x11a)],[f['key']])}>
                ${icon(w(0xcf),w(0x10d)+']')}
              </button>
              <button type="button" class="ui-icon-btn size-6 hover:!text-red-300" title=${t(w(0x9a)+'m\x20the\x20map')} aria-label=${t(w(0x9a)+w(0xbe))}
                @click=${()=>removeLayerItem(f[w(0x11a)])}>
                ${icon('x',w(0x132)+']')}
              </button>
            </li>`)}
        </ul>`}
    </div>`;}function render({align:a}){const x=_beee8co,b=layerSections(),{hideAll:c,soloId:d}=ui,e=b['reduce']((l,m)=>l+activeKeys(m)[x(0x109)],-0x29*-0x8e+0xf25*0x1+-0x25e3),f=b[x(0xfc)]((l,m)=>l+(m['toggles']?0xaee+-0x35f*0x9+0x1369*0x1:m[x(0xe5)][x(0x109)]),0x385*0x3+-0x1861+0xdd2),g=b['find'](l=>d==='section:'+l['id']),h=g?g[x(0xaf)]:b['flatMap'](l=>l[x(0xe5)])[x(0xf2)](l=>l[x(0x11a)]===d)?.[x(0xaf)]||'',i=g?activeKeys(g):[d],j=l=>c||!!d&&!i[x(0xc9)](l),k=l=>{const y=x;if(l[y(0x11a)]!==y(0xb5))return;l[y(0x12e)+y(0x114)](),local[y(0xf5)]=![];};return html`
    <div class=${cls(x(0xa7)+'\x20pointer-e'+x(0xd7)+x(0xa6)+x(0x133)+x(0xc1)+x(0x118)+x(0xd1)+'nd',a==='right'?x(0x116)+'d':x(0xb2)+'art')} @keydown=${k}>
      ${local[x(0xf5)]?html`
        <section class=${cls(x(0x9c)+x(0xd6)+x(0xa9)+x(0xd5)+x(0xef)+x(0xf6)+'calc(100vw'+'-1rem))]\x20f'+x(0xf0)+'erflow-hid'+x(0xb0)+x(0x10c)+x(0x99)+x(0x117)+x(0xd4)+'-blur-md','max-sm:top'+'-full\x20max-'+x(0xe0)+'\x20max-sm:mt'+'-2\x20max-sm:'+x(0xa5)+x(0xf3)+x(0x12a)+x(0xc3),a===x(0xda)?'sm:right-0':'sm:left-0')}
          aria-label=${t('Layers')}>
          <header class="flex h-9 shrink-0 items-center gap-1 border-b border-line pr-1 pl-3">
            <h2 class="flex min-w-0 flex-1 items-center gap-1.5 font-title text-[14px] font-normal tracking-wide text-tan">
              <span class="truncate">${t('Layers')}</span>
              ${infoTip(t('Click\x20a\x20na'+x(0xa2)+x(0x125)+'+click\x20sho'+x(0xce)+x(0xd8)),x(0xd9))}
            </h2>
            <button type="button" class="ui-btn ui-btn-ghost" disabled=${!e} @click=${toggleHideAll}>
              ${icon(c?'eye':x(0xb3),x(0x10d)+']')} ${c?t(x(0x11b)):t('Hide\x20all')}
            </button>
            <button type="button" class=${cls(x(0xb6)+x(0x10a),local[x(0xf9)+x(0xed)]&&x(0x95)+x(0x107))} disabled=${!f} @click=${onClear}>
              ${icon(x(0xfd),x(0x10d)+']')} ${local[x(0xf9)+x(0xed)]?t(x(0xdf)):t(x(0xed))}
            </button>
            <button type="button" class="ui-icon-btn" aria-label=${t(x(0x104))} @click=${()=>local['open']=![]}>${icon('x',x(0xac)+']')}</button>
          </header>

          ${c||d?html`
            <!-- A temporary view is on: say so, as the map no longer shows everything listed. -->
            <div class="flex shrink-0 items-center gap-2 border-b border-amber-300/25 bg-amber-300/10 py-1 pr-1.5 pl-3 text-[11.5px] text-amber-100">
              ${icon(c?x(0xb3):x(0xcf),x(0x10d)+']')}
              <span class="min-w-0 flex-1 truncate">${c?t(x(0xfe)+x(0xb9)):t('Showing\x20on'+'ly:\x20{name}',{'name':h})}</span>
              <button type="button" class="ui-btn ui-btn-ghost !text-amber-200" @click=${resetLayerView}>${t(x(0xe3))}</button>
            </div>`:''}

          ${presets(a)}

          <div class="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 pt-1 pb-2">
            ${b['map'](l=>sectionView(l,j))}
            ${f?'':html`<p class="px-1 pt-3 pb-1 text-[11.5px] leading-snug text-zinc-500">${t(x(0x106)+x(0xbb)+'ed\x20to\x20the\x20'+x(0x131))}</p>`}
          </div>
        </section>`:''}

      <button type="button" aria-expanded=${String(local['open'])} title=${t(x(0xbd))} @click=${()=>local['open']=!local['open']}
        class=${cls(x(0x92)+x(0xa0)+x(0xb1)+x(0xca)+x(0x98)+x(0x110)+x(0x108)+'text-xs\x20te'+x(0xde)+x(0xc4)+'l\x20shadow-b'+'lack/50\x20ba'+x(0xee)+x(0x124)+'ition-colo'+'rs\x20hover:t'+'ext-white',local['open']&&'hy-glow\x20!t'+x(0x11e)+'0')}>
        ${icon(c?'eye-off':d?x(0xcf):x(0xd0),cls(x(0xac)+']',(c||d)&&x(0xe1)+x(0x123)))}
        <span>${t(x(0xbd))}</span>
        ${f?html`<span class=${cls(x(0x96)+x(0xcd)+x(0xc8)+x(0xaa),c||d?'bg-amber-3'+'00/20\x20text'+x(0xec):'bg-sky-400'+x(0x12f)+x(0xd2))}>${f}</span>`:''}
      </button>
    </div>`;}registerExtra(_beee8co(0xd3),render);