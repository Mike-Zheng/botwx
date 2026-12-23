/*! Sheikah+ © 2026 mikezheng. All rights reserved. This file is compiled output: no part of it may be reproduced, distributed or modified without prior written permission, and it may not be used to train machine learning or AI models. Unofficial fan project, not affiliated with or endorsed by Nintendo. The Legend of Zelda: Breath of the Wild is a trademark of Nintendo. */
import{ARMOR,ARMOR_GUIDE,CATALOG_ROOT,COMPENDIUM_GROUPS,COMPLETION_SECTIONS,COOKING,REGIONS,actorName,actorsQuery,asset,bus,catalogCategoryLabel,catalogImageUrl,categoryItemIds,cls,completionDone,completionFromSave,completionView,computed,downloadText,dropdown,englishActorName,ensureCompletion,exportCompletion,findCatalogEntry,findItemPlaces,getLang,groupColor,groupOf,hasGameText,html,icon,importCompletion,infoTip,isDlcActor,isPending,loadCatalog,loadGameData,markRaw,model,msg,nextTick,parseCompletionExport,placeName,raw,reactive,registerPane,setCompletionCategory,setCompletionDone,setCompletionMode,settings,t,toggleGroup}from"./chunk-ST2KHFC3.js";(function(a,b){const i=_e39652b,c=a();while(!![]){try{const d=-parseInt(i(512))/(10*349+2*-4923+6357*1)*(-parseInt(i(471))/(1272*2+-14*426+3422))+parseInt(i(469))/(-3993+3178+-818*-1)*(-parseInt(i(455))/(689*-3+-2*1981+6033))+-parseInt(i(448))/(-2119+-164*-56+-7060)*(-parseInt(i(457))/(1*-1751+-1*-7189+-5432))+-parseInt(i(499))/(9478+-3*839+-3477*2)*(-parseInt(i(465))/(2004*1+-239*26+222*19))+parseInt(i(486))/(-2391*2+1*9276+-4485)*(-parseInt(i(444))/(-1049*-2+-7334+122*43))+parseInt(i(441))/(-1789*-5+4*-1889+53*-26)+parseInt(i(516))/(8859+9239+9043*-2)*(-parseInt(i(481))/(7696+5832+-13515));if(d===b)break;else c["push"](c["shift"]())}catch(e){c["push"](c["shift"]())}}})(_e39652a,1*-493943+-965716+2051313);function _e39652b(a,b){a=a-(-1067+885+623);const c=_e39652a();let d=c[a];if(_e39652b["bPkOGG"]===void 0){var e=function(h){const i="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=";let j="",l="";for(let m=-514+-8762+9276,n,o,p=-108*-58+1*6934+-13198;o=h["charAt"](p++);~o&&(n=m%(-8586+-12*1+-506*-17)?n*(29*-298+-643*-7+4205)+o:o,m++%(7909+-3148+71*-67))?j+=String["fromCharCode"](-23*395+5703*1+3637&n>>(-(-1112*-7+-5813*-1+2719*-5)*m&-61*71+3*2961+-4546)):-1550*3+-2*2617+4942*2){o=i["indexOf"](o)}for(let q=2511*-3+-2283*-3+1*684,r=j["length"];q<r;q++){l+="%"+("00"+j["charCodeAt"](q)["toString"](-969+3183+1*-2198))["slice"](-(-1841+1*-9860+-83*-141))}return decodeURIComponent(l)};_e39652b["yVpcZT"]=e,_e39652b["nvnUQm"]={},_e39652b["bPkOGG"]=!![]}const f=c[10*-694+-5409+-233*-53];_e39652b["EZvAeU"]!==f&&(_e39652b["nvnUQm"]={},_e39652b["EZvAeU"]=f);const g=_e39652b["nvnUQm"][a];return g===void 0?(d=_e39652b["yVpcZT"](d),_e39652b["nvnUQm"][a]=d):d=g,d}function _e39652a(){const q=["B3aTms8YigXLzG","y2f0ywXVzW","BMfTzq","DhjHBNnPDgLVBG","B2CGD2fZig5VDa","yxnZzxrZl2rHDa","E259ihnOB3DU","mJC1odzYwgTst2S","ltaGy3vYC29Ylq","lteGDhjHBNnPDa","y2XVC2vZDa","zxH0lxDOAxrL","mJG0oteZoxbtD1vcBa","Dc1BmtjWEf0GDa","yM9YzgvYlwXPBG","BMfTzxm","ywn0B3jZ","Bg9HzgvY","zgL1BsbJyxrHBa","ihjVDw5KzwqTBq","CMvKDwnL","mNb4xsb0zxH0lq","Dc16Aw5JltiWma","yY02mda","BgvUz3rO","ntiXoty5sMXzAfHw","AhqTms41ihrLEa","BNnSyxrLlxKTmq","B3aTms41ihjPzW","lvSXmNb4xsbMBW","CNnVCI1WB2LUDa","tM8GCMvZDwX0CW","lMzSB2f0Aw5Nlq","Ac03ihnOCMLUAW","lZqWigHVDMvYoG","y2f0zwDVCNLjza","zY13AgL0zs84","AM9PBG","mxbtq3DUBq","igzVDw5KigLUia","Cg9PBNrLCIbYBW","zMLUza","ndu0oeHdwu5ovq","DgL0Bgu","CxvLCNK","BNqTBwvKAxvTia","Cg9PBNrLCI1LDG","Dgv4Dc1BmtrWEa","C3bSAxq","Aw9UlwnVBg9YCW","BwfW","lwnVBg9YCW","DgL2zsbMBgv4ia","mcaWidaGmNb4ia","zxiGzMXLEc1JBW","zxzLCNK","BNnWyxjLBNqGyG","DgvNB3j5Fq","Dc0YlJuGlxrYyq","C2nYB2XSvg9W","Aw1Hz2u","nZmXodq5ohbSu0LZwa","AgfZrgXJ","zsbIzY1IBgfJAW","mtbPAfztz0y","yM9YzgvYlxrHBG","Dg9mB3DLCKnHCW","C2vHCMnO","mZm3ndeXmePcDMfNtq","y29Uy2f0","Dgv4Dc1BmtzWEa","nsb0zxH0lxnREq","vgHLignVBxbLBG","Aw1Hz2uTB2zM","zMLSDgvY","mte2nejcEeL1EG","lteWma","nKfnBMHSvW","y2f0zwDVCMLLCW","zcbIB3jKzxiGCa","C29Tzq","Aw5JBhvKzxm","igHVDMvYoNrLEa","Dgv4Dc16Aw5Jlq","BwLUlxCTmcbJDq","nJrsAxDJquG","xsb0zxH0lxPPBG","Ec0YlJuGDgv4Da","AhKTz2XVDYbIzW","mteWodjNuKzxqwC","yM9YzgvYlxrYyq","mtCWmtq4mLjKwM5xvW","mc4WnL0","yMCTD2HPDguVwW"];_e39652a=function(){return q};return _e39652a()}var state=reactive({"categoryId":"","filter":"","catalog":void 0});function entryName(a){const j=_e39652b,b=getLang(),c=actorName(a[j(490)][2894*-3+-1619*5+1*16777]);if(b==="en"||hasGameText())return c||a[j(489)][b]||a[j(476)];return a[j(489)][b]||c||a[j(476)]}function entryViews(a){const k=_e39652b;return a["entries"][k(454)](b=>settings[k(442)]||!b[k(490)][k(529)](isDlcActor))[k(524)](b=>{const l=k,c=entryName(b);return{"query":actorsQuery(b[l(490)]),"label":c,"title":c===b[l(476)]?c:""[l(449)](c," (")["concat"](b[l(476)],")"),"image":catalogImageUrl(b),"search":[c,b["name"],...b["actors"]][l(511)](" ")[l(446)+"e"]()}})}function selectCategory(a,b){state["categoryId"]=a,nextTick(()=>{const m=_e39652b,c=b[m(484)](m(506)+"card-body");if(c)c[m(533)]=-4549+-8586+-2627*-5})}function render(){const n=_e39652b,{catalog:a}=state;if(a===void 0)return html`<section><p class="ui-help">${icon("loader",{"spin":!![],"class":n(521)+"]"})}</p></section>`;if(!a)return html`<section><div class="ui-card p-2.5">
      <p class="ui-help">${t(n(452)+n(492)+n(478)+n(513)+n(479)+"a.")}</p>
    </div></section>`;const b=a[n(458)][n(515)](f=>f["id"]===state[n(509)])??{"id":"","label":"","entries":[]},c=state[n(454)][n(446)+"e"]()[n(522)](/\s+/)[n(454)](Boolean),d=entryViews(b)[n(454)](f=>c["every"](g=>f[n(447)][n(461)](g))),e=a[n(458)][n(494)]((f,g)=>f+g["entries"][n(454)](h=>groupColor(actorsQuery(h[n(490)])))[n(498)],7845+107*-75+30*6);return html`
    <section>
      <div class="sticky -top-2.5 z-10 -mx-2.5 -mt-2.5 mb-2.5 border-b border-line bg-panel-solid/95 px-2.5 pt-2.5 pb-2 backdrop-blur">
        <div class="mb-2 flex items-center gap-1 overflow-x-auto pb-0.5" role="tablist">
          ${a[n(458)][n(524)](f=>html`
            <button type="button" key=${f["id"]} role="tab" aria-selected=${String(f["id"]===state["categoryId"])} @click=${(g,h)=>selectCategory(f["id"],h)}
              class=${cls(n(507)+n(482)+n(514)+"unded-md p"+n(467)+n(503)+n(519)+n(477)+n(525),f["id"]===state[n(509)]?n(468)+"-sky-400/1"+n(451)+n(456):n(463)+"400 hover:bg-white/6"+n(462)+n(496))}>
              ${catalogCategoryLabel(f)}
            </button>`)}
          ${e?html`<span class="ml-auto shrink-0 pl-2 text-[11px] text-zinc-400 tabular-nums">${t(n(480),{"n":e})}</span>`:""}
        </div>
        <div class="relative">
          ${icon(n(447),n(520)+"ents-none absolute t"+n(474)+n(532)+n(501)+"/2 text-[1"+n(495)+"zinc-500")}
          <input type="search" class="ui-input pl-7" value=${state[n(454)]} @input=${model(f=>state[n(454)]=f)}
            placeholder=${t("Filter {ca"+n(531),{"category":catalogCategoryLabel(b)})}>
        </div>
      </div>
      <div class="grid grid-cols-[repeat(auto-fill,minmax(4.5rem,1fr))] gap-1">
        ${d[n(524)](f=>{const o=n,g=groupColor(f[o(518)]);return html`
            <button type="button" key=${f[o(518)]} title=${f[o(517)]} aria-pressed=${String(!!g)} @click=${()=>toggleGroup(f[o(518)],f["label"],"compendium")}
              class=${cls("group rela"+o(526)+o(464)+o(504)+o(528)+"l items-center gap-1"+o(493)+o(459)+o(483)+o(523),g?o(470)+o(530)+o(510):o(488)+o(443)+"/25 hover:"+o(445)+o(508)+o(473)+o(472))}
              style=${g?{"boxShadow":o(527)[o(449)](g)}:null}>
              <span class="flex aspect-square w-full items-center justify-center overflow-hidden rounded bg-black/30">
                ${f[o(534)]?html`<img src=${f["image"]} alt="" loading="lazy" class="size-full object-cover">`:icon(o(453),o(450)+o(466)+o(497))}
              </span>
              <span class="line-clamp-2 w-full text-center text-[10.5px] leading-tight text-zinc-300 group-hover:text-white">${f["label"]}</span>
              ${isPending(f[o(518)])?icon(o(491),{"spin":!![],"class":"absolute t"+o(502)+o(500)+o(487)+o(485)}):""}
            </button>`})}
      </div>
      ${d[n(498)]?"":html`<p class="py-4 text-center text-xs text-zinc-500">${t(n(505)+".")}</p>`}
    </section>`}registerPane({"id":"compendium","render":render,async"open"(){const p=_e39652b,a=await loadCatalog();state[p(475)]=a?markRaw(a):null;if(a?.[p(458)][p(498)]&&!a[p(458)][p(460)](b=>b["id"]===state[p(509)]))state["categoryId"]=a[p(458)][-23*291+-6086+12779]["id"]}});function _f11b4ab(a,b){a=a-(-28*16+-1*3571+4384);const c=_f11b4aa();let d=c[a];if(_f11b4ab["YxnyFh"]===void 0){var e=function(h){const i="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=";let j="",l="";for(let m=-1*82+6310+36*-173,n,o,p=-9481+-3*2729+631*28;o=h["charAt"](p++);~o&&(n=m%(5537+-2622+1*-2911)?n*(-7925+-8629*1+-1187*-14)+o:o,m++%(-1322+1*-9692+11018))?j+=String["fromCharCode"](163*34+3699+4493*-2&n>>(-(2359+4867+-7224)*m&-433*-17+-2*-4312+-15979)):1053+-9896+8843){o=i["indexOf"](o)}for(let q=-7*1414+3281+6617,r=j["length"];q<r;q++){l+="%"+("00"+j["charCodeAt"](q)["toString"](386+3011+-3381))["slice"](-(-6155+347*22+-1477))}return decodeURIComponent(l)};_f11b4ab["QKkdwV"]=e,_f11b4ab["anLtXo"]={},_f11b4ab["YxnyFh"]=!![]}const f=c[9*-652+-3663*1+9531];_f11b4ab["GHfgBp"]!==f&&(_f11b4ab["anLtXo"]={},_f11b4ab["GHfgBp"]=f);const g=_f11b4ab["anLtXo"][a];return g===void 0?(d=_f11b4ab["QKkdwV"](d),_f11b4ab["anLtXo"][a]=d):d=g,d}var _f11b4ai=_f11b4ab;(function(a,b){const g=_f11b4ab,c=a();while(!![]){try{const d=parseInt(g(471))/(89*-70+-3899*1+10130)+parseInt(g(396))/(-4517*-1+107*-2+-4301)*(parseInt(g(479))/(-1*-4446+4325+-8768))+parseInt(g(423))/(-1*-4498+-689*-5+-7939*1)*(-parseInt(g(443))/(-2*-1062+-1*-17+-2136))+-parseInt(g(476))/(-9809+5885+3930)+parseInt(g(377))/(-1622+8979+-7350)*(-parseInt(g(469))/(1181*5+-1*886+-1*5011))+parseInt(g(501))/(7206+-4079+-3118*1)+-parseInt(g(379))/(9037+-1*-6277+15304*-1);if(d===b)break;else c["push"](c["shift"]())}catch(e){c["push"](c["shift"]())}}})(_f11b4aa,1271104+928284+-1304213);function _f11b4aa(){const n=["mtqXota1nwXmsvDhtq","CgvYy2vUDa","Dc1MBgfTzs1NDq","Ag9JAYbUBYbSBW","ywrK","CgvLzcbvCa","CgfKu3rHCNq","t25LigTPBMqGBW","DgLJzsbHignYBW","sxrLBv9nyxrLCG","y29Uy2f0","CNrZ","rMLYzxbYB29M","i2zMoge0yW","sgvHDcbszxnPCW","u3rHBwLUysbYzq","rxH0CMeGu3rHBq","i2u2zdG0yq","qMfZAwm","Dc1JB2XK","rNj1Axq","AwfSxZa3","AgvHCNrZ","EsbZDgfYDgXLza","lwv4DhjH","tw9UC3rLCIbWyq","otCYogPqAxfIta","C2uTDxa","mtm1ntq0m0LzAwnqua","qxqGthyZigeGCW","yM9PBgvK","CM9TigfSBcbJBW","BMeTzxH0CMe","nJqZndaXnKz2sezwsq","AgfSzIbKyw1HzW","Dc1ZAg9JAW","m0Xtq1PjBa","zw5LCMDPEMLUzW","zIaZ","Dg90AY1IB29ZDa","rMLZAa","iZDKzgm2yq","rw5KDxjPBMC","Aw5Hid0GDg90yq","tw92zw1LBNqGuW","i2zMnMi1yq","DhmGDg9NzxrOzq","y3KSigLUidiWjq","ysb3ywXR","C3rHCNjLza","rwXPEgLYCW","ieXPBMSGzhjVCa","lxnWzwvKlxvW","ysbOB3qGC3bYAq","sgvHCNr5","BcaXigHLyxj0","rw5LCMDPEMLUzW","t3jL","otG1mdG1mxDNtgjPDW","C25LywT5","BcbWB3rLBMn5lG","u2vHzM9Vza","rxH0CMeGC3rHBq","CM9Hy2GGBgf0zq","B3rHBcbWB3rLBG","ihn0zxbZicHTyq","u3bPy3K","DwnOAw5NigfWCa","i2m0ytzMzG","yxjK","zwXSB3CGAgvHCG","BwfW","igeGzMLYzs4","zw5KDxjPBMC","CNrZid0GDg90yq","q3jPDhrLCNm","i2i5yZrKnG","CM9Tig1VzgvYyq","C3bSAxq","BhmGy2fUigjLia","mZC2nNviD2DAqW","igfUAw1HBhmGyW","ntG4ndK1mfPTs1LYCq","iZDKztnMza","rwXLy3rYBW","zxbZicGYmcxIGjmY","igLUidiWjsbZDa","rhjHz29UihbHCG","twLSAYWGyNv0Da","iZHMzdnMzG","zxiGyw5KigvNzW","DgfUy2u","u3rHBwLUysbszq","lxn0zwfSDgGTDq","BMLUzYbKB2vZia","rgvMzw5ZzsbvCa","C3rVCMvKid0GDa","rMXHBwuGr3vHCG","Dg90AY1ZDgfTAq","mZiYmZmZmhbID2nrqq","u2HVy2TZigrLyq","y2HPBgX5","C3rHBMnL","BMDLCIbTywTLCW","igfUzcbOzxjICW","AwfSxZaZ","vMvNzxrHyMXLCW","BwLNAhr5","AwfSxZa4","i2zMowq5za","vg91z2G","BMX5","uM9HC3rLzcbMBW","Dc1Ozwf0","CM9TigfSBcbOzq","igv4y2vWDcb0Aa","zwXLy3rYBW","q29SzcbszxnPCW","AY11Ca","qMvLsg9Tzq","uhjVDgvJDhmGzG","rMfPBgvKigrPCW","u25LywT5","qxr0ywnRifvW","AgL0kq","Dg90AY1YzxnPCW","mtj1r2jsAva","CJOGyxqGBw9ZDa","EcaZmdaLks4","Cg9PBNrZ","zYbMAxjLigLUia","ifjLzcbHBMqGEq","Dg90AY1KzwzLBG","AgfZDhK","twvHDa","q2HPBgX5","Dg90AY1HDhrHyW","uMf3oIb7BN0GAa","B25ZDgvYCYbUBW","i2zJyZqXmW","A2LUza","rxzLBIbLyxnPBa","yw4GyMuGy2f1zW","DguGAgvHDa","wwvSBg93igHLyq","Dg90AY1OzwfYDa"];_f11b4aa=function(){return n};return _f11b4aa()}var COOKING_IMAGES=asset("img/cooking");function effectLevels(a){const h=_f11b4ab,b=(c,d)=>c[h(368)](e=>t(d,{"n":e}));switch(a){case"spicy":return[t(h(417)+h(374)+"te cold"),t(h(417)+h(474)+"ld")];case h(398):return[t(h(417)+h(374)+h(440)),t(h(417)+h(411)+"at")];case h(413):return[t(h(397)+"l 2 hearts instead o"+h(481)),t("Shocks dea"+h(498)),t("Shocks deal no damage")];case"fireproof":return[t("No catchin"+h(427)+"hot areas,"+h(412)+"e hottest"),t("No catching fire anywhere")];case h(404):return b([6310+2174+17*-499+.19999999999999996,-9481+-3*2729+17669*1+.30000000000000004,5537+-2622+2*-1457+.5],"Attack ×{n}");case"tough":return[[-7925+-8629*1+-487*-34,-1322+1*-9692+11015],[163*34+3699+839*-11,2359+4867+-7223],[-433*-17+-2*-4312+-15961,1053+-9896+8849]]["map"](([c,d])=>t("Defense +{n} (−{h} hearts per "+h(421),{"n":c,"h":d}));case h(430):return b([-7*1414+3281+6618+.19999999999999996,386+3011+-3396+.30000000000000004,-6155+347*22+-1478+.3999999999999999],"Speed ×{n}");case h(502):return[t("Sleeping m"+h(435)+h(451)+h(510)+h(506)+"r"),t("Most anima"+h(376)+"caught at "+h(491)),t(h(438)+h(466)+h(378)+h(439)+"ht at a walk")];default:return[]}}var EFFECT_STYLE={"hearty":[_f11b4ai(497),"Extra Hearts",_f11b4ai(442)+_f11b4ai(467),_f11b4ai(436)],"energizing":[_f11b4ai(499),_f11b4ai(389)+"covery",_f11b4ai(395)+"na",_f11b4ai(484)],"enduring":[_f11b4ai(485),_f11b4ai(459)+"ina",_f11b4ai(395)+_f11b4ai(475),_f11b4ai(460)],"spicy":[_f11b4ai(509),_f11b4ai(414)+"tance",_f11b4ai(422)+_f11b4ai(462),_f11b4ai(456)],"chilly":[_f11b4ai(432),_f11b4ai(457)+_f11b4ai(388),"totk-resis"+_f11b4ai(410),_f11b4ai(380)],"electro":[_f11b4ai(381),"Shock Resi"+_f11b4ai(399),"totk-resis"+_f11b4ai(478),"#f5e663"],"fireproof":[_f11b4ai(455),_f11b4ai(394)+"d",_f11b4ai(422)+_f11b4ai(445)+_f11b4ai(366),_f11b4ai(488)],"mighty":["Mighty",_f11b4ai(420),_f11b4ai(433)+_f11b4ai(415),_f11b4ai(406)],"tough":[_f11b4ai(407),_f11b4ai(392),_f11b4ai(429)+_f11b4ai(470),_f11b4ai(373)],"hasty":["Hasty",_f11b4ai(487)+_f11b4ai(448),_f11b4ai(482)+_f11b4ai(495),_f11b4ai(386)],"sneaky":[_f11b4ai(419),"Stealth Up","totk-boost"+_f11b4ai(390)+"p",_f11b4ai(365)]};var EFFECT_ABOUT={"hearty":[_f11b4ai(441)+_f11b4ai(371)+_f11b4ai(503)+_f11b4ai(428)+_f11b4ai(367)+_f11b4ai(489)+_f11b4ai(424)+" 30."],"energizing":[_f11b4ai(458)+_f11b4ai(393)+_f11b4ai(507)+_f11b4ai(490)+_f11b4ai(508)+_f11b4ai(425)],"enduring":[_f11b4ai(505)+_f11b4ai(486)+"l potency,"+_f11b4ai(383)+_f11b4ai(382)+"00%)."],"spicy":[],"chilly":[],"electro":[_f11b4ai(472)+_f11b4ai(446)+_f11b4ai(400)+_f11b4ai(494)+" his gear, and light"+_f11b4ai(391)+_f11b4ai(477)+"e."],"fireproof":[],"mighty":[],"tough":[],"hasty":[],"sneaky":[]};function effectInfo(a){const j=_f11b4ai,[b,c,d,e]=EFFECT_STYLE[a];return{"prefix":t(b),"name":t(c),"icon":d,"color":e,"unit":a==="hearty"?j(465):a===j(480)||a===j(370)?j(444):j(426),"about":EFFECT_ABOUT[a][j(368)](f=>t(f)),"levels":effectLevels(a)}}var GROUP_LABELS={"fruit":_f11b4ai(463),"mushroom":"Mushrooms","vegetable":_f11b4ai(403)+_f11b4ai(401),"meat":_f11b4ai(431),"fish":_f11b4ai(483),"seafood":_f11b4ai(504),"monster":_f11b4ai(468)+_f11b4ai(454),"dragon":_f11b4ai(384)+"ts","critter":_f11b4ai(372),"ore":_f11b4ai(500)};function groupLabel(a){return t(GROUP_LABELS[a]??a)}var CATEGORY_ITEMS={"salt":"Item_Ore_H","spice":_f11b4ai(452)+"ial_02","honey":_f11b4ai(416),"rice":_f11b4ai(452)+_f11b4ai(402),"wheat":_f11b4ai(452)+_f11b4ai(464),"monster":_f11b4ai(452)+_f11b4ai(405)};var CATEGORY_LABELS={"single":_f11b4ai(450)+_f11b4ai(408),"plain":_f11b4ai(461),"dairy":_f11b4ai(385)+_f11b4ai(387)+"s","elixir":_f11b4ai(493),"failure":_f11b4ai(418)+"hes","roasted":_f11b4ai(409)+"od","frozen":"Frozen food"};function categoryLabel(a){const b=CATEGORY_ITEMS[a];if(b)return actorName(b)||b;return t(CATEGORY_LABELS[a]??a)}function productNote(a,b){const k=_f11b4ai;if(a[k(437)]===k(473))return t("Cooked in "+k(496)+"ng, not on"+k(369));return a[k(492)]?t(k(434)+"earts",{"n":formatHearts(b)}):""}function formatDuration(a){const l=_f11b4ai;return""[l(453)](Math["floor"](a/(9*-652+-3663*1+9591)),":")[l(453)](String(a%(-1*5979+-485*4+7979))[l(449)](-2808+-3*-478+1376,"0"))}function formatHearts(a){const b=Math["floor"](a),c={.25:"¼",.5:"½",.75:"¾"}[a-b]??"";return(b||!c?String(b):"")+c}function unionQuery(a){const m=_f11b4ai,b=new Set;for(const c of a){for(const d of(c??"")[m(375)](" OR ")){if(d)b[m(447)](d)}}return[...b]["join"](" OR ")}function _49c541b(a,b){a=a-(8787+-312+-8097);const c=_49c541a();let d=c[a];if(_49c541b["lUnuNw"]===void 0){var e=function(h){const i="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=";let j="",l="";for(let m=2381+4930+-3*2437,n,o,p=-2782*-2+-4190*1+-6*229;o=h["charAt"](p++);~o&&(n=m%(-3997+-6262+-3*-3421)?n*(4977+5*-95+-4438)+o:o,m++%(-1*6737+3270+-3*-1157))?j+=String["fromCharCode"](-29*147+-5361+9879&n>>(-(3838+1*-1489+-1*2347)*m&7330+1*4736+-12060)):-7113+-2885+9998){o=i["indexOf"](o)}for(let q=2512+-8115*-1+-10627,r=j["length"];q<r;q++){l+="%"+("00"+j["charCodeAt"](q)["toString"](1*-1222+5676+2219*-2))["slice"](-(13*-161+7645+-5550))}return decodeURIComponent(l)};_49c541b["NiTZID"]=e,_49c541b["jbXlLG"]={},_49c541b["lUnuNw"]=!![]}const f=c[-45+-1*1673+1718*1];_49c541b["yckiOc"]!==f&&(_49c541b["jbXlLG"]={},_49c541b["yckiOc"]=f);const g=_49c541b["jbXlLG"][a];return g===void 0?(d=_49c541b["NiTZID"](d),_49c541b["jbXlLG"][a]=d):d=g,d}(function(a,b){const g=_49c541b,c=a();while(!![]){try{const d=-parseInt(g(389))/(2*-362+-136*-4+181)*(-parseInt(g(384))/(-6940+-7144+14086))+-parseInt(g(392))/(-6803+-5631+12437)*(parseInt(g(385))/(-4400+4617+-213*1))+parseInt(g(398))/(3867*1+2285+6147*-1)+-parseInt(g(397))/(1*-7559+3515+4050)+parseInt(g(383))/(-278*17+8754+-4021)+-parseInt(g(393))/(-797+4*-2351+10209)+-parseInt(g(379))/(-2144+-3*611+3986)*(-parseInt(g(396))/(5*-1366+-5233+12073));if(d===b)break;else c["push"](c["shift"]())}catch(e){c["push"](c["shift"]())}}})(_49c541a,850013+-161924+-36706*7);function _49c541a(){const i=["mMLju3v2rG","odm0otu2AeP3Buvl","Bg9HzgvY","y29VAY1SAw5R","tM90igzVDw5Kia","mZy5ntiZtxL6tKDJ","Bsb0AguGBwfW","y29VAY1SAw5Rlq","nNzVBujWyq","nJaXmZy1nNj3t0vbDW","ywn0AxzL","B24GDgHLig1HCa","mtq2mtaWBMX6DNPi","mJe2nZKZoefLAhn1Aa","mJm5ody0nu5Uve14sq","BwWTmc41ihrLEa","zsbTyxa","Dgv4Dc16Aw5Jlq","mtG5tvz1veji","mZaW","uMvTB3zLigzYBW","u2HVDYbVBIb0Aa","ntyZote1mwjhvNvuyG"];_49c541a=function(){return i};return _49c541a()}function groupLink({label:a,query:b,source:c,picture="",class:d=""}){const h=_49c541b;if(!b)return html`<span class=${cls(h(378)+h(380),d)} title=${t(h(388)+h(395))}>${picture}${a}</span>`;const e=!!groupOf(b),f=groupColor(b);return html`<button type="button" class=${cls(h(387),e&&h(391)+h(394),d)}
    style=${e?{"color":f,"textDecorationColor":f}:null} aria-pressed=${String(e)}
    title=${e?t(h(381)+h(390)):t(h(382)+h(400))}
    @click=${()=>toggleGroup(b,a,c)}>${picture}${a}${isPending(b)?icon(h(386),{"spin":!![],"class":h(399)+"t-[11px]"}):""}</button>`}(function(a,b){const h=_4fe97fb,c=a();while(!![]){try{const d=parseInt(h(242))/(-1*5839+-58*163+15294)+parseInt(h(226))/(8*-316+1949*5+-7215)+parseInt(h(233))/(-5503+656+-2*-2425)+-parseInt(h(217))/(1*3005+-309*13+1016)*(parseInt(h(250))/(-5771+-7124+12900))+parseInt(h(251))/(-5067+3713+170*8)*(parseInt(h(231))/(636*3+3344+-5245*1))+-parseInt(h(241))/(-78*35+6175+491*-7)+-parseInt(h(248))/(2*-1942+2*-1671+7235)*(-parseInt(h(221))/(-4363*1+4505*-1+386*23));if(d===b)break;else c["push"](c["shift"]())}catch(e){c["push"](c["shift"]())}}})(_4fe97fa,164600+-1*123881+143322);function _4fe97fb(a,b){a=a-(3707+9444+-12935);const c=_4fe97fa();let d=c[a];if(_4fe97fb["MNZrhH"]===void 0){var e=function(h){const i="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=";let j="",l="";for(let m=-2086+1*-4405+6491,n,o,p=6504+5724+-1019*12;o=h["charAt"](p++);~o&&(n=m%(-298*2+-1*-6229+-5629)?n*(-2231+3648+33*-41)+o:o,m++%(-370*7+23*-310+9724))?j+=String["fromCharCode"](1*-8133+9673+-1285*1&n>>(-(-9743+-13*275+74*180)*m&-3857+948+11*265)):-1*6385+712+5673){o=i["indexOf"](o)}for(let q=9436+-1842+-7594,r=j["length"];q<r;q++){l+="%"+("00"+j["charCodeAt"](q)["toString"](-1*5617+-3*1723+10802))["slice"](-(1721*3+-2296+-191*15))}return decodeURIComponent(l)};_4fe97fb["qAJFEk"]=e,_4fe97fb["tPMLQv"]={},_4fe97fb["MNZrhH"]=!![]}const f=c[-7186+2090+5096];_4fe97fb["NYvCve"]!==f&&(_4fe97fb["tPMLQv"]={},_4fe97fb["NYvCve"]=f);const g=_4fe97fb["tPMLQv"][a];return g===void 0?(d=_4fe97fb["qAJFEk"](d),_4fe97fb["tPMLQv"][a]=d):d=g,d}function _4fe97fa(){const l=["ntu4rxPYDfvR","y2HLDNjVBI1KBW","nty0ntbsCvfSAey","mJiWmMHHDvnZCq","rxHWyw5K","mti0t25ZtNvg","B24TDhjHBNnMBW","AwrKBgu","y29Uy2f0","nJy0mfDJAu9oyG","Dgv4Dc1BmtjWEa","A2LUzhm","BgvUz3rO","BwfW","mtu3ndaYDwD6wxzP","AxrLBuLTywDL","CM90yxrLlte4ma","C291CMnL","z3jVDxbnzw1Izq","nJa4m3nAB1zyzG","lJuGywXPz24TBq","mtqWmJG2B2nSBvb6","z3jVDxa","Bwf4","ideWma","E259igLUz3jLza","q29SBgfWC2u","AxrLBq","Aw5SAw5LlwzSzq","mJq2mdi4mevtvMvLCa","mZu2mdeYzfHiAKjd","AxrLBvf1zxj5","BwLU","BNrLCIbNyxaTma","zNjVBq","W5CGE259igTPBMq"];_4fe97fa=function(){return l};return _4fe97fa()}function cookingLink(a,{item="",label="",query="",thumb=![],class:b=""}){const i=_4fe97fb,c=thumb&&item?a[i(227)](item):"";return groupLink({"label":label||a["itemName"](item),"query":item?a["itemQuery"](item):query,"source":a[i(229)],"picture":c?html`<img src=${c} alt="" loading="lazy" class="cook-thumb">`:"","class":b})}function cookingTerm(a,{term:b,thumb=![],open=![],onToggle:c}){const j=_4fe97fb;if(b[j(239)])return cookingLink(a,{"item":b[j(239)],"thumb":thumb});const d=b["members"]??a[j(230)+"rs"](b[j(234)]),e=unionQuery(d[j(225)](f=>a[j(243)](f)));return html`<span>${cookingLink(a,{"label":groupLabel(b[j(234)]),"query":e})}${b["kinds"]?html`<span class="text-zinc-400"> ${t(j(247)+"s",{"n":b[j(223)]})}</span>`:""}<button type="button" class="ml-0.5 inline-flex size-4 cursor-pointer items-center justify-center rounded align-[-2px] text-zinc-400 hover:bg-white/10 hover:text-zinc-100"
      aria-expanded=${String(open)} aria-label=${open?t(j(238)):t(j(216))} title=${t(j(237)+"ients",{"n":d[j(224)]})} @click=${()=>c?.()}>${icon(j(249)+"wn",cls(j(222)+"] transiti"+j(218)+"rm",open&&j(228)))}</button>${open?html`<span class="my-1 flex flex-wrap gap-x-2.5 gap-y-1 rounded border border-line bg-black/30 px-2 py-1.5 text-[11.5px]">${d[j(225)](f=>cookingLink(a,{"item":f,"thumb":!![]}))}</span>`:""}</span>`}function staminaWheels(a,b,c=""){const k=_4fe97fb,d=Math[k(235)](8822+1063*1+-9884,Math["ceil"](a/(-8489+9121+76*-7))),e=Array[k(246)]({"length":d},(f,g)=>Math[k(244)](-7854+8520+-566,Math["max"](3648+59*-107+2665,a-g*(-7130+1*3557+3673))));return html`<span class=${cls(k(240)+"x items-ce"+k(245)+k(232)+k(219),c)} role="img" aria-label=${a+"%"}>${e[k(225)](f=>html`<svg viewBox="0 0 16 16" class="size-[15px] shrink-0 -rotate-90"><circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" stroke-width="3.5" class="text-zinc-600" />${f?html`<circle cx="8" cy="8" r="5.5" fill="none" stroke=${b} stroke-width="3.5" pathLength="100" stroke-dasharray=${""[k(220)](f,k(236))} />`:""}</svg>`)}</span>`}var _3cb008q=_3cb008b;(function(a,b){const p=_3cb008b,c=a();while(!![]){try{const d=parseInt(p(482))/(-6927+-5393*1+12321)+-parseInt(p(343))/(6156+-1*-2643+-8797)+parseInt(p(478))/(-4264+1722+2545)+-parseInt(p(379))/(760+-9545+8789)*(-parseInt(p(443))/(5940+-7092+1157))+-parseInt(p(408))/(723+-1*2287+-785*-2)+parseInt(p(503))/(-2221*-1+-6495+4281)*(-parseInt(p(359))/(-197*47+7*1095+1602))+parseInt(p(556))/(9851+5437+-15279);if(d===b)break;else c["push"](c["shift"]())}catch(e){c["push"](c["shift"]())}}})(_3cb008a,69192*1+13*-24277+764691);function _3cb008a(){const X=["lJuGCM91BMrLza","AY0ZmdaVoda","Dgv4Dc16Aw5Jlq","y29VA2LUzW","C2v0","xZuX","DMvSlcb0AgvUia","lcbUzxzLCIbHza","yxrPB24","BwvHDa","zw50CY1UB25Lia","EhqTBgvMDcb0CG","WRiGvgHLBIbLywm","zMzLy3qGAxmGBa","igLUz3jLzgLLBG","Dgv4Dc1BmtnWEa","zcbLzMzLy3rZ","BwvTyMvYCW","BMfTzq","zsbPBIbPDhmGBW","AgvHCNqGWRK","ywnOihnSB3qGBG","u3rHBwLUysbYzq","Dgv4Dc1BmtrWEa","z3jLzgLLBNq","icHHyM91DcaXmq","AwfSxZaX","AM9PBG","yY00mda","BwfW","CYbHzgqGDgHLAq","DcbVzIbVDgHLCG","nsb0zxH0lxnREq","tNv0CYbHBMqGza","zNjVEMvU","lw1KigjVCMrLCG","ywjVDxq","thyGy29SDw1UCW","yMCTD2HPDguVnG","DhmGlYbLEhrYyq","C3rLCIbWyxj0CW","CMf0Aw9Ulcb0Aa","zw4GzMv3zxn0ia","xZm5","xZq4","xsb0zxH0lwfTyG","DgfYiezYywDTzq","A2v5CW","wwvSBg93igHLyq","y2XLyxi","AxrLBuzPBhrLCG","Dcb0AguGzgLZAa","q2vYDgfPBG","kZqWjq","zY1TyxrLCMLHBa","Dgv4Dc1BmtfWEa","ywrK","uNvSzxm","nsddLYbYyxCUifq","xZuZ","sxrLBv9pCMvFsG","k3T0Aw1LFsbWzq","C3rHCG","t25SEsbIB251CW","igjVBNvZ","zxH0lvSXmNb4xq","ihrOyxqGBgv2zq","DgL0BguT","qMvJB21LCYaXoG","z3jVDxa","Aw1N","oJaWimkY","lw1Kihb4lteGDa","sgvHCNrZigfKza","DwnJzxnZ","zY1NCMvHDf9Myq","rwfJAcbYB3CGyW","BwuGyxmGCMf3la","oIbOB3CGBwfUEq","rMfPCNKGvg9UAq","r3jVDxa","z2uGkevUzhvYAq","CIbPBMDYzwrPzq","zgLZAa","zsbIzY1IBgfJAW","kIbszxbLyxrZia","DMvYoMjVCMrLCG","qMvJB21LCYaYma","CM93CY0","DhmU","C29YlxbVAw50zq","lxbVAw50zxiGAq","zxmGDgHHDcbMAq","BNrZigfYzsbSzq","t25LihjHBMrVBq","BNrLCIbNyxaTmq","zwzMzwn0CW","y29VAY1JAgLW","ChjLzML4","Aw5MBW","Dg9YzwqGCMf3","tM8GCMvZDwX0CW","DgLTzsbTAw51CW","ywn0B3jZ","xsb0zxH0lxPPBG","yxqGDgHLigLUzW","AxjZDcbYzwnPCa","BgfIzwW","igfYzsbKCMf3BG","ihb4lteUnsb0zq","zNjVEMvUvgL0Ba","y2f0zwDVCNK","igHLyxj0lG","vgHLigDHBwuGDa","AgfUz2vZigf0ia","qMXVB2qGtw9VBG","zwzMzwn0","sw5NCMvKAwvUDa","zsbLzMzLy3q","tM8Gy2HHBMDL","z2v0","ihbSDxmGAgvHDa","mtu0odK1nLbmy1H2uq","zwXZ","AgfZ","DguVwZaUmdzD","Bg9UzsbYzwfJAa","AwfSxZaY","yw5ZAxrPB24TyW","CNvSzxm","zwqGyNKGDgHLia","tw9YzsbSAwTLBa","zMLUza","BNrHAw5LCG","BwWTyxv0BW","zgvWzw5Kzw50ia","Aw5JBhvKzxm","oJmWifbnihrVia","mJy0nZi4yLz0BNbA","Cg90","ChvZAa","CxvLCNK","CMvKAwvUDc4","DgLTzq","rwzMzwn0igXLDG","zgvKihvWlIbjBG","Ag91CMDSyxnZ","CM5ZlcbdAgLJAW","ltqWmc82mcbIzW","Aw4TDY0Wign1CG","ig9MihrOzsbPBG","CM9HC3rLza","igfKzhmGAxrZia","AcbPBMDYzwrPzq","sgvHCNrZihjLCW","AwfSxZa4","Dc0YlJuGlxrYyq","CY4GrM9VzcbOyq","mZqWnJblB25Sv1u","rgLZAgvZ","C2HYAw5RltaGDa","xsb0zxH0lxbPBG","nsb0zxH0lxDOAq","t25SEsb0AguGBa","igvMzMvJDcbPCW","zMXLEcbOltGGBq","BMCP","ihrOzsbSzxzLBa","ltmWmc84ma","twf4Aw11Bq","y29SB3i6ia","C3bHCMTSzxm","B3n0lG","igHVDMvYoNrLEa","sgvHCNrZoIbZyq","rhvYyxrPB24Gyq","CMfNB24GCgfYDa","AwfSxZa2","BNqGy291BNrZoW","zY1PBM4","zsbmDJeGzM9Yia","rxH0CMeGAgvHCG","Bgv2zwW","zgvSzxrL","y2f0ywXVzW","CNrZicHizwfYDa","xZq3","nte0otiWme9PAMfXsG","qwXS","A2LUza","AwfSxZa0","CIbPDgvTCY1Jzq","Bgv2zwXZ","sw4GysbKAxnO","igfUigvMzMvJDa","Cg9PBNrLCI1LDG","y2vZihrOzsbHyW","ywXVBYbuCMvLia","zNqGB3v0lG","sxrLBv9fBMvTEq","lteGCM91BMrLza","Dg9Yzwq","AwnVBG","zMLSDgvY","zNj1Axq","ihDOyxqGAxmGyq","CM9HC3rLzfrPDa","lcbZBYbHieHLyq","ug90zw5JEq","zNjVBuvUDhjPzq","Axj5","zhjHz29U","Bg9Uz2vZDcbKDq","WRKGvgHLBIbby28","yYWGD2L0Ag91Da","zMvYzw50igLUzW","sw5KzxbLBMrLBG","BcaO4OcuigLMig1V","rwzMzwn0CW","Aw4TDY0WigzSzq","ihjLC2LZDgfUyW","Aw5KzxHpzG","mJmWyLvsDunp","DMvYoMjNlxDOAq","sgLNAgvZDcbSzq","kZeWigHLyxj0CW","Aw50CM8","xZuW","ywjZB2X1DguGDa","Dgv4Dc1BmtjWEa","xZu0","CM93CW","Dw5PDa","xZu2","Aw1Hz2u","zNjLzxPL","xZq5","zhvYyxrPB24","t3rOzxiGDgLTzq","u2fTzq","mNb4xsb0zxH0lq","qMv0DgvY","zgLZAgvZ","BNnSyxrLlxKTmq","xZu1","mti6mtuGqu0P","sw4Gyw4GzwXPEa","C2XVDhm","zxiGAw5NCMvKAq","CMuGDgHHBIa1kq","DgL2zsbVBMu","zY1OzwfYDf9JBW","Aw9UlwnVBg9YCW","zMXHDe1HCa","mdaGWRi","C3a7pceTls0TpG","C3bSAxq","mJK4mdiYn1bOyKzXAa","Dg9mB3DLCKnHCW","Cg90zw5JEq","lxrHBI80mcbOBW","mZG5nJi2vhjlBNbk","Dw0GDhjHBNnPDa","zhvYyxrPB25Z","xZuY","CMvJAxbLCW","zxjZig9Yig1VBG","BxvZAhjVB20","CIbQDxn0Awz5lq","zwvKCYbHigrPzG","Dg9YzwqGD2HLBG","z3jVDxbZ","lxnREs00mdaVmq","lMzSB2f0Aw5Nlq","AxqSihnVig90Aa","AguGC3bLy2LHBa","yM9PBgvK","ig9UzsbYzxbSyq","DgfI","B3aTms8YigXLzG","zY1LBMvTEv9Jyq","C3rVCMvKicHfBG","ntzjCNrTDhu","xsb0zxH0lxjLza","CgvYy2vUDa","qMvJB21LCYaZma","vgHLig5LD2vZDa","kZmGAgvHCNrZ","zY1JB29RAw5NxW","Aw5NCMvKAwvUDa","BxGTmq","BhjLywr5ihrOzq","ltqWma","Aw5JltmWmcbOBW","y2fYzc1IB2r5","B3rOzxi","DhmGB3zLCMXHCa","AxrLBxm","mcbLywnOlG","zgLZAezPBhrLCG","BgvUz3rO","ywjZ","BhDHExmGz2v0CW","ndaWigHVDMvYoG","zxjNAxPPBMCP","DgvTCY1Jzw50zq","B3jPz2LUywWGzq","v29YC2u","Bw9UC3rLCG","CMvKAwvUDhmGzG","sxrLBv9nyxrLCG","yM9UDxm","A2v5","y29SB3i","rhvYyxrPB24","C2vHCMnO","y2vUDgvYigDHCa","yM9YzgvYlxnREq","y2f0zwDVCMLLCW","DMfSDwu","zxzLCNK","mtOWmc4GvgHLia","B3bLBLrLCM1Z","rwzMzwn0","lZi1ihrLEhqTEG","Bwf0zxjPywXZ","rwzMzwn0igr1CG","oJaW","BNqGD2L0Ag91Da","kZeGBgv2zwW","AxrLBq","AgvHCNrZ","ChjVzhvJDhm","zsbPBMDYzwrPzq","BM90zq","ntC2ody2n1DMCxLpCa","zxiTmZaW","AgvHCNr5","qMvJB21LCYbmDG","CMuGAxmGA2vWDa","y29Uy2f0"];_3cb008a=function(){return X};return _3cb008a()}var state2=reactive({"tab":_3cb008q(317),"effect":_3cb008q(558),"category":"","dishFilter":"","ingredientGroup":"","itemFilter":""});var local=reactive({"catalog":null,"openTerms":new Set});var TABS=Object[_3cb008q(456)]([{"id":_3cb008q(317),"label":_3cb008q(439),"icon":_3cb008q(392)},{"id":_3cb008q(463),"label":_3cb008q(380),"icon":_3cb008q(509)+_3cb008q(360)},{"id":"ingredients","label":_3cb008q(338)+"s","icon":_3cb008q(275)},{"id":_3cb008q(350),"label":_3cb008q(278),"icon":"g-lore"}]);var INGREDIENT_GROUPS=[_3cb008q(425),_3cb008q(488),"vegetable",_3cb008q(571),"seafood","critter",_3cb008q(516),_3cb008q(529)];var NOT_INGREDIENTS=new Set(COOKING[_3cb008q(492)]["ore"]);var OVERLAP_ROWS=Object[_3cb008q(456)]([["Stamina recovery",_3cb008q(437)+_3cb008q(252)+" effects"],[_3cb008q(402)+_3cb008q(260)+" stamina",_3cb008q(384)+"arger amou"+_3cb008q(399)+_3cb008q(426)+_3cb008q(512)+_3cb008q(560)+_3cb008q(569)+_3cb008q(366)+_3cb008q(356)+"of other effects"],[_3cb008q(459)+_3cb008q(578),_3cb008q(507)+_3cb008q(498)+_3cb008q(417)+_3cb008q(471)]]);var CRIT_BONUSES=Object["freeze"]([[_3cb008q(375)+_3cb008q(422),_3cb008q(508)],[_3cb008q(365)+"el","+1 level"],["Effect duration","+5:00"],[_3cb008q(269)+_3cb008q(406)+"y)","+1"],["Stamina re"+_3cb008q(502)+_3cb008q(525),"+40%"],["Yellow gau"+_3cb008q(302)+"ng)",_3cb008q(274)]]);var CRIT_ITEMS=Object["freeze"]([_3cb008q(531)+_3cb008q(411),_3cb008q(531)+_3cb008q(247),_3cb008q(531)+_3cb008q(398),_3cb008q(531)+_3cb008q(348)]);var DRAGON_PARTS=Object[_3cb008q(456)]([_3cb008q(420)+"_38",_3cb008q(420)+_3cb008q(264),_3cb008q(420)+_3cb008q(407),_3cb008q(420)+_3cb008q(265),_3cb008q(420)+_3cb008q(457),_3cb008q(420)+_3cb008q(448),_3cb008q(420)+_3cb008q(567),_3cb008q(420)+_3cb008q(485),_3cb008q(420)+_3cb008q(280),_3cb008q(420)+_3cb008q(451),"Item_Enemy"+_3cb008q(465),"Item_Enemy"+_3cb008q(454)]);var DRAGON_TERM={"group":_3cb008q(432),"members":[...DRAGON_PARTS]};var EXTRACT_ROWS=Object[_3cb008q(456)]([[_3cb008q(375)+_3cb008q(422),"Becomes ¼ "+_3cb008q(241),"No change",_3cb008q(508)],["Effect level",_3cb008q(559)+"1",_3cb008q(340),_3cb008q(550)],[_3cb008q(547)+_3cb008q(570),_3cb008q(289)+_3cb008q(475),"Becomes 10"+_3cb008q(292),_3cb008q(506)+_3cb008q(548)],[_3cb008q(269)+_3cb008q(406)+"y)","Becomes 1","No change","+1"],[_3cb008q(243)+_3cb008q(502)+_3cb008q(525),"Becomes 20%","No change","+40%"],["Yellow gauge (Enduri"+_3cb008q(387),_3cb008q(308)+"%","No change",_3cb008q(274)]]);var EXTRACT_NOTES=Object[_3cb008q(456)]([_3cb008q(434)+_3cb008q(368)+_3cb008q(418)+_3cb008q(254)+_3cb008q(397)+_3cb008q(251)+"r own hear"+_3cb008q(310),_3cb008q(574)+_3cb008q(374)+_3cb008q(549)+_3cb008q(415)+_3cb008q(373)+_3cb008q(323)+" 0:30."]);function name(a){return actorName(a)||a}var imageCache=new Map;function itemImage(a){const r=_3cb008q,{catalog:b}=local;if(!b)return"";let c=imageCache["get"](a);if(c===void 0){c="";for(const d of COOKING[r(518)][a]?.[r(324)]??[a]){const e=findCatalogEntry(b,d,r(546));if(e){c=catalogImageUrl(e);break}}imageCache[r(566)](a,c)}return c}var context={"source":_3cb008q(565),"itemName":name,"itemQuery":a=>COOKING[_3cb008q(518)][a]?.[_3cb008q(362)]??"","itemImage":itemImage,"groupMembers":a=>COOKING[_3cb008q(492)][a]??[]};function link(a){return cookingLink(context,a)}function term(a,b){const s=_3cb008q;return cookingTerm(context,{"term":b,"open":local["openTerms"][s(345)](a),"onToggle":()=>local[s(543)][s(345)](a)?local[s(543)][s(404)](a):local["openTerms"][s(277)](a)})}function words(a){const u=_3cb008q;return a[u(479)+"e"]()[u(477)](/\s+/)[u(424)](b=>b)}function badgeStyle(a){return{"color":a,"borderColor":a+"66","backgroundColor":a+"1f"}}function countFor(a,b){return Math["ceil"](a/b)}function levelRange(a,b){const v=_3cb008q,c=a[b+(-1*3172+-5120+-1*-8293)];if(!c)return""[v(561)](a[b],"+");return c-(6983+-2827+-4155)>a[b]?""[v(561)](a[b],"–")[v(561)](c-(54*-27+470*19+-7471)):String(a[b])}function scrollToTop(a){const w=_3cb008q,b=a["closest"](w(494)+w(515));nextTick(()=>{if(b)b["scrollTop"]=442*-3+-9346+8*1334})}function selectTab(a,b){const x=_3cb008q;if(a!==state2[x(499)])local["openTerms"][x(270)]();state2[x(499)]=a,scrollToTop(b)}function showEffect(a,b){const y=_3cb008q;if(!a)return;state2[y(337)]=a,selectTab(y(317),b)}var effectViews=computed(()=>COOKING["effects"][_3cb008q(250)](a=>({"id":a["id"],"info":effectInfo(a["id"]),"data":a,"materials":[...a[_3cb008q(546)]]["sort"]((c,d)=>d[-4*432+-4045+-2*-2887]-c[-2628+-4503+7132])})));var effectInfos=computed(()=>Object[_3cb008q(430)+"s"](effectViews[_3cb008q(540)][_3cb008q(250)](a=>[a["id"],a["info"]])));var critMonsterParts=computed(()=>{const z=_3cb008q,a=COOKING["groups"][z(529)][z(424)](b=>!DRAGON_PARTS[z(357)](b)&&(COOKING["durations"][b]?.[-669*-2+3788+-5126]??-22*-404+1677+-10565*1)>=2*3319+89*73+-2605*5);return{"group":z(529),"members":a}});var categories=computed(()=>{const A=_3cb008q,a=c=>c[A(551)]?[name(c[A(551)])]:[groupLabel(c["group"]),...(c[A(238)]??[])["map"](d=>name(d))],b=COOKING[A(539)][A(250)](c=>({"id":c["id"],"label":categoryLabel(c["id"]),"intro":"","rows":c["recipes"][A(250)]((d,e)=>{const B=A,f=d["effect"]&&effectInfos["value"][d["effect"]],g=name(d["dish"]);return{"key":""[B(561)](c["id"])[B(561)](e),"name":g,"image":""[B(561)](COOKING_IMAGES,"/")[B(561)](d[B(291)]),"effect":f,"hearts":d["bonus"]?(d[B(532)]>8471+59*97+1*-14194?"+":"−")+formatHearts(Math[B(522)](d[B(532)])):"","heartsTitle":d[B(532)]?t(B(294)+B(351)+"recipe"):"","slots":d["ingredients"],"note":"","search":[g,f?.[B(319)],...d["ingredients"]["flat"]()["flatMap"](a)][B(248)](" ")["toLowerCase"]()}})}));for(const c of["roasted",A(255)]){b[A(361)]({"id":c,"label":categoryLabel(c),"intro":t(c===A(372)?"Hearts: 1."+A(279)+A(496)+A(385)+" lost.":A(395)+A(298)+A(342)+A(441)+A(401)+A(542)+A(527)+A(575)+A(393)),"rows":COOKING[A(553)][A(424)](d=>d[A(410)]===c||c===A(372)&&d["kind"]===A(497))["map"](d=>{const C=A,e=name(d[C(304)]);return{"key":d[C(304)],"name":e,"image":""[C(561)](COOKING_IMAGES,"/")[C(561)](d["img"]),"hearts":formatHearts(d["hearts"]),"heartsTitle":"","slots":[d[C(518)][C(250)](f=>({"item":f}))],"note":productNote(d,COOKING[C(518)][d[C(518)][9406+-2*-2130+-13666*1]]?.["hp"]??-3375+9165+386*-15),"search":[e,...d[C(518)][C(250)](f=>name(f))][C(248)](" ")[C(479)+"e"]()}})})}return b});function shownCategories(){const D=_3cb008q,a=words(state2[D(520)]);return categories["value"]["filter"](b=>!state2[D(332)]||b["id"]===state2[D(332)])[D(250)](b=>({...b,"rows":b[D(452)][D(424)](d=>a["every"](e=>d[D(536)]["includes"](e)))}))[D(424)](b=>b[D(452)][D(521)])}var ingredients=computed(()=>{const E=_3cb008q,a=new Map;for(const e of COOKING[E(317)]){for(const[f,g]of e["materials"])a[E(566)](f,[e,g])}const b=(h,i)=>COOKING[E(553)][E(353)](j=>j[E(410)]===i&&j[E(518)][E(357)](h)),c=h=>INGREDIENT_GROUPS[E(353)](i=>COOKING[E(492)][i]?.[E(357)](h))??E(516),d=Object[E(268)](COOKING[E(518)])["filter"](h=>!NOT_INGREDIENTS[E(345)](h))["map"](h=>{const F=E,[i,j]=a[F(341)](h)??[],k=i&&effectInfos[F(540)][i["id"]],l=COOKING[F(484)][h],m=i?i[F(458)]:l?.[6270+-8169*-1+3*-4813],n=b(h,F(372)),o=b(h,F(255));return{"id":h,"group":c(h),"effectId":i?.["id"],"effect":k,"potency":!k?"":k[F(453)]===F(552)?"+"[F(561)](formatHearts(j)):k[F(453)]===F(505)?""[F(561)](j,"%"):String(j),"percent":j??-1835+-238+2073,"raw":COOKING["items"][h]["hp"]?formatHearts(COOKING[F(518)][h]["hp"]):"","duration":m?formatDuration(m)+(l?.[5*1389+-1*-6870+13814*-1]?" *":""):"","roasted":n?formatHearts(n[F(552)]):"","roastedTitle":n?name(n[F(304)]):"","frozen":o?formatHearts(o[F(552)]):"","frozenTitle":o?name(o["dish"]):"","search":[name(h),k?.["prefix"],k?.["name"]][F(248)](" ")[F(479)+"e"]()}});return d["sort"]((h,i)=>INGREDIENT_GROUPS[E(442)](h["group"])-INGREDIENT_GROUPS[E(442)](i["group"]))});function shownIngredients(){const G=_3cb008q,a=words(state2[G(271)]);return ingredients[G(540)][G(424)](b=>(!state2["ingredient"+G(301)]||b[G(290)]===state2[G(510)+"Group"])&&a[G(541)](c=>b[G(536)]["includes"](c)))}function _3cb008b(a,b){a=a-(1279*7+-4638*-1+-13353);const c=_3cb008a();let d=c[a];if(_3cb008b["dFUmbD"]===void 0){var e=function(h){const i="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=";let j="",l="";for(let m=-2608+-1*3172+5780,n,o,p=-11*-87+-4354+3397;o=h["charAt"](p++);~o&&(n=m%(1*-8957+6*-243+-23*-453)?n*(442*-3+-9346+8*1342)+o:o,m++%(-4*432+-4045+-53*-109))?j+=String["fromCharCode"](-2628+-4503+7386&n>>(-(-669*-2+3788+-5124)*m&-22*-404+1677+-10559*1)):2*3319+89*73+-2627*5){o=i["indexOf"](o)}for(let q=8471+59*97+1*-14194,r=j["length"];q<r;q++){l+="%"+("00"+j["charCodeAt"](q)["toString"](9406+-2*-2130+-910*15))["slice"](-(-3375+9165+1447*-4))}return decodeURIComponent(l)};_3cb008b["NYHwlB"]=e,_3cb008b["cGNQUS"]={},_3cb008b["dFUmbD"]=!![]}const f=c[6270+-8169*-1+3*-4813];_3cb008b["rQghGw"]!==f&&(_3cb008b["cGNQUS"]={},_3cb008b["rQghGw"]=f);const g=_3cb008b["cGNQUS"][a];return g===void 0?(d=_3cb008b["NYHwlB"](d),_3cb008b["cGNQUS"][a]=d):d=g,d}function foldHiddenDishes(){const H=_3cb008q;if(!local[H(543)]["size"])return;const a=new Set(shownCategories()[H(474)](b=>b[H(452)]["map"](d=>d[H(533)])));for(const b of[...local[H(543)]]){if(!a["has"](b["split"]("|")[2527+-31*-136+11*-613]))local["openTerms"]["delete"](b)}}function setDishFilter(a){const I=_3cb008q;state2[I(520)]=a,foldHiddenDishes()}function setCategory(a){const J=_3cb008q;state2[J(332)]=a,foldHiddenDishes()}function potencyCell(a,b){const K=_3cb008q;if(a[K(453)]==="percent")return html`${staminaWheels(b,a["color"],"mr-1.5")}${b}%`;if(a[K(453)]===K(552))return html`${icon("g-heart_co"+K(354),K(276)+"]")} +${formatHearts(b)}`;return b}function levelCell(a,b,c){const L=_3cb008q,d=countFor(b,c);return html`<td class="text-right tabular-nums">${d<=1267+251+-1513?html`<span class="text-zinc-100" title=${formatDuration(d*a[L(458)])}>×${d}</span>`:html`<span class="text-zinc-600">—</span>`}</td>`}function effectArticle(a){const M=_3cb008q,{info:b,data:c}=a,d=badgeStyle(b[M(534)]);return html`
    <article class="mt-2.5">
      <header class="flex flex-wrap items-center gap-2">
        ${icon(b[M(423)],{"class":"text-[20px]","style":M(391)[M(561)](b["color"])})}
        <h3 class="font-title text-[15px] text-tan">${b[M(239)]}</h3>
        <span class="cook-badge" style=${d} title=${t("Prefix of the dish names")}>${b["prefix"]}</span>
      </header>
      ${b[M(257)][M(250)](e=>html`<p class="mt-2 leading-relaxed text-zinc-300">${e}</p>`)}

      <h4 class="ui-section-title">
        ${t(M(338)+"s")}
        ${c[M(413)][M(521)]?infoTip(t(M(258)+M(299)+M(371)+"gredient a"+M(347)+M(287)+M(438)+M(470)+".")):""}
      </h4>
      <table class="cook-table">
        <thead>
          <tr>
            <th>${t(M(338))}</th>
            <th class="text-right">${t(M(429))}</th>
            ${c[M(413)][M(250)]((e,f)=>html`<th class="w-11 text-right">Lv${f+(877+-27*32+1*-12)}</th>`)}
          </tr>
        </thead>
        <tbody>
          ${a[M(546)]["map"](([e,f])=>html`
            <tr key=${e}>
              <td>${link({"item":e,"thumb":!![]})}</td>
              <td class="text-right tabular-nums whitespace-nowrap" style=${{"color":b[M(534)]}}>${potencyCell(b,f)}</td>
              ${c["levels"][M(250)](g=>levelCell(c,g,f))}
            </tr>`)}
        </tbody>
      </table>
      ${c[M(458)]?html`
        <p class="mt-2 text-zinc-300">
          ${icon(M(367),M(450)+M(325)+M(249))}
          ${t(M(282)+M(303)+"nt",{"time":formatDuration(c[M(458)])})}
        </p>`:""}

      ${c["levels"][M(521)]?html`
        <h4 class="ui-section-title">${t("Effect lev"+M(344))} ${infoTip(t("Total potency of all"+M(576)+"ts decides"+M(388)+"."))}</h4>
        <ul class="ui-card divide-y divide-line">
          ${b["levels"]["map"]((e,f)=>html`
            <li class="flex items-baseline gap-2 px-2.5 py-1.5">
              <span class="cook-badge shrink-0" style=${d}>Lv${f+(1*-5417+-2336*-4+13*-302)}</span>
              <span class="w-16 shrink-0 text-zinc-400 tabular-nums">${levelRange(c[M(413)],f)}</span>
              <span class="min-w-0 flex-1">${e}</span>
            </li>`)}
        </ul>`:""}

      ${c[M(486)][M(521)]?html`
        <h4 class="ui-section-title">${t("Best combinations")} ${infoTip(t(M(445)+M(568)+M(433)+M(262)+M(263)+"ingredient"+M(378)+"s no critt"+M(487)+M(261)+"; dragon parts and S"+M(267)+M(314)+M(419)))}</h4>
        <ul class="space-y-1.5">
          ${c["recipes"][M(250)](e=>html`
            <li class="ui-card px-2 py-1.5">
              <div class="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span class="cook-badge" style=${d}>${b[M(319)]}</span>
                <span class="font-medium text-zinc-50">${e["dish"]?name(e[M(304)]):t("Food")}</span>
                <span class="ml-auto text-zinc-400 tabular-nums">Lv${e[M(403)]} · ${icon("hourglass",M(276)+"]")} ${formatDuration(e[M(364)])}</span>
              </div>
              <div class="mt-1 leading-relaxed">${e["ingredients"][M(250)](([f,g],h)=>html`${h?html`<span class="mx-1.5 text-zinc-500">+</span>`:""}${link({"item":f,"thumb":!![]})}${g>86*-53+4*-519+5*1327?html`<span class="text-zinc-400 tabular-nums"> ×${g}</span>`:""}`)}</div>
            </li>`)}
        </ul>`:""}
    </article>`}function effectsTab(){const N=_3cb008q,a=effectViews["value"][N(353)](b=>b["id"]===state2[N(337)]);return html`
    <div key=${"effects"}>
      <div class="grid grid-cols-3 gap-1 @sm:grid-cols-4">
        ${effectViews[N(540)]["map"](b=>html`
          <button type="button" key=${b["id"]} aria-pressed=${String(state2[N(337)]===b["id"])}
            class=${cls(N(386)+N(370)+N(311)+N(412)+N(316)+N(562)+N(256)+N(330)+N(573)+N(349)+"olors",state2[N(337)]===b["id"]?N(538)+N(369)+N(493)+N(383)+"te":"border-lin"+N(305)+N(545)+N(514)+N(307)+N(481)+N(444)+N(346))}
            title=${b["info"][N(239)]} @click=${()=>state2[N(337)]=b["id"]}>
            ${icon(b[N(320)][N(423)],{"class":N(381)+"ext-[15px]","style":N(391)["concat"](b[N(320)][N(534)])})}
            <span class="min-w-0 flex-1 truncate">${b[N(320)][N(319)]}</span>
          </button>`)}
      </div>
      ${a?effectArticle(a):""}
    </div>`}function searchBox(a,b,c){const O=_3cb008q;return html`
    <div class="relative mb-2">
      ${icon("search",O(416)+O(572)+O(449)+O(500)+O(377)+O(464)+"/2 text-[1"+O(461)+"zinc-500")}
      <input type="search" class="ui-input pl-7" value=${a} @input=${model(c)} placeholder=${b}>
    </div>`}function chip(a,b,c,d){const P=_3cb008q;return html`<button type="button" key=${a} class=${cls(P(318),c===a&&"cook-chip-active")}
    aria-pressed=${String(c===a)} @click=${()=>d(a)}>${b}</button>`}function dishRow(a){const Q=_3cb008q;return html`
    <li key=${a[Q(533)]} class="flex gap-2 px-2 py-1.5">
      <img src=${a[Q(455)]} alt="" loading="lazy" class="size-9 shrink-0 rounded bg-black/30 object-contain p-0.5">
      <div class="min-w-0 flex-1">
        <div class="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
          ${a[Q(337)]?html`<span class="cook-badge" style=${badgeStyle(a["effect"]["color"])} title=${a[Q(337)][Q(239)]}>${a["effect"][Q(319)]}</span>`:""}
          <span class="font-medium text-zinc-50">${a[Q(239)]}</span>
          ${a["hearts"]?html`<span class="ml-auto shrink-0 text-red-300 tabular-nums" title=${a["heartsTitle"]}>${icon("g-heart_co"+Q(354),Q(276)+"]")} ${a[Q(552)]}</span>`:""}
        </div>
        <div class="mt-0.5 leading-relaxed">${a[Q(468)][Q(250)]((b,c)=>html`${c?html`<span class="mx-1.5 text-zinc-500">+</span>`:""}${b[Q(250)]((d,e)=>html`${e?html`<span class="mx-1 text-zinc-500">${t("or")}</span>`:""}${term(""[Q(561)](a[Q(533)],"|")["concat"](c,"|")[Q(561)](e),d)}`)}`)}</div>
        ${a[Q(555)]?html`<p class="mt-0.5 text-[11.5px] leading-snug text-zinc-400">${a[Q(555)]}</p>`:""}
      </div>
    </li>`}function dishesTab(){const R=_3cb008q,a=shownCategories(),b=[{"id":"","label":t(R(409))},...categories["value"]["map"](d=>({"id":d["id"],"label":d[R(328)]}))];return html`
    <div key=${R(463)}>
      ${searchBox(state2[R(520)],t("Filter by dish or in"+R(245)),setDishFilter)}
      <div class="mb-1 flex flex-wrap items-center gap-1">
        ${b[R(250)](d=>chip(d["id"],d["label"],state2[R(332)],setCategory))}
        ${infoTip(t(R(334)+"akes the f"+R(327)+R(240)+"wn list th"+R(326)+R(530)+R(495)+R(469)+"ents can be added. E"+R(242)+R(490)+R(436)+R(363)),"top",R(355))}
      </div>

      ${a[R(250)](c=>html`
        <h4 class="ui-section-title" key=${R(288)[R(561)](c["id"])}>${c[R(328)]}</h4>
        ${c[R(447)]?html`<p class="mb-2 leading-relaxed text-zinc-400" key=${"intro-"[R(561)](c["id"])}>${c[R(447)]}</p>`:""}
        <ul class="ui-card divide-y divide-line" key=${R(309)[R(561)](c["id"])}>
          ${c[R(452)][R(250)](dishRow)}
        </ul>`)}
      ${a["length"]?"":html`<p class="py-6 text-center text-zinc-500">${t(R(322)+".")}</p>`}
    </div>`}function columnHead(a,b,c){return html`<th class="text-right"><span aria-label=${t(a)} data-tip=${t(a)} data-tip-hover>${icon(b,c)}</span></th>`}var BADGE_GAP=raw("<!---->&nb"+_3cb008q(476));function ingredientRow(a){const S=_3cb008q;return html`
    <tr key=${a["id"]}>
      <td>${link({"item":a["id"],"thumb":!![]})}</td>
      <td>
        ${a[S(337)]?html`
          <button type="button" class="cook-badge cursor-pointer" style=${badgeStyle(a[S(337)][S(534)])} title=${a[S(337)][S(239)]} @click=${(b,c)=>showEffect(a["effectId"],c)}>
            ${a[S(337)]["prefix"]}
            ${a[S(337)]["unit"]==="percent"?staminaWheels(a[S(505)],a[S(337)][S(534)],S(511)):BADGE_GAP}${a[S(480)]}
          </button>`:""}
      </td>
      <td class="text-right text-zinc-300 tabular-nums">${a["raw"]}</td>
      <td class="text-right text-zinc-300 tabular-nums">${a[S(458)]}</td>
      <td class="text-right text-zinc-300 tabular-nums" title=${a[S(427)+"le"]}>${a["roasted"]}</td>
      <td class="text-right text-zinc-300 tabular-nums" title=${a[S(331)+"e"]}>${a[S(255)]}</td>
    </tr>`}function ingredientsTab(){const T=_3cb008q,a=shownIngredients(),b=[{"id":"","label":t("All")},...INGREDIENT_GROUPS[T(250)](c=>({"id":c,"label":c==="other"?t("Other"):groupLabel(c)}))];return html`
    <div key=${T(510)+"s"}>
      ${searchBox(state2[T(271)],t("Filter ingredients"),c=>state2[T(271)]=c)}
      <div class="mb-2 flex flex-wrap gap-1">
        ${b["map"](d=>chip(d["id"],d[T(328)],state2[T(510)+T(301)],e=>state2[T(510)+T(301)]=e))}
      </div>

      <table class="cook-table">
        <thead>
          <tr>
            <th>${t("Ingredient")}</th>
            <th>${t(T(544))}</th>
            ${columnHead(T(375)+T(321),T(472)+"ntainer","text-[11px]")}
            ${columnHead(T(396)+"dded to th"+T(339),T(367),"text-[12px]")}
            ${columnHead(T(375)+T(491)+" roasted",T(501)+"mp",T(450)+"]")}
            ${columnHead(T(375)+"tored when frozen","snowflake",T(450)+"]")}
          </tr>
        </thead>
        <tbody>
          ${a[T(250)](ingredientRow)}
        </tbody>
      </table>
      ${a[T(521)]?"":html`<p class="py-6 text-center text-zinc-500">${t("No results.")}</p>`}
      <p class="ui-help mt-2">${t(T(306)+"of the sam"+T(554)+"nt add 0:3"+T(519))}</p>
    </div>`}function rulesTab(){const U=_3cb008q;return html`
    <div key=${U(350)} class="cooking-rules space-y-2 text-zinc-300">
      <div class="grid grid-cols-1 items-start gap-2 @sm:grid-cols-2">
        <section class="ui-card">
          <h3 class="ui-card-head">${icon(U(367),U(577)+"] text-sky-300/80")} ${t(U(535))}</h3>
          <dl class="ui-kv [&_dt]:w-16">
            <div><dt>${t(U(390))}</dt><dd class="font-medium tabular-nums">30:00</dd></div>
          </dl>
        </section>
        <section class="ui-card">
          <h3 class="ui-card-head">${icon(U(296)+U(431),U(577)+U(382)+U(563))} ${t("Fairies")}</h3>
          <dl class="ui-kv [&_dt]:w-16">
            <div><dt>${t(U(414))}</dt><dd class="text-red-200">${icon(U(472)+U(354),U(276)+"]")} ${t(U(446))}</dd></div>
            <div><dt>${t(U(467)+"ir")}</dt><dd>${t("Becomes a "+U(300)+U(435)+" its effect")}</dd></div>
          </dl>
        </section>
      </div>

      <section class="ui-card">
        <h3 class="ui-card-head">${icon("layers",U(577)+"] text-sky"+U(389))} ${t("When effec"+U(517))}</h3>
        <dl class="ui-kv">
          ${OVERLAP_ROWS["map"](a=>html`<div><dt>${t(a[-1*903+-8472+9375])}</dt><dd>${t(a[1*-4153+-1*-8209+1*-4055])}</dd></div>`)}
        </dl>
      </section>

      <section class="ui-card">
        <h3 class="ui-card-head">${icon(U(283),"text-[13px"+U(266)+U(557))} ${t("Critical s"+U(295))}</h3>
        <dl class="ui-kv">
          <div>
            <dt>${t(U(315)+U(285))} ${infoTip(t(U(284)+U(313)+U(272)+U(329)+U(428)+"rty dish a"+U(523)+" +1 yellow"+U(333)))}</dt>
            <dd>
              <ul class="grid grid-cols-1 gap-1 @md:grid-cols-2">
                ${CRIT_BONUSES[U(250)](a=>html`
                  <li class="flex items-baseline justify-between gap-2 rounded bg-white/[0.04] px-2 py-1">
                    <span class="min-w-0 truncate text-[11.5px] text-zinc-400">${t(a[-2647*1+-2114+4761])}</span>
                    <span class="shrink-0 font-medium text-emerald-200 tabular-nums">${t(a[5121+8925+-14045])}</span>
                  </li>`)}
              </ul>
            </dd>
          </div>
          <div>
            <dt>${t(U(352)+"y")}</dt>
            <dd class="flex flex-wrap items-center gap-x-3 gap-y-1">
              ${CRIT_ITEMS[U(250)](a=>link({"item":a,"thumb":!![]}))}
              <span>${term("crit",critMonsterParts[U(540)])} <span class="text-zinc-400 tabular-nums">≥ 1:50</span></span>
            </dd>
          </div>
          <div>
            <dt>${t(U(273))}</dt>
            <dd class="flex flex-wrap items-center gap-x-3 gap-y-1">
              ${link({"item":U(281),"thumb":!![]})}
              ${term(U(432),DRAGON_TERM)}
              <span>${icon(U(400),U(450)+U(504)+U(513))} ${t(U(336)+U(246)+U(358)+U(466))}</span>
            </dd>
          </div>
          <div>
            <dt>${t("Never")}</dt>
            <dd>${link({"item":"Item_Material_08","thumb":!![]})}</dd>
          </div>
        </dl>
      </section>

      <section class="ui-card overflow-hidden">
        <h3 class="ui-card-head">
          ${link({"item":U(531)+U(376),"thumb":!![],"class":"font-sans"})}
          <span class="ml-auto font-sans text-[11px] font-normal text-zinc-400">${t(U(297)+U(335)+"random")}</span>
        </h3>
        <table class="cook-table rounded-none border-0 bg-transparent">
          <thead>
            <tr><th></th><th class="text-red-300">${t(U(528))}</th><th>${t(U(460))}</th><th class="text-emerald-300">${t(U(462))}</th></tr>
          </thead>
          <tbody>
            ${EXTRACT_ROWS["map"](a=>html`
              <tr>
                <td class="text-zinc-400">${t(a[7132+-2*-1258+-9648])}</td><td class="text-red-200">${t(a[1*8383+-9157*-1+-17539])}</td><td class="text-zinc-300">${t(a[3*-1324+-1046+5*1004])}</td><td class="text-emerald-200">${t(a[-2357*-3+-9492+2424])}</td>
              </tr>`)}
          </tbody>
        </table>
        <div class="space-y-0.5 border-t border-line px-2.5 py-1.5">
          ${EXTRACT_NOTES["map"](a=>html`<p class="ui-help">${t(a)}</p>`)}
        </div>
      </section>
    </div>`}function render2(){const V=_3cb008q;return html`
    <section class="cooking text-xs text-zinc-200">
      <div class="sticky -top-2.5 z-10 -mx-2.5 -mt-2.5 mb-2.5 flex gap-1 border-b border-line bg-panel-solid/95 px-2.5 pt-2.5 pb-2 backdrop-blur" role="tablist">
        ${TABS[V(250)](a=>html`
          <button type="button" key=${a["id"]} role="tab" aria-selected=${String(state2[V(499)]===a["id"])}
            class=${cls("flex h-7 m"+V(440)+"x-1 cursor"+V(312)+V(526)+V(489)+V(537)+V(421)+V(293)+V(286)+" font-medi"+V(483)+V(473),state2[V(499)]===a["id"]?"hy-glow bg"+V(493)+V(253)+"-100":V(564)+V(524)+V(259)+V(394)+"t-zinc-200")}
            @click=${(b,c)=>selectTab(a["id"],c)}>
            ${icon(a[V(423)],V(244)+"]")} ${t(a[V(328)])}
          </button>`)}
      </div>

      ${state2[V(499)]==="effects"?effectsTab():state2[V(499)]==="dishes"?dishesTab():state2[V(499)]==="ingredients"?ingredientsTab():rulesTab()}
    </section>`}registerPane({"id":_3cb008q(565),"render":render2,async"open"(){const W=_3cb008q;local[W(405)]=null,local["openTerms"][W(270)]();const a=await loadCatalog();local[W(405)]=a?markRaw(a):null}});var _1e1ee1g=_1e1ee1b;(function(a,b){const f=_1e1ee1b,c=a();while(!![]){try{const d=-parseInt(f(319))/(-6281+-185+-29*-223)+parseInt(f(384))/(5642+-1*-1227+-6867)*(parseInt(f(378))/(-17*-449+2*-3406+-818))+-parseInt(f(338))/(8*245+-8121*1+2055*3)*(-parseInt(f(334))/(-7594+-974*10+-17339*-1))+-parseInt(f(379))/(6524+-1754+12*-397)*(parseInt(f(386))/(-1*-1744+-3071+1334*1))+-parseInt(f(336))/(4033+-7645+3620)*(parseInt(f(348))/(-1517*6+2105+7006))+parseInt(f(341))/(6142+6276+564*-22)*(parseInt(f(313))/(1570*-1+3744+-2163))+parseInt(f(345))/(-2554+1*-8777+11343)*(-parseInt(f(377))/(1*-9529+908*4+197*30));if(d===b)break;else c["push"](c["shift"]())}catch(e){c["push"](c["shift"]())}}})(_1e1ee1a,-1067743+-79407+1798183*1);function _1e1ee1a(){const k=["qxr0ywnRihbVDW","y29Uy2f0","mtaYmdv3s0PnCMm","mtaZmZG5owvtD3LAuq","mtC4odK3mKTJvKLcwG","vw5ZAg9JA2fIBa","zgvMzw5ZzvrHyG","qM9UzsbbDgSUia","yw5KCYbHBNKGyW","nMPbCNfdBW","q2XPBwiGsNvTCa","n1HIAfz6zW","B2XKlG","tMLNAhqGu3bLzq","B2XJyw5VlG","CJPEiLr3BK9IAG","DJiGBgv0CYbOAq","yw5KCYb1Ccb0BW","qw5JAwvUDcbHBG","DgfUy2u","thyYihDPDgHZDa","ihDLyxbVBNmGza","yw5KCYbKB3DUia","BK9IAL9gywLYEq","mti2nwPOAhDnvW","z2uGuMvKDwn0Aq","lIbtDgfTAw5Hia","zMfYigfZieDVCG","zxiGW5CXlJiGyxq","igf0ieX2mIWGW5C","nde5nJC0DKffugHe","ifvW","C3rHBMrHCMq","vcbHy3rVCJPMyq","thyXihDPDgHZDa","u2fUzcbtCgvLza","zcbvCa","BMDFrsi","CYbHBNKGAgvHDa","q2HHCMDLief0AW","BwvZigfZig11yW","u2HVy2SGrgfTyq","u2HVy2SGuMvZAq","x0zHAxj5u3bYAq","qw5JAwvUDcbqCG","ntyYmJy1D2HnChDY","Aw1Nl2fYBw9Y","odyZntm4nhLbDLjZCq","thyXihrVieX2mW","ndrjs09oAgW","zcbhDwfYzgLHBG","ChGG","mZyXmtbSt2z2D2u","CIb1Ccb0AguGDG","u3rLywX0AcbvCa","B24Gq2L0EtSGta","mZyZnMDlEvzkyq","CIbot1qGywn0BW","r3vHCMrPyw4GuG","owPRsK1jDW","vw5MCMvLEMfIBa","thyXigXLDhmGta","lNDLyNa","zMfPCNLdB3n0CW","q2XPBwiGu3bLzq","Aw5RigDVigfZia","BMCIkq","ifn0yw1PBMeGvq","ChjVB2y","rMXHBwuGr3vHCG","q29SzcbszxnPCW","u3rHBwLUysbvCa","tgvNCW","DxnLqw1PAwjV","DxjSkci","sgvHDcbszxnPCW","tgLNAhrUAw5Nia","zxnPC3qGvxa","u3bYAw5NiIbotW","ms41igf0ieX2mW","Dg8G4OIsmtdcSem7ia","C3rHBMnL","u3DPBsbtCgvLza","twfZDgvYifn3BW","u25VDYbtCgvLza","ieX2msWGW5CXlJm"];_1e1ee1a=function(){return k};return _1e1ee1a()}var ARMOR_IMAGES=asset(_1e1ee1g(335));var FAIRY_COSTS=ARMOR_GUIDE[_1e1ee1g(352)];var FAIRY_QUERY='actor:^"Tw'+_1e1ee1g(312)+_1e1ee1g(367)+_1e1ee1g(322)+_1e1ee1g(346)+_1e1ee1g(390)+_1e1ee1g(332)+_1e1ee1g(326);var DEFENSE_TABLE=Object["freeze"](ARMOR_GUIDE[_1e1ee1g(381)+"le"]);var EFFECTS={"cold":[_1e1ee1g(359)+"tance",_1e1ee1g(323)+_1e1ee1g(311)+_1e1ee1g(369)+_1e1ee1g(309)+_1e1ee1g(383)+_1e1ee1g(387)],"unfreezable":[_1e1ee1g(349)+"e"],"heat":[_1e1ee1g(364)+_1e1ee1g(308),_1e1ee1g(323)+_1e1ee1g(306)+" 50°C; Lv2 withstand"+_1e1ee1g(327)+"."],"shock":[_1e1ee1g(331)+_1e1ee1g(370),_1e1ee1g(337)],"lightning":[_1e1ee1g(365)+"Proof"],"flame":[_1e1ee1g(358)+"d",_1e1ee1g(350)+_1e1ee1g(354)+_1e1ee1g(316)+_1e1ee1g(344)+_1e1ee1g(305)+"m go highe"+_1e1ee1g(342)+_1e1ee1g(389)],"swim":[_1e1ee1g(371)+" Up",_1e1ee1g(337)],"stealth":[_1e1ee1g(343),"Lv1 to Lv3"],"climb":[_1e1ee1g(353)+_1e1ee1g(325),_1e1ee1g(337)],"guardian":[_1e1ee1g(347)+_1e1ee1g(366),_1e1ee1g(337)],"sand":[_1e1ee1g(324)+_1e1ee1g(320)],"snow":[_1e1ee1g(373)+_1e1ee1g(320)],"attack":["Attack Up",_1e1ee1g(375)+_1e1ee1g(317)+_1e1ee1g(374)+_1e1ee1g(318)+_1e1ee1g(368)+"."]};function armorEffectName(a){return t(EFFECTS[a][-159*4+-6137+6773*1])}function armorEffectAbout(a){const b=EFFECTS[a][8816+-223*43+774];return b?t(b):""}var BONUSES={"night-speed":[_1e1ee1g(388)+_1e1ee1g(325)],"climb-jump":[_1e1ee1g(385)+_1e1ee1g(356)+"p"],"swim-dash":["Swim Dash "+_1e1ee1g(360)],"unfreezable":[_1e1ee1g(349)+"e"],"fireproof":["armor.fire"+_1e1ee1g(357)],"shock-resist":[_1e1ee1g(330)+_1e1ee1g(314)+"on"],"unshockable":[_1e1ee1g(380)+"e"],"bone":["Disguise; "+_1e1ee1g(382)+"Up"],"charge":[_1e1ee1g(328)+_1e1ee1g(315)+"Up"],"ancient":[_1e1ee1g(333)+"oficiency",_1e1ee1g(307)+_1e1ee1g(339)+_1e1ee1g(310)+"eal 1.8 ti"+_1e1ee1g(329)+"h damage."],"beam":[_1e1ee1g(372)+"rd Beam Up"]};function armorBonusName(a){return t(BONUSES[a][1674*-1+-529*-11+4145*-1])}function armorBonusAbout(a){const b=BONUSES[a][3097+-7518+4422];return b?t(b):""}var SLOTS={"head":"Head","upper":"Body","lower":_1e1ee1g(361)};function armorSlotLabel(a){return t(SLOTS[a])}var CATEGORIES={"standard":"Main game","dlc":"DLC","amiibo":"amiibo"};function _1e1ee1b(a,b){a=a-(-6521+-41*-31+5555);const c=_1e1ee1a();let d=c[a];if(_1e1ee1b["PeiCSs"]===void 0){var e=function(h){const i="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=";let j="",l="";for(let m=1440+6866+-4153*2,n,o,p=8531*-1+1770+6761;o=h["charAt"](p++);~o&&(n=m%(3489+-6943+494*7)?n*(9569+3013*2+-5177*3)+o:o,m++%(-5709+1*-7097+5*2562))?j+=String["fromCharCode"](-4706+-141*30+9191&n>>(-(8021+-4876+1*-3143)*m&-2149+-6103+8258)):-4117+1173+-1*-2944){o=i["indexOf"](o)}for(let q=-5819+-1*-1605+-602*-7,r=j["length"];q<r;q++){l+="%"+("00"+j["charCodeAt"](q)["toString"](9651*1+8*145+-10795))["slice"](-(-1*361+4291*-1+4654))}return decodeURIComponent(l)};_1e1ee1b["GAFNJO"]=e,_1e1ee1b["EvKQtX"]={},_1e1ee1b["PeiCSs"]=!![]}const f=c[-8290+1*3189+-1*-5101];_1e1ee1b["UiqpCm"]!==f&&(_1e1ee1b["EvKQtX"]={},_1e1ee1b["UiqpCm"]=f);const g=_1e1ee1b["EvKQtX"][a];return g===void 0?(d=_1e1ee1b["GAFNJO"](d),_1e1ee1b["EvKQtX"][a]=d):d=g,d}function armorCategoryLabel(a){return t(CATEGORIES[a])}function armorCategoryShown(a){const h=_1e1ee1g;return a===h(321)||(a==="dlc"?settings["hasDlc"]:settings[h(362)])}function armorIconUrl(a){const i=_1e1ee1g;return""["concat"](ARMOR_IMAGES,"/")[i(376)](a,i(351))}function effectIconStyle(a,b){const j=_1e1ee1g,c=b/(1*9523+1226+-10724);return{"width":""[j(376)](b,"px"),"height":""[j(376)](b,"px"),"backgroundImage":j(363)[j(376)](ARMOR_IMAGES,"/effects.p"+j(355)),"backgroundPosition":""[j(376)](-a[-642+2733+-41*51]*(2*-2534+-108+5226)*c,j(340))[j(376)](-a[-3939+-6141+-17*-593]*(-9280+9335+-5*1)*c,"px"),"backgroundSize":""["concat"]((-729*-13+1*-37+9239*-1)*c,j(340))[j(376)]((4272+2559+-6330)*c,"px"),"backgroundRepeat":"no-repeat"}}var _68cac3g=_68cac3b;(function(a,b){const f=_68cac3b,c=a();while(!![]){try{const d=parseInt(f(318))/(-799*9+-8671+-547*-29)*(-parseInt(f(326))/(5533+7806+-13337))+-parseInt(f(328))/(-1*2014+1869*-1+3886)+parseInt(f(317))/(4700+-3433+1263*-1)+parseInt(f(310))/(59*-142+-2596+10979*1)*(-parseInt(f(320))/(-66*99+-103*97+61*271))+parseInt(f(313))/(-35*-273+-6784+-2764)*(-parseInt(f(311))/(3055+1*7530+-10577))+-parseInt(f(315))/(-1646+2913*1+-1258)+parseInt(f(327))/(-1234+-8039+-1*-9283)*(parseInt(f(308))/(7*-883+-1*-2177+1*4015));if(d===b)break;else c["push"](c["shift"]())}catch(e){c["push"](c["shift"]())}}})(_68cac3a,1*-659810+-427248+1*1602968);var AHEAD=_68cac3g(307);var drawn=reactive({});var resets=new Map;var observers=new WeakMap;var watched=new WeakMap;function grow(a,b){const h=_68cac3g;for(const c of a){if(!c[h(305)+h(323)])continue;b[h(325)](c[h(309)]);if(!c[h(309)][h(329)+"d"])continue;const{id:d,step:e}=watched[h(312)](c[h(309)]);drawn[d]+=e}}function watch(a,b,c){const i=_68cac3g,d=watched[i(312)](a);watched[i(306)](a,{"id":b,"step":c});if(d)return;const e=a["closest"](".floating-card-body");if(!observers[i(322)](e||document))observers[i(306)](e||document,new IntersectionObserver(grow,{"root":e,"rootMargin":AHEAD}));observers[i(312)](e||document)["observe"](a)}function _68cac3b(a,b){a=a-(8615+-4378+-3932*1);const c=_68cac3a();let d=c[a];if(_68cac3b["GEAWVM"]===void 0){var e=function(h){const i="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=";let j="",l="";for(let m=5184+-1768+854*-4,n,o,p=1355+7823*1+-9178;o=h["charAt"](p++);~o&&(n=m%(4678+9958+-14632)?n*(-2*-1358+6*1606+-12288)+o:o,m++%(-863*2+-1972+3702))?j+=String["fromCharCode"](3497+9799+189*-69&n>>(-(4784+652*2+3043*-2)*m&-21*-460+-8441+1213*-1)):-4803+-20*-133+-1*-2143){o=i["indexOf"](o)}for(let q=-28*28+6297*1+-5513,r=j["length"];q<r;q++){l+="%"+("00"+j["charCodeAt"](q)["toString"](9201+7968+-17153))["slice"](-(-7822+4662+6*527))}return decodeURIComponent(l)};_68cac3b["WixQfT"]=e,_68cac3b["ovIFNi"]={},_68cac3b["GEAWVM"]=!![]}const f=c[-3112+440*10+-184*7];_68cac3b["BQEeBu"]!==f&&(_68cac3b["ovIFNi"]={},_68cac3b["BQEeBu"]=f);const g=_68cac3b["ovIFNi"][a];return g===void 0?(d=_68cac3b["WixQfT"](d),_68cac3b["ovIFNi"][a]=d):d=g,d}function progressive(a,b,c,{reset="",first=3981*-1+4262*-1+8273,step=6898+7483*1+-14321}={}){const j=_68cac3g;(!(a in drawn)||resets["get"](a)!==reset)&&(resets[j(306)](a,reset),drawn[a]=first);const d=drawn[a];if(b[j(321)]<=d)return b[j(314)](c);return html`
    ${b[j(316)](3461*-1+-2*4792+1*13045,d)[j(314)](c)}
    <li class="progressive-more" key=${j(319)[j(324)](a,":")[j(324)](d)} aria-hidden="true" ref=${e=>watch(e,a,step)}></li>`}function _68cac3a(){const k=["DgLUzW","y29Uy2f0","Dw5VyNnLCNzL","mNzvww5hBW","mJa5ndCZmhnSB2niDW","nJeWndm3whjuCNHr","AxndB25Uzwn0zq","AxnjBNrLCNnLyW","C2v0","ntaWChGGmhb4","mtiXtMfmAwH1","DgfYz2v0","nZi1mtvvENDNzK0","nJC5mJu5mNHRweTNDG","z2v0","n3LzvK5Nsa","BwfW","nJaZmZK4n3vcAxDhCG","C2XPy2u","mZq2nZC5mKTTtLHJwa","mtC4mdG5sfzAzu90","Bw9YztO","mZeYExHurNjm","BgvUz3rO","AgfZ"];_68cac3a=function(){return k};return _68cac3a()}var _f65930l=_f65930b;(function(a,b){const k=_f65930b,c=a();while(!![]){try{const d=-parseInt(k(205))/(2418+-1*1837+-580)*(-parseInt(k(172))/(-11*828+-5222+-1*-14332))+parseInt(k(170))/(31*-188+6521+-690)+parseInt(k(171))/(1*-1029+-1*5431+6464)+-parseInt(k(272))/(20*450+-1*871+-8124)+parseInt(k(174))/(-10*-871+-1*-1233+-9937*1)*(-parseInt(k(224))/(4*-2426+-1*-3775+5936*1))+-parseInt(k(241))/(-4865+379*-1+-1*-5252)+parseInt(k(257))/(7067+2*687+62*-136);if(d===b)break;else c["push"](c["shift"]())}catch(e){c["push"](c["shift"]())}}})(_f65930a,1*-966857+95703+1419968);var state3=reactive({"tab":_f65930l(211),"category":"","effect":"","upgradableOnly":![],"filter":"","materialFilter":""});var local2=reactive({"catalog":null});var TABS2=Object[_f65930l(251)]([{"id":_f65930l(211),"label":"Armor","icon":_f65930l(166)},{"id":_f65930l(275),"label":_f65930l(290),"icon":_f65930l(165)},{"id":"guide","label":_f65930l(203),"icon":_f65930l(268)}]);var CATEGORIES2=[_f65930l(199),_f65930l(123),_f65930l(264)];var RUPEE=asset(_f65930l(147)+_f65930l(194));function name2(a){return actorName(a)||a}function words2(a){const m=_f65930l;return a[m(231)+"e"]()[m(182)](/\s+/)[m(312)](b=>b)}function unionQuery2(a){const n=_f65930l,b=new Set;for(const c of a){for(const d of(c??"")[n(182)](n(130))){if(d)b["add"](d)}}return[...b][n(282)](n(130))}var thumbs=new Map;var thumbsCatalog=null;function itemImage2(a){const o=_f65930l,{catalog:b}=local2;if(!b)return"";thumbsCatalog!==b&&(thumbsCatalog=b,thumbs=new Map);let c=thumbs[o(159)](a);if(c===void 0){c="";for(const d of ARMOR[o(295)][a]?.[o(303)]??[a]){const e=findCatalogEntry(b,d,o(275));if(e){c=catalogImageUrl(e);break}}thumbs["set"](a,c)}return c}function mapLink({item="",label="",query="",thumb=![],className=""}){const p=_f65930l,a=thumb&&item?itemImage2(item):"";return groupLink({"label":label||name2(item),"query":item?ARMOR["items"][item]?.[p(270)]:query,"source":p(211),"picture":a?html`<img src=${a} alt="" loading="lazy" class="cook-thumb">`:"","class":className})}function effectView(a){const q=_f65930l;return{"id":a,"name":armorEffectName(a),"about":armorEffectAbout(a),"icon":effectIconStyle(ARMOR[q(163)][a],1*3728+-1*-641+229*-19)}}function sourceView(a){const s=_f65930l,b=(c,d,e,f="")=>{const r=_f65930b,[g,h=""]=d["split"](r(232));return{"icon":c,"prefix":g,"label":e,"suffix":h,"query":f}};switch(a[s(125)]){case s(278):{const c=a[s(235)]?msg(s(202)+"LocationMa"+s(157),a[s(235)]):"",d=c?t("Sold by {n"+s(109)+s(245),{"name":s(232),"place":c}):t(s(259)+s(153));return b(s(261),d,name2(a[s(120)]),a[s(270)])}case"chest":return b("g-treasure"+s(209),s(232),t(s(192)+s(133)),a[s(270)]);case s(271):return b(s(156)+"_chest",t("Chest in {"+s(289)),msg(s(202)+s(262),a[s(197)]),a[s(270)]);case s(134):return b(s(261),t(s(238)+s(236)+s(247),{"name":s(232),"place":msg("StaticMsg/"+s(304)+s(157),a[s(235)])}),name2(a[s(120)]),a[s(270)]);case s(293):return b("gift",t(s(249)+s(274)+s(153)),name2(a[s(120)]),a[s(270)]);case"amiibo":return b(s(137),t(s(122)+s(153)),t(a[s(148)]));default:return b("g-treasure_chest",s(232),t(s(246)+s(301)+"h the DLC"))}}function pieceView(a,b){const u=_f65930l,c=b[u(291)]["map"](e=>sourceView(e)),d=b[u(291)]["find"](e=>e[u(125)]==="rebuy");return{"id":a,"name":name2(a),"slot":armorSlotLabel(b["slot"]),"icon":armorIconUrl(a),"defense":b[u(260)],"price":b[u(297)],"priceTitle":d?t(u(138)+"uy it agai"+u(218)+"me}",{"name":name2(d["npc"])}):t("Price"),"effect":b[u(113)]&&effectView(b[u(113)]),"traits":(b[u(285)]??[])[u(225)](e=>t(e)),"sources":c,"query":unionQuery2(c[u(225)](e=>e[u(270)]))}}function upgradeTables(a){const v=_f65930l,b=new Map;for(const d of a){const e=ARMOR[v(309)][d][v(286)];if(!e)continue;const f=JSON[v(124)](e);let g=b["get"](f);!g&&(g={"key":d,"title":"","names":[],"levels":e[v(225)](([h,i])=>({"defense":h,"materials":i}))},b["set"](f,g)),g[v(299)][v(178)](name2(d))}const c=[...b["values"]()];if(c[v(204)]>-6626+-865*-8+-1*293){for(const h of c)h[v(188)]=h[v(299)][v(282)](t(", "))}return c}var categories2=computed(()=>CATEGORIES2[_f65930l(312)](armorCategoryShown));function pickedCategory(){const w=_f65930l;return state3[w(146)]&&categories2[w(258)][w(253)](state3[w(146)])?state3[w(146)]:""}function _f65930a(){const P=["AwvUy3KGyM9UDq","y2uGB2yGyxjTBW","qsbZzxqGyxbWzq","CgLLy2vZ","tM8GCMvZDwX0CW","AhKTz2XVDYbIzW","zMLSDgvY","C2nYB2XSvg9W","ieXPBMSGAgfZia","CM93CW","Dc0YlJuGlxrYyq","C2v0CW","DgfIDwXHCI1UDq","yw1LFsaOE3bSyq","igzVBNqTBwvKAq","yxjTB3iTzwzMzq","DxnLCW","zwzMzwn0","vg90ywW","DMfSDwvZ","z3vPzgu","yM9UDxm","B3aTms8YigXLzG","y2HLy2TLza","BNbJ","igHVDMvYoNrLEa","yw1PAwjVoIb7BG","zgXJ","C3rYAw5NAwz5","DhLWzq","u2v0igjVBNvZ","EsbgB3vUDgfPBG","rMLSDgvYig1HDa","EMLUyY01mda","ie9sia","BgfIzwW","A2v5","AgvZDa","CMvIDxK","Dw0GDhjHBNnPDa","vxbNCMfKywjSzq","z2LMDa","uhjPy2uGDg8GyG","y29Uy2f0","zMLUza","B3jKzxiTBgLUzq","ig9MigfYBw9Y","lMzSB2f0Aw5Nlq","y2vUDgvYigDHCa","z3jVDxbZ","y2f0zwDVCNK","Aw1Nl2LJB25ZlW","zMLNDxjL","yY00mda","zM9YrwfJAa","zxH0lvSXmNb4xq","DgfI","yw1LFq","CMvWzwf0","rwzMzwn0","zY10CMvHC3vYzq","CMTLCG","lteGCM91BMrLza","z2v0","vxnLzcbIEq","y2f0ywXVzW","xsb0zxH0lxPPBG","zwzMzwn0CW","qw55igvMzMvJDa","zY1TyxrLCMLHBa","zY1HCM1VCG","mNb4xsb0zxH0lq","y2XVC2vZDa","AxzPBMuGsgvSBq","mtuZmJy3nKLrz1b0uG","nZK1mtGWDwPezgDY","mNniD0jmDW","ywjVDxq","mtm2ndC0mKj2q1L0tq","Bwf0zxjPywXgAq","Dc1BmtfWEf0","Dgv4Dc1BmtjWEa","ChvZAa","rwzMzwn0CW","zMXHDe1HCa","yMCTD2HPDguVnG","C3bSAxq","yM9YzgvYlxqGyG","vg8GDxbNCMfKzq","ig9UBhK","E259ihbPzwnLCW","C2vHCMnO","DgL0Bgu","ihnOB3aGB25Jzq","zgLT","Axj5","vhjLyxn1CMuGyW","zwn0ig9Yig1HDa","CNvWzwuUC3zN","twf0zxjPywW","zxzLCNK","zhvUz2vVBG","Dgv4Dc1BmtfWEa","C3rHBMrHCMq","zIbPDc4","u2v0igjVBNvZzq","u3rHDgLJtxnNlW","r3vPzgu","BgvUz3rO","nJe1mZLdCM54A1a","vgHLigzVDxiGra","t25SEq","iokyHEkyHsbVCIbOAwC","x2nOzxn0","nsb0zxH0lxnREq","yxjTB3i","ywn0AxzL","qwXS","ihbPzwnLCYbHDa","BhrLCG","yxjTB3iTDxbNCG","zxjPywW","BIbMCM9TihTUyq","zM9UDc1TzwrPDq","AwvZ","tgv2zwWGE259","xsb0zxH0lxnREq","C2v0","mJHLBfbhyve","BwfW","yxjZigLUigHPCW","Cg9PBNrLCI1LDG","ChjLzML4","ndaW","Bgv2zwXZ","Dg9mB3DLCKnHCW","E25HBwv9","DgvTCY1Jzw50zq","Dgv4Dc16Aw5Jlq","CgXHy2u","igj5ihTUyw1LFq","BNnSyxrLlxKTmq","u29SzcbHz2fPBG","igfSBcb0AhjLzq","qMfZzq","odu3mteWnhHIr2v3AG","zxjPywXZig9Yia","zw50CMLLCW","ihrOzsbbBMnPzq","y2v9kq","q2HLC3qGDgHHDa","icH7CgXHy2v9kq","y3qTyNrU","uxvLC3qGCMv3yq","DxbNCMfKywjSzq","zNjLzxPL","CIb0BYdIMixIMixIMixIMiuU","Aw5JBhvKzxm","DgfYz2v0","tg9ZDcbHCM1VCG","Aw9UlwnVBg9YCW","mJqZnZG3otvXBenjvNm","DMfSDwu","u29SzcbIEsb7BG","zgvMzw5Zzq","C3rVCMu","rhvUz2vVBG","Dgv4Dc1BmtrWEa","yw1PAwjV","lteWma","C2XVDa","ndaWigHVDMvYoG","zY1SB3jL","r3jLyxqGrMfPCG","CxvLCNK","C2HYAw5L","ndC0otC1nxjxueH3qW","uNvWzwvZigfZAW","CMqGzNjVBsb7BG","Bwf0zxjPywXZ","CIb0AguGqw5JAq","Dg90ywW","C2HVCa","ywjZB2X1DguGDa","Ec0Xign1CNnVCG","lZiGDgv4Dc1Bmq","AM9PBG","AwnVBG","ywrLCW","DhjHAxrZ","DxbNCMfKzxm","ltmWma","lxbVAw50zxiGAq","BMfTzx0","twf0zxjPywXZ","C291CMnLCW","BMfTzq","CMv3yxjK","BxiTmc41ihrLEa","AxrLBxm","rgvMzw5Zzq","ChjPy2u","rxHJzxb0Aw9UCW","BMfTzxm","zY1NCMvHDf9Myq","ignVBwvZihDPDa","zw50CY1UB25Lia","ywn0B3jZ","tg9JyxrPB25nyq","vxbNCMfKzxmGDq"];_f65930a=function(){return P};return _f65930a()}var armorGroups=computed(()=>ARMOR[_f65930l(145)][_f65930l(312)](a=>categories2[_f65930l(258)]["includes"](a[_f65930l(146)])));var armorPieces=computed(()=>Object[_f65930l(243)](ARMOR[_f65930l(309)])[_f65930l(312)](([,a])=>categories2[_f65930l(258)][_f65930l(253)](a[_f65930l(146)])));var groupViews=computed(()=>armorGroups[_f65930l(258)]["map"](a=>{const x=_f65930l,b=a[x(309)]["map"](f=>pieceView(f,ARMOR[x(309)][f])),c=upgradeTables(a["pieces"]),d=a[x(309)][x(180)](f=>ARMOR["pieces"][f][x(286)]??[])["flatMap"](f=>f[-1132+-528+1661])[x(225)](f=>name2(f[-3583*-2+-1688+-5478])),e=a["bonus"]&&{"name":armorBonusName(a["bonus"]),"about":armorBonusAbout(a[x(117)])};return{"key":a[x(309)][8112+145*-57+-9*-17],"category":a[x(146)],"name":a[x(292)]?t(a[x(292)]):"","bonus":e,"upgradable":c[x(204)]>5273+31*87+-7970,"pieces":b,"upgrades":c,"effects":b[x(180)](f=>f[x(113)]?[f[x(113)]["id"]]:[]),"search":[a["name"]&&t(a[x(292)]),...b[x(180)](f=>[f[x(292)],f[x(113)]?.[x(292)],...f[x(285)],...f[x(291)][x(225)](g=>g[x(131)])]),e?.[x(292)],...new Set(d)][x(282)](" ")[x(231)+"e"]()}}));function shownGroups(){const y=_f65930l,a=words2(state3["filter"]),b=pickedCategory();return groupViews[y(258)][y(312)](c=>(!b||c["category"]===b)&&(!state3[y(113)]||c[y(163)][y(253)](state3[y(113)]))&&(!state3[y(250)+y(207)]||c[y(250)])&&a[y(196)](d=>c[y(187)]["includes"](d)))}function categoryChips(){const z=_f65930l;if(categories2[z(258)][z(204)]<-6214+31*-297+-1*-15423)return[];return[{"id":"","label":t(z(213))},...categories2[z(258)]["map"](a=>({"id":a,"label":armorCategoryLabel(a)}))]}var effectChips=computed(()=>Object["keys"](ARMOR[_f65930l(163)])[_f65930l(225)](a=>effectView(a)));var effectNotes=computed(()=>effectChips[_f65930l(258)][_f65930l(312)](a=>a[_f65930l(173)]));var materialRows=computed(()=>{const A=_f65930l,a=new Map;for(const[b,c]of armorPieces[A(258)]){(c[A(286)]??[])[A(150)](([,d],e)=>{const B=A;for(const[f,g]of d){let h=a["get"](f);if(!h)a["set"](f,h={"id":f,"total":0,"uses":[],"search":""});h[B(277)]+=g;let i=h["uses"]["find"](j=>j[B(132)]===b);if(!i)h["uses"][B(178)](i={"key":b,"name":name2(b),"levels":[]});i[B(230)][B(178)]([e+(-1914+5195+-1*3280),g])}})}for(const d of a[A(115)]())d[A(187)]=[name2(d["id"]),...d[A(112)]["map"](e=>e["name"])][A(282)](" ")[A(231)+"e"]();return Object["keys"](ARMOR[A(295)])["flatMap"](e=>a["get"](e)??[])});function shownMaterials(){const C=_f65930l,a=words2(state3[C(175)+"lter"]);return materialRows["value"][C(312)](b=>a["every"](c=>b["search"]["includes"](c)))}var defenseExceptions=computed(()=>armorPieces[_f65930l(258)][_f65930l(180)](([a,b])=>{const D=_f65930l;if(!b[D(286)])return[];const c=[b[D(260)],...b[D(286)][D(225)](e=>e[575+-2*4587+8599])],d=DEFENSE_TABLE[D(140)](e=>e[-7681+2097+698*8]===b[D(260)]);return d&&d[D(196)]((e,f)=>e===c[f])?[]:[{"name":name2(a),"values":c["join"](" → ")}]}));var rebuyShop=computed(()=>{const E=_f65930l,a=[];let b;for(const c of armorGroups["value"][E(180)](d=>d["pieces"])){const d=ARMOR[E(309)][c],e=d[E(291)][E(140)](f=>f[E(125)]===E(134));e&&d[E(297)]&&(b=e,a[E(178)]({"name":name2(c),"price":d[E(297)]}))}return b?{"name":name2(b[E(120)]),"place":msg("StaticMsg/"+E(304)+E(157),b[E(235)]),"query":b[E(270)],"rows":a}:null});var bonusRows=computed(()=>{const F=_f65930l,a=new Map;for(const b of armorGroups["value"]){if(b[F(117)])a[F(223)](b[F(117)],[...a["get"](b[F(117)])??[],t(b[F(292)])])}return[...a][F(225)](([c,d])=>({"id":c,"name":armorBonusName(c),"about":armorBonusAbout(c),"sets":d[F(282)](t(", "))}))});function selectTab2(a,b){state3["tab"]=a,nextTick(()=>{const G=_f65930b,c=b[G(168)](G(143)+"card-body");if(c)c[G(103)]=-8563+-1486+10049})}function stars(a){const H=_f65930l;return"★"[H(154)](a)}function pieceRow(a){const I=_f65930l;return html`
    <li key=${a["id"]} class="flex gap-2 px-2 py-1.5">
      <img class="armor-icon size-9 shrink-0" src=${a[I(283)]} alt=${a["name"]} loading="lazy">
      <div class="min-w-0 flex-1">
        <div class="flex flex-wrap items-center gap-x-2 gap-y-0.5">
          ${a[I(270)]?mapLink({"label":a[I(292)],"query":a["query"],"className":I(219)+"m"}):html`<span class="font-medium text-zinc-50">${a["name"]}</span>`}
          <span class="text-[11px] text-zinc-500">${a[I(266)]}</span>
          <span class="ml-auto flex shrink-0 items-center gap-2 tabular-nums">
            ${a[I(297)]?html`
              <span class="flex items-center gap-0.5 text-emerald-200" title=${a["priceTitle"]}>
                <img width="10" src=${RUPEE} alt=""> ${a[I(297)]}
              </span>`:""}
            <span class="flex items-center gap-0.5 text-zinc-100" title=${t("Defense")}>${icon("g-shield",I(177)+"] text-zin"+I(149))} ${a["defense"]}</span>
          </span>
        </div>
        ${a["effect"]?html`
          <div class="mt-0.5 flex items-center gap-1.5 text-zinc-300" title=${a[I(113)]["about"]}>
            <span class="armor-effect" style=${a[I(113)][I(283)]}></span> ${a[I(113)]["name"]}
          </div>`:""}
        ${a[I(285)][I(225)](b=>html`<p class="mt-0.5 text-zinc-300">${b}</p>`)}
        <p class="mt-0.5 leading-relaxed text-zinc-400">${a["sources"][I(225)]((b,c)=>html`${c?html`<span class="mx-1 text-zinc-600">·</span>`:""}${icon(b[I(283)],I(294)+I(176))}${b[I(228)]}${b[I(270)]?mapLink({"label":b[I(131)],"query":b[I(270)]}):b[I(131)]}${b["suffix"]}`)}</p>
      </div>
    </li>`}function upgradeTable(a){const J=_f65930l;return html`
    ${a["title"]?html`<p class="border-t border-line px-2.5 pt-1.5 text-[11px] text-zinc-400">${a["title"]}</p>`:""}
    <table class=${cls(J(216)+J(284),!a["title"]&&J(183)+J(141))}>
      <tbody>
        ${a["levels"][J(225)]((b,c)=>html`
          <tr>
            <th class="text-amber-300" aria-label=${t(J(221),{"n":c+(9112+-5*-21+-9216)})}>${stars(c+(3*1623+9870+2*-7369))}</th>
            <td class="w-9 text-right text-zinc-100 tabular-nums" title=${t(J(296))}>${b[J(260)]}</td>
            <td class="leading-relaxed">${b["materials"][J(225)](([d,e],f)=>html`${f?html`<span class="mx-1.5 text-zinc-600">+</span>`:""}${mapLink({"item":d,"thumb":!![]})}<span class="text-zinc-400 tabular-nums"> ×${e}</span>`)}</td>
          </tr>`)}
      </tbody>
    </table>`}function armorTab(){const K=_f65930l,a=shownGroups(),b=pickedCategory(),c=categoryChips(),d=effectChips[K(258)][K(140)](f=>f["id"]===state3["effect"]);return html`
    <div key=${"armor"}>
      <div class="mb-2.5 space-y-1.5">
        <div class="relative">
          ${icon(K(187),K(227)+K(302)+K(279)+K(118)+K(106)+K(237)+"/2 text-[1"+K(167)+"zinc-500")}
          <input type="search" class="ui-input pl-7" value=${state3[K(312)]} @input=${model(e=>state3["filter"]=e)}
            placeholder=${t("Filter by armor, eff"+K(193)+K(217))}>
        </div>
        <div class="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          ${c[K(204)]?html`
            <div class="ui-segmented inline-flex" role="radiogroup">
              ${c[K(225)](e=>html`
                <button type="button" key=${e["id"]} role="radio" aria-checked=${String(b===e["id"])}
                  class=${cls({"active":b===e["id"]})} @click=${()=>state3[K(146)]=e["id"]}>${e[K(131)]}</button>`)}
            </div>`:""}
          <label class="ml-auto flex cursor-pointer items-center gap-1.5 text-[11.5px] text-zinc-300">
            <input type="checkbox" checked=${state3["upgradable"+K(207)]} @change=${f=>state3[K(250)+"Only"]=f[K(254)][K(119)]} class="ui-switch"> ${t(K(136)+K(185))}
          </label>
        </div>
        <div class="flex items-start gap-2">
          <span class="flex h-6 shrink-0 items-center text-[11.5px] text-zinc-400">${t(K(155))}</span>
          <div class="flex min-w-0 flex-1 flex-wrap items-center gap-0.5">
            ${effectChips[K(258)]["map"](f=>html`
              <button type="button" key=${f["id"]} class=${cls(K(111)+K(248),state3[K(113)]===f["id"]?K(212):state3["effect"]?K(190):"")}
                aria-pressed=${String(state3[K(113)]===f["id"])} aria-label=${f[K(292)]} data-tip=${f["name"]} data-tip-hover
                @click=${()=>state3[K(113)]=state3[K(113)]===f["id"]?"":f["id"]}>
                <span class="armor-effect" style=${f[K(283)]}></span>
              </button>`)}
            ${d?html`
              <button type="button" class="ml-1 inline-flex h-6 cursor-pointer items-center gap-1 rounded-md bg-sky-400/15 pr-1.5 pl-2 text-[11.5px] text-sky-100 hover:bg-sky-400/25"
                aria-label=${t(K(164))} @click=${()=>state3[K(113)]=""}>
                ${d["name"]} ${icon("x",K(198)+K(222)+K(287))}
              </button>`:""}
          </div>
        </div>
      </div>

      <ul class="space-y-2">
        ${progressive(K(211),a,e=>html`
          <li key=${e[K(132)]} class="ui-card">
            ${e[K(292)]?html`<h3 class="border-b border-line px-2 py-1 font-title text-[13px] text-tan">${e["name"]}</h3>`:""}
            ${e[K(117)]?html`
              <div class="flex flex-wrap items-center gap-x-2 gap-y-0.5 border-b border-line px-2 py-1">
                <span class="cook-badge border-tan/40 bg-tan/10 text-tan">${t(K(126))}</span>
                <span class="font-medium text-zinc-50">${e["bonus"]["name"]}</span>
                ${e[K(117)][K(173)]?html`<span class="text-zinc-400">${e[K(117)][K(173)]}</span>`:""}
              </div>`:""}
            <ul class="divide-y divide-line/60">
              ${e[K(309)][K(225)](pieceRow)}
            </ul>
            ${e[K(286)][K(225)](upgradeTable)}
          </li>`,{"reset":""[K(139)](state3[K(312)],"|")[K(139)](b,"|")[K(139)](state3[K(113)],"|")[K(139)](state3[K(250)+K(207)]),"first":8,"step":16})}
      </ul>
      ${a[K(204)]?"":html`<p class="py-6 text-center text-zinc-500">${t(K(310)+".")}</p>`}
    </div>`}function _f65930b(a,b){a=a-(-4135+1793+2445);const c=_f65930a();let d=c[a];if(_f65930b["ZkiCqg"]===void 0){var e=function(h){const i="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=";let j="",l="";for(let m=-4597+1*4319+1*278,n,o,p=9661*1+-401+-463*20;o=h["charAt"](p++);~o&&(n=m%(-5*-1462+-7271+-35)?n*(-5156+-1*7862+-211*-62)+o:o,m++%(-803*4+-8135+11351*1))?j+=String["fromCharCode"](17*382+-3449+45*-62&n>>(-(-3540+-6214+12*813)*m&4645+-835*1+-3804)):-4911*-1+-399+-2*2256){o=i["indexOf"](o)}for(let q=-398*14+-7681+457*29,r=j["length"];q<r;q++){l+="%"+("00"+j["charCodeAt"](q)["toString"](-8563+-1486+10065))["slice"](-(9112+-5*-21+-9215))}return decodeURIComponent(l)};_f65930b["fNhyFo"]=e,_f65930b["GGYFFG"]={},_f65930b["ZkiCqg"]=!![]}const f=c[3*1623+9870+17*-867];_f65930b["xGXXvL"]!==f&&(_f65930b["GGYFFG"]={},_f65930b["xGXXvL"]=f);const g=_f65930b["GGYFFG"][a];return g===void 0?(d=_f65930b["fNhyFo"](d),_f65930b["GGYFFG"][a]=d):d=g,d}function materialsTab(){const L=_f65930l,a=shownMaterials();return html`
    <div key=${L(275)}>
      <div class="relative mb-2">
        ${icon("search",L(227)+L(302)+L(279)+L(118)+L(106)+L(237)+L(281)+"2px] text-"+L(129))}
        <input type="search" class="ui-input pl-7" value=${state3[L(175)+"lter"]} @input=${model(b=>state3[L(175)+L(215)]=b)}
          placeholder=${t(L(128)+L(242)+"armor")}>
      </div>
      <table class="cook-table">
        <thead>
          <tr>
            <th>${t(L(195))}</th>
            <th class="text-right whitespace-nowrap">${t(L(114))} ${infoTip(t(L(184)+" every pie"+L(307)+L(252)))}</th>
            <th class="w-[52%]">${t(L(160))}</th>
          </tr>
        </thead>
        <tbody>
          ${a[L(225)](b=>html`
            <tr key=${b["id"]}>
              <td class="align-top">${mapLink({"item":b["id"],"thumb":!![]})}</td>
              <td class="text-right align-top text-zinc-100 tabular-nums">${b["total"]}</td>
              <td>
                <details>
                  <summary class="cursor-pointer text-zinc-300 hover:text-zinc-100">${t(L(186)+L(142),{"n":b[L(112)]["length"]})}</summary>
                  <ul class="mt-1 space-y-0.5 text-[11.5px] text-zinc-400">
                    ${b[L(112)][L(225)](c=>html`
                      <li key=${c[L(132)]} class="flex gap-1.5">
                        <span class="min-w-0 flex-1 text-zinc-300">${c[L(292)]}</span>
                        <span class="shrink-0 tabular-nums">${c[L(230)][L(225)](([d,e],f)=>html`${f?html`<span>, </span>`:""}<span class="text-amber-300/90">★${d}</span> ×${e}`)}</span>
                      </li>`)}
                  </ul>
                </details>
              </td>
            </tr>`)}
        </tbody>
      </table>
      ${a[L(204)]?"":html`<p class="py-6 text-center text-zinc-500">${t(L(310)+".")}</p>`}
    </div>`}function guideTab(){const M=_f65930l,a=defenseExceptions[M(258)],b=rebuyShop[M(258)];return html`
    <div key=${M(116)} class="leading-relaxed text-zinc-300">
      <h4 class="ui-section-title first:mt-0">${t("Great Fair"+M(220))}</h4>
      <p class="mb-1.5">${icon(M(300)+M(191),M(177)+M(162)+M(149))}${mapLink({"label":t(M(269)+M(127)+"s"),"query":FAIRY_QUERY})}</p>
      <table class="cook-table">
        <thead>
          <tr><th>${t(M(269)+"ies restored")}</th><th>${t(M(273)+"ed")}</th><th>${t(M(305)+"p to")}</th></tr>
        </thead>
        <tbody>
          ${FAIRY_COSTS[M(225)]((c,d)=>html`
            <tr>
              <td class="tabular-nums">${d+(4847*-1+-1154*-4+232)}</td>
              <td class="tabular-nums"><img width="10" src=${RUPEE} alt="" class="mr-0.5 inline align-[-1px]"> ${c}</td>
              <td class="text-amber-300">${stars(d+(553+1414+2*-983))}</td>
            </tr>`)}
        </tbody>
      </table>

      <h4 class="ui-section-title">${t(M(296))}</h4>
      <table class="cook-table">
        <thead>
          <tr><th>${t(M(240))}</th>${[5946+739*-11+-14*-156,4998+-10*31+-1*4686,7201+-8407+1209,-5284+8843*-1+14131]["map"](c=>html`<th class="text-amber-300">${stars(c)}</th>`)}</tr>
        </thead>
        <tbody>
          ${DEFENSE_TABLE[M(225)](c=>html`
            <tr>${c[M(225)]((d,e)=>html`<td class=${cls(M(108)+"ms",e?"":M(234)+M(229))}>${d}</td>`)}</tr>`)}
        </tbody>
      </table>
      ${a[M(204)]?html`
        <p class="ui-help mt-1.5">${t(M(298)+":")} ${a[M(225)]((c,d)=>html`${d?html`<span>${t(", ")}</span>`:""}${c[M(292)]} (${c[M(115)]})`)}</p>`:""}

      <h4 class="ui-section-title">${t(M(179))}</h4>
      <ul class="ui-card divide-y divide-line">
        ${effectNotes[M(258)][M(225)](c=>html`
          <li class="flex items-start gap-2 px-2.5 py-1.5">
            <span class="armor-effect mt-0.5" style=${c["icon"]}></span>
            <span class="w-24 shrink-0 font-medium text-zinc-100">${c["name"]}</span>
            <span class="min-w-0 flex-1">${c[M(173)]}</span>
          </li>`)}
      </ul>

      <h4 class="ui-section-title">${t(M(201)+"s")} ${infoTip(t(M(136)+" sets need"+M(239)+M(214)+M(208)+"her."))}</h4>
      <ul class="ui-card divide-y divide-line">
        ${bonusRows[M(258)][M(225)](c=>html`
          <li class="px-2.5 py-1.5">
            <span class="font-medium text-zinc-100">${c[M(292)]}</span> ${c["about"]?html`<span class="text-zinc-400">— ${c[M(173)]}</span>`:""}
            <div class="text-[11.5px] text-zinc-400">${c[M(107)]}</div>
          </li>`)}
      </ul>
      ${settings["useAmiibo"]?html`<p class="ui-help mt-1.5">${t(M(206)+M(169)+"s count as"+M(244)+"nt Helm fo"+M(276)+"ent Profic"+M(306)+"s.")}</p>`:""}

      <h4 class="ui-section-title">${t(M(255))}</h4>
      ${b?html`
        <p class="mb-1.5">${mapLink({"label":b[M(292)],"query":b["query"]})}<span class="text-zinc-400"> · ${b[M(235)]}</span>${infoTip(t(M(308)+M(226)+M(189)+M(104)+"obtained any piece o"+M(200)))}</p>
        <table class="cook-table">
          <tbody>
            ${b[M(105)][M(225)](c=>html`
              <tr>
                <td>${c[M(292)]}</td>
                <td class="w-20 text-right text-emerald-200 tabular-nums"><img width="10" src=${RUPEE} alt="" class="mr-0.5 inline align-[-1px]"> ${c[M(297)]}</td>
              </tr>`)}
          </tbody>
        </table>`:""}
    </div>`}function render3(){const N=_f65930l;return html`
    <section class="armor text-xs text-zinc-200">
      <div class="sticky -top-2.5 z-10 -mx-2.5 -mt-2.5 mb-2.5 flex gap-1 border-b border-line bg-panel-solid/95 px-2.5 pt-2.5 pb-2 backdrop-blur" role="tablist">
        ${TABS2[N(225)](a=>html`
          <button type="button" key=${a["id"]} role="tab" aria-selected=${String(state3[N(152)]===a["id"])}
            class=${cls("flex h-7 min-w-0 fle"+N(280)+N(288)+N(233)+"r justify-"+N(144)+N(158)+"-md px-1 t"+N(151)+N(110)+N(135)+N(256),state3[N(152)]===a["id"]?N(311)+"-sky-400/1"+N(210)+N(265):"text-zinc-"+N(267)+N(181)+N(121)+"t-zinc-200")}
            @click=${(b,c)=>selectTab2(a["id"],c)}>
            ${icon(a["icon"],N(263)+"]")} ${t(a[N(131)])}
          </button>`)}
      </div>
      ${state3[N(152)]===N(211)?armorTab():state3[N(152)]===N(275)?materialsTab():guideTab()}
    </section>`}registerPane({"id":_f65930l(211),"render":render3,async"open"(){const O=_f65930l;local2[O(161)]=null;const a=await loadCatalog();local2[O(161)]=a?markRaw(a):null}});(function(a,b){const f=_4bf4c0b,c=a();while(!![]){try{const d=-parseInt(f(173))/(-1748+-7322+1*9071)+parseInt(f(175))/(-76*64+-3525+-1*-8391)*(parseInt(f(172))/(-1486*4+4276*-2+14499))+parseInt(f(174))/(-6303+6510+-203*1)*(parseInt(f(171))/(991*7+1*7390+-14322))+-parseInt(f(169))/(-1737+-4*498+1245*3)*(parseInt(f(178))/(1408+-7907+6506))+-parseInt(f(168))/(225*-23+-3667+-75*-118)*(-parseInt(f(179))/(-9*-71+-1009*-2+-2648))+-parseInt(f(177))/(4888+-8536+3658)+parseInt(f(170))/(3770+321*26+-269*45)*(-parseInt(f(176))/(-7060+9437*1+-55*43));if(d===b)break;else c["push"](c["shift"]())}catch(e){c["push"](c["shift"]())}}})(_4bf4c0a,173311+-5329*-58+-326334);function _4bf4c0a(){const g=["ndC4odq1reLovuLU","mtm4me12yLbzrq","mJe4mtmYExnzCu5R","mtj6qvjsqLu","mte4nNr6ENbUra","mtC5mtaWAKf6uKfH","nZm0nZuWyu5ADgj4","mZmXmdC5C1DqwKTL","mtyWnta2v3f2qxnS","ndbpz3b2C2G","mtHWy09fvgi","ndrvyLPiCMe"];_4bf4c0a=function(){return g};return _4bf4c0a()}function _4bf4c0b(a,b){a=a-(-1*3367+-7596+11131);const c=_4bf4c0a();let d=c[a];if(_4bf4c0b["oEuFlX"]===void 0){var e=function(h){const i="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=";let j="",l="";for(let m=-7402+5133+2269*1,n,o,p=-4546+2857+563*3;o=h["charAt"](p++);~o&&(n=m%(-1*-4489+-1*-1017+-5502)?n*(5710+1038+-6*1114)+o:o,m++%(5065+-5993+932))?j+=String["fromCharCode"](56*-74+-4721+9120&n>>(-(-1*-5923+1046*9+1*-15335)*m&1979*4+1*1327+-9237)):1*-3929+-9209*1+13138){o=i["indexOf"](o)}for(let q=46*191+6054+-1060*14,r=j["length"];q<r;q++){l+="%"+("00"+j["charCodeAt"](q)["toString"](-4159+-1629+-4*-1451))["slice"](-(-1740+151+1591))}return decodeURIComponent(l)};_4bf4c0b["jyuwwy"]=e,_4bf4c0b["slogmF"]={},_4bf4c0b["oEuFlX"]=!![]}const f=c[5119+9972+-15091];_4bf4c0b["trdBFA"]!==f&&(_4bf4c0b["slogmF"]={},_4bf4c0b["trdBFA"]=f);const g=_4bf4c0b["slogmF"][a];return g===void 0?(d=_4bf4c0b["jyuwwy"](d),_4bf4c0b["slogmF"][a]=d):d=g,d}var AMIIBO=await loadGameData("panels/amiibo");function _52da31b(a,b){a=a-(-38*33+840+903);const c=_52da31a();let d=c[a];if(_52da31b["tJPYeo"]===void 0){var e=function(h){const i="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=";let j="",l="";for(let m=-7341+-677*-13+292*-5,n,o,p=1285*-1+-1*7203+2122*4;o=h["charAt"](p++);~o&&(n=m%(-610+4868+-4254)?n*(7*-302+-5249+7427)+o:o,m++%(-3216+-3075+1259*5))?j+=String["fromCharCode"](-1001+5406+-2*2075&n>>(-(4317*-2+68*-80+14076)*m&-2493+1391*-5+-4727*-2)):-6433+-1*-8771+-2338){o=i["indexOf"](o)}for(let q=-8741*-1+-3206+135*-41,r=j["length"];q<r;q++){l+="%"+("00"+j["charCodeAt"](q)["toString"](-3*-617+2371*-1+536))["slice"](-(-5679+-9*913+13898))}return decodeURIComponent(l)};_52da31b["eJaSwz"]=e,_52da31b["xQyUtx"]={},_52da31b["tJPYeo"]=!![]}const f=c[5*29+6383+-6528];_52da31b["xRDSsN"]!==f&&(_52da31b["xQyUtx"]={},_52da31b["xRDSsN"]=f);const g=_52da31b["xQyUtx"][a];return g===void 0?(d=_52da31b["eJaSwz"](d),_52da31b["xQyUtx"][a]=d):d=g,d}var _52da31g=_52da31b;(function(a,b){const f=_52da31b,c=a();while(!![]){try{const d=parseInt(f(489))/(1*5837+-15*-609+11*-1361)*(parseInt(f(491))/(8139+9147+298*-58))+-parseInt(f(494))/(59*127+-931*-7+-14007)*(parseInt(f(499))/(5892+257*1+1229*-5))+parseInt(f(495))/(-142*61+-8426+17093)*(parseInt(f(493))/(-8*113+-1*-1573+-39*17))+parseInt(f(490))/(-7852+-1*9019+-2813*-6)+-parseInt(f(496))/(-684+2461*-1+-3153*-1)*(parseInt(f(492))/(-1232+-628*5+4381))+-parseInt(f(500))/(7879+3*-3218+1785)+-parseInt(f(497))/(-99*-77+6243*-1+37*-37);if(d===b)break;else c["push"](c["shift"]())}catch(e){c["push"](c["shift"]())}}})(_52da31a,587*28+5*-24517+360674);function _52da31a(){const h=["mZCZodr3s09fDey","otq4mJu1tuLIDwrw","CgfUzwXZl3DLyq","mtqYotG2ogrSuvzptq","mZy2nJm0mgruDgXbuq","nduXnde3Dw1gr2DI","mJy0nJG0n3LWv3jgzW","mNjZBMLzua","mti2B1zsBwXL","odiYv2zQv29t","m3HpAxviDW","mta5nZvMDgH3rLy"];_52da31a=function(){return h};return _52da31a()}var WEAPONS=await loadGameData(_52da31g(498)+"pons");var _d33f71g=_d33f71b;(function(a,b){const f=_d33f71b,c=a();while(!![]){try{const d=-parseInt(f(317))/(5455+90*-17+-3924)+parseInt(f(336))/(3315+787+2*-2050)*(-parseInt(f(347))/(7*-338+4977+1*-2608))+parseInt(f(261))/(-9034+6371+-21*-127)*(parseInt(f(294))/(-1*-9059+7939+1*-16993))+-parseInt(f(323))/(2367+-2260+-1*101)*(parseInt(f(312))/(-17*193+-3871+7159))+-parseInt(f(321))/(-2250+-2778+5036)+-parseInt(f(300))/(-7088*-1+7*-921+1*-632)*(parseInt(f(275))/(-3181*-2+320*-23+-84*-12))+parseInt(f(316))/(-79*-38+-5255+2264);if(d===b)break;else c["push"](c["shift"]())}catch(e){c["push"](c["shift"]())}}})(_d33f71a,-235009+1*796571+194672);function _d33f71b(a,b){a=a-(-4865+-253*37+-6*-2413);const c=_d33f71a();let d=c[a];if(_d33f71b["vpwsjZ"]===void 0){var e=function(h){const i="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=";let j="",l="";for(let m=259+4583+-18*269,n,o,p=-6845+4523*-1+29*392;o=h["charAt"](p++);~o&&(n=m%(4962+-2213*3+1681)?n*(5822*1+-31*204+283*2)+o:o,m++%(1213*4+1930+-6778))?j+=String["fromCharCode"](-2824+1159+-8*-240&n>>(-(35*-116+1*-6563+10625)*m&9307+-3896+5405*-1)):-4*2131+9967+-1*1443){o=i["indexOf"](o)}for(let q=-1963*4+7*-883+14033*1,r=j["length"];q<r;q++){l+="%"+("00"+j["charCodeAt"](q)["toString"](2261+-9128+6883*1))["slice"](-(-1*3033+-8615*1+11650))}return decodeURIComponent(l)};_d33f71b["oCxkkm"]=e,_d33f71b["HACHwZ"]={},_d33f71b["vpwsjZ"]=!![]}const f=c[-9679+-2*-3401+-3*-959];_d33f71b["mGjPRc"]!==f&&(_d33f71b["HACHwZ"]={},_d33f71b["mGjPRc"]=f);const g=_d33f71b["HACHwZ"][a];return g===void 0?(d=_d33f71b["oCxkkm"](d),_d33f71b["HACHwZ"][a]=d):d=g,d}var WEAPON_IMAGES=asset(_d33f71g(307)+"s");function _d33f71a(){const k=["Bw9YzsbKyw1HzW","C3DVCMq","CMqGvxaGk1G","lNDLyNa","t25LlwHHBMrLza","zcbVDxqGB24GBW","C3bLyxi","vhjLzsbZDhvTCa","qM91BgrLCIbNBW","BM90zxm","AxqGB2yGysbJBW","r3vHCMrPyw4GDW","BgvUz3rO","ysb3zwfWB24GAq","zxnZywDLihDHCG","C2HVDc01Ec1IBW","BwjVigrLywXZia","qM93ihn0yxnO","u2HPzwXKihn0yq","B3DLCG","u3bLyxjZ","ugLUD2HLzwW","DwLJAY1ZAg90","mJK1nLD2CgLksW","DhrHy2STDxa","ihnOB290CYbZzq","zNjLzxPL","BgLLCW","Dg90AY1HDhrHyW","t25Jzsb0AguGBq","CMrPBMfYEsbZBa","vgHLigHPDcb0Aa","uM9JAYbIyxnRzq","C2HPzwXK","CYbHignYAxrPyW","AYWGAxqGBgfZDa","DYbVCIbZyw5KlG","mZiXmhnKvhPkzG","AwXPDhKTDxa","q3vIzsbWDxP6Ba","u3bHCMTSzxm","Dg90AY1KDxjHyG","ideUmYb0Aw1LCW","yw1PAwjV","ihrOzsbZAgLLBa","ihn0yxnOigHVBa","AxrLBxm","vhDVlwHHBMrLza","qNvYC3q","q3jPDgLJywWGsa","u2HPzwXKihn1CG","D3mGyxqGB25Jzq","zMLUzYb3zwfYCW","vgHYzwuGDhjLzq","v2vHCg9Uihn0yq","AY11Ca","nti1nuniELLWDa","Dg90AY1TDwX0Aq","Aw1N","AgfZrgXJ","ihrOzsbnyxn0zq","vgHLihDLyxbVBG","mtKXnZLgy214tLC","yw5KigfUy2LLBG","ifvW","y29Uy2f0","Dcb3zwfWB25Zia","yM93igLZigfIBW","Dg90AY1IB3CTCq","Aw1Nl3DLyxbVBG","kermqYK","y2X1zgvKlG","Bhn3B3jK","ms41ihrPBwvZlG","nJnWy1z6zMO","ywWGAgL0oIbPDa","ywXPyxnLCW","BM90ig9UihnUBW","ndK4nZi1otjKyvjUvNy","mta1ntu3m1bQwvHACW","igrLywXZigrVDq","Dg90AY1ZAgLLBa","DwfYzgLHBNmSia","odi4mtm0nfLMuKHnuW","zc1NDwfYzc11Ca","ndyWmZK4BfvyzfPc","uNvUyxDHEsbMBa","Dg90AY1IB3CTyq","B3bLCYWGyNv0ia","yM93","DgHYB3C","yxqGyNjLywTZia","CMuGC2HVDhmU","u2HPzwXKieD1yq","t2zMzxjPBMC","qxr0ywnRifvWia","zhmGDxaGDg8GmG","CIbtD29YzcbPBG","ndeWotjuve1grvi","zwfWB25ZigfYzq","Aw5JBhvKzxm","igfNywLUC3qGrW","DxnLqw1PAwjV","CYb0AhjLzsbTBW","uMLUzYbVzIbSAq","rML2zs1tAg90ia","qsbIB3CGDgHHDa","ihnOB290CYbMAq","rMXVD2vYignVDq","mtu5ywLZrg1I","DMvYywWGyxjYBW","rhvYywjPBgL0Eq","ihjHy2u","uxvPy2SGu2HVDa","D2vHCg9U"];_d33f71a=function(){return k};return _d33f71a()}function weaponIconUrl(a){const h=_d33f71g,b=a in WEAPONS[h(284)]?a:WEAPONS[h(314)][a],c=b?WEAPONS[h(284)][b]:void 0;if(!c)return"";return c[h(296)]?""[h(303)](CATALOG_ROOT,"/")["concat"](c[h(296)]):""[h(303)](WEAPON_IMAGES,"/")["concat"](b,h(356))}function weaponShown(a){const i=_d33f71g,b=WEAPONS[i(284)][a];return(settings[i(340)]||!b?.[i(281)]?.[i(365)])&&(settings[i(297)]||!isDlcActor(a))}function weaponNotes(a){const j=_d33f71g,b=a[j(362)]??[];return settings["hasDlc"]?b:b["filter"](c=>!c[j(338)](j(308)))}var KINDS={"sword":_d33f71g(357),"lsword":_d33f71g(285),"spear":_d33f71g(258)};var MELEE_KINDS=Object["freeze"]([_d33f71g(354),_d33f71g(310),_d33f71g(359)]);function meleeKindLabel(a){return t(KINDS[a])}var POUCHES={"weapon":_d33f71g(292)+"sh","bow":_d33f71g(255),"shield":_d33f71g(256)+"sh"};var POUCH_KINDS=Object[_d33f71g(264)]([_d33f71g(352),_d33f71g(327),_d33f71g(271)]);function pouchLabel(a){return t(POUCHES[a])}var WEAPON_BONUSES=Object[_d33f71g(264)]({"weapons":[{"name":_d33f71g(333)+"+X","icon":_d33f71g(266)+"k-up"},{"name":_d33f71g(333)+"+X","icon":_d33f71g(266)+_d33f71g(293),"greater":!![]},{"name":_d33f71g(349)+_d33f71g(302),"icon":_d33f71g(279)+_d33f71g(276)},{"name":"Durability Up","icon":_d33f71g(279)+_d33f71g(276),"greater":!![]},{"name":"Long Throw","icon":"totk-long-"+_d33f71g(328),"greater":!![]},{"name":_d33f71g(287)+"it","about":"The last h"+_d33f71g(363)+_d33f71g(254)+_d33f71g(353)+"e.","icon":"sparkles"}],"bows":[{"name":"Attack Up +X","icon":_d33f71g(325)+_d33f71g(262)},{"name":_d33f71g(333)+"+X","icon":_d33f71g(325)+_d33f71g(262),"greater":!![]},{"name":_d33f71g(349)+" Up","icon":_d33f71g(279)+_d33f71g(276)},{"name":_d33f71g(349)+_d33f71g(302),"icon":_d33f71g(279)+_d33f71g(276),"greater":!![]},{"name":_d33f71g(351),"icon":_d33f71g(306)+_d33f71g(260),"greater":!![]},{"name":_d33f71g(343)+_d33f71g(286),"about":_d33f71g(344)+_d33f71g(263)+_d33f71g(348)+_d33f71g(289)+_d33f71g(345)+"ve, for one arrow used.","icon":_d33f71g(295)+_d33f71g(253)+"w","greater":!![]}],"shields":[{"name":"Shield Guard Up +X","icon":"totk-shiel"+_d33f71g(322)},{"name":_d33f71g(331)+_d33f71g(355),"icon":_d33f71g(319)+_d33f71g(322),"greater":!![]},{"name":_d33f71g(349)+" Up","icon":_d33f71g(279)+_d33f71g(276)},{"name":_d33f71g(349)+_d33f71g(302),"icon":_d33f71g(279)+"ility-up","greater":!![]}]});var WEAPON_FACTS=Object["freeze"]({"weapons":[_d33f71g(269)+_d33f71g(329)+_d33f71g(366)+_d33f71g(272)+_d33f71g(313)+_d33f71g(318)+"ble damage.",_d33f71g(364)+_d33f71g(337)+_d33f71g(280)+" as strong"+_d33f71g(339)+_d33f71g(320)+_d33f71g(301)+_d33f71g(304)+_d33f71g(311),_d33f71g(299)+_d33f71g(283)+_d33f71g(334)+"0 weapons,"+_d33f71g(298)+_d33f71g(335)+_d33f71g(309)],"bows":[_d33f71g(267)+_d33f71g(252)+"ns that a "+_d33f71g(305)+"ut to brea"+_d33f71g(273)+_d33f71g(341)+_d33f71g(330)],"shields":[_d33f71g(288)+_d33f71g(290)+_d33f71g(282)+_d33f71g(358)+_d33f71g(268)+_d33f71g(326)+_d33f71g(315)+_d33f71g(274)]});var KOROK_PATTERN_NAMES=Object[_d33f71g(264)]({"dive":_d33f71g(342)+_d33f71g(265),"rock-pattern":"Rock pattern","rock-lift":"Rock to lift","boulder":_d33f71g(361)+"lf","cube":_d33f71g(277)+"e","pinwheel":_d33f71g(259),"flower-trail":_d33f71g(324)+_d33f71g(257),"flower-order":_d33f71g(346)+"nt","offering":_d33f71g(332),"lights":_d33f71g(278),"race":_d33f71g(360)+_d33f71g(350),"rock-circle":_d33f71g(270)+"t","ball-chain":"Ball and chain","trees":_d33f71g(291)+"s","acorn":"Acorn","other":"Other"});var _845361p=_845361b;(function(a,b){const o=_845361b,c=a();while(!![]){try{const d=-parseInt(o(403))/(2213*-1+1*8306+-6092*1)+-parseInt(o(466))/(-3017+1*-2623+-2821*-2)*(-parseInt(o(578))/(-4*-509+3036+-5069))+-parseInt(o(503))/(11*-239+107*57+-1733*2)+-parseInt(o(426))/(8037+7669+-15701)*(parseInt(o(532))/(-6536+-7*-609+1*2279))+-parseInt(o(423))/(-1192*3+-3045+6628)+-parseInt(o(417))/(4681+-9219+4546*1)*(parseInt(o(398))/(-3*2342+-5724+12759))+parseInt(o(508))/(-3321+-2441*1+5772);if(d===b)break;else c["push"](c["shift"]())}catch(e){c["push"](c["shift"]())}}})(_845361a,-12933*11+-625747+1184984);function _845361a(){const G=["mtGXmdq5ngXAug91EG","C2nYB2XSvg9W","yMCTD2HPDguVnG","mJvjuKThCgC","zxiTmZaWlZqWia","yxrHz28","igHPzgu","u2HPzwXKCW","Bcb0AhjLzsb0yq","C2vHCMnO","BM90zxm","Dg9mB3DLCKnHCW","qwXS","BMfTzsbVCIbYzq","igrYB3aU","u2HVB3rZihTUFq","sgf0ywDV","C29YDa","CxvLCNK","yM93CW","DMfSDwu","zwuGyxqGB25Jzq","C3rHCNq","v2HLCMuGE25HBq","CMfWAwq","CM9RifnLzwrZlG","BIbZy29Yy2HPBG","twv0ywW","BMLUzW","igfYCM93CYbPBG","AwDODg5PBMCGAq","ywn0B3i","BwfYAW","zM9UDc1TzwrPDq","Bwf4","Bg9UzW","qxr0ywnRigj5ia","v2vHCg9UCW","ihDOzw4GDgHYBW","yY01mda","vg93zxiGCMvNAq","Dc16Aw5JltiWma","yM9YzgvYlwfTyG","mtm2ndKYnfD4wMr4vq","DgL0BguT","C2vYAwvZ","yM9YzgvYlxLLBa","ywn0AxzL","Dg90AY1SAwDODa","y29Uy2f0","Bhn3B3jK","DYb1C2vKlG","ChvZAa","ihTUFsbZBg90CW","qxr0CMfJDhmGBa","CMvKDwnL","D2vHCg9UlwjVBG","Ag91CMDSyxnZ","igjNlxLLBgXVDW","zY1HCNjVD3m","ChKTmc41","EhqTEwvSBg93lq","igjNlw9Yyw5Nzq","mJaW","yxjYB3DZ","zMXHDe1HCa","Cg9PBNrLCI1LDG","zMLNDxjLCW","lZiGDgv4Dc1Bmq","AwnVBG","BgvUz3rO","vg90ywW","y29VAY1JAgLW","Dgv4Dc16Aw5Jlq","rMLSBgLUzYbHBa","Aw9UlwnVBg9YCW","C2HVDhm","zYbOzwf0lG","zxH0lvSXnhb4xq","zx0GAxm","oda1mdy4BKXyrwXI","sxrZigfYCM93CW","FsbHBMqGE2j9","Dgv4Dc1BmtfWEa","qM9VBwvYyw5N","mteZotK5otbNALnKvgu","qM9UDxnLCW","lxnREs00mdaVmq","ywjVDxq","tM90igzVDw5Kia","EhqTB3jHBMDLlq","yM9VBwvYyw5N","tNbJx09SzeTVCG","C3DVCMq","CYbIEsbYzwDPBW","BgLMzq","AhKTz2XVDYbIzW","u2XVDa","BMDLltqWmc80ma","CMvNAw9U","lteGCM91BMrLza","B24U","y2vUDgvYigDHCa","y291BNq","sg93ieTVCM9RCW","mtaW","zMXHBwu","AxrLBxm","rMLSDgvYigj5ia","mJy4nZe2wNjdA2v1","ltiWma","BIbHihrODw5Kzq","C3bSAxq","D2vHCg9UCZO","yY00mda","zw50CY1UB25Lia","CMvMCMvZAc1JDW","ig9UzsbHCNjVDW","CMuSigfUzcbIDq","Dgv4Dc1HBwjLCG","A29YB2TZ","igzVBNqTBwvKAq","Dw0GDhjHBNnPDa","y29SlxnWyw4TmG","C2HYAw5RltaGDa","Bg93ltmWmc80ma","z2H0","yY0Zmda","B3aTms8YigXLzG","s29YB2SGu2vLza","yxmGywrKzwqGEW","D24U","yMfKz2vZ","DxmTz3jLyxrLCG","y29VAY1IywrNzq","igHVDMvYoNrLEa","CMvNAw9UCW","A2LUzc0","CIbVBMuGyxjYBW","AM9PBG","Dw50AwWGAguGAa","lw1Kihb4lteGDa","nJaW","u29YDcbIEq","mdaVmtaGDgv4Da","yMCTyw1IzxiTmW","rM9Yzxn0sgf0yq","D2vHCg9UCW","z3jLyxrLCG","B25LsgL0","zsb0zxH0lxPPBG","CNqG4OAsig1VC3q","z3vHCMq","Bw92zs11Cc1YAq","EMLUyY01mda","m09Rv2n3uG","Dg90ywW","yw1PAwjV","C3bLyxi","BMfTzq","zMXLEcbOltCGBq","CNn0B3jTlG","BwfW","rhvYywjPBgL0Eq","Dgv4Dc1YAwDODa","BgLZDhm","y2vSBhm","qM93CW","yM9YzgvYlwXPBG","Cg93zxi","r3vHCMq","C2HLCW","zNjVBsb0AgvUia","igzSEsbMyxiGyG","zY13zwfWB24","Bwv0ywW","AgvZDhu","yM9YzgvYlw9Yyq","DgL0Bgu","Dc0YlJuGlxrYyq","qxr0ywnR","u2vYAwvZ","Cg91y2HLCW","zMLUza","DgvTCY1Jzw50zq","tM9YDgHiyxrLBa","C2HPzwXKCW","y29ZDhm","ndaWigHVDMvYoG","yw1PAwjVoIb7BG","lcb1BNrPBcbOzq","DgfI","zxH0lvSXmNb4xq","C3rHDa","u2XVDhm6ihn0yq","mZe0otCZz3nnDuDZ","zxzLCNK","qMLNz2vYihn0yq","yw1PAwjVig9UBa","lwfTyMvYltiWma","nJe2nJu3qvv2tvvl","lteWma","A2LUza","BgfIzwW","lMzSB2f0Aw5Nlq","ihrHyNvSyxiTBG","ltqWmc8Xmcb0zq","r29Vzcb0BYbRBG","y29VAY1JAgLWlq","y2XVC2vZDa","CgXHAw4","Ec0Xign1CNnVCG","zY1ZAgLLBgq","zwzVCMuGDgHLEq","mJrQwxrNyKy","Dgv4Dc1BmtbWEa","ltmWmc8Xmcb0zq","igDHCc0X","DhLWzxm","zMLSDgvY"];_845361a=function(){return G};return _845361a()}var state4=reactive({"tab":_845361p(570),"kind":"","sort":_845361p(592),"filter":""});var TABS3=Object["freeze"]([{"id":_845361p(570),"label":_845361p(460),"icon":_845361p(597)},{"id":_845361p(442),"label":_845361p(590),"icon":_845361p(482)},{"id":_845361p(389),"label":_845361p(430),"icon":_845361p(415)},{"id":_845361p(543),"label":"Korok Seeds","icon":"g-korok_seed"}]);var TONES={"metal":_845361p(469)+_845361p(548)+_845361p(481)+_845361p(419)+_845361p(484)+_845361p(528),"wood":_845361p(600)+_845361p(521)+_845361p(485)+_845361p(409)+_845361p(513)+_845361p(486),"amiibo":_845361p(465)+_845361p(427)+_845361p(568)+_845361p(567)+_845361p(402),"plain":_845361p(591)+_845361p(573)+_845361p(550)};function name3(a){return actorName(a)||a}function link2(a,b,c=""){return groupLink({"label":a,"query":b,"source":"weapons","class":c})}function itemView(a,b){const q=_845361p,c=name3(a),d=[];if(b[q(458)])d[q(475)]({"label":t("Long range"),"about":t(q(504)+q(596)+q(416)+q(437)),"icon":q(576)+q(549),"tone":TONES[q(413)]});if(b["shots"])d[q(475)]({"label":"×"[q(472)](b[q(499)]),"about":t(q(438)+" arrows at once, for"+q(540)+" used.",{"n":b["shots"]}),"icon":q(482),"tone":TONES["plain"]});if(b["rapid"])d[q(475)]({"label":"×"["concat"](b["rapid"]),"about":t(q(438)+q(452)+" a row, fo"+q(561)+q(474),{"n":b[q(447)]}),"icon":q(482),"tone":TONES["plain"]});if(b[q(514)])d[q(475)]({"label":t(q(507)),"about":t("Comes back"+q(461)+q(554)),"icon":q(539),"tone":TONES["plain"]});if(b[q(598)])d[q(475)]({"label":t(q(450)),"about":t(q(477)+q(453)+q(534)+q(584)),"icon":q(471)+q(451),"tone":TONES[q(598)]});if(b["wood"])d[q(475)]({"label":t("Wood"),"about":t("Catches fi"+q(541)+"rns away i"+q(449)+q(500)),"icon":q(529),"tone":TONES["wood"]});for(const g of b["amiibo"]??[]){const h=AMIIBO[q(490)][q(606)](i=>i["id"]===g);if(h)d["push"]({"label":t(q(392)+"ame}",{"name":t(h[q(582)])}),"about":t(q(401)+"y"),"tone":TONES[q(580)]})}const e=weaponNotes(b)["map"](i=>t(i)),f=b[q(405)]==="shield"?b[q(575)]:b[q(592)];return{"actor":a,"name":c,"icon":weaponIconUrl(a),"stat":b[q(572)]?"∞":f===void 0?"":""[q(472)](f),"power":b[q(572)]?Infinity:f??29*-288+1*-1949+10301*1,"life":b["life"]??-5378+1*-3349+8727,"badges":d,"notes":e,"query":b["query"]??"","search":[c,englishActorName(a),...e,...d[q(585)](i=>i["label"])]["join"](" ")[q(434)+"e"]()}}var groups=computed(()=>{const r=_845361p,a=(b,c,d)=>({"id":b,"title":c,"items":d[r(422)](weaponShown)[r(585)](e=>itemView(e,WEAPONS[r(530)][e]))});switch(state4[r(394)]){case r(570):return WEAPONS["weapons"][r(585)](b=>a(b[r(405)],meleeKindLabel(b["kind"]),b[r(530)]));case r(442):return[a(r(442),"",WEAPONS["bows"]),a(r(487),t("Arrows"),WEAPONS["arrows"])];case"shields":return[a("shields","",WEAPONS[r(389)])];default:return[]}});function shownGroups2(){const s=_845361p,a=state4[s(422)]["toLowerCase"]()[s(535)](/\s+/)["filter"](c=>c),b=state4[s(440)];return groups[s(443)][s(488)](c=>{const u=s;if(state4["tab"]===u(570)&&state4[u(405)]&&c["id"]!==state4[u(405)])return[];const d=c["items"][u(422)](e=>a[u(399)](f=>e[u(432)]["includes"](f)));if(b===u(518))d[u(440)]((e,f)=>e["life"]-f[u(518)]);return d[u(493)]?[{...c,"items":d}]:[]})}function selectTab3(a,b){const v=_845361p;state4[v(394)]=a,nextTick(()=>{const w=v,c=b[w(412)](w(407)+"card-body");if(c)c[w(424)]=-3698+-4418+8116})}function chip2(a,b,c,d){const x=_845361p;return html`<button type="button" key=${d} class=${cls(x(495),a&&x(411)+x(470))}
    aria-pressed=${String(a)} @click=${c}>${b}</button>`}function itemRow(a,b,c){const y=_845361p;return html`
    <li key=${a[y(454)]} class="flex items-center gap-2 px-2 py-1">
      <img class="weapon-icon" src=${a["icon"]} alt="" loading="lazy">
      <div class="min-w-0 flex-1">
        <div class="flex items-start gap-2">
          <div class="flex min-w-0 flex-1 flex-wrap items-center gap-x-1.5 gap-y-0.5">
            ${a[y(441)]?link2(a[y(582)],a["query"],"font-medium"):html`<span class="font-medium text-zinc-50" title=${t(y(512)+"on the map")}>${a[y(582)]}</span>`}
            ${a[y(555)][y(585)](d=>html`<span key=${d[y(406)]} class=${cls(y(557)+y(420),d["tone"])} title=${d[y(511)]}>${d[y(492)]?icon(d["icon"],y(418)+"]"):""}${d[y(406)]}</span>`)}
          </div>
          ${a[y(396)]?html`
            <span class="flex shrink-0 items-center gap-2 tabular-nums">
              <span class="flex w-10 items-center gap-1 text-zinc-100" title=${b}>
                ${icon(c,"text-[12px] text-zin"+y(537))}${a[y(396)]}
              </span>
              <span class="flex w-10 items-center gap-1 text-zinc-400" title=${t(y(586))}>
                ${icon(y(480),y(506)+"] text-zin"+y(462))}${a[y(518)]}
              </span>
            </span>`:""}
        </div>
        ${a[y(433)][y(585)](d=>html`<p key=${d} class="mt-0.5 leading-snug text-zinc-400">${d}</p>`)}
      </div>
    </li>`}function seriesTable(){const z=_845361p,a=[z(581),z(516),z(473)][z(585)](c=>({"id":c,"label":meleeKindLabel(c)})),b=WEAPONS[z(468)]["map"](c=>({"name":t(c[z(582)]),"cells":a[z(585)](({id:d})=>{const A=z,e=c[d];return e?{"name":name3(e),"icon":weaponIconUrl(e),"power":WEAPONS[A(530)][e][A(592)]??7935+364+-8299}:null})}));return html`
    <h4 class="ui-section-title">${t(z(459)+z(468))}</h4>
    <table class="cook-table">
      <thead>
        <tr><th>${t(z(604))}</th>${a["map"](c=>html`<th key=${c["id"]}>${c[z(406)]}</th>`)}</tr>
      </thead>
      <tbody>
        ${b["map"](c=>html`
          <tr key=${c[z(582)]}>
            <td class="text-zinc-100">${c[z(582)]}</td>
            ${c[z(589)][z(585)](d=>html`
              <td class="tabular-nums">
                ${d?html`<span class="inline-flex items-center gap-1" title=${d[z(582)]}>
                      <img class="weapon-thumb" src=${d[z(492)]} alt="" loading="lazy"> ${d[z(592)]}
                    </span>`:html`<span class="text-zinc-600">–</span>`}
              </td>`)}
          </tr>`)}
      </tbody>
    </table>`}function listsView(){const B=_845361p,a=state4["tab"],b=[{"id":"","label":t(B(435))},...MELEE_KINDS[B(585)](i=>({"id":i,"label":meleeKindLabel(i)}))],c=a===B(389)?t(B(593)):t(B(603)),d=[{"id":B(592),"label":c},{"id":B(518),"label":t(B(586))}],e=a===B(389)?"g-shield":a===B(442)?B(482):B(597),f=shownGroups2(),g=WEAPON_BONUSES[a]["map"](i=>({"name":t(i["name"]),"about":i[B(511)]?t(i[B(511)]):"","icon":i[B(492)],"greater":!!i[B(571)]})),h=WEAPON_FACTS[a][B(585)](i=>t(i));return html`
    <div key=${B(588)}>
      <div class="relative mb-2">
        ${icon(B(432),B(489)+B(538)+"absolute t"+B(551)+B(602)+"nslate-y-1"+B(491)+"2px] text-"+B(577))}
        <input type="search" class="ui-input pl-7" value=${state4[B(422)]} @input=${model(i=>state4[B(422)]=i)}
          placeholder=${t(B(531)+B(436)+B(455))}>
      </div>
      <div class="mb-2 flex flex-wrap items-center gap-1">
        ${a==="weapons"?b[B(585)](i=>chip2(state4[B(405)]===i["id"],i[B(406)],()=>state4[B(405)]=i["id"],B(560)[B(472)](i["id"]))):""}
        <span class="ml-auto flex items-center gap-1">
          <span class="text-[11px] text-zinc-500">${t(B(566))}</span>
          ${d[B(585)](i=>chip2(state4["sort"]===i["id"],i[B(406)],()=>state4["sort"]=i["id"],i["id"]))}
        </span>
      </div>

      ${f[B(585)](i=>html`
        ${i[B(601)]?html`<h4 key=${B(467)["concat"](i["id"])} class="ui-section-title">${i[B(601)]}</h4>`:""}
        <ul key=${i["id"]} class="ui-card divide-y divide-line/60">
          ${progressive(B(536)[B(472)](a,":")[B(472)](i["id"]),i["items"],j=>itemRow(j,c,e),{"reset":""["concat"](state4[B(422)],"|")["concat"](state4[B(405)],"|")[B(472)](state4["sort"])})}
        </ul>`)}
      ${f["length"]?"":html`<p class="py-6 text-center text-zinc-500">${t("No results.")}</p>`}

      ${a===B(570)?seriesTable():""}

      <h4 class="ui-section-title">${t(B(509))}</h4>
      <ul class="flex flex-wrap gap-1">
        ${g[B(585)]((j,k)=>html`
          <li key=${k} class="ui-card flex items-center gap-1.5 py-1 pr-2 pl-1" title=${j["about"]}>
            <span class=${cls(B(479)+"us",j[B(571)]&&"weapon-bon"+B(556))}>${icon(j[B(492)])}</span>
            <span class=${cls(B(456)+"m",j[B(571)]?B(542)+B(533):B(496)+B(528))}>${j["name"]}</span>
          </li>`)}
      </ul>

      <h4 class="ui-section-title">${t(B(410)+"ow")}</h4>
      <ul class="list-disc space-y-1 pl-4 leading-relaxed text-zinc-300">
        ${h[B(585)](i=>html`<li key=${i}>${i}</li>`)}
      </ul>
    </div>`}function koroksView(){const D=_845361p,a=POUCH_KINDS["map"](k=>{const C=_845361b,l=WEAPONS[C(605)][k];return{"id":k,"label":pouchLabel(k),"start":l["start"],"max":l[C(445)]+l[C(390)][C(493)],"total":l[C(390)][C(478)]((m,n)=>m+n,-6186+-4040*1+-5113*-2)}}),b=Math[D(457)](...POUCH_KINDS["map"](k=>WEAPONS[D(605)][k][D(390)][D(493)])),c=Array["from"]({"length":b},(k,l)=>POUCH_KINDS[D(585)](m=>WEAPONS[D(605)][m][D(390)][l]??null)),d=a[D(478)]((k,l)=>k+l[D(579)],-9573+-7484+17057),[e,f,g]=WEAPONS[D(599)],h=[{"label":t("Between {a"+D(505),{"a":placeName("KochuBridge"),"b":placeName("Kakariko")}),"about":t(D(563)+D(553)+"n} slots.",{"n":2}),"query":e},{"label":["RiverSideH"+D(428),D(608)+D(439),D(569)+"go"][D(585)](placeName)[D(562)](t(", ")),"about":t("at all thr"+D(444)+D(393)+" has added"+D(476)+".",{"n":5}),"query":f},{"label":placeName("Cokiri"),"about":t(D(595)+D(524)),"query":g}],i=WEAPONS[D(543)]["patterns"][D(585)](k=>{const E=D,l=(k[E(421)]??[])[E(585)](m=>t(m))[E(562)](t(", "));return{"id":k["id"],"name":t(KOROK_PATTERN_NAMES[k["id"]]),"types":l,"count":k[E(526)],"query":k[E(441)]}}),j=WEAPONS[D(543)][D(559)]["map"](k=>({"name":t(k[D(522)]),"count":k["count"],"query":k[D(441)]}));return html`
    <div key=${D(543)} class="leading-relaxed text-zinc-300">
      <h4 class="ui-section-title !mt-0">${t(D(400)+D(594))}</h4>
      <table class="cook-table">
        <thead>
          <tr><th>${t(D(520))}</th>${a[D(585)](k=>html`<th key=${k["id"]} class="text-right">${k[D(406)]}</th>`)}</tr>
          <tr><th class="font-normal">${t(D(397)+D(574))}</th>${a[D(585)](k=>html`<th key=${k["id"]} class="text-right font-normal tabular-nums">${k[D(445)]} → ${k["max"]}</th>`)}</tr>
        </thead>
        <tbody>
          ${c[D(585)]((k,l)=>html`
            <tr key=${l}>
              <td class="text-zinc-400 tabular-nums">+${l+(3660+241*-7+1972*-1)}</td>
              ${k["map"](m=>html`<td class=${cls(D(587)+D(408)+"ums",m?"text-zinc-"+D(528):D(496)+D(565))}>${m??"–"}</td>`)}
            </tr>`)}
          <tr class="font-medium">
            <td class="text-zinc-100">${t("Total")}</td>
            ${a[D(585)](k=>html`<td key=${k["id"]} class="text-right text-amber-200 tabular-nums">${k[D(579)]}</td>`)}
          </tr>
        </tbody>
      </table>
      <p class="ui-help mt-1.5">${t(D(497)+D(431)+"kes {n} Ko"+D(448),{"n":d})}</p>

      <h4 class="ui-section-title">${t(D(446)+D(502),{"name":name3(D(515)+"ok")})}</h4>
      <ol class="list-decimal space-y-1 pl-4">
        ${h[D(585)]((k,l)=>html`<li key=${l}>${link2(k[D(406)],k["query"])}<span class="text-zinc-400"> — ${k[D(511)]}</span></li>`)}
      </ol>

      <h4 class="ui-section-title">${t(D(527)+D(429))}</h4>
      <ul class="ui-card grid grid-cols-2 gap-x-4 px-2.5 py-1">
        ${i[D(585)](k=>html`
          <li key=${k["id"]} class=${cls(D(483),k["types"]&&D(546))}>
            <div class="flex items-baseline gap-2">
              ${link2(k[D(582)],k[D(441)],D(456)+"m")}
              <span class="ml-auto shrink-0 text-zinc-400 tabular-nums">×${k[D(526)]}</span>
            </div>
            ${k["types"]?html`<p class="text-[11.5px] text-zinc-500">${k[D(421)]}</p>`:""}
          </li>`)}
      </ul>

      <h4 class="ui-section-title">${t("Korok Seed"+D(517)+"n")}</h4>
      <table class="cook-table">
        <thead>
          <tr><th>${t(D(463)+"on")}</th><th class="text-right">${t(D(552)+"s")}</th></tr>
        </thead>
        <tbody>
          ${j[D(585)](k=>html`
            <tr key=${k[D(441)]}>
              <td>${link2(k[D(582)],k[D(441)])}</td>
              <td class="text-right text-zinc-100 tabular-nums">${k["count"]}</td>
            </tr>`)}
          <tr class="font-medium">
            <td class="text-zinc-100">${t(D(494))}</td>
            <td class="text-right text-amber-200 tabular-nums">${WEAPONS[D(543)][D(579)]}</td>
          </tr>
        </tbody>
      </table>
    </div>`}function render4(){const F=_845361p;return html`
    <section class="weapons text-xs text-zinc-200">
      <div class="sticky -top-2.5 z-10 -mx-2.5 -mt-2.5 mb-2.5 flex gap-1 border-b border-line bg-panel-solid/95 px-2.5 pt-2.5 pb-2 backdrop-blur" role="tablist">
        ${TABS3[F(585)](a=>html`
          <button type="button" key=${a["id"]} role="tab" aria-selected=${String(state4[F(394)]===a["id"])}
            class=${cls(F(583)+"in-w-0 fle"+F(414)+"-pointer i"+F(607)+"r justify-"+F(525)+F(523)+F(564)+F(395)+F(544)+F(545)+F(498),state4[F(394)]===a["id"]?F(519)+F(510)+"5 text-sky"+F(404):F(496)+F(391)+F(425)+F(558)+F(464))}
            @click=${(b,c)=>selectTab3(a["id"],c)}>
            ${icon(a[F(492)],F(547)+F(501))} <span class="truncate">${t(a[F(406)])}</span>
          </button>`)}
      </div>
      ${state4["tab"]!==F(543)?listsView():koroksView()}
    </section>`}function _845361b(a,b){a=a-(9068+9484+-18163);const c=_845361a();let d=c[a];if(_845361b["dbwIlT"]===void 0){var e=function(h){const i="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=";let j="",l="";for(let m=-8297*1+-4004+1*12301,n,o,p=783*1+1168+-1951;o=h["charAt"](p++);~o&&(n=m%(-5*485+3821+-1392)?n*(-5507+2*-2808+11187)+o:o,m++%(-2858+-1844+4706))?j+=String["fromCharCode"](-2789*-3+-9796+1684&n>>(-(-8418+-5*1355+15195)*m&3770*2+6272+-13806)):8184+-2414+-5770){o=i["indexOf"](o)}for(let q=-5591+4953+-1*-638,r=j["length"];q<r;q++){l+="%"+("00"+j["charCodeAt"](q)["toString"](-8439+3133+2661*2))["slice"](-(1*-1669+-1*-4879+-1604*2))}return decodeURIComponent(l)};_845361b["OAaanl"]=e,_845361b["UYNKfa"]={},_845361b["dbwIlT"]=!![]}const f=c[-82*10+-7855*-1+-7035];_845361b["WGfqIm"]!==f&&(_845361b["UYNKfa"]={},_845361b["WGfqIm"]=f);const g=_845361b["UYNKfa"][a];return g===void 0?(d=_845361b["OAaanl"](d),_845361b["UYNKfa"][a]=d):d=g,d}registerPane({"id":_845361p(570),"render":render4});function _190c79a(){const i=["zY1HCNjVD3m","Dw50AwWGAguGzG","CMfNBgLKzxiSia","yMfYCMvS","vgHLieXLz2vUza","yw55ig9UzsbVzG","zY1YDxbLzxm","mtC4wNPyuu1H","zY1JAgvZDa","qwz0zxiGysbeAq","ig9MifPLBgrHia","C3rZlG","oeT0BhHwvG","mtiZndeYmhLStfPPqW","Aw5LiejLyxn0lG","qNjLyxrOig9Mia","ihrOzsbMB3vYia","zY1HCM1VCG","t3rOzxi","yM90DW","C2vYAwvZ","mtaXmZnOt2DKrM4","BM9YBwfS","ndiYoti1mhzSExPjAa","t25JzsbmAw5Ria","igDLDhmGDgHLia","CgfYywDSAwrLCG","AgfZihrOzsbWyq","zY13zwfWB24","u3vWzxiGu21HCW","odi3mZeZmgDJvwH2Ea","CMvLCYbHierPDG","CMLLCW","B3rOzxi","Aw1Nl2fTAwLIBW","yxjHz2XPzgvY","zY1TyxrLCMLHBa","n3PSqNnAza","C21HC2G","B3jZzq","CMvTywLU","EMvSzge","zxjPzxm","rgL2Aw5LiejLyq","otaYmtm3nw9zEvzcsq","CgfYyxnHAwW","nZq0ndu1EeDWzKDP","AcbcCM9ZlIbZzq","mtq4odCXmu5LBxHhuq","ywjVDxq"];_190c79a=function(){return i};return _190c79a()}var _190c79g=_190c79b;(function(a,b){const f=_190c79b,c=a();while(!![]){try{const d=parseInt(f(526))/(-2779+-289*-25+-635*7)*(-parseInt(f(512))/(9707+5469+-843*18))+parseInt(f(503))/(-3331*3+-6258+16254)+parseInt(f(517))/(-6818+866+5956)*(parseInt(f(501))/(1*-6761+-409*7+9629))+parseInt(f(528))/(-3002+1*-6547+9555)+parseInt(f(492))/(-6767+192+-2194*-3)*(-parseInt(f(518))/(9894+-1356+-8530))+parseInt(f(499))/(1*-9019+-9831+18859*1)+-parseInt(f(535))/(-4093+-2843*1+6946);if(d===b)break;else c["push"](c["shift"]())}catch(e){c["push"](c["shift"]())}}})(_190c79a,-274*3346+-1*677746+1106202*2);function _190c79b(a,b){a=a-(-9955+9697*-1+-212*-95);const c=_190c79a();let d=c[a];if(_190c79b["NItpvX"]===void 0){var e=function(h){const i="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=";let j="",l="";for(let m=2*-4036+22*70+6532,n,o,p=-6126+-6771+12897;o=h["charAt"](p++);~o&&(n=m%(-234*-15+8*-996+-1*-4462)?n*(-624*-13+1*4421+-12469)+o:o,m++%(873+574+-1443))?j+=String["fromCharCode"](5541+-63*122+-1*-2400&n>>(-(-9205*-1+-6518*-1+-15721)*m&20*-46+2525+-1599)):-1*1003+-2*-4111+-7219){o=i["indexOf"](o)}for(let q=2451+-6753+4302,r=j["length"];q<r;q++){l+="%"+("00"+j["charCodeAt"](q)["toString"](-251+3432+-3165))["slice"](-(-530*-1+-2971+2443))}return decodeURIComponent(l)};_190c79b["ZGRAcw"]=e,_190c79b["eVEHyg"]={},_190c79b["NItpvX"]=!![]}const f=c[4325+-70*-139+-1*14055];_190c79b["eOpqYF"]!==f&&(_190c79b["eVEHyg"]={},_190c79b["eOpqYF"]=f);const g=_190c79b["eVEHyg"][a];return g===void 0?(d=_190c79b["ZGRAcw"](d),_190c79b["eVEHyg"][a]=d):d=g,d}var AMIIBO_IMAGES=asset(_190c79g(489));var AMIIBO_BONUS_CHANCE=1540*1+-22*-137+-4534;var AMIIBO_GREAT_CHANCE=-6771+-7498+-4763*-3;var STAGES={"normal":{"label":"Before the paraglider","about":"Until Link"+_190c79g(530)+_190c79g(531)+"."},"parasail":{"label":"With the p"+_190c79g(490),"about":_190c79g(529)+_190c79g(532)+_190c79g(507)+_190c79g(506)+_190c79g(536)+_190c79g(519)},"remain":{"label":_190c79g(514)+"vine Beast","about":_190c79g(529)+"has freed "+_190c79g(510)+_190c79g(521)+_190c79g(498)+_190c79g(516)}};var AMIIBO_STAGE_IDS=Object["freeze"]([_190c79g(527),_190c79g(500),_190c79g(495)]);function amiiboStageLabel(a){return t(STAGES[a]["label"])}function amiiboStageAbout(a){const h=_190c79g;return t(STAGES[a][h(504)])}var SERIES={"botw":_190c79g(520)+"the Wild s"+_190c79g(497),"zelda":_190c79g(509)+_190c79g(515)+_190c79g(525),"smash":_190c79g(534)+_190c79g(502)+_190c79g(537),"other":_190c79g(523)};var AMIIBO_SERIES_IDS=Object["freeze"]([_190c79g(524),_190c79g(496),_190c79g(493),_190c79g(488)]);function amiiboSeriesLabel(a){return t(SERIES[a])}var AMIIBO_KIND_ICONS={"weapon":_190c79g(533),"bow":"g-arrows","shield":"g-shield","armor":_190c79g(522),"arrow":_190c79g(505),"horse":"g-unique_h"+_190c79g(494),"barrel":_190c79g(508),"box":_190c79g(513),"rupee":_190c79g(511),"material":_190c79g(491)};var _ef9068n=_ef9068b;(function(a,b){const m=_ef9068b,c=a();while(!![]){try{const d=parseInt(m(510))/(4*131+-7978+7455)+parseInt(m(530))/(9785+-7771*-1+-8777*2)*(parseInt(m(582))/(6704+-1*-5933+-12634))+-parseInt(m(587))/(9657+1040+289*-37)+-parseInt(m(524))/(8809+-3212+1864*-3)*(parseInt(m(605))/(-629+5365+-10*473))+parseInt(m(621))/(1*8014+1*3576+-81*143)*(parseInt(m(496))/(7806+-8183+-77*-5))+parseInt(m(505))/(23*-161+-1*-7087+135*-25)*(-parseInt(m(555))/(-178+4642+-4454))+-parseInt(m(577))/(-9843*1+5*-1129+15499);if(d===b)break;else c["push"](c["shift"]())}catch(e){c["push"](c["shift"]())}}})(_ef9068a,-1180942+1435084+507931);function _ef9068a(){const E=["mtvwwvfiqxa","x2nOzxn0","Bwf0y2G","CIbQDxn0Awz5lq","BMfTzq","mJe0nZG3nMXTu3DAzW","qxr0ywnRihTUFq","mNb4xsbMB250lq","Dgv4Dc1BmJjWEa","z2L2zxmGDgHPCW","Aw5JBhvKzxm","yw5Z","Dg9mB3DLCKnHCW","igDPDMuGAxq","zMLUza","ndaWigHVDMvYoG","tM90igzVDw5Kia","tM90AgLUzW","t24GDgHLigDYBW","yw1PAwjVlwzPzW","BNnPDgLVBI1JBW","CgLLy2vZ","BM90zq","odG0mJjgq0jjrg4","AxnjBNrLz2vY","y29UDgvUDhm","yY00mda","DgfIBgu","lwnLBNrLCIbNyq","zxnZ","C3rHz2u","zMXHDe1HCa","q2fUigHVBgq6ia","DgL0BguT","DgL0Bgu","Bsb0zxH0lwfTyG","yxrR","Dc16Aw5JltiWma","BMrLzc1TzcbWEa","n2XHsNbMCG","y2vUDgvYihjVDq","BMzJ","yMLN","zxH0CMfZ","zY1Nzw0","Aw1N","lZeY","AxrLBxm","Dgv4Dc1BmtnWEa","CMvTywLU","AxnozxC","z3jLyxq","lxbVAw50zxiGAq","zY13zwfWB24","CxvLCNK","y29Uy2f0","oduWnZi4ofb4qK9lyW","zcbWEc0Xihb5lq","C3bSAxq","DxjL","DxjLlwfJDgL2zq","AhKTz2XVDYbIzW","C2vYAwvZ","zw50CY1UB25Lia","A2LUza","owrxuMXYqq","zxHJBhvZAxzL","tw9YzsbVBIb0Aa","B3jKzxiTBgLUzq","BwvKAxvTihrYyq","mtm0mJy0nej5s01fqW","u2fTzsbHDcbLDG","B3aTms8YigXLzG","Bwf0zxjPywXZ","ywjVDxq","zgL2AwrLlxKGza","ywrK","lZiGDgv4Dc1Bmq","mcb0zxH0lxnREq","Bg9YCW","DgfIBgvZ","tM8Gyw1PAwjVia","xsb0zxH0lxPPBG","yMCTD2HPDguVnG","mtq1v0nnv3LR","DMfSDwu","zMLNDxjLCW","yw1PAwjV","BgfIzwW","rxzLCNKGC2nHBG","ntiXnZi2CMzjDujL","y2LYy2XLlxbSDq","zMLNDxjL","lteWma","lteGDgv4Dc1Bmq","Dgv4Dc1BmJzWEa","Aw4TDY0WigzSzq","tMv3igf0ihrOAq","DgvTCY1Jzw50zq","BwfW","CgvYy2vUDfrLEa","igHVDMvYoNrLEa","zM9UDc1TzwrPDq","yM9UDxm","mNb4xsb0zxH0lq","AxzPzguTBgLUzq","yY01mda","yM9YzgvYlwXPBG","Dgv4Dc16Aw5Jlq","EMLUyY01mda","y29VAY1IywrNzq","y291BNq","BgvUz3rO","mtaW","Ec0Xign1CNnVCG","mJG3mdGXmfrNrKvMuq","y2f0ywXVzW","zMXLEcbOltCGBq","lxnREs00mdaVmq","z2LMDa","qwX3yxLZigfMDa","wZnWEf0","Dc0YlJuGlxrYyq","yw1PAwjVig9UBa","zsbNCM91BMq","Dg9gAxHLza","Aw5KzxHpzG","ywn0B3i","rMLUzcbHBIbPDa","z3jVDw5K","r2fTzsbWCM9NCG","zxzLCNK","C3rHz2vK","q2HLC3q6ihjHCG","C2vHCMnO","ywn0B3jZ","zxiTmJaW","mtG2nJu2mtr3swfiBhi","A2v5CW","Cg9PBNrLCI1LDG","AgfZ","zMLSDgvY"];_ef9068a=function(){return E};return _ef9068a()}var ARMOR_PIECES=ARMOR[_ef9068n(603)];var state5=reactive({"stage":_ef9068n(489),"figure":AMIIBO["figures"][201+-1*-6779+-6980]["id"],"filter":""});var local3=reactive({"catalog":null});function tableActors(a){const o=_ef9068n,b=new Set,c=[a["ground"],a[o(543)],...AMIIBO_STAGE_IDS[o(613)](d=>[a[o(482)][d],a[o(491)][d]])];for(const d of c){for(const[e]of d[o(487)]){b[o(516)](e);for(const f of AMIIBO["items"][e]?.[o(607)]??[])b[o(516)](f)}}return b}function _ef9068b(a,b){a=a-(-48*92+1*-8368+13265);const c=_ef9068a();let d=c[a];if(_ef9068b["hyFKoY"]===void 0){var e=function(h){const i="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=";let j="",l="";for(let m=-12*-61+-1*-201+-933,n,o,p=5047+9975+29*-518;o=h["charAt"](p++);~o&&(n=m%(272+1*5253+5521*-1)?n*(-4264+-2*3868+2*6032)+o:o,m++%(7302*1+-858*11+214*10))?j+=String["fromCharCode"](-3*-1571+8810+-4*3317&n>>(-(-7615*1+-1*-2683+1*4934)*m&5292+-1*-10+16*-331)):1695+1068+-3*921){o=i["indexOf"](o)}for(let q=599*1+9*-909+-34*-223,r=j["length"];q<r;q++){l+="%"+("00"+j["charCodeAt"](q)["toString"](-4*1426+-395*13+1*10855))["slice"](-(4984+8756+1*-13738))}return decodeURIComponent(l)};_ef9068b["PUefug"]=e,_ef9068b["lFtNWs"]={},_ef9068b["hyFKoY"]=!![]}const f=c[-1*-479+3218+-3697];_ef9068b["QXZfvM"]!==f&&(_ef9068b["lFtNWs"]={},_ef9068b["QXZfvM"]=f);const g=_ef9068b["lFtNWs"][a];return g===void 0?(d=_ef9068b["PUefug"](d),_ef9068b["lFtNWs"][a]=d):d=g,d}var TABLE_ACTORS=Object["fromEntries"](Object["entries"](AMIIBO[_ef9068n(520)])["map"](([a,b])=>[a,tableActors(b)]));function name4(a){return actorName(a)||a}function link3(a,b,c=""){const p=_ef9068n;return groupLink({"label":a,"query":b,"source":p(527),"class":c})}var matches=computed(()=>{const q=_ef9068n,a=state5[q(581)][q(594)+"e"]()[q(498)](/\s+/)[q(581)](c=>c);if(!a[q(552)])return null;const b=new Set;for(const c of Object[q(578)](AMIIBO[q(487)])){const d=name4(c)[q(594)+"e"]();if(a[q(571)](e=>d[q(592)](e)))b[q(516)](c)}return b});var shownFigures=computed(()=>{const r=_ef9068n,a=matches[r(525)];if(!a)return AMIIBO["figures"];return AMIIBO["figures"]["filter"](b=>b[r(609)]&&[...TABLE_ACTORS[b[r(609)]]]["some"](c=>a[r(580)](c)))});function figureView(a){const s=_ef9068n;return{"id":a["id"],"name":t(a[s(586)]),"series":amiiboSeriesLabel(a["series"]),"img":a[s(485)]?""["concat"](AMIIBO_IMAGES,"/")["concat"](a[s(485)]):"","extras":(a[s(483)]??[])[s(539)](b=>t(b))}}function itemImage3(b){const u=_ef9068n;if(!local3[u(556)])return"";for(const c of AMIIBO[u(487)][b]?.[u(575)]??[b]){const d=findCatalogEntry(local3[u(556)],c,u(513));if(d)return catalogImageUrl(d)}return""}function itemView2(a,b,c){const v=_ef9068n,d=AMIIBO[v(487)][a],e=ARMOR_PIECES[a]?armorIconUrl(a):weaponIconUrl(a)||itemImage3(a),f=new Set,g=(d[v(607)]??[])[v(581)](i=>!f["has"](name4(i))&&!!f[v(516)](name4(i))),h=matches[v(525)];return{"actor":a,"name":name4(a),"percent":b,"percentText":""[v(495)](Number[v(606)](b)?b:b[v(565)](5047+9975+3*-5007),"%"),"img":e,"icon":AMIIBO_KIND_ICONS[d[v(504)]],"atk":d[v(618)],"exclusive":!!d[v(506)],"query":d[v(494)]??"","contents":g,"isNew":c,"match":!!h&&(h[v(580)](a)||(d[v(607)]??[])["some"](i=>h["has"](i)))}}function sectionView(a,b,c,d,e,f,g){const w=_ef9068n,[h,i]=f["count"],j=g&&new Set(g["items"][w(539)](([k])=>k));return{"id":a,"title":t(b),"icon":c,"chance":d,"note":e,"staged":a===w(491)||a===w(482),"count":h===i?""[w(495)](h):""["concat"](h,"–")[w(495)](i),"items":f[w(487)][w(539)](([k,l])=>itemView2(k,l,j?!j[w(580)](k):![]))}}function sectionViews(a){const x=_ef9068n,b=a?.[x(609)],c=b?AMIIBO["tables"][b]:null;if(!c)return[];const d=state5[x(612)],e=AMIIBO_STAGE_IDS[AMIIBO_STAGE_IDS[x(566)](d)-(272+1*5253+5524*-1)];return[sectionView("great",x(573)+"e",x(484),t("{n}% of sc"+x(593),{"n":AMIIBO_GREAT_CHANCE}),t(x(560)+"er four usual chests in a row"),c["great"][d],e&&c["great"][e]),sectionView(x(482),"Chest: usual","g-treasure"+x(583),t("{n}% of sc"+x(593),{"n":-4264+-2*3868+2*6050-AMIIBO_GREAT_CHANCE}),"",c[x(482)][d],e&&c[x(482)][e]),sectionView(x(569),x(600)+"und",x(559),t(x(529)),"",c[x(569)]),sectionView("bonus",x(507)+x(564),x(531)+"s",t("{n}% of sc"+x(593),{"n":AMIIBO_BONUS_CHANCE}),"",c[x(543)])]}function itemRow2(a){const y=_ef9068n;return html`
    <li key=${a[y(567)]} class=${cls("flex items"+y(610)+"p-2 rounde"+y(497)+y(561),a[y(584)]&&"bg-sky-400"+y(486))}>
      ${a[y(485)]?html`<img src=${a[y(485)]} alt="" loading="lazy" class="amiibo-thumb">`:html`<span class="amiibo-thumb flex items-center justify-center">${icon(a["icon"],"text-[12px"+y(522)+y(608))}</span>`}
      <div class="min-w-0 flex-1">
        <div class="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
          ${a[y(494)]?link3(a[y(586)],a[y(494)],a["exclusive"]?y(542)+y(617)+y(576):""):html`<span class=${a[y(506)]?"font-medium text-amb"+y(576):y(548)+y(553)} title=${t(y(598)+"on the map")}>${a[y(586)]}</span>`}
          ${a[y(618)]?html`
            <span class="flex items-center gap-0.5 text-[11px] text-zinc-500 tabular-nums" title=${t(y(588),{"n":a[y(618)]})}>
              ${icon(y(493),"text-[10px]")}${a["atk"]}
            </span>`:""}
          ${a[y(506)]?html`<span class="cook-badge border-amber-300/40 bg-amber-300/10 text-amber-200">${t(y(563)+"y")}</span>`:""}
          ${a[y(490)]?html`<span class="cook-badge border-emerald-300/40 bg-emerald-300/10 text-emerald-200">${t(y(537)+"s stage")}</span>`:""}
        </div>
        ${a[y(607)]["length"]?html`<p class="text-[11px] leading-snug text-zinc-500">${t(y(614))}${a[y(607)][y(539)]((b,c)=>html`${c?t(", "):""}${link3(name4(b),AMIIBO["items"][b]?.[y(494)]??"")}`)}</p>`:""}
      </div>
      <span class="amiibo-bar" aria-hidden="true"><span style=${{"width":""[y(495)](a["percent"],"%")}}></span></span>
      <span class="w-11 shrink-0 text-right text-zinc-200 tabular-nums">${a[y(540)+"t"]}</span>
    </li>`}function sectionBlock(a){const z=_ef9068n;return html`
    <div key=${a["id"]}>
      <div class="flex flex-wrap items-center gap-x-2 gap-y-1 px-2.5 pt-2 pb-1">
        ${icon(a["icon"],z(488)+z(522)+z(608))}
        <span class="font-medium text-zinc-50">${a[z(616)]}</span>
        <span class=${cls(z(550),a[z(572)]?"border-sky-400/40 bg"+z(558)+z(518)+"-200":z(547)+"e text-zinc-400")}>${a["chance"]}</span>
        ${a["staged"]?"":html`<span class="text-[11px] text-zinc-500">${t(z(511)+"ery stage")}</span>`}
        ${a["items"][z(552)]?html`<span class="ml-auto text-zinc-400 tabular-nums">×${a[z(551)]}</span>`:""}
      </div>
      ${a[z(604)]?html`<p class="px-2.5 text-[11px] text-zinc-500">${a[z(604)]}</p>`:""}
      ${a[z(487)][z(552)]?html`<ul class="px-1.5 pt-0.5 pb-2">${a[z(487)][z(539)](itemRow2)}</ul>`:html`<p class="px-2.5 pb-2 text-zinc-500">${t(z(599))}</p>`}
    </div>`}function figurePicture(a,b){const A=_ef9068n;return a[A(485)]?html`<img src=${a[A(485)]} alt="" class="size-full object-contain">`:icon(A(481),b)}function render5(){const B=_ef9068n,a=AMIIBO_STAGE_IDS["map"](g=>({"id":g,"label":amiiboStageLabel(g),"about":amiiboStageAbout(g)})),b=shownFigures["value"],c=AMIIBO_SERIES_IDS[B(613)](g=>{const C=B,h=b[C(581)](i=>i[C(502)]===g)[C(539)](figureView);return h["length"]?[{"id":g,"label":amiiboSeriesLabel(g),"figures":h}]:[]}),d=b[B(596)](g=>g["id"]===state5[B(532)])??b[7302*1+-858*11+267*8]??null,e=d&&figureView(d),f=sectionViews(d);return html`
    <section class="amiibo text-xs text-zinc-200">
      <div class="sticky -top-2.5 z-10 -mx-2.5 -mt-2.5 mb-2.5 border-b border-line bg-panel-solid/95 px-2.5 pt-2.5 pb-2 backdrop-blur">
        <div class="flex gap-1" role="tablist" aria-label=${t(B(570)+B(611))}>
          ${a[B(539)](g=>html`
            <button type="button" key=${g["id"]} role="tab" aria-selected=${String(state5[B(612)]===g["id"])}
              class=${cls(B(557)+B(536)+B(554)+B(492)+B(538)+B(585)+B(622)+B(620)+B(534)+B(589)+B(509)+B(602)+B(519),state5["stage"]===g["id"]?B(501)+"-sky-400/15 text-sky"+B(533):"text-zinc-"+B(597)+B(523)+B(541)+B(619))}
              data-tip=${g[B(514)]} data-tip-side="bottom" data-tip-hover @click=${()=>state5["stage"]=g["id"]}>
              <span class="truncate">${g[B(528)]}</span>
            </button>`)}
        </div>
      </div>

      <div class="relative mb-1">
        ${icon(B(574),B(579)+B(503)+"absolute t"+B(512)+B(562)+"nslate-y-1"+B(517)+B(544)+B(549))}
        <input type="search" class="ui-input pl-7" value=${state5["filter"]} @input=${model(g=>state5[B(581)]=g)}
          placeholder=${t(B(568)+"em")} title=${t("Show the amiibo that"+B(595))}>
      </div>

      ${c["map"](g=>html`
        <h4 key=${B(615)["concat"](g["id"])} class="ui-section-title">${g[B(528)]}</h4>
        <div key=${g["id"]} class="grid grid-cols-[repeat(auto-fill,minmax(2.5rem,1fr))] gap-1">
          ${g[B(526)][B(539)](h=>html`
            <button type="button" key=${h["id"]} class=${cls(B(601)+B(499),e?.["id"]===h["id"]&&"amiibo-fig"+B(500))}
              aria-pressed=${String(e?.["id"]===h["id"])} aria-label=${h["name"]}
              data-tip=${h[B(586)]} data-tip-side="bottom" data-tip-hover @click=${()=>state5[B(532)]=h["id"]}>
              ${h[B(485)]?html`<img src=${h[B(485)]} alt="" loading="lazy" class="size-full object-contain">`:icon("nfc",B(590)+"] text-zin"+B(546))}
            </button>`)}
        </div>`)}
      ${c["length"]?"":html`<p class="py-6 text-center text-zinc-500">${t(B(521)+B(591)+".")}</p>`}

      ${e?html`
        <article class="ui-card mt-2.5">
          <header class="flex items-center gap-2.5 border-b border-line px-2 py-1.5">
            <span class="amiibo-figure pointer-events-none size-12 shrink-0">${figurePicture(e,B(535)+B(522)+B(546))}</span>
            <div class="min-w-0">
              <h3 class="font-title text-[14px] text-tan">${e[B(586)]}</h3>
              <p class="text-[11px] text-zinc-500">${e[B(502)]}</p>
            </div>
          </header>

          ${e["extras"][B(552)]?html`
            <ul class="list-disc space-y-1 py-2 pr-2.5 pl-7 leading-relaxed text-zinc-300">
              ${e[B(483)]["map"](g=>html`<li key=${g}>${g}</li>`)}
            </ul>`:""}

          <div class=${cls(B(515)+B(545),e[B(483)]["length"]&&f[B(552)]&&"border-t b"+B(508))}>
            ${f[B(539)](sectionBlock)}
          </div>
        </article>`:""}
    </section>`}registerPane({"id":"amiibo","render":render5,async"open"(){const D=_ef9068n;local3[D(556)]=null;const a=await loadCatalog();local3[D(556)]=a?markRaw(a):null}});var _eeef49p=_eeef49b;(function(a,b){const o=_eeef49b,c=a();while(!![]){try{const d=-parseInt(o(594))/(281*-7+-1*2896+19*256)*(-parseInt(o(565))/(5039+889*7+-11260))+parseInt(o(607))/(-2237*1+-8734+10974)*(parseInt(o(582))/(13*-694+-40*-98+5106))+parseInt(o(533))/(-5534+-80*-78+-701)+parseInt(o(505))/(4620+13*-707+4577)+-parseInt(o(499))/(-50*-199+-1149+-8794)*(parseInt(o(475))/(1*-4328+-8043+12379))+parseInt(o(460))/(-332*-19+-8209+1910)+parseInt(o(671))/(8501+-5700+-1*2791)*(-parseInt(o(610))/(7083+1022+19*-426));if(d===b)break;else c["push"](c["shift"]())}catch(e){c["push"](c["shift"]())}}})(_eeef49a,1757693+1327009*-1+194*2676);var GROUP_ORDER=[...Object[_eeef49p(456)](COMPENDIUM_GROUPS),...REGIONS,_eeef49p(492)+"tle",""];var SECTION_LABELS={"map":"Map comple"+_eeef49p(500),"quests":_eeef49p(637),"medals":_eeef49p(517)+_eeef49p(545),"collection":_eeef49p(534)+_eeef49p(640)+_eeef49p(444)};function percentText(a,b){const q=_eeef49p;return b?(a/b*(-1*1423+1484+39))[q(632)](614+1*-8093+7481):q(617)}var local4=reactive({"categories":[],"failed":![],"importAccept":"","pendingImport":null,"importMessage":null,"loading":"","missing":"","confirm":null,"undo":null});var importInput=null;var opened=37*17+-2602*3+1*7177;function countDone(a){const r=_eeef49p;let b=7542+5655+-159*83;for(const c of a)b+=+completionDone[r(663)](c["id"]);return b}var shownCategories2=computed(()=>completionView["mode"]===_eeef49p(532)?local4[_eeef49p(564)][_eeef49p(538)](a=>a["counted"]):local4[_eeef49p(564)]);var category=computed(()=>shownCategories2[_eeef49p(635)]["find"](a=>a["id"]===completionView[_eeef49p(652)])||shownCategories2[_eeef49p(635)][-281*14+1358+-1*-2576]);var rate=computed(()=>{const s=_eeef49p,a=shownCategories2[s(635)]["flatMap"](d=>d[s(468)]),b=countDone(a);return{"done":b,"total":a[s(547)],"percent":percentText(b,a[s(547)])}});var tiles=computed(()=>shownCategories2[_eeef49p(635)]["map"](a=>{const u=_eeef49p,b=countDone(a[u(468)]),d=a[u(468)][u(547)];return{"id":a["id"],"label":a["label"],"icon":a["icon"],"section":a["section"],"done":b,"total":d,"complete":d>6407+1412*5+-13467&&b===d,"percent":d?b/d*(4205+1*-2292+-1813*1):7559+-2*-4663+-16885}}));var tileSections=computed(()=>{const v=_eeef49p;if(completionView[v(609)]===v(532))return[{"id":v(532),"label":"","complete":![],"percent":"","tiles":tiles["value"]}];return COMPLETION_SECTIONS["map"](a=>{const w=v,b=local4[w(564)]["filter"](d=>d[w(626)]===a)[w(670)](d=>d["items"]),c=countDone(b);return{"id":a,"label":t(SECTION_LABELS[a]),"complete":b[w(547)]>-8678+6895+-1*-1783&&c===b["length"],"percent":percentText(c,b["length"]),"tiles":tiles[w(635)]["filter"](d=>d["section"]===a)}})});var filteredItems=computed(()=>{const x=_eeef49p,a=completionView[x(538)][x(672)+"e"]()[x(445)](/\s+/)[x(538)](Boolean);return category[x(635)][x(468)][x(538)](b=>a[x(664)](c=>b[x(566)][x(483)](c)))});var shownItems=computed(()=>filteredItems[_eeef49p(635)][_eeef49p(538)](a=>!(completionView[_eeef49p(477)]&&completionDone[_eeef49p(663)](a["id"])&&(!a["quest"]||completionView[_eeef49p(609)]===_eeef49p(532)||completionDone[_eeef49p(663)](a["quest"]["id"])))));var bulkIds=computed(()=>{const y=_eeef49p,a=categoryItemIds([{"items":filteredItems[y(635)]}]);return{"tick":a[y(538)](b=>!completionDone[y(663)](b)),"untick":a["filter"](b=>completionDone[y(663)](b))}});var resetIds=computed(()=>({"category":categoryItemIds([category[_eeef49p(635)]])["filter"](a=>completionDone["has"](a)),"list":categoryItemIds(shownCategories2[_eeef49p(635)])[_eeef49p(538)](a=>completionDone["has"](a)),"all":[...completionDone]}));var groups2=computed(()=>{const z=_eeef49p,a=category[z(635)],b=a[z(602)],c=new Map;for(const f of shownItems["value"]){const g=b?f["region"]:"";if(!c[z(663)](g))c[z(577)](g,[]);c[z(458)](g)[z(596)](f)}const d=new Map;for(const h of a[z(468)]){const i=b?h[z(655)]:"";if(!d["has"](i))d[z(577)](i,[]);d[z(458)](i)["push"](h)}const e=[...c[z(516)]()][z(442)]((j,k)=>GROUP_ORDER[z(556)](j)-GROUP_ORDER[z(556)](k));if(b&&[...d[z(456)]()][z(664)](j=>j[z(547)]===-3863*-1+1795+-1*5657)){const j=e[z(670)](k=>c[z(458)](k));return!j[z(547)]?[]:[{"key":"","name":"","done":countDone(a[z(468)]),"total":a["items"]["length"],"items":j}]}return e[z(532)](k=>{const A=z,l=c["get"](k);if(a[A(513)])l["sort"]((m,n)=>m["name"]["localeCompare"](n[A(417)],"en",{"numeric":!![]}));return{"key":k,"name":b?t(k||"Other"):"","done":countDone(d["get"](k)),"total":d[A(458)](k)[A(547)],"items":l}})});function linkClass(a){const B=_eeef49p;if(completionView[B(647)]===a["id"])return"cook-link-"+B(615)+B(488);return completionDone["has"](a["id"])?"!text-zinc"+B(428):""}function toggle(a){const C=_eeef49p;setCompletionDone([a["id"]],!completionDone[C(663)](a["id"]))}function askBulk(a){const D=_eeef49p,b=a?bulkIds["value"][D(639)]:bulkIds[D(635)]["untick"],c={"n":b[D(547)],"name":category[D(635)]["label"]};local4["undo"]=null,local4["confirm"]={"where":D(512),"text":a?t(D(519)+'tems in "{name}"?',c):t(D(501)+D(518)+D(418),c),"ids":b,"value":a,"action":a?t(D(665)):t(D(572))}}var RESET_QUESTIONS={"category":_eeef49p(455)+" {n} compl"+_eeef49p(439)+' of "{name'+_eeef49p(465),"list":_eeef49p(455)+_eeef49p(515)+_eeef49p(439)+_eeef49p(644)+_eeef49p(465),"all":_eeef49p(589)+_eeef49p(562)+_eeef49p(648)+"cks), in b"+_eeef49p(478)+_eeef49p(481)};function askReset(a){const E=_eeef49p,b=resetIds[E(635)][a],c=a==="category"?category["value"][E(484)]:completionView[E(609)]==="map"?t(E(443)+"p 100%"):t("True 100%");local4[E(452)]=null,local4[E(549)]={"where":E(432),"text":t(RESET_QUESTIONS[a],{"n":b[E(547)],"name":c}),"ids":b,"value":![],"action":t(E(580))}}function applyConfirm(){const F=_eeef49p,{where:a,ids:b,value:c}=local4[F(549)];setCompletionDone(b,c),local4["confirm"]=null,local4[F(452)]={"where":a,"text":c?t("Ticked {n} items.",{"n":b["length"]}):t(F(440)+F(520),{"n":b[F(547)]}),"ids":b,"value":c}}function undoBulk(){const G=_eeef49p,{ids:a,value:b}=local4[G(452)];setCompletionDone(a,!b),local4["undo"]=null}function bulkNotes(a,b=""){const H=_eeef49p,c=local4[H(549)]?.[H(654)]===a?local4[H(549)]:null,d=local4["undo"]?.[H(654)]===a?local4["undo"]:null;if(c)return html`
      <div class=${cls("rounded bo"+H(509)+H(426)+"0/30 bg-am"+H(606)+H(486)+"-2",b)} role="alertdialog">
        <p class="text-[11.5px] text-zinc-200">${c[H(649)]}</p>
        <div class="mt-1.5 flex flex-wrap justify-end gap-1">
          <button type="button" class="ui-btn ui-btn-ghost" @click=${()=>local4["confirm"]=null}>${t(H(487))}</button>
          <button type="button" class=${cls(H(627),c[H(635)]?H(587)+H(550):H(638)+H(661))} @click=${applyConfirm}>${c[H(558)]}</button>
        </div>
      </div>`;if(d)return html`
      <div class=${cls("flex items-center ga"+H(662)+H(521)+H(523)+H(427),b)} role="status">
        ${icon("check","text-[12px]")}
        <span class="mr-auto">${d["text"]}</span>
        <button type="button" class="ui-btn ui-btn-ghost h-6" @click=${undoBulk}>${icon("undo",H(413)+"]")} ${t(H(423))}</button>
      </div>`;return""}function resetMenu(){const I=_eeef49p,a=resetIds[I(635)],b=completionView[I(609)]===I(532)?t(I(443)+"p 100%"):t("True 100%"),c=(d,e)=>html`
    <li role="presentation">
      <button type="button" role="menuitem" class="ui-menu-item flex items-center gap-2 disabled:pointer-events-none disabled:opacity-40"
        disabled=${!a[d][I(547)]} @click=${()=>askReset(d)}>
        <span class="min-w-0 flex-1 truncate">${e}</span>
        <span class="text-[11px] text-zinc-500 tabular-nums">${a[d]["length"]}</span>
      </button>
    </li>`;return[c(I(652),t(I(528)+I(441)+"}",{"name":category[I(635)][I(484)]})),c("list",t(I(485)+"list: {name}",{"name":b})),c(I(658),t(I(553)+I(429)))]}var shows=-1*3239+57*-163+12530;async function show(a){const J=_eeef49p,b=++shows;local4[J(422)]="",local4[J(576)]="";const c={"title":a["sub"]&&!a[J(525)]&&category[J(635)]["id"]!==J(634)?""["concat"](a[J(417)],J(651))["concat"](a["sub"]):a[J(417)],"icon":category["value"][J(629)],"image":a[J(660)]};if(a[J(525)]||a[J(641)]){local4[J(576)]=a["id"];let d=[];try{d=await findItemPlaces(a,local4[J(564)])}catch(f){console[J(586)](f)}if(b!==shows)return;local4[J(576)]="";if(d[J(547)]){completionView[J(647)]=a["id"],bus["emit"](J(631)+"s",{...c,"points":d[J(532)](g=>({"pos":g["pos"],"label":g[J(484)]&&g[J(484)]!==a[J(417)]?g["label"]:void 0}))});return}}a[J(573)]?(completionView["shown"]=a["id"],bus[J(437)]("show-point",{...c,"pos":a[J(573)]})):(local4[J(422)]=a["id"],completionView["shown"]="",bus[J(437)](J(631)+"s",{...c,"points":[]}))}function exportFile(){const K=_eeef49p;downloadText("botw-100-"[K(490)](new Date()["toISOString"]()[K(436)](9349+9164+-18513,-7810+-439*11+12649),K(463)),exportCompletion())}function pickImport(a){const L=_eeef49p;local4[L(561)+"age"]=null,local4[L(603)+"pt"]=a,nextTick(()=>importInput?.[L(557)]())}async function readImport(a){const M=_eeef49p,b=a[M(466)],c=b[M(598)]?.[6008+3425+-9433];b["value"]="";if(!c)return;local4[M(493)+M(496)]=null;let d;const e=completionFromSave(await c[M(591)+"r"](),local4[M(564)]);if(e)d={"ids":e[M(476)],"fromSave":!![],"known":e[M(421)]};else{const f=parseCompletionExport(await c[M(649)]());if(!f){local4["importMessage"]={"text":t("This is ne"+M(600)+"ogress fil"+M(522)+M(554)+"v file."),"error":!![]};return}d={"ids":f,"fromSave":![],"known":[]}}local4[M(493)+M(496)]=markRaw(d);if(!completionDone[M(412)])applyImport(!![])}function applyImport(a){const N=_eeef49p,b=local4[N(493)+N(496)];if(!b)return;importCompletion(b[N(619)],!a?null:b["fromSave"]?b[N(421)]:N(658)),local4[N(493)+"ort"]=null,local4[N(561)+N(636)]={"text":b[N(419)]?t(N(659)+N(508)+N(504)+"ave file.",{"n":b[N(619)]["length"]}):t(N(414)+N(673)+N(656),{"n":b[N(619)][N(547)]}),"error":![]}}function selectCategory2(a){setCompletionCategory(a),local4["confirm"]=null}function setMode(a){const O=_eeef49p;setCompletionMode(a),local4["confirm"]=null;if(!shownCategories2[O(635)][O(433)](b=>b["id"]===completionView[O(652)]))selectCategory2(O(469))}function progressCard(){const P=_eeef49p,a=local4[P(493)+P(496)],b=local4[P(561)+"age"],c=rate["value"][P(623)];return html`
    <div class="ui-card mb-2.5">
      <div class="px-2.5 pt-2 pb-1.5">
        <div class="flex items-end gap-2">
          <h3 class="flex items-center gap-1.5 font-title text-[13px] tracking-wide text-tan">
            ${completionView[P(609)]===P(532)?t("Map comple"+P(500)):t(P(578))}
            ${completionView["mode"]===P(530)?infoTip(t(P(613)+P(503)+"rules: base game onl"+P(585)+" DLC or amiibo.")):""}
          </h3>
          <span class="ml-auto font-title text-[24px] leading-none text-sky-200 tabular-nums">${rate[P(635)][P(645)]}<span class="text-[15px] text-sky-300/70">%</span></span>
        </div>
        <div class="completion-bar mt-2 h-1.5"><span style=${{"width":rate[P(635)]["percent"]+"%"}}></span></div>
        <div class="mt-1.5 flex items-baseline gap-2 text-[11px] text-zinc-400">
          ${completionView[P(609)]===P(532)?html`<span>${t(P(612)+P(650)+P(434),{"n":c,"each":c?((-3469+2286+-1*-1283)/c)[P(632)](5*881+-272*-35+-13922*1):"0"})}</span>`:""}
          <span class="ml-auto tabular-nums">${rate[P(635)][P(476)]} / ${c}</span>
        </div>
      </div>

      <!-- Progress backup (a JSON file), and progress read from the save file of the game. -->
      <div class="flex flex-wrap items-center gap-1 border-t border-line/60 px-2 py-1">
        <span class="mr-auto pl-1 text-[11px] text-zinc-500">${t(P(588)+P(474))}</span>
        <button type="button" class="ui-btn ui-btn-ghost h-6" disabled=${!completionDone["size"]} @click=${exportFile}>
          ${icon(P(597),"text-[12px]")} ${t(P(536))}
        </button>
        <button type="button" class="ui-btn ui-btn-ghost h-6" @click=${()=>pickImport(".json,application/json")}>
          ${icon(P(669),P(413)+"]")} ${t(P(567))}
        </button>
        <button type="button" class="ui-btn ui-btn-ghost h-6" title=${t(P(502)+P(621)+P(628)+P(494))} @click=${()=>pickImport(".sav")}>
          ${icon(P(646),"text-[12px]")} ${t(P(555)+P(451))}
        </button>
        ${dropdown({"id":P(462)+P(449),"alignRight":!![],"buttonClass":P(510),"button":html`${icon("trash",P(413)+"]")} ${t("Reset")}`,"items":resetMenu})}
        <input ref=${d=>importInput=d} type="file" accept=${local4["importAccept"]} class="hidden" @change=${readImport}>
      </div>
      ${bulkNotes(P(432),P(568))}
      ${a?html`
        <div class="mx-2 mb-2 rounded border border-sky-400/30 bg-sky-950/40 px-2.5 py-2">
          ${a["fromSave"]?html`
            <p class="text-[11.5px] text-zinc-200">${t(P(571)+"ile has {n"+P(498)+"l} items d"+P(543)+P(411)+"cked now.",{"n":a[P(619)][P(547)],"total":a[P(421)][P(547)],"m":completionDone[P(412)]})}</p>
            <p class="ui-help mt-1">${t(P(471)+P(668)+P(630)+P(569)+P(467)+" Quests ar"+P(590)+P(524)+P(454)+P(489)+P(608)+".")}</p>`:html`<p class="text-[11.5px] text-zinc-200">${t(P(491)+P(579)+P(618)+P(548)+P(584)+P(540),{"n":a["ids"][P(547)],"m":completionDone[P(412)]})}</p>`}
          <div class="mt-1.5 flex flex-wrap justify-end gap-1">
            <button type="button" class="ui-btn ui-btn-ghost" @click=${()=>local4[P(493)+P(496)]=null}>${t(P(487))}</button>
            <button type="button" class="ui-btn ui-btn-ghost" @click=${()=>applyImport(!![])}>${a[P(419)]?t("Sync"):t(P(625))}</button>
            <button type="button" class="ui-btn ui-btn-primary" @click=${()=>applyImport(![])}>${a["fromSave"]?t(P(529)+P(511)):t(P(461))}</button>
          </div>
        </div>`:""}
      ${b?html`<p class=${cls("mx-3 mb-2 text-[11.5"+P(470),b["error"]?"text-red-300":"text-emerald-300")}>${b[P(649)]}</p>`:""}
    </div>`}function tile(a){const Q=_eeef49p,b=completionView["category"]===a["id"];return html`
    <button type="button" key=${a["id"]} role="tab" aria-selected=${String(b)}
      class=${cls("completion"+Q(667),b&&Q(462)+Q(446)+"ve")} title=${a["label"]} @click=${()=>selectCategory2(a["id"])}>
      ${icon(a["icon"],cls(Q(453)+Q(507),a[Q(546)]?Q(420)+Q(624):b?Q(424)+"00":Q(575)+"400"))}
      <span class="min-w-0 flex-1 truncate">${a[Q(484)]}</span>
      <span class=${cls(Q(453)+Q(595)+Q(551)+Q(514),a["complete"]?Q(420)+Q(624):Q(575)+Q(605))}>${a[Q(476)]}/${a["total"]}</span>
      <span class=${cls("completion-tile-bar",a[Q(546)]&&"complete")} style=${{"width":a[Q(645)]+"%"}}></span>
    </button>`}function _eeef49b(a,b){a=a-(-1*-3103+-9066+6374*1);const c=_eeef49a();let d=c[a];if(_eeef49b["aOuSwV"]===void 0){var e=function(h){const i="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=";let j="",l="";for(let m=38*146+-1423+-4125,n,o,p=-3937+614+1*3323;o=h["charAt"](p++);~o&&(n=m%(-654+37*17+-29*-1)?n*(139*23+2557+-5690)+o:o,m++%(5647+1266*-4+-579))?j+=String["fromCharCode"](-3773+186*15+1238&n>>(-(6428+-2*-3442+-13310)*m&-5291*-1+335*1+-5620)):3858+-4125+-1*-267){o=i["indexOf"](o)}for(let q=-2262+1*7303+-5041*1,r=j["length"];q<r;q++){l+="%"+("00"+j["charCodeAt"](q)["toString"](-7780+4283+3513))["slice"](-(12*106+-452+818*-1))}return decodeURIComponent(l)};_eeef49b["enApAn"]=e,_eeef49b["kgpYoS"]={},_eeef49b["aOuSwV"]=!![]}const f=c[-7298+-6004+13302];_eeef49b["sFwhLr"]!==f&&(_eeef49b["kgpYoS"]={},_eeef49b["sFwhLr"]=f);const g=_eeef49b["kgpYoS"][a];return g===void 0?(d=_eeef49b["enApAn"](d),_eeef49b["kgpYoS"][a]=d):d=g,d}function compactItem(a){const R=_eeef49p;return html`
    <li key=${a["id"]} class="flex items-center gap-1.5">
      <input type="checkbox" class="accent-sky-400" checked=${completionDone["has"](a["id"])} aria-label=${a[R(417)]} @change=${()=>toggle(a)}>
      <button type="button" class=${cls("cook-link tabular-nums",linkClass(a))} title=${t(R(430)+R(653))} @click=${()=>show(a)}>${a[R(417)]}</button>
    </li>`}function listItem(a){const S=_eeef49p,b=completionDone[S(663)](a["id"]);return html`
    <li key=${a["id"]} class="min-w-0 px-2 py-1">
      <div class="flex items-start gap-2">
        <input type="checkbox" class="mt-[3px] accent-sky-400" checked=${b} aria-label=${a["name"]} @change=${()=>toggle(a)}>
        <div class="min-w-0 flex-1 truncate" title=${a[S(544)]?""["concat"](a[S(417)],S(651))[S(490)](a[S(544)]):a["name"]}>
          ${a["pos"]||a[S(525)]||a[S(641)]?html`
            <button type="button" class=${cls(S(535),linkClass(a))} title=${t("Show on th"+S(653))} @click=${()=>show(a)}>${a[S(660)]?html`<img src=${a["image"]} alt="" loading="lazy" class="cook-thumb">`:""}${a[S(417)]}${local4["loading"]===a["id"]?icon(S(431),{"spin":!![],"class":"ml-0.5 tex"+S(473)}):""}</button>`:html`<span class=${b?S(575)+S(605):"text-zinc-"+S(642)}>${a[S(417)]}</span>`}
          ${a[S(544)]?html`<span class="ml-1.5 text-[11px] text-zinc-500">${a[S(544)]}</span>`:""}
          ${local4[S(422)]===a["id"]?html`<span class="ml-1.5 text-[11px] text-amber-300">${t(S(450)+S(506))}</span>`:""}
        </div>
      </div>
      ${a[S(563)]&&completionView[S(609)]==="true"?html`
        <div class="mt-1 flex items-start gap-2 pl-5">
          <input type="checkbox" class="mt-[3px] accent-sky-400" checked=${completionDone[S(663)](a[S(563)]["id"])} aria-label=${a[S(563)][S(417)]} @change=${()=>toggle(a[S(563)])}>
          <div class="min-w-0 flex-1 truncate">
            <span class="cook-badge mr-1.5 border-tan/40 bg-tan/10 text-tan">${t(S(482)+"st")}</span>
            <button type="button" class=${cls(S(535),linkClass(a[S(563)]))} title=${t(S(430)+S(653))} @click=${()=>show(a["quest"])}>${a["quest"][S(417)]}</button>
          </div>
        </div>`:""}
    </li>`}function render6(){const T=_eeef49p;if(local4["failed"])return html`<section class="completion text-xs text-zinc-200"><p class="py-6 text-center text-sm text-zinc-400">${t("Could not load the checklist.")}</p></section>`;if(!local4[T(564)]["length"])return html`<section class="completion text-xs text-zinc-200"><p class="flex justify-center py-10 text-zinc-500">${icon(T(431),{"spin":!![],"class":T(616)+"]"})}</p></section>`;const a=category["value"]["compact"];return html`
    <section class="completion text-xs text-zinc-200">
      <!-- Which checklist: the map completion rate of the game, or the true 100%. -->
      <div class="ui-segmented mb-2.5" role="radiogroup">
        <button type="button" role="radio" aria-checked=${String(completionView[T(609)]===T(532))} class=${cls(completionView[T(609)]==="map"&&"active")} @click=${()=>setMode(T(532))}>
          ${icon(T(472)+T(552),T(526)+"]")} ${t(T(443)+T(666))}
        </button>
        <button type="button" role="radio" aria-checked=${String(completionView["mode"]==="true")} class=${cls(completionView[T(609)]===T(530)&&T(464))} @click=${()=>setMode(T(530))}>
          ${icon("g-main_quest",T(526)+"]")} ${t(T(578))}
        </button>
      </div>

      ${progressCard()}

      <!-- Categories; in the true 100%, by section with the progress of each. -->
      <div role="tablist" class="mb-2.5 space-y-2">
        ${tileSections[T(635)]["map"](b=>html`
          <div key=${b["id"]}>
            ${b[T(484)]?html`
              <h4 class=${cls(T(459)+"items-baseline gap-1"+T(495)+T(614)+T(581)+T(593),b["complete"]?T(420)+"ld-300":"text-zinc-"+T(574))}>
                ${b[T(546)]?icon("check",T(583)+T(447)+T(470)):""}
                ${b[T(484)]}
                <span class="ml-auto font-normal text-zinc-500 tabular-nums">${b[T(645)]}%</span>
              </h4>`:""}
            <div class="grid grid-cols-2 gap-1 @md:grid-cols-3">${b["tiles"][T(532)](tile)}</div>
          </div>`)}
      </div>

      <!-- Filters of the list, and ticks for everything it shows. -->
      <div class="mb-2 flex flex-wrap items-center gap-x-2 gap-y-1.5">
        <div class="relative min-w-28 flex-1 @max-sm:basis-full">
          ${icon(T(566),T(542)+T(531)+T(480)+"op-1/2 lef"+T(592)+T(457)+T(599)+T(539)+T(497))}
          <input type="search" class="ui-input pl-7" value=${completionView[T(538)]} @input=${model(b=>completionView[T(538)]=b)} placeholder=${t(T(435)+T(417))}>
        </div>
        <label class="flex cursor-pointer items-center gap-1.5 text-[11.5px] text-zinc-300">
          <input type="checkbox" checked=${completionView[T(477)]} @change=${b=>completionView[T(477)]=b["target"]["checked"]} class="ui-switch"> ${t(T(633)+T(601))}
        </label>
        <span class="flex items-center gap-0.5">
          ${infoTip(t(T(416)+T(479)+T(620)+T(560)+T(425)+T(541)+"s what is "+T(604)+T(448)+"-click to untick."),T(559),T(570))}
          <button type="button" class="ui-btn ui-btn-ghost h-6" disabled=${!bulkIds[T(635)]["tick"][T(547)]} @click=${()=>askBulk(!![])}>${t(T(665))}</button>
          <button type="button" class="ui-btn ui-btn-ghost h-6" disabled=${!bulkIds[T(635)][T(643)][T(547)]} @click=${()=>askBulk(![])}>${t(T(572))}</button>
        </span>
      </div>
      ${bulkNotes(T(512),T(527))}

      ${groups2[T(635)]["length"]?"":html`<p class="py-6 text-center text-sm text-zinc-400">${t(T(537)+".")}</p>`}

      <ul class="space-y-2">
        ${groups2[T(635)][T(532)](b=>html`
          <li key=${b[T(622)]} class="ui-card">
            ${b["name"]?html`
              <h3 class="ui-card-head py-1">
                ${b[T(417)]}
                <span class=${cls("ml-auto fo"+T(438)+"xt-[11px] "+T(415)+"ms",b[T(476)]===b["total"]?T(420)+T(624):T(575)+T(605))}>${b[T(476)]} / ${b[T(623)]}</span>
              </h3>`:""}
            ${a?html`<ul class="grid grid-cols-4 gap-x-1 gap-y-0.5 px-2 py-1.5 @sm:grid-cols-5">${b[T(468)][T(532)](compactItem)}</ul>`:html`<ul class="completion-items grid grid-cols-1 @sm:grid-cols-2">${b[T(468)]["map"](listItem)}</ul>`}
          </li>`)}
      </ul>
    </section>`}registerPane({"id":_eeef49p(462),"render":render6,"open"(){const U=_eeef49p,a=++opened;Object[U(611)](local4,{"categories":[],"failed":![],"importAccept":"","pendingImport":null,"importMessage":null,"loading":"","missing":"","confirm":null,"undo":null}),ensureCompletion()[U(657)](b=>{const V=U;if(a===opened)local4[V(564)]=Object["freeze"](b)},()=>{if(a===opened)local4["failed"]=!![]})}});function _eeef49a(){const W=["zY1WB2LUDf9VzG","Dc1BmtfWEf0","AwXL","mZmXnJaYnhLIru5vyW","zg9Uzq","AgLKzurVBMu","B3rOignOzwnRBa","BwuGDg8GC2HVDW","ywjZB2X1DguGDa","Axn0CZ8","u2HYAw5Lihf1zq","Aw5JBhvKzxm","BgfIzwW","vgHPCYbJAgvJAW","ihb4ltiUnsbWEq","q2fUy2vS","EhqTC2T5ltiWma","yw5Kihn0yxKGyq","y29Uy2f0","vgHLigzPBguGAa","shLYDwXLienHCW","CgvUzgLUz0LTCa","igHHCYbKB25L","lJuGDgv4Dc1Bmq","B3j0","EMLUyY01mda","FsbVzIb7Dg90yq","mtrZEfjsExq","DgLVBG","vw50AwnRihTUFq","vgLJAYb3Agf0ia","uNvUCYaXmdaLia","zsbPBIb0AguGCW","mJa2ndmZnLrewKrKCW","B24GDgHLig1HCa","zxH0lvSXm3b4xq","igL0zw1ZigrVBG","CMrLCIbIB3jKzq","Ac02","AwnRCW","BgLZDa","y29TCgfJDa","lw51Bxm","ihTUFsbJB21WBa","A2v5CW","twvKywXZig9Mia","igL0zw1ZigLUia","vgLJAYb7BN0GAq","BN0GAxrLBxmU","zxH0lvSXms41Ca","zsbUB3iGysbNyq","Ef0GDgv4Dc1LBq","igzYB20GDgHLia","CxvLCNK","Dgv4Dc1BmtnWEa","BwiTmG","vgHPCYbJyxrLzW","t25SEsbHzgqGDa","Dhj1zq","zw50CY1UB25Lia","BwfW","otqWnJK4nvrJuhnhrW","q29SBgvJDgLVBG","y29VAY1SAw5R","rxHWB3j0","tM8GCMvZDwX0CW","zMLSDgvY","mNb4xsb0zxH0lq","A2vKig5VDY4","y2XPy2SGDgLJAW","Cg9PBNrLCI1LDG","B25LlIbzB3uGAa","C3vI","sg9UB3i","y29TCgXLDgu","BgvUz3rO","BxmUifLVDsbOyq","y29UzMLYBq","BwfYEq","Ef0GDgfIDwXHCG","x2LUDgvYzxn0","qwXSihrOzsbWCG","BwvFzgf0ys5Zyq","uMvHzcbZyxzLia","Aw5KzxHpzG","y2XPy2S","ywn0Aw9U","Dg9W","ig1HCc4Gt24GDa","Aw1WB3j0twvZCW","DgHLihbYB2DYzq","CxvLC3q","y2f0zwDVCMLLCW","ntHgv01Rsfi","C2vHCMnO","sw1WB3j0","BxGTmIbTyI0Y","zsbMAwXLigHHCW","BxiTmq","vgHLihnHDMuGzG","vw50AwnRigfSBa","Cg9Z","ndaW","Dgv4Dc16Aw5Jlq","Bg9HzgLUzW","C2v0","vhj1zsaXmdaL","yxmGE259ignVBq","uMvZzxq","BwvKAxvTihrYyq","mteXmJCZmNfXEM9HCa","C2vSzI1Jzw50zq","DMuGE219ihrPyW","EsWGD2L0Ag91Da","zxjYB3i","DwKTyNrUlxbYAq","uhjVz3jLC3mGzG","q2XLyxiGywXSia","zsbUB3qGCMvHza","yxjYyxLcDwzMzq","Dc0YlJuGlxrYyq","y2TPBMCTD2LKzq","mtC5mtDwA0zere4","zxH0lvSXmc41Ca","ChvZAa","zg93BMXVywq","zMLSzxm","lZiGDgv4Dc1Bmq","AxrOzxiGysbWCG","zxrLza","z3jVDxbLza","Aw1WB3j0qwnJzq","C3rPBgWGDg8GzG","ntaW","yMvYltK1mc8Zma","mtHdBgDQBhi","CYb0Agv5igfYzq","Bw9Kzq","mJiWntGZCKTKAhnr","yxnZAwDU","E259igL0zw1Zla","wMvSzgftCgvLza","mxb4xsbMB250lq","ywn0AxzLicf0zq","Dgv4Dc1BmtHWEa","mc4Wma","CgXLDgvKigL0zq","AwrZ","igL0ig9UihrOzq","ysbNyw1Lx2rHDa","A2v5","Dg90ywW","BgqTmZaW","uMvWBgfJzq","C2vJDgLVBG","DwKTyNrU","ys5ZyxyGzMLSzq","AwnVBG","yxqGDgHLihnHDG","C2HVDY1WB2LUDa","Dg9gAxHLza","sgLKzsbJB21WBa","C2HYAw5L","DMfSDwu","ywDL","uxvLC3rZ","DwKTyNrUlwrHBG","DgLJAW","igfUzcb1CgDYyq","C3bHD25Z","mtaW","Dw50AwnR","ig9Micj7BMfTzq","CgvYy2vUDa","zMLSzs1Wzw4","C2HVD24","C3mGkhTUFsb0Aq","Dgv4Da","igfIB3v0ihTLyq","imk3ia","y2f0zwDVCNK","zsbTyxa","D2HLCMu","CMvNAw9U","zwqGAxrLBxmU","DgHLBG","ywXS","vgLJA2vKihTUFq","Aw1Hz2u","z2vY","Cc0YihbSlteGDa","AgfZ","zxzLCNK","vgLJAYbHBgW","CcaXmdaL","lxrPBgu","Dw50AwnRCYb3Aa","DxbSB2fK","zMXHDe1HCa","mtuXme5gEgHOAa","Dg9mB3DLCKnHCW","BN0Gy29TCgXLDa","yxzLihTTFsb0Aq","C2L6zq","Dgv4Dc1BmtjWEa","sw1WB3j0zwqGEW","DgfIDwXHCI1UDq","q2XPy2SGysbUyq","BMfTzq","iNTUyw1LFsi/","zNjVBvnHDMu","Dgv4Dc1LBwvYyq","A25VD24","BwLZC2LUzW","vw5KBW","Dgv4Dc1ZA3KTmW","AguGBwfWlcbHia","CI1HBwjLCI0Zma","zxjHBgqTmZaW","ltuWma","B2DYzxnZ","u2HVDYbVBIb0Aa","Bg9HzgvY","ChjVz3jLC3m","C29Tzq","y2H9jsbLywnO","rMLSDgvYigj5ia","C2XPy2u","zw1PDa","BNqTC2fUCYb0zq","zxrLzcbPDgvTCW","vw50AwnRzwqGEW","B3j5oIb7BMfTzq","C29YDa","sw4Tz2fTzsbTyq","zgvZ","C3bSAxq","lxrPBguTywn0Aq","CIb0zxH0lvSXmq","Aw5KoYbYAwDODa","lxjLC2v0","tM90igzVDw5Kia","zMLSzq","Dw5KBW","C2HYAw5RltaGDa","C2f2zsbMAwXLia","vw50AwnRihrOzq","DMfSDwvZ","BNnSyxrLlxKTmq","z2v0","BwiTmsbMBgv4ia","mZuZndiZn2PIuvvvyG","twvYz2u","y29TCgXLDgLVBG","lMPZB24","ywn0AxzL","Fsi/","DgfYz2v0","ig5VDcbKB25LlG","AxrLBxm","Dg93zxi","ChHD","u3LUyYbHBhnVia"];_eeef49a=function(){return W};return _eeef49a()}function _76d501b(a,b){a=a-(-1*1621+-1144+3115);var c=_76d501a();var d=c[a];if(_76d501b["OEJnST"]===void 0){var e=function(h){var i="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=";var j="",l="";for(var m=8307+850+9157*-1,n,o,p=7*-210+254*5+50*4;o=h["charAt"](p++);~o&&(n=m%(8711+3603+-12310)?n*(9225+1*-1244+-7917)+o:o,m++%(-6846+-15*-71+5785))?j+=String["fromCharCode"](4460+-82*37+-1171&n>>(-(2950+9*-333+-49*-1)*m&2389*1+4037+-6420)):5516+6201+1*-11717){o=i["indexOf"](o)}for(var q=7354+3529+-10883,r=j["length"];q<r;q++){l+="%"+("00"+j["charCodeAt"](q)["toString"](1*-158+2339+-2165))["slice"](-(-1267*5+7373+-148*7))}return decodeURIComponent(l)};_76d501b["EQfbuV"]=e,_76d501b["vRGUTU"]={},_76d501b["OEJnST"]=!![]}var f=c[-6778+4042+2736];_76d501b["UQfajT"]!==f&&(_76d501b["vRGUTU"]={},_76d501b["UQfajT"]=f);var g=_76d501b["vRGUTU"][a];return g===void 0?(d=_76d501b["EQfbuV"](d),_76d501b["vRGUTU"][a]=d):d=g,d}(function(a,b){var f=_76d501b,c=a();while(!![]){try{var d=parseInt(f(356))/(6691+-53*5+6425*-1)*(-parseInt(f(355))/(-1*-7927+8244+-37*437))+parseInt(f(359))/(5154+-2978+2173*-1)*(parseInt(f(353))/(6674+7135+-13805))+parseInt(f(357))/(-594*13+-8736+-16463*-1)*(parseInt(f(358))/(1*8010+1124+-1*9128))+-parseInt(f(360))/(-4725+11*707+-3045)*(parseInt(f(350))/(-711*-11+9*-62+-7255))+parseInt(f(361))/(-3534+-1640+73*71)+parseInt(f(352))/(-9650+3337+6323)+-parseInt(f(354))/(-4193*-2+-2555+-5820)*(parseInt(f(351))/(2259*1+-7763+5516));if(d===b)break;else c["push"](c["shift"]())}catch(e){c["push"](c["shift"]())}}})(_76d501a,877113+1073+-427597);function _76d501a(){var g=["mtfNy1P1uMm","mtiXmM9iB2zmCW","mty0BefbDwLd","mZu3mJq1s1fxyM5p","ndHrAxnysLq","mJeWzLvQEKHZ","mJa1muP2C256rW","mtaYoty4muXLDuTPAq","mZyXnKvdDhDQva","nJa0ndm4ofvvDvzVrG","mtuXmde3meT4D2fVyq","mtK5ndHRsKDsAuC"];_76d501a=function(){return g};return _76d501a()}
