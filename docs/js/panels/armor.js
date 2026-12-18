/*! Sheikah+ © 2026 mikezheng. All rights reserved. This file is compiled output: no part of it may be reproduced, distributed or modified without prior written permission, and it may not be used to train machine learning or AI models. Unofficial fan project, not affiliated with or endorsed by Nintendo. The Legend of Zelda: Breath of the Wild is a trademark of Nintendo. */
const _f65930l=_f65930b;(function(a,b){const k=_f65930b,c=a();while(!![]){try{const d=parseInt(k(0x224))/(-0xb5*-0xe+-0x2*0x5c3+0x1a1)*(-parseInt(k(0x201))/(0x1b8e+0xe*-0x1c5+-0x2c6))+-parseInt(k(0x24c))/(-0x4af+0x2*0x59+0x100*0x4)+parseInt(k(0x23d))/(0x1*-0x286+-0x2a7+-0x3*-0x1bb)+-parseInt(k(0x21a))/(-0x3*-0xcde+0xa*-0xd3+-0xa1d*0x3)*(parseInt(k(0x249))/(-0x1*-0x1422+0x3*-0x191+0xf69*-0x1))+-parseInt(k(0x180))/(0x1393+-0x1*-0x1a26+0x2db2*-0x1)+-parseInt(k(0x1f7))/(-0x4*0x1ac+-0x591+0xc49)*(parseInt(k(0x1c5))/(-0xe81*-0x1+-0x466*0x4+-0x64*-0x8))+parseInt(k(0x1df))/(0x4eb+-0xd25+0x844);if(d===b)break;else c['push'](c['shift']());}catch(e){c['push'](c['shift']());}}}(_f65930a,-0x3b43*0x5+-0x43eed+0x8cb33*0x1));import{registerPane}from'../app/panes.js';import{asset}from'../core/assets.js';import{cls,html,model}from'../core/html.js';import{computed,markRaw,nextTick,reactive}from'../core/reactive.js';import{settings}from'../core/settings.js';import{ARMOR}from'../data/armor.js';import{t}from'../i18n/index.js';import{armorBonusAbout,armorBonusName,armorCategoryLabel,armorCategoryShown,armorEffectAbout,armorEffectName,armorSlotLabel,armorIconUrl,DEFENSE_TABLE,effectIconStyle,FAIRY_COSTS,FAIRY_QUERY}from'../services/armor.js';import{catalogImageUrl,findCatalogEntry,loadCatalog}from'../services/catalog.js';import{actorName,msg}from'../services/msg.js';import{groupLink}from'../ui/groupLink.js';import{icon}from'../ui/icons.js';import{infoTip}from'../ui/widgets.js';const state=reactive({'tab':_f65930l(0x222),'category':'','effect':'','upgradableOnly':![],'filter':'','materialFilter':''}),local=reactive({'catalog':null}),TABS=Object[_f65930l(0x228)]([{'id':'armor','label':_f65930l(0x1f8),'icon':_f65930l(0x1d6)},{'id':'materials','label':_f65930l(0x24a),'icon':_f65930l(0x1b3)+_f65930l(0x1d5)},{'id':_f65930l(0x1fb),'label':_f65930l(0x1f4),'icon':_f65930l(0x1ad)}]),CATEGORIES=['standard','dlc',_f65930l(0x1a2)],RUPEE=asset('img/icons/'+'rupee.svg');function name(a){return actorName(a)||a;}function words(a){const m=_f65930l;return a[m(0x210)+'e']()[m(0x242)](/\s+/)[m(0x184)](b=>b);}function unionQuery(a){const n=_f65930l,b=new Set();for(const c of a){for(const d of(c??'')['split'](n(0x185))){if(d)b['add'](d);}}return[...b]['join'](n(0x185));}let thumbs=new Map(),thumbsCatalog=null;function itemImage(a){const o=_f65930l,{catalog:b}=local;if(!b)return'';thumbsCatalog!==b&&(thumbsCatalog=b,thumbs=new Map());let c=thumbs['get'](a);if(c===undefined){c='';for(const d of ARMOR[o(0x1b4)][a]?.[o(0x1e3)]??[a]){const e=findCatalogEntry(b,d,'materials');if(e){c=catalogImageUrl(e);break;}}thumbs[o(0x248)](a,c);}return c;}function mapLink({item:item='',label:label='',query:query='',thumb:thumb=![],className:className=''}){const p=_f65930l,a=thumb&&item?itemImage(item):'';return groupLink({'label':label||name(item),'query':item?ARMOR[p(0x1b4)][item]?.[p(0x232)]:query,'source':p(0x222),'picture':a?html`<img src=${a} alt="" loading="lazy" class="cook-thumb">`:'','class':className});}function effectView(a){const q=_f65930l;return{'id':a,'name':armorEffectName(a),'about':armorEffectAbout(a),'icon':effectIconStyle(ARMOR[q(0x199)][a],-0x1*0x1832+-0x2*-0x320+-0x2*-0x902)};}function sourceView(a){const s=_f65930l,b=(c,d,e,f='')=>{const r=_f65930b,[g,h='']=d[r(0x242)](r(0x1ab));return{'icon':c,'prefix':g,'label':e,'suffix':h,'query':f};};switch(a['type']){case s(0x1f2):{const c=a[s(0x21b)]?msg('StaticMsg/'+'LocationMa'+s(0x1da),a[s(0x21b)]):'',d=c?t(s(0x223)+'ame}\x20({pla'+s(0x1fa),{'name':s(0x1ab),'place':c}):t(s(0x223)+s(0x1e8));return b(s(0x225),d,name(a[s(0x19f)]),a[s(0x232)]);}case s(0x1af):return b('totk-compe'+s(0x197)+s(0x1ce),s(0x1ab),t(s(0x23a)+s(0x204)),a[s(0x232)]);case'shrine':return b('totk-compe'+s(0x197)+s(0x1ce),t(s(0x1b2)+s(0x1a3)),msg(s(0x217)+s(0x22a),a[s(0x195)]),a['query']);case s(0x1eb):return b(s(0x225),t(s(0x1f6)+s(0x245)+s(0x1ff),{'name':s(0x1ab),'place':msg(s(0x217)+s(0x1fc)+'rker',a[s(0x21b)])}),name(a[s(0x19f)]),a[s(0x232)]);case s(0x1c3):return b(s(0x21f),t(s(0x1be)+s(0x215)+s(0x1e8)),name(a[s(0x19f)]),a[s(0x232)]);case s(0x1a2):return b(s(0x21f),t('amiibo:\x20{n'+'ame}'),t(a['figure']));default:return b(s(0x18c)+s(0x197)+'sure',s(0x1ab),t(s(0x219)+s(0x1ed)+s(0x19d)));}}function pieceView(a,b){const u=_f65930l,c=b[u(0x1fe)][u(0x1ef)](e=>sourceView(e)),d=b[u(0x1fe)][u(0x20f)](e=>e[u(0x1bc)]==='rebuy');return{'id':a,'name':name(a),'slot':armorSlotLabel(b[u(0x1e7)]),'icon':armorIconUrl(a),'defense':b[u(0x189)],'price':b['price'],'priceTitle':d?t('Price\x20to\x20b'+u(0x22d)+u(0x19e)+u(0x1e9),{'name':name(d['npc'])}):t(u(0x20d)),'effect':b['effect']&&effectView(b[u(0x1b9)]),'traits':(b[u(0x200)]??[])[u(0x1ef)](e=>t(e)),'sources':c,'query':unionQuery(c[u(0x1ef)](e=>e[u(0x232)]))};}function upgradeTables(a){const v=_f65930l,b=new Map();for(const d of a){const e=ARMOR[v(0x1bf)][d][v(0x181)];if(!e)continue;const f=JSON[v(0x24e)](e);let g=b[v(0x1a0)](f);!g&&(g={'key':d,'title':'','names':[],'levels':e[v(0x1ef)](([h,i])=>({'defense':h,'materials':i}))},b['set'](f,g)),g[v(0x21e)][v(0x1d8)](name(d));}const c=[...b[v(0x226)]()];if(c[v(0x1f5)]>0x24d9*-0x1+-0x134e*0x1+0x3828){for(const h of c)h[v(0x1cb)]=h['names']['join'](t(',\x20'));}return c;}const categories=computed(()=>CATEGORIES[_f65930l(0x184)](armorCategoryShown));function _f65930b(a,b){a=a-(-0x5f*-0x4a+0x1*0x1961+-0x3358);const c=_f65930a();let d=c[a];if(_f65930b['cOjGDG']===undefined){var e=function(h){const i='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=';let j='',l='';for(let m=0x1b3d*-0x1+-0x1832+-0x3*-0x1125,n,o,p=0xf21+-0x7f3+0x397*-0x2;o=h['charAt'](p++);~o&&(n=m%(0x111a+-0x22c6+-0x236*-0x8)?n*(-0x11a1+-0x266+0x1447)+o:o,m++%(0x25b7+-0x18eb+-0xcc8))?j+=String['fromCharCode'](0x101c+0x4d1*0x1+0x1*-0x13ee&n>>(-(-0x397*-0x5+-0xe6f+-0x382)*m&0x13b2+-0x1cc5*0x1+0x919)):0x1*-0x187d+0xa06+0xe77){o=i['indexOf'](o);}for(let q=0x4bd*0x3+0x299+-0x10d0,r=j['length'];q<r;q++){l+='%'+('00'+j['charCodeAt'](q)['toString'](0x116e+-0x1f04+0xda6*0x1))['slice'](-(-0xe51+-0xe32*-0x1+-0x21*-0x1));}return decodeURIComponent(l);};_f65930b['pRUNRO']=e,_f65930b['JkplhI']={},_f65930b['cOjGDG']=!![];}const f=c[-0xcd8*0x3+0x34+-0x1be*-0x16];_f65930b['eZgVrI']!==f&&(_f65930b['JkplhI']={},_f65930b['eZgVrI']=f);const g=_f65930b['JkplhI'][a];return g===undefined?(d=_f65930b['pRUNRO'](d),_f65930b['JkplhI'][a]=d):d=g,d;}function pickedCategory(){const w=_f65930l;return state[w(0x1b7)]&&categories[w(0x1cd)]['includes'](state[w(0x1b7)])?state[w(0x1b7)]:'';}const armorGroups=computed(()=>ARMOR['groups'][_f65930l(0x184)](a=>categories[_f65930l(0x1cd)][_f65930l(0x207)](a[_f65930l(0x1b7)]))),armorPieces=computed(()=>Object[_f65930l(0x186)](ARMOR['pieces'])[_f65930l(0x184)](([,a])=>categories[_f65930l(0x1cd)][_f65930l(0x207)](a[_f65930l(0x1b7)]))),groupViews=computed(()=>armorGroups['value'][_f65930l(0x1ef)](a=>{const x=_f65930l,b=a['pieces'][x(0x1ef)](f=>pieceView(f,ARMOR[x(0x1bf)][f])),c=upgradeTables(a['pieces']),d=a['pieces'][x(0x243)](f=>ARMOR[x(0x1bf)][f][x(0x181)]??[])[x(0x243)](f=>f[0x0+0x1f48+-0x1f47])[x(0x1ef)](f=>name(f[-0x10d2+-0x7a*0x8+0x14a2])),e=a[x(0x1b8)]&&{'name':armorBonusName(a['bonus']),'about':armorBonusAbout(a[x(0x1b8)])};return{'key':a[x(0x1bf)][0x1*-0xdcc+-0x143b+0x2207*0x1],'category':a[x(0x1b7)],'name':a[x(0x209)]?t(a[x(0x209)]):'','bonus':e,'upgradable':c['length']>-0x8*-0xdb+-0x4a*-0x18+-0xdc8,'pieces':b,'upgrades':c,'effects':b['flatMap'](f=>f['effect']?[f[x(0x1b9)]['id']]:[]),'search':[a[x(0x209)]&&t(a[x(0x209)]),...b[x(0x243)](f=>[f['name'],f[x(0x1b9)]?.[x(0x209)],...f[x(0x200)],...f[x(0x1fe)][x(0x1ef)](g=>g[x(0x230)])]),e?.['name'],...new Set(d)][x(0x18f)]('\x20')[x(0x210)+'e']()};}));function shownGroups(){const y=_f65930l,a=words(state[y(0x184)]),b=pickedCategory();return groupViews[y(0x1cd)][y(0x184)](c=>(!b||c[y(0x1b7)]===b)&&(!state[y(0x1b9)]||c[y(0x199)][y(0x207)](state[y(0x1b9)]))&&(!state[y(0x1a5)+'Only']||c['upgradable'])&&a[y(0x1ee)](d=>c['search'][y(0x207)](d)));}function categoryChips(){const z=_f65930l;if(categories[z(0x1cd)]['length']<-0x21cb+0x13b2+-0xe1b*-0x1)return[];return[{'id':'','label':t(z(0x1d9))},...categories[z(0x1cd)][z(0x1ef)](a=>({'id':a,'label':armorCategoryLabel(a)}))];}const effectChips=computed(()=>Object[_f65930l(0x202)](ARMOR[_f65930l(0x199)])[_f65930l(0x1ef)](a=>effectView(a))),effectNotes=computed(()=>effectChips[_f65930l(0x1cd)][_f65930l(0x184)](a=>a[_f65930l(0x221)])),materialRows=computed(()=>{const A=_f65930l,a=new Map();for(const [b,c]of armorPieces[A(0x1cd)]){(c[A(0x181)]??[])['forEach'](([,d],e)=>{const B=A;for(const [f,g]of d){let h=a[B(0x1a0)](f);if(!h)a[B(0x248)](f,h={'id':f,'total':0x0,'uses':[],'search':''});h[B(0x1ea)]+=g;let i=h['uses']['find'](j=>j[B(0x1aa)]===b);if(!i)h[B(0x231)][B(0x1d8)](i={'key':b,'name':name(b),'levels':[]});i[B(0x1ca)][B(0x1d8)]([e+(0xb*-0x2ad+-0x1*0x187d+0x35ed),g]);}});}for(const d of a[A(0x226)]())d['search']=[name(d['id']),...d[A(0x231)][A(0x1ef)](e=>e['name'])][A(0x18f)]('\x20')['toLowerCas'+'e']();return Object[A(0x202)](ARMOR['items'])[A(0x243)](e=>a[A(0x1a0)](e)??[]);});function shownMaterials(){const C=_f65930l,a=words(state[C(0x203)+C(0x192)]);return materialRows[C(0x1cd)][C(0x184)](b=>a['every'](c=>b['search'][C(0x207)](c)));}const defenseExceptions=computed(()=>armorPieces[_f65930l(0x1cd)]['flatMap'](([a,b])=>{const D=_f65930l;if(!b[D(0x181)])return[];const c=[b[D(0x189)],...b[D(0x181)][D(0x1ef)](e=>e[0x4bd*0x3+0x299+-0x10d0])],d=DEFENSE_TABLE['find'](e=>e[0x116e+-0x1f04+0xd96*0x1]===b[D(0x189)]);return d&&d[D(0x1ee)]((e,f)=>e===c[f])?[]:[{'name':name(a),'values':c[D(0x18f)](D(0x1d4))}];})),rebuyShop=computed(()=>{const E=_f65930l,a=[];let b;for(const c of armorGroups[E(0x1cd)][E(0x243)](d=>d[E(0x1bf)])){const d=ARMOR['pieces'][c],e=d['sources']['find'](f=>f[E(0x1bc)]===E(0x1eb));e&&d[E(0x1d0)]&&(b=e,a[E(0x1d8)]({'name':name(c),'price':d[E(0x1d0)]}));}return b?{'name':name(b[E(0x19f)]),'place':msg(E(0x217)+E(0x1fc)+'rker',b[E(0x21b)]),'query':b[E(0x232)],'rows':a}:null;}),bonusRows=computed(()=>{const F=_f65930l,a=new Map();for(const b of armorGroups[F(0x1cd)]){if(b[F(0x1b8)])a[F(0x248)](b[F(0x1b8)],[...a[F(0x1a0)](b['bonus'])??[],t(b[F(0x209)])]);}return[...a]['map'](([c,d])=>({'id':c,'name':armorBonusName(c),'about':armorBonusAbout(c),'sets':d[F(0x18f)](t(',\x20'))}));});function selectTab(a,b){state['tab']=a,nextTick(()=>{const G=_f65930b,c=b[G(0x1a9)]('.floating-'+G(0x214));if(c)c[G(0x1db)]=-0xe51+-0xe32*-0x1+-0x1f*-0x1;});}function stars(a){const H=_f65930l;return'★'[H(0x190)](a);}function pieceRow(a){const I=_f65930l;return html`
    <li key=${a['id']} class="flex gap-2 px-2 py-1.5">
      <img class="armor-icon size-9 shrink-0" src=${a[I(0x1e6)]} alt=${a[I(0x209)]} loading="lazy">
      <div class="min-w-0 flex-1">
        <div class="flex flex-wrap items-center gap-x-2 gap-y-0.5">
          ${a['query']?mapLink({'label':a['name'],'query':a[I(0x232)],'className':'font-mediu'+'m'}):html`<span class="font-medium text-zinc-50">${a['name']}</span>`}
          <span class="text-[11px] text-zinc-500">${a[I(0x1e7)]}</span>
          <span class="ml-auto flex shrink-0 items-center gap-2 tabular-nums">
            ${a['price']?html`
              <span class="flex items-center gap-0.5 text-emerald-200" title=${a[I(0x1bd)]}>
                <img width="10" src=${RUPEE} alt=""> ${a[I(0x1d0)]}
              </span>`:''}
            <span class="flex items-center gap-0.5 text-zinc-100" title=${t(I(0x24d))}>${icon(I(0x188),'text-[12px'+I(0x24b)+I(0x240))} ${a['defense']}</span>
          </span>
        </div>
        ${a['effect']?html`
          <div class="mt-0.5 flex items-center gap-1.5 text-zinc-300" title=${a[I(0x1b9)][I(0x221)]}>
            <span class="armor-effect" style=${a[I(0x1b9)]['icon']}></span> ${a['effect'][I(0x209)]}
          </div>`:''}
        ${a['traits'][I(0x1ef)](b=>html`<p class="mt-0.5 text-zinc-300">${b}</p>`)}
        <p class="mt-0.5 leading-relaxed text-zinc-400">${a[I(0x1fe)]['map']((b,c)=>html`${c?html`<span class="mx-1 text-zinc-600">·</span>`:''}${icon(b[I(0x1e6)],I(0x1bb)+I(0x19b))}${b['prefix']}${b[I(0x232)]?mapLink({'label':b[I(0x230)],'query':b['query']}):b['label']}${b['suffix']}`)}</p>
      </div>
    </li>`;}function upgradeTable(a){const J=_f65930l;return html`
    ${a[J(0x1cb)]?html`<p class="border-t border-line px-2.5 pt-1.5 text-[11px] text-zinc-400">${a[J(0x1cb)]}</p>`:''}
    <table class=${cls(J(0x238)+J(0x18a),!a[J(0x1cb)]&&'border-t\x20b'+'order-line')}>
      <tbody>
        ${a['levels'][J(0x1ef)]((b,c)=>html`
          <tr>
            <th class="text-amber-300" aria-label=${t('Level\x20{n}',{'n':c+(-0xcd8*0x3+0x34+-0xcc7*-0x3)})}>${stars(c+(-0x1*-0x14ea+-0xb9*-0x1d+-0x2*0x14ef))}</th>
            <td class="w-9 text-right text-zinc-100 tabular-nums" title=${t('Defense')}>${b[J(0x189)]}</td>
            <td class="leading-relaxed">${b[J(0x1c0)]['map'](([d,e],f)=>html`${f?html`<span class="mx-1.5 text-zinc-600">+</span>`:''}${mapLink({'item':d,'thumb':!![]})}<span class="text-zinc-400 tabular-nums"> ×${e}</span>`)}</td>
          </tr>`)}
      </tbody>
    </table>`;}function armorTab(){const K=_f65930l,a=shownGroups(),b=pickedCategory(),c=categoryChips(),d=effectChips[K(0x1cd)][K(0x20f)](f=>f['id']===state[K(0x1b9)]);return html`
    <div key=${K(0x222)}>
      <div class="mb-2.5 space-y-1.5">
        <div class="relative">
          ${icon('search','pointer-ev'+K(0x216)+K(0x21d)+'op-1/2\x20lef'+'t-2.5\x20-tra'+K(0x234)+'/2\x20text-[1'+K(0x1c7)+K(0x22f))}
          <input type="search" class="ui-input pl-7" value=${state[K(0x184)]} @input=${model(e=>state['filter']=e)}
            placeholder=${t('Filter\x20by\x20'+K(0x1ae)+K(0x237)+K(0x239))}>
        </div>
        <div class="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          ${c[K(0x1f5)]?html`
            <div class="ui-segmented inline-flex" role="radiogroup">
              ${c['map'](e=>html`
                <button type="button" key=${e['id']} role="radio" aria-checked=${String(b===e['id'])}
                  class=${cls({'active':b===e['id']})} @click=${()=>state[K(0x1b7)]=e['id']}>${e[K(0x230)]}</button>`)}
            </div>`:''}
          <label class="ml-auto flex cursor-pointer items-center gap-1.5 text-[11.5px] text-zinc-300">
            <input type="checkbox" checked=${state[K(0x1a5)+K(0x187)]} @change=${f=>state[K(0x1a5)+K(0x187)]=f[K(0x1f3)][K(0x22c)]} class="ui-switch"> ${t('Upgradable'+K(0x241))}
          </label>
        </div>
        <div class="flex items-start gap-2">
          <span class="flex h-6 shrink-0 items-center text-[11.5px] text-zinc-400">${t(K(0x1ba))}</span>
          <div class="flex min-w-0 flex-1 flex-wrap items-center gap-0.5">
            ${effectChips[K(0x1cd)][K(0x1ef)](f=>html`
              <button type="button" key=${f['id']} class=${cls('armor-effe'+K(0x23b),state[K(0x1b9)]===f['id']?'active':state[K(0x1b9)]?K(0x18d):'')}
                aria-pressed=${String(state['effect']===f['id'])} aria-label=${f[K(0x209)]} data-tip=${f[K(0x209)]} data-tip-hover
                @click=${()=>state['effect']=state['effect']===f['id']?'':f['id']}>
                <span class="armor-effect" style=${f[K(0x1e6)]}></span>
              </button>`)}
            ${d?html`
              <button type="button" class="ml-1 inline-flex h-6 cursor-pointer items-center gap-1 rounded-md bg-sky-400/15 pr-1.5 pl-2 text-[11.5px] text-sky-100 hover:bg-sky-400/25"
                aria-label=${t('Any\x20effect')} @click=${()=>state[K(0x1b9)]=''}>
                ${d['name']} ${icon('x',K(0x196)+K(0x205)+K(0x18e))}
              </button>`:''}
          </div>
        </div>
      </div>

      <ul class="space-y-2">
        ${a['map'](e=>html`
          <li key=${e[K(0x1aa)]} class="ui-card">
            ${e['name']?html`<h3 class="border-b border-line px-2 py-1 font-title text-[13px] text-tan">${e['name']}</h3>`:''}
            ${e[K(0x1b8)]?html`
              <div class="flex flex-wrap items-center gap-x-2 gap-y-0.5 border-b border-line px-2 py-1">
                <span class="cook-badge border-tan/40 bg-tan/10 text-tan">${t(K(0x229))}</span>
                <span class="font-medium text-zinc-50">${e[K(0x1b8)][K(0x209)]}</span>
                ${e[K(0x1b8)]['about']?html`<span class="text-zinc-400">${e[K(0x1b8)][K(0x221)]}</span>`:''}
              </div>`:''}
            <ul class="divide-y divide-line/60">
              ${e[K(0x1bf)]['map'](pieceRow)}
            </ul>
            ${e['upgrades'][K(0x1ef)](upgradeTable)}
          </li>`)}
      </ul>
      ${a[K(0x1f5)]?'':html`<p class="py-6 text-center text-zinc-500">${t(K(0x1a8)+'.')}</p>`}
    </div>`;}function materialsTab(){const L=_f65930l,a=shownMaterials();return html`
    <div key=${'materials'}>
      <div class="relative mb-2">
        ${icon(L(0x23e),L(0x1c1)+L(0x216)+'absolute\x20t'+L(0x220)+L(0x23f)+'nslate-y-1'+L(0x18b)+L(0x1c7)+L(0x22f))}
        <input type="search" class="ui-input pl-7" value=${state[L(0x203)+L(0x192)]} @input=${model(b=>state[L(0x203)+'lter']=b)}
          placeholder=${t('Filter\x20mat'+L(0x218)+L(0x222))}>
      </div>
      <table class="cook-table">
        <thead>
          <tr>
            <th>${t('Material')}</th>
            <th class="text-right whitespace-nowrap">${t(L(0x212))} ${infoTip(t(L(0x23c)+L(0x20a)+'ce\x20of\x20armo'+'r\x20to\x20★★★★.'))}</th>
            <th class="w-[52%]">${t(L(0x1a1))}</th>
          </tr>
        </thead>
        <tbody>
          ${a[L(0x1ef)](b=>html`
            <tr key=${b['id']}>
              <td class="align-top">${mapLink({'item':b['id'],'thumb':!![]})}</td>
              <td class="text-right align-top text-zinc-100 tabular-nums">${b[L(0x1ea)]}</td>
              <td>
                <details>
                  <summary class="cursor-pointer text-zinc-300 hover:text-zinc-100">${t('{n}\x20pieces'+L(0x1c9),{'n':b[L(0x231)][L(0x1f5)]})}</summary>
                  <ul class="mt-1 space-y-0.5 text-[11.5px] text-zinc-400">
                    ${b['uses']['map'](c=>html`
                      <li key=${c['key']} class="flex gap-1.5">
                        <span class="min-w-0 flex-1 text-zinc-300">${c['name']}</span>
                        <span class="shrink-0 tabular-nums">${c['levels']['map'](([d,e],f)=>html`${f?html`<span>, </span>`:''}<span class="text-amber-300/90">★${d}</span> ×${e}`)}</span>
                      </li>`)}
                  </ul>
                </details>
              </td>
            </tr>`)}
        </tbody>
      </table>
      ${a[L(0x1f5)]?'':html`<p class="py-6 text-center text-zinc-500">${t(L(0x1a8)+'.')}</p>`}
    </div>`;}function guideTab(){const M=_f65930l,a=defenseExceptions[M(0x1cd)],b=rebuyShop[M(0x1cd)];return html`
    <div key=${M(0x1fb)} class="leading-relaxed text-zinc-300">
      <h4 class="ui-section-title first:mt-0">${t(M(0x1cf)+M(0x1a6))}</h4>
      <p class="mb-1.5">${icon(M(0x236),M(0x19a)+M(0x24b)+'c-400')}${mapLink({'label':t(M(0x1cf)+M(0x20e)+'s'),'query':FAIRY_QUERY})}</p>
      <table class="cook-table">
        <thead>
          <tr><th>${t(M(0x1cf)+'ies\x20restor'+'ed')}</th><th>${t(M(0x1e5)+'ed')}</th><th>${t(M(0x1e4)+M(0x191))}</th></tr>
        </thead>
        <tbody>
          ${FAIRY_COSTS[M(0x1ef)]((c,d)=>html`
            <tr>
              <td class="tabular-nums">${d+(-0x25f0+0x25ba+-0xb*-0x5)}</td>
              <td class="tabular-nums"><img width="10" src=${RUPEE} alt="" class="mr-0.5 inline align-[-1px]"> ${c}</td>
              <td class="text-amber-300">${stars(d+(0x1*0x36d+0x1*0x1535+-0x18a1))}</td>
            </tr>`)}
        </tbody>
      </table>

      <h4 class="ui-section-title">${t(M(0x24d))}</h4>
      <table class="cook-table">
        <thead>
          <tr><th>${t(M(0x213))}</th>${[0x2f4+-0xa4*0x21+0x1231*0x1,0x3*-0x55c+-0x22ee*-0x1+-0x12d8,-0xca4*-0x1+0x18*-0x22+-0x971,-0x22a*0x3+-0x45b+0x9*0x135][M(0x1ef)](c=>html`<th class="text-amber-300">${stars(c)}</th>`)}</tr>
        </thead>
        <tbody>
          ${DEFENSE_TABLE[M(0x1ef)](c=>html`
            <tr>${c[M(0x1ef)]((d,e)=>html`<td class=${cls(M(0x1f1)+'ms',e?'':M(0x1c8)+M(0x1c4))}>${d}</td>`)}</tr>`)}
        </tbody>
      </table>
      ${a[M(0x1f5)]?html`
        <p class="ui-help mt-1.5">${t(M(0x19c)+':')} ${a[M(0x1ef)]((c,d)=>html`${d?html`<span>${t(',\x20')}</span>`:''}${c[M(0x209)]} (${c[M(0x226)]})`)}</p>`:''}

      <h4 class="ui-section-title">${t(M(0x208))}</h4>
      <ul class="ui-card divide-y divide-line">
        ${effectNotes['value']['map'](c=>html`
          <li class="flex items-start gap-2 px-2.5 py-1.5">
            <span class="armor-effect mt-0.5" style=${c[M(0x1e6)]}></span>
            <span class="w-24 shrink-0 font-medium text-zinc-100">${c[M(0x209)]}</span>
            <span class="min-w-0 flex-1">${c[M(0x221)]}</span>
          </li>`)}
      </ul>

      <h4 class="ui-section-title">${t(M(0x1b0)+'s')} ${infoTip(t('Upgradable'+M(0x1b1)+M(0x1cc)+M(0x1d2)+M(0x17f)+M(0x1b6)))}</h4>
      <ul class="ui-card divide-y divide-line">
        ${bonusRows[M(0x1cd)]['map'](c=>html`
          <li class="px-2.5 py-1.5">
            <span class="font-medium text-zinc-100">${c[M(0x209)]}</span> ${c[M(0x221)]?html`<span class="text-zinc-400">— ${c[M(0x221)]}</span>`:''}
            <div class="text-[11.5px] text-zinc-400">${c[M(0x244)]}</div>
          </li>`)}
      </ul>
      ${settings[M(0x1e0)]?html`<p class="ui-help mt-1.5">${t(M(0x194)+M(0x1ec)+M(0x22e)+M(0x1dc)+'nt\x20Helm\x20fo'+M(0x211)+M(0x1dd)+M(0x1f9)+'s.')}</p>`:''}

      <h4 class="ui-section-title">${t('Lost\x20armor')}</h4>
      ${b?html`
        <p class="mb-1.5">${mapLink({'label':b[M(0x209)],'query':b['query']})}<span class="text-zinc-400"> · ${b[M(0x21b)]}</span>${infoTip(t(M(0x21c)+M(0x1fd)+M(0x1b5)+M(0x246)+M(0x1a4)+M(0x227)+M(0x1a7)))}</p>
        <table class="cook-table">
          <tbody>
            ${b[M(0x1d7)][M(0x1ef)](c=>html`
              <tr>
                <td>${c['name']}</td>
                <td class="w-20 text-right text-emerald-200 tabular-nums"><img width="10" src=${RUPEE} alt="" class="mr-0.5 inline align-[-1px]"> ${c[M(0x1d0)]}</td>
              </tr>`)}
          </tbody>
        </table>`:''}
    </div>`;}function _f65930a(){const P=['ihrOzsbbBMnPzq','zw50ifbYB2zPyW','Dw0GDhjHBNnPDa','mta1mZGWntbdtuLsB1m','DxnLqw1PAwjV','y2vUDgvYigDHCa','Aw4TDY0WigzSzq','ywn0B3jZ','vxbNCMfKzxmGDq','uNvWzwvZigfZAW','AwnVBG','C2XVDa','yw1LFq','Bwv9','Dg90ywW','CMvIDxK','AxzPBMuGsgvSBq','ignVBwvZihDPDa','zxzLCNK','BwfW','ndaWigHVDMvYoG','DgfIDwXHCI1UDq','C2HVCa','DgfYz2v0','r3vPzgu','BgvUz3rO','u29SzcbHz2fPBG','nJi4ntuYv1fquxbQ','qxjTB3i','AwvUy3KGyM9UDq','y2v9kq','z3vPzgu','tg9JyxrPB25nyq','yxjZigLUigHPCW','C291CMnLCW','icH7CgXHy2v9kq','DhjHAxrZ','mtjnzM11uLC','A2v5CW','Bwf0zxjPywXgAq','AgvZDa','xsb0zxH0lxnREq','Dc16Aw5JltiWma','Aw5JBhvKzxm','rwzMzwn0CW','BMfTzq','igv2zxj5ihbPzq','DgvTCY1Jzw50zq','Ec0Xign1CNnVCG','uhjPy2u','EsbgB3vUDgfPBG','zMLUza','Dg9mB3DLCKnHCW','CIb0AguGqw5JAq','vg90ywW','qMfZzq','y2fYzc1IB2r5','CMqGzNjVBsb7BG','zw50CY1UB25Lia','u3rHDgLJtxnNlW','zxjPywXZig9Yia','q2HLC3qGDgHHDa','mJa2nwTnB1LjCa','CgXHy2u','qsbZzxqGyxbWzq','ywjZB2X1DguGDa','BMfTzxm','z2LMDa','B3aTms8YigXLzG','ywjVDxq','yxjTB3i','u29SzcbIEsb7BG','mZGWmZfIrwDwsM8','C3rVCMu','DMfSDwvZ','BNKGCgLLy2uGBW','zNjLzxPL','u2v0igjVBNvZ','rhvUz2vVBG','igzVBNqTBwvKAq','y2HLy2TLza','DxKGAxqGywDHAq','CYbJB3vUDcbHCW','EMLUyY01mda','BgfIzwW','DxnLCW','CxvLCNK','zxH0lvSXmNb4xq','BNnSyxrLlxKTmq','Aw9UlwnVBg9YCW','BwfWlxbPBG','zwn0ig9Yig1HDa','yxjTB3iTDxbNCG','zxjPywW','vhjLyxn1CMuGyW','y3qTyNrU','vg8GDxbNCMfKzq','mte5mJm4mg1PDfv0wG','C2vHCMnO','Dc0YlJuGlxrYyq','yY00mda','ig9UBhK','C3bSAxq','zMXHDe1HCa','C2v0CW','igj5ihTUyw1LFq','ieXPBMSGAgfZia','igHVDMvYoNrLEa','C2v0','ndm4nK9dBgThuW','twf0zxjPywXZ','xsb0zxH0lxPPBG','ntKYmdK4veLQD3HN','rgvMzw5Zzq','C3rYAw5NAwz5','Dgv4Dc1BmtrWEa','lteWma','iokyHEkyHsbVCIbOAwC','nJu4mdDTBuflDNO','DxbNCMfKzxm','nsb0zxH0lxnREq','zMXLEcbOltCGBq','zMLSDgvY','ie9sia','zw50CMLLCW','t25SEq','C2HPzwXK','zgvMzw5Zzq','ywrLCW','lZiGDgv4Dc1Bmq','Dg90AY1JB21Wzq','zgLT','ltmWma','AM9PBG','CMvWzwf0','Ccb0BW','BhrLCG','yMCTD2HPDguVnG','vgHLigzVDxiGra','zhvUz2vVBG','Dgv4Dc1BmtfWEa','BMrPDw0TDhjLyq','y2f0ywXVzW','zwzMzwn0CW','Dgv4Dc1BmtjWEa','Dc1BmtfWEf0','rxHJzxb0Aw9UCW','Acb0AguGreXd','BIbMCM9TihTUyq','BNbJ','z2v0','vxnLzcbIEq','yw1PAwjV','BMfTzx0','B2j0ywLUzwqGyq','DxbNCMfKywjSzq','AwvZ','zIbPDc4','tM8GCMvZDwX0CW','y2XVC2vZDa','A2v5','E25HBwv9','CIbQDxn0Awz5lq','yM9VAY1VCgvU','yxjTB3iSigvMzG','y2HLC3q','u2v0igjVBNvZzq','ihnLDhmGBMvLza','q2HLC3qGAw4GEW','Aw52lw1HDgvYAq','AxrLBxm','ihnOB3aGB25Jzq','AgvYlG','y2f0zwDVCNK','yM9UDxm','zwzMzwn0','rwzMzwn0','BxiTmc41ihrLEa','DhLWzq','ChjPy2vuAxrSzq','uxvLC3qGCMv3yq','CgLLy2vZ','Bwf0zxjPywXZ','Cg9PBNrLCI1LDG','lxnREs00mdaVmq','CMv3yxjK','ndaW','ndvZvLv6q3K','lteGCM91BMrLza','mNb4xsb0zxH0lq','Dgv4Dc16Aw5Jlq','ig9MigfYBw9Y','Bgv2zwXZ','DgL0Bgu','igfSBcb0AhjLzq','DMfSDwu','C3vYzq','r3jLyxqGrMfPCG','ChjPy2u','DgfI','ihbPzwnLCYbHDa','lxbVAw50zxiGAq','iokgKIa','ywXZ','Aw52lwfYBw9Y','CM93CW','ChvZAa','qwXS','CMTLCG','C2nYB2XSvg9W'];_f65930a=function(){return P;};return _f65930a();}function render(){const N=_f65930l;return html`
    <section class="armor text-xs text-zinc-200">
      <div class="sticky -top-2.5 z-10 -mx-2.5 -mt-2.5 mb-2.5 flex gap-1 border-b border-line bg-panel-solid/95 px-2.5 pt-2.5 pb-2 backdrop-blur" role="tablist">
        ${TABS[N(0x1ef)](a=>html`
          <button type="button" key=${a['id']} role="tab" aria-selected=${String(state[N(0x1d1)]===a['id'])}
            class=${cls(N(0x183)+N(0x1e2)+N(0x20c)+N(0x1d3)+N(0x20b)+N(0x1ac)+N(0x1e1)+N(0x1c6)+'-md\x20px-1\x20t'+N(0x233)+N(0x22b)+N(0x1de)+N(0x235),state[N(0x1d1)]===a['id']?'hy-glow\x20bg'+N(0x1c2)+N(0x182)+N(0x250):N(0x1c8)+N(0x1f0)+N(0x193)+N(0x247)+N(0x206))}
            @click=${(b,c)=>selectTab(a['id'],c)}>
            ${icon(a[N(0x1e6)],N(0x24f)+']')} ${t(a[N(0x230)])}
          </button>`)}
      </div>
      ${state[N(0x1d1)]===N(0x222)?armorTab():state[N(0x1d1)]===N(0x1c0)?materialsTab():guideTab()}
    </section>`;}registerPane({'id':_f65930l(0x222),'order':0x32,'icon':_f65930l(0x1d6),'label':'Armor','wide':!![],'render':render,async 'open'(){const O=_f65930l;local[O(0x198)]=null;const a=await loadCatalog();local[O(0x198)]=a?markRaw(a):null;}});