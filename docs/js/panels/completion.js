/*! Sheikah+ © 2026 mikezheng. All rights reserved. This file is compiled output: no part of it may be reproduced, distributed or modified without prior written permission, and it may not be used to train machine learning or AI models. Unofficial fan project, not affiliated with or endorsed by Nintendo. The Legend of Zelda: Breath of the Wild is a trademark of Nintendo. */
const _eeef49p=_eeef49b;(function(a,b){const o=_eeef49b,c=a();while(!![]){try{const d=-parseInt(o(0xf2))/(0xd*-0x1d3+0x145f*0x1+0x359*0x1)+-parseInt(o(0x101))/(0xe7c+-0xdd2+0x54*-0x2)+-parseInt(o(0x136))/(0x2310+0x4*0x3cd+-0x1f*0x19f)*(-parseInt(o(0x7b))/(-0x24f*-0x3+0x1*0x21dd+-0x28c6))+parseInt(o(0xdc))/(-0x1*0x812+-0x57c+0xd93)*(parseInt(o(0x9a))/(0x9*-0xa+-0x1*0x18af+0x190f*0x1))+parseInt(o(0x108))/(0x90*0x3a+-0x11fe+-0xe9b)+-parseInt(o(0xb0))/(-0x82d+0x6cb+0x16a)+parseInt(o(0x97))/(0x1*0x1576+0x31d*-0xb+0xcd2)*(parseInt(o(0x100))/(-0x1*0xb43+0x9f4+0x159));if(d===b)break;else c['push'](c['shift']());}catch(e){c['push'](c['shift']());}}}(_eeef49a,0x14624+-0xd*-0x9545+-0x47f8b*0x1));import{registerPane}from'../app/panes.js';import{bus}from'../core/bus.js';import{cls,html,model}from'../core/html.js';import{computed,markRaw,nextTick,reactive}from'../core/reactive.js';import{downloadText}from'../core/util.js';import{t}from'../i18n/index.js';import{categoryItemIds,COMPENDIUM_GROUPS,COMPLETION_SECTIONS,completionDone as _eeef49c,completionFromSave,completionView as _eeef49d,ensureCompletion,exportCompletion,findItemPlaces,importCompletion,parseCompletionExport,REGIONS,setCompletionCategory,setCompletionDone,setCompletionMode}from'../services/completion.js';import{dropdown}from'../ui/dropdown.js';import{icon}from'../ui/icons.js';import{infoTip}from'../ui/widgets.js';const GROUP_ORDER=[...Object[_eeef49p(0x8d)](COMPENDIUM_GROUPS),...REGIONS,_eeef49p(0xa1)+'tle',''],SECTION_LABELS={'map':_eeef49p(0x11a)+'tion','quests':'Quests','medals':_eeef49p(0x10e)+_eeef49p(0x146),'collection':'Collection'+_eeef49p(0xd4)+_eeef49p(0x7f)};function percentText(a,b){const q=_eeef49p;return b?(a/b*(0x5*-0x4a1+-0x1d83+0x184*0x23))[q(0x9f)](0xfb1+0x1169*-0x1+0x1ba):q(0x16c);}const local=reactive({'categories':[],'failed':![],'importAccept':'','pendingImport':null,'importMessage':null,'loading':'','missing':'','confirm':null,'undo':null});let importInput=null,opened=-0x139*0x9+0x10b2*0x2+0x209*-0xb;function countDone(a){const r=_eeef49p;let b=-0x1a3*0x14+0x1*-0x2183+-0x423f*-0x1;for(const c of a)b+=+_eeef49c[r(0x93)](c['id']);return b;}const shownCategories=computed(()=>_eeef49d['mode']===_eeef49p(0x145)?local[_eeef49p(0x9b)][_eeef49p(0x13f)](a=>a[_eeef49p(0x122)]):local[_eeef49p(0x9b)]),category=computed(()=>shownCategories['value'][_eeef49p(0xd1)](a=>a['id']===_eeef49d[_eeef49p(0xe8)])||shownCategories[_eeef49p(0x9d)][-0xcd*-0x7+-0x1*0x1eef+0xcaa*0x2]),rate=computed(()=>{const s=_eeef49p,a=shownCategories[s(0x9d)]['flatMap'](d=>d[s(0xec)]),b=countDone(a);return{'done':b,'total':a[s(0x167)],'percent':percentText(b,a[s(0x167)])};}),tiles=computed(()=>shownCategories['value']['map'](a=>{const u=_eeef49p,b=countDone(a['items']),d=a[u(0xec)]['length'];return{'id':a['id'],'label':a[u(0x159)],'icon':a[u(0x13d)],'section':a['section'],'done':b,'total':d,'complete':d>0x8*-0x481+0x1d8b+-0x1*-0x67d&&b===d,'percent':d?b/d*(-0xf5f*-0x2+-0x268f+-0x1*-0x835):0x18dc+0x1a5+-0x1a81*0x1};})),tileSections=computed(()=>{const v=_eeef49p;if(_eeef49d[v(0x16b)]===v(0x145))return[{'id':'map','label':'','complete':![],'percent':'','tiles':tiles[v(0x9d)]}];return COMPLETION_SECTIONS[v(0x145)](a=>{const w=v,b=local[w(0x9b)][w(0x13f)](d=>d[w(0x8e)]===a)[w(0x104)](d=>d['items']),c=countDone(b);return{'id':a,'label':t(SECTION_LABELS[a]),'complete':b[w(0x167)]>0x18d7*-0x1+-0x1f88+-0x385f*-0x1&&c===b[w(0x167)],'percent':percentText(c,b['length']),'tiles':tiles['value'][w(0x13f)](d=>d[w(0x8e)]===a)};});}),filteredItems=computed(()=>{const x=_eeef49p,a=_eeef49d[x(0x13f)]['toLowerCas'+'e']()[x(0x7e)](/\s+/)[x(0x13f)](Boolean);return category[x(0x9d)][x(0xec)]['filter'](b=>a['every'](c=>b[x(0x165)][x(0xe7)](c)));}),shownItems=computed(()=>filteredItems[_eeef49p(0x9d)][_eeef49p(0x13f)](a=>!(_eeef49d[_eeef49p(0x11e)]&&_eeef49c['has'](a['id'])&&(!a['quest']||_eeef49d[_eeef49p(0x16b)]===_eeef49p(0x145)||_eeef49c[_eeef49p(0x93)](a[_eeef49p(0x10f)]['id']))))),bulkIds=computed(()=>{const y=_eeef49p,a=categoryItemIds([{'items':filteredItems[y(0x9d)]}]);return{'tick':a['filter'](b=>!_eeef49c[y(0x93)](b)),'untick':a[y(0x13f)](b=>_eeef49c[y(0x93)](b))};}),resetIds=computed(()=>({'category':categoryItemIds([category['value']])[_eeef49p(0x13f)](a=>_eeef49c[_eeef49p(0x93)](a)),'list':categoryItemIds(shownCategories['value'])[_eeef49p(0x13f)](a=>_eeef49c['has'](a)),'all':[..._eeef49c]})),groups=computed(()=>{const z=_eeef49p,a=category[z(0x9d)],b=a[z(0x175)],c=new Map();for(const f of shownItems[z(0x9d)]){const g=b?f[z(0xac)]:'';if(!c[z(0x93)](g))c['set'](g,[]);c[z(0x164)](g)['push'](f);}const d=new Map();for(const h of a['items']){const i=b?h[z(0xac)]:'';if(!d[z(0x93)](i))d['set'](i,[]);d[z(0x164)](i)[z(0x166)](h);}const e=[...c['keys']()]['sort']((j,k)=>GROUP_ORDER[z(0x12d)](j)-GROUP_ORDER[z(0x12d)](k));if(b&&[...d[z(0x8d)]()][z(0x120)](j=>j[z(0x167)]===-0xe3a+-0x31*0x5f+-0x567*-0x6)){const j=e[z(0x104)](k=>c[z(0x164)](k));return!j['length']?[]:[{'key':'','name':'','done':countDone(a[z(0xec)]),'total':a[z(0xec)][z(0x167)],'items':j}];}return e[z(0x145)](k=>{const A=z,l=c[A(0x164)](k);if(a[A(0xbf)])l[A(0xca)]((m,n)=>m[A(0x107)]['localeComp'+A(0xa3)](n[A(0x107)],'en',{'numeric':!![]}));return{'key':k,'name':b?t(k||A(0xe2)):'','done':countDone(d[A(0x164)](k)),'total':d[A(0x164)](k)[A(0x167)],'items':l};});});function linkClass(a){const B=_eeef49p;if(_eeef49d[B(0x78)]===a['id'])return B(0xc0)+B(0x10a)+B(0x11b);return _eeef49c[B(0x93)](a['id'])?B(0xb7)+'-500':'';}function toggle(a){const C=_eeef49p;setCompletionDone([a['id']],!_eeef49c[C(0x93)](a['id']));}function askBulk(a){const D=_eeef49p,b=a?bulkIds[D(0x9d)][D(0xf4)]:bulkIds['value'][D(0x169)],c={'n':b[D(0x167)],'name':category[D(0x9d)][D(0x159)]};local[D(0x148)]=null,local['confirm']={'where':D(0xf1),'text':a?t(D(0x14f)+D(0xed)+D(0x118),c):t('Untick\x20{n}'+D(0xa9)+D(0xbe),c),'ids':b,'value':a,'action':a?t(D(0xdd)):t('Untick\x20all')};}const RESET_QUESTIONS={'category':_eeef49p(0xe0)+_eeef49p(0x79)+_eeef49p(0x124)+_eeef49p(0x88)+_eeef49p(0x155),'list':'Untick\x20the'+'\x20{n}\x20compl'+_eeef49p(0x124)+_eeef49p(0x88)+_eeef49p(0x155),'all':_eeef49p(0xd3)+_eeef49p(0xc2)+_eeef49p(0x16f)+_eeef49p(0x126)+'oth\x20checkl'+_eeef49p(0x138)};function askReset(a){const E=_eeef49p,b=resetIds[E(0x9d)][a],c=a===E(0xe8)?category[E(0x9d)][E(0x159)]:_eeef49d[E(0x16b)]===E(0x145)?t(E(0x85)+E(0x15a)):t(E(0xff));local[E(0x148)]=null,local[E(0x102)]={'where':E(0xa0),'text':t(RESET_QUESTIONS[a],{'n':b['length'],'name':c}),'ids':b,'value':![],'action':t(E(0x7c))};}function applyConfirm(){const F=_eeef49p,{where:a,ids:b,value:c}=local[F(0x102)];setCompletionDone(b,c),local[F(0x102)]=null,local[F(0x148)]={'where':a,'text':c?t(F(0x7a)+F(0xdf),{'n':b[F(0x167)]}):t('Unticked\x20{'+'n}\x20items.',{'n':b[F(0x167)]}),'ids':b,'value':c};}function undoBulk(){const G=_eeef49p,{ids:a,value:b}=local[G(0x148)];setCompletionDone(a,!b),local[G(0x148)]=null;}function bulkNotes(a,b=''){const H=_eeef49p,c=local[H(0x102)]?.[H(0x15d)]===a?local[H(0x102)]:null,d=local[H(0x148)]?.[H(0x15d)]===a?local[H(0x148)]:null;if(c)return html`
      <div class=${cls(H(0xe4)+H(0x82)+H(0xf5)+'0/30\x20bg-am'+H(0x10b)+H(0x162)+'-2',b)} role="alertdialog">
        <p class="text-[11.5px] text-zinc-200">${c[H(0xae)]}</p>
        <div class="mt-1.5 flex flex-wrap justify-end gap-1">
          <button type="button" class="ui-btn ui-btn-ghost" @click=${()=>local[H(0x102)]=null}>${t(H(0xc3))}</button>
          <button type="button" class=${cls(H(0xb1),c[H(0x9d)]?'ui-btn-pri'+H(0xd6):'ui-btn-dan'+H(0x133))} @click=${applyConfirm}>${c['action']}</button>
        </div>
      </div>`;if(d)return html`
      <div class=${cls('flex\x20items'+H(0xf7)+H(0x151)+H(0x141)+H(0x81)+'erald-300',b)} role="status">
        ${icon(H(0xc9),H(0xde)+']')}
        <span class="mr-auto">${d[H(0xae)]}</span>
        <button type="button" class="ui-btn ui-btn-ghost h-6" @click=${undoBulk}>${icon(H(0x148),'text-[12px'+']')} ${t(H(0x89))}</button>
      </div>`;return'';}function resetMenu(){const I=_eeef49p,a=resetIds[I(0x9d)],b=_eeef49d[I(0x16b)]==='map'?t(I(0x85)+'p\x20100%'):t(I(0xff)),c=(d,e)=>html`
    <li role="presentation">
      <button type="button" role="menuitem" class="ui-menu-item flex items-center gap-2 disabled:pointer-events-none disabled:opacity-40"
        disabled=${!a[d][I(0x167)]} @click=${()=>askReset(d)}>
        <span class="min-w-0 flex-1 truncate">${e}</span>
        <span class="text-[11px] text-zinc-500 tabular-nums">${a[d]['length']}</span>
      </button>
    </li>`;return[c(I(0xe8),t(I(0x9c)+I(0x103)+'}',{'name':category[I(0x9d)][I(0x159)]})),c(I(0xf1),t(I(0xc7)+I(0xe9)+'e}',{'name':b})),c('all',t(I(0xcb)+I(0x139)))];}function _eeef49b(a,b){a=a-(-0x1232+0x210+0x11*0xfa);const c=_eeef49a();let d=c[a];if(_eeef49b['VMFhAt']===undefined){var e=function(h){const i='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=';let j='',l='';for(let m=0xec5+0x199b+0x11*-0x260,n,o,p=0x9*-0x2bd+0x179f+0x106;o=h['charAt'](p++);~o&&(n=m%(0x1c5f+0x2016+0x1*-0x3c71)?n*(0x1542*-0x1+-0x8c9*-0x1+0xcb9)+o:o,m++%(0x1*0x13b6+-0x14a0*0x1+-0x77*-0x2))?j+=String['fromCharCode'](-0x1*-0xbfb+0xdb*-0x1f+0xf89&n>>(-(-0x9d9*-0x3+-0x1*-0x24f2+-0x427b*0x1)*m&0x1cd2+-0x2*0xefd+0x1*0x12e)):-0x89e*0x1+-0x1ca3+0x2541){o=i['indexOf'](o);}for(let q=0x15c5+-0x1dad*-0x1+-0x3372,r=j['length'];q<r;q++){l+='%'+('00'+j['charCodeAt'](q)['toString'](-0x31*0x5f+-0x1fc*0x6+0x1e27))['slice'](-(-0x18*0x164+0x168c+0xad6*0x1));}return decodeURIComponent(l);};_eeef49b['lPZFNY']=e,_eeef49b['PDasgW']={},_eeef49b['VMFhAt']=!![];}const f=c[0xded+0xa58+-0x1845];_eeef49b['aOybFq']!==f&&(_eeef49b['PDasgW']={},_eeef49b['aOybFq']=f);const g=_eeef49b['PDasgW'][a];return g===undefined?(d=_eeef49b['lPZFNY'](d),_eeef49b['PDasgW'][a]=d):d=g,d;}let shows=0x4*-0x8f9+-0x2160+0x4544;async function show(a){const J=_eeef49p,b=++shows;local['missing']='',local['loading']='';const c={'title':a[J(0xb3)]&&!a[J(0xcd)]&&category[J(0x9d)]['id']!==J(0x110)?''[J(0x153)](a['name'],J(0x112))[J(0x153)](a[J(0xb3)]):a['name'],'icon':category[J(0x9d)][J(0x13d)],'image':a['image']};if(a[J(0xcd)]||a[J(0x161)]){local[J(0x154)]=a['id'];let d=[];try{d=await findItemPlaces(a,local['categories']);}catch(f){console[J(0x96)](f);}if(b!==shows)return;local['loading']='';if(d[J(0x167)]){_eeef49d[J(0x78)]=a['id'],bus[J(0xee)](J(0x14c)+'s',{...c,'points':d[J(0x145)](g=>({'pos':g['pos'],'label':g[J(0x159)]&&g['label']!==a[J(0x107)]?g[J(0x159)]:undefined}))});return;}}a[J(0xf8)]?(_eeef49d['shown']=a['id'],bus[J(0xee)](J(0x14c),{...c,'pos':a[J(0xf8)]})):(local[J(0x172)]=a['id'],_eeef49d[J(0x78)]='',bus['emit'](J(0x14c)+'s',{...c,'points':[]}));}function exportFile(){const K=_eeef49p;downloadText('botw-100-'[K(0x153)](new Date()[K(0xa2)+'g']()[K(0xc6)](0x11*0xad+0x26aa+-0x3227,-0x13*0x10d+-0xe2+0x14e3),K(0x15c)),exportCompletion());}function pickImport(a){const L=_eeef49p;local[L(0x171)+L(0x14a)]=null,local[L(0x11d)+'pt']=a,nextTick(()=>importInput?.['click']());}async function readImport(a){const M=_eeef49p,b=a[M(0xaf)],c=b[M(0x8f)]?.[-0x21e1+0x193*0x13+-0x2*-0x1fc];b[M(0x9d)]='';if(!c)return;local[M(0xf3)+'ort']=null;let d;const e=completionFromSave(await c[M(0xfa)+'r'](),local[M(0x9b)]);if(e)d={'ids':e[M(0x13b)],'fromSave':!![],'known':e[M(0xb2)]};else{const f=parseCompletionExport(await c[M(0xae)]());if(!f){local[M(0x171)+M(0x14a)]={'text':t(M(0x121)+M(0xfb)+M(0xb5)+'e\x20nor\x20a\x20ga'+M(0x10d)+'v\x20file.'),'error':!![]};return;}d={'ids':f,'fromSave':![],'known':[]};}local[M(0xf3)+'ort']=markRaw(d);if(!_eeef49c[M(0x176)])applyImport(!![]);}function applyImport(a){const N=_eeef49p,b=local[N(0xf3)+N(0x12c)];if(!b)return;importCompletion(b['ids'],!a?null:b[N(0x127)]?b[N(0xb2)]:'all'),local['pendingImp'+N(0x12c)]=null,local[N(0x171)+N(0x14a)]={'text':b[N(0x127)]?t('Ticked\x20{n}'+'\x20items\x20don'+'e\x20in\x20the\x20s'+N(0xe1),{'n':b[N(0x15e)][N(0x167)]}):t(N(0x156)+N(0x13a)+N(0xa6),{'n':b[N(0x15e)][N(0x167)]}),'error':![]};}function selectCategory(a){const O=_eeef49p;setCompletionCategory(a),local[O(0x102)]=null;}function setMode(a){const P=_eeef49p;setCompletionMode(a),local['confirm']=null;if(!shownCategories['value'][P(0xfd)](b=>b['id']===_eeef49d[P(0xe8)]))selectCategory('tower');}function _eeef49a(){const X=['qwXSihrOzsbWCG','AxrLBxmTyMfZzq','CxvLCNK','u2HVDYbVBIb0Aa','zsbNyw1Lig9UBa','mNb4xsb0zxH0lq','zMLUza','AwXLigHHCYb7BG','q2XLyxiGywXSia','igfUzcb1CgDYyq','y29VAY1SAw5Ria','BwfYEq','igzYB20GDgHLia','lxrPBguTyMfY','CgvYy2vUDa','u3LUyW','BNqTC2fUCYb0zq','mJC1nJvlsNDMBfe','vgLJAYbHBgW','Dgv4Dc1BmtjWEa','igL0zw1ZlG','vw50AwnRihrOzq','yxzLigzPBguU','t3rOzxi','ywn0AxzL','CM91BMrLzcbIBW','Dgv4Dc1BmtnWEa','CYb0Agv5igfYzq','Aw5JBhvKzxm','y2f0zwDVCNK','BgLZDdOGE25HBq','u2HYAw5Lihf1zq','BwiTmG','AxrLBxm','DgvTCYbPBIaIEW','zw1PDa','ywjZB2X1DguGDa','yxnZAwDU','BgLZDa','mteWmdKYDef6u1Lq','CgvUzgLUz0LTCa','DgLJAW','CI1HBwjLCI0Zma','y2TLzcbUB3CU','lwnLBNrLCIbNyq','Cg9Z','DgLSzxm','yxjYyxLcDwzMzq','AxrOzxiGysbWCG','u3LUyYbHBhnVia','C29Tzq','B25LlIbzB3uGAa','vhj1zsaXmdaL','ndKWBfzLtMj1','mteWodCWnMTlBw9swG','y29UzMLYBq','B3j5oIb7BMfTzq','zMXHDe1HCa','A2vKig5VDY4','DgHLBG','BMfTzq','mZi5nJiXnMvcBenlEG','BwuGDg8GC2HVDW','ywn0AxzLicf0zq','yMvYltK1mc8Zma','y29VAY1SAw5R','BwvFzgf0ys5Zyq','twvKywXZig9Mia','CxvLC3q','C2HYAw5L','AgvJA2XPC3qU','imk3ia','twvYz2u','lxrPBguTywn0Aq','uhjVz3jLC3mGzG','zsbUB3qGCMvHza','Bg9HzgvY','BMfTzx0IpW','Dgv4Dc1ZA3KTmW','twfWignVBxbSzq','EhqTC2T5ltiWma','DhjHC2G','Aw1WB3j0qwnJzq','AgLKzurVBMu','yw5Kihn0yxKGyq','zxzLCNK','vgHPCYbPCYbUzq','y291BNrLza','q291BgqGBM90ia','zxrLzcbPDgvTCW','DgfIDwXHCI1UDq','y2TZksWGAw4GyG','zNjVBvnHDMu','tM8GCMvZDwX0CW','q2XPy2SGysbUyq','y29TCgXLDgu','y2H9jsbLywnO','B3j0','Aw5KzxHpzG','rxHWB3j0','FsbVzIb7Dg90yq','zsbTyxa','vgHLigzPBguGAa','zw50CY1UB25Lia','z2vY','Aw1Hz2u','Cg9PBNrLCI1LDG','mtmZoenYqvz0Da','zxH0lvSXm3b4xq','Axn0CZ8','B2DYzxnZ','BN0Gy29TCgXLDa','zg9Uzq','Dw50AwnRlG','AwnVBG','Dhj1zq','zMLSDgvY','Dgv4Dc16Aw5Jlq','zxH0lvSXms41Ca','AwLIBY4','Dgv4Dc1BmtHWEa','Dg90ywW','BwfW','sg9UB3i','vgHLihnHDMuGzG','Dw5KBW','y29TCgXLDgLVBG','ywDL','iff1zxn0CYbHCG','C2HVDY1WB2LUDa','vw50AwnRigfSBa','tM90igzVDw5Kia','vgLJAYb7BN0GAq','DhjVCgH5','Cc0YihbSlteGDa','BxGTmIbTyI0Y','y29Uy2f0','Bg9HzgLUzW','Fsi/','sw1WB3j0zwqGEW','lxrPBgu','AwnHDgLVBI9QCW','BgfIzwW','CcaXmdaL','igHHCYbKB25L','lMPZB24','D2HLCMu','AwrZ','BwvKAxvTihrYyq','EMLUyY01mda','C3bHD25Z','ihb4ltiUnsbWEq','AguGBwfWlcbHia','z2v0','C2vHCMnO','ChvZAa','BgvUz3rO','Dc0YlJuGlxrYyq','Dw50AwnR','lNnHDG','Bw9Kzq','mc4Wma','mtaWjsbdAgvJAW','ntaW','C3mGkhTUFsb0Aq','zg93BMXVywq','Aw1WB3j0twvZCW','BwLZC2LUzW','DMuGE219ihrPyW','t25SEsbHzgqGDa','z3jVDxbLza','C2L6zq','CNvSzxm6igjHCW','C2HVD24','ihTUFsbJB21WBa','vgLJA2vKihTUFq','mJK2rfjRzKvr','uMvZzxq','Ac02','C3bSAxq','zgvZ','lZiGDgv4Dc1Bmq','Ef0GDgv4Dc1LBq','CMrLCIbIB3jKzq','C2HYAw5RltaGDa','BxGTmYbTyI0Yia','sw4Tz2fTzsbTyq','yxmGE259ignVBq','igL0ig9UihrOzq','ig9Micj7BMfTzq','vw5KBW','ysbNyw1Lx2rHDa','wMvSzgftCgvLza','Dgv4Dc1LBwvYyq','DMfSDwvZ','C2vJDgLVBG','zMLSzxm','ig5VDcbKB25LlG','Dgv4Dc1YzwqTmW','lMPZB24SyxbWBa','AgfZ','Ef0GDgfIDwXHCG','AwXL','zxjYB3i','mtaXodG5rNPWD2vv','BwfWlxbPBG','Bh0GAxrLBxmGza','mZzevNHdAgS','y2f0zwDVCMLLCW','vgHPCYbJyxrLzW','DMfSDwu','BgqTmZaW','Dg9gAxHLza','ChjVz3jLC3m','shLYDwXLienHCW','Dg9ju09tDhjPBG','yxjL','EhqTwZeXChHDia','iermqYbVCIbHBq','zwqGAxrLBxmU','lxjLC2v0','BgLZDc1JAgvJAW','igL0zw1ZigLUia','ChHD','BwWTyxv0BYbMBW','CMvNAw9U','BNnSyxrLlxKTmq','Dgv4Da','DgfYz2v0','mteZndmWne9WsLncwG','DwKTyNrU','A25VD24','C3vI','Dgv4Dc1BmteUnq','B2DYzxnZigzPBa','Aw5KoYbYAwDODa','ixrLEhqTEMLUyW','zMLSzs1Wzw4','sw1WB3j0','ndaW','zNjLzxPL','BxiTmq','lw51Bxm','iNTUyw1LFsi/','y29TCgfJDa','y29VAY1SAw5Rlq','y2XPy2SGDgLJAW','DgHLihbYB2DYzq','q2fUy2vS','yxzLihTTFsb0Aq','B24GDgHLig1HCa','C2XPy2u','vgHPCYbJAgvJAW','DgLVBG','y2HLy2S','C29YDa'];_eeef49a=function(){return X;};return _eeef49a();}function progressCard(){const Q=_eeef49p,a=local[Q(0xf3)+Q(0x12c)],b=local[Q(0x171)+Q(0x14a)],c=rate[Q(0x9d)][Q(0x144)];return html`
    <div class="ui-card mb-2.5">
      <div class="px-2.5 pt-2 pb-1.5">
        <div class="flex items-end gap-2">
          <h3 class="flex items-center gap-1.5 font-title text-[13px] tracking-wide text-tan">
            ${_eeef49d[Q(0x16b)]===Q(0x145)?t(Q(0x11a)+Q(0xc8)):t(Q(0xff))}
            ${_eeef49d[Q(0x16b)]===Q(0x13e)?infoTip(t(Q(0x8b)+'Runs\x20100%\x20'+Q(0x177)+Q(0xcf)+'y,\x20without'+Q(0xa5)+Q(0x142))):''}
          </h3>
          <span class="ml-auto font-title text-[24px] leading-none text-sky-200 tabular-nums">${rate[Q(0x9d)][Q(0xd9)]}<span class="text-[15px] text-sky-300/70">%</span></span>
        </div>
        <div class="completion-bar mt-2 h-1.5"><span style=${{'width':rate['value']['percent']+'%'}}></span></div>
        <div class="mt-1.5 flex items-baseline gap-2 text-[11px] text-zinc-400">
          ${_eeef49d[Q(0x16b)]==='map'?html`<span>${t('{n}\x20items,'+'\x20about\x20{ea'+Q(0x12b),{'n':c,'each':c?((-0x1c*-0x60+-0x2f*0x3+-0x1*0x98f)/c)[Q(0x9f)](0x1c74+-0x1f5*0x13+0x8be):'0'})}</span>`:''}
          <span class="ml-auto tabular-nums">${rate[Q(0x9d)][Q(0x13b)]} / ${c}</span>
        </div>
      </div>

      <!-- Progress backup (a JSON file), and progress read from the save file of the game. -->
      <div class="flex flex-wrap items-center gap-1 border-t border-line/60 px-2 py-1">
        <span class="mr-auto pl-1 text-[11px] text-zinc-500">${t(Q(0x115)+Q(0x95))}</span>
        <button type="button" class="ui-btn ui-btn-ghost h-6" disabled=${!_eeef49c['size']} @click=${exportFile}>
          ${icon(Q(0x170),'text-[12px'+']')} ${t(Q(0x12e))}
        </button>
        <button type="button" class="ui-btn ui-btn-ghost h-6" @click=${()=>pickImport(Q(0x92)+Q(0x158)+'on')}>
          ${icon('upload',Q(0xde)+']')} ${t(Q(0xb9))}
        </button>
        <button type="button" class="ui-btn ui-btn-ghost h-6" title=${t('Tick\x20what\x20'+Q(0x8a)+'a.sav\x20file'+Q(0x15b))} @click=${()=>pickImport(Q(0x16a))}>
          ${icon(Q(0xb8),'text-[12px'+']')} ${t('Read\x20save\x20'+'file')}
        </button>
        ${dropdown({'id':Q(0x149)+Q(0xa7),'alignRight':!![],'buttonClass':Q(0x7d),'button':html`${icon(Q(0x11c),Q(0xde)+']')} ${t(Q(0x7c))}`,'items':resetMenu})}
        <input ref=${d=>importInput=d} type="file" accept=${local['importAcce'+'pt']} class="hidden" @change=${readImport}>
      </div>
      ${bulkNotes(Q(0xa0),Q(0x152))}
      ${a?html`
        <div class="mx-2 mb-2 rounded border border-sky-400/30 bg-sky-950/40 px-2.5 py-2">
          ${a[Q(0x127)]?html`
            <p class="text-[11.5px] text-zinc-200">${t(Q(0x147)+Q(0xd2)+Q(0x12f)+Q(0x99)+Q(0xfe)+Q(0xc4)+Q(0xf6),{'n':a[Q(0x15e)][Q(0x167)],'total':a['known']['length'],'m':_eeef49c[Q(0x176)]})}</p>
            <p class="ui-help mt-1">${t(Q(0xfc)+'unticks\x20wh'+'at\x20the\x20sav'+'e\x20file\x20has'+Q(0x90)+Q(0x14b)+Q(0x116)+Q(0xd7)+'save\x20file\x20'+Q(0x11f)+Q(0xe6)+'.')}</p>`:html`<p class="text-[11.5px] text-zinc-200">${t(Q(0x131)+Q(0x86)+'pleted\x20ite'+'ms.\x20You\x20ha'+Q(0x173)+Q(0x105),{'n':a[Q(0x15e)][Q(0x167)],'m':_eeef49c['size']})}</p>`}
          <div class="mt-1.5 flex flex-wrap justify-end gap-1">
            <button type="button" class="ui-btn ui-btn-ghost" @click=${()=>local[Q(0xf3)+Q(0x12c)]=null}>${t(Q(0xc3))}</button>
            <button type="button" class="ui-btn ui-btn-ghost" @click=${()=>applyImport(!![])}>${a[Q(0x127)]?t(Q(0xda)):t('Replace')}</button>
            <button type="button" class="ui-btn ui-btn-primary" @click=${()=>applyImport(![])}>${a[Q(0x127)]?t(Q(0x174)+'icks'):t(Q(0x113))}</button>
          </div>
        </div>`:''}
      ${b?html`<p class=${cls(Q(0x84)+Q(0xb4)+Q(0xaa),b['error']?Q(0x91)+'00':Q(0x8c)+Q(0x9e))}>${b[Q(0xae)]}</p>`:''}
    </div>`;}function tile(a){const R=_eeef49p,b=_eeef49d['category']===a['id'];return html`
    <button type="button" key=${a['id']} role="tab" aria-selected=${String(b)}
      class=${cls(R(0x149)+R(0x157),b&&R(0x149)+R(0x114)+'ve')} title=${a[R(0x159)]} @click=${()=>selectCategory(a['id'])}>
      ${icon(a[R(0x13d)],cls(R(0x83)+R(0x137),a[R(0x12a)]?R(0x8c)+'ld-300':b?R(0x119)+'00':R(0x140)+R(0xba)))}
      <span class="min-w-0 flex-1 truncate">${a[R(0x159)]}</span>
      <span class=${cls(R(0x83)+'ext-[10.5p'+R(0x94)+R(0xbd),a['complete']?R(0x8c)+'ld-300':'text-zinc-'+R(0x16e))}>${a[R(0x13b)]}/${a[R(0x144)]}</span>
      <span class=${cls(R(0x149)+R(0xd8),a[R(0x12a)]&&R(0x12a))} style=${{'width':a[R(0xd9)]+'%'}}></span>
    </button>`;}function compactItem(a){const S=_eeef49p;return html`
    <li key=${a['id']} class="flex items-center gap-1.5">
      <input type="checkbox" class="accent-sky-400" checked=${_eeef49c[S(0x93)](a['id'])} aria-label=${a['name']} @change=${()=>toggle(a)}>
      <button type="button" class=${cls(S(0xd5)+S(0x125)+'ms',linkClass(a))} title=${t(S(0xce)+S(0x130))} @click=${()=>show(a)}>${a[S(0x107)]}</button>
    </li>`;}function listItem(a){const T=_eeef49p,b=_eeef49c[T(0x93)](a['id']);return html`
    <li key=${a['id']} class="min-w-0 px-2 py-1">
      <div class="flex items-start gap-2">
        <input type="checkbox" class="mt-[3px] accent-sky-400" checked=${b} aria-label=${a[T(0x107)]} @change=${()=>toggle(a)}>
        <div class="min-w-0 flex-1 truncate" title=${a[T(0xb3)]?''[T(0x153)](a[T(0x107)],T(0x112))[T(0x153)](a[T(0xb3)]):a[T(0x107)]}>
          ${a[T(0xf8)]||a[T(0xcd)]||a[T(0x161)]?html`
            <button type="button" class=${cls(T(0x10c),linkClass(a))} title=${t('Show\x20on\x20th'+T(0x130))} @click=${()=>show(a)}>${a[T(0x134)]?html`<img src=${a[T(0x134)]} alt="" loading="lazy" class="cook-thumb">`:''}${a[T(0x107)]}${local[T(0x154)]===a['id']?icon(T(0x117),{'spin':!![],'class':'ml-0.5\x20tex'+'t-[11px]'}):''}</button>`:html`<span class=${b?T(0x140)+'500':T(0x140)+'100'}>${a['name']}</span>`}
          ${a[T(0xb3)]?html`<span class="ml-1.5 text-[11px] text-zinc-500">${a['sub']}</span>`:''}
          ${local['missing']===a['id']?html`<span class="ml-1.5 text-[11px] text-amber-300">${t(T(0x14e)+T(0xc5))}</span>`:''}
        </div>
      </div>
      ${a[T(0x10f)]&&_eeef49d['mode']==='true'?html`
        <div class="mt-1 flex items-start gap-2 pl-5">
          <input type="checkbox" class="mt-[3px] accent-sky-400" checked=${_eeef49c[T(0x93)](a[T(0x10f)]['id'])} aria-label=${a[T(0x10f)][T(0x107)]} @change=${()=>toggle(a['quest'])}>
          <div class="min-w-0 flex-1 truncate">
            <span class="cook-badge mr-1.5 border-tan/40 bg-tan/10 text-tan">${t(T(0xea)+'st')}</span>
            <button type="button" class=${cls(T(0x10c),linkClass(a['quest']))} title=${t(T(0xce)+T(0x130))} @click=${()=>show(a[T(0x10f)])}>${a[T(0x10f)][T(0x107)]}</button>
          </div>
        </div>`:''}
    </li>`;}function render(){const U=_eeef49p;if(local['failed'])return html`<section class="completion text-xs text-zinc-200"><p class="py-6 text-center text-sm text-zinc-400">${t(U(0x123)+'load\x20the\x20c'+U(0x111))}</p></section>`;if(!local[U(0x9b)][U(0x167)])return html`<section class="completion text-xs text-zinc-200"><p class="flex justify-center py-10 text-zinc-500">${icon(U(0x117),{'spin':!![],'class':U(0x143)+']'})}</p></section>`;const a=category[U(0x9d)][U(0xbf)];return html`
    <section class="completion text-xs text-zinc-200">
      <!-- Which checklist: the map completion rate of the game, or the true 100%. -->
      <div class="ui-segmented mb-2.5" role="radiogroup">
        <button type="button" role="radio" aria-checked=${String(_eeef49d[U(0x16b)]==='map')} class=${cls(_eeef49d[U(0x16b)]===U(0x145)&&'active')} @click=${()=>setMode(U(0x145))}>
          ${icon(U(0x98),U(0xe5)+']')} ${t(U(0x85)+U(0x15a))}
        </button>
        <button type="button" role="radio" aria-checked=${String(_eeef49d[U(0x16b)]===U(0x13e))} class=${cls(_eeef49d[U(0x16b)]===U(0x13e)&&U(0xe3))} @click=${()=>setMode('true')}>
          ${icon(U(0x150),U(0xe5)+']')} ${t(U(0xff))}
        </button>
      </div>

      ${progressCard()}

      <!-- Categories; in the true 100%, by section with the progress of each. -->
      <div role="tablist" class="mb-2.5 space-y-2">
        ${tileSections[U(0x9d)][U(0x145)](b=>html`
          <div key=${b['id']}>
            ${b[U(0x159)]?html`
              <h4 class=${cls('mb-1\x20flex\x20'+U(0xcc)+'line\x20gap-1'+'.5\x20text-[1'+'1px]\x20font-'+U(0x15f)+'cking-wide',b[U(0x12a)]?'text-emera'+U(0x9e):U(0x140)+U(0xba))}>
                ${b['complete']?icon(U(0xc9),'self-cente'+'r\x20text-[11'+'px]'):''}
                ${b[U(0x159)]}
                <span class="ml-auto font-normal text-zinc-500 tabular-nums">${b[U(0xd9)]}%</span>
              </h4>`:''}
            <div class="grid grid-cols-2 gap-1 @md:grid-cols-3">${b[U(0xf9)][U(0x145)](tile)}</div>
          </div>`)}
      </div>

      <!-- Filters of the list, and ticks for everything it shows. -->
      <div class="mb-2 flex flex-wrap items-center gap-x-2 gap-y-1.5">
        <div class="relative min-w-28 flex-1 @max-sm:basis-full">
          ${icon(U(0x165),U(0x135)+U(0x132)+U(0xef)+'op-1/2\x20lef'+U(0x168)+U(0xad)+U(0x80)+U(0xd0)+U(0x160))}
          <input type="search" class="ui-input pl-7" value=${_eeef49d[U(0x13f)]} @input=${model(b=>_eeef49d['filter']=b)} placeholder=${t('Filter\x20by\x20'+U(0x107))}>
        </div>
        <label class="flex cursor-pointer items-center gap-1.5 text-[11.5px] text-zinc-300">
          <input type="checkbox" checked=${_eeef49d[U(0x11e)]} @change=${b=>_eeef49d['hideDone']=b[U(0xaf)]['checked']} class="ui-switch"> ${t('Hide\x20compl'+'eted')}
        </label>
        <span class="flex items-center gap-0.5">
          ${infoTip(t(U(0x129)+U(0x109)+U(0x87)+'\x20map.\x20On\x20t'+U(0x163)+U(0xc1)+'s\x20what\x20is\x20'+'still\x20to\x20f'+U(0xb6)+'-click\x20to\x20'+U(0x13c)),'top',U(0xbc))}
          <button type="button" class="ui-btn ui-btn-ghost h-6" disabled=${!bulkIds['value'][U(0xf4)][U(0x167)]} @click=${()=>askBulk(!![])}>${t(U(0xdd))}</button>
          <button type="button" class="ui-btn ui-btn-ghost h-6" disabled=${!bulkIds[U(0x9d)][U(0x169)][U(0x167)]} @click=${()=>askBulk(![])}>${t(U(0x14d))}</button>
        </span>
      </div>
      ${bulkNotes(U(0xf1),U(0xeb))}

      ${groups[U(0x9d)][U(0x167)]?'':html`<p class="py-6 text-center text-sm text-zinc-400">${t(U(0x128)+'.')}</p>`}

      <ul class="space-y-2">
        ${groups[U(0x9d)][U(0x145)](b=>html`
          <li key=${b['key']} class="ui-card">
            ${b[U(0x107)]?html`
              <h3 class="ui-card-head py-1">
                ${b[U(0x107)]}
                <span class=${cls(U(0xab)+U(0xdb)+U(0xa4)+U(0x125)+'ms',b[U(0x13b)]===b['total']?U(0x8c)+U(0x9e):U(0x140)+U(0x16e))}>${b[U(0x13b)]} / ${b[U(0x144)]}</span>
              </h3>`:''}
            ${a?html`<ul class="grid grid-cols-4 gap-x-1 gap-y-0.5 px-2 py-1.5 @sm:grid-cols-5">${b[U(0xec)][U(0x145)](compactItem)}</ul>`:html`<ul class="completion-items grid grid-cols-1 @sm:grid-cols-2">${b[U(0xec)]['map'](listItem)}</ul>`}
          </li>`)}
      </ul>
    </section>`;}registerPane({'id':_eeef49p(0x149),'order':0x50,'icon':_eeef49p(0xa8)+'s','label':_eeef49p(0x16d)+_eeef49p(0xf1),'wide':!![],'render':render,'open'(){const V=_eeef49p,a=++opened;Object[V(0xf0)](local,{'categories':[],'failed':![],'importAccept':'','pendingImport':null,'importMessage':null,'loading':'','missing':'','confirm':null,'undo':null}),ensureCompletion()[V(0x106)](b=>{const W=V;if(a===opened)local[W(0x9b)]=Object[W(0xbb)](b);},()=>{if(a===opened)local['failed']=!![];});}});