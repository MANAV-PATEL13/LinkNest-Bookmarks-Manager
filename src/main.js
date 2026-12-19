import './style.css';import {createBookmarkSelection} from './selection.js';
const seed = { pages:[{id:'home',name:'Home'}], activePage:'home', boards:[  {id:'workspace',page:'home',title:'My Workspace',links:[['Gmail','https://mail.google.com','✉️'],['Google Docs','https://docs.google.com','📘'],['ChatGPT','https://chatgpt.com','◉'],['Google Calendar','https://calendar.google.com','🗓️'],['Notion','https://notion.so','◻️'],['WhatsApp Web','https://web.whatsapp.com','🟢']]},  {id:'notes',page:'home',title:'Notes & Docs',links:[['Evernote','https://evernote.com','🐘'],['Obsidian','https://obsidian.md','💎'],['Google Keep','https://keep.google.com','🟨']]},  {id:'communication',page:'home',title:'Communication',links:[['Slack','https://slack.com','💬'],['Discord','https://discord.com','🎮'],['Zoom','https://zoom.us','🔵']]},  {id:'finance',page:'home',title:'Finance',links:[['PayPal','https://paypal.com','🔹'],['Wise','https://wise.com','💚'],['Coinbase','https://coinbase.com','🔵']]},  {id:'ai',page:'home',title:'AI Tools',links:[['Claude','https://claude.ai','✳️'],['Perplexity','https://perplexity.ai','✦'],['Gemini','https://gemini.google.com','💠']]},  {id:'cloud',page:'home',title:'Cloud Storage',links:[['Google Drive','https://drive.google.com','🔺'],['Dropbox','https://dropbox.com','📦'],['OneDrive','https://onedrive.live.com','☁️']]},  {id:'social',page:'home',title:'Social Media',links:[['Instagram','https://instagram.com','📸'],['LinkedIn','https://linkedin.com','🔷'],['Reddit','https://reddit.com','🟠']]},  {id:'tools',page:'home',title:'Everyday Tools',links:[['Google Maps','https://maps.google.com','📍'],['YouTube','https://youtube.com','▶️'],['GitHub','https://github.com','🐙']]} ],trash:[],theme:'dark',privacy:false,wallpaper:null,wallpaperByTheme:{dark:'/wallpaper/dark/10003.webp',light:'/wallpaper/light/10025.webp'},wallpaperMotionByTheme:{dark:false,light:false},wallpaperStyles:{dark:{primary:'#A8A8A8',boardColor:'#1B1C17',opacity:50,blur:16},light:{primary:'#E29C89',boardColor:'#4F3C2B',opacity:50,blur:16}},clockStyle:'digital',showClock:false,clockPosition:{x:68,y:110},weather:{city:'Vallabh Vidyanagar',latitude:22.55,longitude:72.93,source:'city'},weatherPosition:{x:68,y:215},weatherPages:[],showWeather:false,todos:[],todoPosition:{x:68,y:320},showTodo:false,compactMode:false,groupTools:false,hideExtra:false,visibleBeforeHide:10,shortTitles:true,openNewTab:true,pinnedPageIds:['home']};
let storedData={};
let data;try{storedData=JSON.parse(localStorage.bookmarkWorkspace||'{}');data={...seed,...storedData};}catch{data=structuredClone(seed)}
const legacyPinnedPage=storedData.pinnedPageId;
data.pinnedPageIds=[...new Set((Array.isArray(storedData.pinnedPageIds)?storedData.pinnedPageIds:legacyPinnedPage?[legacyPinnedPage]:Array.isArray(seed.pinnedPageIds)?seed.pinnedPageIds:[]).filter(id=>data.pages.some(item=>item.id===id)))];delete data.pinnedPageId;
if(!Array.isArray(data.weatherPages)||(data.showWeather&&!data.weatherPages.length))data.weatherPages=data.showWeather?[data.activePage||'home']:[];
if(!Array.isArray(storedData.pinnedPageIds)||legacyPinnedPage)localStorage.setItem('bookmarkWorkspace',JSON.stringify(data));
data.boards.forEach((board,index)=>{if(board.columnIndex==null){board.columnIndex=index%4;board.columnOrder=Math.floor(index/4)}});
if((data.uiLayoutVersion||0)<2){data.showClock=false;
data.showWeather=false;
data.showTodo=false;
if(data.wallpaperByTheme?.dark==='/wallpaper/dark/10041.jpg')data.wallpaperByTheme.dark='/wallpaper/dark/10003.webp';
if(data.wallpaperStyles?.dark?.primary==='#429B65'&&data.wallpaperStyles.dark.boardColor==='#172B2A')data.wallpaperStyles.dark={primary:'#A8A8A8',boardColor:'#1B1C17',opacity:50,blur:16};
data.uiLayoutVersion=2;
data.boards.forEach((board,index)=>{if(board.columnIndex==null)board.columnIndex=index%4;
if(board.columnOrder==null)board.columnOrder=Math.floor(index/4)});localStorage.setItem('bookmarkWorkspace',JSON.stringify(data));}
const save=()=>localStorage.setItem('bookmarkWorkspace',JSON.stringify(data));
const migrateWallpaperPath=value=>typeof value==='string'&&value.startsWith('/wallpaper/')?value.replace(/\.jpg$/i,'.webp'):value;
const originalWallpaperPath=data.wallpaper;
let wallpaperPathsChanged=false;
data.wallpaper=migrateWallpaperPath(data.wallpaper);wallpaperPathsChanged=data.wallpaper!==originalWallpaperPath;
for(const [theme,path] of Object.entries(data.wallpaperByTheme||{})){const migrated=migrateWallpaperPath(path);
if(migrated!==path){data.wallpaperByTheme[theme]=migrated;wallpaperPathsChanged=true}}
if(wallpaperPathsChanged)save();
const selection=createBookmarkSelection({getData:()=>data,save,render});
let query='';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const iconPaths={ search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>', more:'<circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/>', add:'<path d="M12 5v14M5 12h14"/>', addCircle:'<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>', bookmarkAdd:'<path d="M6 4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v17l-6-4-6 4z"/><path d="M12 7v6m-3-3h6"/>', grip:'<circle cx="8" cy="5" r="1"/><circle cx="16" cy="5" r="1"/><circle cx="8" cy="12" r="1"/><circle cx="16" cy="12" r="1"/><circle cx="8" cy="19" r="1"/><circle cx="16" cy="19" r="1"/>', link:'<path d="M10 13a5 5 0 0 0 7.07 0l3-3A5 5 0 0 0 13 2.93l-1.72 1.72M14 11a5 5 0 0 0-7.07 0l-3 3A5 5 0 0 0 11 21.07l1.72-1.72"/>', external:'<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/>', copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>', refresh:'<path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.5 9a7 7 0 0 1 11.6-2L20 12M4 12l2.9 5a7 7 0 0 0 11.6-2"/>', edit:'<path d="m15 5 4 4M4 20l4-.8L19 8a2.1 2.1 0 0 0-3-3L5 16z"/>', trash:'<path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6"/>', download:'<path d="M12 3v12m-5-5 5 5 5-5M4 17v3h16v-3"/>', import:'<path d="M12 16V4m-5 5 5-5 5 5M4 16v4h16v-4"/>', image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="m21 15-5-5L5 20"/>', grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',  eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path d="m4 4 16 16"/>', settings:'<path d="M4 21v-7m0-4V3m8 18v-9m0-4V3m8 18v-5m0-4V3"/><path d="M2 14h4m4-6h4m4 8h4"/>', user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>', phone:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>', globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>', help:'<circle cx="12" cy="12" r="9"/><path d="M9.6 9a2.5 2.5 0 1 1 4.5 1.5c-.8 1-2.1 1.2-2.1 2.8M12 17h.01"/>', close:'<path d="m6 6 12 12M18 6 6 18"/>', fullscreen:'<path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m13-5v3a2 2 0 0 1-2 2h-3"/>', compress:'<path d="M8 3v5H3m13-5v5h5M3 16h5v5m13-5h-5v5"/>', sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>', moon:'<path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z"/>', restore:'<path d="M3 12a9 9 0 1 0 2.6-6.4L3 8"/><path d="M3 3v5h5m4-1v5l3 2"/>',  drop:'<path d="M12 4v11m-5-5 5 5 5-5M5 20h14"/>',  chevronUp:'<path d="m6 15 6-6 6 6"/>',  chevronDown:'<path d="m6 9 6 6 6-6"/>',  check:'<path d="m5 12 4 4L19 6"/>',  move:'<path d="M12 3v18M3 12h18M8 7l4-4 4 4M8 17l4 4 4-4M7 8l-4 4 4 4m10-8 4 4-4 4"/>',  pin:'<path d="M8 3h8l-1 5 3 3v2H6v-2l3-3-1-5zm4 10v8"/>'};
const icon=(name,extra='')=>`<svg class="ui-icon ${extra}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name]||iconPaths.help}</svg>`;
function boardMarkup(b){ const matches=b.links.map((l,i)=>({l,i})).filter(({l})=>!query||l[0].toLowerCase().includes(query.toLowerCase())||l[1].toLowerCase().includes(query.toLowerCase()));
const expanded=!!data.expandedBoards?.[b.id],filtered=data.hideExtra&&!expanded?matches.slice(0,Number(data.visibleBeforeHide)||10):matches;
return `<article class="board" data-board="${b.id}"><div class="board-head"><h2 class="board-title" draggable="true" data-board-drag-handle="${b.id}">${esc(b.title)}</h2><div class="board-head-actions"><button class="board-quick-add" data-board-quick-add="${b.id}" title="Add URL to this board" aria-label="Add URL">${icon('add')}</button><button class="more" data-boardmenu="${b.id}" aria-label="Board options" aria-expanded="false">${icon('more')}</button><div class="board-context-menu" data-board-context="${b.id}" hidden><button data-board-action="open" data-board-id="${b.id}">${icon('external','menu-icon')}Open All URLs in New Tabs</button><button data-board-action="copy" data-board-id="${b.id}">${icon('copy','menu-icon')}Copy All URLs</button><button data-board-action="fetch" data-board-id="${b.id}">${icon('refresh','menu-icon')}Fetch All Titles</button><button data-board-action="edit" data-board-id="${b.id}">${icon('edit','menu-icon')}Edit Board</button><div class="menu-divider"></div><button class="danger" data-board-action="delete" data-board-id="${b.id}">${icon('trash','menu-icon')}Delete Board</button></div></div></div><div class="link-list">${filtered.map(({l,i})=>`<div class="link-row ${selection.isSelected(b.id,i)?'is-selected':''}" draggable="true" data-link-board="${b.id}" data-link-index="${i}"><a href="${esc(l[1])}" target="${data.openNewTab===false?'_self':'_blank'}" rel="noreferrer"><img class="favicon" data-favicon="${esc(l[1])}" alt="" loading="lazy"><span class="link-title">${esc(l[0])}</span>${icon('external','link-open-icon')}</a><button class="edit-link" data-edit="${b.id}:${i}" title="Edit bookmark" aria-label="Edit bookmark">${icon('edit')}</button><button class="remove-link" data-remove="${b.id}:${i}" title="Move to trash" aria-label="Move bookmark to trash">${icon('close')}</button></div>`).join('')}${filtered.length===0?'<div class="empty">No matching links</div>':''}${data.hideExtra&&matches.length>(Number(data.visibleBeforeHide)||10)?`<button class="more-hidden" data-expand="${b.id}">${expanded?'Show less':`Show ${matches.length-filtered.length} more`}</button>`:''}</div><form class="quick-link-form" data-quick-link-form="${b.id}" hidden><input type="url" name="url" placeholder="https://example.com" aria-label="Website URL" required><button class="quick-link-submit" type="submit">Add Link</button><button class="quick-link-cancel" type="button" data-quick-cancel="${b.id}">Cancel</button></form></article>`;}
function weatherWidgetMarkup(){return `<article class="board weather-board-widget" id="weather" aria-label="Current weather" draggable="true" data-weather-drag-handle><div class="weather-board-header"><span class="weather-card-icon">${icon('sun')}</span><div><strong>Weather</strong><small class="weather-city">${esc(data.weather?.city||'Choose a location')}</small></div><button class="weather-edit" id="weatherEdit" title="Weather settings" aria-label="Weather settings">${icon('settings')}</button></div><div class="weather-board-current"><span class="weather-icon" aria-hidden="true">${icon('sun')}</span><strong class="weather-temp">--&#176;</strong></div><div class="weather-condition">Loading weather...</div><a class="weather-credit" href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo</a></article>`}
function render(){ const page=data.activePage,boards=data.boards.filter(b=>b.page===page);
document.documentElement.dataset.theme=data.theme;
document.documentElement.dataset.compact=data.compactMode?'true':'false';
document.documentElement.dataset.groupTools=data.groupTools?'true':'false';
document.documentElement.dataset.shortTitles=data.shortTitles?'true':'false';
document.documentElement.dataset.privacy=data.privacy?'true':'false';
const wallpaperStyle=data.wallpaperStyles?.[data.theme]||{};
document.documentElement.style.setProperty('--accent',wallpaperStyle.primary||(data.theme==='dark'?'#A8A8A8':'#AA9374'));
document.documentElement.style.setProperty('--board-color',wallpaperStyle.boardColor||(data.theme==='dark'?'#1B1C17':'#ECECEA'));
document.documentElement.style.setProperty('--board-opacity',(Number(wallpaperStyle.opacity??50)/100).toString());
document.documentElement.style.setProperty('--board-blur',`${Number(wallpaperStyle.blur??16)}px`);
const boardCounts=[0,1,2,3,4,5].map(column=>boards.filter(board=>Number(board.columnIndex??0)===column).length);
const hasWeatherWidget=data.weatherPages.includes(page);
const weatherColumn=hasWeatherWidget?(data.weatherColumnByPage?.[page]??boardCounts.indexOf(Math.max(...boardCounts))):-1;
const columns=[0,1,2,3,4,5].map(column=>{   const columnBoards=boards.filter(board=>Number(board.columnIndex??0)===column).sort((a,b)=>(a.columnOrder??0)-(b.columnOrder??0));
const weatherIndex=Math.floor(columnBoards.length/2);
const cards=columnBoards.map((board,index)=>`${hasWeatherWidget&&weatherColumn===column&&index===weatherIndex?weatherWidgetMarkup():''}${boardMarkup(board)}`).join('');
const weatherAtEnd=hasWeatherWidget&&weatherColumn===column&&weatherIndex>=columnBoards.length?weatherWidgetMarkup():'';
return `<div class="board-column" data-column="${column}">${cards}${weatherAtEnd}${column===0?`<button class="add-board-placeholder" id="addBoard">${icon('addCircle')} ADD BOARD</button>`:''}</div>`;  }).join('');
const pinnedPages=data.pages.filter(item=>data.pinnedPageIds.includes(item.id));
const otherPages=data.pages.filter(item=>!data.pinnedPageIds.includes(item.id));
const pageCarousel=otherPages.map(item=>`<button class="page ${item.id===page?'active':''}" data-page="${item.id}" title="${esc(item.name)}">${esc(item.name)}</button>`).join('');
const pinnedPageTabs=`<div class="pinned-page"><button class="page-pin" id="choosePinnedPage" title="Choose pinned pages" aria-label="Choose pinned pages">${icon('pin')}</button>${pinnedPages.map(item=>`<button class="page ${item.id===page?'active':''}" data-page="${item.id}" title="${esc(item.name)}">${esc(item.name)}</button>`).join('')}</div>`;
document.querySelector('#app').innerHTML=`<header class="top"><nav class="pages" aria-label="Pages">${pinnedPageTabs}<span class="page-divider" aria-hidden="true"></span><div class="page-scroll" tabindex="0" aria-label="Other pages">${pageCarousel}</div><span class="page-divider" aria-hidden="true"></span><button class="icon addpage" title="Add page" aria-label="Add page">${icon('add')}</button></nav></header>   <main><section class="welcome"><div class="welcome-side"><label class="search"><span>${icon('search')}</span><input id="search" placeholder="Search bookmarks." value="${esc(query)}"><kbd>Ctrl K</kbd></label></div></section><section class="board-grid">${columns}</section>${boards.length===0?'<div class="empty-state">No boards on this page yet. Add one to start collecting links.</div>':''}  <div class="bottom-tool-dock" id="bottomToolDock"><button class="dock-peek" id="dockToggle" title="Show tools" aria-label="Show tools" aria-expanded="false">${icon('chevronUp')}</button><aside class="dock"><button title="Add bookmark" id="quickAdd">${icon('bookmarkAdd')}</button><button title="Export backup" id="exportBtn">${icon('download')}</button><button title="Wallpaper gallery" id="wallpaperBtn">${icon('image')}</button><button title="Search" id="searchDock" aria-label="Search">${icon('search')}</button>${data.groupTools?`<details class="dock-group"><summary title="More tools">${icon('more')}</summary><div class="dock-menu"><button title="Import bookmarks" id="importBtn">${icon('import')}</button><button title="Compact layout" id="layoutBtn">${icon('grid')}</button><button title="Trash" id="trash">${icon('trash')}</button><button title="Privacy mode" id="privacy">${icon('eye')}</button><button title="Select bookmarks" id="selectMode" aria-label="Select bookmarks" aria-pressed="${selection.isActive()}">${icon('check')}</button></div></details>`:`<button title="Import bookmarks" id="importBtn">${icon('import')}</button><button title="Compact layout" id="layoutBtn">${icon('grid')}</button><button title="Trash" id="trash">${icon('trash')}</button><button title="Privacy mode" id="privacy">${icon('eye')}</button><button title="Select bookmarks" id="selectMode" aria-label="Select bookmarks" aria-pressed="${selection.isActive()}">${icon('check')}</button>`}<button title="Settings" id="customize">${icon('settings')}</button></aside></div>  ${selection.toolbarMarkup()}<input type="file" id="fileInput" accept=".html,.json,.txt,.csv" hidden><input type="file" id="wallpaperFile" accept="image/*" hidden><input type="file" id="liveWallpaperFile" accept="video/mp4,video/webm,image/gif,image/webp,image/apng" hidden><div id="modal"></div>`;
document.querySelector('#privacy').classList.toggle('privacy-active',data.privacy);
document.querySelector('#privacy').setAttribute('aria-pressed',String(data.privacy));  bind();bindBoardDrag();}
function bindBoardDrag(){ const grid=document.querySelector('.board-grid');
if(!grid)return;
let dragged=null,marker=null,draggingWeather=false;
const columnAt=e=>{const direct=e.target.closest('.board-column');
if(direct)return direct;
const rect=grid.getBoundingClientRect();
if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)return null;
const columns=[...grid.querySelectorAll('.board-column')];
return columns.reduce((best,column)=>{const bounds=column.getBoundingClientRect(),distance=Math.abs(e.clientX-(bounds.left+bounds.right)/2);
return !best||distance<best.distance?{column,distance}:best},null)?.column||null};
const clear=()=>{marker?.remove();marker=null;grid.querySelectorAll('.board.dragging,.board-column.drop-target').forEach(el=>el.classList.remove('dragging','drop-target'));
document.querySelectorAll('.board-page-drop-target').forEach(el=>el.classList.remove('board-page-drop-target'));
document.documentElement.classList.remove('board-dragging');dragged=null;draggingWeather=false};
const makeMarker=()=>{if(!marker){marker=document.createElement('div');marker.className='drop-indicator';marker.innerHTML=`<span>${icon('drop')}</span><strong></strong>`}
const board=data.boards.find(item=>item.id===dragged?.dataset.board);marker.querySelector('strong').textContent=`Drop "${draggingWeather?'Weather':board?.title||'board'}" here`;
return marker};
const place=(column,y)=>{const placeholder=makeMarker(),cards=[...column.querySelectorAll(':scope > .board:not(.dragging)')],before=cards.find(card=>y<card.getBoundingClientRect().top+card.getBoundingClientRect().height/2);column.insertBefore(placeholder,before||column.querySelector(':scope > .add-board-placeholder')||null);column.classList.add('drop-target')}; grid.addEventListener('dragstart',e=>{const title=e.target.closest('[data-board-drag-handle]'),weather=e.target.closest('[data-weather-drag-handle]');
if(!title&&!weather)return;draggingWeather=!!weather;dragged=weather?weather:title.closest('.board');
if(!dragged)return;e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',draggingWeather?'weather':dragged.dataset.board);if(!draggingWeather)e.dataTransfer.setData('text/html',dragged.outerHTML);dragged.classList.add('dragging');
document.documentElement.classList.add('board-dragging');
const ghost=document.createElement('div');ghost.className='board-drag-ghost';ghost.textContent=draggingWeather?'Weather':(data.boards.find(item=>item.id===dragged.dataset.board)?.title||'Board');
document.body.append(ghost);e.dataTransfer.setDragImage(ghost,20,18);setTimeout(()=>ghost.remove(),0)}); grid.addEventListener('dragover',e=>{if(!dragged)return;
const column=columnAt(e);
if(!column)return;e.preventDefault();e.dataTransfer.dropEffect='move';grid.querySelectorAll('.board-column.drop-target').forEach(item=>{if(item!==column)item.classList.remove('drop-target')});place(column,e.clientY)}); grid.addEventListener('drop',e=>{if(!dragged)return;
const column=columnAt(e)||marker?.parentElement;
if(!column)return;e.preventDefault();
const moving=dragged;if(draggingWeather){data.weatherColumnByPage??={};data.weatherColumnByPage[data.activePage]=Number(column.dataset.column)}else{column.insertBefore(moving,marker||column.querySelector(':scope > .add-board-placeholder')||null);
for(let col=0;col<6;col++)document.querySelectorAll(`.board-column[data-column="${col}"] > .board`).forEach((card,index)=>{const board=data.boards.find(item=>item.id===card.dataset.board);
if(board){board.columnIndex=col;board.columnOrder=index}})}
save();clear();
render()});  grid.addEventListener('dragend',clear);
document.querySelectorAll('.page[data-page]').forEach(tab=>{tab.addEventListener('dragover',e=>{if(!dragged||tab.dataset.page===data.activePage)return;e.preventDefault();e.dataTransfer.dropEffect='move';tab.classList.add('board-page-drop-target')});tab.addEventListener('dragleave',e=>{if(!tab.contains(e.relatedTarget))tab.classList.remove('board-page-drop-target')});tab.addEventListener('drop',e=>{if(!dragged||tab.dataset.page===data.activePage)return;e.preventDefault();
const moving=data.boards.find(board=>board.id===dragged.dataset.board);
if(!moving)return;
const targetPage=tab.dataset.page,counts=[0,1,2,3,4,5].map(column=>data.boards.filter(board=>board.page===targetPage&&Number(board.columnIndex??0)===column).length),columnIndex=counts.indexOf(Math.min(...counts));moving.page=targetPage;moving.columnIndex=columnIndex;moving.columnOrder=counts[columnIndex];
data.activePage=targetPage;
save();clear();
render()})});}
function closeBoardMenus(){document.querySelectorAll('[data-board-context]').forEach(menu=>{menu.hidden=true;
document.querySelector(`[data-boardmenu="${menu.dataset.boardContext}"]`)?.setAttribute('aria-expanded','false')})}
function bindBoardMenus(){ document.querySelectorAll('[data-boardmenu]').forEach(button=>button.onclick=e=>{e.stopPropagation();
const menu=document.querySelector(`[data-board-context="${button.dataset.boardmenu}"]`),opening=menu?.hidden;closeBoardMenus();
if(menu){menu.hidden=!opening;button.setAttribute('aria-expanded',String(opening))}});
document.querySelectorAll('[data-board-action]').forEach(button=>button.onclick=async()=>{const board=data.boards.find(item=>item.id===button.dataset.boardId);closeBoardMenus();
if(!board)return;
const action=button.dataset.boardAction;
if(action==='open'){openAllBoardLinks(board);return}
if(action==='copy'){copyBoardLinks(board);return}
if(action==='fetch'){fetchBoardTitles(board.id);return}
if(action==='edit'){editBoardModal(board.id);return}
if(action==='delete'){data.trash.push({boardData:board});
data.boards=data.boards.filter(item=>item!==board);
save();
render()}});}
document.addEventListener('pointerdown',event=>{if(!event.target.closest('.board-head-actions'))closeBoardMenus()});
function bindQuickLinkForms(){ document.querySelectorAll('[data-board-quick-add]').forEach(button=>button.onclick=()=>{const form=document.querySelector(`[data-quick-link-form="${button.dataset.boardQuickAdd}"]`);
if(!form)return;
const show=form.hidden;
document.querySelectorAll('[data-quick-link-form]').forEach(other=>other.hidden=true);form.hidden=!show;
if(show)form.querySelector('input').focus()});
document.querySelectorAll('[data-quick-cancel]').forEach(button=>button.onclick=()=>{const form=document.querySelector(`[data-quick-link-form="${button.dataset.quickCancel}"]`);form.hidden=true;form.reset()});
document.querySelectorAll('[data-quick-link-form]').forEach(form=>form.onsubmit=event=>{event.preventDefault();
const board=data.boards.find(item=>item.id===form.dataset.quickLinkForm);
if(!board)return;
let url;try{url=new URL(new FormData(form).get('url').trim());
if(!['http:','https:'].includes(url.protocol))throw Error('Invalid protocol')}catch{const input=form.querySelector('input');input.setCustomValidity('Enter a valid http or https link.');input.reportValidity();return}form.querySelector('input').setCustomValidity('');board.links.push([url.hostname.replace(/^www\./i,''),url.href,'']);
save();
render()});}
function editBoardModal(boardId){const board=data.boards.find(item=>item.id===boardId);
if(!board)return;
modal('Edit Board',`<form id="renameForm"><label>Board title<input name="title" value="${esc(board.title)}" required></label><button class="primary">Save</button></form>`);
document.querySelector('#renameForm').onsubmit=event=>{event.preventDefault();board.title=new FormData(event.target).get('title').trim();
save();
render()}}
function showCopyFallback(board){modal('Copy links',`<p class="muted">Select and copy these links:</p><textarea id="copyLinks" rows="8" readonly>${esc(board.links.map(link=>link[1]).join('\n'))}</textarea>`);
const field=document.querySelector('#copyLinks');field.focus();field.select()}
async function copyBoardLinks(board){const urls=board.links.map(link=>link[1]).join('\n');try{await navigator.clipboard.writeText(urls);
modal('URLs copied',`<p class="muted">Copied ${board.links.length} URLs from “${esc(board.title)}”.</p>`);return}catch{}
const field=document.createElement('textarea');field.value=urls;field.setAttribute('readonly','');field.style.position='fixed';field.style.opacity='0';
document.body.append(field);field.select();
let copied=false;try{copied=document.execCommand('copy')}catch{}field.remove();
if(copied)modal('URLs copied',`<p class="muted">Copied ${board.links.length} URLs from “${esc(board.title)}”.</p>`);else showCopyFallback(board)}
function showOpenFallback(board,links){modal('Open URLs in New Tabs',`<p class="muted">Your browser blocked bulk tab opening on this page. Click the URLs below to open them. In the installed LinkNest extension, Open All opens them directly in new tabs.</p><div class="open-fallback-list">${links.map(link=>`<a href="${esc(link[1])}" target="_blank" rel="noopener noreferrer">${esc(link[0])}<small>${esc(link[1])}</small></a>`).join('')}</div>`)}
async function openAllBoardLinks(board){ const links=board.links.filter(link=>typeof link?.[1]==='string'&&/^https?:\/\//i.test(link[1]));
if(!links.length){modal('Open All URLs in New Tabs','<p class="muted">This board has no valid web URLs yet.</p>');return} const api=globalThis.chrome?.tabs;
if(api?.create){  const failed=[],created=[];
for(let index=0;index<links.length;index++){   const tab=await new Promise(resolve=>{try{api.create({url:links[index][1],active:false},createdTab=>resolve(globalThis.chrome?.runtime?.lastError?null:createdTab||null))}catch{resolve(null)}});
if(tab?.id)created.push(tab);else failed.push(links[index]);  }  if(created.length&&api.update)await new Promise(resolve=>{try{api.update(created[0].id,{active:true},()=>resolve(!globalThis.chrome?.runtime?.lastError))}catch{resolve(false)}});
if(failed.length)showOpenFallback(board,failed);  return; } const blocked=[];
for(const link of links){try{const tab=window.open(link[1],'_blank');
if(tab){try{tab.opener=null}catch{}}else blocked.push(link)}catch{blocked.push(link)}} if(blocked.length)showOpenFallback(board,blocked);}
async function fetchBoardTitles(boardId){ const board=data.boards.find(item=>item.id===boardId),api=globalThis.chrome?.tabs;
if(!board)return;
if(!api?.create||!api?.onUpdated){modal('Fetch titles unavailable','<p class="muted">This action works in the installed browser extension.</p>');return}
if(!board.links.length){modal('Fetch titles','<p class="muted">This board has no links yet.</p>');return} const results=await Promise.all(board.links.map(async(link,index)=>{let tab;try{tab=await api.create({url:link[1],active:false});
if(!tab?.id)return null;
const title=await new Promise(resolve=>{let done=false;
const finish=value=>{if(done)return;done=true;clearTimeout(timer);api.onUpdated.removeListener(listener);resolve(value)};
const listener=(id,change,updated)=>{if(id===tab.id&&change.status==='complete')finish(updated.title)};
const timer=setTimeout(()=>finish(null),18000);api.onUpdated.addListener(listener);api.get(tab.id).then(current=>{if(current.status==='complete')finish(current.title)}).catch(()=>finish(null))});
return title?{index,title}:null}catch{return null}finally{if(tab?.id)try{await api.remove(tab.id)}catch{}}}));
let updated=0;results.forEach(result=>{if(result&&board.links[result.index]){board.links[result.index][0]=result.title;updated++}});
save();
render();
modal('Titles updated',`<p class="muted">Updated ${updated} of ${board.links.length} bookmark titles.</p>`)}
function modal(title,content){document.querySelector('#modal').innerHTML=`<div class="veil"><section class="dialog"><div class="dialog-head"><h3>${title}</h3><button class="close" aria-label="Close">${icon('close')}</button></div>${content}</section></div>`;
document.querySelector('.close').onclick=()=>document.querySelector('#modal').innerHTML='';
document.querySelector('.veil').onclick=e=>{if(e.target.classList.contains('veil'))document.querySelector('#modal').innerHTML=''};}
function bind(){ document.querySelectorAll('[data-page]').forEach(x=>x.onclick=()=>{data.activePage=x.dataset.page;
save();
render()});
const pageStrip=document.querySelector('.page-scroll');
let pageScrollTimer;
const centerTab=()=>{if(!pageStrip)return;clearTimeout(pageScrollTimer);pageScrollTimer=setTimeout(()=>{const tabs=[...pageStrip.querySelectorAll('.page')];
if(!tabs.length)return;
const center=pageStrip.getBoundingClientRect().left+pageStrip.clientWidth/2;
const active=tabs.reduce((best,tab)=>{const box=tab.getBoundingClientRect(),distance=Math.abs((box.left+box.right)/2-center);
return !best||distance<best.distance?{tab,distance}:best},null)?.tab;
if(!active)return;tabs.forEach(tab=>tab.classList.toggle('active',tab===active));
if(data.activePage!==active.dataset.page){data.activePage=active.dataset.page;
save();
render()}},220);};
if(pageStrip){const initial=pageStrip.querySelector(`.page[data-page="${CSS.escape(data.activePage)}"]`);
if(initial){const box=initial.getBoundingClientRect();pageStrip.scrollTo({left:pageStrip.scrollLeft+box.left+box.width/2-(pageStrip.getBoundingClientRect().left+pageStrip.clientWidth/2),behavior:'instant'})}pageStrip.addEventListener('scroll',centerTab,{passive:true});pageStrip.addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){pageStrip.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false});}  document.querySelector('#choosePinnedPage').onclick=pinPageModal;
document.querySelector('.addpage').onclick=()=>{modal('Create a page',`<form id="pageForm"><label>Page name<input name="name" placeholder="e.g. Learning" required></label><button class="primary">Create page</button></form>`);
document.querySelector('#pageForm').onsubmit=e=>{e.preventDefault();
let name=new FormData(e.target).get('name').trim();
if(name){const id=crypto.randomUUID();
data.pages.push({id,name});
data.activePage=id;
save();
render()}}};
document.querySelector('#addBoard').onclick=()=>boardModal();
document.querySelector('#quickAdd').onclick=()=>saveCurrentTab();
document.querySelectorAll('[data-edit]').forEach(x=>x.onclick=()=>{const [id,index]=x.dataset.edit.split(':');linkModal(id,+index)});
document.querySelectorAll('[data-expand]').forEach(x=>x.onclick=()=>{data.expandedBoards=data.expandedBoards||{};
const id=x.dataset.expand;
data.expandedBoards[id]=!data.expandedBoards[id];
save();
render()});
document.querySelectorAll('[data-remove]').forEach(x=>x.onclick=()=>{let [id,n]=x.dataset.remove.split(':');
let b=data.boards.find(v=>v.id===id);selection.onBookmarkRemoved(id,+n);
data.trash.push({board:b.title,link:b.links.splice(+n,1)[0]});
save();
render()}); selection.bind();
const dock=document.querySelector('#bottomToolDock'),dockToggle=document.querySelector('#dockToggle');
dockToggle.onclick=()=>{const open=dock.classList.toggle('dock-open');dockToggle.innerHTML=icon(open?'chevronDown':'chevronUp');dockToggle.setAttribute('aria-expanded',String(open));dockToggle.setAttribute('aria-label',open?'Hide tools':'Show tools');dockToggle.title=open?'Hide tools':'Show tools'};dock.addEventListener('pointerleave',event=>{if(event.pointerType==='mouse'){dock.classList.remove('dock-open');dockToggle.innerHTML=icon('chevronUp');dockToggle.setAttribute('aria-expanded','false');dockToggle.setAttribute('aria-label','Show tools');dockToggle.title='Show tools'}});
document.querySelectorAll('[data-favicon]').forEach(img=>{try{const faviconUrl=globalThis.chrome?.runtime?.getURL?`${chrome.runtime.getURL('_favicon/')}?pageUrl=${encodeURIComponent(img.dataset.favicon)}&size=32`:`https://www.google.com/s2/favicons?domain=${encodeURIComponent(new URL(img.dataset.favicon).hostname)}&sz=64`;img.src=faviconUrl;img.onerror=()=>{img.replaceWith(Object.assign(document.createElement('span'),{className:'favicon fallback-favicon',textContent:'🔗'}))}}catch{img.replaceWith(Object.assign(document.createElement('span'),{className:'favicon fallback-favicon',textContent:'🔗'}))}});  bindBoardMenus();bindQuickLinkForms();
document.querySelector('#privacy').onclick=togglePrivacy;
document.querySelector('#layoutBtn').onclick=()=>{data.compactMode=!data.compactMode;
save();
render()};
document.querySelector('#search').oninput=e=>{query=e.target.value;
const pos=e.target.selectionStart;
render();
document.querySelector('.welcome-side').style.display='block';
const input=document.querySelector('#search');input.closest('.search').classList.add('search-open');input.focus();input.setSelectionRange(pos,pos)};
document.querySelector('#importBtn').onclick=()=>{if(globalThis.chrome?.bookmarks?.getTree)showImportChoices();else document.querySelector('#fileInput').click()};
document.querySelector('#fileInput').onchange=importFile;
document.querySelector('#exportBtn').onclick=()=>download(JSON.stringify(data,null,2),'bookmark-backup.json','application/json');
document.querySelector('#trash').onclick=showTrash;
document.querySelector('#customize').onclick=customizeModal;
document.querySelector('#wallpaperBtn').onclick=()=>document.querySelector('.wallpaper-panel')?document.querySelector('#modal').replaceChildren():wallpaperGallery();
document.querySelector('#searchDock').onclick=()=>{const side=document.querySelector('.welcome-side'),el=side.querySelector('.search'),open=side.style.display!=='block';side.style.display=open?'block':'none';
if(open){el.classList.add('search-open');
document.querySelector('#search').focus()}else el.classList.remove('search-open')};
document.querySelector('.welcome-side .search').onclick=e=>{if(!e.currentTarget.classList.contains('search-open')){e.preventDefault();e.currentTarget.classList.add('search-open');
document.querySelector('#search').focus()}};
document.querySelector('#weatherEdit')?.addEventListener('click',()=>{customizeModal();requestAnimationFrame(()=>(document.querySelector('[data-settings-panel=widgets]')?.click(),document.querySelector('#widgetsSettingsCard')?.scrollIntoView({block:'nearest',behavior:'smooth'})))}); bindTodos();
document.querySelector('#wallpaperFile').onchange=wallpaperSelected;
document.querySelector('#liveWallpaperFile').onchange=liveWallpaperSelected; updateClock();initClockDrag();initTodoDrag();loadWeather();clearInterval(window.clockTimer);
window.clockTimer=setInterval(updateClock,1000);
document.addEventListener('keydown',hotkey,{once:true});}
function updateClock(){const root=document.querySelector('#clock');
if(!root)return;
const now=new Date();root.querySelector('.clock-time').textContent=now.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',second:data.clockStyle==='digital-seconds'?'2-digit':undefined,hour12:true});root.querySelector('.clock-date').textContent=now.toLocaleDateString([], {weekday:'long',month:'long',day:'numeric'});}
function initClockDrag(){const clock=document.querySelector('#clock');
if(!clock)return;
let start=null;clock.querySelector('.drag-handle').onpointerdown=e=>{e.preventDefault();start={x:e.clientX-clock.offsetLeft,y:e.clientY-clock.offsetTop};clock.setPointerCapture(e.pointerId)};clock.onpointermove=e=>{if(!start)return;
const x=Math.max(0,Math.min(innerWidth-clock.offsetWidth,e.clientX-start.x)),y=Math.max(0,Math.min(innerHeight-clock.offsetHeight,e.clientY-start.y));clock.style.left=x+'px';clock.style.top=y+'px'};clock.onpointerup=()=>{if(!start)return;
data.clockPosition={x:parseInt(clock.style.left)||0,y:parseInt(clock.style.top)||0};start=null;
save()}}
function initWeatherDrag(){const el=document.querySelector('#weather');
if(!el)return;
let start=null;el.querySelector('.drag-handle').onpointerdown=e=>{if(e.target.closest('button'))return;e.preventDefault();start={x:e.clientX-el.offsetLeft,y:e.clientY-el.offsetTop};el.setPointerCapture(e.pointerId)};el.onpointermove=e=>{if(!start)return;el.style.left=Math.max(0,Math.min(innerWidth-el.offsetWidth,e.clientX-start.x))+'px';el.style.top=Math.max(0,Math.min(innerHeight-el.offsetHeight,e.clientY-start.y))+'px'};el.onpointerup=()=>{if(!start)return;
data.weatherPosition={x:parseInt(el.style.left)||0,y:parseInt(el.style.top)||0};start=null;
save()}}
function initTodoDrag(){const el=document.querySelector('#todoWidget');
if(!el)return;
let start=null;el.querySelector('.drag-handle').onpointerdown=e=>{e.preventDefault();start={x:e.clientX-el.offsetLeft,y:e.clientY-el.offsetTop};el.setPointerCapture(e.pointerId)};el.onpointermove=e=>{if(!start)return;el.style.left=Math.max(0,Math.min(innerWidth-el.offsetWidth,e.clientX-start.x))+'px';el.style.top=Math.max(0,Math.min(innerHeight-el.offsetHeight,e.clientY-start.y))+'px'};el.onpointerup=()=>{if(!start)return;
data.todoPosition={x:parseInt(el.style.left)||0,y:parseInt(el.style.top)||0};start=null;
save()}}
function bindTodos(){const form=document.querySelector('#todoForm');
if(!form)return;form.onsubmit=e=>{e.preventDefault();
const text=new FormData(form).get('task').trim();
if(text){data.todos.unshift({text,done:false});
save();
render()}};
document.querySelectorAll('[data-todo-done]').forEach(x=>x.onchange=()=>{data.todos[+x.dataset.todoDone].done=x.checked;
save();
render()});
document.querySelectorAll('[data-todo-delete]').forEach(x=>x.onclick=()=>{data.todos.splice(+x.dataset.todoDelete,1);
save();
render()})}
const weatherLabel=code=>code===0?'Clear':code<=3?'Partly cloudy':code<=48?'Fog':code<=67?'Rain':code<=77?'Snow':code<=82?'Showers':code<=86?'Snow showers':code>=95?'Thunderstorm':'Cloudy';
const weatherSymbol=code=>code===0?'\u2600':code<=3?'\u26C5':code<=48?'\u{1F32B}':code<=67?'\u{1F327}':code<=77?'\u{1F328}':code<=86?'\u{1F326}':code>=95?'\u{1F329}':'\u2601';
async function refreshWeatherPreview(){const root=document.querySelector('#widgetsSettingsCard'),{latitude,longitude}=data.weather||{};
if(!root||!Number.isFinite(Number(latitude))||!Number.isFinite(Number(longitude)))return;try{const url=`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=auto`,response=await fetch(url);
if(!response.ok)throw Error();
const result=await response.json();
if(!root.isConnected)return;root.querySelector('.preview-temp').textContent=`${Math.round(result.current.temperature_2m)}\u00B0`;root.querySelector('.preview-city').textContent=data.weather.city||'My location';root.querySelector('.preview-weather-icon').textContent=weatherSymbol(result.current.weather_code);root.querySelector('.preview-summary').textContent=`${weatherLabel(result.current.weather_code)} | High ${Math.round(result.daily.temperature_2m_max[0])}\u00B0 | Low ${Math.round(result.daily.temperature_2m_min[0])}\u00B0`}catch{if(root.isConnected)root.querySelector('.preview-summary').textContent='Weather preview unavailable'}}
async function loadWeather(){if(!data.weatherPages.includes(data.activePage))return;
const el=document.querySelector('#weather');
if(!el)return;try{const {latitude,longitude}=data.weather||{};
if(!Number.isFinite(Number(latitude))||!Number.isFinite(Number(longitude)))throw Error('Location missing');
const url=`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&timezone=auto`;
const response=await fetch(url);
if(!response.ok)throw Error('Weather request failed');
const weather=await response.json(),current=weather.current,daily=weather.daily;
if(!current||!daily)throw Error('Weather data missing');el.querySelector('.weather-temp').textContent=`${Math.round(current.temperature_2m)}\u00B0`;el.querySelector('.weather-icon').textContent=weatherSymbol(current.weather_code);el.querySelector('.weather-condition').textContent=`${weatherLabel(current.weather_code)}  ·  H ${Math.round(daily.temperature_2m_max[0])}\u00B0  L ${Math.round(daily.temperature_2m_min[0])}\u00B0`;el.title=`Feels like ${Math.round(current.apparent_temperature)}\u00B0 · Humidity ${current.relative_humidity_2m}% · Wind ${Math.round(current.wind_speed_10m)} km/h`;}catch{el.querySelector('.weather-temp').textContent='--\u00B0';el.querySelector('.weather-condition').textContent='Weather unavailable';el.title='Weather unavailable. Check your internet connection.'}}
async function weatherModal(){modal('Weather location',`<form id="weatherForm"><label>City or town<input name="city" value="${esc(data.weather.city)}" placeholder="e.g. Anand" required></label><button class="primary">Find location</button><p class="muted">Uses Open-Meteo for location search and live conditions. No API key needed.</p></form>`);
document.querySelector('#weatherForm').onsubmit=async e=>{e.preventDefault();
const btn=e.target.querySelector('button');btn.disabled=true;btn.textContent='Searching…';try{const city=new FormData(e.target).get('city').trim();
const geo=await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`).then(r=>r.json());
if(!geo.results?.length)throw Error('Location not found');
const x=geo.results[0];
data.weather={city:[x.name,x.admin1,x.country].filter(Boolean).slice(0,2).join(', '),latitude:x.latitude,longitude:x.longitude};
save();
render()}catch{btn.disabled=false;btn.textContent='Find location';
let msg=e.target.querySelector('.error');
if(!msg){msg=document.createElement('p');msg.className='error';e.target.append(msg)}msg.textContent='Location was not found or weather service is unavailable.'}}}
function pinPageModal(){modal('Pinned pages',`<p class="muted">Choose the pages that stay visible while you slide through the others.</p><div class="pin-page-options">${data.pages.map(item=>{const pinned=data.pinnedPageIds.includes(item.id);
return `<button class="pin-page-choice ${pinned?'selected':''}" data-pin-page="${item.id}" aria-pressed="${pinned}">${icon(pinned?'pin':'globe')}<span>${esc(item.name)}</span><small>${pinned?'Pinned':'Pin page'}</small></button>`}).join('')}</div>`);
document.querySelectorAll('[data-pin-page]').forEach(button=>button.onclick=()=>{const id=button.dataset.pinPage;
data.pinnedPageIds=data.pinnedPageIds.includes(id)?data.pinnedPageIds.filter(item=>item!==id):[...data.pinnedPageIds,id];
save();
render();pinPageModal()})}
function customizeModal(){ const toggle=(id,title,description,checked)=>`<label class="setting-row"><span><strong>${title}</strong><small>${description}</small></span><input type="checkbox" id="${id}" ${checked?'checked':''}></label>`;
const pageOptions=data.pages.map(item=>`<option value="${item.id}" ${item.id===data.activePage?'selected':''}>${esc(item.name)}</option>`).join(''),weatherSource=data.weather?.source||'city';
const widgetsSettings=`<section class="settings-card widgets-settings" id="widgetsSettingsCard"><h3>WIDGETS</h3><article class="widget-catalog-card"><div class="weather-widget-preview"><span class="preview-weather-icon">${icon('sun')}</span><div><strong class="preview-temp">--&#176;</strong><span class="preview-city">${esc(data.weather?.city||'Choose a city')}</span></div><small class="preview-summary">Live weather preview</small></div><div class="widget-catalog-info"><div><strong>Weather</strong><small>Current temperature and today's high and low.</small></div><span class="open-meteo-label">Open-Meteo</span></div><label class="widget-page-picker"><span>Add to page</span><select id="weatherPageTarget">${pageOptions}</select><button type="button" id="addWeatherWidget">Add</button></label></article><div class="widget-location-settings"><label class="widget-source-picker"><span>Location source</span><select id="weatherSource"><option value="city" ${weatherSource==='city'?'selected':''}>Choose a city</option><option value="device" ${weatherSource==='device'?'selected':''}>Use my current location</option></select></label><form id="weatherCityForm" ${weatherSource==='city'?'':'hidden'}><input name="city" value="${weatherSource==='city'?esc(data.weather?.city||''):''}" placeholder="Search city or town" aria-label="Search city or town"><button type="submit">Find city</button></form><div id="weatherDeviceControls" ${weatherSource==='device'?'':'hidden'}><p class="muted">Share your device location to get local weather. Your coordinates stay in this browser.</p><button type="button" id="useCurrentLocation">Use current location</button></div><p class="weather-location-error" id="weatherLocationError" hidden></p></div><div class="installed-widgets"><strong>Added to pages</strong>${data.weatherPages.length?data.weatherPages.map(id=>{const pageInfo=data.pages.find(item=>item.id===id);
return pageInfo?`<div class="installed-widget-row"><span>${esc(pageInfo.name)} <small>Weather</small></span><button type="button" data-remove-weather-widget="${id}" aria-label="Remove weather from ${esc(pageInfo.name)}">Remove</button></div>`:''}).join(''):'<p class="muted">No weather widgets added yet.</p>'}</div></section>`;
modal('Settings',`<div class="settings-layout"><aside class="settings-nav"><strong>Settings</strong><button class="selected" data-settings-panel="general">${icon('settings')} General</button><button data-settings-panel="widgets">${icon('grid')} Widgets</button><button disabled>${icon('user')} Account</button><button disabled>${icon('phone')} Mobile apps</button><button disabled>${icon('globe')} Language</button><button disabled>${icon('help')} Support</button></aside><div class="settings-content"><button class="settings-x" aria-label="Close">${icon('close')}</button><div class="settings-panel" id="settingsGeneralPanel"><h2>General Settings</h2><section class="settings-card"><h3>APPEARANCE</h3>${toggle('compactMode','Compact mode','Reduce spacing to show more bookmarks.',data.compactMode)}${toggle('groupTools','Group right-side tools','Keep Search and Settings visible, and group other tools.',data.groupTools)}${toggle('hideExtra','Hide extra bookmarks in long boards','Automatically collapse long bookmark lists.',data.hideExtra)}<label class="setting-row" id="visibleBeforeHideRow" ${data.hideExtra?'':'hidden'}><span><strong>Visible bookmarks before hide</strong><small>Choose how many bookmarks are shown before hiding the rest.</small></span><select id="visibleBeforeHide"><option ${data.visibleBeforeHide===5?'selected':''}>5</option><option ${data.visibleBeforeHide===10?'selected':''}>10</option><option ${data.visibleBeforeHide===15?'selected':''}>15</option><option ${data.visibleBeforeHide===20?'selected':''}>20</option></select></label>${toggle('shortTitles','Shorten long titles','Show long bookmark titles on one line.',data.shortTitles)}</section><section class="settings-card"><h3>BEHAVIOR</h3>${toggle('openNewTab','Open links in new tab','Open bookmarks in a new browser tab.',data.openNewTab)}<div class="settings-row"><span><strong>Import bookmarks</strong><small>Bring bookmarks from this browser or an exported backup.</small></span><button id="settingsImportBookmarks">Import</button></div><div class="settings-row"><span><strong>Wallpaper</strong><small>Choose an image from this device. It stays in this browser.</small></span><div class="settings-actions"><button id="chooseWallpaper">Choose image</button><button id="openGallery">Gallery</button></div></div><div class="settings-row"><span><strong>Theme</strong><small>Choose the dashboard appearance.</small></span><select id="themeChoice"><option value="dark" ${data.theme==='dark'?'selected':''}>Dark</option><option value="light" ${data.theme==='light'?'selected':''}>Light</option></select></div></section></div><div class="settings-panel" id="settingsWidgetsPanel" hidden><h2>Widgets</h2>${widgetsSettings}</div></div></div>`);
document.querySelector('.settings-x').onclick=()=>document.querySelector('#modal').replaceChildren();
document.querySelectorAll('[data-settings-panel]').forEach(button=>button.onclick=()=>{document.querySelectorAll('[data-settings-panel]').forEach(item=>item.classList.toggle('selected',item===button));
document.querySelector('#settingsGeneralPanel').hidden=button.dataset.settingsPanel!=='general';
document.querySelector('#settingsWidgetsPanel').hidden=button.dataset.settingsPanel!=='widgets'});
document.querySelector('#chooseWallpaper').onclick=()=>document.querySelector('#wallpaperFile').click();
document.querySelector('#openGallery').onclick=wallpaperGallery;
document.querySelector('#settingsImportBookmarks').onclick=showImportChoices;
document.querySelector('#themeChoice').onchange=e=>{data.theme=e.target.value;
data.wallpaper=data.wallpaperByTheme?.[data.theme]||data.wallpaper;
save();applyWallpaper();
render();customizeModal()};
document.querySelector('#visibleBeforeHide').onchange=e=>{data.visibleBeforeHide=Number(e.target.value);
save();
render();customizeModal()};
document.querySelector('#weatherSource').onchange=e=>{data.weather={...data.weather,source:e.target.value};
save();customizeModal()};
document.querySelector('#weatherCityForm').onsubmit=async e=>{e.preventDefault();
const city=new FormData(e.target).get('city').trim(),button=e.target.querySelector('button'),error=document.querySelector('#weatherLocationError');
if(!city)return;button.disabled=true;button.textContent='Searching...';error.hidden=true;try{const response=await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`),result=await response.json(),place=result.results?.[0];
if(!place)throw Error('City not found');
data.weather={...data.weather,city:[place.name,place.admin1,place.country].filter(Boolean).slice(0,2).join(', '),latitude:place.latitude,longitude:place.longitude,source:'city'};
save();
render();customizeModal()}catch{error.textContent='Could not find that city. Try another name.';error.hidden=false;button.disabled=false;button.textContent='Find city'}};
document.querySelector('#useCurrentLocation').onclick=()=>{const button=document.querySelector('#useCurrentLocation'),error=document.querySelector('#weatherLocationError');
if(!navigator.geolocation){error.textContent='Location access is not available in this browser.';error.hidden=false;return}button.disabled=true;button.textContent='Getting location...';
navigator.geolocation.getCurrentPosition(position=>{data.weather={...data.weather,city:'My location',latitude:position.coords.latitude,longitude:position.coords.longitude,source:'device'};
save();
render();customizeModal()},()=>{error.textContent='Could not get your location. Allow location access and try again.';error.hidden=false;button.disabled=false;button.textContent='Use current location'},{enableHighAccuracy:false,timeout:12000,maximumAge:300000})};
document.querySelector('#addWeatherWidget').onclick=()=>{const pageId=document.querySelector('#weatherPageTarget').value;
if(!data.weatherPages.includes(pageId))data.weatherPages.push(pageId);
data.weatherColumnByPage??={};
const counts=[0,1,2,3,4,5].map(column=>data.boards.filter(board=>board.page===pageId&&Number(board.columnIndex??0)===column).length);
data.weatherColumnByPage[pageId]=counts.indexOf(Math.max(...counts));
save();
render();customizeModal()};
document.querySelectorAll('[data-remove-weather-widget]').forEach(button=>button.onclick=()=>{data.weatherPages=data.weatherPages.filter(id=>id!==button.dataset.removeWeatherWidget);
if(data.weatherColumnByPage)delete data.weatherColumnByPage[button.dataset.removeWeatherWidget];
save();
render();customizeModal()});  ['compactMode','groupTools','hideExtra','shortTitles','openNewTab'].forEach(id=>document.querySelector('#'+id).onchange=e=>{data[id]=e.target.checked;
save();
render();customizeModal()});  refreshWeatherPreview();}
async function wallpaperGallery(){ data.wallpaper=data.wallpaperByTheme?.[data.theme]||data.wallpaper;
let showAll=false;
const draw=async()=>{  const catalog=await fetch('/wallpaper/catalog.json').then(r=>r.json()),items=catalog.themes[data.theme]||[],grid=document.querySelector('#wallpaperGrid');
if(!grid)return;
const current=data.wallpaperByTheme?.[data.theme]||data.wallpaper;
const userImages=[...new Set([current].filter(src=>typeof src==='string'&&src.startsWith('data:image/')))];
document.querySelector('#yourWallpaperCount').textContent=userImages.length;
document.querySelector('#yourWallpaperItems').innerHTML=userImages.length?userImages.map((src,i)=>`<article class="your-wallpaper-card"><img src="${src}" alt="Your wallpaper"><div class="your-wallpaper-actions"><button data-user-edit="${i}" title="Adjust wallpaper style" aria-label="Adjust wallpaper style">${icon('edit')}</button><button data-user-download="${i}" title="Download wallpaper" aria-label="Download wallpaper">${icon('download')}</button><button data-user-delete="${i}" title="Remove wallpaper" aria-label="Remove wallpaper">${icon('trash')}</button></div></article>`).join(''):'<p class="wallpaper-empty">Uploaded wallpapers will appear here.</p>';
document.querySelectorAll('[data-user-edit]').forEach(btn=>btn.onclick=wallpaperStyleModal);
document.querySelectorAll('[data-user-download]').forEach(btn=>btn.onclick=()=>download(userImages[Number(btn.dataset.userDownload)],'my-wallpaper.png','image/png'));
document.querySelectorAll('[data-user-delete]').forEach(btn=>btn.onclick=()=>{const fallback=data.theme==='dark'?'/wallpaper/dark/10003.webp':'/wallpaper/light/10025.webp';
data.wallpaperByTheme[data.theme]=fallback;
data.wallpaper=fallback;
save();applyWallpaper();
render();wallpaperGallery()});
const visible=showAll?items:items.slice(0,6);  grid.innerHTML=visible.map(w=>`<button class="wallpaper-card ${current===`/${w.file}`?'selected':''}" data-wallpaper="/${w.file}" title="${esc(w.label)}"><img src="/${w.file}" loading="lazy" alt=""><span>${esc(w.label)}</span></button>`).join('');  grid.querySelectorAll('[data-wallpaper]').forEach(card=>card.onclick=()=>{data.wallpaper=card.dataset.wallpaper;
data.wallpaperByTheme=data.wallpaperByTheme||{};
data.wallpaperByTheme[data.theme]=data.wallpaper;
data.wallpaperMotionByTheme=data.wallpaperMotionByTheme||{};
data.wallpaperMotionByTheme[data.theme]=false;
const style=items.find(w=>`/${w.file}`===data.wallpaper)?.style;
if(style){data.wallpaperStyles=data.wallpaperStyles||{};
data.wallpaperStyles[data.theme]={primary:style.primary,boardColor:style.boardBackgroundColor,opacity:Math.round(style.boardBackgroundOpacity*100),blur:style.boardBackdropBlur}}save();applyWallpaper();
render();wallpaperGallery()});
const more=document.querySelector('#wallpaperMore');more.textContent=showAll?'Show fewer':'More Wallpapers';
more.onclick=moreWallpapersModal; };
modal('Wallpaper',`<div class="wallpaper-panel"><div class="wallpaper-panel-head"><h3>Style</h3><div class="wallpaper-theme-toggle"><button data-gallery-theme="dark" class="${data.theme==='dark'?'active':''}">Dark</button><button data-gallery-theme="light" class="${data.theme==='light'?'active':''}">Light</button></div></div><div class="wallpaper-panel-scroll"><details class="wallpaper-section" open><summary>Your Wallpapers <span id="yourWallpaperCount">0</span></summary><div class="your-wallpaper-items" id="yourWallpaperItems"></div></details><details class="wallpaper-section" open><summary>Starter Wallpapers <span>${data.wallpaperCatalogCount||27}</span></summary><div class="wallpaper-grid" id="wallpaperGrid"><p class="muted">Loading wallpapers...</p></div></details></div><div class="wallpaper-panel-footer"><button id="wallpaperUpload">Upload Wallpaper</button><button id="wallpaperLiveUpload">Upload Live Wallpaper</button>${data.wallpaperMotionByTheme?.[data.theme]?`<button id="removeLiveWallpaper">Remove Live Wallpaper</button>`:``}<button id="wallpaperMore">More Wallpapers</button></div></div>`);
document.querySelectorAll('[data-gallery-theme]').forEach(btn=>btn.onclick=()=>{data.theme=btn.dataset.galleryTheme;
data.wallpaper=data.wallpaperByTheme?.[data.theme]||null;
save();applyWallpaper();
render();wallpaperGallery()});
document.querySelector('#wallpaperUpload').onclick=()=>document.querySelector('#wallpaperFile').click();
document.querySelector('#wallpaperLiveUpload').onclick=()=>document.querySelector('#liveWallpaperFile').click();
document.querySelector('#removeLiveWallpaper')?.addEventListener('click',()=>{data.wallpaperMotionByTheme[data.theme]=false;
save();applyWallpaper();
render();wallpaperGallery()}); try{await draw()}catch{const grid=document.querySelector('#wallpaperGrid');
if(grid)grid.innerHTML='<p class="wallpaper-empty">Wallpaper gallery could not load.</p>'}}
async function moreWallpapersModal(){ let category='All',themeFilter='Both',sortMode='Recent',query='';
const featured=['10000','10001','10002','10003','10004','10005','10008','10025'];
const tags={Cars:['10001','10002','10015','10026'],Anime:['10005','10007','10013','10020','10024','10028','10031'],Ethereal:['10000','10003','10009','10011','10013','10014','10016','10017','10021','10022','10024','10025','10027','10029','10030','10032','10033'],Space:['10005','10007','10008','10010','10012','10019','10023','10041']};
let catalog; try{catalog=await fetch('/wallpaper/catalog.json').then(r=>r.json())}catch{return} const all=Object.entries(catalog.themes).flatMap(([theme,items])=>items.map(item=>({...item,theme,id:(item.file.match(/\d+/)||[''])[0]})));
modal('More Wallpapers',`<div class="more-wallpapers"><header class="more-wallpapers-head"><h2>More Wallpapers</h2><label class="wallpaper-search"><span>${icon('search')}</span><input id="wallpaperSearch" placeholder="Search here"></label><div class="more-wallpapers-tools"><button id="wallpaperFullscreen" title="Toggle fullscreen" aria-label="Toggle fullscreen">${icon('fullscreen')}</button><button id="wallpaperClose" title="Close" aria-label="Close">${icon('close')}</button></div></header><div class="more-wallpapers-filters"><nav class="wallpaper-categories">${['All','Featured','Cars','Anime','Ethereal','Space'].map(name=>`<button data-category="${name}" class="${name===category?'active':''}">${name}</button>`).join('')}</nav><div class="wallpaper-filter-right"><div class="wallpaper-mode">${['Both','Dark','Light'].map(name=>`<button data-theme-filter="${name}" class="${name===themeFilter?'active':''}">${name}</button>`).join('')}</div><select id="wallpaperSort" aria-label="Sort wallpapers"><option>Recent</option><option>Oldest</option><option>Name</option></select></div></div><div class="more-wallpapers-grid" id="moreWallpaperGrid"></div></div>`);
const grid=document.querySelector('#moreWallpaperGrid');
const draw=()=>{let items=all.filter(item=>(themeFilter==='Both'||item.theme===themeFilter.toLowerCase())&&(!query||item.label.toLowerCase().includes(query.toLowerCase())));
if(category==='Featured')items=items.filter(item=>featured.includes(item.id));else if(tags[category])items=items.filter(item=>tags[category].includes(item.id));
if(sortMode==='Recent')items.sort((a,b)=>Number(b.id)-Number(a.id));else if(sortMode==='Oldest')items.sort((a,b)=>Number(a.id)-Number(b.id));else items.sort((a,b)=>a.label.localeCompare(b.label));grid.innerHTML=items.length?items.map(item=>`<button class="more-wallpaper-card ${data.wallpaperByTheme?.[item.theme]===`/${item.file}`?'selected':''}" data-wallpaper="/${item.file}" data-wallpaper-theme="${item.theme}" title="${esc(item.label)}"><img src="/${item.file}" loading="lazy" alt=""><span>${esc(item.label)}</span></button>`).join(''):'<p class="wallpaper-empty">No wallpapers match these filters.</p>';grid.querySelectorAll('[data-wallpaper]').forEach(card=>card.onclick=()=>{const selectedTheme=card.dataset.wallpaperTheme;
data.wallpaperByTheme=data.wallpaperByTheme||{};
data.wallpaperByTheme[selectedTheme]=card.dataset.wallpaper;
data.wallpaperMotionByTheme=data.wallpaperMotionByTheme||{};
data.wallpaperMotionByTheme[selectedTheme]=false;
if(selectedTheme===data.theme)data.wallpaper=card.dataset.wallpaper;
const selected=catalog.themes[selectedTheme].find(item=>`/${item.file}`===card.dataset.wallpaper),style=selected?.style;
if(style){data.wallpaperStyles=data.wallpaperStyles||{};
data.wallpaperStyles[selectedTheme]={primary:style.primary,boardColor:style.boardBackgroundColor,opacity:Math.round(style.boardBackgroundOpacity*100),blur:style.boardBackdropBlur}}save();applyWallpaper();
render();moreWallpapersModal()})};
const select=(selector,fn)=>document.querySelectorAll(selector).forEach(btn=>btn.onclick=()=>{fn(btn);
document.querySelectorAll(selector).forEach(other=>other.classList.toggle('active',other===btn));draw()}); select('[data-category]',btn=>category=btn.dataset.category);select('[data-theme-filter]',btn=>themeFilter=btn.dataset.themeFilter);
document.querySelector('#wallpaperSearch').oninput=e=>{query=e.target.value;draw()};
document.querySelector('#wallpaperSort').onchange=e=>{sortMode=e.target.value;draw()};
document.querySelector('#wallpaperClose').onclick=wallpaperGallery;
document.querySelector('#wallpaperFullscreen').onclick=()=>{const dialog=document.querySelector('.dialog:has(.more-wallpapers)');dialog.classList.toggle('wallpaper-fullscreen');
document.querySelector('#wallpaperFullscreen').innerHTML=icon(dialog.classList.contains('wallpaper-fullscreen')?'compress':'fullscreen')}; draw();}
function wallpaperStyleModal(){ const current=data.wallpaperStyles?.[data.theme]||{primary:data.theme==='dark'?'#A8A8A8':'#AA9374',boardColor:data.theme==='dark'?'#1B1C17':'#ECECEA',opacity:50,blur:16};
const defaults={primary:data.theme==='dark'?'#A8A8A8':'#AA9374',boardColor:data.theme==='dark'?'#1B1C17':'#ECECEA',opacity:50,blur:16};
modal('Adjust Wallpaper Style',`<div class="wallpaper-style"><p>Customize this theme on this device. Changes preview live.</p><div class="style-colors"><label>Primary color<input type="color" id="stylePrimary" value="${current.primary}"></label><label>Board color<input type="color" id="styleBoard" value="${current.boardColor}"></label></div><label class="range-row">Board opacity <output id="opacityValue">${current.opacity}%</output><input type="range" min="0" max="100" id="styleOpacity" value="${current.opacity}"></label><label class="range-row">Board blur <output id="blurValue">${current.blur}px</output><input type="range" min="0" max="32" id="styleBlur" value="${current.blur}"></label><div class="modal-actions"><button id="styleCancel">Cancel</button><button id="styleReset">Reset</button><button class="primary" id="styleSave">Save</button></div></div>`);
const primary=document.querySelector('#stylePrimary'),board=document.querySelector('#styleBoard'),opacity=document.querySelector('#styleOpacity'),blur=document.querySelector('#styleBlur');
const preview=()=>{document.documentElement.style.setProperty('--accent',primary.value);
document.documentElement.style.setProperty('--board-color',board.value);
document.documentElement.style.setProperty('--board-opacity',(Number(opacity.value)/100).toString());
document.documentElement.style.setProperty('--board-blur',`${Number(blur.value)}px`);
document.querySelector('#opacityValue').textContent=opacity.value+'%';
document.querySelector('#blurValue').textContent=blur.value+'px'}; [primary,board,opacity,blur].forEach(input=>input.addEventListener('input',preview));
document.querySelector('#styleCancel').onclick=()=>{render();wallpaperGallery()};
document.querySelector('#styleReset').onclick=()=>{primary.value=defaults.primary;board.value=defaults.boardColor;opacity.value=defaults.opacity;blur.value=defaults.blur;preview()};
document.querySelector('#styleSave').onclick=()=>{data.wallpaperStyles=data.wallpaperStyles||{};
data.wallpaperStyles[data.theme]={primary:primary.value,boardColor:board.value,opacity:Number(opacity.value),blur:Number(blur.value)};
save();
render();wallpaperGallery()};}
async function detectWallpaperPalette(source){ const image=new Image();image.src=source;await image.decode();
const size=64,canvas=document.createElement('canvas');canvas.width=size;canvas.height=size;
const context=canvas.getContext('2d',{willReadFrequently:true});
if(!context)return null; context.drawImage(image,0,0,size,size);
const pixels=context.getImageData(0,0,size,size).data,bins=Array.from({length:18},()=>({weight:0,r:0,g:0,b:0,saturation:0,hue:0}));
for(let i=0;i<pixels.length;i+=4){const r=pixels[i],g=pixels[i+1],b=pixels[i+2],alpha=pixels[i+3]/255;
if(alpha<.55)continue;
const max=Math.max(r,g,b),min=Math.min(r,g,b),delta=max-min,light=(max+min)/510,saturation=delta===0?0:delta/(255-Math.abs(max+min-255)),hue=delta===0?0:max===r?60*(((g-b)/delta)%6):max===g?60*((b-r)/delta+2):60*((r-g)/delta+4),normalizedHue=(hue+360)%360;
const weight=alpha*(.2+saturation)*(0.45+Math.sin(Math.PI*light)*.55),bin=bins[Math.floor(normalizedHue/20)%18];bin.weight+=weight;bin.r+=r*weight;bin.g+=g*weight;bin.b+=b*weight;bin.saturation+=saturation*weight;bin.hue+=normalizedHue*weight; } const strongest=bins.reduce((best,bin)=>bin.weight>best.weight?bin:best,bins[0]);
if(!strongest.weight)return null;
const rgb=[strongest.r,strongest.g,strongest.b].map(value=>Math.round(value/strongest.weight)),hex='#'+rgb.map(value=>value.toString(16).padStart(2,'0')).join('');
const hue=strongest.hue/strongest.weight,saturation=Math.max(.18,Math.min(.72,strongest.saturation/strongest.weight*.72)),lightness=data.theme==='dark'?.16:.9;
const chroma=(1-Math.abs(2*lightness-1))*saturation,x=chroma*(1-Math.abs((hue/60)%2-1)),m=lightness-chroma/2;
let channels=hue<60?[chroma,x,0]:hue<120?[x,chroma,0]:hue<180?[0,chroma,x]:hue<240?[0,x,chroma]:hue<300?[x,0,chroma]:[chroma,0,x];
const boardColor='#'+channels.map(value=>Math.round((value+m)*255).toString(16).padStart(2,'0')).join('');
return {primary:hex,boardColor};}
function cropWallpaperImage(source,mimeType){return new Promise(resolve=>{ modal('Crop wallpaper',`<div class="crop-editor"><div class="crop-help"><strong>Choose the visible area</strong><span>Display-shaped crop · Drag to move, handles to resize</span></div><div class="crop-viewport"><div class="crop-stage"><img id="cropImage" src="${esc(source)}" alt="Wallpaper crop preview"><div class="crop-selection" id="cropSelection"><div class="crop-grid-lines"></div>${['nw','n','ne','e','se','s','sw','w'].map(handle=>`<span class="crop-handle crop-${handle}" data-crop-handle="${handle}"></span>`).join('')}</div></div></div><div class="crop-actions"><button id="cropReset">Reset selection</button><span></span><button id="cropCancel">Cancel</button><button class="primary" id="cropApply">Use crop</button></div></div>`);
let settled=false;
const finish=value=>{if(settled)return;settled=true;
document.querySelector('#modal').replaceChildren();resolve(value)};
document.querySelector('.close').onclick=()=>finish(null);
document.querySelector('.veil').onclick=event=>{if(event.target.classList.contains('veil'))finish(null)};
document.querySelector('#cropCancel').onclick=()=>finish(null);
const image=document.querySelector('#cropImage'),stage=document.querySelector('.crop-stage'),selectionBox=document.querySelector('#cropSelection'),aspect=innerWidth/innerHeight;
let bounds=null,selection=null,drag=null,drawPending=false;
const draw=()=>{if(!selection||drawPending)return;drawPending=true;requestAnimationFrame(()=>{drawPending=false;
if(!selection)return;selectionBox.style.left=`${selection.x}px`;selectionBox.style.top=`${selection.y}px`;selectionBox.style.width=`${selection.w}px`;selectionBox.style.height=`${selection.h}px`})};
const resetSelection=()=>{if(!bounds)return;
let w,h;
if(bounds.width/bounds.height>aspect){h=bounds.height*.9;w=h*aspect}else{w=bounds.width*.9;h=w/aspect}selection={x:(bounds.width-w)/2,y:(bounds.height-h)/2,w,h};draw()};
const initialize=()=>{if(!image.naturalWidth||settled)return;
const scale=Math.min(1000/image.naturalWidth,(innerWidth*.78)/image.naturalWidth,(innerHeight*.56)/image.naturalHeight,1),width=Math.max(1,Math.round(image.naturalWidth*scale)),height=Math.max(1,Math.round(image.naturalHeight*scale));bounds={width,height};stage.style.width=`${width}px`;stage.style.height=`${height}px`;resetSelection()};
if(image.complete&&image.naturalWidth)initialize();else image.addEventListener('load',initialize,{once:true});image.addEventListener('error',()=>finish(null),{once:true}); selectionBox.onpointerdown=event=>{if(!bounds)return;event.preventDefault();
const handle=event.target.closest('[data-crop-handle]')?.dataset.cropHandle||'move';drag={handle,pointerX:event.clientX,pointerY:event.clientY,startX:selection.x,startY:selection.y,startW:selection.w,startH:selection.h};selectionBox.setPointerCapture(event.pointerId)}; selectionBox.onpointermove=event=>{if(!drag)return;
const dx=event.clientX-drag.pointerX,dy=event.clientY-drag.pointerY,sx=drag.startX,sy=drag.startY,sw=drag.startW,sh=drag.startH,handle=drag.handle;
let x=sx,y=sy,w=sw,h=sh;
const minH=Math.min(28,bounds.height,bounds.width/aspect),minW=minH*aspect,clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
if(handle==='move'){x=clamp(sx+dx,0,bounds.width-sw);y=clamp(sy+dy,0,bounds.height-sh)}else if(handle.includes('w')||handle.includes('e')){const dirX=handle.includes('w')?-1:1,anchorX=dirX<0?sx+sw:sx,centerY=sy+sh/2,maxW=Math.min(dirX<0?anchorX:bounds.width-anchorX,Math.min(centerY,bounds.height-centerY)*2*aspect);
if(handle.includes('n')||handle.includes('s')){const dirY=handle.includes('n')?-1:1,anchorY=dirY<0?sy+sh:sy,delta=(dx*dirX+dy*dirY/aspect)/(1+1/(aspect*aspect)),limit=Math.min(dirX<0?anchorX:bounds.width-anchorX,(dirY<0?anchorY:bounds.height-anchorY)*aspect);w=clamp(sw+delta,minW,limit);h=w/aspect;x=dirX<0?anchorX-w:anchorX;y=dirY<0?anchorY-h:anchorY}else{w=clamp(sw+dx*dirX,minW,maxW);h=w/aspect;x=dirX<0?anchorX-w:anchorX;y=centerY-h/2}}else{const dirY=handle.includes('n')?-1:1,anchorY=dirY<0?sy+sh:sy,centerX=sx+sw/2,maxH=Math.min(dirY<0?anchorY:bounds.height-anchorY,Math.min(centerX,bounds.width-centerX)*2/aspect);h=clamp(sh+dy*dirY,minH,maxH);w=h*aspect;x=centerX-w/2;y=dirY<0?anchorY-h:anchorY}selection={x,y,w,h};draw()}; selectionBox.onpointerup=()=>{drag=null};selectionBox.onpointercancel=()=>{drag=null};
document.querySelector('#cropReset').onclick=resetSelection;
document.querySelector('#cropApply').onclick=()=>{if(!bounds||!selection)return;
const sx=image.naturalWidth/bounds.width,sy=image.naturalHeight/bounds.height,sourceX=Math.round(selection.x*sx),sourceY=Math.round(selection.y*sy),sourceW=Math.round(selection.w*sx),sourceH=Math.round(selection.h*sy),scale=Math.min(1,2400/Math.max(sourceW,sourceH)),canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(sourceW*scale));canvas.height=Math.max(1,Math.round(sourceH*scale));
const context=canvas.getContext('2d');
if(!context){finish(null);return}context.drawImage(image,sourceX,sourceY,sourceW,sourceH,0,0,canvas.width,canvas.height);
let cropped;try{cropped=canvas.toDataURL(mimeType==='image/png'?'image/png':'image/webp',.9)}catch{cropped=canvas.toDataURL('image/png')}finish(cropped)};})}
const LIVE_WALLPAPER_DB='linknest-media';
let liveWallpaperObjectUrl=null,liveWallpaperApplyToken=0;
function openLiveWallpaperDb(){return new Promise((resolve,reject)=>{const request=indexedDB.open(LIVE_WALLPAPER_DB,1);request.onupgradeneeded=()=>{if(!request.result.objectStoreNames.contains('wallpapers'))request.result.createObjectStore('wallpapers')};request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error)})}
async function storeLiveWallpaper(theme,blob){const db=await openLiveWallpaperDb();
return new Promise((resolve,reject)=>{const request=db.transaction('wallpapers','readwrite').objectStore('wallpapers').put(blob,theme);request.onsuccess=()=>{db.close();resolve()};request.onerror=()=>{db.close();reject(request.error)}})}
async function readLiveWallpaper(theme){const db=await openLiveWallpaperDb();
return new Promise((resolve,reject)=>{const request=db.transaction('wallpapers','readonly').objectStore('wallpapers').get(theme);request.onsuccess=()=>{db.close();resolve(request.result||null)};request.onerror=()=>{db.close();reject(request.error)}})}
async function getMotionWallpaperFrame(file){const url=URL.createObjectURL(file);try{let source;
if(file.type.startsWith('video/')){const video=document.createElement('video');video.muted=true;video.playsInline=true;video.preload='auto';video.src=url;await new Promise((resolve,reject)=>{video.onloadeddata=resolve;video.onerror=reject});
if(Number.isFinite(video.duration)&&video.duration>.2){video.currentTime=Math.min(.5,video.duration/2);await new Promise(resolve=>{video.onseeked=resolve;setTimeout(resolve,500)})}source=video}else{const image=new Image();image.src=url;await image.decode();source=image}
const canvas=document.createElement('canvas');canvas.width=96;canvas.height=96;
const context=canvas.getContext('2d');
if(!context)return null;context.drawImage(source,0,0,96,96);
return canvas.toDataURL('image/jpeg',.8)}finally{URL.revokeObjectURL(url)}}
async function liveWallpaperSelected(e){const file=e.target.files?.[0];e.target.value='';
if(!file)return;
const supported=file.type.startsWith('video/')||['image/gif','image/webp','image/apng'].includes(file.type);
if(!supported){alert('Choose an MP4, WebM, GIF, or WebP live wallpaper.');return}try{if(navigator.storage?.persist)await navigator.storage.persist();
if(navigator.storage?.estimate){const estimate=await navigator.storage.estimate(),available=Math.max(0,(estimate.quota||0)-(estimate.usage||0));
if(available&&file.size>available*.9){const free=(available/1024/1024).toFixed(0);alert('This browser has about '+free+' MB of storage available. Free browser storage or use a shorter/lower-resolution wallpaper.');return}}}catch{}
const theme=data.theme,previousStyle=data.wallpaperStyles?.[theme];try{const frame=await getMotionWallpaperFrame(file);await storeLiveWallpaper(theme,file);
data.wallpaperMotionByTheme=data.wallpaperMotionByTheme||{};
data.wallpaperMotionByTheme[theme]=true;
data.wallpaperByTheme=data.wallpaperByTheme||{};
data.wallpaperByTheme[theme]=null;
let palette=null;try{if(frame)palette=await detectWallpaperPalette(frame)}catch{}
if(palette){data.wallpaperStyles=data.wallpaperStyles||{};
const style=previousStyle||{primary:theme==='dark'?'#A8A8A8':'#E29C89',boardColor:theme==='dark'?'#1B1C17':'#ECECEA',opacity:50,blur:16};
data.wallpaperStyles[theme]={...style,...palette}}save();await applyWallpaper();
render();wallpaperGallery()}catch(error){const message=error?.name==='QuotaExceededError'?'Browser storage is full. Remove an old wallpaper or free browser storage, then try again.':'Could not save this wallpaper. Check that the file is a valid MP4, WebM, GIF, or WebP and try again.';alert(message)}}
async function wallpaperSelected(e){const file=e.target.files?.[0];
if(!file)return;
if(!file.type.startsWith('image/')){alert('Choose an image file.');e.target.value='';return}
const sourceUrl=URL.createObjectURL(file);
const cropped=await cropWallpaperImage(sourceUrl,file.type);URL.revokeObjectURL(sourceUrl);
if(!cropped){wallpaperGallery();return}
const theme=data.theme,previousWallpaper=data.wallpaper,previousThemeWallpaper=data.wallpaperByTheme?.[theme],previousStyle=data.wallpaperStyles?.[theme],previousMotion=data.wallpaperMotionByTheme?.[theme];
let palette=null;try{palette=await detectWallpaperPalette(cropped)}catch{}data.wallpaper=data.wallpaperByTheme?.[theme]||cropped;
data.wallpaperMotionByTheme=data.wallpaperMotionByTheme||{};
data.wallpaperMotionByTheme[theme]=false;
data.wallpaperByTheme=data.wallpaperByTheme||{};
data.wallpaperByTheme[theme]=cropped;
if(palette){data.wallpaperStyles=data.wallpaperStyles||{};
const style=data.wallpaperStyles[theme]||{primary:theme==='dark'?'#A8A8A8':'#E29C89',boardColor:theme==='dark'?'#1B1C17':'#ECECEA',opacity:50,blur:16};
data.wallpaperStyles[theme]={...style,...palette}}try{save()}catch{data.wallpaper=previousWallpaper;
if(previousThemeWallpaper===undefined)delete data.wallpaperByTheme[theme];else data.wallpaperByTheme[theme]=previousThemeWallpaper;
if(previousStyle===undefined)delete data.wallpaperStyles?.[theme];else data.wallpaperStyles[theme]=previousStyle;
data.wallpaperMotionByTheme[theme]=previousMotion;alert('Could not save wallpaper. Source file: '+(file.size/1048576).toFixed(2)+' MB; processed image: '+(Math.ceil(cropped.length*3/4)/1048576).toFixed(2)+' MB. Browser storage may be full.');wallpaperGallery();return}await applyWallpaper();
document.querySelector('#modal').innerHTML='';
render();e.target.value=''}
async function applyWallpaper(){const token=++liveWallpaperApplyToken,theme=data.theme;
let layer=document.querySelector('#wallpaperMotionLayer');
if(data.wallpaperMotionByTheme?.[theme]){document.body.style.backgroundImage='linear-gradient(rgba(12,14,15,.25),rgba(12,14,15,.25))';
document.body.style.backgroundSize='cover';
document.body.style.backgroundPosition='center';
document.body.style.backgroundAttachment='fixed';try{const blob=await readLiveWallpaper(theme);
if(token!==liveWallpaperApplyToken)return;
if(!blob)throw Error('Wallpaper media is missing');
if(!layer){layer=document.createElement('div');layer.id='wallpaperMotionLayer';layer.setAttribute('aria-hidden','true');
document.body.prepend(layer)}
if(liveWallpaperObjectUrl)URL.revokeObjectURL(liveWallpaperObjectUrl);liveWallpaperObjectUrl=URL.createObjectURL(blob);
const media=blob.type.startsWith('video/')?document.createElement('video'):document.createElement('img');
if(media instanceof HTMLVideoElement){media.autoplay=true;media.muted=true;media.loop=true;media.playsInline=true;media.preload='auto'}media.src=liveWallpaperObjectUrl;layer.replaceChildren(media);
if(media instanceof HTMLVideoElement)media.play().catch(()=>{});return}catch{if(token!==liveWallpaperApplyToken)return;
data.wallpaperMotionByTheme[theme]=false;
save();layer?.remove();
if(liveWallpaperObjectUrl)URL.revokeObjectURL(liveWallpaperObjectUrl);liveWallpaperObjectUrl=null}}else{layer?.remove();
if(liveWallpaperObjectUrl)URL.revokeObjectURL(liveWallpaperObjectUrl);liveWallpaperObjectUrl=null}
const wallpaper=data.wallpaperByTheme?.[theme]??data.wallpaper;
document.body.style.backgroundImage=wallpaper?`linear-gradient(rgba(12,14,15,.22),rgba(12,14,15,.22)),url("${wallpaper}")`:'radial-gradient(ellipse at 12% 18%,rgba(24,85,68,.26),transparent 40%),radial-gradient(ellipse at 85% 75%,rgba(17,66,55,.18),transparent 36%)';
document.body.style.backgroundSize=wallpaper?'cover,cover':'auto';
document.body.style.backgroundPosition=wallpaper?'center,center':'center';
document.body.style.backgroundAttachment=wallpaper?'fixed,fixed':'scroll'}
function togglePrivacy(){data.privacy=!data.privacy;
save();
render()}
function boardModal(){modal('Create a board',`<form id="boardForm"><label>Board title<input name="title" placeholder="e.g. Research" required></label><button class="primary">Create board</button></form>`);
document.querySelector('#boardForm').onsubmit=e=>{e.preventDefault();
const counts=[0,1,2,3,4,5].map(column=>data.boards.filter(b=>b.page===data.activePage&&Number(b.columnIndex??0)===column).length),columnIndex=counts.indexOf(Math.min(...counts));
data.boards.push({id:crypto.randomUUID(),page:data.activePage,title:new FormData(e.target).get('title').trim(),links:[],columnIndex,columnOrder:counts[columnIndex]});
save();
render()}}
function linkModal(boardId,linkIndex=null){const source=linkIndex==null?null:data.boards.find(b=>b.id===boardId),link=source?.links[linkIndex];
const opts=data.boards.filter(b=>b.page===data.activePage).map(b=>`<option value="${b.id}" ${b.id===boardId?'selected':''}>${esc(b.title)}</option>`).join('');
modal(link?'Edit bookmark':'Add a bookmark',`<form id="linkForm"><label>Website name<input name="title" value="${esc(link?.[0]||'')}" placeholder="Example: GitHub" required></label><label>Link<input name="url" type="url" value="${esc(link?.[1]||'')}" placeholder="https://example.com" required></label><label>Board<select name="board">${opts}</select></label><button class="primary">${link?'Save changes':'Save bookmark'}</button></form>`);
document.querySelector('#linkForm').onsubmit=e=>{e.preventDefault();
const f=new FormData(e.target),target=data.boards.find(b=>b.id===f.get('board'));
if(!target)return;
const edited=[f.get('title').trim(),f.get('url').trim(),'🔗'];
if(link){source.links.splice(linkIndex,1);target.links.push(edited)}else target.links.push(edited);
save();
render()}}
async function saveCurrentTab(){try{const [tab]=await chrome.tabs.query({active:true,lastFocusedWindow:true});
if(!tab?.url||!/^https?:/i.test(tab.url)){linkModal();return}
const host=new URL(tab.url).hostname;
let board=data.boards.find(b=>b.page===data.activePage);
if(!board){board={id:crypto.randomUUID(),page:data.activePage,title:'My Bookmarks',links:[],columnIndex:0};
data.boards.push(board)}
if(board.links.some(link=>link[1]===tab.url)){modal('Already saved','<p class="muted">This page is already in your bookmarks.</p>');return}board.links.push([tab.title||host,tab.url,'🔗']);
save();
render()}catch{linkModal()}}
function showImportChoices(){modal('Import bookmarks',`<div class="actions"><button id="nativeImport">Import this browser’s bookmarks</button><button id="fileImport">Import an HTML or JSON backup</button></div><p class="muted">Your bookmarks stay in this browser.</p>`);
document.querySelector('#fileImport').onclick=()=>document.querySelector('#fileInput').click();
document.querySelector('#nativeImport').onclick=importNativeBookmarks}
async function importNativeBookmarks(){try{const [root]=await chrome.bookmarks.getTree();
let count=0;
const walk=(nodes,parentName='Imported')=>{for(const node of nodes||[]){if(node.url&&/^https?:/i.test(node.url)){let board=data.boards.find(b=>b.page===data.activePage&&b.title===parentName);
if(!board){board={id:crypto.randomUUID(),page:data.activePage,title:parentName,links:[],columnIndex:0};
data.boards.push(board)}
if(!board.links.some(link=>link[1]===node.url)){board.links.push([node.title||new URL(node.url).hostname,node.url,'🔗']);count++}}else if(node.children)walk(node.children,node.title||parentName)}};walk(root.children);
save();
render();
if(!count)modal('Import bookmarks','<p class="muted">No new web bookmarks were found.</p>')}catch{modal('Import unavailable','<p class="muted">Browser bookmark access is available in the installed extension. You can still import an HTML export.</p>')}}
function showTrash(){modal('Recently deleted',data.trash.length?`<div class="trash-list">${data.trash.map((x,i)=>`<div class="trash-item"><span>${esc(x.link?.[0]||x.boardData?.title||'Board')}</span><button data-restore="${i}">Restore</button><button class="danger" data-purge="${i}">Delete</button></div>`).join('')}</div><button class="danger" id="emptyTrash">Empty trash</button>`:'<p class="muted">Trash is empty.</p>');
document.querySelectorAll('[data-restore]').forEach(b=>b.onclick=()=>{const x=data.trash.splice(+b.dataset.restore,1)[0];
if(x.link){let board=data.boards.find(y=>y.title===x.board);
if(board)board.links.push(x.link);else data.boards.push({id:crypto.randomUUID(),page:data.activePage,title:x.board,links:[x.link]})}
if(x.boardData)data.boards.push(x.boardData);
save();
render()});
document.querySelectorAll('[data-purge]').forEach(b=>b.onclick=()=>{data.trash.splice(+b.dataset.purge,1);
save();showTrash()});
document.querySelector('#emptyTrash')?.addEventListener('click',()=>{data.trash=[];
save();
render()})}
function download(text,name,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();URL.revokeObjectURL(a.href)}
function importFile(e){const file=e.target.files[0];
if(!file)return;
const reader=new FileReader();reader.onload=()=>{let raw=String(reader.result),links=[];try{if(file.name.endsWith('.json')){const obj=JSON.parse(raw);
if(obj.boards){data={...data,...obj};
save();
render();return}raw=JSON.stringify(obj)}
const doc=new DOMParser().parseFromString(raw,'text/html');
const anchors=[...doc.querySelectorAll('a[href]')];
if(anchors.length)links=anchors.map(a=>[a.textContent.trim()||a.href,a.href,'🔗']);else links=raw.split(/[\r\n,\t]+/).map(s=>s.trim()).filter(s=>/^https?:\/\//i.test(s)).map(url=>[new URL(url).hostname,url,'🔗']);
if(!links.length)throw Error('No links found');
let b=data.boards.find(x=>x.page===data.activePage);
if(!b){b={id:crypto.randomUUID(),page:data.activePage,title:'Imported',links:[]};
data.boards.push(b)}b.links.push(...links);
save();
render()}catch(err){alert('Could not import this file. Use a browser bookmarks HTML export, a JSON backup, or a text file with one URL per line.')}};reader.readAsText(file)}
function hotkey(e){if(e.key==='Escape'){const modalRoot=document.querySelector('#modal');
if(modalRoot?.firstElementChild){modalRoot.replaceChildren();e.preventDefault();return}
if([...document.querySelectorAll('[data-board-context]')].some(menu=>!menu.hidden)){closeBoardMenus();e.preventDefault();return}
const quickForm=[...document.querySelectorAll('[data-quick-link-form]')].find(form=>!form.hidden);
if(quickForm){quickForm.hidden=true;quickForm.reset();e.preventDefault();return}
const side=document.querySelector('.welcome-side');
if(side){side.style.display='none';side.querySelector('.search')?.classList.remove('search-open')}}
if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();
document.querySelector('#search')?.focus()}
document.addEventListener('keydown',hotkey,{once:true})}render();applyWallpaper();