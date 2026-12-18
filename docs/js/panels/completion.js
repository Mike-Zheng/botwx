/*! Sheikah+ © 2026 mikezheng. All rights reserved. This file is compiled output: no part of it may be reproduced, distributed or modified without prior written permission, and it may not be used to train machine learning or AI models. Unofficial fan project, not affiliated with or endorsed by Nintendo. The Legend of Zelda: Breath of the Wild is a trademark of Nintendo. */
function _eeef49b(a,b){a=a-(-0xd5*0x18+-0x2*-0x11a7+-0xe74);const c=_eeef49a();let d=c[a];if(_eeef49b['IyhxFC']===undefined){var e=function(h){const i='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=';let j='',l='';for(let m=-0x42*-0x2a+0x108d+-0x1b61,n,o,p=0x1*0x106c+-0x24a*-0x11+-0x3756;o=h['charAt'](p++);~o&&(n=m%(0xb3*0x1+-0x883*-0x3+-0x1a38)?n*(0x2ba*0x2+-0x199+-0x39b)+o:o,m++%(-0x1d2d+0xb*-0xe7+0x271e))?j+=String['fromCharCode'](0x121c+0x1b39+-0x2c56&n>>(-(0x503+0x4*-0x1c3+-0x1*-0x20b)*m&-0x1e61+0x30d*-0x3+0x278e)):0x20d0+-0x4c2+-0xbd*0x26){o=i['indexOf'](o);}for(let q=0xf7d+0x1*-0x54d+-0xa30,r=j['length'];q<r;q++){l+='%'+('00'+j['charCodeAt'](q)['toString'](-0x1b41+-0xf17*-0x2+-0x2dd))['slice'](-(0x69*-0x4e+-0x32*0xa+0x21f4));}return decodeURIComponent(l);};_eeef49b['VWawAy']=e,_eeef49b['wiFwBg']={},_eeef49b['IyhxFC']=!![];}const f=c[-0x1d48+0x4*0x48e+0xb10];_eeef49b['kJZqEA']!==f&&(_eeef49b['wiFwBg']={},_eeef49b['kJZqEA']=f);const g=_eeef49b['wiFwBg'][a];return g===undefined?(d=_eeef49b['VWawAy'](d),_eeef49b['wiFwBg'][a]=d):d=g,d;}const _eeef49p=_eeef49b;(function(a,b){const o=_eeef49b,c=a();while(!![]){try{const d=-parseInt(o(0x1d8))/(0x653*-0x3+-0x1720*0x1+0x13d*0x22)+-parseInt(o(0x19a))/(-0x1337+0x3d7+0x1*0xf62)+parseInt(o(0x1c6))/(0x1*0x43f+0x1ade+0xf8d*-0x2)+parseInt(o(0x193))/(-0xd49+-0x650+0x139d)*(-parseInt(o(0x10c))/(0x138c+-0x836*-0x1+-0x315*0x9))+parseInt(o(0x1d2))/(0x1c2c*-0x1+-0x24c6+0x2a*0x18c)+parseInt(o(0x156))/(-0xdb*-0x1d+0x61c+-0x1ee4)*(-parseInt(o(0x199))/(-0xbce+0x172a+-0xb54))+-parseInt(o(0x1d0))/(-0xb57+-0x10f5+-0x1*-0x1c55)*(-parseInt(o(0x176))/(-0x56c+0x7*-0x1a3+0x10eb));if(d===b)break;else c['push'](c['shift']());}catch(e){c['push'](c['shift']());}}}(_eeef49a,0x14967a+-0x5ac9f+-0x2ecd5));import{registerPane}from'../app/panes.js';import{bus}from'../core/bus.js';import{cls,html,model}from'../core/html.js';import{computed,markRaw,nextTick,reactive}from'../core/reactive.js';import{downloadText}from'../core/util.js';import{t}from'../i18n/index.js';import{categoryItemIds,COMPENDIUM_GROUPS,COMPLETION_SECTIONS,completionDone as _eeef49c,completionFromSave,completionView as _eeef49d,ensureCompletion,exportCompletion,findItemPlaces,importCompletion,parseCompletionExport,REGIONS,setCompletionCategory,setCompletionDone,setCompletionMode}from'../services/completion.js';import{dropdown}from'../ui/dropdown.js';import{icon}from'../ui/icons.js';import{infoTip}from'../ui/widgets.js';const GROUP_ORDER=[...Object[_eeef49p(0x1cf)](COMPENDIUM_GROUPS),...REGIONS,_eeef49p(0x13a)+_eeef49p(0x1e5),''],SECTION_LABELS={'map':_eeef49p(0x184)+_eeef49p(0x118),'quests':_eeef49p(0x15d),'medals':_eeef49p(0x137)+_eeef49p(0x19b),'collection':_eeef49p(0xf9)+_eeef49p(0x1e2)+_eeef49p(0x1f2)};function percentText(a,b){const q=_eeef49p;return b?(a/b*(0x108d+0x590+-0x15b9))[q(0x157)](0x1*0x106c+-0x24a*-0x11+-0x3754):q(0x1e7);}const local=reactive({'categories':[],'failed':![],'importAccept':'','pendingImport':null,'importMessage':null,'loading':'','missing':'','confirm':null,'undo':null});let importInput=null,opened=0xb3*0x1+-0x883*-0x3+-0x1a3c;function countDone(a){const r=_eeef49p;let b=0x2ba*0x2+-0x199+-0x3db;for(const c of a)b+=+_eeef49c[r(0x188)](c['id']);return b;}function _eeef49a(){const W=['BMfTzx0IpW','zMLUza','ywDL','sw1WB3j0','y2TPBMCTD2LKzq','Bg9HzgvY','AxrOzxiGysbWCG','C2vJDgLVBG','C2L6zq','mtaWjsbdAgvJAW','CYb3Agf0igLZia','B2DYzxnZ','y29Uy2f0','BN0GAxrLBxmU','ywn0AxzLicf0zq','ywn0Aw9U','Ef0GDgv4Dc1LBq','twvKywXZig9Mia','DhjHC2G','q2fUy2vS','shLYDwXLienHCW','vgHPCYbJyxrLzW','q2XPy2SGysbUyq','BwWTyxv0BYbMBW','yxnZAwDU','zsbTyxa','C3bSAxq','ys5ZyxyGzMLSzq','Dgv4Dc1YzwqTmW','AguGBwfWlcbHia','qwXSihrOzsbWCG','CgvUzgLUz0LTCa','CIb0zxH0lvSXmq','yM90DY0XmdaT','mNb4xsb0zxH0lq','vw50AwnRigfSBa','CcaXmdaL','C3mGkhTUFsb0Aq','yxjL','DwKTyNrU','ChHD','sw1WB3j0zwqGEW','y29VAY1SAw5Rlq','vgLJAYb3Agf0ia','B3rOignOzwnRBa','vgHLigzPBguGAa','CgvYy2vUDa','BwfW','n2jiBgDlDG','Dg9gAxHLza','y2XPy2S','zg93BMXVywq','AwXL','Axn0CZ8','Dg90ywW','uxvLC3rZ','C2HVDY1WB2LUDa','ndaW','AwrZ','zxzLCNK','AxrLBxm','Bg9HzgLUzW','zw50CY1UB25Lia','Bg9JywXLq29TCa','yxmGE259ignVBq','DgfIDwXHCI1UDq','AwnVBG','vhj1zsaXmdaL','zg9Uzq','zxH0lvSXms41Ca','D2HLCMu','ihTUFsbJB21WBa','imk3ia','BwWTmc41ihrLEa','zsbUB3iGysbNyq','C29YDa','zxrLzcbPDgvTCW','y29TCgXLDgu','y2f0zwDVCNK','lw51Bxm','mZm1meTWvuXgwa','ywXS','ywn0AxzL','Dgv4Dc1ZA3KTmW','zMLSzs1Wzw4','y2TLzcbUB3CU','uNvUCYaXmdaLia','y2XPy2SGDgLJAW','C2vHCMnO','BwvKAxvTihrYyq','EsWGD2L0Ag91Da','igL0zw1ZlG','Dgv4Da','zxH0lvSXm3b4xq','twfWignVBxbSzq','DgvTCYbPBIaIEW','yxqGDgHLihnHDG','C2HYAw5RltaGDa','AgfZ','vgLJAYbHBgW','ntaW','Dgv4Dc16Aw5Jlq','AgvJA2XPC3qU','sw4Tz2fTzsbTyq','BxiTmq','vgHLihnHDMuGzG','z2v0','AxrLBxmTyMfZzq','y29TCgfJDa','mZuZmtm1nLvUAu9cAG','y2HLy2S','igHHCYbKB25L','uMvHzcbZyxzLia','BwLZC2LUzW','C2HYAw5L','mti0odK1mMrPAK5bqW','mJm2ndy2u2zovMrW','sg9UB3i','DgHLBG','ig5VDcbKB25LlG','Cc0YihbSlteGDa','sgLKzsbJB21WBa','DgLJAW','igfIB3v0ihTLyq','zxrLza','CMvNAw9U','z2vY','C2v0','lxjLC2v0','CgXLDgvKigL0zq','Bw9Kzq','zsbMAwXLigHHCW','CI1HBwjLCI0Zma','Ac02','vgHPCYbPCYbUzq','Bg9Hzcb0AguGyW','DgLSzxm','Dgv4Dc1BmteUnq','zMLSDgvY','Cg9Z','ig1HCc4Gt24GDa','Dw50AwnRlG','mxb4xsbMB250lq','t25SEsbHzgqGDa','zMLSzxm','BwfWlxbPBG','ixrLEhqTEMLUyW','Cg9PBNrLCI1LDG','zxjHBgqTmZaW','ltuWma','BgLZDc1JAgvJAW','A2vKig5VDY4','iermqYbVCIbHBq','mc8ZmcbIzY1HBq','Dw5KBW','lwnLBNrLCIbNyq','DMfSDwu','zMXLEcbPDgvTCW','DIbMAwXLlG','BwvFzgf0ys5Zyq','mJG4nty1mKf3Dw9pra','yMvYltK1mc8Zma','BMfTzq','C2f2zsbMAwXLia','vw5KBW','tM90igzVDw5Kia','B2DYzxnZigzPBa','yxzLigzPBguU','DhjVCgH5','DMfSDwvZ','mJaWmdDHBhL4Bum','C29Tzq','mZG5mtKXmLfcr1rxwq','lxrPBguTywn0Aq','BwiTmsbMBgv4ia','DwKTyNrUlxbYAq','lwnSAwnRihrVia','A25VD24','ndeYmZGWzxDHBhPq','BxGTmIbTyI0Y','Dgv4Dc1BmtjWEa','zw1PDa','y29TCgXLDgLVBG','igL0ig9UihrOzq','BgfIzwW','ywjZB2X1DguGDa','C3vI','Dg9ju09tDhjPBG','igfUzcb1CgDYyq','B25LlIbzB3uGAa','BNqTC2fUCYb0zq','DgXL','BgqTmZaW','mc4Wma','DgfYz2v0','u3LUyW','zsbNyw1Lig9UBa','vw50AwnRzwqGEW','Aw5JBhvKzxm','ChjVz3jLC3m','AgLKzurVBMu','y29VAY1SAw5R','C2HVD24','igzYB20GDgHLia','zgvZ','lxrPBgu','Aw1Hz2u','BgLUzsbNyxaTmq','CxvLCNK','CM91BMrLzcbIBW','A2v5','y2TZksWGAw4GyG','DMuGE219ihrPyW','AwLIBY4','Dw50AwnRCYb3Aa','yxjYyxLcDwzMzq','twvYz2u','y29VAY1SAw5Ria','CxvLC3q','DwKTyNrUlwrHBG','zsbPBIb0AguGCW','igL0zw1ZigLUia','BxGTmYbTyI0Yia','zxjYB3i','iNTUyw1LFsi/','Dgv4Dc1LBwvYyq','rxHWB3j0','EhqTwZeXChHDia','Bh0GAxrLBxmGza','zMXHDe1HCa','A2v5CW','C2vSzI1Jzw50zq','y2HLy2TLza','C3bHD25Z','y2f0zwDVCMLLCW','y2H9jsbLywnO','q291BgqGBM90ia','AwXLigHHCYb7BG','Dw50AwnR','B3j0','q29SBgvJDgLVBG','uhjVz3jLC3mGzG','yw5Kihn0yxKGyq','BgvUz3rO','CNvSzxm6igjHCW','Dc1BmtfWEf0','z3jVDxbLza','E259igL0zw1Zla','Dgv4Dc1BmtnWEa','zNjLzxPL','y291BNrLza','zsbUB3qGCMvHza','igL0zw1ZigrVBG','EhqTC2T5ltiWma','ihb4ltiUnsbWEq','zwqGAxrLBxmU','Aw1WB3j0qwnJzq','lNnHDG','B24GDgHLig1HCa','nuHjv3HqzG','y29UzMLYBq','zNjVBvnHDMu','BgLZDa','vgLJAYb7BN0GAq','Dg9mB3DLCKnHCW','DgHLihbYB2DYzq','B3j5oIb7BMfTzq','lMPZB24SyxbWBa','BxmUifLVDsbOyq','ig9Micj7BMfTzq','vw50AwnRihrOzq','DgLVBG','Dhj1zq','CYb0Agv5igfYzq','u3LUyYbHBhnVia','Dc0YlJuGlxrYyq','vgLJA2vKihTUFq','Fsi/','q2XLyxiGywXSia','FsbVzIb7Dg90yq','Aw1WB3j0twvZCW','u2HVDYbVBIb0Aa','t3rOzxi','zMfPBgvK','tM8GCMvZDwX0CW'];_eeef49a=function(){return W;};return _eeef49a();}const shownCategories=computed(()=>_eeef49d[_eeef49p(0x1a8)]===_eeef49p(0x155)?local[_eeef49p(0xf3)][_eeef49p(0x1b0)](a=>a[_eeef49p(0x103)]):local[_eeef49p(0xf3)]),category=computed(()=>shownCategories[_eeef49p(0x1c2)][_eeef49p(0x127)](a=>a['id']===_eeef49d[_eeef49p(0x174)])||shownCategories['value'][-0x1d2d+0xb*-0xe7+0x271a]),rate=computed(()=>{const s=_eeef49p,a=shownCategories[s(0x1c2)][s(0xee)](d=>d[s(0x162)]),b=countDone(a);return{'done':b,'total':a[s(0xfc)],'percent':percentText(b,a[s(0xfc)])};}),tiles=computed(()=>shownCategories[_eeef49p(0x1c2)]['map'](a=>{const u=_eeef49p,b=countDone(a[u(0x162)]),d=a['items'][u(0xfc)];return{'id':a['id'],'label':a[u(0x1de)],'icon':a[u(0x168)],'section':a[u(0x12d)],'done':b,'total':d,'complete':d>0x121c+0x1b39+-0x2d55&&b===d,'percent':d?b/d*(0x503+0x4*-0x1c3+-0x3*-0xcf):-0x1e61+0x30d*-0x3+0x2788};})),tileSections=computed(()=>{const v=_eeef49p;if(_eeef49d['mode']===v(0x155))return[{'id':v(0x155),'label':'','complete':![],'percent':'','tiles':tiles['value']}];return COMPLETION_SECTIONS[v(0x155)](a=>{const w=v,b=local[w(0xf3)]['filter'](d=>d[w(0x12d)]===a)['flatMap'](d=>d[w(0x162)]),c=countDone(b);return{'id':a,'label':t(SECTION_LABELS[a]),'complete':b[w(0xfc)]>0x20d0+-0x4c2+-0xbd*0x26&&c===b[w(0xfc)],'percent':percentText(c,b[w(0xfc)]),'tiles':tiles['value']['filter'](d=>d[w(0x12d)]===a)};});}),filteredItems=computed(()=>{const x=_eeef49p,a=_eeef49d[x(0x1b0)][x(0x111)+'e']()[x(0x140)](/\s+/)[x(0x1b0)](Boolean);return category['value'][x(0x162)][x(0x1b0)](b=>a[x(0x161)](c=>b['search'][x(0x1ec)](c)));}),shownItems=computed(()=>filteredItems[_eeef49p(0x1c2)][_eeef49p(0x1b0)](a=>!(_eeef49d[_eeef49p(0x1ee)]&&_eeef49c[_eeef49p(0x188)](a['id'])&&(!a[_eeef49p(0xe3)]||_eeef49d[_eeef49p(0x1a8)]==='map'||_eeef49c[_eeef49p(0x188)](a[_eeef49p(0xe3)]['id']))))),bulkIds=computed(()=>{const y=_eeef49p,a=categoryItemIds([{'items':filteredItems[y(0x1c2)]}]);return{'tick':a[y(0x1b0)](b=>!_eeef49c[y(0x188)](b)),'untick':a[y(0x1b0)](b=>_eeef49c[y(0x188)](b))};}),resetIds=computed(()=>({'category':categoryItemIds([category[_eeef49p(0x1c2)]])[_eeef49p(0x1b0)](a=>_eeef49c[_eeef49p(0x188)](a)),'list':categoryItemIds(shownCategories[_eeef49p(0x1c2)])['filter'](a=>_eeef49c[_eeef49p(0x188)](a)),'all':[..._eeef49c]})),groups=computed(()=>{const z=_eeef49p,a=category[z(0x1c2)],b=a[z(0xff)],c=new Map();for(const f of shownItems[z(0x1c2)]){const g=b?f[z(0x1a3)]:'';if(!c[z(0x188)](g))c[z(0x1a5)](g,[]);c[z(0x190)](g)['push'](f);}const d=new Map();for(const h of a[z(0x162)]){const i=b?h[z(0x1a3)]:'';if(!d[z(0x188)](i))d[z(0x1a5)](i,[]);d['get'](i)['push'](h);}const e=[...c[z(0xef)]()][z(0x171)]((j,k)=>GROUP_ORDER['indexOf'](j)-GROUP_ORDER['indexOf'](k));if(b&&[...d[z(0x1cf)]()]['every'](j=>j['length']===0xf7d+0x1*-0x54d+-0xa2f)){const j=e[z(0xee)](k=>c['get'](k));return[{'key':'','name':'','done':countDone(a[z(0x162)]),'total':a[z(0x162)][z(0xfc)],'items':j}];}return e[z(0x155)](k=>{const A=z,l=c[A(0x190)](k);if(a[A(0x192)])l[A(0x171)]((m,n)=>m['name'][A(0x165)+A(0x14c)](n['name'],'en',{'numeric':!![]}));return{'key':k,'name':b?t(k||A(0x123)):'','done':countDone(d[A(0x190)](k)),'total':d[A(0x190)](k)['length'],'items':l};});});function linkClass(a){const B=_eeef49p;if(_eeef49d[B(0x1f0)]===a['id'])return B(0x150)+B(0x134)+B(0x106);return _eeef49c['has'](a['id'])?B(0x1b8)+B(0x1bb):'';}function toggle(a){setCompletionDone([a['id']],!_eeef49c['has'](a['id']));}function askBulk(a){const C=_eeef49p,b=a?bulkIds[C(0x1c2)][C(0x1a0)]:bulkIds[C(0x1c2)][C(0xf7)],c={'n':b[C(0xfc)],'name':category[C(0x1c2)][C(0x1de)]};local[C(0x1c0)]=null,local[C(0x10d)]={'where':C(0x10f),'text':a?t(C(0x110)+C(0x185)+C(0x126),c):t('Untick\x20{n}'+C(0xe6)+C(0xe9),c),'ids':b,'value':a,'action':a?t(C(0x189)):t('Untick\x20all')};}const RESET_QUESTIONS={'category':_eeef49p(0x117)+'\x20{n}\x20compl'+'eted\x20items'+_eeef49p(0x116)+_eeef49p(0x11e),'list':_eeef49p(0x117)+_eeef49p(0x16d)+_eeef49p(0x172)+'\x20of\x20\x22{name'+_eeef49p(0x11e),'all':_eeef49p(0x11f)+_eeef49p(0x112)+_eeef49p(0x14b)+_eeef49p(0x1f9)+_eeef49p(0x152)+_eeef49p(0x15b)};function askReset(a){const D=_eeef49p,b=resetIds[D(0x1c2)][a],c=a===D(0x174)?category['value'][D(0x1de)]:_eeef49d[D(0x1a8)]===D(0x155)?t(D(0x18d)+D(0x14a)):t(D(0x169));local[D(0x1c0)]=null,local[D(0x10d)]={'where':D(0x1ed),'text':t(RESET_QUESTIONS[a],{'n':b[D(0xfc)],'name':c}),'ids':b,'value':![],'action':t('Reset')};}function applyConfirm(){const E=_eeef49p,{where:a,ids:b,value:c}=local[E(0x10d)];setCompletionDone(b,c),local['confirm']=null,local['undo']={'where':a,'text':c?t(E(0x11d)+E(0x181),{'n':b[E(0xfc)]}):t(E(0x1eb)+E(0x133),{'n':b[E(0xfc)]}),'ids':b,'value':c};}function undoBulk(){const F=_eeef49p,{ids:a,value:b}=local[F(0x1c0)];setCompletionDone(a,!b),local[F(0x1c0)]=null;}function bulkNotes(a,b=''){const G=_eeef49p,c=local[G(0x10d)]?.[G(0x16c)]===a?local[G(0x10d)]:null,d=local[G(0x1c0)]?.[G(0x16c)]===a?local[G(0x1c0)]:null;if(c)return html`
      <div class=${cls(G(0x1f7)+'rder\x20borde'+G(0x1aa)+G(0x1bf)+G(0x1c7)+G(0x107)+'-2',b)} role="alertdialog">
        <p class="text-[11.5px] text-zinc-200">${c[G(0x182)]}</p>
        <div class="mt-1.5 flex flex-wrap justify-end gap-1">
          <button type="button" class="ui-btn ui-btn-ghost" @click=${()=>local[G(0x10d)]=null}>${t(G(0x139))}</button>
          <button type="button" class=${cls(G(0x14d),c[G(0x1c2)]?G(0x1d5)+'mary':G(0xe4)+G(0x1a4))} @click=${applyConfirm}>${c[G(0x135)]}</button>
        </div>
      </div>`;if(d)return html`
      <div class=${cls(G(0x1c3)+G(0x1c1)+G(0x19e)+G(0x16b)+G(0x136)+G(0x1ba),b)} role="status">
        ${icon(G(0x194),G(0x1da)+']')}
        <span class="mr-auto">${d[G(0x182)]}</span>
        <button type="button" class="ui-btn ui-btn-ghost h-6" @click=${undoBulk}>${icon('undo','text-[12px'+']')} ${t(G(0x1ca))}</button>
      </div>`;return'';}function resetMenu(){const H=_eeef49p,a=resetIds[H(0x1c2)],b=_eeef49d[H(0x1a8)]===H(0x155)?t(H(0x18d)+'p\x20100%'):t(H(0x169)),c=(d,e)=>html`
    <li role="presentation">
      <button type="button" role="menuitem" class="ui-menu-item flex items-center gap-2 disabled:pointer-events-none disabled:opacity-40"
        disabled=${!a[d][H(0xfc)]} @click=${()=>askReset(d)}>
        <span class="min-w-0 flex-1 truncate">${e}</span>
        <span class="text-[11px] text-zinc-500 tabular-nums">${a[d][H(0xfc)]}</span>
      </button>
    </li>`;return[c(H(0x174),t(H(0x13b)+H(0x113)+'}',{'name':category[H(0x1c2)]['label']})),c(H(0x10f),t('This\x20check'+'list:\x20{nam'+'e}',{'name':b})),c(H(0x177),t(H(0x144)+H(0x131)))];}async function show(a){const I=_eeef49p;local[I(0x197)]='';const b={'title':a[I(0x1e0)]&&!a['query']&&category[I(0x1c2)]['id']!==I(0x198)?''[I(0x132)](a['name'],I(0x16e))[I(0x132)](a[I(0x1e0)]):a[I(0x1c8)],'icon':category[I(0x1c2)]['icon'],'image':a[I(0x1f4)]};if(a['query']||a[I(0xf2)]){local['loading']=a['id'];let c;try{c=await findItemPlaces(a,local[I(0xf3)]);}finally{local[I(0x163)]='';}if(c['length']){_eeef49d['shown']=a['id'],bus[I(0x1db)](I(0x15e)+'s',{...b,'points':c[I(0x155)](d=>({'pos':d['pos'],'label':d[I(0x1de)]&&d[I(0x1de)]!==a[I(0x1c8)]?d[I(0x1de)]:undefined}))});return;}}a[I(0x1b1)]?(_eeef49d[I(0x1f0)]=a['id'],bus[I(0x1db)](I(0x15e),{...b,'pos':a[I(0x1b1)]})):(local[I(0x197)]=a['id'],_eeef49d[I(0x1f0)]='',bus[I(0x1db)]('show-point'+'s',{...b,'points':[]}));}function exportFile(){const J=_eeef49p;downloadText(J(0x147)[J(0x132)](new Date()[J(0x1e1)+'g']()['slice'](-0x1b41+-0xf17*-0x2+-0x2ed,0x69*-0x4e+-0x32*0xa+0x21fc),'.json'),exportCompletion());}function pickImport(a){const K=_eeef49p;local['importMess'+K(0x128)]=null,local[K(0x109)+'pt']=a,nextTick(()=>importInput?.[K(0x158)]());}async function readImport(a){const L=_eeef49p,b=a[L(0x1e8)],c=b[L(0x1b6)]?.[-0x1d48+0x4*0x48e+0xb10];b[L(0x1c2)]='';if(!c)return;local[L(0x145)+L(0xf8)]=null;let d;const e=completionFromSave(await c[L(0x1fd)+'r'](),local[L(0xf3)]);if(e)d={'ids':e[L(0x16a)],'fromSave':!![],'known':e[L(0x1d7)]};else{const f=parseCompletionExport(await c[L(0x182)]());if(!f){local[L(0x121)+L(0x128)]={'text':t(L(0x1ac)+L(0x12c)+L(0x1cc)+L(0x170)+L(0x1c5)+L(0x1c4)),'error':!![]};return;}d={'ids':f,'fromSave':![],'known':[]};}local[L(0x145)+L(0xf8)]=markRaw(d);if(!_eeef49c[L(0x12e)])applyImport(!![]);}function applyImport(a){const M=_eeef49p,b=local[M(0x145)+'ort'];if(!b)return;importCompletion(b[M(0x160)],!a?null:b[M(0x10e)]?b[M(0x1d7)]:M(0x177)),local[M(0x145)+M(0xf8)]=null,local[M(0x121)+'age']={'text':b[M(0x10e)]?t(M(0x11d)+M(0x105)+M(0xe5)+M(0x1cd),{'n':b[M(0x160)][M(0xfc)]}):t(M(0x14f)+'n}\x20complet'+M(0x108),{'n':b[M(0x160)][M(0xfc)]}),'error':![]};}function selectCategory(a){setCompletionCategory(a),local['confirm']=null;}function setMode(a){const N=_eeef49p;setCompletionMode(a),local[N(0x10d)]=null;if(!shownCategories['value'][N(0x1d1)](b=>b['id']===_eeef49d[N(0x174)]))selectCategory('tower');}function progressCard(){const O=_eeef49p,a=local['pendingImp'+O(0xf8)],b=local[O(0x121)+O(0x128)],c=rate[O(0x1c2)]['total'];return html`
    <div class="ui-card mb-2.5">
      <div class="px-2.5 pt-2 pb-1.5">
        <div class="flex items-end gap-2">
          <h3 class="flex items-center gap-1.5 font-title text-[13px] tracking-wide text-tan">
            ${_eeef49d[O(0x1a8)]==='map'?t(O(0x184)+O(0x118)):t(O(0x169))}
            ${_eeef49d[O(0x1a8)]==='true'?infoTip(t('ZeldaSpeed'+O(0x17c)+O(0xfd)+O(0x1ea)+O(0x180)+O(0x1be)+O(0x1fb))):''}
          </h3>
          <span class="ml-auto font-title text-[24px] leading-none text-sky-200 tabular-nums">${rate[O(0x1c2)]['percent']}<span class="text-[15px] text-sky-300/70">%</span></span>
        </div>
        <div class="completion-bar mt-2 h-1.5"><span style=${{'width':rate['value']['percent']+'%'}}></span></div>
        <div class="mt-1.5 flex items-baseline gap-2 text-[11px] text-zinc-400">
          ${_eeef49d[O(0x1a8)]==='map'?html`<span>${t(O(0x100)+O(0x1a1)+O(0xf4),{'n':c,'each':c?((-0x1172+-0x1*-0x13bb+-0x5*0x61)/c)[O(0x157)](0x5a1*0x2+0x6*-0x3dc+0xbe9):'0'})}</span>`:''}
          <span class="ml-auto tabular-nums">${rate['value'][O(0x16a)]} / ${c}</span>
        </div>
      </div>

      <!-- Progress backup (a JSON file), and progress read from the save file of the game. -->
      <div class="flex flex-wrap items-center gap-1 border-t border-line/60 px-2 py-1">
        <span class="mr-auto pl-1 text-[11px] text-zinc-500">${t(O(0xfa)+O(0x15a))}</span>
        <button type="button" class="ui-btn ui-btn-ghost h-6" disabled=${!_eeef49c['size']} @click=${exportFile}>
          ${icon(O(0x159),O(0x1da)+']')} ${t(O(0xeb))}
        </button>
        <button type="button" class="ui-btn ui-btn-ghost h-6" @click=${()=>pickImport(O(0x114)+'ication/js'+'on')}>
          ${icon('upload',O(0x1da)+']')} ${t(O(0x129))}
        </button>
        <button type="button" class="ui-btn ui-btn-ghost h-6" title=${t(O(0x151)+'a\x20game_dat'+O(0x141)+O(0x195))} @click=${()=>pickImport(O(0x10a))}>
          ${icon(O(0x17a),'text-[12px'+']')} ${t(O(0x196)+'file')}
        </button>
        ${dropdown({'id':'completion'+O(0x1a6),'alignRight':!![],'buttonClass':O(0x1ab),'button':html`${icon(O(0x138),O(0x1da)+']')} ${t('Reset')}`,'items':resetMenu})}
        <input ref=${d=>importInput=d} type="file" accept=${local['importAcce'+'pt']} class="hidden" @change=${readImport}>
      </div>
      ${bulkNotes('progress',O(0x1d9))}
      ${a?html`
        <div class="mx-2 mb-2 rounded border border-sky-400/30 bg-sky-950/40 px-2.5 py-2">
          ${a['fromSave']?html`
            <p class="text-[11.5px] text-zinc-200">${t(O(0x18f)+O(0xf6)+O(0x120)+O(0xed)+O(0x1e3)+'ave\x20{m}\x20ti'+O(0x17b),{'n':a[O(0x160)][O(0xfc)],'total':a[O(0x1d7)][O(0xfc)],'m':_eeef49c['size']})}</p>
            <p class="ui-help mt-1">${t(O(0x11b)+O(0x1fc)+O(0x186)+O(0x1a9)+O(0x19d)+'\x20Quests\x20ar'+O(0x104)+O(0x1f1)+O(0x1c9)+O(0xfb)+O(0x11a)+'.')}</p>`:html`<p class="text-[11.5px] text-zinc-200">${t(O(0x153)+O(0x166)+O(0x1a7)+O(0x115)+O(0x1fa)+O(0x1bd),{'n':a['ids'][O(0xfc)],'m':_eeef49c['size']})}</p>`}
          <div class="mt-1.5 flex flex-wrap justify-end gap-1">
            <button type="button" class="ui-btn ui-btn-ghost" @click=${()=>local['pendingImp'+O(0xf8)]=null}>${t(O(0x139))}</button>
            <button type="button" class="ui-btn ui-btn-ghost" @click=${()=>applyImport(!![])}>${a[O(0x10e)]?t(O(0x1e9)):t('Replace')}</button>
            <button type="button" class="ui-btn ui-btn-primary" @click=${()=>applyImport(![])}>${a['fromSave']?t(O(0x1b5)+'icks'):t(O(0x1fe))}</button>
          </div>
        </div>`:''}
      ${b?html`<p class=${cls(O(0xe7)+O(0x1af)+O(0x14e),b[O(0xe8)]?O(0x142)+'00':O(0xea)+O(0x1e6))}>${b['text']}</p>`:''}
    </div>`;}function tile(a){const P=_eeef49p,b=_eeef49d[P(0x174)]===a['id'];return html`
    <button type="button" key=${a['id']} role="tab" aria-selected=${String(b)}
      class=${cls(P(0x1dc)+P(0x1f3),b&&P(0x1dc)+P(0x1d3)+'ve')} title=${a[P(0x1de)]} @click=${()=>selectCategory(a['id'])}>
      ${icon(a[P(0x168)],cls(P(0x187)+P(0x183),a[P(0x173)]?P(0xea)+P(0x1e6):b?P(0x179)+'00':P(0x18b)+P(0x15f)))}
      <span class="min-w-0 flex-1 truncate">${a['label']}</span>
      <span class=${cls(P(0x187)+'ext-[10.5p'+'x]\x20tabular'+P(0x175),a['complete']?P(0xea)+P(0x1e6):'text-zinc-'+P(0x18a))}>${a[P(0x16a)]}/${a[P(0x15c)]}</span>
      <span class=${cls(P(0x1dc)+'-tile-bar',a[P(0x173)]&&P(0x173))} style=${{'width':a[P(0x154)]+'%'}}></span>
    </button>`;}function compactItem(a){const Q=_eeef49p;return html`
    <li key=${a['id']} class="flex items-center gap-1.5">
      <input type="checkbox" class="accent-sky-400" checked=${_eeef49c[Q(0x188)](a['id'])} aria-label=${a[Q(0x1c8)]} @change=${()=>toggle(a)}>
      <button type="button" class=${cls(Q(0xe2)+Q(0x167)+'ms',linkClass(a))} title=${t(Q(0x122)+'e\x20map')} @click=${()=>show(a)}>${a['name']}</button>
    </li>`;}function listItem(a){const R=_eeef49p,b=_eeef49c['has'](a['id']);return html`
    <li key=${a['id']} class="min-w-0 px-2 py-1">
      <div class="flex items-start gap-2">
        <input type="checkbox" class="mt-[3px] accent-sky-400" checked=${b} aria-label=${a[R(0x1c8)]} @change=${()=>toggle(a)}>
        <div class="min-w-0 flex-1 truncate" title=${a[R(0x1e0)]?''['concat'](a[R(0x1c8)],'\x20·\x20')['concat'](a[R(0x1e0)]):a[R(0x1c8)]}>
          ${a[R(0x1b1)]||a[R(0x1f6)]||a[R(0xf2)]?html`
            <button type="button" class=${cls(R(0x1ef),linkClass(a))} title=${t(R(0x122)+R(0x13f))} @click=${()=>show(a)}>${a[R(0x1f4)]?html`<img src=${a['image']} alt="" loading="lazy" class="cook-thumb">`:''}${a[R(0x1c8)]}${local['loading']===a['id']?icon(R(0x12b),{'spin':!![],'class':R(0x16f)+R(0xfe)}):''}</button>`:html`<span class=${b?'text-zinc-'+R(0x18a):R(0x18b)+'100'}>${a['name']}</span>`}
          ${a[R(0x1e0)]?html`<span class="ml-1.5 text-[11px] text-zinc-500">${a[R(0x1e0)]}</span>`:''}
          ${local[R(0x197)]===a['id']?html`<span class="ml-1.5 text-[11px] text-amber-300">${t(R(0x1cb)+R(0x10b))}</span>`:''}
        </div>
      </div>
      ${a[R(0xe3)]&&_eeef49d[R(0x1a8)]===R(0x119)?html`
        <div class="mt-1 flex items-start gap-2 pl-5">
          <input type="checkbox" class="mt-[3px] accent-sky-400" checked=${_eeef49c[R(0x188)](a[R(0xe3)]['id'])} aria-label=${a[R(0xe3)][R(0x1c8)]} @change=${()=>toggle(a[R(0xe3)])}>
          <div class="min-w-0 flex-1 truncate">
            <span class="cook-badge mr-1.5 border-tan/40 bg-tan/10 text-tan">${t('Shrine\x20que'+'st')}</span>
            <button type="button" class=${cls('cook-link',linkClass(a[R(0xe3)]))} title=${t('Show\x20on\x20th'+R(0x13f))} @click=${()=>show(a['quest'])}>${a[R(0xe3)][R(0x1c8)]}</button>
          </div>
        </div>`:''}
    </li>`;}function render(){const S=_eeef49p;if(local['failed'])return html`<section class="completion text-xs text-zinc-200"><p class="py-6 text-center text-sm text-zinc-400">${t(S(0xf5)+S(0x1ad)+S(0x18c))}</p></section>`;if(!local[S(0xf3)]['length'])return html`<section class="completion text-xs text-zinc-200"><p class="flex justify-center py-10 text-zinc-500">${icon(S(0x12b),{'spin':!![],'class':'text-[18px'+']'})}</p></section>`;const a=category['value'][S(0x192)];return html`
    <section class="completion text-xs text-zinc-200">
      <!-- Which checklist: the map completion rate of the game, or the true 100%. -->
      <div class="ui-segmented mb-2.5" role="radiogroup">
        <button type="button" role="radio" aria-checked=${String(_eeef49d[S(0x1a8)]==='map')} class=${cls(_eeef49d[S(0x1a8)]===S(0x155)&&S(0x178))} @click=${()=>setMode(S(0x155))}>
          ${icon(S(0x1b7),S(0x101)+']')} ${t('In-game\x20ma'+S(0x14a))}
        </button>
        <button type="button" role="radio" aria-checked=${String(_eeef49d[S(0x1a8)]===S(0x119))} class=${cls(_eeef49d[S(0x1a8)]===S(0x119)&&S(0x178))} @click=${()=>setMode(S(0x119))}>
          ${icon(S(0x1ce),S(0x101)+']')} ${t('True\x20100%')}
        </button>
      </div>

      ${progressCard()}

      <!-- Categories; in the true 100%, by section with the progress of each. -->
      <div role="tablist" class="mb-2.5 space-y-2">
        ${tileSections[S(0x1c2)]['map'](b=>html`
          <div key=${b['id']}>
            ${b[S(0x1de)]?html`
              <h4 class=${cls(S(0x1d4)+S(0x191)+S(0x1f5)+'.5\x20text-[1'+S(0x1b4)+S(0x17f)+S(0x12a),b[S(0x173)]?S(0xea)+S(0x1e6):S(0x18b)+'400')}>
                ${b[S(0x173)]?icon(S(0x194),S(0xf0)+S(0x146)+S(0x14e)):''}
                ${b['label']}
                <span class="ml-auto font-normal text-zinc-500 tabular-nums">${b[S(0x154)]}%</span>
              </h4>`:''}
            <div class="grid grid-cols-2 gap-1 @md:grid-cols-3">${b[S(0x1ae)][S(0x155)](tile)}</div>
          </div>`)}
      </div>

      <!-- Filters of the list, and ticks for everything it shows. -->
      <div class="mb-2 flex flex-wrap items-center gap-x-2 gap-y-1.5">
        <div class="relative min-w-28 flex-1 @max-sm:basis-full">
          ${icon(S(0x17e),S(0x1b9)+S(0x164)+S(0x1df)+'op-1/2\x20lef'+S(0x11c)+'nslate-y-1'+'/2\x20text-[1'+S(0x148)+'zinc-500')}
          <input type="search" class="ui-input pl-7" value=${_eeef49d[S(0x1b0)]} @input=${model(b=>_eeef49d[S(0x1b0)]=b)} placeholder=${t('Filter\x20by\x20'+S(0x1c8))}>
        </div>
        <label class="flex cursor-pointer items-center gap-1.5 text-[11.5px] text-zinc-300">
          <input type="checkbox" checked=${_eeef49d[S(0x1ee)]} @change=${b=>_eeef49d[S(0x1ee)]=b[S(0x1e8)][S(0xf1)]} class="ui-switch"> ${t(S(0x19f)+S(0x1a2))}
        </label>
        <span class="flex items-center gap-0.5">
          ${infoTip(t(S(0x13c)+'me\x20to\x20show'+S(0x1dd)+S(0x1b2)+S(0x143)+S(0x17d)+S(0x130)+'still\x20to\x20f'+'ind;\x20right'+S(0x1d6)+S(0x1b3)),'top',S(0x18e))}
          <button type="button" class="ui-btn ui-btn-ghost h-6" disabled=${!bulkIds[S(0x1c2)][S(0x1a0)]['length']} @click=${()=>askBulk(!![])}>${t(S(0x189))}</button>
          <button type="button" class="ui-btn ui-btn-ghost h-6" disabled=${!bulkIds[S(0x1c2)][S(0xf7)]['length']} @click=${()=>askBulk(![])}>${t(S(0x149))}</button>
        </span>
      </div>
      ${bulkNotes(S(0x10f),'mb-2')}

      ${groups[S(0x1c2)][S(0xfc)]?'':html`<p class="py-6 text-center text-sm text-zinc-400">${t(S(0x125)+'.')}</p>`}

      <ul class="space-y-2">
        ${groups[S(0x1c2)][S(0x155)](b=>html`
          <li key=${b[S(0x1f8)]} class="ui-card">
            ${b[S(0x1c8)]?html`
              <h3 class="ui-card-head py-1">
                ${b['name']}
                <span class=${cls(S(0x13d)+S(0x1e4)+S(0xec)+'tabular-nu'+'ms',b['done']===b[S(0x15c)]?S(0xea)+S(0x1e6):S(0x18b)+S(0x18a))}>${b[S(0x16a)]} / ${b['total']}</span>
              </h3>`:''}
            ${a?html`<ul class="grid grid-cols-4 gap-x-1 gap-y-0.5 px-2 py-1.5 @sm:grid-cols-5">${b[S(0x162)][S(0x155)](compactItem)}</ul>`:html`<ul class="completion-items grid grid-cols-1 @sm:grid-cols-2">${b[S(0x162)][S(0x155)](listItem)}</ul>`}
          </li>`)}
      </ul>
    </section>`;}registerPane({'id':_eeef49p(0x1dc),'order':0x50,'icon':_eeef49p(0x1bc)+'s','label':_eeef49p(0x12f)+_eeef49p(0x10f),'wide':!![],'render':render,'open'(){const T=_eeef49p,a=++opened;Object[T(0x13e)](local,{'categories':[],'failed':![],'importAccept':'','pendingImport':null,'importMessage':null,'loading':'','missing':'','confirm':null,'undo':null}),ensureCompletion()[T(0x19c)](b=>{const U=T;if(a===opened)local[U(0xf3)]=Object[U(0x102)](b);},()=>{const V=T;if(a===opened)local[V(0x124)]=!![];});}});