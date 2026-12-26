// The page's behaviour: words, drawings, pop-up card, charts, lists. The books themselves are in books.js.
{
// ---------- words for the two languages ----------
const W={
 en:{h1:"Famous books of the world",books:"books",books1:"Books",allTopics:"All topics",allEras:"All eras",allRegs:"All regions",anyCopy:"Free or not",freeOnly:"Free copies only",newest1:"Newest first",oldest1:"Oldest first",found:"books",more1:"Show more",clear:"Clear",seeAll:"See all",allB:"The books",close:"Close",back:"Earlier books",fwd:"Later books",topics:"topics",places:"countries and places",langs:"original languages",oldest:"Oldest (about)",newest:"Newest",regions:"World regions",
  ovH:"Four thousand years of books on one shelf",
  ovL:"Every book on this page, shelved from oldest to newest. Pick an era or swipe, then tap a book to open its card.",
  eraH:"More than half were written after 1900",eraL:"The columns count every book by era, and the squares split them by topic. Tap one to go through its books.",allT:"All books",regH:"More than four in ten come from Europe",regL:"Books by region. Tap a bar to go through its books.",flowH:"The flow of 4,000 years",flowL:"A few well-known books from each era. Tap a cover to read about it, or see the whole era.",
  findH:"Browse all the books",findL:"Search by title, author, country or language, in English or Chinese, or narrow the list.",findP:"Try Tolstoy, Japan or 红楼梦",none:"No books match that. Try fewer filters.",
  when:"When they were written",strip:"Each dot is one book. Tap a dot to open the books around that year.",strip2:"The scale gives recent centuries more room.",
 
  author:"Author",year:"Year",country:"Country",lang:"Original language",region:"Region",about:"About the book",inf:"Influence and people",
  free:"Free copy (public domain)",freeNote:"The original is out of copyright. Newer translations may not be free, so a search can come up empty.",
  nofree:"Find, borrow or buy",nofreeNote:"Still under copyright, so there is no free legal download. You can borrow it or buy it.",
  vid:"Videos",vidNote:"This page can't play YouTube inside it, so these open YouTube in a new window.",
  more:"Read more",blogs:"Reviews and blogs",gut:"Project Gutenberg",arc:"Internet Archive",ws:"Chinese Wikisource",ol:"Open Library",yt:"YouTube",bili:"Bilibili",
  wen:"Wikipedia (English)",wzh:"Wikipedia (Chinese)",brit:"Britannica",gr:"Goodreads reviews",db:"Douban reviews",
  prev:"Previous",next:"Next",of:"of",zhA:"Chinese authors",enA:"English-language authors",
  modH:"Modern classics by Chinese and English-language authors",
  foot:"Years are first publication or, for ancient works, the approximate time of writing; scholars disagree on many ancient dates, so those are marked “c.” (about). The list was written from general knowledge in December 2026. The years were then checked against public book catalogues and reference pages such as Wikipedia: 1,234 of the 1,244 agree or were corrected, and 10 could not be confirmed. Links search trusted sites for each book."},
 zh:{h1:"世界名著",books:"本书",books1:"书目数量",allTopics:"全部主题",allEras:"全部时代",allRegs:"全部地区",anyCopy:"不限版权",freeOnly:"只看免费",newest1:"从新到旧",oldest1:"从旧到新",found:"本书",more1:"显示更多",clear:"清除",seeAll:"查看全部",allB:"书目",close:"关闭",back:"更早的书",fwd:"更新的书",topics:"个主题",places:"个国家和地区",langs:"种原著语言",oldest:"最早（约）",newest:"最新",regions:"世界区域",
  ovH:"四千年的书，一个书架",
  ovL:"本页全部的书，从最古老排到最新。选一个时代或左右滑动，点一本书即可打开它的卡片。",
  eraH:"一半以上写于1900年以后",eraL:"上方的柱子统计每个时代的书，下方的方格再按主题细分。点一下即可逐本阅读。",allT:"全部",regH:"四成多来自欧洲",regL:"按地区统计。点一个条形即可逐本阅读。",flowH:"四千年的脉络",flowL:"每个时代的代表作。点封面阅读介绍，也可以查看该时代的全部图书。",
  findH:"浏览全部图书",findL:"可用中文或英文搜索书名、作者、国家或语言，也可以用条件筛选。",findP:"试试 托尔斯泰、日本 或 Gatsby",none:"没有符合条件的书，试试减少筛选条件。",
  when:"成书年代",strip:"每个圆点代表一本书，点一下即可打开那几年的书。",strip2:"时间轴给近几个世纪留了更多空间。",
 
  author:"作者",year:"年代",country:"国家",lang:"原著语言",region:"地区",about:"内容简介",inf:"影响与相关人物",
  free:"免费阅读（公版）",freeNote:"原著已进入公有领域。较新的译本可能仍受版权保护，因此有时搜不到免费版本。",
  nofree:"查找、借阅或购买",nofreeNote:"此书仍受版权保护，没有合法的免费下载。可以借阅或购买。",
  vid:"视频",vidNote:"本页面无法直接播放视频，以下链接会在新窗口中打开。",
  more:"延伸阅读",blogs:"书评与博客",gut:"古腾堡计划",arc:"互联网档案馆",ws:"中文维基文库",ol:"开放图书馆",yt:"YouTube",bili:"哔哩哔哩",
  wen:"维基百科（英文）",wzh:"维基百科（中文）",brit:"大英百科",gr:"Goodreads 书评",db:"豆瓣书评",
  prev:"上一本",next:"下一本",of:"/",zhA:"中国作家",enA:"英语作家",
  modH:"中国作家和英语作家的现代经典",
  foot:"年代为首次出版时间；古代作品为大致成书时间，学界对许多古代年代仍有争议，故标为“约”。书单于2026年12月根据通识整理，年代随后与公开书目及维基百科等参考页面核对：1,244本中有1,234本相符或已更正，另有10本未能确认。链接会在可信网站上搜索该书。"}
};
// s = short name on the tab, k = topic colour, x = accent colour, d = description
const T={
 overview:{en:"Overview",zh:"总览",s:["Overview","总览"],k:"var(--blue)",x:"#fff"},
 f:{en:"Fiction & classics",zh:"小说与经典",s:["Fiction","小说"],k:"#b4232f",x:"#ffc64d",d:["Novels, plays and story collections that changed how the world tells stories.","改变了世界讲故事方式的小说、戏剧与故事集。"]},
 p:{en:"Philosophy",zh:"哲学",s:["Philosophy","哲学"],k:"#5a3ea6",x:"#ffb03b",d:["Big questions about knowledge, ethics and how to live, from China, India, Greece, Persia and Europe.","来自中国、印度、希腊、波斯和欧洲，关于知识、伦理和如何生活的大问题。"]},
 s:{en:"Science",zh:"科学",s:["Science","科学"],k:"#00707f",x:"#ffd166",d:["Books that changed what we know about numbers, light, the body, the planets and life itself.","改变我们对数字、光、人体、行星和生命本身认识的书。"]},
 h:{en:"History",zh:"历史",s:["History","历史"],k:"#7a4b25",x:"#ff9b54",d:["Histories, travels and memoirs that record how the world came to be.","记录世界如何走到今天的史书、游记和回忆录。"]},
 r:{en:"Religion & spirit",zh:"宗教与心灵",s:["Religion","宗教"],k:"#8d5d00",x:"#ffd866",d:["Sacred texts and spiritual classics from the world's faiths and traditions.","来自世界各大信仰与传统的圣典和心灵经典。"]},
 y:{en:"Poetry & epics",zh:"诗歌与史诗",s:["Poetry","诗歌"],k:"#a32a70",x:"#ffd9a0",d:["Epics, song collections and poems, from the first written story to modern verse.","从最早的文字故事到现代诗歌的史诗、诗集和诗作。"]},
 e:{en:"Economics & politics",zh:"经济与政治",s:["Economics","经济"],k:"#1c6b45",x:"#ffcf4a",d:["Ideas about power, government, markets and freedom.","关于权力、政府、市场和自由的思想。"]},
 m:{en:"Psychology & self-help",zh:"心理与励志",s:["Psychology","心理"],k:"#3f5f8a",x:"#ff9e80",d:["Books on the mind, meaning and everyday life that millions turn to.","数以百万计的读者求助的、关于心灵、意义与日常生活的书。"]},
 c:{en:"Children's",zh:"儿童读物",s:["Children’s","儿童"],k:"#bd4708",x:"#ffd23f",d:["Fables, fairy tales and stories that generations of children have grown up with.","一代又一代孩子伴随长大的寓言、童话和故事。"]},
 n:{en:"Modern Chinese & English",zh:"现代中英名著",s:["Modern","现代"],k:"#343852",x:"#ff7a66",d:["Famous modern books by Chinese and English-language authors, and the people and culture they shaped.","中国作家和英语作家的现代名著，以及它们影响的人物与文化。"]}
};
// ---------- the books come from books.js ----------
const B=BOOKS.map((b,i)=>({...b,i,rg:b.rg||COUNTRIES[b.co][1]}));   // i = position, used to find a book again
const all=B.slice().sort((a,b)=>a.y-b.y);
const R={"Europe":"欧洲","East & Central Asia":"东亚与中亚","South Asia":"南亚","Southeast Asia & Oceania":"东南亚与大洋洲","Middle East & N. Africa":"中东与北非","Sub-Saharan Africa":"撒哈拉以南非洲","North America":"北美","Latin America & Caribbean":"拉丁美洲与加勒比"};
const REG=Object.keys(R);
const ZHTEXT=new Set(["Chinese","Classical Chinese","Old Chinese"]);
// "authors" that are not a person's name, so they are left out of link searches
const GENERIC=/^(Anonymous|Unknown|Many|Vedic|Early|Sayings|Revealed|K'iche'|Mande|Traditionally|Sikh|Egyptian|Ethiopian|Buddhist|Babylonian|Armenian|Kyrgyz|Tibetan|Oirat|Monks|Generations|47 |Published)/;
const topics=Object.keys(T).filter(t=>t!=='overview');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let lang='en';try{if(localStorage.getItem('books-lang')==='zh')lang='zh'}catch(e){}
const w=k=>W[lang][k];
const zi=()=>lang==='zh'?1:0;
const title=b=>lang==='zh'?b.zt:b.ti, other=b=>lang==='zh'?b.ti:b.zt;
const auth=b=>lang==='zh'?b.za:b.au, yrl=b=>lang==='zh'?b.zy:b.yl;
const ctry=b=>lang==='zh'?COUNTRIES[b.co][0]:b.co, lng=b=>lang==='zh'?(LANGUAGES[b.la]||b.la):b.la, reg=r=>lang==='zh'?(R[r]||r):r;
const ys=y=>lang==='zh'?(y<0?'公元前'+(-y)+'年':y+'年'):(y<0?(-y)+' BCE':y+'');
// time scale: recent centuries get more room
const S=[[-2300,0],[-500,12],[500,24],[1500,38],[1800,54],[1900,68],[2025,100]];
const pos=y=>{for(let j=1;j<S.length;j++){const[a,pa]=S[j-1],[b,pb]=S[j];if(y<=b)return pa+(pb-pa)*(y-a)/(b-a)}return 100};
const ticks=[[-2300,"2300 BCE","公元前2300"],[-500,"500 BCE","公元前500"],[500,"500","500"],[1500,"1500","1500"],[1800,"1800","1800"],[1900,"1900","1900"],[1950,"1950","1950"],[2025,"Today","今天"]];
const ERAS=[
 [["Ancient world","古代世界"],["before 500 BCE","公元前500年以前"],-9999,-500,["The first written epics, hymns and fables, from Mesopotamia, India, China and Greece.","最早的文字史诗、颂诗和寓言，来自美索不达米亚、印度、中国和希腊。"]],
 [["Classical age","古典时代"],["500 BCE to 500 CE","公元前500年至公元500年"],-500,500,["Philosophers, historians and scriptures that still shape whole civilisations.","至今仍塑造着整个文明的哲学家、史家和经典。"]],
 [["Middle ages","中世纪"],["500 to 1500","500至1500年"],500,1500,["A golden age of science in the Islamic world, and great poetry and fiction from Persia, Japan and Europe.","伊斯兰世界的科学黄金时代，以及波斯、日本和欧洲的伟大诗歌与小说。"]],
 [["Early modern","近代早期"],["1500 to 1800","1500至1800年"],1500,1800,["Printing spreads books; the scientific revolution and the first modern novels.","印刷术让书籍普及；科学革命与最早的现代小说。"]],
 [["The 1800s","19世纪"],["1800 to 1899","1800至1899年"],1800,1900,["The great novels, evolution, economics and fairy tales.","伟大的长篇小说、进化论、经济学和童话。"]],
 [["Early 1900s","20世纪上半叶"],["1900 to 1949","1900至1949年"],1900,1950,["Relativity, psychology, world wars and new voices from Asia and Latin America.","相对论、心理学、世界大战，以及来自亚洲和拉丁美洲的新声音。"]],
 [["Modern","现代"],["1950 to today","1950年至今"],1950,9999,["Independence movements, the environment, science fiction and books read in every language.","独立运动、环境保护、科幻小说，以及被译成各种语言的书。"]]];
const eraOf=y=>ERAS.findIndex(e=>y>=e[2]&&y<e[3]);
const slug={overview:'overview',f:'fiction',p:'philosophy',s:'science',h:'history',r:'religion',y:'poetry',e:'economics',m:'psychology',c:'children',n:'modern'};
const unslug=Object.fromEntries(Object.entries(slug).map(([a,b])=>[b,a]));
const $=id=>document.getElementById(id);
const main=$('main'),tb=$('tabs');
let cur='overview';

// ---------- drawings (200 x 200; a = lighter, b = darker, d = pale, x = accent) ----------
const n_=n=>[...Array(n).keys()];
const wedge=i=>{const p=t=>`${100+230*Math.cos(t)} ${152-230*Math.sin(t)}`,t=(i*2+.5)*Math.PI/17;return `<path d="M100 152L${p(t)}L${p(t+Math.PI/17)}Z" fill="var(--a)"/>`};
const scale=(x,y)=>`<circle cx="${x}" cy="${y}" r="25" fill="var(--b)"/><circle cx="${x}" cy="${y}" r="18" fill="var(--a)"/><circle cx="${x}" cy="${y}" r="10" fill="var(--b)"/>`;
const ART={
 f:`<circle cx="142" cy="66" r="32" fill="var(--x)"/><path d="M-14 200Q0 104 50 100T140 112T230 92T900 110V200Z" fill="var(--a)"/><path d="M40 116L46 74H62L68 116Z" fill="var(--d)"/><path d="M54 72L26 58M54 72L68 44M54 72L82 86M54 72L40 100" stroke="var(--d)" stroke-width="6" stroke-linecap="round"/><path d="M-22 200Q10 132 64 132T150 146T240 128T900 150V200Z" fill="var(--b)"/><path d="M100 200Q126 180 108 164Q94 154 112 145L120 147Q108 156 124 166Q150 182 134 200Z" fill="var(--d)"/>`,
 p:`<path d="M14 200V108A86 86 0 0 1 186 108V200Z" fill="var(--b)"/><path d="M42 200V112A58 58 0 0 1 158 112V200Z" fill="var(--a)"/><path d="M68 200V116A32 32 0 0 1 132 116V200Z" fill="var(--d)"/><circle cx="100" cy="116" r="15" fill="var(--x)"/><path d="M89 200V174A11 11 0 0 1 111 174V200Z" fill="var(--b)"/><circle cx="100" cy="153" r="8" fill="var(--b)"/>`,
 s:`<circle cx="100" cy="104" r="84" fill="var(--b)"/><g fill="none" stroke-width="3" transform="rotate(-24 100 104)"><ellipse cx="100" cy="104" rx="92" ry="34" stroke="var(--d)"/><ellipse cx="100" cy="104" rx="60" ry="20" stroke="var(--a)"/></g><circle cx="100" cy="104" r="19" fill="var(--x)"/><circle cx="176" cy="55" r="13" fill="var(--d)"/><circle cx="50" cy="140" r="8" fill="var(--a)"/><circle cx="64" cy="48" r="3" fill="var(--d)"/><circle cx="142" cy="160" r="3" fill="var(--d)"/>`,
 h:`<circle cx="156" cy="50" r="24" fill="var(--x)"/><path d="M20 96L100 50L180 96Z" fill="var(--d)"/><path d="M58 90L100 65L142 90Z" fill="var(--a)"/><path d="M26 98H174V110H26Z" fill="var(--a)"/>${n_(5).map(i=>`<path d="M${34+i*29.5} 112h15v62h-15z" fill="var(--d)"/><path d="M${44+i*29.5} 112h5v62h-5z" fill="var(--a)"/>`).join('')}<path d="M18 174H182V186H18Z" fill="var(--a)"/><path d="M-20 186H900V200H-20Z" fill="var(--b)"/>`,
 r:`${n_(9).map(wedge).join('')}<circle cx="100" cy="152" r="42" fill="var(--x)"/><path d="M0 152H200V200H0Z" fill="var(--b)"/><path d="M62 163H138M76 175H124M88 187H112" stroke="var(--x)" stroke-width="5" stroke-linecap="round"/>`,
 y:`<path d="M160 26A28 28 0 1 0 176 72A24 24 0 0 1 160 26Z" fill="var(--x)"/><path d="M90 122V50L132 116Z" fill="var(--d)"/><path d="M84 116V68L58 116Z" fill="var(--a)"/><path d="M48 124H142L126 152H64Z" fill="var(--d)"/>${n_(3).map(r=>n_(6).map(i=>scale(i*44-(r%2?22:0),160+r*18)).join('')).join('')}`,
 e:`<path d="M16 150H52V200H16Z" fill="var(--b)"/><path d="M60 122H96V200H60Z" fill="var(--a)"/><path d="M104 90H140V200H104Z" fill="var(--b)"/><path d="M148 52H184V200H148Z" fill="var(--d)"/><circle cx="62" cy="62" r="30" fill="var(--x)"/><circle cx="62" cy="62" r="21" fill="none" stroke="var(--k)" stroke-width="3"/><path d="M62 50V74M54 56H70M54 68H70" stroke="var(--k)" stroke-width="4" stroke-linecap="round"/>`,
 m:`<path d="M58 200V170C28 150 22 104 42 74C64 42 116 38 142 66C154 80 155 94 156 106L171 130L156 136V156C156 168 148 172 132 170V200Z" fill="var(--a)"/><circle cx="96" cy="104" r="40" fill="var(--b)"/><circle cx="96" cy="104" r="28" fill="var(--d)"/><circle cx="96" cy="104" r="15" fill="var(--x)"/>`,
 c:`<path d="M100 20C54 20 38 56 42 82C46 112 78 126 88 144H112C122 126 154 112 158 82C162 56 146 20 100 20Z" fill="var(--d)"/><path d="M100 20C78 20 68 54 72 82C76 112 90 128 94 144H106C110 128 124 112 128 82C132 54 122 20 100 20Z" fill="var(--x)"/><path d="M90 144L92 160M110 144L108 160" stroke="var(--b)" stroke-width="3"/><path d="M88 159H112V172A5 5 0 0 1 107 177H93A5 5 0 0 1 88 172Z" fill="var(--b)"/><path d="M-20 200A24 24 0 0 1 0 172A24 24 0 0 1 42 164A26 26 0 0 1 78 188H122A24 24 0 0 1 160 172A26 26 0 0 1 206 176A30 30 0 0 1 262 170A28 28 0 0 1 306 200Z" fill="var(--a)"/>`,
 n:`<circle cx="52" cy="44" r="22" fill="var(--x)"/><path d="M8 104H44V200H8Z" fill="var(--b)"/><path d="M50 78H88V200H50Z" fill="var(--a)"/><path d="M94 122H126V200H94Z" fill="var(--b)"/><path d="M148 34V12M132 34H164V200H132Z" fill="var(--d)" stroke="var(--d)" stroke-width="4"/><path d="M170 92H200V200H170Z" fill="var(--a)"/>${[[58,92],[72,92],[58,122],[72,138],[58,152],[140,52],[152,70],[140,88],[152,124],[140,142],[102,138],[112,154],[16,122],[30,140],[178,110],[178,142]].map(([x,y])=>`<path d="M${x} ${y}h8v9h-8z" fill="var(--x)"/>`).join('')}`};
$('art').innerHTML=Object.keys(ART).map(t=>`<symbol id="a-${t}" viewBox="0 0 200 200">${ART[t]}</symbol>`).join('')+
 `<symbol id="i-out" viewBox="0 0 16 16"><path d="M5 3H13V11M13 3L3 13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol><symbol id="i-find" viewBox="0 0 22 22"><path d="M15 15L20 20M17 9.5A7.5 7.5 0 1 1 2 9.5A7.5 7.5 0 0 1 17 9.5Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>`;
const pic=id=>`<svg aria-hidden="true"><use href="#${id}"/></svg>`;
const kx=t=>`--k:${T[t].k};--x:${T[t].x}`;

// ---------- links (search pages on trusted sites) ----------
const enc=encodeURIComponent;
const kw=b=>GENERIC.test(b.au)?'':b.au.replace('Compiled by ','').split(/ \(| &|;|,/)[0];
const zkw=b=>/^(佚名|众多|吠陀|早期|佛陀|降示|基切|曼丁哥|传统|锡克|历代|儒家|英王)|佚名/.test(b.za)?'':b.za.split(/（|、|；/)[0];
const AMB=/^(Ethics|Histories|Meditations|Elements|Confessions|Family|Becoming|The Road|The Prophet|The Republic|Ikigai|Rubaiyat|Beloved)$/;
function links(b){
 const q1=(b.ti+' '+kw(b)).trim(),qz=(b.zt+' '+zkw(b)).trim();
 const wq=AMB.test(b.ti)?q1:b.ti, wzq=(b.zt.length<3||AMB.test(b.ti))?qz:b.zt;
 const a=(h,l,c)=>`<a href="${esc(h)}" target="_blank" rel="noopener"${c?' class="free"':''}>${esc(l)}${pic('i-out')}</a>`;
 let h='';
 if(b.free){h+=`<h4>${w('free')}</h4><div class="links">`+
  (ZHTEXT.has(b.la)?a('https://zh.wikisource.org/wiki/Special:Search?search='+enc(b.zt)+'&go=Go',w('ws'),1):'')+
  a('https://www.gutenberg.org/ebooks/search/?query='+enc(q1),w('gut'),1)+
  a('https://archive.org/search?query='+enc(q1),w('arc'),1)+`</div><p class="hint">${w('freeNote')}</p>`;}
 else{h+=`<h4>${w('nofree')}</h4><div class="links">`+a('https://openlibrary.org/search?q='+enc(q1),w('ol'))+`</div><p class="hint">${w('nofreeNote')}</p>`;}
 h+=`<h4>${w('vid')}</h4><div class="links">`+a('https://www.youtube.com/results?search_query='+enc(lang==='zh'?qz+' 解读':q1+' summary'),w('yt'))+
  (lang==='zh'?a('https://search.bilibili.com/all?keyword='+enc(qz+' 解读'),w('bili')):'')+`</div><p class="hint">${w('vidNote')}</p>`;
 const wen=a('https://en.wikipedia.org/wiki/Special:Search?search='+enc(wq)+'&go=Go',w('wen')), wzh=a('https://zh.wikipedia.org/wiki/Special:Search?search='+enc(wzq)+'&go=Go&variant=zh-cn',w('wzh'));
 h+=`<h4>${w('more')}</h4><div class="links">`+(lang==='zh'?wzh+wen:wen+wzh)+a('https://www.britannica.com/search?query='+enc(q1),w('brit'))+`</div>`;
 h+=`<h4>${w('blogs')}</h4><div class="links">`+(lang==='zh'?a('https://search.douban.com/book/subject_search?search_text='+enc(b.zt),w('db')):'')+a('https://www.goodreads.com/search?q='+enc(q1),w('gr'))+`</div>`;
 return h;}

// ---------- pop-up card ----------
const dlg=$('dlg');let list=[],li=0;
function openBook(b,seq){list=seq||[b];li=Math.max(0,list.indexOf(b));fill();if(!dlg.open)dlg.showModal();}
function fill(){const b=list[li];if(!b)return;dlg.style.cssText=kx(b.t);
 $('m-art').setAttribute('href','#a-'+b.t);
 $('m-tp').textContent=T[b.t][lang];
 $('m-title').textContent=title(b);$('m-title').className=title(b).length>32?'long':'';
 $('m-sub').textContent=other(b);
 const f=(k,v)=>`<div><dt>${w(k)}</dt><dd>${esc(v)}</dd></div>`;
 $('m-body').innerHTML=`<dl class="facts">${f('author',auth(b))+f('year',yrl(b))+f('country',ctry(b))+f('lang',lng(b))+f('region',reg(b.rg))}</dl>
  <h4>${w('about')}</h4><p>${esc(lang==='zh'?b.zb:b.ab)}</p>${b.inf?`<h4>${w('inf')}</h4><p>${esc(lang==='zh'?b.zi:b.inf)}</p>`:''}${links(b)}`;
 $('m-body').scrollTop=0;
 $('m-prev').textContent=w('prev');$('m-next').textContent=w('next');$('m-x').ariaLabel=w('close');
 $('m-prev').disabled=li===0;$('m-next').disabled=li===list.length-1;
 $('m-pos').textContent=list.length>1?`${li+1} ${w('of')} ${list.length}`:'';}
const step=n=>{if(list[li+n]){li+=n;fill()}};
$('m-x').onclick=()=>dlg.close();
$('m-prev').onclick=()=>step(-1);
$('m-next').onclick=()=>step(1);
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
dlg.addEventListener('keydown',e=>{if(e.key==='ArrowRight')step(1);else if(e.key==='ArrowLeft')step(-1)});

// ---------- small pieces ----------
const ref=(b,seq)=>`data-b="${b.i}" data-seq="${seq}"`;
const short=b=>title(b).split(/: | \(|：|（/)[0];
const vary=b=>[0,1,0,2][(b.i*5+b.ti.length)%4];   // which of the three bindings a book gets
const cover=(b,inside,flip)=>`<span class="cv k v${vary(b)}${flip?' flip':''}${inside&&short(b).length>(lang==='zh'?12:30)?' big':''}" style="${kx(b.t)}">${pic('a-'+b.t)}${inside||''}</span>`;
const spine=(b,n)=>{const s0=short(b),s=s0.length>52?s0.slice(0,50)+'…':s0,zh=lang==='zh',two=s.length>(zh?11:25),l=two?Math.ceil(s.length/2)+3:s.length;
 return `<button class="sp k v${vary(b)}" style="${kx(b.t)};width:${two?46:30+n*5%3*4}px;height:${Math.min(192,Math.max(138+n*7%5*10,l*(zh?14:7.2)+46))}px" ${ref(b,'all')} aria-label="${esc(title(b))}, ${esc(yrl(b))}" title="${esc(title(b))}">${esc(s)}</button>`};
const row=(b,n,seq,text)=>`<li class="k" style="${kx(b.t)}"><button class="rw" ${ref(b,seq)}>${cover(b,n?`<span class="num">${n}</span>`:'')}
 <span class="ttl"><b>${esc(title(b))}</b><small>${esc(other(b))}</small></span>
 <span class="by">${esc(auth(b))}<small><em>${esc(yrl(b))}</em></small><small>${esc(ctry(b))} · ${esc(lng(b))}</small></span>
 ${text?`<span class="ab">${esc(text)}</span>`:''}<span class="go"></span></button></li>`;

// ---------- overview ----------
const chunk=(a,n)=>a.reduce((r,x,i)=>(i%n?r[r.length-1].push(x):r.push([x]),r),[]);
function overview(){
 const z=zi(),inEra=ERAS.map((e,ix)=>all.filter(b=>eraOf(b.y)===ix)),top=Math.max(...inEra.map(a=>a.length));
 const countries=new Set(B.map(b=>b.co)).size,langs=new Set(B.map(b=>b.la.split(/, | \(/)[0])).size;
 const regs=REG.map((r,ix)=>[r,all.filter(b=>b.rg===r),ix]).sort((a,b)=>b[1].length-a[1].length),rm=regs[0][1].length;
 const edge=ix=>['',z?'前500':'500\nBCE','500','1500','1800','1900','1950'][ix];
 const cell=(t,ix)=>{const m=inEra[ix].filter(b=>b.t===t),n=m.length;if(!n)return '<span class="c c0"></span>';
  return `<button class="c c${n>39?4:n>14?3:n>4?2:1}" ${ref(m[0],`X:${t}:${ix}`)} data-tip="${esc(T[t].s[z]+' · '+ERAS[ix][0][z])}" aria-label="${esc(T[t].s[z]+', '+ERAS[ix][0][z])}: ${n}">${n}</button>`};
 let k=0;
 return `<section class="hero ovh" style="--k:var(--blue)"><div class="wrap">
  <h2>${w('ovH')}</h2><p>${w('ovL')}</p><div class="arrows"><button data-go="-1" aria-label="${w('back')}"></button><button data-go="1" aria-label="${w('fwd')}"></button></div></div>
  <div class="eras">${ERAS.map((e,ix)=>`<button data-bay="${ix}">${e[0][z]}</button>`).join('')}</div>
  <div class="shelf" id="shelf">${ERAS.map((e,ix)=>`<div class="bay"><div class="row">${chunk(inEra[ix],20).map(c=>{const s=c.map(b=>spine(b,k++)),wd=s.reduce((n,x)=>n+ +x.match(/width:(\d+)px/)[1]+2,0);return `<div class="bks" style="width:${wd}px">${s.join('')}</div>`}).join('')}</div><div class="lbl"><b>${e[0][z]}</b><span>${e[1][z]}</span></div></div>`).join('')}</div>
  <div class="wrap"><dl class="figs count">${[[B.length.toLocaleString('en'),'books'],[topics.length,'topics'],[countries,'places'],[langs,'langs']].map(([n,k])=>`<div style="border:0;padding:0"><dt>${w(k)}</dt><dd>${n}</dd></div>`).join('')}</dl></div>
 </section>
 <section class="band" id="browse"><div class="wrap"><h2>${w('findH')}</h2><p class="sub">${w('findL')}</p>${form()}<div id="res" class="mini"></div></div></section>
 <section class="band"><div class="wrap charts">
  <div class="fig"><h2>${w('eraH')}</h2><p class="sub">${w('eraL')}</p>
   <div class="heat"><span class="nm">${w('allT')}</span>${ERAS.map((e,ix)=>`<button class="col" ${ref(inEra[ix][0],'E:'+ix)} data-tip="${esc(e[0][z]+' · '+e[1][z])}" aria-label="${esc(e[0][z])}: ${inEra[ix].length}">${inEra[ix].length}<i style="height:${inEra[ix].length/top*104}px"></i></button>`).join('')}
    <span></span>${ERAS.map((e,ix)=>`<span class="edge">${ix?`<span>${edge(ix)}</span>`:''}</span>`).join('')}
    ${topics.map(t=>`<span class="nm">${esc(T[t].s[z])}</span>${ERAS.map((e,ix)=>cell(t,ix)).join('')}`).join('')}</div></div>
  <div class="fig"><h2>${w('regH')}</h2><p class="sub">${w('regL')}</p>
   <div class="bars">${regs.map(([r,m,ix])=>`<button class="bar" ${ref(m[0],'R:'+ix)} data-tip="${esc(reg(r))}">${esc(reg(r))}<span><i style="width:${m.length/rm*80}%"></i><b>${m.length}</b></span></button>`).join('')}</div></div>
 </div></section>
 <section class="band"><div class="wrap"><h2>${w('flowH')}</h2><p class="sub">${w('flowL')}</p>
  <div class="flow">${ERAS.map((e,ix)=>`<div class="era"><h3>${e[0][z]}</h3><p>${e[1][z]}</p><p>${e[4][z]}</p>
   <div class="strip">${inEra[ix].filter(b=>b.star).slice(0,14).map((b,n)=>`<button class="bk" ${ref(b,'E:'+ix)} aria-label="${esc(title(b))}, ${esc(yrl(b))}">${cover(b,`<b>${esc(short(b))}</b>`,n%2)}${esc(yrl(b))}</button>`).join('')}<button class="all" data-era="${ix}">${w('seeAll')}<b>${inEra[ix].length}</b></button></div></div>`).join('')}</div>
 </div></section>
 <section class="band"><div class="wrap"><p class="note">${w('foot')}</p></div></section>`;}

// ---------- one topic ----------
const sorted=t=>all.filter(b=>b.t===t);
function topic(t){const rows=sorted(t),z=zi(),two=t==='n',n=g=>rows.filter(b=>b.g===g).length;
 return `<div class="k" style="${kx(t)}"><section class="hero th"><div class="wrap">
  <div class="words"><h2>${esc(two?w('modH'):T[t][lang])}</h2><p>${T[t].d[z]}</p></div>
  <dl class="figs">${[[w('books1'),rows.length],[w('oldest'),ys(rows[0].y).replace('公元前','前')],[w('newest'),ys(rows[rows.length-1].y)],[w('regions'),new Set(rows.map(b=>b.rg)).size]].map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
  ${pic('a-'+t)}</div></section>
 <section class="band"><div class="wrap"><h2>${w('when')}</h2><p class="sub">${w('strip')}${rows[0].y<1800?' '+w('strip2'):''}</p><div class="dots" id="dots"></div></div></section>
 <section class="band" id="browse"><div class="wrap"><h2>${w('allB')}</h2>${two?`<div class="seg">${[['zh','zhA'],['en','enA']].map(([g,k])=>`<button data-grp="${g}">${w(k)} (${n(g)})</button>`).join('')}</div>`:''}${form()}<div id="res"></div></div></section></div>`;}

// Every book is one dot in the column for its year; dots shrink until the tallest column fits.
let cols=[];
function drawDots(){const el=$('dots');if(!el)return;const rows=sorted(cur),W0=el.clientWidth,z=zi(),pad=14;
 let at=pos,tk=ticks.map(([y,e,c])=>[y,z?c.replace('公元前','前\n'):e.replace(' ','\n')]);
 if(rows[0].y>=1800){const a=Math.floor(rows[0].y/20)*20,st=2020-a>100?40:20;at=y=>(y-a)/(2025-a)*100;tk=[];for(let y=a;y<=2020;y+=st)tk.push([y,''+y])}
 let p,m,top;
 for(p of [16,14,12,10,9,8,7]){m=new Map();for(const b of rows){const c=Math.round(at(b.y)/100*(W0-2*pad)/p);m.set(c,[...(m.get(c)||[]),b])}top=Math.max(...[...m.values()].map(a=>a.length));if(top*p<=240)break}
 cols=[...m.values()];const H=top*p+4,d=p-2,span=a=>a.length>1&&a[0].y!==a[a.length-1].y?yrl(a[0])+' … '+yrl(a[a.length-1]):yrl(a[0]);el.style.height=H+48+'px';
 el.innerHTML=[...m].map(([c,a],i)=>`<button class="dcol" style="left:${pad+c*p-p/2}px;top:0;width:${p}px;height:${H}px;gap:2px;padding-bottom:3px" ${ref(a[0],'D:'+i)} data-tip="${esc(span(a))}" aria-label="${esc(span(a))}: ${a.length}">${`<i style="width:${d}px;height:${d}px"></i>`.repeat(a.length)}</button>`).join('')+
 `<hr style="top:${H}px">`+tk.map(([y,s])=>`<span class="tk" style="left:${pad+at(y)/100*(W0-2*pad)}px;top:${H+9}px">${s}</span>`).join('');}
new ResizeObserver(drawDots).observe(main);

// ---------- search box, filters and the list under them ----------
// F holds what the reader has chosen: q words, t topic, e era, r region, c copies, o order, g author group, n rows shown
const PAGE=()=>cur==='overview'?6:20;
const blank=()=>({q:'',t:'',e:'',r:'',c:'',o:'',g:'zh',n:PAGE()});
let F=blank(),hits=[];
function form(){const z=zi(),opt=(k,first,list)=>`<select data-f="${k}" aria-label="${first}"><option value="">${first}</option>${list.map(([v,s])=>`<option value="${v}">${esc(s)}</option>`).join('')}</select>`;
 return `<div class="find">${pic('i-find')}<input type="search" id="q" data-f="q" autocomplete="off" placeholder="${w('findP')}" aria-label="${w('findH')}"></div>
 <div class="filt">${cur==='overview'?opt('t',w('allTopics'),topics.map(t=>[t,T[t].s[z]])):opt('o',w('oldest1'),[['new',w('newest1')]])}${opt('e',w('allEras'),ERAS.map((e,i)=>[i,e[0][z]]))}${opt('r',w('allRegs'),REG.map((r,i)=>[i,reg(r)]))}${opt('c',w('anyCopy'),[['1',w('freeOnly')]])}</div>`;}
const setForm=()=>{main.querySelectorAll('[data-f]').forEach(e=>e.value=F[e.dataset.f])};
const words=b=>b.words??=[b.ti,b.zt,b.au,b.za,b.co,COUNTRIES[b.co][0],b.la,LANGUAGES[b.la]].join(' ').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function browse(){const res=$('res');if(!res)return;const v=F.q.trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),here=cur!=='overview',z=zi();
 hits=all.filter(b=>(here?b.t===cur&&(cur!=='n'||b.g===F.g):!F.t||b.t===F.t)&&(F.e===''||eraOf(b.y)===+F.e)&&(F.r===''||b.rg===REG[F.r])&&(!F.c||b.free)&&words(b).includes(v));
 if(F.o)hits.reverse();
 main.querySelectorAll('[data-grp]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.grp===F.g));
 const on=v||F.t||F.e!==''||F.r!==''||F.c||F.o,text=b=>!here?'':b.inf?(z?b.zi:b.inf):(z?b.zb:b.ab);
 res.innerHTML=`<div class="tally"><span>${hits.length.toLocaleString('en')} ${w('found')}</span>${on?`<button id="clear">${w('clear')}</button>`:''}</div>`+
 (hits.length?`<ol class="list">${hits.slice(0,F.n).map((b,n)=>row(b,here?n+1:0,'Q',text(b))).join('')}</ol>${hits.length>F.n?`<button id="more">${w('more1')}</button>`:''}`:`<p class="sub">${w('none')}</p>`);}

// Which books the Previous and Next buttons walk through.
function seqFor(s){const[a,p,q]=s.split(':');
 if(a==='Q')return hits.slice();if(a==='D')return cols[p];
 if(a==='E')return all.filter(b=>eraOf(b.y)===+p);
 if(a==='R')return all.filter(b=>b.rg===REG[p]);
 if(a==='X')return all.filter(b=>b.t===p&&eraOf(b.y)===+q);
 return all;}

// ---------- drawing the page ----------
tb.innerHTML=Object.keys(T).map(t=>`<button role="tab" data-t="${t}" style="--k:${T[t].k}"></button>`).join('');
function render(smooth){
 document.documentElement.lang=lang==='zh'?'zh-Hans':'en';
 document.title=w('h1');$('h1').textContent=w('h1');
 $('l-en').setAttribute('aria-pressed',lang==='en');$('l-zh').setAttribute('aria-pressed',lang==='zh');
 for(const b of tb.children){const t=b.dataset.t;b.textContent=T[t].s[zi()];b.setAttribute('aria-selected',t===cur);b.tabIndex=t===cur?0:-1;
  if(t===cur)tb.scrollTo({left:b.offsetLeft-tb.clientWidth/2+b.offsetWidth/2,behavior:smooth&&!matchMedia('(prefers-reduced-motion:reduce)').matches?'smooth':'instant'})}
 main.innerHTML=cur==='overview'?overview():topic(cur);
 $('tip').hidden=true;drawDots();if(dlg.open)fill();
 browse();
}
function show(t,push){if(!T[t])t='overview';if(t!==cur)F=blank();cur=t;if(push&&location.hash!=='#'+slug[t])history.replaceState(null,'','#'+slug[t]);render(push);main.scrollTop=0;}
tb.addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(b.dataset.t,1)});
tb.addEventListener('keydown',e=>{if(!/Arrow(Left|Right)/.test(e.key))return;const bs=[...tb.children],c=bs.indexOf(document.activeElement);if(c<0)return;const n=(c+(e.key==='ArrowRight'?1:-1)+bs.length)%bs.length;show(bs[n].dataset.t,1);tb.children[n].focus()});
main.addEventListener('click',e=>{const q=s=>e.target.closest(s);let g;
 if(g=q('[data-go]')){$('shelf').scrollBy({left:g.dataset.go*$('shelf').clientWidth*.8,behavior:'smooth'});return}
 if(g=q('[data-bay]')){const s=$('shelf'),x=s.querySelectorAll('.bay')[g.dataset.bay];s.scrollLeft+=x.getBoundingClientRect().left-s.parentElement.querySelector('h2').getBoundingClientRect().left;return}
 if(g=q('[data-era]')){F=blank();F.e=g.dataset.era;setForm();browse();$('browse').scrollIntoView({behavior:'smooth'});return}
 if(g=q('[data-grp]')){F.g=g.dataset.grp;F.n=PAGE();setForm();browse();return}
 if(q('#more')){F.n+=40;browse();return}
 if(q('#clear')){F={...blank(),g:F.g};setForm();browse();return}
 if((g=q('#dots'))&&!q('.dcol')){const x=e.clientX,cs=[...g.querySelectorAll('.dcol')],d=c=>{const r=c.getBoundingClientRect();return Math.abs(r.left+r.width/2-x)};if(cs.length)g=cs.reduce((a,c)=>d(c)<d(a)?c:a);openFrom(g);return}
 const el=q('[data-b]');if(el)openFrom(el)});
const openFrom=el=>{const b=B[el.dataset.b];$('tip').hidden=true;if(b)openBook(b,seqFor(el.dataset.seq))};
main.addEventListener('input',e=>{const k=e.target.dataset.f;if(!k)return;F[k]=e.target.value;F.n=PAGE();browse()});

// Hover or focus on a chart shows which books are inside.
const tip=$('tip');
function hint(e){const el=e.target.closest?.('[data-tip]');if(!el||(e.type==='pointerover'&&e.pointerType!=='mouse')||(e.type==='focusin'&&!el.matches(':focus-visible'))){tip.hidden=true;return}
 const m=seqFor(el.dataset.seq);
 tip.innerHTML=`<b>${esc(el.dataset.tip)}</b>${m.slice(0,4).map(b=>esc(title(b))).join('<br>')}${m.length>4?`<br>+${m.length-4}`:''}`;
 tip.hidden=false;const r=el.getBoundingClientRect(),h=tip.offsetHeight,wd=tip.offsetWidth;
 tip.style.left=Math.max(8,Math.min(innerWidth-wd-8,r.left+r.width/2-wd/2))+'px';tip.style.top=(r.top-h-8>8?r.top-h-8:r.bottom+8)+'px';}
main.addEventListener('pointerover',hint);main.addEventListener('focusin',hint);
main.addEventListener('pointerleave',()=>tip.hidden=true);main.addEventListener('scroll',()=>tip.hidden=true,{passive:true});

const setLang=l=>{const y=main.scrollTop;lang=l;try{localStorage.setItem('books-lang',l)}catch(e){}render();main.scrollTop=y};
$('l-en').onclick=()=>setLang('en');
$('l-zh').onclick=()=>setLang('zh');
const fromHash=()=>show(unslug[location.hash.slice(1)]||'overview');
addEventListener('hashchange',fromHash);fromHash();
}
