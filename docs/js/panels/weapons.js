/*! Sheikah+ © 2026 mikezheng. All rights reserved. This file is compiled output: no part of it may be reproduced, distributed or modified without prior written permission, and it may not be used to train machine learning or AI models. Unofficial fan project, not affiliated with or endorsed by Nintendo. The Legend of Zelda: Breath of the Wild is a trademark of Nintendo. */
const _845361p=_845361b;(function(a,b){const o=_845361b,c=a();while(!![]){try{const d=-parseInt(o(0xeb))/(0xd*0x9e+-0x14f+-0x2*0x35b)*(parseInt(o(0x117))/(0xdd1+-0xe86+-0x3*-0x3d))+-parseInt(o(0x14c))/(-0xc70+0x8d*0x34+0x1031*-0x1)+-parseInt(o(0x14d))/(0x6*-0x2bd+-0x491+0x1503)*(-parseInt(o(0x101))/(0x8ba+-0x1*0x1476+0xbc1))+parseInt(o(0xce))/(0x87b+0x67c+-0xef1)+parseInt(o(0xef))/(0x1*-0xa59+0x1138+0x6d8*-0x1)*(parseInt(o(0x11b))/(0x1cd7+0x1*0x85d+-0x94b*0x4))+parseInt(o(0x166))/(0x1f36+0x1*-0x1f1f+-0x1*0xe)*(-parseInt(o(0xb8))/(0x4*-0xfa+-0x4*0x27+-0xb*-0x6a))+parseInt(o(0x141))/(0x21cb+0x249b+-0xa0d*0x7);if(d===b)break;else c['push'](c['shift']());}catch(e){c['push'](c['shift']());}}}(_845361a,0xb7adf*-0x1+0x67ebf+0x6*0x1e9df));import{registerPane}from'../app/panes.js';import{cls,html,model}from'../core/html.js';import{computed,nextTick,reactive}from'../core/reactive.js';import{AMIIBO}from'../data/amiibo.js';function _845361b(a,b){a=a-(0x18cf+0x1*0x2ab+0x2*-0xd63);const c=_845361a();let d=c[a];if(_845361b['aZNWMI']===undefined){var e=function(h){const i='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=';let j='',l='';for(let m=-0x1ed9+-0x203+0x20dc,n,o,p=0xbe1+-0x15+-0xbcc;o=h['charAt'](p++);~o&&(n=m%(-0x13d7+-0x1*0x1384+0x275f)?n*(0x6*0x33a+-0x110c+0x42*-0x8)+o:o,m++%(0x2a*0xc0+-0x219a+0x21e))?j+=String['fromCharCode'](-0x160b+0x2*-0x1235+0xedd*0x4&n>>(-(-0x37*-0xa4+-0xc2*0x1+-0x2278*0x1)*m&-0x2145+-0xac9+0x1a*0x1b2)):-0x3*-0x181+-0x14ec+-0x1069*-0x1){o=i['indexOf'](o);}for(let q=0x322*-0x8+-0x23*-0x3e+0x1096,r=j['length'];q<r;q++){l+='%'+('00'+j['charCodeAt'](q)['toString'](-0x1eb0+0x12b+-0x1d95*-0x1))['slice'](-(-0x1cad*0x1+0x5*-0x1a1+-0x4*-0x935));}return decodeURIComponent(l);};_845361b['uKEpLx']=e,_845361b['OpVhqR']={},_845361b['aZNWMI']=!![];}const f=c[-0x1*0x21f5+0xbde+0x179*0xf];_845361b['gZEVnn']!==f&&(_845361b['OpVhqR']={},_845361b['gZEVnn']=f);const g=_845361b['OpVhqR'][a];return g===undefined?(d=_845361b['uKEpLx'](d),_845361b['OpVhqR'][a]=d):d=g,d;}import{WEAPONS}from'../data/weapons.js';import{t}from'../i18n/index.js';import{actorName,englishActorName,placeName}from'../services/msg.js';import{KOROK_PATTERN_NAMES,MELEE_KINDS,POUCH_KINDS,WEAPON_BONUSES,WEAPON_FACTS,meleeKindLabel,pouchLabel,weaponIconUrl,weaponNotes,weaponShown}from'../services/weapons.js';import{groupLink}from'../ui/groupLink.js';import{icon}from'../ui/icons.js';function _845361a(){const H=['Dg90ywW','y29VAY1JAgLW','C2HPzwXK','C3DVCMq','v29Vza','sg93ieTVCM9RCW','mNb4xsb0zxH0lq','ihrHyNvSyxiTBG','BwfYAW','z3jLyxrLCG','zx0GAxm','q29RAxjP','BN0GC2XVDhmU','Bwf4','yMCTyw1IzxiTmW','BIbZy29Yy2HPBG','BgvUz3rO','lwfTyMvYltiWma','Bwv0ywW','DxmTz3jLyxrLCG','C3bLyxi','A2LUzc0','ndu2mdmZmgzozvboyW','yM9YzgvYlxLLBa','y29Uy2f0','Aw4TDY0WigzSzq','uML2zxjtAwrLsa','zMLSDgvY','yw1LFq','BwfW','Dc16Aw5JltiWma','igfYCM93CYbHDa','BgLMzq','Ag91CMDSyxnZ','Dgv4Dc1YAwDODa','Aw9UlwnVBg9YCW','C2HVDhm','vg90ywW','lcb1BNrPBcbOzq','ywn0AxzL','Aw52lxDLyxbVBG','DgfI','s29YB2SGu2vLza','Bg9UzW','mtmZnde5meTpsg1zDW','sgf0ywDV','zMLUza','B24U','qxr0ywnR','yw1PAwjV','C2HLCW','y291BNq','C3bSAxq','y2vUDgvYigDHCa','BgvHzG','igrYB3aU','BNnSyxrLlxKTmq','mdaVmtaGDgv4Da','y2XVC2vZDa','zw50CY1UB25Lia','C29YDa','BMDLltqWmc80ma','Cgf0DgvYBNm','A2LUza','Dgv4Dc1HBwjLCG','rM9Yzxn0sgf0yq','DYb1C2vKlG','Dc0YlJuGlxrYyq','q2f0y2HLCYbMAq','EMLUyY01mda','BM90zxm','CM9RifnLzwrZlG','rMLSDgvYigj5ia','mxfMqwL4rq','CIbVBMuGyxjYBW','Dg9Uzq','igDHCc0X','mtCYmdC0A3HxDLzm','DMfSDwu','ihvZzwqU','zM9UDc1TzwrPDq','ig9Uy2uSigzVCG','AwnVBG','D2vHCg9UlwjVBG','CMvKDwnL','C3rHCNq','Aw52lwjVD3m','Cg93zxi','tM9YDgHiyxrLBa','yY01mda','CIbQDxn0Awz5lq','tNbJx09SzeTVCG','r29Vzcb0BYbRBG','EhqTEwvSBg93lq','mtaW','mtbvrK9mCxa','AgvZDhu','zxiTmZaWlZqWia','u2XVDa','qxjYB3DZ','u2XVDhm6ihn0yq','yM9YzgvYlw9Yyq','yY00mda','yw1PAwjVoIb7BG','igjNlw9Yyw5Nzq','DhLWzxm','DgvTCY1Jzw50zq','Dgv4Dc1BmtbWEa','z2H0','zNjVBq','C2HPzwXKCW','CMfWAwq','DgL0BguT','qM93CW','yM93CW','DgL0Bgu','Dw0GDhjHBNnPDa','mtK1mdC0zMD1sgrq','BgfIzwW','Bcb0AhjLzsb0yq','CgXHAw4','mZjev3vzz2G','yMCTD2HPDguVnG','lw1Kihb4lteGDa','BgLZDhm','zMXLEcbOltCGBq','Dw1Z','CMvNAw9UCW','Ec0Xign1CNnVCG','ywn0B3i','yxmGywrKzwqGEW','FsbHBMqGE2j9','CMuSigfUzcbIDq','A29YB2TZ','yM9YzgvYlwfTyG','lxnREs00mdaVmq','qxr0CMfJDhmGBa','ywjVDxq','C2vHCMnO','lZiGDgv4Dc1Bmq','AM9PBG','Aw52lxnOAwvSza','u2HPzwXKCW','lxbVAw50zxiGAq','ltiWma','nJaW','A2vZihTUFsblBW','AhKTz2XVDYbIzW','C2vYAwvZ','lMzSB2f0Aw5Nlq','zwuGyxqGB25Jzq','igfYCM93CYbPBG','ig9UzsbHCNjVDW','Dw50AwWGAguGAa','u29YDcbIEq','Bg93ltmWmc80ma','qMLNz2vYihn0yq','z3vHCMq','yM9VBwvYyw5N','oda4mZy2owfIr2LjuW','y29ZDhm','CxvLCNK','qM9UDxnLCW','ltqWmc8Xmcb0zq','igjNlxLLBgXVDW','q29TzxmGyMfJAW','yxrHz28','igHPzgu','zYbOzwf0lG','B3aTms8YigXLzG','mZi0ndK4suHVzeHo','nJm4mZzVALzsBuK','CMvNAw9U','C2nYB2XSvg9W','lteGCM91BMrLza','qM9VBwvYyw5N','Dg9mB3DLCKnHCW','BMLUzW','Cg91y2HLCW','tM90igzVDw5Kia','C3rHDa','AwDODg5PBMCGAq','B24GDgHLig1HCa','yY0Zmda','qMv0D2vLBIb7yq','qwXS','ChKTmc41','u2HVB3rZihTUFq','Dgv4Dc1BmtfWEa','D2vHCg9UCW','xsb0zxH0lxPPBG','zNjVBsb0AgvUia','zMXHDe1HCa','ChvZAa','zsb0zxH0lxPPBG','zxH0lvSXmNb4xq','ouLqzMDYvq','s2fRyxjPA28','Aw5JBhvKzxm','igzSEsbMyxiGyG','v2vHCg9UCW','y29VAY1IywrNzq','BIbHihrODw5Kzq','CNqG4OAsig1VC3q','BMfTzq','zwzVCMuGDgHLEq','ihTUFsbZBg90CW','zMLNDxjLCW','Dgv4Dc16Aw5Jlq','AxrLBxm'];_845361a=function(){return H;};return _845361a();}const state=reactive({'tab':_845361p(0x15f),'kind':'','sort':'power','filter':''}),TABS=Object['freeze']([{'id':_845361p(0x15f),'label':'Weapons','icon':'inv-weapon'+'s'},{'id':_845361p(0x114),'label':_845361p(0x113),'icon':'inv-bows'},{'id':'shields','label':_845361p(0x130),'icon':_845361p(0x12f)+'s'},{'id':_845361p(0x127),'label':_845361p(0xcc)+'s','icon':_845361p(0xd8)}]),TONES={'metal':_845361p(0xb9)+_845361p(0x13d)+_845361p(0x146)+'-300/10\x20te'+_845361p(0xff)+_845361p(0x100),'wood':_845361p(0x107)+_845361p(0xdf)+_845361p(0x10a)+_845361p(0x145)+'xt-orange-'+'200','amiibo':_845361p(0x128)+_845361p(0x103)+_845361p(0x182)+_845361p(0xdb)+_845361p(0x185),'plain':'border-lin'+_845361p(0x164)+_845361p(0x159)};function name(a){return actorName(a)||a;}function link(a,b,c=''){const q=_845361p;return groupLink({'label':a,'query':b,'source':q(0x15f),'class':c});}function itemView(a,b){const r=_845361p,c=name(a),d=[];if(b[r(0xcd)])d[r(0x163)]({'label':t('Long\x20range'),'about':t('Its\x20arrows'+r(0x169)+r(0x16f)+r(0xd9)),'icon':'move-up-ri'+r(0x10e),'tone':TONES[r(0x11a)]});if(b[r(0xc6)])d['push']({'label':'×'[r(0xba)](b[r(0xc6)]),'about':t(r(0x15d)+r(0xc1)+r(0xf3)+r(0x13a)+r(0xf1),{'n':b[r(0xc6)]}),'icon':'bow-arrow','tone':TONES[r(0x11a)]});if(b[r(0x111)])d['push']({'label':'×'[r(0xba)](b[r(0x111)]),'about':t(r(0x15d)+r(0x139)+'\x20a\x20row,\x20fo'+r(0xec)+r(0xe4),{'n':b[r(0x111)]}),'icon':'bow-arrow','tone':TONES[r(0x11a)]});if(b[r(0x140)])d[r(0x163)]({'label':t(r(0x151)),'about':t(r(0x147)+'\x20when\x20thro'+'wn.'),'icon':'refresh-cw','tone':TONES['plain']});if(b[r(0xb4)])d['push']({'label':t('Metal'),'about':t(r(0x12a)+r(0x157)+r(0x16c)+'rstorm.'),'icon':'totk-light'+r(0x153),'tone':TONES[r(0xb4)]});if(b['wood'])d[r(0x163)]({'label':t(r(0x178)),'about':t(r(0xe6)+r(0x126)+'rns\x20away\x20i'+r(0x183)+r(0x14a)),'icon':'flame','tone':TONES['wood']});for(const g of b[r(0xd3)]??[]){const h=AMIIBO[r(0x171)][r(0xd0)](i=>i['id']===g);if(h)d[r(0x163)]({'label':t(r(0x109)+r(0xbe),{'name':t(h[r(0x16e)])}),'about':t('amiibo\x20onl'+'y'),'tone':TONES[r(0xd3)]});}const e=weaponNotes(b)[r(0xbf)](i=>t(i)),f=b['kind']===r(0x176)?b[r(0x13f)]:b[r(0xf9)];return{'actor':a,'name':c,'icon':weaponIconUrl(a),'stat':b['oneHit']?'∞':f===undefined?'':''[r(0xba)](f),'power':b['oneHit']?Infinity:f??-0x203+-0x620+-0x1*-0x823,'life':b[r(0xc2)]??-0x1124+-0x21b3+0x32d7,'badges':d,'notes':e,'query':b[r(0x143)]??'','search':[c,englishActorName(a),...e,...d['map'](i=>i[r(0x118)])]['join']('\x20')[r(0x152)+'e']()};}const groups=computed(()=>{const s=_845361p,a=(b,c,d)=>({'id':b,'title':c,'items':d[s(0xbd)](weaponShown)[s(0xbf)](e=>itemView(e,WEAPONS[s(0x173)][e]))});switch(state[s(0xcb)]){case s(0x15f):return WEAPONS[s(0x15f)][s(0xbf)](b=>a(b[s(0xe1)],meleeKindLabel(b['kind']),b[s(0x173)]));case s(0x114):return[a('bows','',WEAPONS['bows']),a('arrows',t(s(0x105)),WEAPONS['arrows'])];case s(0x110):return[a(s(0x110),'',WEAPONS[s(0x110)])];default:return[];}});function shownGroups(){const u=_845361p,a=state[u(0xbd)][u(0x152)+'e']()[u(0xd6)](/\s+/)[u(0xbd)](c=>c),b=state[u(0xde)];return groups[u(0xf0)][u(0x162)](c=>{const v=u;if(state['tab']===v(0x15f)&&state[v(0xe1)]&&c['id']!==state[v(0xe1)])return[];const d=c[v(0x173)][v(0xbd)](e=>a['every'](f=>e[v(0x12c)][v(0x168)](f)));if(b==='life')d[v(0xde)]((e,f)=>e[v(0xc2)]-f[v(0xc2)]);return d['length']?[{...c,'items':d}]:[];});}function selectTab(a,b){const w=_845361p;state[w(0xcb)]=a,nextTick(()=>{const x=w,c=b[x(0xdc)](x(0x137)+'card-body');if(c)c[x(0x14f)]=-0x9af+0x118a+-0x1*0x7db;});}function chip(a,b,c,d){const y=_845361p;return html`<button type="button" key=${d} class=${cls(y(0x175),a&&'cook-chip-'+y(0xc9))}
    aria-pressed=${String(a)} @click=${c}>${b}</button>`;}function itemRow(a,b,c){const z=_845361p;return html`
    <li key=${a[z(0x123)]} class="flex items-center gap-2 px-2 py-1">
      <img class="weapon-icon" src=${a[z(0xf4)]} alt="" loading="lazy">
      <div class="min-w-0 flex-1">
        <div class="flex items-start gap-2">
          <div class="flex min-w-0 flex-1 flex-wrap items-center gap-x-1.5 gap-y-0.5">
            ${a[z(0x143)]?link(a['name'],a[z(0x143)],'font-mediu'+'m'):html`<span class="font-medium text-zinc-50" title=${t(z(0x155)+z(0x158))}>${a[z(0x16e)]}</span>`}
            ${a['badges'][z(0xbf)](d=>html`<span key=${d[z(0x118)]} class=${cls(z(0x16b)+z(0xee),d[z(0xed)])} title=${d[z(0x12b)]}>${d[z(0xf4)]?icon(d[z(0xf4)],z(0x10d)+']'):''}${d[z(0x118)]}</span>`)}
          </div>
          ${a[z(0x156)]?html`
            <span class="flex shrink-0 items-center gap-2 tabular-nums">
              <span class="flex w-10 items-center gap-1 text-zinc-100" title=${b}>
                ${icon(c,'text-[12px'+z(0x160)+z(0x108))}${a[z(0x156)]}
              </span>
              <span class="flex w-10 items-center gap-1 text-zinc-400" title=${t('Durability')}>
                ${icon(z(0xc3),z(0x15e)+z(0x160)+z(0xfb))}${a['life']}
              </span>
            </span>`:''}
        </div>
        ${a[z(0xe8)][z(0xbf)](d=>html`<p key=${d} class="mt-0.5 leading-snug text-zinc-400">${d}</p>`)}
      </div>
    </li>`;}function seriesTable(){const A=_845361p,a=[A(0xb6),A(0x177),'lsword']['map'](c=>({'id':c,'label':meleeKindLabel(c)})),b=WEAPONS[A(0x136)][A(0xbf)](c=>({'name':t(c[A(0x16e)]),'cells':a['map'](({id:d})=>{const B=A,e=c[d];return e?{'name':name(e),'icon':weaponIconUrl(e),'power':WEAPONS[B(0x173)][e][B(0xf9)]??0x5af+0x85*0xe+-0xcf5*0x1}:null;})}));return html`
    <h4 class="ui-section-title">${t('Attack\x20by\x20'+A(0x136))}</h4>
    <table class="cook-table">
      <thead>
        <tr><th>${t('Series')}</th>${a[A(0xbf)](c=>html`<th key=${c['id']}>${c['label']}</th>`)}</tr>
      </thead>
      <tbody>
        ${b['map'](c=>html`
          <tr key=${c[A(0x16e)]}>
            <td class="text-zinc-100">${c['name']}</td>
            ${c['cells'][A(0xbf)](d=>html`
              <td class="tabular-nums">
                ${d?html`<span class="inline-flex items-center gap-1" title=${d[A(0x16e)]}>
                      <img class="weapon-thumb" src=${d[A(0xf4)]} alt="" loading="lazy"> ${d[A(0xf9)]}
                    </span>`:html`<span class="text-zinc-600">–</span>`}
              </td>`)}
          </tr>`)}
      </tbody>
    </table>`;}function listsView(){const C=_845361p,a=state[C(0xcb)],b=[{'id':'','label':t(C(0x15b))},...MELEE_KINDS['map'](i=>({'id':i,'label':meleeKindLabel(i)}))],c=a===C(0x110)?t('Guard'):t(C(0xd2)),d=[{'id':'power','label':c},{'id':'life','label':t('Durability')}],e=a===C(0x110)?C(0x12f)+'s':a===C(0x114)?C(0xf8):C(0xca)+'s',f=shownGroups(),g=WEAPON_BONUSES[a]['map'](i=>({'name':t(i[C(0x16e)]),'about':i['about']?t(i[C(0x12b)]):'','icon':i[C(0xf4)],'greater':!!i['greater']})),h=WEAPON_FACTS[a][C(0xbf)](i=>t(i));return html`
    <div key=${C(0x11e)}>
      <div class="relative mb-2">
        ${icon(C(0x12c),'pointer-ev'+C(0xdd)+'absolute\x20t'+C(0x14b)+C(0xe5)+C(0xda)+C(0x12d)+C(0x17a)+C(0xe7))}
        <input type="search" class="ui-input pl-7" value=${state[C(0xbd)]} @input=${model(i=>state['filter']=i)}
          placeholder=${t(C(0xea)+'name\x20or\x20re'+C(0x17c))}>
      </div>
      <div class="mb-2 flex flex-wrap items-center gap-1">
        ${a==='weapons'?b['map'](i=>chip(state['kind']===i['id'],i[C(0x118)],()=>state['kind']=i['id'],C(0xb7)[C(0xba)](i['id']))):''}
        <span class="ml-auto flex items-center gap-1">
          <span class="text-[11px] text-zinc-500">${t(C(0x13c))}</span>
          ${d[C(0xbf)](i=>chip(state['sort']===i['id'],i[C(0x118)],()=>state[C(0xde)]=i['id'],i['id']))}
        </span>
      </div>

      ${f[C(0xbf)](i=>html`
        ${i[C(0x115)]?html`<h4 key=${C(0x112)[C(0xba)](i['id'])} class="ui-section-title">${i[C(0x115)]}</h4>`:''}
        <ul key=${i['id']} class="ui-card divide-y divide-line/60">
          ${i[C(0x173)][C(0xbf)](j=>itemRow(j,c,e))}
        </ul>`)}
      ${f[C(0x184)]?'':html`<p class="py-6 text-center text-zinc-500">${t('No\x20results'+'.')}</p>`}

      ${a===C(0x15f)?seriesTable():''}

      <h4 class="ui-section-title">${t(C(0x144))}</h4>
      <ul class="flex flex-wrap gap-1">
        ${g[C(0xbf)]((j,k)=>html`
          <li key=${k} class="ui-card flex items-center gap-1.5 py-1 pr-2 pl-1" title=${j[C(0x12b)]}>
            <span class=${cls('weapon-bon'+'us',j[C(0x17d)]&&C(0xf5)+C(0xb5))}>${icon(j[C(0xf4)])}</span>
            <span class=${cls('font-mediu'+'m',j[C(0x17d)]?C(0xe2)+C(0x132):C(0x172)+C(0x100))}>${j[C(0x16e)]}</span>
          </li>`)}
      </ul>

      <h4 class="ui-section-title">${t(C(0xfe)+'ow')}</h4>
      <ul class="list-disc space-y-1 pl-4 leading-relaxed text-zinc-300">
        ${h[C(0xbf)](i=>html`<li key=${i}>${i}</li>`)}
      </ul>
    </div>`;}function koroksView(){const D=_845361p,a=POUCH_KINDS[D(0xbf)](k=>{const E=D,l=WEAPONS['pouches'][k];return{'id':k,'label':pouchLabel(k),'start':l[E(0xf7)],'max':l['start']+l[E(0x142)]['length'],'total':l['costs'][E(0xf6)]((m,n)=>m+n,0x26b1+0xdf8+-0x34a9)};}),b=Math['max'](...POUCH_KINDS['map'](k=>WEAPONS[D(0x154)][k][D(0x142)][D(0x184)])),c=Array[D(0x10f)]({'length':b},(k,l)=>POUCH_KINDS['map'](m=>WEAPONS['pouches'][m][D(0x142)][l]??null)),d=a[D(0xf6)]((k,l)=>k+l[D(0x174)],0x2*-0x1235+0x989*-0x1+-0x1*-0x2df3),[e,f,g]=WEAPONS[D(0x102)],h=[{'label':t(D(0x15a)+D(0x125),{'a':placeName('KochuBridg'+'e'),'b':placeName(D(0x167))}),'about':t(D(0x13b)+D(0x124)+D(0x180),{'n':0x2}),'query':e},{'label':[D(0xbc)+D(0x148),D(0xfa)+D(0xcf),D(0xe3)+'go']['map'](placeName)['join'](t(',\x20')),'about':t('at\x20all\x20thr'+D(0x138)+D(0xc8)+'\x20has\x20added'+D(0x170)+'.',{'n':0x5}),'query':f},{'label':placeName(D(0x17f)),'about':t(D(0x161)+D(0xd1)),'query':g}],i=WEAPONS[D(0x127)][D(0xe0)][D(0xbf)](k=>{const F=D,l=(k[F(0x10b)]??[])[F(0xbf)](m=>t(m))[F(0x12e)](t(',\x20'));return{'id':k['id'],'name':t(KOROK_PATTERN_NAMES[k['id']]),'types':l,'count':k[F(0xd5)],'query':k[F(0x143)]};}),j=WEAPONS[D(0x127)][D(0x121)][D(0xbf)](k=>({'name':t(k[D(0x14e)]),'count':k[D(0xd5)],'query':k[D(0x143)]}));return html`
    <div key=${D(0x127)} class="leading-relaxed text-zinc-300">
      <h4 class="ui-section-title !mt-0">${t(D(0x13e)+D(0xd4))}</h4>
      <table class="cook-table">
        <thead>
          <tr><th>${t(D(0x104))}</th>${a[D(0xbf)](k=>html`<th key=${k['id']} class="text-right">${k[D(0x118)]}</th>`)}</tr>
          <tr><th class="font-normal">${t(D(0x106)+D(0x16d))}</th>${a[D(0xbf)](k=>html`<th key=${k['id']} class="text-right font-normal tabular-nums">${k[D(0xf7)]} → ${k[D(0x181)]}</th>`)}</tr>
        </thead>
        <tbody>
          ${c[D(0xbf)]((k,l)=>html`
            <tr key=${l}>
              <td class="text-zinc-400 tabular-nums">+${l+(-0x10b2*-0x2+-0x104e*0x1+-0x1115)}</td>
              ${k[D(0xbf)](m=>html`<td class=${cls(D(0xc4)+D(0x17b)+D(0x120),m?D(0x172)+'100':D(0x172)+D(0x133))}>${m??'–'}</td>`)}
            </tr>`)}
          <tr class="font-medium">
            <td class="text-zinc-100">${t(D(0xc7))}</td>
            ${a[D(0xbf)](k=>html`<td key=${k['id']} class="text-right text-amber-200 tabular-nums">${k[D(0x174)]}</td>`)}
          </tr>
        </tbody>
      </table>
      <p class="ui-help mt-1.5">${t('Filling\x20al'+D(0x119)+D(0x134)+D(0xe9),{'n':d})}</p>

      <h4 class="ui-section-title">${t('Where\x20{nam'+D(0x17e),{'name':name(D(0xfd)+'ok')})}</h4>
      <ol class="list-decimal space-y-1 pl-4">
        ${h[D(0xbf)]((k,l)=>html`<li key=${l}>${link(k[D(0x118)],k[D(0x143)])}<span class="text-zinc-400"> — ${k[D(0x12b)]}</span></li>`)}
      </ol>

      <h4 class="ui-section-title">${t(D(0x179)+D(0x149))}</h4>
      <ul class="ui-card grid grid-cols-2 gap-x-4 px-2.5 py-1">
        ${i[D(0xbf)](k=>html`
          <li key=${k['id']} class=${cls(D(0x15c),k[D(0x10b)]&&'col-span-2')}>
            <div class="flex items-baseline gap-2">
              ${link(k[D(0x16e)],k[D(0x143)],D(0xf2)+'m')}
              <span class="ml-auto shrink-0 text-zinc-400 tabular-nums">×${k['count']}</span>
            </div>
            ${k['types']?html`<p class="text-[11.5px] text-zinc-500">${k[D(0x10b)]}</p>`:''}
          </li>`)}
      </ul>

      <h4 class="ui-section-title">${t(D(0xcc)+'s\x20by\x20regio'+'n')}</h4>
      <table class="cook-table">
        <thead>
          <tr><th>${t('Tower\x20regi'+'on')}</th><th class="text-right">${t(D(0xcc)+'s')}</th></tr>
        </thead>
        <tbody>
          ${j[D(0xbf)](k=>html`
            <tr key=${k[D(0x143)]}>
              <td>${link(k[D(0x16e)],k[D(0x143)])}</td>
              <td class="text-right text-zinc-100 tabular-nums">${k[D(0xd5)]}</td>
            </tr>`)}
          <tr class="font-medium">
            <td class="text-zinc-100">${t('Total')}</td>
            <td class="text-right text-amber-200 tabular-nums">${WEAPONS[D(0x127)][D(0x174)]}</td>
          </tr>
        </tbody>
      </table>
    </div>`;}function render(){const G=_845361p;return html`
    <section class="weapons text-xs text-zinc-200">
      <div class="sticky -top-2.5 z-10 -mx-2.5 -mt-2.5 mb-2.5 flex gap-1 border-b border-line bg-panel-solid/95 px-2.5 pt-2.5 pb-2 backdrop-blur" role="tablist">
        ${TABS[G(0xbf)](a=>html`
          <button type="button" key=${a['id']} role="tab" aria-selected=${String(state[G(0xcb)]===a['id'])}
            class=${cls(G(0x11f)+G(0xbb)+G(0x122)+G(0x131)+G(0x10c)+G(0xfc)+G(0xd7)+G(0x150)+G(0x11d)+G(0x165)+'\x20font-medi'+G(0x116)+G(0xc5),state[G(0xcb)]===a['id']?G(0x135)+G(0x129)+'5\x20text-sky'+'-100':'text-zinc-'+'400\x20hover:'+G(0x11c)+'\x20hover:tex'+G(0xc0))}
            @click=${(b,c)=>selectTab(a['id'],c)}>
            ${icon(a['icon'],'shrink-0\x20t'+'ext-[14px]')} <span class="truncate">${t(a[G(0x118)])}</span>
          </button>`)}
      </div>
      ${state['tab']!=='koroks'?listsView():koroksView()}
    </section>`;}registerPane({'id':'weapons','order':0x3c,'icon':'inv-weapon'+'s','label':_845361p(0x16a),'wide':!![],'render':render});