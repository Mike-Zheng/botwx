/*! Sheikah+ © 2026 mikezheng. All rights reserved. This file is compiled output: no part of it may be reproduced, distributed or modified without prior written permission, and it may not be used to train machine learning or AI models. Unofficial fan project, not affiliated with or endorsed by Nintendo. The Legend of Zelda: Breath of the Wild is a trademark of Nintendo. */
const _3cb008q=_3cb008b;(function(a,b){const p=_3cb008b,c=a();while(!![]){try{const d=-parseInt(p(0x25a))/(0x1f3c+0xa6f*0x3+-0x3e88)*(-parseInt(p(0x179))/(0x13e6+0x2149+-0x352d))+parseInt(p(0x139))/(-0x1da2+-0x8*-0x2d1+0x71d*0x1)+-parseInt(p(0x1d6))/(0x25e1*0x1+0x2b*-0xc2+0xc1*-0x7)*(-parseInt(p(0x134))/(0x1087+-0xa5a+0x8*-0xc5))+-parseInt(p(0x20c))/(-0x10cd+-0x52*0x17+0x233*0xb)*(parseInt(p(0x23e))/(0x7b1*-0x2+-0x10b2+-0x1*-0x201b))+-parseInt(p(0x23b))/(-0x1*-0xd5b+-0xc50+0x103*-0x1)*(parseInt(p(0x158))/(-0x8b2+-0x2b*0x91+0xe*0x25d))+parseInt(p(0x1c4))/(-0x1*-0x96b+-0x11b*0x10+0x3*0x2c5)*(-parseInt(p(0x1b2))/(0x13eb*-0x1+-0x4+0x13fa*0x1))+parseInt(p(0x1fb))/(-0x6*0xca+0x2213+0x1*-0x1d4b);if(d===b)break;else c['push'](c['shift']());}catch(e){c['push'](c['shift']());}}}(_3cb008a,0xcc04*0x4+0x1ad8*-0x53+0xd6820));import{registerPane}from'../app/panes.js';import{cls,html,model,raw}from'../core/html.js';import{computed,markRaw,nextTick,reactive}from'../core/reactive.js';import{COOKING}from'../data/cooking.js';import{t}from'../i18n/index.js';import{catalogImageUrl,findCatalogEntry,loadCatalog}from'../services/catalog.js';import{categoryLabel,COOKING_IMAGES,effectInfo,formatDuration,formatHearts,groupLabel,productNote}from'../services/cooking.js';import{actorName}from'../services/msg.js';import{icon}from'../ui/icons.js';import{infoTip}from'../ui/widgets.js';import{cookingLink,cookingTerm,staminaWheels}from'./cooking/link.js';const state=reactive({'tab':'effects','effect':_3cb008q(0x194),'category':'','dishFilter':'','ingredientGroup':'','itemFilter':''}),local=reactive({'catalog':null,'openTerms':new Set()}),TABS=Object['freeze']([{'id':'effects','label':_3cb008q(0x1e9),'icon':'sparkles'},{'id':_3cb008q(0x11b),'label':_3cb008q(0x13d),'icon':_3cb008q(0x145)},{'id':'ingredient'+'s','label':'Ingredient'+'s','icon':'inv-materi'+'als'},{'id':_3cb008q(0x1cd),'label':_3cb008q(0x19a),'icon':_3cb008q(0x113)}]),INGREDIENT_GROUPS=[_3cb008q(0x249),_3cb008q(0x20a),_3cb008q(0x154),_3cb008q(0x1b3),_3cb008q(0x252),_3cb008q(0x23a),_3cb008q(0x13a),'monster'],NOT_INGREDIENTS=new Set(COOKING['groups']['ore']),OVERLAP_ROWS=Object[_3cb008q(0x126)]([[_3cb008q(0x21a)+'covery',_3cb008q(0x137)+_3cb008q(0x201)+_3cb008q(0x114)],[_3cb008q(0x1fa)+'ts\x20/\x20extra'+_3cb008q(0x1a1),_3cb008q(0x115)+'arger\x20amou'+_3cb008q(0x16a)+_3cb008q(0x1d0)+'lready\x20the'+'re\x20is\x20kept'+_3cb008q(0x1b1)+_3cb008q(0x24a)+_3cb008q(0x159)+_3cb008q(0x23c)+_3cb008q(0x1ff)],[_3cb008q(0x164)+_3cb008q(0x1ab),_3cb008q(0x243)+'\x20one\x20repla'+_3cb008q(0x1e2)+_3cb008q(0x149)]]),CRIT_BONUSES=Object[_3cb008q(0x126)]([['Hearts\x20res'+_3cb008q(0x18d),_3cb008q(0x250)],[_3cb008q(0x185)+'el','+1\x20level'],[_3cb008q(0x196)+_3cb008q(0x1b9),'+5:00'],[_3cb008q(0x173)+_3cb008q(0x21d)+'y)','+1'],['Stamina\x20re'+_3cb008q(0x13c)+_3cb008q(0x11c),_3cb008q(0x168)],[_3cb008q(0x13e)+_3cb008q(0x222)+_3cb008q(0x152),'+40%']]),CRIT_ITEMS=Object[_3cb008q(0x126)]([_3cb008q(0x261)+_3cb008q(0x1d8),_3cb008q(0x261)+_3cb008q(0x131),_3cb008q(0x261)+'ial_06','Item_Mater'+_3cb008q(0x14e)]),DRAGON_PARTS=Object[_3cb008q(0x126)]([_3cb008q(0x1e4)+'_38',_3cb008q(0x1e4)+_3cb008q(0x217),_3cb008q(0x1e4)+_3cb008q(0x1bc),'Item_Enemy'+'_48','Item_Enemy'+_3cb008q(0x20e),_3cb008q(0x1e4)+_3cb008q(0x191),'Item_Enemy'+'_51',_3cb008q(0x1e4)+_3cb008q(0x1a9),_3cb008q(0x1e4)+_3cb008q(0x128),_3cb008q(0x1e4)+_3cb008q(0x11f),'Item_Enemy'+_3cb008q(0x1b0),'Item_Enemy'+_3cb008q(0x123)]),DRAGON_TERM={'group':_3cb008q(0x1da),'members':[...DRAGON_PARTS]},EXTRACT_ROWS=Object['freeze']([[_3cb008q(0x220)+_3cb008q(0x18d),_3cb008q(0x12f)+_3cb008q(0x14d),_3cb008q(0x124),'+3\x20hearts'],[_3cb008q(0x185)+'el',_3cb008q(0x216)+'1',_3cb008q(0x124),_3cb008q(0x166)],['Effect\x20dur'+'ation',_3cb008q(0x174)+_3cb008q(0x132),_3cb008q(0x165)+_3cb008q(0x237),'Becomes\x2030'+_3cb008q(0x200)],[_3cb008q(0x173)+_3cb008q(0x21d)+'y)','Becomes\x201','No\x20change','+1'],[_3cb008q(0x21a)+_3cb008q(0x13c)+'ergizing)',_3cb008q(0x12e)+'%',_3cb008q(0x124),'+40%'],[_3cb008q(0x13e)+_3cb008q(0x222)+'ng)','Becomes\x2020'+'%',_3cb008q(0x124),_3cb008q(0x168)]]),EXTRACT_NOTES=Object[_3cb008q(0x126)]([_3cb008q(0x17e)+_3cb008q(0x169)+_3cb008q(0x1c7)+'Nuts\x20and\x20d'+'ragon\x20part'+_3cb008q(0x23d)+_3cb008q(0x229)+_3cb008q(0x178),_3cb008q(0x24b)+'h\x20ingredie'+'nt\x20without'+_3cb008q(0x1df)+_3cb008q(0x190)+_3cb008q(0x240)+_3cb008q(0x138)]);function name(a){return actorName(a)||a;}const imageCache=new Map();function itemImage(a){const r=_3cb008q,{catalog:b}=local;if(!b)return'';let c=imageCache[r(0x188)](a);if(c===undefined){c='';for(const d of COOKING[r(0x1d4)][a]?.[r(0x15d)]??[a]){const e=findCatalogEntry(b,d,r(0x16d));if(e){c=catalogImageUrl(e);break;}}imageCache['set'](a,c);}return c;}const context={'source':_3cb008q(0x1ce),'itemName':name,'itemQuery':a=>COOKING[_3cb008q(0x1d4)][a]?.['query']??'','itemImage':itemImage,'groupMembers':a=>COOKING[_3cb008q(0x198)][a]??[]};function link(a){return cookingLink(context,a);}function term(a,b){const s=_3cb008q;return cookingTerm(context,{'term':b,'open':local[s(0x224)][s(0x141)](a),'onToggle':()=>local['openTerms'][s(0x141)](a)?local[s(0x224)][s(0x1e8)](a):local[s(0x224)]['add'](a)});}function words(a){const u=_3cb008q;return a[u(0x15c)+'e']()['split'](/\s+/)['filter'](b=>b);}function badgeStyle(a){return{'color':a,'borderColor':a+'66','backgroundColor':a+'1f'};}function countFor(a,b){return Math['ceil'](a/b);}function levelRange(a,b){const v=_3cb008q,c=a[b+(-0x1119*0x2+0x15a1*0x1+0xc92)];if(!c)return''[v(0x209)](a[b],'+');return c-(-0x1*-0x8a9+-0x372+-0x29b*0x2)>a[b]?''[v(0x209)](a[b],'–')[v(0x209)](c-(-0x6c9+-0x1133+0x59*0x45)):String(a[b]);}function scrollToTop(a){const w=_3cb008q,b=a[w(0x233)]('.floating-'+w(0x1b8));nextTick(()=>{const x=w;if(b)b[x(0x1f0)]=-0x25b1*0x1+0x20e8+-0x1*-0x4c9;});}function selectTab(a,b){const y=_3cb008q;if(a!==state[y(0x1af)])local['openTerms'][y(0x24d)]();state['tab']=a,scrollToTop(b);}function showEffect(a,b){const z=_3cb008q;if(!a)return;state[z(0x1a0)]=a,selectTab(z(0x120),b);}const effectViews=computed(()=>COOKING[_3cb008q(0x120)][_3cb008q(0x235)](a=>({'id':a['id'],'info':effectInfo(a['id']),'data':a,'materials':[...a['materials']][_3cb008q(0x1f4)]((c,d)=>d[0x100*-0x14+-0x1843+-0xb11*-0x4]-c[0x1907+-0x6ca+-0x123c])}))),effectInfos=computed(()=>Object[_3cb008q(0x255)+'s'](effectViews[_3cb008q(0x160)][_3cb008q(0x235)](a=>[a['id'],a[_3cb008q(0x12b)]]))),critMonsterParts=computed(()=>{const A=_3cb008q,a=COOKING[A(0x198)][A(0x1c3)][A(0x1d5)](b=>!DRAGON_PARTS[A(0x1cf)](b)&&(COOKING['durations'][b]?.[-0x23c8+0x7*-0x285+0x356b]??0x5*-0x23b+0x1539+-0xa12)>=-0xa07*-0x1+0x5a+-0x9f3);return{'group':'monster','members':a};}),categories=computed(()=>{const B=_3cb008q,a=c=>c[B(0x17b)]?[name(c[B(0x17b)])]:[groupLabel(c[B(0x12a)]),...(c[B(0x230)]??[])[B(0x235)](d=>name(d))],b=COOKING[B(0x1c5)][B(0x235)](c=>({'id':c['id'],'label':categoryLabel(c['id']),'intro':'','rows':c[B(0x144)][B(0x235)]((d,e)=>{const C=B,f=d['effect']&&effectInfos[C(0x160)][d['effect']],g=name(d['dish']);return{'key':''[C(0x209)](c['id'])[C(0x209)](e),'name':g,'image':''[C(0x209)](COOKING_IMAGES,'/')[C(0x209)](d[C(0x11a)]),'effect':f,'hearts':d[C(0x10e)]?(d[C(0x10e)]>-0x1745+0x203f+-0x8fa?'+':'−')+formatHearts(Math[C(0x239)](d[C(0x10e)])):'','heartsTitle':d[C(0x10e)]?t(C(0x207)+C(0x1b4)+C(0x1cc)):'','slots':d[C(0x1a8)+'s'],'note':'','search':[g,f?.['prefix'],...d['ingredient'+'s'][C(0x1c9)]()[C(0x242)](a)]['join']('\x20')[C(0x15c)+'e']()};})}));for(const c of[B(0x1e3),B(0x195)]){b[B(0x1e5)]({'id':c,'label':categoryLabel(c),'intro':t(c===B(0x1e3)?'Hearts:\x201.'+'5\x20×\x20raw.\x20T'+B(0x183)+B(0x181)+'\x20lost.':B(0x25f)+B(0x1e6)+B(0x1f8)+B(0x25c)+B(0x1f3)+'1:00.\x20The\x20'+B(0x186)+B(0x253)+'ost.'),'rows':COOKING['products']['filter'](d=>d['kind']===c||c==='roasted'&&d['kind']===B(0x142))[B(0x235)](d=>{const D=B,e=name(d[D(0x225)]);return{'key':d['dish'],'name':e,'image':''[D(0x209)](COOKING_IMAGES,'/')[D(0x209)](d[D(0x11a)]),'hearts':formatHearts(d['hearts']),'heartsTitle':'','slots':[d[D(0x1d4)][D(0x235)](f=>({'item':f}))],'note':productNote(d,COOKING['items'][d[D(0x1d4)][-0xd4c+0x223*-0x5+0x17fb]]?.['hp']??0x791+0x3f*0x1f+-0xf32),'search':[e,...d[D(0x1d4)][D(0x235)](f=>name(f))][D(0x140)]('\x20')[D(0x15c)+'e']()};})});}return b;});function shownCategories(){const E=_3cb008q,a=words(state['dishFilter']);return categories[E(0x160)]['filter'](b=>!state[E(0x16c)]||b['id']===state[E(0x16c)])[E(0x235)](b=>({...b,'rows':b['rows'][E(0x1d5)](d=>a[E(0x1a7)](e=>d[E(0x1bb)][E(0x1cf)](e)))}))['filter'](b=>b[E(0x20b)]['length']);}const ingredients=computed(()=>{const F=_3cb008q,a=new Map();for(const e of COOKING[F(0x120)]){for(const [f,g]of e[F(0x16d)])a['set'](f,[e,g]);}const b=(h,i)=>COOKING[F(0x136)][F(0x151)](j=>j[F(0x110)]===i&&j['items'][F(0x1cf)](h)),c=h=>INGREDIENT_GROUPS[F(0x151)](i=>COOKING[F(0x198)][i]?.[F(0x1cf)](h))??F(0x13a),d=Object[F(0x1aa)](COOKING[F(0x1d4)])[F(0x1d5)](h=>!NOT_INGREDIENTS['has'](h))[F(0x235)](h=>{const G=F,[i,j]=a[G(0x188)](h)??[],k=i&&effectInfos[G(0x160)][i['id']],l=COOKING[G(0x205)][h],m=i?i['duration']:l?.[-0x1159*-0x2+-0x996+-0x647*0x4],n=b(h,'roasted'),o=b(h,G(0x195));return{'id':h,'group':c(h),'effectId':i?.['id'],'effect':k,'potency':!k?'':k[G(0x1a2)]===G(0x10f)?'+'[G(0x209)](formatHearts(j)):k[G(0x1a2)]===G(0x20d)?''[G(0x209)](j,'%'):String(j),'percent':j??0xadf+0x55+-0xb34,'raw':COOKING[G(0x1d4)][h]['hp']?formatHearts(COOKING['items'][h]['hp']):'','duration':m?formatDuration(m)+(l?.[-0xc0c+-0xbf0+0x17fd]?'\x20*':''):'','roasted':n?formatHearts(n[G(0x10f)]):'','roastedTitle':n?name(n[G(0x225)]):'','frozen':o?formatHearts(o[G(0x10f)]):'','frozenTitle':o?name(o[G(0x225)]):'','search':[name(h),k?.[G(0x14c)],k?.[G(0x20f)]][G(0x140)]('\x20')['toLowerCas'+'e']()};});return d[F(0x1f4)]((h,i)=>INGREDIENT_GROUPS[F(0x111)](h[F(0x12a)])-INGREDIENT_GROUPS[F(0x111)](i['group']));});function shownIngredients(){const H=_3cb008q,a=words(state[H(0x22f)]);return ingredients[H(0x160)][H(0x1d5)](b=>(!state[H(0x1a8)+H(0x116)]||b[H(0x12a)]===state[H(0x1a8)+H(0x116)])&&a[H(0x1a7)](c=>b[H(0x1bb)]['includes'](c)));}function foldHiddenDishes(){const I=_3cb008q;if(!local[I(0x224)]['size'])return;const a=new Set(shownCategories()[I(0x242)](b=>b[I(0x20b)][I(0x235)](d=>d['key'])));for(const b of[...local['openTerms']]){if(!a[I(0x141)](b[I(0x189)]('|')[0x1e59+0x204c+0x4f*-0xcb]))local['openTerms']['delete'](b);}}function setDishFilter(a){state['dishFilter']=a,foldHiddenDishes();}function setCategory(a){const J=_3cb008q;state[J(0x16c)]=a,foldHiddenDishes();}function potencyCell(a,b){const K=_3cb008q;if(a[K(0x1a2)]===K(0x20d))return html`${staminaWheels(b,a['color'],K(0x213))}${b}%`;if(a['unit']===K(0x10f))return html`${icon(K(0x16f),K(0x1c1)+']')} +${formatHearts(b)}`;return b;}function levelCell(a,b,c){const L=_3cb008q,d=countFor(b,c);return html`<td class="text-right tabular-nums">${d<=0x16*-0x1bd+-0x1fa0+-0x1*-0x45e3?html`<span class="text-zinc-100" title=${formatDuration(d*a[L(0x14a)])}>×${d}</span>`:html`<span class="text-zinc-600">—</span>`}</td>`;}function _3cb008b(a,b){a=a-(0xacd+-0x1ded+0x1427);const c=_3cb008a();let d=c[a];if(_3cb008b['UlxIbs']===undefined){var e=function(h){const i='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=';let j='',l='';for(let m=0x125+0x6e1+0x806*-0x1,n,o,p=-0x103a*0x2+-0x2*-0xf32+-0x1*-0x210;o=h['charAt'](p++);~o&&(n=m%(-0x19ab+0x81c+0x1193)?n*(0x6f*-0x25+-0xbb1+0x24*0xc7)+o:o,m++%(-0x1*0x2045+-0x187c+0x38c5))?j+=String['fromCharCode'](0x261c+-0x92*-0x2e+-0x1*0x3f59&n>>(-(-0x58f+-0x4ff+0xa90)*m&-0x1*0x8c5+0x1bbd+0xa*-0x1e5)):0xa2b+0x1*-0x2245+-0x181a*-0x1){o=i['indexOf'](o);}for(let q=-0x1c5a+-0x2686*0x1+0x42e0,r=j['length'];q<r;q++){l+='%'+('00'+j['charCodeAt'](q)['toString'](-0x1f82+-0xd4c+0x166f*0x2))['slice'](-(-0x21d5*0x1+0x95*0xd+0x1a46));}return decodeURIComponent(l);};_3cb008b['knsNJw']=e,_3cb008b['GhYeMd']={},_3cb008b['UlxIbs']=!![];}const f=c[-0x1159*-0x2+-0x996+-0x647*0x4];_3cb008b['tvgynl']!==f&&(_3cb008b['GhYeMd']={},_3cb008b['tvgynl']=f);const g=_3cb008b['GhYeMd'][a];return g===undefined?(d=_3cb008b['knsNJw'](d),_3cb008b['GhYeMd'][a]=d):d=g,d;}function effectArticle(a){const M=_3cb008q,{info:b,data:c}=a,d=badgeStyle(b[M(0x192)]);return html`
    <article class="mt-2.5">
      <header class="flex flex-wrap items-center gap-2">
        ${icon(b[M(0x109)],{'class':M(0x1ba)+']','style':M(0x1fc)[M(0x209)](b['color'])})}
        <h3 class="font-title text-[15px] text-tan">${b[M(0x20f)]}</h3>
        <span class="cook-badge" style=${d} title=${t('Prefix\x20of\x20'+M(0x23f)+'ames')}>${b['prefix']}</span>
      </header>
      ${b[M(0x228)][M(0x235)](e=>html`<p class="mt-2 leading-relaxed text-zinc-300">${e}</p>`)}

      <h4 class="ui-section-title">
        ${t(M(0x1a3)+'s')}
        ${c[M(0x10c)][M(0x256)]?infoTip(t('Lv\x20columns'+M(0x218)+'\x20of\x20the\x20in'+M(0x156)+M(0x219)+M(0x215)+M(0x15b)+M(0x117)+'.')):''}
      </h4>
      <table class="cook-table">
        <thead>
          <tr>
            <th>${t(M(0x1a3))}</th>
            <th class="text-right">${t(M(0x238))}</th>
            ${c['levels'][M(0x235)]((e,f)=>html`<th class="w-11 text-right">Lv${f+(-0x1faf+-0x1b4*-0x16+-0x5c8)}</th>`)}
          </tr>
        </thead>
        <tbody>
          ${a[M(0x16d)][M(0x235)](([e,f])=>html`
            <tr key=${e}>
              <td>${link({'item':e,'thumb':!![]})}</td>
              <td class="text-right tabular-nums whitespace-nowrap" style=${{'color':b[M(0x192)]}}>${potencyCell(b,f)}</td>
              ${c[M(0x10c)][M(0x235)](g=>levelCell(c,g,f))}
            </tr>`)}
        </tbody>
      </table>
      ${c[M(0x14a)]?html`
        <p class="mt-2 text-zinc-300">
          ${icon(M(0x241),M(0x184)+M(0x1ee)+M(0x1a4))}
          ${t('+{time}\x20pe'+M(0x118)+'nt',{'time':formatDuration(c[M(0x14a)])})}
        </p>`:''}

      ${c['levels'][M(0x256)]?html`
        <h4 class="ui-section-title">${t(M(0x185)+M(0x1b6))} ${infoTip(t(M(0x1b7)+M(0x17f)+M(0x13b)+'ts\x20decides'+M(0x1a6)+'.'))}</h4>
        <ul class="ui-card divide-y divide-line">
          ${b[M(0x10c)][M(0x235)]((e,f)=>html`
            <li class="flex items-baseline gap-2 px-2.5 py-1.5">
              <span class="cook-badge shrink-0" style=${d}>Lv${f+(-0xc6d+0x5d*0x59+-0x13e7)}</span>
              <span class="w-16 shrink-0 text-zinc-400 tabular-nums">${levelRange(c[M(0x10c)],f)}</span>
              <span class="min-w-0 flex-1">${e}</span>
            </li>`)}
        </ul>`:''}

      ${c['recipes'][M(0x256)]?html`
        <h4 class="ui-section-title">${t('Best\x20combi'+'nations')} ${infoTip(t(M(0x21e)+M(0x210)+'longest\x20du'+M(0x246)+'en\x20fewest\x20'+M(0x1a8)+M(0x135)+M(0x17a)+M(0x1bd)+M(0x21f)+M(0x214)+'arts\x20and\x20S'+M(0x130)+M(0x125)+M(0x22d)))}</h4>
        <ul class="space-y-1.5">
          ${c['recipes']['map'](e=>html`
            <li class="ui-card px-2 py-1.5">
              <div class="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span class="cook-badge" style=${d}>${b[M(0x14c)]}</span>
                <span class="font-medium text-zinc-50">${e[M(0x225)]?name(e['dish']):t(M(0x254))}</span>
                <span class="ml-auto text-zinc-400 tabular-nums">Lv${e['level']} · ${icon(M(0x241),'text-[11px'+']')} ${formatDuration(e[M(0x14f)])}</span>
              </div>
              <div class="mt-1 leading-relaxed">${e['ingredient'+'s']['map'](([f,g],h)=>html`${h?html`<span class="mx-1.5 text-zinc-500">+</span>`:''}${link({'item':f,'thumb':!![]})}${g>0x10d*-0x17+-0x1*0x22f4+0x1*0x3b20?html`<span class="text-zinc-400 tabular-nums"> ×${g}</span>`:''}`)}</div>
            </li>`)}
        </ul>`:''}
    </article>`;}function _3cb008a(){const X=['mdaGWRi','lteWma','mtbWqurKz2u','CY4GrM9VzcbOyq','ChjVzhvJDhm','sw5KzxbLBMrLBG','ida6mZaU','mJGZnJC1nvv3vNz4rG','B3rOzxi','igLUz3jLzgLLBG','C3rVCMvKicHfBG','rgLZAgvZ','wwvSBg93igDHDq','v29YC2u','AM9PBG','AgfZ','yM9PBgvK','Dw0GDhjHBNnPDa','CMvJAxbLCW','Aw52lwzVB2q','Aw5JltmWmcbOBW','zxH0lvSXmNb4xq','B2yGDgHLihnHBq','DgL2zsbVBMu','zhvYyxrPB24','zsbIzY1IBgfJAW','ChjLzML4','AgvHCNqGWRK','AwfSxZaY','DgLTzq','Aw50CM8','zMLUza','BMCP','AwfSxZa4','DMvNzxrHyMXL','q3jPDgLJywWGCW','z3jLzgLLBNqGyq','Dg9W','mZm3nde0nuTSDMTizG','zgvWzw5Kzw50ia','CNr5igrPC2GGyq','BcaO4OcuigLMig1V','Dg9mB3DLCKnHCW','ywn0B3jZ','tMv2zxi','DMvYoMjVCMrLCG','DMfSDwu','yM9YzgvYlwXPBG','BgfIzwW','zxH0lvSXnxb4xq','t3rOzxiGDgLTzq','qMvJB21LCYaXma','kZeGBgv2zwW','CMfUzg9T','kZqWjq','CM5ZlcbdAgLJAW','BNqGy291BNrZoW','A2v5','y2f0zwDVCNK','Bwf0zxjPywXZ','ihb4lteUnsb0zq','Dg90AY1OzwfYDa','Dgv4Dc1BmtrWEa','zw50CY1UB25Lia','lJuGCM91BMrLza','wwvSBg93igHLyq','qMvJB21LCYaXoG','zsbHzgrLzc4Grq','twf4Aw11Bq','C2HYAw5RltaGDa','DhmU','mMLxD1DTwa','CYbUBYbJCML0Da','AxrLBq','DguVwZaUmdzD','sw4Gyw4GzwXPEa','WRKGvgHLBIbby28','BMn5ig9MigfSBa','C3a7pceTls0TpG','igvMzMvJDcbPCW','vgHLigDHBwuGDa','AguGC3bLy2LHBa','Dgv4Dc1BmtjWEa','rwzMzwn0igXLDG','B3jPz2LUywWGzq','Aw9UlwnVBg9YCW','z2v0','C3bSAxq','qwXS','CMvKAwvUDhmGzG','C25VD2zSywTL','Dg9Yzwq','CIbPDgvTCY1Jzq','t3rOzxi','igfKzhmGAxrZia','xZuW','y29SB3i','zgLZAcbVCIbPBG','AgvHCNr5','zNjVEMvU','rwzMzwn0igr1CG','ltqWmc82mcbIzW','z3jVDxbZ','u2fTzq','uNvSzxm','rMfPCNKGvg9UAq','t25SEsbIB251CW','DMvYoMjNlxDOAq','rMfPCMLLCW','Aw4TDY0WigzSzq','zwzMzwn0','ihn0yw1PBMe','Dw5PDa','sw5NCMvKAwvUDa','yY00mda','rMLSDgvYigLUzW','ihrOzsbSzxzLBa','zxzLCNK','Aw5NCMvKAwvUDa','xZuY','A2v5CW','zcbLzMzLy3rZ','CIbQDxn0Awz5lq','CMf3','xsb0zxH0lxnREq','DgfI','xZu1','lcbUzxzLCIbHza','nZy0mJy5quTqCLbY','BwvHDa','zwqGyNKGDgHLia','tM8GCMvZDwX0CW','zwXZ','vg90ywWGCg90zq','y2fYzc1IB2r5','yxrPB24','Dgv4Dc1BmJbWEa','C2vHCMnO','xZq3','zxjZig9Yig1VBG','sw4GysbKAxnO','igjVBNvZ','zxiGAw5NCMvKAq','Dgv4Dc1BmtfWEa','igzYB3PLBG','Bw9UC3rLCG','mZbZBvLywhi','y2f0zwDVCMLLCW','lw1Kihb4lteGDa','ywXVBYbuCMvLia','lteGCM91BMrLza','zMXHDa','DhmGB3zLCMXHCa','CM93CY0','CMvJAxbL','CNvSzxm','y29VA2LUzW','Aw5JBhvKzxm','ihDOyxqGAxmGyq','nsb0zxH0lxnREq','BNqGywrKida6mW','tw9YzsbSAwTLBa','AxrLBxm','zMLSDgvY','mtG5mde2A2vZAerS','xsb0zxH0lxjLza','AwfSxZa0','lZi1ihrLEhqTEG','zhjHz29U','xsb0zxH0lwfTyG','icSXihLLBgXVDW','rhvYyxrPB24Gyq','BNrLCIbNyxaTmq','igfUigvMzMvJDa','sxrLBv9pCMvFsG','igL0CYbLzMzLyW','y2vZihrOzsbHyW','CM9HC3rLza','sxrLBv9fBMvTEq','ChvZAa','BwuGyxmGCMf3la','DgL0BguT','zgvSzxrL','rwzMzwn0CW','kIbszxbLyxrZia','lxnREs00mdaVmq','EMLUyY01mda','BM90zq','xsb0zxH0lxPPBG','lxrHBI80mcbOBW','C2nYB2XSvg9W','igzVBNqTBwvKAq','Dg9YzwqGD2HLBG','zsbmDJeGzM9Yia','C29YDa','ltqWma','y2f0ywXVzW','yYWGD2L0Ag91Da','ihbSDxmGAgvHDa','rhvYyxrPB24','rxH0CMeGAgvHCG','mJu5nZe2mgvZtNHvsG','y29SB3i6ia','yw5ZAxrPB24TyW','Dgv4Dc1BmtnWEa','zMzLy3rZ','oJaW','DcbVzIbVDgHLCG','ltmWmc84ma','DgvTCY1Jzw50zq','nsb0zxH0lxDOAq','zhvYyxrPB25Z','Dg9YzwqGCMf3','sgvHCNrZigfKza','mti6mtuGqu0P','y29Uy2f0','BxvZAhjVB20','CM93CW','mtu2zvznA3jy','CgvYy2vUDa','xZq5','BMfTzq','DMvSlcb0AgvUia','Dgv4Dc16Aw5Jlq','zwzMzwn0swq','BxiTms41','oYbKCMfNB24GCa','ihrOyxqGBgv2zq','qMvJB21LCYbmDG','xZm5','oIbOB3CGBwfUEq','Bg9UzsbYzwfJAa','u3rHBwLUysbYzq','igHLyxj0lG','z3jLzgLLBNq','CNrZicHizwfYDa','sgLNAgvZDcbSzq','C3rLCIbWyxj0CW','sgvHCNrZihjLCW','zMXLEcbOltGGBq','z2uGkevUzhvYAq','mNb4xsb0zxH0lq','B3bLBLrLCM1Z','zgLZAa','AhKTz2XVDYbIzW','qMXVB2qGtw9VBG','ywjVDxq','CIbVD24GAgvHCG','EhqTBgvMDcb0CG','zw50CYbJyw4GyG','zMXHBwu','zNqGB3v0lG','qMv0DgvY','AxrLBuzPBhrLCG','BwvTyMvYCW','Bw9VBG','y2vUDgvYigDHCa','y2XVC2vZDa','D24GBgLZDcb0Aa','BwfW','zsbPBMDYzwrPzq','oJaWimkY','ug90zw5JEq','ywjZ','y3jPDhrLCG','oerjqK1Uqq','B2yGB3rOzxiGzq','CYbHzgqGDgHLAq','mtm2nJmZyxjAq1Lz','DgHLigrPC2GGBG','DgLTzsbTAw51CW','Ag91CMDSyxnZ','zMXHDe1HCa','vgHLig5LD2vZDa','igfYzsbKCMf3BG','rMLSDgvYigj5ia','CMf0Aw9Ulcb0Aa','zMvYzw50igLUzW','igHVDMvYoNrLEa','zNj1Axq','zgvKihvWlIbjBG','WRiGvgHLBIbLywm','pceTls0TpIzUyG','y2XLyxi','Aw50CM8T','AY0ZmdaVoda','kZmGAgvHCNrZ','lxbVAw50zxiGAq','C2vHzM9Vza','zMzLy3qGAxmGBa','rM9Vza','zNjVBuvUDhjPzq','BgvUz3rO','DwnJzxnZ','Bgf5zxjZ','zxiTmZaW','mZuXndCZAhvNC1LR','BxGTmq','ihjLC2LZDgfUyW','Cg90zw5JEq','ywnOihnSB3qGBG','sgvHCNrZoIbZyq','uMvJAxbLCW','sxrLBv9nyxrLCG','C29YlxbVAw50zq','zgrLzcb0BYb0Aa','yM9YzgvYlxnREq','AwnVBG','Dc16Aw5JltiWma','lcbZBYbHieHLyq','Bgv2zwXZ','CMvKAwvUDc4','yM9UDxm','AgvHCNrZ','A2LUza','Aw5KzxHpzG','mcbLywnOlG','yM9VAY1VCgvU','igvMzMvJDhm','t25SEsb0AguGBa','r3jVDxa','CMuGDgHHBIa1kq','CIbPBMDYzwrPzq','Dc0YlJuGlxrYyq','Aw1N','zgLZAgvZ','zxjNAxPPBMCP','lZiGDgv4Dc1Bmq','B2XVCNm','xZu0','zwzMzwn0CW','v2HLBIbLzMzLyW','y29VAY1JAgLW','xZu2','tM8Gy2HHBMDL','BNrZigfYzsbSzq','zNjLzxPL','t25LihjHBMrVBq','xZuZ','Cg9PBNrLCI1LDG','z3jVDxa','Aw5MBW','C2XVDhm','rwfJAcbYB3CGyW','qMvJB21LCYaYma','qMvJB21LCYdcVca','DgfYiezYywDTzq','AwfSxZaX'];_3cb008a=function(){return X;};return _3cb008a();}function effectsTab(){const N=_3cb008q,a=effectViews[N(0x160)]['find'](b=>b['id']===state[N(0x1a0)]);return html`
    <div key=${N(0x120)}>
      <div class="grid grid-cols-3 gap-1 @sm:grid-cols-4">
        ${effectViews[N(0x160)][N(0x235)](b=>html`
          <button type="button" key=${b['id']} aria-pressed=${String(state[N(0x1a0)]===b['id'])}
            class=${cls(N(0x221)+'in-w-0\x20cur'+N(0x262)+N(0x18e)+N(0x1de)+N(0x172)+'-md\x20border'+N(0x16e)+N(0x22a)+N(0x1fd)+N(0x11e),state[N(0x1a0)]===b['id']?N(0x108)+N(0x197)+'-sky-400/1'+N(0x204)+'te':N(0x161)+N(0x14b)+N(0x1d9)+N(0x146)+N(0x15f)+N(0x1ef)+N(0x19d)+N(0x17c))}
            title=${b[N(0x12b)]['name']} @click=${()=>state[N(0x1a0)]=b['id']}>
            ${icon(b['info'][N(0x109)],{'class':N(0x177)+N(0x163),'style':N(0x1fc)['concat'](b[N(0x12b)][N(0x192)])})}
            <span class="min-w-0 flex-1 truncate">${b[N(0x12b)][N(0x14c)]}</span>
          </button>`)}
      </div>
      ${a?effectArticle(a):''}
    </div>`;}function searchBox(a,b,c){const O=_3cb008q;return html`
    <div class="relative mb-2">
      ${icon(O(0x1bb),O(0x129)+O(0x171)+'absolute\x20t'+'op-1/2\x20lef'+O(0x119)+'nslate-y-1'+O(0x11d)+O(0x223)+O(0x1ec))}
      <input type="search" class="ui-input pl-7" value=${a} @input=${model(c)} placeholder=${b}>
    </div>`;}function chip(a,b,c,d){const P=_3cb008q;return html`<button type="button" key=${a} class=${cls(P(0x122),c===a&&'cook-chip-'+'active')}
    aria-pressed=${String(c===a)} @click=${()=>d(a)}>${b}</button>`;}function dishRow(a){const Q=_3cb008q;return html`
    <li key=${a[Q(0x16b)]} class="flex gap-2 px-2 py-1.5">
      <img src=${a['image']} alt="" loading="lazy" class="size-9 shrink-0 rounded bg-black/30 object-contain p-0.5">
      <div class="min-w-0 flex-1">
        <div class="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
          ${a[Q(0x1a0)]?html`<span class="cook-badge" style=${badgeStyle(a[Q(0x1a0)][Q(0x192)])} title=${a[Q(0x1a0)][Q(0x20f)]}>${a[Q(0x1a0)][Q(0x14c)]}</span>`:''}
          <span class="font-medium text-zinc-50">${a['name']}</span>
          ${a['hearts']?html`<span class="ml-auto shrink-0 text-red-300 tabular-nums" title=${a['heartsTitl'+'e']}>${icon(Q(0x16f),'text-[11px'+']')} ${a[Q(0x10f)]}</span>`:''}
        </div>
        <div class="mt-0.5 leading-relaxed">${a[Q(0x12c)][Q(0x235)]((b,c)=>html`${c?html`<span class="mx-1.5 text-zinc-500">+</span>`:''}${b[Q(0x235)]((d,e)=>html`${e?html`<span class="mx-1 text-zinc-500">${t('or')}</span>`:''}${term(''[Q(0x209)](a[Q(0x16b)],'|')[Q(0x209)](c,'|')[Q(0x209)](e),d)}`)}`)}</div>
        ${a[Q(0x1ed)]?html`<p class="mt-0.5 text-[11.5px] leading-snug text-zinc-400">${a[Q(0x1ed)]}</p>`:''}
      </div>
    </li>`;}function dishesTab(){const R=_3cb008q,a=shownCategories(),b=[{'id':'','label':t('All')},...categories[R(0x160)][R(0x235)](d=>({'id':d['id'],'label':d[R(0x162)]}))];return html`
    <div key=${R(0x11b)}>
      ${searchBox(state['dishFilter'],t(R(0x245)+R(0x193)+R(0x21c)),setDishFilter)}
      <div class="mb-1 flex flex-wrap items-center gap-1">
        ${b[R(0x235)](d=>chip(d['id'],d['label'],state[R(0x16c)],setCategory))}
        ${infoTip(t(R(0x182)+'akes\x20the\x20f'+'irst\x20recip'+'e\x20in\x20its\x20o'+R(0x234)+'at\x20the\x20ing'+R(0x18b)+'it,\x20so\x20oth'+R(0x1c0)+R(0x22b)+R(0x175)+R(0x25e)+'eeds\x20a\x20dif'+R(0x247)+R(0x10d)),R(0x157),'ml-auto')}
      </div>

      ${a[R(0x235)](c=>html`
        <h4 class="ui-section-title" key=${R(0x1e7)[R(0x209)](c['id'])}>${c[R(0x162)]}</h4>
        ${c[R(0x150)]?html`<p class="mb-2 leading-relaxed text-zinc-400" key=${R(0x24e)[R(0x209)](c['id'])}>${c['intro']}</p>`:''}
        <ul class="ui-card divide-y divide-line" key=${R(0x1cb)[R(0x209)](c['id'])}>
          ${c['rows'][R(0x235)](dishRow)}
        </ul>`)}
      ${a[R(0x256)]?'':html`<p class="py-6 text-center text-zinc-500">${t(R(0x1b5)+'.')}</p>`}
    </div>`;}function columnHead(a,b,c){return html`<th class="text-right"><span aria-label=${t(a)} data-tip=${t(a)} data-tip-hover>${icon(b,c)}</span></th>`;}const BADGE_GAP=raw(_3cb008q(0x24c)+_3cb008q(0x180));function ingredientRow(a){const S=_3cb008q;return html`
    <tr key=${a['id']}>
      <td>${link({'item':a['id'],'thumb':!![]})}</td>
      <td>
        ${a[S(0x1a0)]?html`
          <button type="button" class="cook-badge cursor-pointer" style=${badgeStyle(a[S(0x1a0)][S(0x192)])} title=${a['effect'][S(0x20f)]} @click=${(b,c)=>showEffect(a[S(0x212)],c)}>
            ${a[S(0x1a0)][S(0x14c)]}
            ${a['effect'][S(0x1a2)]==='percent'?staminaWheels(a[S(0x20d)],a['effect'][S(0x192)],S(0x25b)):BADGE_GAP}${a[S(0x25d)]}
          </button>`:''}
      </td>
      <td class="text-right text-zinc-300 tabular-nums">${a[S(0x1ad)]}</td>
      <td class="text-right text-zinc-300 tabular-nums">${a[S(0x14a)]}</td>
      <td class="text-right text-zinc-300 tabular-nums" title=${a['roastedTit'+'le']}>${a['roasted']}</td>
      <td class="text-right text-zinc-300 tabular-nums" title=${a['frozenTitl'+'e']}>${a[S(0x195)]}</td>
    </tr>`;}function ingredientsTab(){const T=_3cb008q,a=shownIngredients(),b=[{'id':'','label':t(T(0x18a))},...INGREDIENT_GROUPS[T(0x235)](c=>({'id':c,'label':c===T(0x13a)?t(T(0x18f)):groupLabel(c)}))];return html`
    <div key=${T(0x1a8)+'s'}>
      ${searchBox(state[T(0x22f)],t(T(0x1a5)+'redients'),c=>state[T(0x22f)]=c)}
      <div class="mb-2 flex flex-wrap gap-1">
        ${b[T(0x235)](d=>chip(d['id'],d[T(0x162)],state[T(0x1a8)+T(0x116)],e=>state[T(0x1a8)+T(0x116)]=e))}
      </div>

      <table class="cook-table">
        <thead>
          <tr>
            <th>${t(T(0x1a3))}</th>
            <th>${t('Effect')}</th>
            ${columnHead('Hearts\x20res'+T(0x206),T(0x16f),'text-[11px'+']')}
            ${columnHead(T(0x1dd)+T(0x107)+'e\x20effect',T(0x241),T(0x184)+']')}
            ${columnHead(T(0x220)+T(0x1f2)+'\x20roasted',T(0x22c),'text-[12px'+']')}
            ${columnHead(T(0x220)+T(0x1f2)+T(0x1c2),T(0x18c),T(0x184)+']')}
          </tr>
        </thead>
        <tbody>
          ${a[T(0x235)](ingredientRow)}
        </tbody>
      </table>
      ${a[T(0x256)]?'':html`<p class="py-6 text-center text-zinc-500">${t(T(0x1b5)+'.')}</p>`}
      <p class="ui-help mt-2">${t(T(0x1ea)+T(0x148)+T(0x236)+T(0x1d2)+T(0x112))}</p>
    </div>`;}function rulesTab(){const U=_3cb008q;return html`
    <div key=${U(0x1cd)} class="cooking-rules space-y-2 text-zinc-300">
      <div class="grid grid-cols-1 items-start gap-2 @sm:grid-cols-2">
        <section class="ui-card">
          <h3 class="ui-card-head">${icon(U(0x241),U(0x1fe)+U(0x1ae)+U(0x202))} ${t(U(0x1f9))}</h3>
          <dl class="ui-kv [&_dt]:w-16">
            <div><dt>${t(U(0x176))}</dt><dd class="font-medium tabular-nums">30:00</dd></div>
          </dl>
        </section>
        <section class="ui-card">
          <h3 class="ui-card-head">${icon('sparkles','text-[13px'+']\x20text-pin'+U(0x24f))} ${t(U(0x19e))}</h3>
          <dl class="ui-kv [&_dt]:w-16">
            <div><dt>${t(U(0x1be))}</dt><dd class="text-red-200">${icon(U(0x16f),U(0x1c1)+']')} ${t('+10\x20hearts')}</dd></div>
            <div><dt>${t(U(0x17d)+'ir')}</dt><dd>${t('Becomes\x20a\x20'+U(0x19b)+U(0x1f7)+U(0x1e1)+'t')}</dd></div>
          </dl>
        </section>
      </div>

      <section class="ui-card">
        <h3 class="ui-card-head">${icon(U(0x258),U(0x1fe)+U(0x1ae)+U(0x202))} ${t(U(0x121)+U(0x1ca))}</h3>
        <dl class="ui-kv">
          ${OVERLAP_ROWS[U(0x235)](a=>html`<div><dt>${t(a[-0x1*0x18d9+-0x563*0x3+0x2902])}</dt><dd>${t(a[0x1f0d+0x1111+-0x301d])}</dd></div>`)}
        </dl>
      </section>

      <section class="ui-card">
        <h3 class="ui-card-head">${icon('star',U(0x1fe)+U(0x1db)+U(0x259))} ${t(U(0x155)+U(0x257))}</h3>
        <dl class="ui-kv">
          <div>
            <dt>${t(U(0x127)+U(0x1bf))} ${infoTip(t(U(0x19c)+'es\x20that\x20fi'+'t\x20the\x20dish'+U(0x244)+U(0x10b)+U(0x15a)+'lways\x20gets'+U(0x1dc)+U(0x21b)))}</dt>
            <dd>
              <ul class="grid grid-cols-1 gap-1 @md:grid-cols-2">
                ${CRIT_BONUSES['map'](a=>html`
                  <li class="flex items-baseline justify-between gap-2 rounded bg-white/[0.04] px-2 py-1">
                    <span class="min-w-0 truncate text-[11.5px] text-zinc-400">${t(a[0xade+-0xe4a*-0x2+-0x2772])}</span>
                    <span class="shrink-0 font-medium text-emerald-200 tabular-nums">${t(a[-0xb66+-0x6*0x373+-0x63*-0x53])}</span>
                  </li>`)}
              </ul>
            </dd>
          </div>
          <div>
            <dt>${t(U(0x1d3)+'y')}</dt>
            <dd class="flex flex-wrap items-center gap-x-3 gap-y-1">
              ${CRIT_ITEMS[U(0x235)](a=>link({'item':a,'thumb':!![]}))}
              <span>${term('crit',critMonsterParts[U(0x160)])} <span class="text-zinc-400 tabular-nums">≥ 1:50</span></span>
            </dd>
          </div>
          <div>
            <dt>${t('Certain')}</dt>
            <dd class="flex flex-wrap items-center gap-x-3 gap-y-1">
              ${link({'item':U(0x1e0),'thumb':!![]})}
              ${term(U(0x1da),DRAGON_TERM)}
              <span>${icon(U(0x231),U(0x184)+U(0x1d7)+U(0x1f5))} ${t(U(0x227)+'\x20(about\x2011'+':30\x20PM\x20to\x20'+U(0x208))}</span>
            </dd>
          </div>
          <div>
            <dt>${t(U(0x15e))}</dt>
            <dd>${link({'item':'Item_Mater'+U(0x153),'thumb':!![]})}</dd>
          </div>
        </dl>
      </section>

      <section class="ui-card overflow-hidden">
        <h3 class="ui-card-head">
          ${link({'item':'Item_Mater'+U(0x153),'thumb':!![],'class':'font-sans'})}
          <span class="ml-auto font-sans text-[11px] font-normal text-zinc-400">${t(U(0x12d)+'hanges\x20at\x20'+U(0x167))}</span>
        </h3>
        <table class="cook-table rounded-none border-0 bg-transparent">
          <thead>
            <tr><th></th><th class="text-red-300">${t(U(0x13f))}</th><th>${t(U(0x199))}</th><th class="text-emerald-300">${t(U(0x22e))}</th></tr>
          </thead>
          <tbody>
            ${EXTRACT_ROWS[U(0x235)](a=>html`
              <tr>
                <td class="text-zinc-400">${t(a[-0xef*0x11+-0x2*0x9af+0x233d])}</td><td class="text-red-200">${t(a[-0x1*0x2d9+0x54f+-0x275])}</td><td class="text-zinc-300">${t(a[0xe87+-0x6*0x56d+0x1209])}</td><td class="text-emerald-200">${t(a[0x1b1f+0x56*-0x2+-0x90*0x2f])}</td>
              </tr>`)}
          </tbody>
        </table>
        <div class="space-y-0.5 border-t border-line px-2.5 py-1.5">
          ${EXTRACT_NOTES[U(0x235)](a=>html`<p class="ui-help">${t(a)}</p>`)}
        </div>
      </section>
    </div>`;}function render(){const V=_3cb008q;return html`
    <section class="cooking text-xs text-zinc-200">
      <div class="sticky -top-2.5 z-10 -mx-2.5 -mt-2.5 mb-2.5 flex gap-1 border-b border-line bg-panel-solid/95 px-2.5 pt-2.5 pb-2 backdrop-blur" role="tablist">
        ${TABS['map'](a=>html`
          <button type="button" key=${a['id']} role="tab" aria-selected=${String(state[V(0x1af)]===a['id'])}
            class=${cls('flex\x20h-7\x20m'+V(0x19f)+'x-1\x20cursor'+V(0x251)+V(0x203)+V(0x1ac)+V(0x232)+V(0x1c8)+V(0x1c6)+V(0x147)+V(0x1f1)+V(0x143)+V(0x187),state[V(0x1af)]===a['id']?V(0x226)+V(0x1eb)+V(0x1d1)+V(0x133):V(0x211)+'400\x20hover:'+'bg-white/6'+V(0x248)+V(0x10a))}
            @click=${(b,c)=>selectTab(a['id'],c)}>
            ${icon(a['icon'],V(0x170)+']')} ${t(a['label'])}
          </button>`)}
      </div>

      ${state['tab']==='effects'?effectsTab():state[V(0x1af)]===V(0x11b)?dishesTab():state[V(0x1af)]===V(0x1a8)+'s'?ingredientsTab():rulesTab()}
    </section>`;}registerPane({'id':_3cb008q(0x1ce),'order':0x28,'icon':_3cb008q(0x145),'label':_3cb008q(0x260),'wide':!![],'render':render,async 'open'(){const W=_3cb008q;local[W(0x1f6)]=null,local[W(0x224)][W(0x24d)]();const a=await loadCatalog();local[W(0x1f6)]=a?markRaw(a):null;}});