/*! Sheikah+ © 2026 mikezheng. All rights reserved. This file is compiled output: no part of it may be reproduced, distributed or modified without prior written permission, and it may not be used to train machine learning or AI models. Unofficial fan project, not affiliated with or endorsed by Nintendo. The Legend of Zelda: Breath of the Wild is a trademark of Nintendo. */
const _c92ea7i=_c92ea7b;function _c92ea7b(a,b){a=a-(0x4e3+-0x18b2*0x1+0x15a3);const c=_c92ea7a();let d=c[a];if(_c92ea7b['fBQAyr']===undefined){var e=function(h){const i='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=';let j='',l='';for(let m=-0xee2+-0x49*-0xb+0x1*0xbbf,n,o,p=-0x22b6+-0x3d*0x13+0x273d;o=h['charAt'](p++);~o&&(n=m%(0x1*-0x277+-0x15b6+-0x1*-0x1831)?n*(0xf49+0x179d+-0xce2*0x3)+o:o,m++%(0x8fd*0x2+0x297*-0xf+0x14e3*0x1))?j+=String['fromCharCode'](-0x189d+-0xd9e+0x273a&n>>(-(0x17*0xf4+-0x5de+-0x4f*0x34)*m&-0x1*-0x584+-0xf7b+0x9fd)):0x6*0x4ee+0x1110+-0x2ea4){o=i['indexOf'](o);}for(let q=-0x47d*-0x1+0x65b+-0xad8,r=j['length'];q<r;q++){l+='%'+('00'+j['charCodeAt'](q)['toString'](-0x30*0x9d+-0x2*-0x11d7+-0x62e))['slice'](-(-0x1a97+-0x214*-0x2+-0xf*-0x17f));}return decodeURIComponent(l);};_c92ea7b['nDPIrN']=e,_c92ea7b['WtePTl']={},_c92ea7b['fBQAyr']=!![];}const f=c[-0x234f+-0x317*0x5+0x32c2];_c92ea7b['Evfedg']!==f&&(_c92ea7b['WtePTl']={},_c92ea7b['Evfedg']=f);const g=_c92ea7b['WtePTl'][a];return g===undefined?(d=_c92ea7b['nDPIrN'](d),_c92ea7b['WtePTl'][a]=d):d=g,d;}(function(a,b){const h=_c92ea7b,c=a();while(!![]){try{const d=parseInt(h(0x1ec))/(-0x3f*-0x51+-0x11ca+-0x224)*(-parseInt(h(0x1e2))/(-0x1fd3+0x6c2+-0x395*-0x7))+parseInt(h(0x1d4))/(-0x11d8+0x6*-0x4c+-0xb*-0x1c9)+-parseInt(h(0x1da))/(-0x133a+0x21b5*0x1+-0xe77)*(parseInt(h(0x1ea))/(-0x25*0x1f+-0x1495+0x1*0x1915))+parseInt(h(0x1dd))/(0x2467*0x1+0x239f+-0x4800)*(-parseInt(h(0x1e0))/(-0x2444+0xe*0xf8+-0xb*-0x211))+-parseInt(h(0x1ed))/(-0x1*0x985+0x1952+-0xfc5)+-parseInt(h(0x1dc))/(0x199a+-0x1468+0x529*-0x1)+-parseInt(h(0x1db))/(-0xd*-0xe2+0x1e85+0x29f5*-0x1)*(-parseInt(h(0x1e4))/(-0x1*-0x1a3f+0x16e*0x1+-0x49b*0x6));if(d===b)break;else c['push'](c['shift']());}catch(e){c['push'](c['shift']());}}}(_c92ea7a,-0xbb104+0x18f40+-0x7b*-0x24e6));import{asset}from'../core/assets.js';function _c92ea7a(){const k=['mtaZota4offqANfKBW','y291BNq','nZDpyLbbu0e','CNvWzwuUC3zN','BgvUz3rO','DMfSDwu','ywn0B3i','u2HVCa','mtGZodmZnxL0veXgsq','zMLYC3q','muXHufHgvq','ntaYmJu2txf3AunM','mta5oteXmgLpD1ziBW','BwfW','A2v5CW','BMfTzq','DgfIBgu','yMvLzgXL','oejSrhbeEa','ndaXmdy1mg1tzgjkrq','ndK4mdC2mK9JrNbJCa','ndGYotm1og1Mq0vlzW','DgfIBgvZ','ChjPy2u','n2DZz1HsBG','CcbeyxrH'];_c92ea7a=function(){return k;};return _c92ea7a();}import{html}from'../core/html.js';import{t}from'../i18n/index.js';import{actorName}from'../services/msg.js';const RUPEE=asset('img/icons/'+_c92ea7i(0x1e5));export function shopTable(a,b){const j=_c92ea7i,c=b[j(0x1d8)]||a[j(0x1eb)],d=Object[j(0x1d6)](a[j(0x1de)]),e=a[j(0x1d7)]||t(a[j(0x1d9)]?'Beedle\x20Sho'+j(0x1e1):j(0x1e9));return html`
    <section>
      <h4 class="ui-section-title">${e}</h4>
      ${!a[j(0x1d9)]&&d[j(0x1e6)]>-0x24f8+0x2*0x9bd+0x117f?html`
        <div>
          <select class="ui-select mb-2" @change=${(f,g)=>b[j(0x1d8)]=g[j(0x1e7)]}>
            ${d[j(0x1d5)](f=>html`<option key=${f} value=${f} selected=${f===c}>${f}</option>`)}
          </select>
        </div>`:''}
      <table class="mb-2 w-full text-xs">
        <tbody>
          ${(a['tables'][c]||[])[j(0x1d5)]((f,g)=>html`
            <tr key=${g} class="border-b border-line last:border-0">
              <td class="py-1 pr-2 text-zinc-200">${actorName(f[j(0x1e8)])||f[j(0x1e8)]}</td>
              <td class="py-1 pr-2 text-right text-zinc-400 tabular-nums">${f[j(0x1e3)]}</td>
              <td class="w-4 py-1"><img width="12" src=${RUPEE} alt=""></td>
              <td class="py-1 text-right text-zinc-200 tabular-nums">${f[j(0x1df)]}</td>
            </tr>`)}
        </tbody>
      </table>
    </section>`;}