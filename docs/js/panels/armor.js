/*! Sheikah+ © 2026 mikezheng. All rights reserved. This file is compiled output: no part of it may be reproduced, distributed or modified without prior written permission, and it may not be used to train machine learning or AI models. Unofficial fan project, not affiliated with or endorsed by Nintendo. The Legend of Zelda: Breath of the Wild is a trademark of Nintendo. */
const _f65930l=_f65930b;(function(a,b){const k=_f65930b,c=a();while(!![]){try{const d=-parseInt(k(0x1ff))/(0x1c*0xd5+0xd9*-0x28+0x8f*0x13)+parseInt(k(0x214))/(0x1386+-0x1a*0x11f+0x9a2)*(parseInt(k(0x29b))/(-0x21*0x7f+-0x265a+0x1*0x36bc))+parseInt(k(0x23f))/(0x1*-0x189a+0x215+0x1689)*(parseInt(k(0x23d))/(0xaa1+0x9f*0x2+0xbda*-0x1))+parseInt(k(0x20d))/(0x5*0x4e8+0x9*0x193+-0x26ad)*(parseInt(k(0x2a1))/(0x530*-0x6+0xbaf+0x1378))+-parseInt(k(0x255))/(-0x2410+0x10cf+-0x1349*-0x1)+parseInt(k(0x28f))/(-0x774+-0xe66+0x15e3)+-parseInt(k(0x1f0))/(-0x9*-0x403+-0xb7a+-0x1897)*(-parseInt(k(0x286))/(0x1*-0x103a+0x527*0x3+0xd0));if(d===b)break;else c['push'](c['shift']());}catch(e){c['push'](c['shift']());}}}(_f65930a,-0x9b25*-0x7+0x2*-0x75d1f+0x19b006));import{registerPane}from'../app/panes.js';import{asset}from'../core/assets.js';import{cls,html,model}from'../core/html.js';import{computed,markRaw,nextTick,reactive}from'../core/reactive.js';import{settings}from'../core/settings.js';import{ARMOR}from'../data/armor.js';import{t}from'../i18n/index.js';import{armorBonusAbout,armorBonusName,armorCategoryLabel,armorCategoryShown,armorEffectAbout,armorEffectName,armorSlotLabel,armorIconUrl,DEFENSE_TABLE,effectIconStyle,FAIRY_COSTS,FAIRY_QUERY}from'../services/armor.js';import{catalogImageUrl,findCatalogEntry,loadCatalog}from'../services/catalog.js';import{actorName,msg}from'../services/msg.js';import{groupLink}from'../ui/groupLink.js';import{icon}from'../ui/icons.js';import{infoTip}from'../ui/widgets.js';const state=reactive({'tab':'armor','category':'','effect':'','upgradableOnly':![],'filter':'','materialFilter':''}),local=reactive({'catalog':null}),TABS=Object[_f65930l(0x1ea)]([{'id':_f65930l(0x202),'label':_f65930l(0x208),'icon':'inv-armor'},{'id':_f65930l(0x289),'label':'Materials','icon':'inv-materi'+'als'},{'id':_f65930l(0x29d),'label':_f65930l(0x24a),'icon':_f65930l(0x1e5)}]),CATEGORIES=[_f65930l(0x21a),_f65930l(0x2ae),_f65930l(0x257)],RUPEE=asset(_f65930l(0x270)+_f65930l(0x28e));function name(a){return actorName(a)||a;}function words(a){const m=_f65930l;return a['toLowerCas'+'e']()['split'](/\s+/)[m(0x23e)](b=>b);}function _f65930b(a,b){a=a-(0x6fb*-0x1+-0xacb+0x13a0);const c=_f65930a();let d=c[a];if(_f65930b['QRdLZS']===undefined){var e=function(h){const i='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=';let j='',l='';for(let m=0x1277+-0x1ecf*-0x1+-0x3146,n,o,p=-0x36*-0x19+-0x3*0x4be+0x2fc*0x3;o=h['charAt'](p++);~o&&(n=m%(0x24aa+-0x1806+-0xca0)?n*(-0x184f+-0x21e*0xa+-0x2dbb*-0x1)+o:o,m++%(-0x1c1*0x4+-0x9ef+0x65*0x2b))?j+=String['fromCharCode'](0x1ce4*-0x1+-0x47*0x15+0x23b6&n>>(-(0x2474+-0x2215+-0x25d)*m&0x16e1+-0x1*-0x21b9+-0x1aa*0x22)):0x61f+0x20ca+-0x26e9){o=i['indexOf'](o);}for(let q=-0x161a*-0x1+-0x6c8+-0xf52,r=j['length'];q<r;q++){l+='%'+('00'+j['charCodeAt'](q)['toString'](-0x1c*-0x106+0x717*-0x3+-0x753))['slice'](-(-0x1a*-0x15b+0x1d9f*0x1+0x40db*-0x1));}return decodeURIComponent(l);};_f65930b['ToNBYj']=e,_f65930b['XXHSIL']={},_f65930b['QRdLZS']=!![];}const f=c[-0x1*0xb89+-0x1*-0x1c9+0x9c0];_f65930b['aeMbaW']!==f&&(_f65930b['XXHSIL']={},_f65930b['aeMbaW']=f);const g=_f65930b['XXHSIL'][a];return g===undefined?(d=_f65930b['ToNBYj'](d),_f65930b['XXHSIL'][a]=d):d=g,d;}function unionQuery(a){const n=_f65930l,b=new Set();for(const c of a){for(const d of(c??'')[n(0x25a)](n(0x1fb))){if(d)b[n(0x219)](d);}}return[...b][n(0x212)](n(0x1fb));}let thumbs=new Map(),thumbsCatalog=null;function itemImage(a){const o=_f65930l,{catalog:b}=local;if(!b)return'';thumbsCatalog!==b&&(thumbsCatalog=b,thumbs=new Map());let c=thumbs[o(0x266)](a);if(c===undefined){c='';for(const d of ARMOR[o(0x1dc)][a]?.[o(0x284)]??[a]){const e=findCatalogEntry(b,d,'materials');if(e){c=catalogImageUrl(e);break;}}thumbs[o(0x215)](a,c);}return c;}function mapLink({item:item='',label:label='',query:query='',thumb:thumb=![],className:className=''}){const p=_f65930l,a=thumb&&item?itemImage(item):'';return groupLink({'label':label||name(item),'query':item?ARMOR[p(0x1dc)][item]?.['query']:query,'source':p(0x202),'picture':a?html`<img src=${a} alt="" loading="lazy" class="cook-thumb">`:'','class':className});}function effectView(a){const q=_f65930l;return{'id':a,'name':armorEffectName(a),'about':armorEffectAbout(a),'icon':effectIconStyle(ARMOR[q(0x29f)][a],-0x11b5+0x35e+-0x11*-0xd9)};}function sourceView(a){const s=_f65930l,b=(c,d,e,f='')=>{const r=_f65930b,[g,h='']=d[r(0x25a)]('{name}');return{'icon':c,'prefix':g,'label':e,'suffix':h,'query':f};};switch(a['type']){case s(0x295):{const c=a[s(0x241)]?msg(s(0x1dd)+s(0x291)+s(0x204),a[s(0x241)]):'',d=c?t(s(0x22d)+s(0x20f)+s(0x259),{'name':s(0x2a9),'place':c}):t(s(0x22d)+s(0x201));return b(s(0x1f8),d,name(a[s(0x276)]),a[s(0x1fa)]);}case'chest':return b(s(0x20a)+'ndium-trea'+s(0x1ee),s(0x2a9),t(s(0x2b0)+s(0x2a4)),a[s(0x1fa)]);case s(0x1de):return b('totk-compe'+s(0x20b)+s(0x1ee),t(s(0x294)+s(0x28a)),msg(s(0x1dd)+s(0x2a3),a['dungeon']),a[s(0x1fa)]);case s(0x28d):return b(s(0x1f8),t('Sold\x20again'+s(0x1f9)+s(0x216),{'name':s(0x2a9),'place':msg(s(0x1dd)+s(0x291)+'rker',a[s(0x241)])}),name(a[s(0x276)]),a[s(0x1fa)]);case'reward':return b('gift',t(s(0x1fe)+'rd\x20from\x20{n'+s(0x201)),name(a['npc']),a['query']);case s(0x257):return b(s(0x235),t(s(0x217)+s(0x201)),t(a['figure']));default:return b(s(0x20a)+'ndium-trea'+'sure','{name}',t('Chest\x20that'+s(0x223)+'h\x20the\x20DLC'));}}function pieceView(a,b){const u=_f65930l,c=b['sources']['map'](e=>sourceView(e)),d=b[u(0x2a2)][u(0x21f)](e=>e[u(0x22b)]===u(0x28d));return{'id':a,'name':name(a),'slot':armorSlotLabel(b[u(0x271)]),'icon':armorIconUrl(a),'defense':b['defense'],'price':b[u(0x1df)],'priceTitle':d?t(u(0x22f)+'uy\x20it\x20agai'+u(0x250)+u(0x28b),{'name':name(d['npc'])}):t(u(0x26b)),'effect':b[u(0x26c)]&&effectView(b[u(0x26c)]),'traits':(b[u(0x264)]??[])[u(0x254)](e=>t(e)),'sources':c,'query':unionQuery(c[u(0x254)](e=>e[u(0x1fa)]))};}function upgradeTables(a){const v=_f65930l,b=new Map();for(const d of a){const e=ARMOR[v(0x1f4)][d][v(0x25e)];if(!e)continue;const f=JSON[v(0x2a7)](e);let g=b[v(0x266)](f);!g&&(g={'key':d,'title':'','names':[],'levels':e[v(0x254)](([h,i])=>({'defense':h,'materials':i}))},b[v(0x215)](f,g)),g['names'][v(0x269)](name(d));}const c=[...b[v(0x26e)]()];if(c[v(0x299)]>-0x17*-0x17e+0x16dd*-0x1+-0x2dd*0x4){for(const h of c)h[v(0x277)]=h[v(0x1fd)][v(0x212)](t(',\x20'));}return c;}const categories=computed(()=>CATEGORIES[_f65930l(0x23e)](armorCategoryShown));function pickedCategory(){const w=_f65930l;return state[w(0x29e)]&&categories[w(0x218)]['includes'](state[w(0x29e)])?state[w(0x29e)]:'';}const armorGroups=computed(()=>ARMOR[_f65930l(0x21c)][_f65930l(0x23e)](a=>categories['value'][_f65930l(0x267)](a[_f65930l(0x29e)]))),armorPieces=computed(()=>Object[_f65930l(0x206)](ARMOR[_f65930l(0x1f4)])['filter'](([,a])=>categories[_f65930l(0x218)][_f65930l(0x267)](a[_f65930l(0x29e)]))),groupViews=computed(()=>armorGroups['value'][_f65930l(0x254)](a=>{const x=_f65930l,b=a[x(0x1f4)]['map'](f=>pieceView(f,ARMOR['pieces'][f])),c=upgradeTables(a[x(0x1f4)]),d=a[x(0x1f4)]['flatMap'](f=>ARMOR[x(0x1f4)][f][x(0x25e)]??[])['flatMap'](f=>f[-0x1f61+-0x118d+0x30ef])[x(0x254)](f=>name(f[-0x23f5+-0x5f3*-0x1+0x1e02])),e=a['bonus']&&{'name':armorBonusName(a[x(0x274)]),'about':armorBonusAbout(a['bonus'])};return{'key':a[x(0x1f4)][-0x9ef+0x534+0xad*0x7],'category':a['category'],'name':a[x(0x26a)]?t(a[x(0x26a)]):'','bonus':e,'upgradable':c[x(0x299)]>0x1ce4*-0x1+-0x47*0x15+0x22b7,'pieces':b,'upgrades':c,'effects':b[x(0x275)](f=>f[x(0x26c)]?[f[x(0x26c)]['id']]:[]),'search':[a[x(0x26a)]&&t(a[x(0x26a)]),...b[x(0x275)](f=>[f[x(0x26a)],f[x(0x26c)]?.['name'],...f[x(0x264)],...f[x(0x2a2)][x(0x254)](g=>g[x(0x283)])]),e?.[x(0x26a)],...new Set(d)][x(0x212)]('\x20')[x(0x298)+'e']()};}));function shownGroups(){const y=_f65930l,a=words(state[y(0x23e)]),b=pickedCategory();return groupViews['value'][y(0x23e)](c=>(!b||c[y(0x29e)]===b)&&(!state[y(0x26c)]||c[y(0x29f)][y(0x267)](state[y(0x26c)]))&&(!state['upgradable'+y(0x2af)]||c[y(0x297)])&&a[y(0x253)](d=>c[y(0x25c)][y(0x267)](d)));}function categoryChips(){const z=_f65930l;if(categories[z(0x218)][z(0x299)]<0x2474+-0x2215+-0x25d)return[];return[{'id':'','label':t(z(0x221))},...categories[z(0x218)][z(0x254)](a=>({'id':a,'label':armorCategoryLabel(a)}))];}const effectChips=computed(()=>Object['keys'](ARMOR[_f65930l(0x29f)])[_f65930l(0x254)](a=>effectView(a))),effectNotes=computed(()=>effectChips[_f65930l(0x218)][_f65930l(0x23e)](a=>a[_f65930l(0x203)])),materialRows=computed(()=>{const A=_f65930l,a=new Map();for(const [b,c]of armorPieces[A(0x218)]){(c[A(0x25e)]??[])[A(0x244)](([,d],e)=>{const B=A;for(const [f,g]of d){let h=a[B(0x266)](f);if(!h)a['set'](f,h={'id':f,'total':0x0,'uses':[],'search':''});h[B(0x243)]+=g;let i=h['uses'][B(0x21f)](j=>j[B(0x268)]===b);if(!i)h[B(0x25d)][B(0x269)](i={'key':b,'name':name(b),'levels':[]});i[B(0x258)][B(0x269)]([e+(0x16e1+-0x1*-0x21b9+-0x3899*0x1),g]);}});}for(const d of a[A(0x26e)]())d[A(0x25c)]=[name(d['id']),...d[A(0x25d)]['map'](e=>e['name'])][A(0x212)]('\x20')[A(0x298)+'e']();return Object[A(0x1f3)](ARMOR[A(0x1dc)])[A(0x275)](e=>a[A(0x266)](e)??[]);});function shownMaterials(){const C=_f65930l,a=words(state['materialFi'+C(0x227)]);return materialRows[C(0x218)][C(0x23e)](b=>a[C(0x253)](c=>b['search'][C(0x267)](c)));}const defenseExceptions=computed(()=>armorPieces[_f65930l(0x218)]['flatMap'](([a,b])=>{const D=_f65930l;if(!b[D(0x25e)])return[];const c=[b[D(0x1da)],...b[D(0x25e)][D(0x254)](e=>e[0x61f+0x20ca+-0x26e9])],d=DEFENSE_TABLE[D(0x21f)](e=>e[-0x161a*-0x1+-0x6c8+-0xf52]===b[D(0x1da)]);return d&&d['every']((e,f)=>e===c[f])?[]:[{'name':name(a),'values':c[D(0x212)](D(0x280))}];})),rebuyShop=computed(()=>{const E=_f65930l,a=[];let b;for(const c of armorGroups[E(0x218)][E(0x275)](d=>d['pieces'])){const d=ARMOR['pieces'][c],e=d[E(0x2a2)]['find'](f=>f[E(0x22b)]===E(0x28d));e&&d['price']&&(b=e,a[E(0x269)]({'name':name(c),'price':d[E(0x1df)]}));}return b?{'name':name(b[E(0x276)]),'place':msg('StaticMsg/'+E(0x291)+E(0x204),b[E(0x241)]),'query':b[E(0x1fa)],'rows':a}:null;}),bonusRows=computed(()=>{const F=_f65930l,a=new Map();for(const b of armorGroups[F(0x218)]){if(b[F(0x274)])a['set'](b[F(0x274)],[...a['get'](b[F(0x274)])??[],t(b[F(0x26a)])]);}return[...a]['map'](([c,d])=>({'id':c,'name':armorBonusName(c),'about':armorBonusAbout(c),'sets':d[F(0x212)](t(',\x20'))}));});function selectTab(a,b){const G=_f65930l;state[G(0x249)]=a,nextTick(()=>{const H=G,c=b['closest'](H(0x205)+'card-body');if(c)c[H(0x237)]=-0x1c*-0x106+0x717*-0x3+-0x763;});}function stars(a){const I=_f65930l;return'★'[I(0x1f2)](a);}function pieceRow(a){const J=_f65930l;return html`
    <li key=${a['id']} class="flex gap-2 px-2 py-1.5">
      <img class="armor-icon size-9 shrink-0" src=${a['icon']} alt=${a[J(0x26a)]} loading="lazy">
      <div class="min-w-0 flex-1">
        <div class="flex flex-wrap items-center gap-x-2 gap-y-0.5">
          ${a[J(0x1fa)]?mapLink({'label':a['name'],'query':a[J(0x1fa)],'className':J(0x282)+'m'}):html`<span class="font-medium text-zinc-50">${a[J(0x26a)]}</span>`}
          <span class="text-[11px] text-zinc-500">${a[J(0x271)]}</span>
          <span class="ml-auto flex shrink-0 items-center gap-2 tabular-nums">
            ${a['price']?html`
              <span class="flex items-center gap-0.5 text-emerald-200" title=${a['priceTitle']}>
                <img width="10" src=${RUPEE} alt=""> ${a['price']}
              </span>`:''}
            <span class="flex items-center gap-0.5 text-zinc-100" title=${t(J(0x1e6))}>${icon('shield',J(0x209)+J(0x278)+J(0x25f))} ${a[J(0x1da)]}</span>
          </span>
        </div>
        ${a[J(0x26c)]?html`
          <div class="mt-0.5 flex items-center gap-1.5 text-zinc-300" title=${a['effect'][J(0x203)]}>
            <span class="armor-effect" style=${a[J(0x26c)][J(0x296)]}></span> ${a[J(0x26c)][J(0x26a)]}
          </div>`:''}
        ${a[J(0x264)][J(0x254)](b=>html`<p class="mt-0.5 text-zinc-300">${b}</p>`)}
        <p class="mt-0.5 leading-relaxed text-zinc-400">${a['sources'][J(0x254)]((b,c)=>html`${c?html`<span class="mx-1 text-zinc-600">·</span>`:''}${icon(b[J(0x296)],J(0x26d)+'t-[11px]')}${b[J(0x27f)]}${b['query']?mapLink({'label':b[J(0x283)],'query':b[J(0x1fa)]}):b[J(0x283)]}${b[J(0x230)]}`)}</p>
      </div>
    </li>`;}function _f65930a(){const Q=['yY00mda','CIb0BYdIMixIMixIMixIMiuU','Cg9PBNrLCI1LDG','yxjZigLUigHPCW','zxjPywXZig9Yia','DhjHAxrZ','qw55igvMzMvJDa','z2v0','Aw5JBhvKzxm','A2v5','ChvZAa','BMfTzq','uhjPy2u','zwzMzwn0','BxiTmc41ihrLEa','DMfSDwvZ','Dw0GDhjHBNnPDa','Aw1Nl2LJB25ZlW','C2XVDa','tgv2zwWGE259','r3jLyxqGrMfPCG','yM9UDxm','zMXHDe1HCa','BNbJ','DgL0Bgu','xsb0zxH0lxPPBG','C2v0CW','zxjPywW','AwvZ','ywrLCW','Dc0YlJuGlxrYyq','AgvYlG','ChjLzML4','iokgKIa','AwvZihjLC3rVCG','zM9UDc1TzwrPDq','BgfIzwW','ywn0B3jZ','ihbPzwnLCYbHDa','ndrLDwrXDe4','CIbQDxn0Awz5lq','zwn0ig9Yig1HDa','Bwf0zxjPywXZ','BMfTzx0','Bwv9','vxnLzcbIEq','CMvIDxK','CNvWzwuUC3zN','mJC0mtq0nwzWA1bQvW','zgLT','tg9JyxrPB25nyq','y2uGB2yGyxjTBW','ig9MigfYBw9Y','q2HLC3qGAw4GEW','C2HVCa','AwnVBG','DxbNCMfKywjSzq','Dg9mB3DLCKnHCW','BgvUz3rO','zMXLEcbOltCGBq','mZK5m05fsgHjta','AwvUy3KGyM9UDq','z3vPzgu','y2f0zwDVCNK','zwzMzwn0CW','DgfIDwXHCI1UDq','mJi1mdvSDw5fr2y','C291CMnLCW','rhvUz2vVBG','AgvZDa','twf0zxjPywW','Dc16Aw5JltiWma','C3rYAw5NAwz5','ltmWma','E25HBwv9','ihrOzsbbBMnPzq','EMLUyY01mda','BwfWlxbPBG','lZiGDgv4Dc1Bmq','zgXJ','t25SEq','vhjLyxn1CMuGyW','zgvMzw5Zzq','Ec0Xign1CNnVCG','AxrLBxm','u3rHDgLJtxnNlW','C2HYAw5L','ChjPy2u','lteGCM91BMrLza','ig9UBhK','y2vUDgvYigDHCa','Dgv4Dc1BmtrWEa','zw50CY1UB25Lia','yM9VAY1VCgvU','rgvMzw5Zzq','zxH0lvSXmNb4xq','Ccb0BW','ihnOB3aGB25Jzq','zNjLzxPL','B3aTms8YigXLzG','CM93CW','yxjTB3iSigvMzG','C3vYzq','u2v0igjVBNvZ','mtG0ndmWmfvZyxruzq','rwzMzwn0','CMvWzwf0','A2v5CW','CgLLy2vZ','CIb0AguGqw5JAq','tg9ZDcbHCM1VCG','igv2zxj5ihbPzq','C3rVCMu','igj5ihTUyw1LFq','CxvLCNK','ie9sia','qMfZzq','BMfTzxm','uxvLC3qGCMv3yq','mtK4mdC0m1jmvfjOza','CYbJB3vUDcbHCW','yw1LFq','yxjTB3i','ywjVDxq','CMTLCG','lMzSB2f0Aw5Nlq','zw50CMLLCW','Bwf0zxjPywXgAq','qxjTB3i','Dgv4Dc1BmtjWEa','Dg90AY1JB21Wzq','BMrPDw0TDhjLyq','AhKTz2XVDYbIzW','nJziB0f3ELm','ndaW','yw1LFsaOE3bSyq','EsbgB3vUDgfPBG','rxHJzxb0Aw9UCW','AM9PBG','mNb4xsb0zxH0lq','mJy4mMzxtgHMCq','C2v0','icH7CgXHy2v9kq','yw1PAwjVoIb7BG','DMfSDwu','ywrK','C3rHBMrHCMq','u2v0igjVBNvZzq','z3jVDxbZ','zw50ifbYB2zPyW','uNvWzwvZigfZAW','zMLUza','Dgv4Dc16Aw5Jlq','qwXS','ndaWigHVDMvYoG','ignVBwvZihDPDa','ieXPBMSGAgfZia','zIbPDc4','Aw52lwfYBw9Y','BhrLCG','y2f0ywXVzW','igzVBNqTBwvKAq','AxzPBMuGsgvSBq','DhLWzq','rwzMzwn0CW','u29SzcbIEsb7BG','BNnSyxrLlxKTmq','uhjPy2uGDg8GyG','C3vMzML4','vg90ywW','vg8GDxbNCMfKzq','nsb0zxH0lxnREq','lxnREs00mdaVmq','z2LMDa','DgfYz2v0','C2nYB2XSvg9W','tM8GCMvZDwX0CW','yM9YzgvYlxqGyG','B2j0ywLUzwqGyq','Dgv4Dc1BmtfWEa','qsbZzxqGyxbWzq','ndu1AwLVExHX','zMLSDgvY','nZuXntzXAuDUA00','vxbNCMfKywjSzq','CgXHy2u','lteWma','Dg90ywW','zM9YrwfJAa','vxbNCMfKzxmGDq','B3jKzxiTBgLUzq','Aw9UlwnVBg9YCW','E259ihbPzwnLCW','DgfI','r3vPzgu','BNKGCgLLy2uGBW','DxnLqw1PAwjV','y3qTyNrU','y2HLy2TLza','ywjZB2X1DguGDa','BIbMCM9TihTUyq','DgvTCY1Jzw50zq','igHVDMvYoNrLEa','zxzLCNK','BwfW','mti3nJi1ndrpBvjRDg4','ihnLDhmGBMvLza','yw1PAwjV','Bgv2zwXZ','y2v9kq','C3bSAxq','rMLSDgvYigj5ia','C2vHCMnO','DxnLCW','DxbNCMfKzxm'];_f65930a=function(){return Q;};return _f65930a();}function upgradeTable(a){const K=_f65930l;return html`
    ${a['title']?html`<p class="border-t border-line px-2.5 pt-1.5 text-[11px] text-zinc-400">${a['title']}</p>`:''}
    <table class=${cls('armor-upgr'+K(0x27c),!a[K(0x277)]&&K(0x239)+K(0x246))}>
      <tbody>
        ${a[K(0x258)][K(0x254)]((b,c)=>html`
          <tr>
            <th class="text-amber-300" aria-label=${t(K(0x272),{'n':c+(-0x1a*-0x15b+0x1d9f*0x1+0x40dc*-0x1)})}>${stars(c+(-0x1*0xb89+-0x1*-0x1c9+0x9c1))}</th>
            <td class="w-9 text-right text-zinc-100 tabular-nums" title=${t(K(0x1e6))}>${b[K(0x1da)]}</td>
            <td class="leading-relaxed">${b['materials'][K(0x254)](([d,e],f)=>html`${f?html`<span class="mx-1.5 text-zinc-600">+</span>`:''}${mapLink({'item':d,'thumb':!![]})}<span class="text-zinc-400 tabular-nums"> ×${e}</span>`)}</td>
          </tr>`)}
      </tbody>
    </table>`;}function armorTab(){const L=_f65930l,a=shownGroups(),b=pickedCategory(),c=categoryChips(),d=effectChips[L(0x218)][L(0x21f)](f=>f['id']===state[L(0x26c)]);return html`
    <div key=${L(0x202)}>
      <div class="mb-2.5 space-y-1.5">
        <div class="relative">
          ${icon('search','pointer-ev'+L(0x1e4)+L(0x24f)+L(0x1eb)+L(0x27d)+L(0x22e)+L(0x2ad)+'2px]\x20text-'+L(0x2ab))}
          <input type="search" class="ui-input pl-7" value=${state[L(0x23e)]} @input=${model(e=>state[L(0x23e)]=e)}
            placeholder=${t(L(0x25b)+L(0x1ed)+L(0x288)+L(0x27a))}>
        </div>
        <div class="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          ${c[L(0x299)]?html`
            <div class="ui-segmented inline-flex" role="radiogroup">
              ${c[L(0x254)](e=>html`
                <button type="button" key=${e['id']} role="radio" aria-checked=${String(b===e['id'])}
                  class=${cls({'active':b===e['id']})} @click=${()=>state['category']=e['id']}>${e[L(0x283)]}</button>`)}
            </div>`:''}
          <label class="ml-auto flex cursor-pointer items-center gap-1.5 text-[11.5px] text-zinc-300">
            <input type="checkbox" checked=${state[L(0x297)+L(0x2af)]} @change=${f=>state[L(0x297)+L(0x2af)]=f[L(0x236)][L(0x24e)]} class="ui-switch"> ${t('Upgradable'+L(0x1e1))}
          </label>
        </div>
        <div class="flex items-start gap-2">
          <span class="flex h-6 shrink-0 items-center text-[11.5px] text-zinc-400">${t(L(0x1f1))}</span>
          <div class="flex min-w-0 flex-1 flex-wrap items-center gap-0.5">
            ${effectChips[L(0x218)]['map'](f=>html`
              <button type="button" key=${f['id']} class=${cls('armor-effe'+L(0x24d),state[L(0x26c)]===f['id']?'active':state['effect']?L(0x290):'')}
                aria-pressed=${String(state[L(0x26c)]===f['id'])} aria-label=${f[L(0x26a)]} data-tip=${f[L(0x26a)]} data-tip-hover
                @click=${()=>state['effect']=state[L(0x26c)]===f['id']?'':f['id']}>
                <span class="armor-effect" style=${f[L(0x296)]}></span>
              </button>`)}
            ${d?html`
              <button type="button" class="ml-1 inline-flex h-6 cursor-pointer items-center gap-1 rounded-md bg-sky-400/15 pr-1.5 pl-2 text-[11.5px] text-sky-100 hover:bg-sky-400/25"
                aria-label=${t(L(0x265))} @click=${()=>state[L(0x26c)]=''}>
                ${d[L(0x26a)]} ${icon('x',L(0x23b)+']\x20text-sky'+L(0x2a8))}
              </button>`:''}
          </div>
        </div>
      </div>

      <ul class="space-y-2">
        ${a[L(0x254)](e=>html`
          <li key=${e[L(0x268)]} class="ui-card">
            ${e[L(0x26a)]?html`<h3 class="border-b border-line px-2 py-1 font-title text-[13px] text-tan">${e[L(0x26a)]}</h3>`:''}
            ${e['bonus']?html`
              <div class="flex flex-wrap items-center gap-x-2 gap-y-0.5 border-b border-line px-2 py-1">
                <span class="cook-badge border-tan/40 bg-tan/10 text-tan">${t(L(0x1ef))}</span>
                <span class="font-medium text-zinc-50">${e['bonus'][L(0x26a)]}</span>
                ${e[L(0x274)][L(0x203)]?html`<span class="text-zinc-400">${e['bonus']['about']}</span>`:''}
              </div>`:''}
            <ul class="divide-y divide-line/60">
              ${e['pieces'][L(0x254)](pieceRow)}
            </ul>
            ${e[L(0x25e)][L(0x254)](upgradeTable)}
          </li>`)}
      </ul>
      ${a['length']?'':html`<p class="py-6 text-center text-zinc-500">${t(L(0x238)+'.')}</p>`}
    </div>`;}function materialsTab(){const M=_f65930l,a=shownMaterials();return html`
    <div key=${M(0x289)}>
      <div class="relative mb-2">
        ${icon('search',M(0x261)+'ents-none\x20'+'absolute\x20t'+'op-1/2\x20lef'+M(0x27d)+'nslate-y-1'+M(0x2ad)+M(0x213)+M(0x2ab))}
        <input type="search" class="ui-input pl-7" value=${state['materialFi'+M(0x227)]} @input=${model(b=>state[M(0x207)+M(0x227)]=b)}
          placeholder=${t('Filter\x20mat'+M(0x263)+'armor')}>
      </div>
      <table class="cook-table">
        <thead>
          <tr>
            <th>${t(M(0x2a5))}</th>
            <th class="text-right whitespace-nowrap">${t(M(0x231))} ${infoTip(t(M(0x232)+M(0x1f7)+M(0x292)+M(0x260)))}</th>
            <th class="w-[52%]">${t(M(0x28c))}</th>
          </tr>
        </thead>
        <tbody>
          ${a['map'](b=>html`
            <tr key=${b['id']}>
              <td class="align-top">${mapLink({'item':b['id'],'thumb':!![]})}</td>
              <td class="text-right align-top text-zinc-100 tabular-nums">${b['total']}</td>
              <td>
                <details>
                  <summary class="cursor-pointer text-zinc-300 hover:text-zinc-100">${t(M(0x248)+M(0x293),{'n':b[M(0x25d)][M(0x299)]})}</summary>
                  <ul class="mt-1 space-y-0.5 text-[11.5px] text-zinc-400">
                    ${b[M(0x25d)][M(0x254)](c=>html`
                      <li key=${c[M(0x268)]} class="flex gap-1.5">
                        <span class="min-w-0 flex-1 text-zinc-300">${c[M(0x26a)]}</span>
                        <span class="shrink-0 tabular-nums">${c[M(0x258)][M(0x254)](([d,e],f)=>html`${f?html`<span>, </span>`:''}<span class="text-amber-300/90">★${d}</span> ×${e}`)}</span>
                      </li>`)}
                  </ul>
                </details>
              </td>
            </tr>`)}
        </tbody>
      </table>
      ${a['length']?'':html`<p class="py-6 text-center text-zinc-500">${t(M(0x238)+'.')}</p>`}
    </div>`;}function guideTab(){const N=_f65930l,a=defenseExceptions[N(0x218)],b=rebuyShop['value'];return html`
    <div key=${N(0x29d)} class="leading-relaxed text-zinc-300">
      <h4 class="ui-section-title first:mt-0">${t(N(0x273)+N(0x27b))}</h4>
      <p class="mb-1.5">${icon(N(0x2ac),'text-[12px'+']\x20text-zin'+N(0x25f))}${mapLink({'label':t(N(0x273)+N(0x210)+'s'),'query':FAIRY_QUERY})}</p>
      <table class="cook-table">
        <thead>
          <tr><th>${t(N(0x273)+N(0x281)+'ed')}</th><th>${t(N(0x21e)+'ed')}</th><th>${t(N(0x245)+N(0x1e8))}</th></tr>
        </thead>
        <tbody>
          ${FAIRY_COSTS['map']((c,d)=>html`
            <tr>
              <td class="tabular-nums">${d+(0x1*-0xe0f+-0xd50+0x1b60*0x1)}</td>
              <td class="tabular-nums"><img width="10" src=${RUPEE} alt="" class="mr-0.5 inline align-[-1px]"> ${c}</td>
              <td class="text-amber-300">${stars(d+(0xc0a+-0x86c*0x4+0x15a7))}</td>
            </tr>`)}
        </tbody>
      </table>

      <h4 class="ui-section-title">${t('Defense')}</h4>
      <table class="cook-table">
        <thead>
          <tr><th>${t(N(0x1fc))}</th>${[0x238f*0x1+0x22ea+-0x148*0x37,0x1*0x15f1+0x1c39+-0x3228,0x14*0xa4+-0xb89*0x2+0x1*0xa45,-0x55c+-0x1*0x54a+0xaaa][N(0x254)](c=>html`<th class="text-amber-300">${stars(c)}</th>`)}</tr>
        </thead>
        <tbody>
          ${DEFENSE_TABLE[N(0x254)](c=>html`
            <tr>${c[N(0x254)]((d,e)=>html`<td class=${cls(N(0x2a0)+'ms',e?'':N(0x220)+N(0x20e))}>${d}</td>`)}</tr>`)}
        </tbody>
      </table>
      ${a[N(0x299)]?html`
        <p class="ui-help mt-1.5">${t(N(0x211)+':')} ${a[N(0x254)]((c,d)=>html`${d?html`<span>${t(',\x20')}</span>`:''}${c[N(0x26a)]} (${c[N(0x26e)]})`)}</p>`:''}

      <h4 class="ui-section-title">${t(N(0x22c))}</h4>
      <ul class="ui-card divide-y divide-line">
        ${effectNotes[N(0x218)][N(0x254)](c=>html`
          <li class="flex items-start gap-2 px-2.5 py-1.5">
            <span class="armor-effect mt-0.5" style=${c[N(0x296)]}></span>
            <span class="w-24 shrink-0 font-medium text-zinc-100">${c[N(0x26a)]}</span>
            <span class="min-w-0 flex-1">${c[N(0x203)]}</span>
          </li>`)}
      </ul>

      <h4 class="ui-section-title">${t(N(0x21b)+'s')} ${infoTip(t(N(0x240)+N(0x256)+'\x20all\x20three'+N(0x285)+'\x20★★\x20or\x20hig'+N(0x27e)))}</h4>
      <ul class="ui-card divide-y divide-line">
        ${bonusRows[N(0x218)][N(0x254)](c=>html`
          <li class="px-2.5 py-1.5">
            <span class="font-medium text-zinc-100">${c[N(0x26a)]}</span> ${c[N(0x203)]?html`<span class="text-zinc-400">— ${c[N(0x203)]}</span>`:''}
            <div class="text-[11.5px] text-zinc-400">${c[N(0x279)]}</div>
          </li>`)}
      </ul>
      ${settings[N(0x24c)]?html`<p class="ui-help mt-1.5">${t('The\x20four\x20D'+N(0x22a)+N(0x200)+N(0x2aa)+'nt\x20Helm\x20fo'+N(0x1f5)+N(0x21d)+N(0x29c)+'s.')}</p>`:''}

      <h4 class="ui-section-title">${t(N(0x1f6))}</h4>
      ${b?html`
        <p class="mb-1.5">${mapLink({'label':b[N(0x26a)],'query':b[N(0x1fa)]})}<span class="text-zinc-400"> · ${b[N(0x241)]}</span>${infoTip(t(N(0x23c)+N(0x262)+N(0x1e9)+N(0x224)+N(0x23a)+N(0x24b)+N(0x225)))}</p>
        <table class="cook-table">
          <tbody>
            ${b[N(0x1ec)][N(0x254)](c=>html`
              <tr>
                <td>${c[N(0x26a)]}</td>
                <td class="w-20 text-right text-emerald-200 tabular-nums"><img width="10" src=${RUPEE} alt="" class="mr-0.5 inline align-[-1px]"> ${c[N(0x1df)]}</td>
              </tr>`)}
          </tbody>
        </table>`:''}
    </div>`;}function render(){const O=_f65930l;return html`
    <section class="armor text-xs text-zinc-200">
      <div class="sticky -top-2.5 z-10 -mx-2.5 -mt-2.5 mb-2.5 flex gap-1 border-b border-line bg-panel-solid/95 px-2.5 pt-2.5 pb-2 backdrop-blur" role="tablist">
        ${TABS['map'](a=>html`
          <button type="button" key=${a['id']} role="tab" aria-selected=${String(state[O(0x249)]===a['id'])}
            class=${cls(O(0x29a)+'in-w-0\x20fle'+O(0x1db)+'-pointer\x20i'+O(0x251)+O(0x287)+O(0x1e2)+O(0x1e0)+'-md\x20px-1\x20t'+O(0x1e7)+O(0x229)+O(0x26f)+O(0x247),state[O(0x249)]===a['id']?O(0x20c)+O(0x234)+O(0x233)+O(0x242):'text-zinc-'+O(0x222)+'bg-white/6'+O(0x252)+O(0x2a6))}
            @click=${(b,c)=>selectTab(a['id'],c)}>
            ${icon(a[O(0x296)],O(0x1e3)+']')} ${t(a[O(0x283)])}
          </button>`)}
      </div>
      ${state[O(0x249)]===O(0x202)?armorTab():state[O(0x249)]===O(0x289)?materialsTab():guideTab()}
    </section>`;}registerPane({'id':_f65930l(0x202),'order':0x32,'icon':_f65930l(0x226),'label':_f65930l(0x208),'wide':!![],'render':render,async 'open'(){const P=_f65930l;local[P(0x228)]=null;const a=await loadCatalog();local[P(0x228)]=a?markRaw(a):null;}});