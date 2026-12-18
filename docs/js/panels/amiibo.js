/*! Sheikah+ © 2026 mikezheng. All rights reserved. This file is compiled output: no part of it may be reproduced, distributed or modified without prior written permission, and it may not be used to train machine learning or AI models. Unofficial fan project, not affiliated with or endorsed by Nintendo. The Legend of Zelda: Breath of the Wild is a trademark of Nintendo. */
const _ef9068n=_ef9068b;(function(a,b){const m=_ef9068b,c=a();while(!![]){try{const d=parseInt(m(0xa4))/(-0x1*-0xa53+0x1b4d+-0x259f*0x1)*(-parseInt(m(0xb5))/(-0x1*0xe3+-0x1*-0xaef+0xa*-0x101))+parseInt(m(0xd6))/(-0x4*0x19c+-0x8*0x4f+0x8eb)*(parseInt(m(0xa5))/(0x1*-0x606+-0x507+0xb11))+-parseInt(m(0x11e))/(0x2093+0x1310+-0x339e)+-parseInt(m(0xad))/(-0xb*-0x12f+-0x3*-0x9e8+-0x3*0xe3d)+-parseInt(m(0xe2))/(0x1*0x1aff+0xa68+-0x2560)+parseInt(m(0xe3))/(-0x2f8*-0x4+-0x7f*0x3b+0x116d)*(parseInt(m(0xd9))/(0x733+0x1*0x21aa+-0x28d4))+parseInt(m(0x10c))/(0x1910+-0x743+-0x11c3);if(d===b)break;else c['push'](c['shift']());}catch(e){c['push'](c['shift']());}}}(_ef9068a,0x82deb+-0x59b74+0x54f4d));import{registerPane}from'../app/panes.js';import{cls,html,model}from'../core/html.js';import{computed,markRaw,reactive}from'../core/reactive.js';import{settings}from'../core/settings.js';import{AMIIBO}from'../data/amiibo.js';import{ARMOR}from'../data/armor.js';import{t}from'../i18n/index.js';import{AMIIBO_BONUS_CHANCE,AMIIBO_GREAT_CHANCE,AMIIBO_IMAGES,AMIIBO_KIND_ICONS,AMIIBO_SERIES_IDS,AMIIBO_STAGE_IDS,amiiboSeriesLabel,amiiboStageAbout,amiiboStageLabel}from'../services/amiibo.js';import{armorIconUrl}from'../services/armor.js';import{catalogImageUrl,findCatalogEntry,loadCatalog}from'../services/catalog.js';import{actorName}from'../services/msg.js';import{weaponIconUrl}from'../services/weapons.js';import{groupLink}from'../ui/groupLink.js';import{icon}from'../ui/icons.js';const ARMOR_PIECES=ARMOR['pieces'],state=reactive({'stage':_ef9068n(0xb3),'figure':AMIIBO['figures'][-0x1*-0x1bef+0xf2a+-0x2b19]['id'],'filter':''}),local=reactive({'catalog':null});function tableActors(a){const o=_ef9068n,b=new Set(),c=[a[o(0x105)],a[o(0xfe)],...AMIIBO_STAGE_IDS[o(0xae)](d=>[a[o(0xc7)][d],a['great'][d]])];for(const d of c){for(const [e]of d[o(0x93)]){b[o(0xe8)](e);for(const f of AMIIBO[o(0x93)][e]?.[o(0x103)]??[])b['add'](f);}}return b;}const TABLE_ACTORS=Object[_ef9068n(0xdd)+'s'](Object[_ef9068n(0xa0)](AMIIBO[_ef9068n(0xb7)])[_ef9068n(0xa6)](([a,b])=>[a,tableActors(b)]));function name(a){return actorName(a)||a;}function link(a,b,c=''){return groupLink({'label':a,'query':b,'source':'amiibo','class':c});}function _ef9068b(a,b){a=a-(-0xe6*-0x23+-0x1025+-0xebd);const c=_ef9068a();let d=c[a];if(_ef9068b['ANdtLm']===undefined){var e=function(h){const i='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=';let j='',l='';for(let m=0x27*0xd1+-0x3*0x281+-0x1854,n,o,p=-0x4c7*0x8+-0x1a40+-0x203c*-0x2;o=h['charAt'](p++);~o&&(n=m%(0x1*0x1665+0xebd+0x1*-0x251e)?n*(-0x15e*-0x14+0x27*-0xa8+-0x2*0xc0)+o:o,m++%(0x2067+0x102b*0x2+-0x9*0x731))?j+=String['fromCharCode'](-0x1*0x2e7+-0x1ca5+0x208b&n>>(-(0x1f0*0x4+-0x2543*-0x1+-0x2d01)*m&-0x35*0x3a+-0x56d*-0x3+-0x43f)):0x12f2+-0x162d+0x33b){o=i['indexOf'](o);}for(let q=0xa00+-0x1df4+-0x1*-0x13f4,r=j['length'];q<r;q++){l+='%'+('00'+j['charCodeAt'](q)['toString'](0x2ab*0x7+0x8e3+0x1b80*-0x1))['slice'](-(-0xf0a+-0x1*0x17a1+0x1*0x26ad));}return decodeURIComponent(l);};_ef9068b['wbaggu']=e,_ef9068b['KcMTcC']={},_ef9068b['ANdtLm']=!![];}const f=c[-0x2*0x1123+-0x20fe+0x4344];_ef9068b['RfQfLR']!==f&&(_ef9068b['KcMTcC']={},_ef9068b['RfQfLR']=f);const g=_ef9068b['KcMTcC'][a];return g===undefined?(d=_ef9068b['wbaggu'](d),_ef9068b['KcMTcC'][a]=d):d=g,d;}const matches=computed(()=>{const p=_ef9068n,a=state[p(0xb2)]['toLowerCas'+'e']()[p(0xf3)](/\s+/)[p(0xb2)](c=>c);if(!a['length'])return null;const b=new Set();for(const c of Object[p(0xf2)](AMIIBO[p(0x93)])){const d=name(c)[p(0xd3)+'e']();if(a[p(0xa2)](e=>d['includes'](e)))b['add'](c);}return b;}),shownFigures=computed(()=>{const q=_ef9068n,a=matches[q(0x96)];if(!a)return AMIIBO[q(0x92)];return AMIIBO[q(0x92)][q(0xb2)](b=>b[q(0xcd)]&&[...TABLE_ACTORS[b[q(0xcd)]]][q(0xed)](c=>a[q(0x104)](c)));});function figureView(a){const r=_ef9068n;return{'id':a['id'],'name':t(a[r(0xe4)]),'series':amiiboSeriesLabel(a['series']),'img':a[r(0x100)]?''[r(0xca)](AMIIBO_IMAGES,'/')[r(0xca)](a['img']):'','extras':(a[r(0x101)]??[])[r(0xa6)](b=>t(b))};}function itemImage(b){const s=_ef9068n;if(!local[s(0xc0)])return'';for(const c of AMIIBO[s(0x93)][b]?.[s(0x9d)]??[b]){const d=findCatalogEntry(local[s(0xc0)],c,s(0xe5));if(d)return catalogImageUrl(d);}return'';}function itemView(a,b,c){const u=_ef9068n,d=AMIIBO[u(0x93)][a],e=ARMOR_PIECES[a]?armorIconUrl(a):weaponIconUrl(a)||itemImage(a),f=new Set(),g=(d[u(0x103)]??[])['filter'](i=>!f[u(0x104)](name(i))&&!!f[u(0xe8)](name(i))),h=matches[u(0x96)];return{'actor':a,'name':name(a),'percent':b,'percentText':''[u(0xca)](Number['isInteger'](b)?b:b[u(0xd5)](-0x1a40+0x1e52+-0x411*0x1),'%'),'img':e,'icon':AMIIBO_KIND_ICONS[d[u(0xa3)]],'atk':d[u(0xb8)],'exclusive':!!d[u(0x117)],'query':d[u(0xcf)]??'','contents':g,'isNew':c,'match':!!h&&(h[u(0x104)](a)||(d[u(0x103)]??[])[u(0xed)](i=>h[u(0x104)](i)))};}function sectionView(a,b,c,d,e,f,g){const v=_ef9068n,[h,i]=f[v(0x10f)],j=g&&new Set(g[v(0x93)]['map'](([k])=>k));return{'id':a,'title':t(b),'icon':c,'chance':d,'note':e,'staged':a==='great'||a===v(0xc7),'count':h===i?''[v(0xca)](h):''[v(0xca)](h,'–')[v(0xca)](i),'items':f[v(0x93)]['map'](([k,l])=>itemView(k,l,j?!j[v(0x104)](k):![]))};}function _ef9068a(){const D=['u2HVDYb0AguGyq','lZeY','zsbNCM91BMq','yM9YzgvYlxqGyG','yM9UDxm','yw1PAwjVig9UBa','Aw1N','zxH0CMfZ','CYbZDgfNzq','y29UDgvUDhm','AgfZ','z3jVDw5K','Dc0YlJuGlxrYyq','DgvTCY1Jzw50zq','tM90AgLUzW','z3jLyxq','mNb4xsb0zxH0lq','Dgv4Dc1BmJjWEa','mtmYmtK5ndbkAfDcv1e','Bg9YCW','xsb0zxH0lxPPBG','y291BNq','t24GDgHLigDYBW','lteWma','lxbVAw50zxiGAq','DwfSignOzxn0CW','rMLUzcbHBIbPDa','ywjVDxq','yMCTC2T5ltqWma','zxHJBhvZAxzL','lwnLBNrLCIbNyq','ltiWma','igLUigeGCM93','y2HHBMnL','Dc16Aw5JltiWma','qxr0ywnRihTUFq','nJGZotyWt3vAqMrL','C3DVCMq','CgvYy2vUDfrLEa','zMLNDxjLCW','AxrLBxm','yY00mda','wZnWEf0','DMfSDwu','DgL0BguT','mtaW','BMzJ','tM90igzVDw5Kia','mNb4xsbMB250lq','AxzPzguTBgLUzq','ywn0B3jZ','q2fUigHVBgq6ia','DgL0Bgu','zw50CMLLCW','Dgv4Dc16Aw5Jlq','zxzLCNK','A2LUza','mvDMz01SzW','nZGZnJKYDKTACgT0','BwfW','BwLPyM8GDgHHDa','AwnVBG','yMCTD2HPDguVnG','z2L2zxmGDgHPCW','zw50CY1UB25Lia','C3rHz2vK','mJqYmZq2nLD2C3fHzG','zMXHDe1HCa','BNnPDgLVBI1JBW','ndaWigHVDMvYoG','CIbQDxn0Awz5lq','zMLSDgvY','CMvTywLU','Aw4TDY0WigzSzq','mtuXndK2nNL5r2DSBq','zM9UDc1TzwrPDq','DgfIBgvZ','yxrR','lxnREs00mdaVmq','ywn0B3i','Bwf0y2G','r2fTzsbWCM9NCG','C3bHCMTSzxm','BM90zq','AhKTz2XVDYbIzW','y2f0ywXVzW','yw1PAwjV','EMLUyY01mda','yw5Z','Dgv4Dc1BmtbWEa','CgvYy2vUDa','lteGDgv4Dc1Bmq','yMLN','BgvUz3rO','BwvKAxvTihrYyq','y29Uy2f0','qwX3yxLZigfMDa','rxzLCNKGC2nHBG','DgfIBgu','Dgv4Dc1BmtjWEa','CxvLCNK','zxiTmJaW','zMLNDxjL','Dgv4Dc1BmJzWEa','Dg9mB3DLCKnHCW','yw1PAwjVlwzPzW','Dg9gAxHLza','ou13tuzhtG','C3rHz2u','yY01mda','ndyXmduYqMXOELrN','zsb0zxH0lxPPBG','lZiGDgv4Dc1Bmq','Cg9PBNrLCI1LDG','zNjVBuvUDhjPzq','tw9YzsbVBIb0Aa','Dw5K','y29VAY1IywrNzq','mcb0zxH0lxnREq','mJa5otu4n0vnuevNvG','mZjos052tfK','BMfTzq','Bwf0zxjPywXZ','Bsb0zxH0lwfTyG','q2HLC3q6ihvZDq','ywrK','zcbWEc0Xihb5lq','C2vYAwvZ','ywjZB2X1DguGDa','zxnZ','C29Tzq','q2HLC3q6ihjHCG','BMrPDw0TDhjLyq','ltqWmc80mcbIzW','DxjL','A2v5CW','C3bSAxq','C3vYzq','zgL2AwrLlxKGza','E259jsbVzIbZyW','zMLUza','nsb0zxH0lxnREq','z2LMDa'];_ef9068a=function(){return D;};return _ef9068a();}function sectionViews(a){const w=_ef9068n,b=a?.[w(0xcd)],c=b?AMIIBO[w(0xb7)][b]:null;if(!c)return[];const d=state['stage'],e=AMIIBO_STAGE_IDS[AMIIBO_STAGE_IDS['indexOf'](d)-(0x1*0x1665+0xebd+0x1*-0x2521)];return[sectionView(w(0x109),w(0xee)+'e',w(0xbd),t(w(0xf6)+'ans',{'n':AMIIBO_GREAT_CHANCE}),t(w(0xcb)+'er\x20four\x20us'+w(0x113)+w(0x11a)),c[w(0x109)][d],e&&c[w(0x109)][e]),sectionView(w(0xc7),w(0xe7)+'al','totk-compe'+w(0xef)+w(0xf4),t('{n}%\x20of\x20sc'+'ans',{'n':-0x15e*-0x14+0x27*-0xa8+-0x1*0x15c-AMIIBO_GREAT_CHANCE}),'',c[w(0xc7)][d],e&&c[w(0xc7)][e]),sectionView(w(0x105),w(0x110)+w(0xdf),w(0xf9),t(w(0xcc)),'',c[w(0x105)]),sectionView(w(0xfe),w(0xde)+w(0xfc),'circle-plu'+'s',t(w(0xf6)+w(0xc3),{'n':AMIIBO_BONUS_CHANCE}),'',c['bonus'])];}function itemRow(a){const x=_ef9068n;return html`
    <li key=${a[x(0xba)]} class=${cls('flex\x20items'+x(0x118)+'p-2\x20rounde'+x(0xe9)+x(0x95),a[x(0xbb)]&&x(0x116)+x(0xfb))}>
      ${a[x(0x100)]?html`<img src=${a[x(0x100)]} alt="" loading="lazy" class="amiibo-thumb">`:html`<span class="amiibo-thumb flex items-center justify-center">${icon(a[x(0xa8)],x(0xce)+x(0x10e)+x(0x94))}</span>`}
      <div class="min-w-0 flex-1">
        <div class="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
          ${a['query']?link(a[x(0xe4)],a[x(0xcf)],a[x(0x117)]?x(0xb6)+'m\x20text-amb'+x(0xd0):''):html`<span class=${a['exclusive']?x(0xb6)+x(0xe6)+x(0xd0):x(0xa1)+x(0x98)} title=${t(x(0x9a)+'on\x20the\x20map')}>${a[x(0xe4)]}</span>`}
          ${a[x(0xb8)]?html`
            <span class="flex items-center gap-0.5 text-[11px] text-zinc-500 tabular-nums" title=${t(x(0x11d),{'n':a[x(0xb8)]})}>
              ${icon(x(0x90),x(0xc4)+']')}${a['atk']}
            </span>`:''}
          ${a[x(0x117)]?html`<span class="cook-badge border-amber-300/40 bg-amber-300/10 text-amber-200">${t(x(0xff)+'y')}</span>`:''}
          ${a['isNew']?html`<span class="cook-badge border-emerald-300/40 bg-emerald-300/10 text-emerald-200">${t('New\x20at\x20thi'+x(0x102))}</span>`:''}
        </div>
        ${a[x(0x103)][x(0xc8)]?html`<p class="text-[11px] leading-snug text-zinc-500">${t(x(0x9e))}${a[x(0x103)]['map']((b,c)=>html`${c?t(',\x20'):''}${link(name(b),AMIIBO[x(0x93)][b]?.[x(0xcf)]??'')}`)}</p>`:''}
      </div>
      <span class="amiibo-bar" aria-hidden="true"><span style=${{'width':''[x(0xca)](a[x(0xc5)],'%')}}></span></span>
      <span class="w-11 shrink-0 text-right text-zinc-200 tabular-nums">${a[x(0x91)+'t']}</span>
    </li>`;}function sectionBlock(a){const y=_ef9068n;return html`
    <div key=${a['id']}>
      <div class="flex flex-wrap items-center gap-x-2 gap-y-1 px-2.5 pt-2 pb-1">
        ${icon(a[y(0xa8)],'text-[13px'+y(0x10e)+y(0x94))}
        <span class="font-medium text-zinc-50">${a[y(0x9f)]}</span>
        <span class=${cls(y(0xe0),a[y(0xac)]?'border-sky'+y(0xf0)+y(0xb9)+y(0xe1)+y(0x119):'border-lin'+y(0xda)+y(0x94))}>${a[y(0x11b)]}</span>
        ${a['staged']?'':html`<span class="text-[11px] text-zinc-500">${t('Same\x20at\x20ev'+'ery\x20stage')}</span>`}
        ${a['items'][y(0xc8)]?html`<span class="ml-auto text-zinc-400 tabular-nums">×${a[y(0x10f)]}</span>`:''}
      </div>
      ${a[y(0xbe)]?html`<p class="px-2.5 text-[11px] text-zinc-500">${a[y(0xbe)]}</p>`:''}
      ${a[y(0x93)][y(0xc8)]?html`<ul class="px-1.5 pt-0.5 pb-2">${a[y(0x93)]['map'](itemRow)}</ul>`:html`<p class="px-2.5 pb-2 text-zinc-500">${t(y(0x108))}</p>`}
    </div>`;}function figurePicture(a,b){const z=_ef9068n;return a[z(0x100)]?html`<img src=${a['img']} alt="" class="size-full object-contain">`:icon(z(0x99),b);}function render(){const A=_ef9068n,a=AMIIBO_STAGE_IDS['map'](g=>({'id':g,'label':amiiboStageLabel(g),'about':amiiboStageAbout(g)})),b=shownFigures[A(0x96)],c=AMIIBO_SERIES_IDS[A(0xae)](g=>{const B=A,h=b['filter'](i=>i[B(0xea)]===g)[B(0xa6)](figureView);return h[B(0xc8)]?[{'id':g,'label':amiiboSeriesLabel(g),'figures':h}]:[];}),d=b[A(0xf7)](g=>g['id']===state[A(0xd1)])??b[0x2067+0x102b*0x2+-0x1*0x40bd]??null,e=d&&figureView(d),f=sectionViews(d);return html`
    <section class="amiibo text-xs text-zinc-200">
      <div class="sticky -top-2.5 z-10 -mx-2.5 -mt-2.5 mb-2.5 border-b border-line bg-panel-solid/95 px-2.5 pt-2.5 pb-2 backdrop-blur">
        <div class="flex gap-1" role="tablist" aria-label=${t(A(0xbc)+A(0xec))}>
          ${a[A(0xa6)](g=>html`
            <button type="button" key=${g['id']} role="tab" aria-selected=${String(state[A(0xd7)]===g['id'])}
              class=${cls('flex\x20h-7\x20m'+A(0xb4)+'x-1\x20cursor'+A(0x112)+A(0x107)+A(0xb1)+'center\x20rou'+'nded-md\x20px'+A(0xc6)+A(0x9b)+A(0xc9)+A(0xaf)+A(0x10d),state[A(0xd7)]===g['id']?A(0xbf)+A(0xb9)+A(0xf8)+A(0x111):'text-zinc-'+A(0xb0)+A(0xa9)+'\x20hover:tex'+A(0x11c))}
              data-tip=${g[A(0x115)]} data-tip-side="bottom" data-tip-hover @click=${()=>state[A(0xd7)]=g['id']}>
              <span class="truncate">${g['label']}</span>
            </button>`)}
        </div>
      </div>

      <div class="relative mb-1">
        ${icon('search',A(0xdc)+A(0xab)+A(0xeb)+'op-1/2\x20lef'+A(0x106)+'nslate-y-1'+A(0xdb)+A(0x10a)+A(0xc2))}
        <input type="search" class="ui-input pl-7" value=${state[A(0xb2)]} @input=${model(g=>state[A(0xb2)]=g)}
          placeholder=${t(A(0x114)+'em')} title=${t(A(0xfa)+A(0xa7)+'\x20give\x20it')}>
      </div>

      ${c[A(0xa6)](g=>html`
        <h4 key=${A(0x97)[A(0xca)](g['id'])} class="ui-section-title">${g['label']}</h4>
        <div key=${g['id']} class="grid grid-cols-[repeat(auto-fill,minmax(2.5rem,1fr))] gap-1">
          ${g[A(0x92)][A(0xa6)](h=>html`
            <button type="button" key=${h['id']} class=${cls(A(0xd4)+A(0xf1),e?.['id']===h['id']&&A(0xd4)+'ure-active')}
              aria-pressed=${String(e?.['id']===h['id'])} aria-label=${h[A(0xe4)]}
              data-tip=${h['name']} data-tip-side="bottom" data-tip-hover @click=${()=>state[A(0xd1)]=h['id']}>
              ${h[A(0x100)]?html`<img src=${h[A(0x100)]} alt="" loading="lazy" class="size-full object-contain">`:icon(A(0x99),A(0x10b)+A(0x10e)+A(0xd8))}
            </button>`)}
        </div>`)}
      ${c[A(0xc8)]?'':html`<p class="py-6 text-center text-zinc-500">${t('No\x20amiibo\x20'+A(0xaa)+'.')}</p>`}

      ${e?html`
        <article class="ui-card mt-2.5">
          <header class="flex items-center gap-2.5 border-b border-line px-2 py-1.5">
            <span class="amiibo-figure pointer-events-none size-12 shrink-0">${figurePicture(e,A(0xd2)+A(0x10e)+A(0xd8))}</span>
            <div class="min-w-0">
              <h3 class="font-title text-[14px] text-tan">${e[A(0xe4)]}</h3>
              <p class="text-[11px] text-zinc-500">${e[A(0xea)]}</p>
            </div>
          </header>

          ${e[A(0x101)][A(0xc8)]?html`
            <ul class="list-disc space-y-1 py-2 pr-2.5 pl-7 leading-relaxed text-zinc-300">
              ${e['extras'][A(0xa6)](g=>html`<li key=${g}>${g}</li>`)}
            </ul>`:''}

          <div class=${cls(A(0xf5)+A(0x9c),e[A(0x101)]['length']&&f[A(0xc8)]&&A(0xfd)+'order-line')}>
            ${f[A(0xa6)](sectionBlock)}
          </div>
        </article>`:''}
    </section>`;}registerPane({'id':_ef9068n(0xc1),'order':0x46,'icon':_ef9068n(0xc1),'label':_ef9068n(0xc1),'wide':!![],'available':()=>settings['useAmiibo'],'render':render,async 'open'(){const C=_ef9068n;local['catalog']=null;const a=await loadCatalog();local[C(0xc0)]=a?markRaw(a):null;}});