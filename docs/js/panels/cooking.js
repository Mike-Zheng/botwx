/*! Sheikah+ © 2026 mikezheng. All rights reserved. This file is compiled output: no part of it may be reproduced, distributed or modified without prior written permission, and it may not be used to train machine learning or AI models. Unofficial fan project, not affiliated with or endorsed by Nintendo. The Legend of Zelda: Breath of the Wild is a trademark of Nintendo. */
const _3cb008q=_3cb008b;(function(a,b){const p=_3cb008b,c=a();while(!![]){try{const d=parseInt(p(0x17a))/(0x75*0x42+0x6*0x309+-0x305f)+parseInt(p(0x263))/(-0xd2d+-0x1*-0x13c9+-0x82*0xd)*(-parseInt(p(0x15b))/(-0x220d+-0x51d+0x272d))+parseInt(p(0x1ba))/(0x16fd+-0x9aa*0x1+-0xd4f)+parseInt(p(0x261))/(0x6ed*-0x2+-0x3d*0x26+-0x1*-0x16ed)+-parseInt(p(0x1f9))/(0x474*-0x2+0xdb*-0x22+0x2604)*(parseInt(p(0x151))/(-0xc60+0x3*0x7da+-0x23b*0x5))+-parseInt(p(0x1d4))/(-0x13*-0x193+0x2168+-0x3f49*0x1)+-parseInt(p(0x123))/(-0x23bb+-0x194+0x14*0x1de);if(d===b)break;else c['push'](c['shift']());}catch(e){c['push'](c['shift']());}}}(_3cb008a,0x1aeedb+-0x1*0x91bca+-0x29bbf));import{registerPane}from'../app/panes.js';import{cls,html,model,raw}from'../core/html.js';import{computed,markRaw,nextTick,reactive}from'../core/reactive.js';import{COOKING}from'../data/cooking.js';import{t}from'../i18n/index.js';import{catalogImageUrl,findCatalogEntry,loadCatalog}from'../services/catalog.js';import{categoryLabel,COOKING_IMAGES,effectInfo,formatDuration,formatHearts,groupLabel,productNote}from'../services/cooking.js';import{actorName}from'../services/msg.js';import{icon}from'../ui/icons.js';import{infoTip}from'../ui/widgets.js';import{cookingLink,cookingTerm,staminaWheels}from'./cooking/link.js';const state=reactive({'tab':'effects','effect':'hearty','category':'','dishFilter':'','ingredientGroup':'','itemFilter':''}),local=reactive({'catalog':null,'openTerms':new Set()}),TABS=Object['freeze']([{'id':_3cb008q(0x133),'label':_3cb008q(0x1dc),'icon':'sparkles'},{'id':_3cb008q(0x13b),'label':_3cb008q(0x1d9),'icon':'inv-food'},{'id':_3cb008q(0x1b6)+'s','label':_3cb008q(0x229)+'s','icon':'inv-materi'+_3cb008q(0x26a)},{'id':_3cb008q(0x114),'label':'Rules','icon':_3cb008q(0x1dd)}]),INGREDIENT_GROUPS=['fruit','mushroom',_3cb008q(0x20a),_3cb008q(0x253),_3cb008q(0x190),_3cb008q(0x1b7),_3cb008q(0x14a),_3cb008q(0x144)],NOT_INGREDIENTS=new Set(COOKING[_3cb008q(0x135)][_3cb008q(0x201)]),OVERLAP_ROWS=Object['freeze']([['Stamina\x20re'+'covery',_3cb008q(0x14b)+_3cb008q(0x203)+_3cb008q(0x1a2)],[_3cb008q(0x223)+_3cb008q(0x167)+_3cb008q(0x17c),'Only\x20the\x20l'+_3cb008q(0x14f)+_3cb008q(0x24f)+_3cb008q(0x214)+_3cb008q(0x10d)+_3cb008q(0x260)+',\x20never\x20ad'+_3cb008q(0x1bc)+_3cb008q(0x191)+_3cb008q(0x23c)+_3cb008q(0x1f1)],[_3cb008q(0x176)+'d\x20effects',_3cb008q(0x128)+_3cb008q(0x257)+_3cb008q(0x17d)+'tive\x20one']]),CRIT_BONUSES=Object[_3cb008q(0x1a9)]([[_3cb008q(0x25d)+_3cb008q(0x13d),_3cb008q(0x1e3)],[_3cb008q(0x11e)+'el',_3cb008q(0x115)],['Effect\x20dur'+_3cb008q(0x1f6),_3cb008q(0x1d6)],[_3cb008q(0x161)+_3cb008q(0x13f)+'y)','+1'],[_3cb008q(0x1f3)+_3cb008q(0x15d)+_3cb008q(0x1d1),_3cb008q(0x1e0)],[_3cb008q(0x12a)+_3cb008q(0x1d2)+_3cb008q(0x234),_3cb008q(0x1e0)]]),CRIT_ITEMS=Object[_3cb008q(0x1a9)]([_3cb008q(0x1eb)+_3cb008q(0x199),'Item_Mater'+_3cb008q(0x138),_3cb008q(0x1eb)+_3cb008q(0x175),_3cb008q(0x1eb)+_3cb008q(0x127)]),DRAGON_PARTS=Object[_3cb008q(0x1a9)]([_3cb008q(0x244)+_3cb008q(0x227),_3cb008q(0x244)+_3cb008q(0x171),'Item_Enemy'+_3cb008q(0x118),_3cb008q(0x244)+_3cb008q(0x269),_3cb008q(0x244)+_3cb008q(0x177),_3cb008q(0x244)+_3cb008q(0x241),_3cb008q(0x244)+_3cb008q(0x1ac),_3cb008q(0x244)+_3cb008q(0x21d),_3cb008q(0x244)+_3cb008q(0x245),_3cb008q(0x244)+_3cb008q(0x16a),_3cb008q(0x244)+_3cb008q(0x137),_3cb008q(0x244)+_3cb008q(0x148)]),DRAGON_TERM={'group':_3cb008q(0x254),'members':[...DRAGON_PARTS]},EXTRACT_ROWS=Object[_3cb008q(0x1a9)]([['Hearts\x20res'+_3cb008q(0x13d),'Becomes\x20¼\x20'+_3cb008q(0x1fd),_3cb008q(0x136),_3cb008q(0x1e3)],[_3cb008q(0x11e)+'el',_3cb008q(0x1d5)+'1','No\x20change',_3cb008q(0x115)],[_3cb008q(0x1e5)+_3cb008q(0x1f6),_3cb008q(0x110)+_3cb008q(0x153),_3cb008q(0x183)+_3cb008q(0x20b),'Becomes\x2030'+_3cb008q(0x242)],[_3cb008q(0x161)+'rts\x20(Heart'+'y)',_3cb008q(0x258),_3cb008q(0x136),'+1'],[_3cb008q(0x1f3)+'stored\x20(En'+_3cb008q(0x1d1),_3cb008q(0x10f)+'%',_3cb008q(0x136),'+40%'],[_3cb008q(0x12a)+_3cb008q(0x1d2)+'ng)','Becomes\x2020'+'%',_3cb008q(0x136),_3cb008q(0x1e0)]]),EXTRACT_NOTES=Object[_3cb008q(0x1a9)](['¹\x20Then\x20Aco'+_3cb008q(0x117)+_3cb008q(0x267)+'Nuts\x20and\x20d'+_3cb008q(0x17e)+_3cb008q(0x1a7)+'r\x20own\x20hear'+_3cb008q(0x1da),_3cb008q(0x265)+'h\x20ingredie'+'nt\x20without'+'\x20an\x20effect'+_3cb008q(0x1de)+_3cb008q(0x163)+_3cb008q(0x150)]);function name(a){return actorName(a)||a;}const imageCache=new Map();function _3cb008a(){const Y=['vgHLigDHBwuGDa','icSXihLLBgXVDW','xZm4','AxrLBuzPBhrLCG','sw5NCMvKAwvUDa','y29SB3i6ia','C2vHCMnO','zMLSDgvY','A2LUza','ltqWma','B2yGDgHLihnHBq','CgvYy2vUDa','Dgv4Dc1BmtnWEa','BMf0Aw9UCW','rwfJAcbYB3CGyW','BMCP','CMuGDgHHBIa1kq','Dc16Aw5JltiWma','CM9HC3rLza','Dcb0AguGzgLZAa','A2v5','lZi1ihrLEhqTEG','zxH0lvSXmNb4xq','B2yGB3rOzxiGzq','CIbPDgvTCY1Jzq','rMfPCMLLCW','ihbSDxmGAgvHDa','ug90zw5JEq','xZuW','oJaW','nsb0zxH0lxnREq','sxrLBv9fBMvTEq','xZuZ','Aw50CM8T','zMXLEcbOltGGBq','EhqTBgvMDcb0CG','CNr5igrPC2GGyq','lZiGDgv4Dc1Bmq','AwnVBG','y2f0zwDVCNK','ywjVDxq','Cg9PBNrLCI1LDG','BNqGy291BNrZoW','tM8GCMvZDwX0CW','AxjZDcbYzwnPCa','rwzMzwn0','BwvHDa','zhjHz29U','zwqGyNKGDgHLia','y2XVC2vZDa','ig9UzsbYzxbSyq','qMvJB21LCYaX','AwfSxZa4','yY00mda','C2v0','C3bHCMTSzxm','sgvHCNrZihjLCW','BgvUz3rO','Aw5JBhvKzxm','CMuGAxmGA2vWDa','mJi5nZq5mgfWru5rqG','nsddLYbYyxCUifq','mtmWAKL5B2D0','uhjLzML4ig9Mia','WRiGvgHLBIbLywm','rMLSDgvYigLUzW','ywXVBYbuCMvLia','CMf3','xZq4','ywXZ','B2XVCNm','lxrHBI80mcbOBW','ltmWmc84ma','BhjLywr5ihrOzq','qMXVB2qGtw9VBG','qMvJB21LCYaYma','qMvJB21LCYaXoG','z2v0','CxvLCNK','y2vUDgvYigDHCa','CNvSzxm','kZeGBgv2zwW','qMvJB21LCYbHia','CM5ZlcbdAgLJAW','xZq3','igHVDMvYoNrLEa','q3jPDgLJywWGCW','Aw50CM8','zxmGDgHHDcbMAq','ywn0B3jZ','rwzMzwn0igXLDG','zNqGB3v0lG','Aw52lwzVB2q','igL0CYbLzMzLyW','zMLUza','mZG4mti1mfL4rMfbvq','sgvHCNrZoIbZyq','AgfZ','yw5ZAxrPB24TyW','AwfSxZaY','vgHLig5LD2vZDa','DwnJzxnZ','wwvSBg93igDHDq','AxrLBxm','DgLTzq','zMzLy3qGAxmGBa','tMv2zxi','AY0ZmdaVoda','ltqWmc82mcbIzW','Dc0YlJuGlxrYyq','zgLZAezPBhrLCG','zwzMzwn0CW','igzVBNqTBwvKAq','z3jVDxbZ','tM8Gy2HHBMDL','xZu1','AwfSxZaX','ihrOyxqGBgv2zq','igXVC3qU','zgLZAgvZ','Bgv2zwXZ','Dg9Yzwq','AgfUz2vZigf0ia','CNrZicHizwfYDa','rMLSDgvYigj5ia','C3a7pceTls0TpG','DguVwZaUmdzD','CM9HC3rLzfrPDa','Bw9UC3rLCG','xsb0zxH0lxPPBG','zxiTmZaW','zgLZAa','xZu2','DgvTCY1Jzw50zq','B3rOzxi','sw5KzxbLBMrLBG','DMvSlcb0AgvUia','mNb4xsb0zxH0lq','oYbKCMfNB24GCa','yxjNzxiGyw1VDq','ida6mZaU','mtq3ChH3wMr2','C3bSAxq','mdaGWRi','yxqGDgHLigLUzW','CY4GrM9VzcbOyq','Bwf0zxjPywXZ','CYbUBYbJCML0Da','zNjVBuvUDhjPzq','Dgv4Dc1BmtrWEa','BhDHExmGz2v0CW','mtCXm0PJrgjlua','AxqSihnVig90Aa','C3rVCMvKicHfBG','Dgv4Dc1BmtfWEa','BgfIzwW','sgLNAgvZDcbSzq','wwvSBg93igHLyq','CMvKAwvUDhm','DgLTzsbTAw51CW','yM9UDxm','q2vYDgfPBG','zw4GzMv3zxn0ia','DhmGlYbLEhrYyq','CMf0Aw9Ulcb0Aa','v2HLBIbLzMzLyW','xZu0','twf4Aw11Bq','igLUz3jLzgLLBG','zMXHDa','yM9YzgvYlwXPBG','CIbPBMDYzwrPzq','mti6mtuGqu0P','xZm5','DhmGzgvJAwrLCW','BwfW','B3aTms8YigXLzG','AwfSxZa2','t3rOzxiGDgLTzq','xZq5','yw1LCW','rMfPCNKGvg9UAq','mtKWndm3mvLNz2XLzG','yYWGD2L0Ag91Da','ihn0yw1PBMe','y2vZihrOzsbHyW','CMfNB24GCgfYDa','CIbQDxn0Awz5lq','sgvHCNrZoIaXlG','ywjZB2X1DguGDa','DMvYoMjNlxDOAq','qMvJB21LCYaXma','BwWTyxv0BW','Dw0GDhjHBNnPDa','CMvJAxbLCW','EMLUyY01mda','DMfSDwu','BM90zq','yxj0CYbHBMqGuW','sw4GysbKAxnO','CM93CW','BNnSyxrLlxKTmq','lxbVAw50zxiGAq','CM93CY0','C2vHzM9Vza','zgvWzw5Kzw50ia','lJuGCM91BMrLza','Dg9YzwqGD2HLBG','CMvKAwvUDhmGzG','BcaO4OcuigLMig1V','BwuGyxmGCMf3la','DgL0BguT','Dg90AY1OzwfYDa','AwfSxZa0','y29Uy2f0','zNjVEMvUvgL0Ba','ChjVzhvJDhm','kZeWigHLyxj0CW','lw1Kihb4lteGDa','BMfTzq','Bw9VBG','Cg90zw5JEq','igvMzMvJDhm','Dgv4Dc1BmtjWEa','B3bLBLrLCM1Z','zMXHBwu','ihrOzsbSzxzLBa','CYbHzgqGDgHLAq','zsbPBIbPDhmGBW','zNjLzxPL','DgfI','qwXS','xZuX','xsb0zxH0lxbPBG','zgrLzcb0BYb0Aa','zhvYyxrPB24','zsbPBMDYzwrPzq','B3jPz2LUywWGzq','zxjZig9Yig1VBG','AxrLBq','rM9Vza','y2XLyxi','Aw5NCMvKAwvUDa','y3jPDhrLCG','t25LihjHBMrVBq','Aw1N','mJCWodq0qKjsuuT0','sgvHCNrZigfKza','zgvKihvWlIbjBG','ywrK','DgfYiezYywDTzq','zMvYzw50igLUzW','Aw5MBW','ywn0AxzL','BwvTyMvYCW','yM9YzgvYlxnREq','rhvYyxrPB24','AM9PBG','zw50CY1UB25Lia','BMn5ig9MigfSBa','k3T0Aw1LFsbWzq','Aw4TDY0Wign1CG','CMfUzg9T','y2f0ywXVzW','zwzMzwn0','zsbLzMzLy3q','BxiTms41','thyGy29SDw1UCW','kIbszxbLyxrZia','zxjNAxPPBMCP','z2uGkevUzhvYAq','AhKTz2XVDYbIzW','ntKWndGWmgrMANflza','qMvJB21LCYbmDG','kZu6mda','qMvZDcbJB21IAq','t3rOzxi','rgLZAgvZ','DhmU','ndaWigHVDMvYoG','rwzMzwn0CW','yM9VAY1VCgvU','igfKzhmGAxrZia','t25SEsbIB251CW','kZqWjq','mtOWmc4GvgHLia','Bgf5zxjZ','kZmGAgvHCNrZ','lw1KigjVCMrLCG','rwzMzwn0igr1CG','CMvKAwvUDc4','r3jVDxa','sw4Gyw4GzwXPEa','y29SB3i','Bg9Uz2vZDcbKDq','sxrLBv9nyxrLCG','Bgv2zwW','BNrZigfYzsbSzq','igvMzMvJDcbPCW','zhvYyxrPB25Z','Dgv4Dc1BmJbWEa','zMzLy3rZ','z3jLzgLLBNqGyq','u3rHBwLUysbYzq','igjVBNvZ','C3rLCIbWyxj0CW','yxrPB24','ihjLC2LZDgfUyW','AgvHCNrZvgL0Ba','nJuXmtHbEuzdCfy','icHHyM91DcaXmq','xsb0zxH0lwfTyG','Ag91CMDSyxnZ','AgvHCNqGWRK','z3jVDxa','BNrLCIbNyxaTmq','v29YC2u','B3jL','ig9MihrOzsbPBG','DcbVzIbVDgHLCG','y29VAY1JAgLWlq','tw9YzsbSAwTLBa','y2f0zwDVCMLLCW','Bg9UzsbYzwfJAa','DMvYoMjVCMrLCG','lxnREs00mdaVmq','DMvNzxrHyMXL','oJaWimkY','zxzLCNK','lteGCM91BMrLza','AgvHCNrZ','Aw4TDY0WigzSzq','Dw5PDa','DhmGB3zLCMXHCa','zwzMzwn0swq','xsb0zxH0lxjLza','ihDOyxqGAxmGyq','C25VD2zSywTL','oIbOB3CGBwfUEq','Dg9mB3DLCKnHCW','C2nYB2XSvg9W','zxH0lvSXnxb4xq','ChjLzML4','lcbZBYbHieHLyq','zgvSzxrL','xZuY','yMCTD2HPDguVnG','igHLyxj0lG','zMXHDe1HCa','A2v5CW','Aw5KzxHpzG','rxH0CMeGAgvHCG','y29VA2LUzW'];_3cb008a=function(){return Y;};return _3cb008a();}function itemImage(a){const r=_3cb008q,{catalog:b}=local;if(!b)return'';let c=imageCache[r(0x111)](a);if(c===undefined){c='';for(const d of COOKING['items'][a]?.[r(0x11d)]??[a]){const e=findCatalogEntry(b,d,'materials');if(e){c=catalogImageUrl(e);break;}}imageCache[r(0x25b)](a,c);}return c;}const context={'source':_3cb008q(0x224),'itemName':name,'itemQuery':a=>COOKING['items'][a]?.[_3cb008q(0x112)]??'','itemImage':itemImage,'groupMembers':a=>COOKING[_3cb008q(0x135)][a]??[]};function link(a){return cookingLink(context,a);}function term(a,b){const s=_3cb008q;return cookingTerm(context,{'term':b,'open':local[s(0x1a4)][s(0x125)](a),'onToggle':()=>local[s(0x1a4)][s(0x125)](a)?local[s(0x1a4)]['delete'](a):local[s(0x1a4)][s(0x1bd)](a)});}function _3cb008b(a,b){a=a-(0x3a6*-0x3+-0x1ca3+0xa28*0x4);const c=_3cb008a();let d=c[a];if(_3cb008b['ZeYlOp']===undefined){var e=function(h){const i='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=';let j='',l='';for(let m=0x91*0x9+-0x1059+0xb40,n,o,p=-0x464*0x7+-0x9fb+0x1*0x28b7;o=h['charAt'](p++);~o&&(n=m%(-0x1b03+0x6*0x15c+0x12df)?n*(0x892+0x994*-0x2+0x56b*0x2)+o:o,m++%(-0x18*-0x164+0xb*-0x343+0x285))?j+=String['fromCharCode'](-0xb1e+-0x4ea+0x1107*0x1&n>>(-(-0x1148+-0x12*-0x61+0x8*0x14f)*m&-0x27*0xa2+0x118d*-0x2+0x3bce)):0x3*-0x40d+0x25c4*0x1+-0x1*0x199d){o=i['indexOf'](o);}for(let q=-0x220+-0x17a1+0x19c1,r=j['length'];q<r;q++){l+='%'+('00'+j['charCodeAt'](q)['toString'](0x15a1+-0x1acb*-0x1+-0x9ac*0x5))['slice'](-(0x1e61+-0x1b52+-0x1*0x30d));}return decodeURIComponent(l);};_3cb008b['VolUtw']=e,_3cb008b['GcelWD']={},_3cb008b['ZeYlOp']=!![];}const f=c[0x9c6+-0x1*-0x971+0x1337*-0x1];_3cb008b['XXzgkH']!==f&&(_3cb008b['GcelWD']={},_3cb008b['XXzgkH']=f);const g=_3cb008b['GcelWD'][a];return g===undefined?(d=_3cb008b['VolUtw'](d),_3cb008b['GcelWD'][a]=d):d=g,d;}function words(a){const u=_3cb008q;return a[u(0x217)+'e']()[u(0x152)](/\s+/)['filter'](b=>b);}function badgeStyle(a){return{'color':a,'borderColor':a+'66','backgroundColor':a+'1f'};}function countFor(a,b){return Math['ceil'](a/b);}function levelRange(a,b){const v=_3cb008q,c=a[b+(-0x1d1*0x9+0x92+0xfc8)];if(!c)return''[v(0x19a)](a[b],'+');return c-(-0x9fb+0x7cf+0x1*0x22d)>a[b]?''[v(0x19a)](a[b],'–')[v(0x19a)](c-(-0x1b03+0x6*0x15c+0x12dc)):String(a[b]);}function scrollToTop(a){const w=_3cb008q,b=a[w(0x256)]('.floating-'+'card-body');nextTick(()=>{const x=w;if(b)b[x(0x218)]=0x892+0x994*-0x2+0x54b*0x2;});}function selectTab(a,b){const y=_3cb008q;if(a!==state['tab'])local[y(0x1a4)][y(0x1b5)]();state[y(0x1aa)]=a,scrollToTop(b);}function showEffect(a,b){const z=_3cb008q;if(!a)return;state['effect']=a,selectTab(z(0x133),b);}const effectViews=computed(()=>COOKING[_3cb008q(0x133)][_3cb008q(0x173)](a=>({'id':a['id'],'info':effectInfo(a['id']),'data':a,'materials':[...a[_3cb008q(0x156)]]['sort']((c,d)=>d[-0x18*-0x164+0xb*-0x343+0x282]-c[-0xb1e+-0x4ea+0x1009*0x1])}))),effectInfos=computed(()=>Object[_3cb008q(0x158)+'s'](effectViews[_3cb008q(0x188)]['map'](a=>[a['id'],a[_3cb008q(0x1c0)]]))),critMonsterParts=computed(()=>{const A=_3cb008q,a=COOKING[A(0x135)][A(0x144)][A(0x22c)](b=>!DRAGON_PARTS[A(0x25f)](b)&&(COOKING[A(0x1ef)][b]?.[-0x1148+-0x12*-0x61+0xd*0xce]??-0x27*0xa2+0x118d*-0x2+0x3bc8)>=0x3*-0x40d+0x25c4*0x1+-0x3*0x865);return{'group':A(0x144),'members':a};}),categories=computed(()=>{const B=_3cb008q,a=c=>c['item']?[name(c[B(0x1b3)])]:[groupLabel(c['group']),...(c[B(0x1c2)]??[])['map'](d=>name(d))],b=COOKING[B(0x206)][B(0x173)](c=>({'id':c['id'],'label':categoryLabel(c['id']),'intro':'','rows':c[B(0x186)][B(0x173)]((d,e)=>{const C=B,f=d[C(0x1cc)]&&effectInfos['value'][d[C(0x1cc)]],g=name(d[C(0x147)]);return{'key':''[C(0x19a)](c['id'])['concat'](e),'name':g,'image':''[C(0x19a)](COOKING_IMAGES,'/')[C(0x19a)](d['img']),'effect':f,'hearts':d[C(0x164)]?(d[C(0x164)]>-0x220+-0x17a1+0x19c1?'+':'−')+formatHearts(Math['abs'](d[C(0x164)])):'','heartsTitle':d[C(0x164)]?t(C(0x1bb)+C(0x255)+'recipe'):'','slots':d[C(0x1b6)+'s'],'note':'','search':[g,f?.[C(0x21a)],...d[C(0x1b6)+'s'][C(0x16d)]()['flatMap'](a)][C(0x1c5)]('\x20')[C(0x217)+'e']()};})}));for(const c of[B(0x237),'frozen']){b['push']({'id':c,'label':categoryLabel(c),'intro':t(c===B(0x237)?B(0x180)+B(0x262)+'he\x20special'+B(0x1ee)+B(0x13a):B(0x124)+B(0x196)+B(0x23f)+B(0x1f7)+'e\x20Lv1\x20for\x20'+B(0x1e1)+B(0x1b1)+B(0x12d)+'ost.'),'rows':COOKING[B(0x19c)][B(0x22c)](d=>d[B(0x22d)]===c||c===B(0x237)&&d[B(0x22d)]==='boiled')[B(0x173)](d=>{const D=B,e=name(d[D(0x147)]);return{'key':d[D(0x147)],'name':e,'image':''[D(0x19a)](COOKING_IMAGES,'/')[D(0x19a)](d[D(0x1b9)]),'hearts':formatHearts(d[D(0x20e)]),'heartsTitle':'','slots':[d[D(0x12b)][D(0x173)](f=>({'item':f}))],'note':productNote(d,COOKING[D(0x12b)][d[D(0x12b)][0x15a1+-0x1acb*-0x1+-0xc1b*0x4]]?.['hp']??0x1e61+-0x1b52+-0x3*0x105),'search':[e,...d[D(0x12b)]['map'](f=>name(f))][D(0x1c5)]('\x20')[D(0x217)+'e']()};})});}return b;});function shownCategories(){const E=_3cb008q,a=words(state[E(0x132)]);return categories[E(0x188)][E(0x22c)](b=>!state[E(0x24c)]||b['id']===state[E(0x24c)])[E(0x173)](b=>({...b,'rows':b[E(0x18c)][E(0x22c)](d=>a[E(0x20c)](e=>d[E(0x22b)][E(0x25f)](e)))}))[E(0x22c)](b=>b[E(0x18c)][E(0x25e)]);}const ingredients=computed(()=>{const F=_3cb008q,a=new Map();for(const e of COOKING[F(0x133)]){for(const [f,g]of e[F(0x156)])a[F(0x25b)](f,[e,g]);}const b=(h,i)=>COOKING['products'][F(0x122)](j=>j[F(0x22d)]===i&&j[F(0x12b)]['includes'](h)),c=h=>INGREDIENT_GROUPS[F(0x122)](i=>COOKING[F(0x135)][i]?.[F(0x25f)](h))??F(0x14a),d=Object[F(0x221)](COOKING[F(0x12b)])[F(0x22c)](h=>!NOT_INGREDIENTS[F(0x125)](h))[F(0x173)](h=>{const G=F,[i,j]=a[G(0x111)](h)??[],k=i&&effectInfos[G(0x188)][i['id']],l=COOKING[G(0x1ef)][h],m=i?i[G(0x1af)]:l?.[0x9c6+-0x1*-0x971+0x1337*-0x1],n=b(h,G(0x237)),o=b(h,'frozen');return{'id':h,'group':c(h),'effectId':i?.['id'],'effect':k,'potency':!k?'':k[G(0x210)]==='hearts'?'+'['concat'](formatHearts(j)):k[G(0x210)]===G(0x230)?''[G(0x19a)](j,'%'):String(j),'percent':j??0x665+-0x1fe*-0x2+0x1*-0xa61,'raw':COOKING[G(0x12b)][h]['hp']?formatHearts(COOKING['items'][h]['hp']):'','duration':m?formatDuration(m)+(l?.[-0x1941*0x1+-0x6b0*0x5+0x16*0x2ab]?'\x20*':''):'','roasted':n?formatHearts(n[G(0x20e)]):'','roastedTitle':n?name(n[G(0x147)]):'','frozen':o?formatHearts(o[G(0x20e)]):'','frozenTitle':o?name(o['dish']):'','search':[name(h),k?.[G(0x21a)],k?.[G(0x19f)]][G(0x1c5)]('\x20')['toLowerCas'+'e']()};});return d['sort']((h,i)=>INGREDIENT_GROUPS[F(0x222)](h['group'])-INGREDIENT_GROUPS[F(0x222)](i[F(0x1fe)]));});function shownIngredients(){const H=_3cb008q,a=words(state[H(0x228)]);return ingredients[H(0x188)][H(0x22c)](b=>(!state[H(0x1b6)+H(0x1e7)]||b[H(0x1fe)]===state[H(0x1b6)+H(0x1e7)])&&a[H(0x20c)](c=>b[H(0x22b)][H(0x25f)](c)));}function foldHiddenDishes(){const I=_3cb008q;if(!local[I(0x1a4)]['size'])return;const a=new Set(shownCategories()[I(0x220)](b=>b[I(0x18c)][I(0x173)](d=>d['key'])));for(const b of[...local[I(0x1a4)]]){if(!a[I(0x125)](b[I(0x152)]('|')[0x3*-0xba2+0x213e+0x1a8]))local['openTerms'][I(0x21c)](b);}}function setDishFilter(a){const J=_3cb008q;state[J(0x132)]=a,foldHiddenDishes();}function setCategory(a){const K=_3cb008q;state[K(0x24c)]=a,foldHiddenDishes();}function potencyCell(a,b){const L=_3cb008q;if(a[L(0x210)]==='percent')return html`${staminaWheels(b,a[L(0x1e9)],L(0x1ce))}${b}%`;if(a[L(0x210)]===L(0x20e))return html`${icon(L(0x198),L(0x15e)+']')} +${formatHearts(b)}`;return b;}function levelCell(a,b,c){const M=_3cb008q,d=countFor(b,c);return html`<td class="text-right tabular-nums">${d<=0x1*-0x1006+-0x5*-0x291+-0x89*-0x6?html`<span class="text-zinc-100" title=${formatDuration(d*a[M(0x1af)])}>×${d}</span>`:html`<span class="text-zinc-600">—</span>`}</td>`;}function effectArticle(a){const N=_3cb008q,{info:b,data:c}=a,d=badgeStyle(b[N(0x1e9)]);return html`
    <article class="mt-2.5">
      <header class="flex flex-wrap items-center gap-2">
        ${icon(b[N(0x24b)],{'class':N(0x1f0)+']','style':N(0x22a)[N(0x19a)](b[N(0x1e9)])})}
        <h3 class="font-title text-[15px] text-tan">${b['name']}</h3>
        <span class="cook-badge" style=${d} title=${t(N(0x264)+'the\x20dish\x20n'+N(0x178))}>${b[N(0x21a)]}</span>
      </header>
      ${b[N(0x24d)][N(0x173)](e=>html`<p class="mt-2 leading-relaxed text-zinc-300">${e}</p>`)}

      <h4 class="ui-section-title">
        ${t(N(0x229)+'s')}
        ${c[N(0x13c)]['length']?infoTip(t(N(0x1cf)+N(0x216)+N(0x202)+N(0x1f2)+N(0x207)+N(0x139)+N(0x195)+N(0x235)+'.')):''}
      </h4>
      <table class="cook-table">
        <thead>
          <tr>
            <th>${t(N(0x229))}</th>
            <th class="text-right">${t(N(0x240))}</th>
            ${c['levels'][N(0x173)]((e,f)=>html`<th class="w-11 text-right">Lv${f+(-0x1*-0xcc7+-0x1*-0x1e8f+-0x1*0x2b55)}</th>`)}
          </tr>
        </thead>
        <tbody>
          ${a[N(0x156)][N(0x173)](([e,f])=>html`
            <tr key=${e}>
              <td>${link({'item':e,'thumb':!![]})}</td>
              <td class="text-right tabular-nums whitespace-nowrap" style=${{'color':b[N(0x1e9)]}}>${potencyCell(b,f)}</td>
              ${c[N(0x13c)][N(0x173)](g=>levelCell(c,g,f))}
            </tr>`)}
        </tbody>
      </table>
      ${c[N(0x1af)]?html`
        <p class="mt-2 text-zinc-300">
          ${icon('hourglass',N(0x1a3)+N(0x145)+N(0x25a))}
          ${t(N(0x1c8)+N(0x16f)+'nt',{'time':formatDuration(c[N(0x1af)])})}
        </p>`:''}

      ${c[N(0x13c)][N(0x25e)]?html`
        <h4 class="ui-section-title">${t(N(0x11e)+'els')} ${infoTip(t('Total\x20pote'+N(0x1c7)+N(0x16c)+N(0x172)+N(0x1a6)+'.'))}</h4>
        <ul class="ui-card divide-y divide-line">
          ${b['levels'][N(0x173)]((e,f)=>html`
            <li class="flex items-baseline gap-2 px-2.5 py-1.5">
              <span class="cook-badge shrink-0" style=${d}>Lv${f+(-0x2ca+0x18d*0x4+-0x369)}</span>
              <span class="w-16 shrink-0 text-zinc-400 tabular-nums">${levelRange(c['levels'],f)}</span>
              <span class="min-w-0 flex-1">${e}</span>
            </li>`)}
        </ul>`:''}

      ${c[N(0x186)]['length']?html`
        <h4 class="ui-section-title">${t(N(0x1d7)+N(0x232))} ${infoTip(t(N(0x160)+N(0x14c)+N(0x1ea)+N(0x168)+N(0x166)+N(0x1b6)+N(0x155)+N(0x157)+N(0x1b2)+N(0x1f5)+N(0x14e)+N(0x18a)+N(0x1be)+N(0x1ed)+N(0x11f)))}</h4>
        <ul class="space-y-1.5">
          ${c['recipes']['map'](e=>html`
            <li class="ui-card px-2 py-1.5">
              <div class="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span class="cook-badge" style=${d}>${b['prefix']}</span>
                <span class="font-medium text-zinc-50">${e['dish']?name(e[N(0x147)]):t(N(0x1b4))}</span>
                <span class="ml-auto text-zinc-400 tabular-nums">Lv${e[N(0x1ec)]} · ${icon('hourglass',N(0x15e)+']')} ${formatDuration(e[N(0x12c)])}</span>
              </div>
              <div class="mt-1 leading-relaxed">${e[N(0x1b6)+'s']['map'](([f,g],h)=>html`${h?html`<span class="mx-1.5 text-zinc-500">+</span>`:''}${link({'item':f,'thumb':!![]})}${g>0xfb4*-0x1+0x190d*-0x1+-0x1461*-0x2?html`<span class="text-zinc-400 tabular-nums"> ×${g}</span>`:''}`)}</div>
            </li>`)}
        </ul>`:''}
    </article>`;}function effectsTab(){const O=_3cb008q,a=effectViews[O(0x188)]['find'](b=>b['id']===state[O(0x1cc)]);return html`
    <div key=${O(0x133)}>
      <div class="grid grid-cols-3 gap-1 @sm:grid-cols-4">
        ${effectViews[O(0x188)][O(0x173)](b=>html`
          <button type="button" key=${b['id']} aria-pressed=${String(state[O(0x1cc)]===b['id'])}
            class=${cls(O(0x247)+O(0x1c9)+'sor-pointe'+O(0x23d)+O(0x1ff)+O(0x192)+O(0x1e4)+'\x20px-1.5\x20te'+O(0x248)+O(0x126)+O(0x26b),state['effect']===b['id']?O(0x1c3)+O(0x130)+O(0x209)+'5\x20text-whi'+'te':O(0x16e)+'e\x20bg-black'+O(0x23a)+'inc-300\x20ho'+O(0x208)+O(0x10b)+O(0x182)+O(0x142))}
            title=${b[O(0x1c0)][O(0x19f)]} @click=${()=>state[O(0x1cc)]=b['id']}>
            ${icon(b[O(0x1c0)][O(0x24b)],{'class':'shrink-0\x20t'+O(0x219),'style':O(0x22a)[O(0x19a)](b[O(0x1c0)][O(0x1e9)])})}
            <span class="min-w-0 flex-1 truncate">${b[O(0x1c0)][O(0x21a)]}</span>
          </button>`)}
      </div>
      ${a?effectArticle(a):''}
    </div>`;}function searchBox(a,b,c){const P=_3cb008q;return html`
    <div class="relative mb-2">
      ${icon(P(0x22b),P(0x24e)+P(0x1c6)+P(0x181)+P(0x174)+P(0x131)+P(0x18d)+P(0x24a)+P(0x14d)+P(0x187))}
      <input type="search" class="ui-input pl-7" value=${a} @input=${model(c)} placeholder=${b}>
    </div>`;}function chip(a,b,c,d){const Q=_3cb008q;return html`<button type="button" key=${a} class=${cls('cook-chip',c===a&&Q(0x204)+Q(0x1c1))}
    aria-pressed=${String(c===a)} @click=${()=>d(a)}>${b}</button>`;}function dishRow(a){const R=_3cb008q;return html`
    <li key=${a[R(0x239)]} class="flex gap-2 px-2 py-1.5">
      <img src=${a['image']} alt="" loading="lazy" class="size-9 shrink-0 rounded bg-black/30 object-contain p-0.5">
      <div class="min-w-0 flex-1">
        <div class="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
          ${a['effect']?html`<span class="cook-badge" style=${badgeStyle(a[R(0x1cc)]['color'])} title=${a['effect'][R(0x19f)]}>${a[R(0x1cc)]['prefix']}</span>`:''}
          <span class="font-medium text-zinc-50">${a[R(0x19f)]}</span>
          ${a['hearts']?html`<span class="ml-auto shrink-0 text-red-300 tabular-nums" title=${a[R(0x1f8)+'e']}>${icon(R(0x198),R(0x15e)+']')} ${a['hearts']}</span>`:''}
        </div>
        <div class="mt-0.5 leading-relaxed">${a['slots'][R(0x173)]((b,c)=>html`${c?html`<span class="mx-1.5 text-zinc-500">+</span>`:''}${b['map']((d,e)=>html`${e?html`<span class="mx-1 text-zinc-500">${t('or')}</span>`:''}${term(''[R(0x19a)](a['key'],'|')['concat'](c,'|')[R(0x19a)](e),d)}`)}`)}</div>
        ${a[R(0x189)]?html`<p class="mt-0.5 text-[11.5px] leading-snug text-zinc-400">${a[R(0x189)]}</p>`:''}
      </div>
    </li>`;}function dishesTab(){const S=_3cb008q,a=shownCategories(),b=[{'id':'','label':t(S(0x1ab))},...categories[S(0x188)]['map'](d=>({'id':d['id'],'label':d[S(0x15f)]}))];return html`
    <div key=${'dishes'}>
      ${searchBox(state[S(0x132)],t(S(0x140)+'dish\x20or\x20in'+'gredient'),setDishFilter)}
      <div class="mb-1 flex flex-wrap items-center gap-1">
        ${b[S(0x173)](d=>chip(d['id'],d[S(0x15f)],state[S(0x24c)],setCategory))}
        ${infoTip(t(S(0x225)+'akes\x20the\x20f'+S(0x251)+S(0x1a8)+'wn\x20list\x20th'+S(0x154)+S(0x194)+S(0x15c)+'er\x20ingredi'+'ents\x20can\x20b'+'e\x20added.\x20E'+'ach\x20slot\x20n'+'eeds\x20a\x20dif'+S(0x1bf)+S(0x1e6)),'top',S(0x184))}
      </div>

      ${a[S(0x173)](c=>html`
        <h4 class="ui-section-title" key=${S(0x197)[S(0x19a)](c['id'])}>${c[S(0x15f)]}</h4>
        ${c['intro']?html`<p class="mb-2 leading-relaxed text-zinc-400" key=${S(0x246)[S(0x19a)](c['id'])}>${c[S(0x11b)]}</p>`:''}
        <ul class="ui-card divide-y divide-line" key=${S(0x18f)[S(0x19a)](c['id'])}>
          ${c['rows'][S(0x173)](dishRow)}
        </ul>`)}
      ${a[S(0x25e)]?'':html`<p class="py-6 text-center text-zinc-500">${t(S(0x250)+'.')}</p>`}
    </div>`;}function columnHead(a,b,c){return html`<th class="text-right"><span aria-label=${t(a)} data-tip=${t(a)} data-tip-hover>${icon(b,c)}</span></th>`;}const BADGE_GAP=raw('<!---->&nb'+_3cb008q(0x141));function ingredientRow(a){const T=_3cb008q;return html`
    <tr key=${a['id']}>
      <td>${link({'item':a['id'],'thumb':!![]})}</td>
      <td>
        ${a[T(0x1cc)]?html`
          <button type="button" class="cook-badge cursor-pointer" style=${badgeStyle(a[T(0x1cc)]['color'])} title=${a['effect'][T(0x19f)]} @click=${(b,c)=>showEffect(a[T(0x212)],c)}>
            ${a[T(0x1cc)][T(0x21a)]}
            ${a[T(0x1cc)][T(0x210)]==='percent'?staminaWheels(a[T(0x230)],a[T(0x1cc)][T(0x1e9)],'mx-1'):BADGE_GAP}${a[T(0x1a1)]}
          </button>`:''}
      </td>
      <td class="text-right text-zinc-300 tabular-nums">${a[T(0x268)]}</td>
      <td class="text-right text-zinc-300 tabular-nums">${a['duration']}</td>
      <td class="text-right text-zinc-300 tabular-nums" title=${a[T(0x143)+'le']}>${a['roasted']}</td>
      <td class="text-right text-zinc-300 tabular-nums" title=${a[T(0x19b)+'e']}>${a['frozen']}</td>
    </tr>`;}function ingredientsTab(){const U=_3cb008q,a=shownIngredients(),b=[{'id':'','label':t(U(0x1ab))},...INGREDIENT_GROUPS[U(0x173)](c=>({'id':c,'label':c===U(0x14a)?t(U(0x1d8)):groupLabel(c)}))];return html`
    <div key=${U(0x1b6)+'s'}>
      ${searchBox(state[U(0x228)],t(U(0x266)+U(0x162)),c=>state[U(0x228)]=c)}
      <div class="mb-2 flex flex-wrap gap-1">
        ${b[U(0x173)](d=>chip(d['id'],d[U(0x15f)],state[U(0x1b6)+U(0x1e7)],e=>state[U(0x1b6)+U(0x1e7)]=e))}
      </div>

      <table class="cook-table">
        <thead>
          <tr>
            <th>${t(U(0x229))}</th>
            <th>${t(U(0x252))}</th>
            ${columnHead(U(0x25d)+'tored\x20raw','totk-heart',U(0x15e)+']')}
            ${columnHead('Duration\x20a'+U(0x1ae)+U(0x1cd),U(0x1fc),U(0x1a3)+']')}
            ${columnHead(U(0x25d)+U(0x193)+'\x20roasted',U(0x1a5),U(0x1a3)+']')}
            ${columnHead(U(0x25d)+'tored\x20when'+'\x20frozen',U(0x215),U(0x1a3)+']')}
          </tr>
        </thead>
        <tbody>
          ${a[U(0x173)](ingredientRow)}
        </tbody>
      </table>
      ${a[U(0x25e)]?'':html`<p class="py-6 text-center text-zinc-500">${t(U(0x250)+'.')}</p>`}
      <p class="ui-help mt-2">${t(U(0x1d0)+U(0x22f)+U(0x1b0)+'nt\x20add\x200:3'+'0\x20each.')}</p>
    </div>`;}function rulesTab(){const V=_3cb008q;return html`
    <div key=${V(0x114)} class="cooking-rules space-y-2 text-zinc-300">
      <div class="grid grid-cols-1 items-start gap-2 @sm:grid-cols-2">
        <section class="ui-card">
          <h3 class="ui-card-head">${icon(V(0x1fc),'text-[13px'+']\x20text-sky'+V(0x10c))} ${t(V(0x1c4))}</h3>
          <dl class="ui-kv [&_dt]:w-16">
            <div><dt>${t(V(0x16b))}</dt><dd class="font-medium tabular-nums">30:00</dd></div>
          </dl>
        </section>
        <section class="ui-card">
          <h3 class="ui-card-head">${icon(V(0x25c),V(0x231)+V(0x1ad)+V(0x12f))} ${t(V(0x23e))}</h3>
          <dl class="ui-kv [&_dt]:w-16">
            <div><dt>${t(V(0x18b))}</dt><dd class="text-red-200">${icon(V(0x198),'text-[11px'+']')} ${t(V(0x19d))}</dd></div>
            <div><dt>${t(V(0x1e8)+'ir')}</dt><dd>${t(V(0x116)+V(0x179)+V(0x17b)+V(0x121)+'t')}</dd></div>
          </dl>
        </section>
      </div>

      <section class="ui-card">
        <h3 class="ui-card-head">${icon(V(0x1e2),V(0x231)+']\x20text-sky'+V(0x10c))} ${t(V(0x169)+V(0x211))}</h3>
        <dl class="ui-kv">
          ${OVERLAP_ROWS[V(0x173)](a=>html`<div><dt>${t(a[-0x19a*0x1+0x2277+0x1*-0x20dd])}</dt><dd>${t(a[-0x1a11+-0x6f1*-0x1+0x53*0x3b])}</dd></div>`)}
        </dl>
      </section>

      <section class="ui-card">
        <h3 class="ui-card-head">${icon('star',V(0x231)+V(0x1fb)+V(0x146))} ${t(V(0x11a)+V(0x129))}</h3>
        <dl class="ui-kv">
          <div>
            <dt>${t(V(0x1b8)+V(0x1f4))} ${infoTip(t(V(0x1df)+V(0x11c)+V(0x238)+'\x20are\x20drawn'+V(0x21b)+V(0x249)+V(0x15a)+V(0x226)+V(0x21f)))}</dt>
            <dd>
              <ul class="grid grid-cols-1 gap-1 @md:grid-cols-2">
                ${CRIT_BONUSES[V(0x173)](a=>html`
                  <li class="flex items-baseline justify-between gap-2 rounded bg-white/[0.04] px-2 py-1">
                    <span class="min-w-0 truncate text-[11.5px] text-zinc-400">${t(a[0x2*-0x1141+-0x40e*-0x5+0x4*0x38f])}</span>
                    <span class="shrink-0 font-medium text-emerald-200 tabular-nums">${t(a[0x24e6+0x2071+-0x7d*0x8e])}</span>
                  </li>`)}
              </ul>
            </dd>
          </div>
          <div>
            <dt>${t(V(0x205)+'y')}</dt>
            <dd class="flex flex-wrap items-center gap-x-3 gap-y-1">
              ${CRIT_ITEMS[V(0x173)](a=>link({'item':a,'thumb':!![]}))}
              <span>${term('crit',critMonsterParts['value'])} <span class="text-zinc-400 tabular-nums">≥ 1:50</span></span>
            </dd>
          </div>
          <div>
            <dt>${t(V(0x165))}</dt>
            <dd class="flex flex-wrap items-center gap-x-3 gap-y-1">
              ${link({'item':'Item_Ore_J','thumb':!![]})}
              ${term(V(0x254),DRAGON_TERM)}
              <span>${icon(V(0x1a0),V(0x1a3)+V(0x213)+V(0x22e))} ${t(V(0x10e)+V(0x1fa)+':30\x20PM\x20to\x20'+V(0x170))}</span>
            </dd>
          </div>
          <div>
            <dt>${t(V(0x12e))}</dt>
            <dd>${link({'item':V(0x1eb)+V(0x259),'thumb':!![]})}</dd>
          </div>
        </dl>
      </section>

      <section class="ui-card overflow-hidden">
        <h3 class="ui-card-head">
          ${link({'item':'Item_Mater'+V(0x259),'thumb':!![],'class':'font-sans'})}
          <span class="ml-auto font-sans text-[11px] font-normal text-zinc-400">${t(V(0x233)+V(0x13e)+V(0x1ca))}</span>
        </h3>
        <table class="cook-table rounded-none border-0 bg-transparent">
          <thead>
            <tr><th></th><th class="text-red-300">${t(V(0x200))}</th><th>${t('Same')}</th><th class="text-emerald-300">${t('Better')}</th></tr>
          </thead>
          <tbody>
            ${EXTRACT_ROWS[V(0x173)](a=>html`
              <tr>
                <td class="text-zinc-400">${t(a[-0x1c6+-0x3*-0x2f8+-0x1*0x722])}</td><td class="text-red-200">${t(a[-0x18c9+-0x1*0x48d+-0x7*-0x431])}</td><td class="text-zinc-300">${t(a[0x2488+0xa63*-0x3+-0x55d])}</td><td class="text-emerald-200">${t(a[0x1*0x2558+0x17*-0xfd+-0xb2*0x15])}</td>
              </tr>`)}
          </tbody>
        </table>
        <div class="space-y-0.5 border-t border-line px-2.5 py-1.5">
          ${EXTRACT_NOTES[V(0x173)](a=>html`<p class="ui-help">${t(a)}</p>`)}
        </div>
      </section>
    </div>`;}function render(){const W=_3cb008q;return html`
    <section class="cooking text-xs text-zinc-200">
      <div class="sticky -top-2.5 z-10 -mx-2.5 -mt-2.5 mb-2.5 flex gap-1 border-b border-line bg-panel-solid/95 px-2.5 pt-2.5 pb-2 backdrop-blur" role="tablist">
        ${TABS[W(0x173)](a=>html`
          <button type="button" key=${a['id']} role="tab" aria-selected=${String(state[W(0x1aa)]===a['id'])}
            class=${cls('flex\x20h-7\x20m'+W(0x20f)+'x-1\x20cursor'+W(0x18e)+W(0x149)+W(0x17f)+W(0x113)+W(0x20d)+W(0x19e)+W(0x23b)+W(0x134)+W(0x185)+'ion-colors',state[W(0x1aa)]===a['id']?W(0x1d3)+'-sky-400/1'+W(0x243)+'-100':'text-zinc-'+W(0x1db)+W(0x21e)+W(0x119)+W(0x236))}
            @click=${(b,c)=>selectTab(a['id'],c)}>
            ${icon(a[W(0x24b)],W(0x159)+']')} ${t(a['label'])}
          </button>`)}
      </div>

      ${state[W(0x1aa)]===W(0x133)?effectsTab():state[W(0x1aa)]===W(0x13b)?dishesTab():state[W(0x1aa)]===W(0x1b6)+'s'?ingredientsTab():rulesTab()}
    </section>`;}registerPane({'id':_3cb008q(0x224),'order':0x28,'icon':_3cb008q(0x120),'label':'Recipes','wide':!![],'render':render,async 'open'(){const X=_3cb008q;local[X(0x1cb)]=null,local['openTerms'][X(0x1b5)]();const a=await loadCatalog();local[X(0x1cb)]=a?markRaw(a):null;}});