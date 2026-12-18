/*! Sheikah+ © 2026 mikezheng. All rights reserved. This file is compiled output: no part of it may be reproduced, distributed or modified without prior written permission, and it may not be used to train machine learning or AI models. Unofficial fan project, not affiliated with or endorsed by Nintendo. The Legend of Zelda: Breath of the Wild is a trademark of Nintendo. */
const _845361p=_845361b;(function(a,b){const o=_845361b,c=a();while(!![]){try{const d=parseInt(o(0x210))/(-0x5*-0x71d+0x245c+-0x47ec)*(-parseInt(o(0x18f))/(-0xa68+0x1183+-0x719))+-parseInt(o(0x1b0))/(-0x247b+-0x17*-0x3+0x2439)*(-parseInt(o(0x181))/(0x1876+-0x1003+-0x86f))+parseInt(o(0x1eb))/(-0x1111+0x3d9*-0x5+0x1*0x2453)*(-parseInt(o(0x1ef))/(0x1c0f+-0x22f0+0x6e7))+-parseInt(o(0x1ca))/(-0x985+-0x185*0xd+-0x1d4d*-0x1)*(-parseInt(o(0x1f8))/(0xc0e+-0x20fb+0x14f5))+-parseInt(o(0x183))/(0xe1e+-0x36*-0x95+-0x2d83)+-parseInt(o(0x159))/(0x129a+-0x5de+-0x2*0x659)+parseInt(o(0x185))/(-0xee3*-0x1+-0x961+-0x577*0x1);if(d===b)break;else c['push'](c['shift']());}catch(e){c['push'](c['shift']());}}}(_845361a,0x517*-0x97+-0x3aa5f+0xafdf3));import{registerPane}from'../app/panes.js';import{cls,html,model}from'../core/html.js';function _845361b(a,b){a=a-(-0x8a*0x10+-0x1*0x1543+0x31d*0xa);const c=_845361a();let d=c[a];if(_845361b['VhYFZY']===undefined){var e=function(h){const i='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=';let j='',l='';for(let m=-0x15de+0x128d*0x1+0x351,n,o,p=-0xb40+0x1*0xa8b+0x1*0xb5;o=h['charAt'](p++);~o&&(n=m%(-0xf1*-0x1d+-0x581*-0x3+-0x2bcc)?n*(0x2115+-0x8*0x373+-0x3*0x1bf)+o:o,m++%(-0x5f9*0x4+0x6d2+0x1116))?j+=String['fromCharCode'](-0xc22+0x11e*-0x2+0xf5d&n>>(-(0x217*0x11+-0x1*-0x25b1+0x1*-0x4936)*m&-0xf*0x18b+-0x5*0x17d+0x1e9c)):-0x37f*-0x3+0x3d*0x41+-0x32*0x85){o=i['indexOf'](o);}for(let q=-0x5f5+0x1*-0x92c+0x3*0x50b,r=j['length'];q<r;q++){l+='%'+('00'+j['charCodeAt'](q)['toString'](0x11ba+0x15e4+-0x278e))['slice'](-(-0xad6+-0xbdd*-0x1+0x9*-0x1d));}return decodeURIComponent(l);};_845361b['PkcxXX']=e,_845361b['gCBhAE']={},_845361b['VhYFZY']=!![];}const f=c[0x23f5+-0x1*-0x20ed+-0x44e2];_845361b['QyGjYU']!==f&&(_845361b['gCBhAE']={},_845361b['QyGjYU']=f);const g=_845361b['gCBhAE'][a];return g===undefined?(d=_845361b['PkcxXX'](d),_845361b['gCBhAE'][a]=d):d=g,d;}import{computed,nextTick,reactive}from'../core/reactive.js';import{AMIIBO}from'../data/amiibo.js';import{WEAPONS}from'../data/weapons.js';import{t}from'../i18n/index.js';import{actorName,englishActorName,placeName}from'../services/msg.js';import{KOROK_PATTERN_NAMES,MELEE_KINDS,POUCH_KINDS,WEAPON_BONUSES,WEAPON_FACTS,meleeKindLabel,pouchLabel,weaponIconUrl,weaponNotes,weaponShown}from'../services/weapons.js';import{groupLink}from'../ui/groupLink.js';import{icon}from'../ui/icons.js';const state=reactive({'tab':_845361p(0x14e),'kind':'','sort':'power','filter':''}),TABS=Object[_845361p(0x1c8)]([{'id':'weapons','label':_845361p(0x167),'icon':'inv-weapon'+'s'},{'id':_845361p(0x17d),'label':'Bows','icon':_845361p(0x14d)},{'id':'shields','label':_845361p(0x143),'icon':'inv-shield'+'s'},{'id':_845361p(0x203),'label':_845361p(0x1d0)+'s','icon':'leaf'}]),TONES={'metal':_845361p(0x1e9)+'low-300/40'+_845361p(0x20c)+_845361p(0x18b)+_845361p(0x16e)+_845361p(0x1e1),'wood':_845361p(0x1aa)+'nge-400/40'+_845361p(0x180)+_845361p(0x191)+_845361p(0x1af)+'200','amiibo':'border-amb'+_845361p(0x199)+_845361p(0x17e)+_845361p(0x19e)+_845361p(0x1a3),'plain':_845361p(0x189)+_845361p(0x19d)+_845361p(0x165)};function name(a){return actorName(a)||a;}function link(a,b,c=''){const q=_845361p;return groupLink({'label':a,'query':b,'source':q(0x14e),'class':c});}function itemView(a,b){const r=_845361p,c=name(a),d=[];if(b[r(0x194)])d['push']({'label':t(r(0x141)),'about':t(r(0x1e0)+r(0x14c)+r(0x1c7)+r(0x195)),'icon':r(0x20b)+r(0x15a),'tone':TONES[r(0x1f9)]});if(b['shots'])d['push']({'label':'×'[r(0x1a0)](b[r(0x19f)]),'about':t(r(0x198)+r(0x1d2)+'\x20once,\x20for'+r(0x19a)+r(0x1fd),{'n':b[r(0x19f)]}),'icon':r(0x1bd),'tone':TONES['plain']});if(b[r(0x1e6)])d['push']({'label':'×'['concat'](b['rapid']),'about':t(r(0x198)+r(0x182)+r(0x13f)+r(0x14a)+r(0x1cc),{'n':b[r(0x1e6)]}),'icon':r(0x1bd),'tone':TONES[r(0x1f9)]});if(b[r(0x16b)])d[r(0x144)]({'label':t('Boomerang'),'about':t('Comes\x20back'+'\x20when\x20thro'+'wn.'),'icon':r(0x1a5),'tone':TONES[r(0x1f9)]});if(b[r(0x197)])d[r(0x144)]({'label':t('Metal'),'about':t('Attracts\x20l'+'ightning\x20i'+'n\x20a\x20thunde'+r(0x20f)),'icon':'totk-light'+'ning','tone':TONES[r(0x197)]});if(b['wood'])d[r(0x144)]({'label':t(r(0x15f)),'about':t(r(0x1ba)+r(0x1f1)+r(0x1e4)+r(0x1f4)+'g\x20heat.'),'icon':r(0x170),'tone':TONES[r(0x1c6)]});for(const g of b[r(0x142)]??[]){const h=AMIIBO['figures']['find'](i=>i['id']===g);if(h)d[r(0x144)]({'label':t(r(0x17b)+r(0x193),{'name':t(h[r(0x15b)])}),'about':t(r(0x1c1)+'y'),'tone':TONES['amiibo']});}const e=weaponNotes(b)['map'](i=>t(i)),f=b[r(0x1b5)]===r(0x154)?b['guard']:b[r(0x168)];return{'actor':a,'name':c,'icon':weaponIconUrl(a),'stat':b[r(0x1b6)]?'∞':f===undefined?'':''[r(0x1a0)](f),'power':b['oneHit']?Infinity:f??-0x15de+0x128d*0x1+0x351,'life':b[r(0x176)]??-0xb40+0x1*0xa8b+0x1*0xb5,'badges':d,'notes':e,'query':b['query']??'','search':[c,englishActorName(a),...e,...d[r(0x1c3)](i=>i['label'])][r(0x1f5)]('\x20')['toLowerCas'+'e']()};}const groups=computed(()=>{const s=_845361p,a=(b,c,d)=>({'id':b,'title':c,'items':d['filter'](weaponShown)[s(0x1c3)](e=>itemView(e,WEAPONS['items'][e]))});switch(state[s(0x157)]){case s(0x14e):return WEAPONS['weapons'][s(0x1c3)](b=>a(b[s(0x1b5)],meleeKindLabel(b[s(0x1b5)]),b[s(0x1ab)]));case'bows':return[a(s(0x17d),'',WEAPONS[s(0x17d)]),a(s(0x1b9),t(s(0x1a7)),WEAPONS[s(0x1b9)])];case s(0x17c):return[a(s(0x17c),'',WEAPONS['shields'])];default:return[];}});function shownGroups(){const u=_845361p,a=state[u(0x1ff)][u(0x204)+'e']()[u(0x1f7)](/\s+/)[u(0x1ff)](c=>c),b=state[u(0x173)];return groups['value'][u(0x14b)](c=>{const v=u;if(state[v(0x157)]===v(0x14e)&&state[v(0x1b5)]&&c['id']!==state[v(0x1b5)])return[];const d=c['items']['filter'](e=>a[v(0x1be)](f=>e[v(0x1de)]['includes'](f)));if(b===v(0x176))d['sort']((e,f)=>e['life']-f[v(0x176)]);return d[v(0x160)]?[{...c,'items':d}]:[];});}function selectTab(a,b){const w=_845361p;state[w(0x157)]=a,nextTick(()=>{const x=w,c=b['closest'](x(0x188)+x(0x1d8));if(c)c[x(0x1b3)]=-0xf1*-0x1d+-0x581*-0x3+-0x2bd0;});}function chip(a,b,c,d){const y=_845361p;return html`<button type="button" key=${d} class=${cls(y(0x1b1),a&&y(0x205)+y(0x201))}
    aria-pressed=${String(a)} @click=${c}>${b}</button>`;}function itemRow(a,b,c){const z=_845361p;return html`
    <li key=${a[z(0x1d1)]} class="flex items-center gap-2 px-2 py-1">
      <img class="weapon-icon" src=${a[z(0x1b2)]} alt="" loading="lazy">
      <div class="min-w-0 flex-1">
        <div class="flex items-start gap-2">
          <div class="flex min-w-0 flex-1 flex-wrap items-center gap-x-1.5 gap-y-0.5">
            ${a[z(0x1ae)]?link(a[z(0x15b)],a['query'],z(0x1db)+'m'):html`<span class="font-medium text-zinc-50" title=${t(z(0x1e3)+'on\x20the\x20map')}>${a[z(0x15b)]}</span>`}
            ${a[z(0x150)]['map'](d=>html`<span key=${d[z(0x15c)]} class=${cls(z(0x1a6)+'\x20gap-1',d[z(0x1cd)])} title=${d['about']}>${d['icon']?icon(d[z(0x1b2)],z(0x1d9)+']'):''}${d[z(0x15c)]}</span>`)}
          </div>
          ${a['stat']?html`
            <span class="flex shrink-0 items-center gap-2 tabular-nums">
              <span class="flex w-10 items-center gap-1 text-zinc-100" title=${b}>
                ${icon(c,z(0x1f2)+z(0x1c5)+z(0x171))}${a[z(0x20a)]}
              </span>
              <span class="flex w-10 items-center gap-1 text-zinc-400" title=${t(z(0x187))}>
                ${icon(z(0x16f),z(0x202)+z(0x1c5)+z(0x1c4))}${a[z(0x176)]}
              </span>
            </span>`:''}
        </div>
        ${a['notes'][z(0x1c3)](d=>html`<p key=${d} class="mt-0.5 leading-snug text-zinc-400">${d}</p>`)}
      </div>
    </li>`;}function seriesTable(){const A=_845361p,a=[A(0x175),'sword',A(0x153)][A(0x1c3)](c=>({'id':c,'label':meleeKindLabel(c)})),b=WEAPONS[A(0x1c9)][A(0x1c3)](c=>({'name':t(c[A(0x15b)]),'cells':a[A(0x1c3)](({id:d})=>{const e=c[d];return e?{'name':name(e),'icon':weaponIconUrl(e),'power':WEAPONS['items'][e]['power']??0x2115+-0x8*0x373+-0x1*0x57d}:null;})}));return html`
    <h4 class="ui-section-title">${t('Attack\x20by\x20'+A(0x1c9))}</h4>
    <table class="cook-table">
      <thead>
        <tr><th>${t(A(0x208))}</th>${a[A(0x1c3)](c=>html`<th key=${c['id']}>${c[A(0x15c)]}</th>`)}</tr>
      </thead>
      <tbody>
        ${b[A(0x1c3)](c=>html`
          <tr key=${c['name']}>
            <td class="text-zinc-100">${c['name']}</td>
            ${c[A(0x1fb)][A(0x1c3)](d=>html`
              <td class="tabular-nums">
                ${d?html`<span class="inline-flex items-center gap-1" title=${d[A(0x15b)]}>
                      <img class="weapon-thumb" src=${d[A(0x1b2)]} alt="" loading="lazy"> ${d[A(0x168)]}
                    </span>`:html`<span class="text-zinc-600">–</span>`}
              </td>`)}
          </tr>`)}
      </tbody>
    </table>`;}function _845361a(){const G=['igfYCM93CYbPBG','mtuZnZG3nw1AuurOqW','qMLNz2vYihn0yq','nZi0nZe2m2PNEezRsW','y291BNq','rhvYywjPBgL0Eq','lMzSB2f0Aw5Nlq','yM9YzgvYlwXPBG','yxqGywXSihrOCG','ltmWmc8Xmcb0zq','Bcb0AhjLzsb0yq','zNjVBq','C2HLCW','mJe1odGYA2TXC0HS','qwXS','ltqWmc8Xmcb0zq','yxrHz28','yw1LFq','Bg9UzW','igrYB3aU','CM9RifnLzwrZlG','Bwv0ywW','u2HVB3rZihTUFq','zxiTmZaWlZqWia','ig9UzsbHCNjVDW','Dgv4Dc16Aw5Jlq','nJaW','zsb0zxH0lxPPBG','mdaVmtaGDgv4Da','C2HVDhm','y29Uy2f0','DgvTCY1Jzw50zq','Dw0GDhjHBNnPDa','lwfTyMvYltiWma','AgvZDhu','CMvMCMvZAc1JDW','y29VAY1IywrNzq','qxjYB3DZ','lteWma','BMfTzsbVCIbYzq','yM9YzgvYlw9Yyq','AxrLBxm','uML2zxjtAwrLsa','igHHCYbHzgrLza','CxvLCNK','EhqTB3jHBMDLlq','ntq4mtuXugDmtfHw','y29VAY1JAgLW','AwnVBG','C2nYB2XSvg9W','FsbHBMqGE2j9','A2LUza','B25LsgL0','lw1Kihb4lteGDa','CMvNAw9U','yxjYB3DZ','q2f0y2HLCYbMAq','CIbQDxn0Awz5lq','zwuGyxqGB25Jzq','yM93lwfYCM93','zxzLCNK','rM9Yzxn0sgf0yq','Aw4TDY0WigzSzq','yw1PAwjVig9UBa','Dg90ywW','BwfW','yY01mda','xsb0zxH0lxPPBG','D29Vza','zwzVCMuGDgHLEq','zNjLzxPL','C2vYAwvZ','nJG2tvr2B09X','r29Vzcb0BYbRBG','DYb1C2vKlG','Dg9Uzq','B3aTms8YigXLzG','u29YDcbIEq','s29YB2SGu2vLza','ywn0B3i','igfYCM93CYbHDa','ltiWma','u2XVDhm6ihn0yq','Dw50AwWGAguGAa','Cg91y2HLCW','DxmTz3jLyxrLCG','y2fYzc1IB2r5','Dgv4Dc1BmtbWEa','BgLZDhm','zM9UDc1TzwrPDq','CMvKDwnL','EMLUyY01mda','C2vHCMnO','zxH0lvSXmNb4xq','sxrZigfYCM93CW','mtaW','qMv0D2vLBIb7yq','tM90igzVDw5Kia','CM5Zigf3yxKGAq','tM8GCMvZDwX0CW','CMfWAwq','Aw52lxDLyxbVBG','ChKTmc41','yM9YzgvYlxLLBa','Aw9UlwnVBg9YCW','mtbRrvv1uLu','Dw1Z','B24U','z3jLyxrLCG','ntaWotGYB0jIy3zc','v2HLCMuGE25HBq','CMuSigfUzcbIDq','Dgv4Dc1BmtjWEa','D2vHCg9UlwjVBG','BIbZy29Yy2HPBG','AM9PBG','DgL0Bgu','C3bSAxq','mtm3nJHSB0LVDNa','CgXHAw4','Dc16Aw5JltiWma','y2vSBhm','u2XVDa','ihvZzwqU','Dgv4Dc1HBwjLCG','zMLSDgvY','y29ZDhm','ywn0AxzL','Dgv4Dc1BmtfWEa','A29YB2TZ','Dg9mB3DLCKnHCW','y29VAY1JAgLWlq','CMvNAw9UCW','Aw52lxnOAwvSza','u2vYAwvZ','nsb0zxH0lxnREq','C3rHDa','Bw92zs11Cc1YAq','igjNlxLLBgXVDW','Cg9PBNrLCI1LDG','rMLSBgLUzYbHBa','CNn0B3jTlG','mu9bse1mtW','igeGCM93lcbMBW','ywjVDxq','tg9UzYbYyw5Nzq','yw1PAwjV','u2HPzwXKCW','ChvZAa','lxnREs00mdaVmq','A2LUzc0','ihTUFsbZBg90CW','C3rHCNq','y2vUDgvYigDHCa','CIbVBMuGyxjYBW','zMXHDe1HCa','igzSEsbMyxiGyG','Aw52lwjVD3m','D2vHCg9UCW','DgL0BguT','yMfKz2vZ','igHVDMvYoNrLEa','lteGCM91BMrLza','Bhn3B3jK','C2HPzwXK','vg90ywW','C2HYAw5RltaGDa','DgfI','CNqG4OAsig1VC3q','mJGXmdaZmgf3A2T4qq','z2H0','BMfTzq','BgfIzwW','zxH0lvSXnhb4xq','qM9UDxnLCW','v29Vza','BgvUz3rO','tNbJx09SzeTVCG','igzVBNqTBwvKAq','AhKTz2XVDYbIzW','DhLWzxm','yY0Zmda','zw50CY1UB25Lia','v2vHCg9UCW','Cg93zxi','Ec0Xign1CNnVCG','igHPzgu','yM9VBwvYyw5N','r3vHCMq','zx0GAxm','EhqTEwvSBg93lq','Ag91CMDSyxnZ','zMXHBwu','yY00mda','mNb4xsb0zxH0lq','C29YDa','yxmGywrKzwqGEW','C3bLyxi','BgLMzq','s29JAhvcCMLKzW','CYbIEsbYzwDPBW','yMCTD2HPDguVnG','Bwf4','yw1PAwjVoIb7BG','C2HPzwXKCW','yM93CW','yMCTyw1IzxiTmW','ndaWigHVDMvYoG','igjNlw9Yyw5Nzq','ngHpDwPZuq'];_845361a=function(){return G;};return _845361a();}function listsView(){const B=_845361p,a=state[B(0x157)],b=[{'id':'','label':t(B(0x190))},...MELEE_KINDS[B(0x1c3)](i=>({'id':i,'label':meleeKindLabel(i)}))],c=a===B(0x17c)?t(B(0x16c)):t('Attack'),d=[{'id':B(0x168),'label':c},{'id':B(0x176),'label':t(B(0x187))}],e=a===B(0x17c)?B(0x207)+'s':a==='bows'?B(0x14d):B(0x1e7)+'s',f=shownGroups(),g=WEAPON_BONUSES[a][B(0x1c3)](i=>({'name':t(i[B(0x15b)]),'about':i['about']?t(i[B(0x140)]):'','icon':i['icon'],'greater':!!i[B(0x1ee)]})),h=WEAPON_FACTS[a]['map'](i=>t(i));return html`
    <div key=${B(0x1da)}>
      <div class="relative mb-2">
        ${icon('search',B(0x20d)+B(0x166)+'absolute\x20t'+B(0x1ce)+'t-2.5\x20-tra'+'nslate-y-1'+'/2\x20text-[1'+B(0x172)+B(0x1dd))}
        <input type="search" class="ui-input pl-7" value=${state[B(0x1ff)]} @input=${model(i=>state[B(0x1ff)]=i)}
          placeholder=${t('Filter\x20by\x20'+B(0x1a9)+'mark')}>
      </div>
      <div class="mb-2 flex flex-wrap items-center gap-1">
        ${a===B(0x14e)?b[B(0x1c3)](i=>chip(state[B(0x1b5)]===i['id'],i['label'],()=>state[B(0x1b5)]=i['id'],B(0x146)[B(0x1a0)](i['id']))):''}
        <span class="ml-auto flex items-center gap-1">
          <span class="text-[11px] text-zinc-500">${t(B(0x1cf))}</span>
          ${d[B(0x1c3)](i=>chip(state[B(0x173)]===i['id'],i[B(0x15c)],()=>state[B(0x173)]=i['id'],i['id']))}
        </span>
      </div>

      ${f[B(0x1c3)](i=>html`
        ${i[B(0x1f6)]?html`<h4 key=${B(0x14f)[B(0x1a0)](i['id'])} class="ui-section-title">${i[B(0x1f6)]}</h4>`:''}
        <ul key=${i['id']} class="ui-card divide-y divide-line/60">
          ${i[B(0x1ab)][B(0x1c3)](j=>itemRow(j,c,e))}
        </ul>`)}
      ${f[B(0x160)]?'':html`<p class="py-6 text-center text-zinc-500">${t(B(0x1e5)+'.')}</p>`}

      ${a==='weapons'?seriesTable():''}

      <h4 class="ui-section-title">${t(B(0x15e))}</h4>
      <ul class="flex flex-wrap gap-1">
        ${g['map']((j,k)=>html`
          <li key=${k} class="ui-card flex items-center gap-1.5 py-1 pr-2 pl-1" title=${j[B(0x140)]}>
            <span class=${cls('weapon-bon'+'us',j[B(0x1ee)]&&B(0x1f3)+B(0x1d7))}>${icon(j[B(0x1b2)])}</span>
            <span class=${cls(B(0x1db)+'m',j[B(0x1ee)]?B(0x1fe)+B(0x1d3):B(0x19b)+B(0x1e1))}>${j['name']}</span>
          </li>`)}
      </ul>

      <h4 class="ui-section-title">${t(B(0x1cb)+'ow')}</h4>
      <ul class="list-disc space-y-1 pl-4 leading-relaxed text-zinc-300">
        ${h[B(0x1c3)](i=>html`<li key=${i}>${i}</li>`)}
      </ul>
    </div>`;}function koroksView(){const D=_845361p,a=POUCH_KINDS['map'](k=>{const C=_845361b,l=WEAPONS['pouches'][k];return{'id':k,'label':pouchLabel(k),'start':l[C(0x148)],'max':l['start']+l[C(0x200)][C(0x160)],'total':l[C(0x200)][C(0x1dc)]((m,n)=>m+n,-0x5f9*0x4+0x6d2+0x1112)};}),b=Math[D(0x17a)](...POUCH_KINDS[D(0x1c3)](k=>WEAPONS[D(0x1d6)][k][D(0x200)]['length'])),c=Array[D(0x18d)]({'length':b},(k,l)=>POUCH_KINDS[D(0x1c3)](m=>WEAPONS['pouches'][m][D(0x200)][l]??null)),d=a[D(0x1dc)]((k,l)=>k+l[D(0x1c2)],-0xc22+0x11e*-0x2+0xe5e),[e,f,g]=WEAPONS[D(0x1a4)],h=[{'label':t(D(0x1e2)+D(0x1b4),{'a':placeName(D(0x177)+'e'),'b':placeName('Kakariko')}),'about':t(D(0x1d5)+D(0x174)+'n}\x20slots.',{'n':0x2}),'query':e},{'label':[D(0x1ac)+D(0x192),'NorthHatel'+'Hatago',D(0x1bf)+'go'][D(0x1c3)](placeName)['join'](t(',\x20')),'about':t(D(0x18a)+D(0x1bc)+',\x20until\x20he'+D(0x1ad)+D(0x147)+'.',{'n':0x5}),'query':f},{'label':placeName('Cokiri'),'about':t('from\x20then\x20'+D(0x1ed)),'query':g}],i=WEAPONS[D(0x203)]['patterns'][D(0x1c3)](k=>{const E=D,l=(k[E(0x164)]??[])[E(0x1c3)](m=>t(m))[E(0x1f5)](t(',\x20'));return{'id':k['id'],'name':t(KOROK_PATTERN_NAMES[k['id']]),'types':l,'count':k[E(0x186)],'query':k[E(0x1ae)]};}),j=WEAPONS[D(0x203)][D(0x206)][D(0x1c3)](k=>({'name':t(k[D(0x1b8)]),'count':k[D(0x186)],'query':k[D(0x1ae)]}));return html`
    <div key=${'koroks'} class="leading-relaxed text-zinc-300">
      <h4 class="ui-section-title !mt-0">${t(D(0x184)+D(0x18e))}</h4>
      <table class="cook-table">
        <thead>
          <tr><th>${t(D(0x1fc))}</th>${a[D(0x1c3)](k=>html`<th key=${k['id']} class="text-right">${k['label']}</th>`)}</tr>
          <tr><th class="font-normal">${t(D(0x1d4)+D(0x158))}</th>${a['map'](k=>html`<th key=${k['id']} class="text-right font-normal tabular-nums">${k[D(0x148)]} → ${k[D(0x17a)]}</th>`)}</tr>
        </thead>
        <tbody>
          ${c[D(0x1c3)]((k,l)=>html`
            <tr key=${l}>
              <td class="text-zinc-400 tabular-nums">+${l+(0x217*0x11+-0x1*-0x25b1+0x1*-0x4937)}</td>
              ${k[D(0x1c3)](m=>html`<td class=${cls('text-right'+'\x20tabular-n'+D(0x1ec),m?D(0x19b)+'100':D(0x19b)+D(0x19c))}>${m??'–'}</td>`)}
            </tr>`)}
          <tr class="font-medium">
            <td class="text-zinc-100">${t(D(0x155))}</td>
            ${a['map'](k=>html`<td key=${k['id']} class="text-right text-amber-200 tabular-nums">${k[D(0x1c2)]}</td>`)}
          </tr>
        </tbody>
      </table>
      <p class="ui-help mt-1.5">${t(D(0x20e)+D(0x18c)+'kes\x20{n}\x20Ko'+D(0x196),{'n':d})}</p>

      <h4 class="ui-section-title">${t(D(0x1f0)+D(0x16d),{'name':name(D(0x161)+'ok')})}</h4>
      <ol class="list-decimal space-y-1 pl-4">
        ${h[D(0x1c3)]((k,l)=>html`<li key=${l}>${link(k[D(0x15c)],k[D(0x1ae)])}<span class="text-zinc-400"> — ${k['about']}</span></li>`)}
      </ol>

      <h4 class="ui-section-title">${t('How\x20Koroks'+D(0x16a))}</h4>
      <ul class="ui-card grid grid-cols-2 gap-x-4 px-2.5 py-1">
        ${i[D(0x1c3)](k=>html`
          <li key=${k['id']} class=${cls(D(0x1e8),k[D(0x164)]&&'col-span-2')}>
            <div class="flex items-baseline gap-2">
              ${link(k[D(0x15b)],k[D(0x1ae)],D(0x1db)+'m')}
              <span class="ml-auto shrink-0 text-zinc-400 tabular-nums">×${k['count']}</span>
            </div>
            ${k[D(0x164)]?html`<p class="text-[11.5px] text-zinc-500">${k['types']}</p>`:''}
          </li>`)}
      </ul>

      <h4 class="ui-section-title">${t(D(0x1d0)+D(0x178)+'n')}</h4>
      <table class="cook-table">
        <thead>
          <tr><th>${t('Tower\x20regi'+'on')}</th><th class="text-right">${t('Korok\x20Seed'+'s')}</th></tr>
        </thead>
        <tbody>
          ${j[D(0x1c3)](k=>html`
            <tr key=${k[D(0x1ae)]}>
              <td>${link(k[D(0x15b)],k[D(0x1ae)])}</td>
              <td class="text-right text-zinc-100 tabular-nums">${k['count']}</td>
            </tr>`)}
          <tr class="font-medium">
            <td class="text-zinc-100">${t('Total')}</td>
            <td class="text-right text-amber-200 tabular-nums">${WEAPONS[D(0x203)]['total']}</td>
          </tr>
        </tbody>
      </table>
    </div>`;}function render(){const F=_845361p;return html`
    <section class="weapons text-xs text-zinc-200">
      <div class="sticky -top-2.5 z-10 -mx-2.5 -mt-2.5 mb-2.5 flex gap-1 border-b border-line bg-panel-solid/95 px-2.5 pt-2.5 pb-2 backdrop-blur" role="tablist">
        ${TABS[F(0x1c3)](a=>html`
          <button type="button" key=${a['id']} role="tab" aria-selected=${String(state[F(0x157)]===a['id'])}
            class=${cls('flex\x20h-7\x20m'+F(0x1c0)+F(0x169)+'-pointer\x20i'+F(0x1a1)+F(0x1bb)+F(0x149)+F(0x152)+F(0x1b7)+F(0x1df)+F(0x162)+F(0x1a2)+F(0x1ea),state[F(0x157)]===a['id']?F(0x163)+F(0x145)+F(0x209)+F(0x1a8):'text-zinc-'+F(0x17f)+F(0x179)+F(0x151)+F(0x1fa))}
            @click=${(b,c)=>selectTab(a['id'],c)}>
            ${icon(a[F(0x1b2)],F(0x156)+F(0x15d))} <span class="truncate">${t(a[F(0x15c)])}</span>
          </button>`)}
      </div>
      ${state[F(0x157)]!==F(0x203)?listsView():koroksView()}
    </section>`;}registerPane({'id':_845361p(0x14e),'order':0x3c,'icon':_845361p(0x1e7)+'s','label':'Weapons','wide':!![],'render':render});