/*! Sheikah+ © 2026 mikezheng. All rights reserved. This file is compiled output: no part of it may be reproduced, distributed or modified without prior written permission, and it may not be used to train machine learning or AI models. Unofficial fan project, not affiliated with or endorsed by Nintendo. The Legend of Zelda: Breath of the Wild is a trademark of Nintendo. */
const _ef9068n=_ef9068b;(function(a,b){const m=_ef9068b,c=a();while(!![]){try{const d=-parseInt(m(0x226))/(-0xcc1+0x156a+-0x8a8)*(parseInt(m(0x239))/(-0xd9*0x1+0x6*-0x73+0x38d))+parseInt(m(0x263))/(-0x93c+0x29b*0xa+-0x10cf)+-parseInt(m(0x225))/(0x1*0xa2d+-0x15f6*-0x1+-0x201f*0x1)+parseInt(m(0x259))/(0x44e+0x175b+0xdd2*-0x2)+-parseInt(m(0x26c))/(-0x124a+0xc58+-0x4*-0x17e)+parseInt(m(0x26a))/(0x1*0x19a5+0x230c+0xa*-0x611)+-parseInt(m(0x229))/(0x3f*-0x83+-0x1cfe+-0x3d43*-0x1)*(parseInt(m(0x22e))/(0xa85*-0x1+0x23*0x29+-0x1*-0x4f3));if(d===b)break;else c['push'](c['shift']());}catch(e){c['push'](c['shift']());}}}(_ef9068a,-0x6ac9b+-0x49864+0xf234a));import{registerPane}from'../app/panes.js';import{cls,html,model}from'../core/html.js';import{computed,markRaw,reactive}from'../core/reactive.js';import{settings}from'../core/settings.js';import{AMIIBO}from'../data/amiibo.js';import{ARMOR}from'../data/armor.js';import{t}from'../i18n/index.js';function _ef9068b(a,b){a=a-(-0x1*0x15d+-0x2*-0x1177+-0x1faa*0x1);const c=_ef9068a();let d=c[a];if(_ef9068b['ntQQEp']===undefined){var e=function(h){const i='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=';let j='',l='';for(let m=0x597+-0x13bd+0xe26,n,o,p=-0x6b*0x25+0x1*0x8e7+0x690;o=h['charAt'](p++);~o&&(n=m%(0x125*-0x7+-0x6bf+0xec6)?n*(0x25a*0x3+-0x399+-0x335)+o:o,m++%(0x2*-0x254+0x40a+0x2*0x51))?j+=String['fromCharCode'](-0x257*0xb+-0x1*0xcfb+0x1*0x27b7&n>>(-(-0x14c0+-0x691+0x1b53)*m&-0x1fa2+0x3*0xa73+0x4f)):0x1*-0x178d+-0xc7b+0x2408){o=i['indexOf'](o);}for(let q=-0x65*-0x25+-0x1cf6*-0x1+-0x2b8f,r=j['length'];q<r;q++){l+='%'+('00'+j['charCodeAt'](q)['toString'](0x5*-0x50d+-0x258c+0x3edd))['slice'](-(0x79d*0x2+-0x268+-0xcd0));}return decodeURIComponent(l);};_ef9068b['sPuYOV']=e,_ef9068b['erLVHB']={},_ef9068b['ntQQEp']=!![];}const f=c[0xa42+-0x1966+-0x2*-0x792];_ef9068b['oPmHNF']!==f&&(_ef9068b['erLVHB']={},_ef9068b['oPmHNF']=f);const g=_ef9068b['erLVHB'][a];return g===undefined?(d=_ef9068b['sPuYOV'](d),_ef9068b['erLVHB'][a]=d):d=g,d;}import{AMIIBO_BONUS_CHANCE,AMIIBO_GREAT_CHANCE,AMIIBO_IMAGES,AMIIBO_KIND_ICONS,AMIIBO_SERIES_IDS,AMIIBO_STAGE_IDS,amiiboSeriesLabel,amiiboStageAbout,amiiboStageLabel}from'../services/amiibo.js';import{armorIconUrl}from'../services/armor.js';import{catalogImageUrl,findCatalogEntry,loadCatalog}from'../services/catalog.js';import{actorName}from'../services/msg.js';import{weaponIconUrl}from'../services/weapons.js';import{groupLink}from'../ui/groupLink.js';import{icon}from'../ui/icons.js';const ARMOR_PIECES=ARMOR[_ef9068n(0x1ff)],state=reactive({'stage':_ef9068n(0x24f),'figure':AMIIBO['figures'][0x597+-0x13bd+0xe26]['id'],'filter':''}),local=reactive({'catalog':null});function tableActors(a){const o=_ef9068n,b=new Set(),c=[a[o(0x20b)],a[o(0x21a)],...AMIIBO_STAGE_IDS[o(0x24e)](d=>[a[o(0x1fa)][d],a[o(0x237)][d]])];for(const d of c){for(const [e]of d['items']){b[o(0x20c)](e);for(const f of AMIIBO['items'][e]?.['contents']??[])b[o(0x20c)](f);}}return b;}const TABLE_ACTORS=Object['fromEntrie'+'s'](Object[_ef9068n(0x22b)](AMIIBO['tables'])[_ef9068n(0x23d)](([a,b])=>[a,tableActors(b)]));function name(a){return actorName(a)||a;}function _ef9068a(){const E=['BNnPDgLVBI1JBW','BMzJ','lZiGDgv4Dc1Bmq','u2HVDYb0AguGyq','otuXmZaZAK1IEwPI','C3bSAxq','rMLUzcbHBIbPDa','zxiTmJaW','zcbWEc0Xihb5lq','y29VAY1IywrNzq','AwnVBG','mJCWndmXn01TCMTiAW','zMLSDgvY','mJm4mJC4AwXdEwDL','Cg9PBNrLCI1LDG','qwX3yxLZigfMDa','AxrLBxm','Bg9YCW','nsb0zxH0lxnREq','C3rHz2u','tM90AgLUzW','Dc16Aw5JltiWma','CIbQDxn0Awz5lq','yw1PAwjVlwzPzW','zxj5ihn0ywDL','B24GDgHLig1HCa','mNb4xsb0zxH0lq','Dg9mB3DLCKnHCW','ltiWma','lteGDgv4Dc1Bmq','BMrLzc1TzcbWEa','BM90zq','qxr0ywnRihTUFq','zMLNDxjL','DwfSignOzxn0CW','Bsb0zxH0lwfTyG','AxnjBNrLz2vY','ywn0B3jZ','Aw5JBhvKzxm','zM9UDc1TzwrPDq','u2fTzsbHDcbLDG','yw1PAwjVig9UBa','BwLPyM8GDgHHDa','Aw4TDY0WigzSzq','Dgv4Dc1BmJzWEa','yMLN','lwnLBNrLCIbNyq','yxrR','zgL2AwrLlxKGza','C3rHz2vK','CgLLy2vZ','CxvLCNK','y29UDgvUDhm','yM9YzgvYlxnREq','yM9YzgvYlxqGyG','yM9YzgvYlwXPBG','Dgv4Dc16Aw5Jlq','DxnLqw1PAwjV','y2LYy2XLlxbSDq','y2f0ywXVzW','igHVDMvYoNrLEa','xsb0zxH0lxPPBG','z3jVDw5K','ywrK','q2HLC3q6ihvZDq','r2fTzsbWCM9NCG','C3DVCMq','DMfSDwu','BMfTzq','zw50CY1UB25Lia','DxjL','y2HHBMnL','Dgv4Dc1BmJjWEa','DgvTCY1Jzw50zq','zMLNDxjLCW','zxnZ','zsbNCM91BMq','yM9UDxm','BgvUz3rO','DgfIBgu','Dc0YlJuGlxrYyq','ywn0B3i','z2LMDa','C2vYAwvZ','lxnREs00mdaVmq','Bwf0y2G','AhKTz2XVDYbIzW','zMXLEcbOltCGBq','mtmYntmZmKrkAw1lEq','ntC3uur1A3je','B3aTms8YigXLzG','igLUigeGCM93','mJmZode2ogHeuNjfwG','CgvYy2vUDfrLEa','zw50CMLLCW','q2HLC3q6ihjHCG','z2L2zxmGDgHPCW','ouzSuLPdCq','C2vHCMnO','ywjVDxq','zxH0CMfZ','EMLUyY01mda','mNb4xsbMB250lq','y291BNq','yY00mda','zxHJBhvZAxzL','z3jLyxq','BgfIzwW','ntG0qMDIsLri','zMXLEcbPDgvTCW','y29Uy2f0','yw5Z','BwfW','C3bHCMTSzxm','ltqWmc80mcbIzW','Dg9gAxHLza','Dgv4Dc1BmtbWEa','Aw1N','yw1PAwjV','Dgv4Dc1BmtjWEa','igDPDMuGAxq','C3vYzq','BMrPDw0TDhjLyq','zMLUza','DgL0BguT','Dg90AY1JB21Wzq','A2LUza','A2v5CW','ndaWigHVDMvYoG','zMXHDe1HCa','CMvTywLU','t24GDgHLigDYBW','lZeY','CYbZDgfNzq','C29Tzq','yY01mda','Dgv4Dc1BmtnWEa','AgfZ','DgfIBgvZ','Bwf0zxjPywXZ','mtKWotqYmefpDgPhAG','E259jsbVzIbZyW','B3jKzxiTBgLUzq','tMv3igf0ihrOAq','DxjLlwfJDgL2zq','AxnozxC'];_ef9068a=function(){return E;};return _ef9068a();}function link(a,b,c=''){const p=_ef9068n;return groupLink({'label':a,'query':b,'source':p(0x243),'class':c});}const matches=computed(()=>{const q=_ef9068n,a=state[q(0x26b)][q(0x1e8)+'e']()[q(0x264)](/\s+/)['filter'](c=>c);if(!a[q(0x21b)])return null;const b=new Set();for(const c of Object[q(0x24c)](AMIIBO[q(0x26f)])){const d=name(c)[q(0x1e8)+'e']();if(a['every'](e=>d[q(0x1f3)](e)))b['add'](c);}return b;}),shownFigures=computed(()=>{const r=_ef9068n,a=matches[r(0x210)];if(!a)return AMIIBO['figures'];return AMIIBO[r(0x217)][r(0x26b)](b=>b[r(0x21c)]&&[...TABLE_ACTORS[b['table']]]['some'](c=>a[r(0x256)](c)));});function figureView(a){const s=_ef9068n;return{'id':a['id'],'name':t(a[s(0x211)]),'series':amiiboSeriesLabel(a[s(0x220)]),'img':a['img']?''[s(0x23b)](AMIIBO_IMAGES,'/')[s(0x23b)](a[s(0x242)]):'','extras':(a[s(0x231)]??[])[s(0x23d)](b=>t(b))};}function itemImage(b){const u=_ef9068n;if(!local['catalog'])return'';for(const c of AMIIBO['items'][b]?.[u(0x1f2)]??[b]){const d=findCatalogEntry(local[u(0x208)],c,u(0x258));if(d)return catalogImageUrl(d);}return'';}function itemView(a,b,c){const v=_ef9068n,d=AMIIBO[v(0x26f)][a],e=ARMOR_PIECES[a]?armorIconUrl(a):weaponIconUrl(a)||itemImage(a),f=new Set(),g=(d[v(0x201)]??[])[v(0x26b)](i=>!f[v(0x256)](name(i))&&!!f[v(0x20c)](name(i))),h=matches['value'];return{'actor':a,'name':name(a),'percent':b,'percentText':''[v(0x23b)](Number[v(0x1f1)](b)?b:b[v(0x240)](-0x6b*0x25+0x1*0x8e7+0x691),'%'),'img':e,'icon':AMIIBO_KIND_ICONS[d[v(0x24b)]],'atk':d[v(0x1fc)],'exclusive':!!d['exclusive'],'query':d['query']??'','contents':g,'isNew':c,'match':!!h&&(h['has'](a)||(d[v(0x201)]??[])[v(0x253)](i=>h['has'](i)))};}function sectionView(a,b,c,d,e,f,g){const w=_ef9068n,[h,i]=f[w(0x234)],j=g&&new Set(g[w(0x26f)]['map'](([k])=>k));return{'id':a,'title':t(b),'icon':c,'chance':d,'note':e,'staged':a===w(0x237)||a===w(0x1fa),'count':h===i?''[w(0x23b)](h):''[w(0x23b)](h,'–')['concat'](i),'items':f[w(0x26f)][w(0x23d)](([k,l])=>itemView(k,l,j?!j[w(0x256)](k):![]))};}function sectionViews(a){const x=_ef9068n,b=a?.[x(0x21c)],c=b?AMIIBO[x(0x257)][b]:null;if(!c)return[];const d=state[x(0x272)],e=AMIIBO_STAGE_IDS[AMIIBO_STAGE_IDS['indexOf'](d)-(0x125*-0x7+-0x6bf+0xec3)];return[sectionView(x(0x237),x(0x22c)+'e',x(0x23e),t(x(0x25a)+x(0x23c),{'n':AMIIBO_GREAT_CHANCE}),t(x(0x26e)+'er\x20four\x20us'+x(0x1ef)+x(0x228)),c[x(0x237)][d],e&&c[x(0x237)][e]),sectionView(x(0x1fa),x(0x20d)+'al',x(0x24a)+x(0x247)+x(0x246),t(x(0x25a)+x(0x23c),{'n':0x25a*0x3+-0x399+-0x311-AMIIBO_GREAT_CHANCE}),'',c[x(0x1fa)][d],e&&c[x(0x1fa)][e]),sectionView('ground',x(0x250)+'und',x(0x21f),t('Every\x20scan'),'',c[x(0x20b)]),sectionView(x(0x21a),'More\x20on\x20th'+x(0x219),x(0x207)+'s',t(x(0x25a)+'ans',{'n':AMIIBO_BONUS_CHANCE}),'',c[x(0x21a)])];}function itemRow(a){const y=_ef9068n;return html`
    <li key=${a[y(0x21e)]} class=${cls(y(0x23a)+y(0x1fb)+'p-2\x20rounde'+y(0x267)+'[3px]',a[y(0x222)]&&'bg-sky-400'+y(0x251))}>
      ${a[y(0x242)]?html`<img src=${a[y(0x242)]} alt="" loading="lazy" class="amiibo-thumb">`:html`<span class="amiibo-thumb flex items-center justify-center">${icon(a[y(0x269)],y(0x244)+y(0x20a)+'c-400')}</span>`}
      <div class="min-w-0 flex-1">
        <div class="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
          ${a[y(0x200)]?link(a[y(0x211)],a[y(0x200)],a[y(0x236)]?y(0x1f4)+y(0x1f0)+y(0x266):''):html`<span class=${a['exclusive']?'font-mediu'+y(0x1f0)+y(0x266):y(0x205)+'100'} title=${t('Not\x20found\x20'+y(0x278))}>${a['name']}</span>`}
          ${a[y(0x1fc)]?html`
            <span class="flex items-center gap-0.5 text-[11px] text-zinc-500 tabular-nums" title=${t(y(0x1ed),{'n':a[y(0x1fc)]})}>
              ${icon(y(0x20f),y(0x241)+']')}${a[y(0x1fc)]}
            </span>`:''}
          ${a[y(0x236)]?html`<span class="cook-badge border-amber-300/40 bg-amber-300/10 text-amber-200">${t(y(0x1f6)+'y')}</span>`:''}
          ${a[y(0x25e)]?html`<span class="cook-badge border-emerald-300/40 bg-emerald-300/10 text-emerald-200">${t(y(0x25c)+y(0x252))}</span>`:''}
        </div>
        ${a[y(0x201)]['length']?html`<p class="text-[11px] leading-snug text-zinc-500">${t('Can\x20hold:\x20')}${a['contents']['map']((b,c)=>html`${c?t(',\x20'):''}${link(name(b),AMIIBO['items'][b]?.[y(0x200)]??'')}`)}</p>`:''}
      </div>
      <span class="amiibo-bar" aria-hidden="true"><span style=${{'width':''[y(0x23b)](a['percent'],'%')}}></span></span>
      <span class="w-11 shrink-0 text-right text-zinc-200 tabular-nums">${a[y(0x22a)+'t']}</span>
    </li>`;}function sectionBlock(a){const z=_ef9068n;return html`
    <div key=${a['id']}>
      <div class="flex flex-wrap items-center gap-x-2 gap-y-1 px-2.5 pt-2 pb-1">
        ${icon(a[z(0x269)],z(0x255)+z(0x20a)+'c-400')}
        <span class="font-medium text-zinc-50">${a['title']}</span>
        <span class=${cls(z(0x268),a[z(0x1fe)]?z(0x202)+z(0x23f)+'-sky-400/1'+'0\x20text-sky'+z(0x1e9):z(0x204)+'e\x20text-zin'+z(0x235))}>${a[z(0x214)]}</span>
        ${a['staged']?'':html`<span class="text-[11px] text-zinc-500">${t(z(0x1f5)+z(0x277))}</span>`}
        ${a[z(0x26f)][z(0x21b)]?html`<span class="ml-auto text-zinc-400 tabular-nums">×${a[z(0x234)]}</span>`:''}
      </div>
      ${a[z(0x1ec)]?html`<p class="px-2.5 text-[11px] text-zinc-500">${a[z(0x1ec)]}</p>`:''}
      ${a['items'][z(0x21b)]?html`<ul class="px-1.5 pt-0.5 pb-2">${a[z(0x26f)]['map'](itemRow)}</ul>`:html`<p class="px-2.5 pb-2 text-zinc-500">${t(z(0x273))}</p>`}
    </div>`;}function figurePicture(a,b){const A=_ef9068n;return a[A(0x242)]?html`<img src=${a[A(0x242)]} alt="" class="size-full object-contain">`:icon(A(0x260),b);}function render(){const B=_ef9068n,a=AMIIBO_STAGE_IDS[B(0x23d)](g=>({'id':g,'label':amiiboStageLabel(g),'about':amiiboStageAbout(g)})),b=shownFigures['value'],c=AMIIBO_SERIES_IDS[B(0x24e)](g=>{const C=B,h=b[C(0x26b)](i=>i[C(0x220)]===g)[C(0x23d)](figureView);return h[C(0x21b)]?[{'id':g,'label':amiiboSeriesLabel(g),'figures':h}]:[];}),d=b[B(0x248)](g=>g['id']===state[B(0x1ee)])??b[0x2*-0x254+0x40a+0x1*0x9e]??null,e=d&&figureView(d),f=sectionViews(d);return html`
    <section class="amiibo text-xs text-zinc-200">
      <div class="sticky -top-2.5 z-10 -mx-2.5 -mt-2.5 mb-2.5 border-b border-line bg-panel-solid/95 px-2.5 pt-2.5 pb-2 backdrop-blur">
        <div class="flex gap-1" role="tablist" aria-label=${t(B(0x20e)+B(0x218))}>
          ${a[B(0x23d)](g=>html`
            <button type="button" key=${g['id']} role="tab" aria-selected=${String(state[B(0x272)]===g['id'])}
              class=${cls(B(0x224)+B(0x1f8)+'x-1\x20cursor'+'-pointer\x20i'+B(0x216)+B(0x275)+'center\x20rou'+B(0x1eb)+B(0x1ea)+B(0x233)+'medium\x20tra'+B(0x25f)+B(0x270),state['stage']===g['id']?B(0x223)+B(0x221)+B(0x271)+'-100':'text-zinc-'+B(0x24d)+'bg-white/6'+B(0x209)+B(0x274))}
              data-tip=${g[B(0x230)]} data-tip-side="bottom" data-tip-hover @click=${()=>state[B(0x272)]=g['id']}>
              <span class="truncate">${g[B(0x238)]}</span>
            </button>`)}
        </div>
      </div>

      <div class="relative mb-1">
        ${icon(B(0x22f),B(0x26d)+B(0x212)+'absolute\x20t'+B(0x227)+B(0x21d)+'nslate-y-1'+B(0x261)+B(0x1e7)+B(0x232))}
        <input type="search" class="ui-input pl-7" value=${state[B(0x26b)]} @input=${model(g=>state[B(0x26b)]=g)}
          placeholder=${t(B(0x265)+'em')} title=${t(B(0x262)+B(0x1f7)+B(0x245))}>
      </div>

      ${c[B(0x23d)](g=>html`
        <h4 key=${B(0x249)[B(0x23b)](g['id'])} class="ui-section-title">${g[B(0x238)]}</h4>
        <div key=${g['id']} class="grid grid-cols-[repeat(auto-fill,minmax(2.5rem,1fr))] gap-1">
          ${g[B(0x217)]['map'](h=>html`
            <button type="button" key=${h['id']} class=${cls('amiibo-fig'+B(0x213),e?.['id']===h['id']&&B(0x276)+B(0x25d))}
              aria-pressed=${String(e?.['id']===h['id'])} aria-label=${h[B(0x211)]}
              data-tip=${h[B(0x211)]} data-tip-side="bottom" data-tip-hover @click=${()=>state[B(0x1ee)]=h['id']}>
              ${h['img']?html`<img src=${h[B(0x242)]} alt="" loading="lazy" class="size-full object-contain">`:icon(B(0x260),B(0x215)+B(0x20a)+B(0x254))}
            </button>`)}
        </div>`)}
      ${c['length']?'':html`<p class="py-6 text-center text-zinc-500">${t('No\x20amiibo\x20'+B(0x22d)+'.')}</p>`}

      ${e?html`
        <article class="ui-card mt-2.5">
          <header class="flex items-center gap-2.5 border-b border-line px-2 py-1.5">
            <span class="amiibo-figure pointer-events-none size-12 shrink-0">${figurePicture(e,B(0x1f9)+B(0x20a)+B(0x254))}</span>
            <div class="min-w-0">
              <h3 class="font-title text-[14px] text-tan">${e[B(0x211)]}</h3>
              <p class="text-[11px] text-zinc-500">${e[B(0x220)]}</p>
            </div>
          </header>

          ${e[B(0x231)]['length']?html`
            <ul class="list-disc space-y-1 py-2 pr-2.5 pl-7 leading-relaxed text-zinc-300">
              ${e[B(0x231)][B(0x23d)](g=>html`<li key=${g}>${g}</li>`)}
            </ul>`:''}

          <div class=${cls(B(0x1fd)+'ivide-line',e[B(0x231)][B(0x21b)]&&f[B(0x21b)]&&B(0x203)+B(0x25b))}>
            ${f[B(0x23d)](sectionBlock)}
          </div>
        </article>`:''}
    </section>`;}registerPane({'id':'amiibo','order':0x46,'icon':_ef9068n(0x243),'label':_ef9068n(0x243),'wide':!![],'available':()=>settings[_ef9068n(0x206)],'render':render,async 'open'(){const D=_ef9068n;local['catalog']=null;const a=await loadCatalog();local[D(0x208)]=a?markRaw(a):null;}});