/*! Sheikah+ © 2026 mikezheng. All rights reserved. This file is compiled output: no part of it may be reproduced, distributed or modified without prior written permission, and it may not be used to train machine learning or AI models. Unofficial fan project, not affiliated with or endorsed by Nintendo. The Legend of Zelda: Breath of the Wild is a trademark of Nintendo. */
function _c92ea7b(a,b){a=a-(-0x2*0x3bb+0x10*0x131+-0xaf4);const c=_c92ea7a();let d=c[a];if(_c92ea7b['VIUxdn']===undefined){var e=function(h){const i='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=';let j='',l='';for(let m=-0x30d*0x7+0x16da+-0x17f*0x1,n,o,p=0x229e+-0x179+-0x1*0x2125;o=h['charAt'](p++);~o&&(n=m%(-0xb7d*0x3+0x5a5*-0x1+-0x1*-0x2820)?n*(0x1*-0x1767+-0x193e+0x30e5)+o:o,m++%(-0x7*-0x44f+0x1de1+-0xa01*0x6))?j+=String['fromCharCode'](0x1*-0xb03+-0x1f26+0x2*0x1594&n>>(-(-0x22e1*0x1+0x2054+-0x28f*-0x1)*m&0x1422+-0x23c7+0xfab)):0xdb8+-0x110a+0x5*0xaa){o=i['indexOf'](o);}for(let q=0x188b*-0x1+-0x1c1*0x10+0x349b,r=j['length'];q<r;q++){l+='%'+('00'+j['charCodeAt'](q)['toString'](-0x380*0x4+0x1*0x2063+-0x1253))['slice'](-(-0x1*0x188a+0x1514+0x378));}return decodeURIComponent(l);};_c92ea7b['CfSyPA']=e,_c92ea7b['wJMkFh']={},_c92ea7b['VIUxdn']=!![];}const f=c[-0x4*-0x97+-0x515+-0x2b9*-0x1];_c92ea7b['mOcDFz']!==f&&(_c92ea7b['wJMkFh']={},_c92ea7b['mOcDFz']=f);const g=_c92ea7b['wJMkFh'][a];return g===undefined?(d=_c92ea7b['CfSyPA'](d),_c92ea7b['wJMkFh'][a]=d):d=g,d;}function _c92ea7a(){const k=['ouD2terJvG','mJiYmdqXnLzty0LlzW','ChjPy2u','yMvLzgXL','mZbcD01UCeu','mteXmtCZmdjfwvvTzNe','DgfIBgu','BMfTzq','CcbeyxrH','ywn0B3i','DgfIBgvZ','DMfSDwu','nZe0ndjZB1vuwxa','mJqZmZy2oefKyKzJtG','mtmYmJi2EfvMC2zg','nwn6BwXkBW','qMvLzgXLifnOBW','CNvWzwuUC3zN','BgvUz3rO','u2HVCa','BwfW','y291BNq','nMrMreDQAa','zMLYC3q','A2v5CW','odaZmtm0mMrbqwPgua','mtuWnJy0ntbQt0P5BMC'];_c92ea7a=function(){return k;};return _c92ea7a();}const _c92ea7i=_c92ea7b;(function(a,b){const h=_c92ea7b,c=a();while(!![]){try{const d=-parseInt(h(0xaf))/(-0x233*0x9+-0x1f59+0x3325)+-parseInt(h(0xb1))/(-0x1e93+0x23b5+-0x520)*(parseInt(h(0xbe))/(-0xd67+-0x664*-0x1+0x1*0x706))+parseInt(h(0xb0))/(-0x24dd*0x1+-0x2ea*-0x1+0x21f7)*(-parseInt(h(0xb2))/(0x2*-0x9c5+0x2697*0x1+-0x1308))+-parseInt(h(0xb9))/(-0x4d3+-0x1*-0xc1+-0x1*-0x418)*(-parseInt(h(0xa8))/(-0xce5+-0x4*0x37f+0x1ae8))+-parseInt(h(0xbf))/(-0x1*0x2577+-0x4*-0x70d+-0x27*-0x3d)+-parseInt(h(0xbd))/(-0x24f1+0x2*-0xbc5+-0xa16*-0x6)+parseInt(h(0xa7))/(0x1aa7*-0x1+0x16*0x17b+0x7*-0xd7)*(parseInt(h(0xbc))/(0x1bd*-0x1+0x1bfb+-0x1*0x1a33));if(d===b)break;else c['push'](c['shift']());}catch(e){c['push'](c['shift']());}}}(_c92ea7a,0xe42c6+-0x6c0a9*0x1+0x6f7f3));import{asset}from'../core/assets.js';import{html}from'../core/html.js';import{t}from'../i18n/index.js';import{actorName}from'../services/msg.js';const RUPEE=asset('img/icons/'+_c92ea7i(0xb4));export function shopTable(a,b){const j=_c92ea7i,c=b[j(0xa9)]||a[j(0xba)],d=Object[j(0xbb)](a[j(0xad)]),e=a[j(0xaa)]||t(a[j(0xa6)]?j(0xb3)+j(0xab):j(0xb6));return html`
    <section>
      <h4 class="ui-section-title">${e}</h4>
      ${!a['beedle']&&d[j(0xb5)]>0x16da+0x15e9+-0x2a2*0x11?html`
        <div>
          <select class="ui-select mb-2" @change=${(f,g)=>b[j(0xa9)]=g[j(0xae)]}>
            ${d[j(0xb7)](f=>html`<option key=${f} value=${f} selected=${f===c}>${f}</option>`)}
          </select>
        </div>`:''}
      <table class="mb-2 w-full text-xs">
        <tbody>
          ${(a[j(0xad)][c]||[])['map']((f,g)=>html`
            <tr key=${g} class="border-b border-line last:border-0">
              <td class="py-1 pr-2 text-zinc-200">${actorName(f[j(0xac)])||f[j(0xac)]}</td>
              <td class="py-1 pr-2 text-right text-zinc-400 tabular-nums">${f[j(0xb8)]}</td>
              <td class="w-4 py-1"><img width="12" src=${RUPEE} alt=""></td>
              <td class="py-1 text-right text-zinc-200 tabular-nums">${f[j(0xc0)]}</td>
            </tr>`)}
        </tbody>
      </table>
    </section>`;}