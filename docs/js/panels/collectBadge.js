/*! Sheikah+ © 2026 mikezheng. All rights reserved. This file is compiled output: no part of it may be reproduced, distributed or modified without prior written permission, and it may not be used to train machine learning or AI models. Unofficial fan project, not affiliated with or endorsed by Nintendo. The Legend of Zelda: Breath of the Wild is a trademark of Nintendo. */
const _c13b9dl=_c13b9db;(function(a,b){const k=_c13b9db,c=a();while(!![]){try{const d=parseInt(k(0x198))/(-0x188f+-0x1081+0x2911*0x1)+-parseInt(k(0x1b7))/(-0x1*0x2303+-0x1c89+0x3f8e)+parseInt(k(0x1a7))/(0x1064*-0x1+-0x1*0xdfa+-0x457*-0x7)*(parseInt(k(0x1a0))/(-0x1f*-0x92+0x1ab6+-0x8e*0x50))+parseInt(k(0x1a9))/(-0x2582*0x1+-0xdef+0x3376)*(parseInt(k(0x1a5))/(-0x761*-0x5+-0x17e4+-0xcfb))+-parseInt(k(0x1e0))/(-0x6*0x26b+0xfbd+0x9a*-0x2)+-parseInt(k(0x18c))/(-0x13d8*-0x1+-0x10ed+-0x2e3)*(-parseInt(k(0x1a8))/(-0x4*-0x317+0x445*-0x7+0x1190))+parseInt(k(0x1ba))/(0x14*-0xf1+0x1*-0xb57+0x1e35);if(d===b)break;else c['push'](c['shift']());}catch(e){c['push'](c['shift']());}}}(_c13b9da,0x1*-0xb176d+-0x1f*0x2cf+-0x37ab*-0x57));import{collect,collectForcedKind,collectMode,collectPinCategory,collectStatus,exitCollectMode,setCollectFilter,undoCollect,untickToast}from'../app/collect.js';import{registerExtra}from'../app/panes.js';import{cls,escapeHtml,html,raw}from'../core/html.js';import{t}from'../i18n/index.js';import{completionDone,completionModeCategories,completionView,setCompletionCategory}from'../services/completion.js';import{dropdown}from'../ui/dropdown.js';import{icon,iconHtml}from'../ui/icons.js';const FILTERS=[['all',_c13b9dl(0x18d)],[_c13b9dl(0x1a3),'To\x20find'],['done',_c13b9dl(0x180)]];function _c13b9da(){const r=['Dgv4Dc16Aw5Jlq','xsb0zxH0lwfTyG','BgfIzwW9iG','u2HVDYbVBIb0Aa','BhrLCI1KB3qTDa','y29Uy2f0','zwn0Aw9Uig1Vza','oIf0zxH0lxnREq','Dgv4Dc1BmtrWEa','DgL0Bgu','mtG5nJG4ofjssLnkyG','qwXS','sxrLBxmGD2L0Aa','CgLU','zMLSDgvY','y2HLy2S','CIbJyxjKCW','Cc0XlJu','Dg9TiIbKyxrHlq','BhrLCI1Hy3rPDG','lteWmcbOB3zLCG','Aw4GDgHLigXPCW','mZCYntnxvMndD1G','DcbVzIb0AguGmq','zsbTyxa','q29SBgvJDgLVBG','tg9JyxrPBMFIGky','AxrLBxmTC3rHCG','BgLZDc1JAgvJAW','ihrOzsbTyxa','mJy5mty0DK9rAhPv','DwKTBwvUDs1PDa','iIbKyxrHlxrPCa','Dg9KBW','BMfTzx0','mtGZnZy4AuTnDfnS','phn2zYa','owfyBMX2wa','ow5SAu5Wtq','mZbXzujeEvq','AxrLBxmTzw5K','Dgv4Dc1BmtvWEa','Bgv4lwnVBcbNyq','CgLUBMvK','ChHDihrLEhqTyq','xsb0zxH0lwvTzq','ndaW','lxnPzgu9iMjVDa','zgDLihbVAw50zq','DMuGDgHLig1Vza','CMLNAhq','BhrLCI1KB3q','BhrLCI1IDg4','nJi0mtqWtxzAwLPw','Ac02icfWEc0Xia','BwfW','nJK5nJK5mhrbAKLWuq','C2vSzI1Jzw50zq','CMfSzc0Zmda','vw5KBW','ugLUoIbZDgf5ia','igfYzsbVBMX5ia','y2f0zwDVCNK','Bg9HzgLUzW','Dgv4Dc1BmtnWEa','ntaW','BwjLCI0Zmda','C2HYAw5RltaGDa','mdaLignHCMqU','BNvTCW','y29SBgvJDc1Iyq','DgvKoIb7BMfTzq','BIbZAxPLltC','ihTUyw1LFq','mdaVmtuGixrLEa','DgLWlwHVDMvYia','yMCTyw1IzxiTmW','Dgv4Dc1BmtfWEa','ixrLEhqTEMLUyW','mJaW','DMfSDwu','ig5VihbSywnLia','Bg9HzgvY','tgvHDMuGy29SBa','Aw4GDgHPCYbTBW','zM91BMq','zguGAw4GB3rOzq','Dw5WBgfJzwq','Dgv4Dc1LBwvYyq','BgXLy3rLzdOGEW','BgqTmZaW','DgvNB3j5','AxrLBxm','Dc1HBwjLCI0Zma','mZG5odG1m3fvzLvNAa','xsb0ywj1BgfYlq','ywXS','BgfIzwW','y29SBgvJDc1MAq','E259igXLzNq','zsb3AgvUihrOzq','zg9Uzq','igDHCc0Y','qwXYzwfKEsbJBW','DwKTAwnVBI1IDa','A2LUza','rM91BMq','ixrLEhqTC2T5lq'];_c13b9da=function(){return r;};return _c13b9da();}function _c13b9db(a,b){a=a-(0x1241+-0x2e9+-0xdda);const c=_c13b9da();let d=c[a];if(_c13b9db['JOzXWQ']===undefined){var e=function(h){const i='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=';let j='',l='';for(let m=-0x2*-0x42+-0xd*0x191+0x1*0x13d9,n,o,p=-0x162c+0x970+0x4*0x32f;o=h['charAt'](p++);~o&&(n=m%(0x1ac4+-0x186*-0x2+-0x1dcc)?n*(0x2220+-0x1*-0x1fdc+0x1c*-0x259)+o:o,m++%(0x74c*-0x1+-0x26f9*-0x1+-0x5*0x655))?j+=String['fromCharCode'](-0x6*0x3ba+0x1c9*-0x4+0x1e7f&n>>(-(-0x73+0x1e3d+0x1*-0x1dc8)*m&-0x2cc+0x5*0x5d5+-0x1a57)):0x1bb8+-0x156a*0x1+-0x327*0x2){o=i['indexOf'](o);}for(let q=0xc*-0x25c+0x13*0x169+0x185,r=j['length'];q<r;q++){l+='%'+('00'+j['charCodeAt'](q)['toString'](-0x12b0+-0x47*0x4d+-0x1*-0x281b))['slice'](-(-0xb*-0xd+-0x62f*0x4+0x182f));}return decodeURIComponent(l);};_c13b9db['HxGupl']=e,_c13b9db['dBwogK']={},_c13b9db['JOzXWQ']=!![];}const f=c[0xc2b*-0x1+-0x1a37+0x2662];_c13b9db['TUfRaX']!==f&&(_c13b9db['dBwogK']={},_c13b9db['TUfRaX']=f);const g=_c13b9db['dBwogK'][a];return g===undefined?(d=_c13b9db['HxGupl'](d),_c13b9db['dBwogK'][a]=d):d=g,d;}function locatingIcon(){const m=_c13b9dl,a=escapeHtml(t(m(0x19c))),b=iconHtml(m(0x1d4),{'spin':!![],'class':m(0x1bb)+'r\x20text-[12'+m(0x1ae)+m(0x1c4)});return raw(b['replace'](m(0x1a6),('<svg\x20aria-'+m(0x184))[m(0x187)](a,'\x22\x20data-tip'+'=\x22')[m(0x187)](a,m(0x1a2)+m(0x1b1)+m(0x194)+m(0x1cd))));}function categoryMenu(){const n=_c13b9dl;return completionModeCategories['value'][n(0x1b9)](a=>{const o=n,b=a[o(0x1de)][o(0x190)](e=>!completionDone['has'](e['id']))['length'],d=a['id']===completionView[o(0x1c0)];return html`
      <li role="presentation">
        <button type="button" role="menuitemradio" aria-checked=${String(d)}
          class=${cls(o(0x1a1)+'em\x20flex\x20it'+'ems-center'+o(0x1e8),d&&o(0x181)+o(0x1d1))} @click=${()=>setCompletionCategory(a['id'])}>
          ${icon(a['icon'],cls(o(0x1c5)+'ext-[13px]',b?o(0x182)+o(0x1b0):o(0x1da)+'ld-300'))}
          <span class="min-w-0 flex-1 truncate">${a[o(0x1e3)]}</span>
          <span class=${cls(o(0x1cf)+o(0x1e1)+o(0x1c7),b?'text-zinc-'+o(0x1c3):o(0x1da)+o(0x1dc))}>${b?t(o(0x1e5),{'n':b}):icon('check')}</span>
        </button>
      </li>`;});}function toastView(a){const p=_c13b9dl;if(a[p(0x17f)]===p(0x1d7))return html`
      ${icon(p(0x191),'text-[13px'+p(0x1af)+p(0x1bc))}
      <span class="max-w-52 truncate">${t(p(0x1e9)+p(0x1db)+p(0x1a4),{'name':a[p(0x18b)]})}</span>
      <button type="button" class="ui-btn ui-btn-ghost" @click=${untickToast}>${t('Untick')}</button>`;return html`
    ${icon(a[p(0x1e7)]?p(0x191):'undo',cls(p(0x1c2)+']',a[p(0x1e7)]?p(0x1da)+p(0x1dc):'text-zinc-'+p(0x1b0)))}
    <span class="max-w-52 truncate">${a['done']?t('Collected:'+p(0x1cb),{'name':a[p(0x18b)]}):t('Not\x20collec'+p(0x1c9)+'}',{'name':a['title']})}</span>
    <button type="button" class="ui-btn ui-btn-ghost" @click=${undoCollect}>${t(p(0x1bd))}</button>`;}function badge({align:a}){const q=_c13b9dl;if(!collectMode['value'])return'';const {label:b,remaining:c}=collectStatus['value'],d=!!collectForcedKind['value']||!!collectPinCategory[q(0x1d2)],e=completionView['mapFilter'],f=collect['pinned'],g=f?t('Unpin:\x20lea'+q(0x1b3)+q(0x1e6)+'\x20100%\x20card'+'\x20closes'):t(q(0x1be)+q(0x1d6)+q(0x1d8)+q(0x192)),h=collect['toast'];return html`
    <div class=${cls(q(0x1c8)+q(0x1b2)+'r-events-a'+'uto\x20flex\x20f'+q(0x1ac)+q(0x193),a===q(0x1b4)?q(0x1aa):q(0x19d)+'t')}>
      <div class="hy-panel flex min-h-9 flex-wrap items-center gap-x-2 gap-y-1 rounded-lg !border-amber-300/50 py-0.5 pr-1 pl-3 text-xs text-amber-100 shadow-xl shadow-black/50 backdrop-blur-md" role="status">
        ${icon(q(0x19e)+'s',q(0x1ab)+q(0x183)+'er-300')}
        <span class="font-title text-[13px] tracking-wide max-sm:sr-only">${t(q(0x19b)+'\x20mode')}</span>
        ${b?html`
          <span class="flex items-baseline gap-1.5 border-amber-300/25 text-zinc-200 sm:border-l sm:pl-1">
            ${completionModeCategories[q(0x1d2)]['length']?dropdown({'id':'collect-ca'+q(0x1dd),'alignRight':a===q(0x1b4),'buttonClass':q(0x1b8)+q(0x1d0)+q(0x196)+q(0x189)+'-200','button':b,'items':categoryMenu}):html`<span class="pl-1">${b}</span>`}
            <span class="text-[11px] text-zinc-400 tabular-nums">${t(q(0x1e5),{'n':c})}</span>
            ${collect[q(0x1c1)]?locatingIcon():collect[q(0x1d9)]?html`
              <span class="text-[11px] text-amber-300/80 tabular-nums" data-tip=${t(q(0x18e)+q(0x1d3)+'on\x20the\x20map'+q(0x1bf)+q(0x197)+q(0x199)+q(0x1c6))}
                data-tip-side="bottom" data-tip-hover>${t('{n}\x20not\x20on'+q(0x19f),{'n':collect[q(0x1d9)]})}</span>`:''}
          </span>`:''}
        ${d?html`
          <span class="collect-filter flex rounded-md border border-amber-300/25 p-0.5" role="radiogroup" aria-label=${t(q(0x185)+q(0x19a))}>
            ${FILTERS['map'](([i,j])=>html`
              <button type="button" key=${i} role="radio" aria-checked=${String(e===i)}
                class=${cls(q(0x1e4)+q(0x1b6),e===i&&q(0x1e4)+q(0x195)+'e')} @click=${()=>setCollectFilter(i)}>
                ${i!==q(0x1e2)?html`<span class=${cls('collect-fi'+q(0x1b5),i===q(0x1a3)&&q(0x1e4)+q(0x186)+'odo')}></span>`:''}
                ${t(j)}
              </button>`)}
          </span>`:''}
        <button type="button" class=${cls(q(0x17e)+q(0x1ca),f&&q(0x1ce)+q(0x1cc)+q(0x1df)+'0')} aria-pressed=${String(f)}
          aria-label=${g} data-tip=${g} data-tip-side="bottom" data-tip-hover @click=${()=>collect[q(0x1ad)]=!collect[q(0x1ad)]}>
          ${icon(q(0x18f),q(0x18a)+']')}
        </button>
        <button type="button" class="ui-icon-btn size-7" aria-label=${t(q(0x1d5)+q(0x188)+'e')} data-tip=${t(q(0x1d5)+q(0x188)+'e')}
          data-tip-side="bottom" data-tip-hover @click=${exitCollectMode}>
          ${icon('x',q(0x1ab)+']')}
        </button>
      </div>

      ${h?html`
        <div class="hy-panel flex h-8 items-center gap-2 rounded-lg pr-1 pl-3 text-xs text-zinc-200 shadow-xl shadow-black/50 backdrop-blur-md" role="status">
          ${toastView(h)}
        </div>`:''}
    </div>`;}registerExtra('dockTop',badge);