(()=>{
"use strict";
const $=id=>document.getElementById(id);
const esc=value=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const PROGRESS_KEY="clickers-reading-progress-v1";
const SAVED_KEY="clickers-reading-list-v1";
const HIGHLIGHTS_KEY="clickers-highlights-v1";
const NOTES_KEY="clickers-reader-notes-v1";
const DAYS_KEY="clickers-reading-days-v1";
const MINUTES_KEY="clickers-reading-minutes-v1";
const SEED_BOOKS=[
{id:"classic-dorian",title:"The Picture of Dorian Gray",author:"Oscar Wilde",genre:"Classics",pages:254,tags:["Gothic","Philosophy"],description:"A beautiful portrait becomes the keeper of a secret that its subject is determined to hide.",synopsis:"In a richly furnished London studio, an artist completes a portrait that seems to hold more than the likeness of its subject. As admiration, vanity and consequence begin to circle one another, the portrait becomes an unsettling witness to a life lived without limits.",colors:["#98704c","#242735"],coverLabel:"A NOVEL",chapters:[{title:"The Portrait",paragraphs:["The afternoon had settled over the studio like a soft gold veil. Beyond the open window, the city moved in a distant murmur, but inside the room every sound seemed to pause around the unfinished portrait. The painter stood back from his easel, studying the face he had spent so many weeks trying to understand.","Dorian arrived without announcing himself. He had the careless ease of someone who had not yet learned that admiration can become a kind of prison. He looked from the canvas to the painter, then back again, and for a moment the two images seemed to compete for the same breath.","A strange silence followed. The portrait was not merely handsome; it appeared to remember something that had not happened yet. Dorian smiled at the thought, though he could not have explained why the room suddenly felt colder."]},{title:"A Wish Kept Quiet",paragraphs:["The house was full of voices that evening, yet Dorian found himself listening for a sound no one else could hear: the faint creak of the studio door. He had begun to think of the portrait as another person in the house, one who watched without interrupting.","He stood before it longer than he intended. Outside, the last warmth left the windows. Inside, the painted eyes remained bright, patient and entirely still."]}]},
{id:"classic-pride",title:"Pride and Prejudice",author:"Jane Austen",genre:"Classics",pages:432,tags:["Society","Romance"],description:"A sharp, witty story of first impressions, family expectations and the difficult business of knowing another person.",synopsis:"In a close-knit English neighbourhood, a lively family finds its future unsettled by new arrivals, old assumptions and a succession of social encounters. Elizabeth Bennet is observant, quick-witted and not easily persuaded to change her mind.",colors:["#9a8261","#41352d"],coverLabel:"JANE AUSTEN",chapters:[{title:"A New Neighbour",paragraphs:["The news travelled through the village long before the new neighbour's carriage reached the house. By breakfast, every family seemed to know a different version of the same story, and each version arrived with a fresh certainty attached to it.","Elizabeth listened from her place beside the window. She had learned that the first account of any event was rarely the most useful, especially when it concerned a stranger whose character had already been decided by people who had not met him.","By afternoon, the lane was bright with rain-washed leaves. A carriage passed the gate, slowed, and disappeared beyond the bend. Elizabeth returned to her book, though she had turned the same page three times."]},{title:"The Evening Invitation",paragraphs:["The invitation arrived on thick cream paper, folded with a care that suggested its sender expected to be remembered. It altered the mood of the house at once. Even the servants seemed to move more quickly.","Elizabeth read the note twice, smiling at the small details that everyone else had overlooked. The evening promised little certainty, which was precisely what made it interesting."]}]},
{id:"classic-frankenstein",title:"Frankenstein",author:"Mary Shelley",genre:"Gothic",pages:280,tags:["Gothic","Science"],description:"An ambitious voyage and a dangerous experiment raise questions about creation, responsibility and isolation.",synopsis:"A correspondent travelling through the northern seas writes home about an expedition that has become increasingly uncertain. Far from familiar streets, the landscape feels immense, beautiful and indifferent.",colors:["#506c68","#1d2a35"],coverLabel:"MARY SHELLEY",chapters:[{title:"The Northern Passage",paragraphs:["The ship moved through a field of pale light. Ice gathered along the edges of the water, breaking apart whenever the hull disturbed it. The men spoke less as the days passed, as though the cold had made conversation an unnecessary expense.","From the deck, the world looked almost empty. There were no familiar roofs, no roads and no signs that anyone had ever expected to return from this place. The captain kept a careful record, but even his handwriting began to lean with the motion of the vessel.","On the horizon, a dark shape appeared and vanished behind the drifting mist. No one agreed on what they had seen. By nightfall, every man aboard had found a reason to look toward the same patch of ice."]},{title:"A Figure on the Ice",paragraphs:["The following morning brought a silence so complete that the crew could hear the small movements of the ship beneath their feet. Then a voice came from beyond the rail, thin with exhaustion but unmistakably human.","The stranger carried no map, and his eyes held the fixed attention of someone who had been following a thought for far too long."]}]},
{id:"classic-alice",title:"Alice's Adventures in Wonderland",author:"Lewis Carroll",genre:"Fantasy",pages:192,tags:["Fantasy","Adventure"],description:"A curious afternoon opens into a world where logic bends, creatures argue and nothing stays ordinary for long.",synopsis:"A quiet afternoon gives way to an impossible journey. A hurried white rabbit, a curious doorway and a series of peculiar conversations lead Alice into a place governed by rules that refuse to stay still.",colors:["#567c89","#27324d"],coverLabel:"LEWIS CARROLL",chapters:[{title:"Down the Rabbit-Hole",paragraphs:["The afternoon was warm enough to make the garden feel sleepy. Alice had tried to read for a while, but the words kept losing their place on the page. She watched the slow movement of the leaves and wondered whether the day had anything more interesting planned.","A small white figure hurried across the grass. It looked at a watch, spoke to itself and disappeared through a narrow opening beneath the hedge. Alice stood at once. Curiosity, she had discovered, was much quicker than caution.","The passage was darker than she expected. It sloped gently downward, and the sounds of the garden faded behind her. Ahead, a pale square of light appeared, then another, as if the world were opening one little door at a time."]},{title:"A Room of Doors",paragraphs:["The room was full of doors, each one neatly finished and each one locked. A small table stood in the centre, holding a key that looked far too important to have been left unattended.","Alice turned it over in her hand. Somewhere beyond the walls, a clock began to count down."]}]},
{id:"classic-dracula",title:"Dracula",author:"Bram Stoker",genre:"Mystery",pages:418,tags:["Gothic","Suspense"],description:"A journey through unfamiliar country leads to a remote castle and a host whose hospitality feels carefully rehearsed.",synopsis:"A young traveller records the details of a professional visit that becomes steadily more unsettling. The mountains are beautiful, the road is difficult, and the castle at its end seems to keep its own hours.",colors:["#633d43","#1f202b"],coverLabel:"BRAM STOKER",chapters:[{title:"The Castle Road",paragraphs:["The train left the last familiar station beneath a sky that had already begun to darken. Each stop carried a different name, and each name seemed less certain than the one before it. The passengers spoke quietly, watching the mountains gather beyond the glass.","At the final station, a carriage waited without a driver in sight. The horses shifted uneasily as the road climbed into the hills. Our destination had been described as a place of great age and excellent views, but neither description explained why the valley had gone so silent.","By the time the castle appeared, the moon had cleared the ridge. Its windows reflected no light. I checked my watch, then the note in my pocket, and wondered whether the appointment had been made for my convenience or for someone else's."]},{title:"The Guest Chamber",paragraphs:["The door opened before I had finished knocking. A tall figure stood in the entrance, one hand resting on the dark wood as though he had been waiting there for hours.","The welcome was courteous, almost ceremonial. Only the absence of ordinary household sounds made it difficult to feel at ease."]}]},
{id:"classic-sherlock",title:"The Adventures of Sherlock Holmes",author:"Arthur Conan Doyle",genre:"Mystery",pages:307,tags:["Detective","Mystery"],description:"An observant detective and his companion examine the small details everyone else overlooks.",synopsis:"A familiar London morning is interrupted by a visitor carrying a problem that seems simple only from a distance. Holmes notices the details first; the explanation comes later.",colors:["#8b7657","#30343a"],coverLabel:"A. C. DOYLE",chapters:[{title:"The Visitor",paragraphs:["The rain had left the pavements shining, and the city smelled of wet stone and coal smoke. Holmes sat beside the window, turning a small object between his fingers while I tried to guess what had brought it into the room.","A knock interrupted my thoughts. Our visitor entered with the careful manner of someone who had rehearsed the first sentence many times and had forgotten it at the door. Holmes looked once at the visitor's gloves, once at the cuffs, and then invited him to sit.","The story, when it came, was ordinary in every detail except the one that mattered. Holmes listened without interruption. When the account ended, he asked a question so small that I nearly missed its importance."]},{title:"The Missing Detail",paragraphs:["Holmes moved to the desk and placed the object beneath the lamp. What had seemed like a scratch was, under the brighter light, a deliberate mark.","The visitor leaned forward. I saw the expression change before either of them spoke."]}]}
,{id:"classic-wilde",title:"The Canterville Ghost",author:"Oscar Wilde",genre:"Classics",pages:92,tags:["Classic","Ghost story"],description:"An old English house keeps a secret that refuses to be frightened away.",synopsis:"A family moves into an old country house despite the warnings attached to its history. The haunting that follows is not quite what anyone expects, and the ghost discovers that this household has its own peculiar rules.",colors:["#6c704f","#292c28"],coverLabel:"OSCAR WILDE",chapters:[{title:"The House at Canterville",paragraphs:["The house stood at the end of a long avenue, where the trees leaned toward one another as if they had spent generations sharing the same secret. Its windows were tall, its stonework dark with age, and its rooms held the cool smell of timber and rain.","The new family arrived with trunks, laughter and a confidence that seemed out of place among the old portraits. They had heard the stories, of course. They simply did not consider stories a reason to change their plans.","That first evening, a mark appeared on the floor beside the fireplace. It was small, unmistakable and very old. The housekeeper looked at it once, sighed, and went to fetch a cloth."]},{title:"A Visitor After Midnight",paragraphs:["A sound travelled along the corridor after midnight: not a footstep, but the careful dragging of something that did not wish to be noticed.","The youngest member of the family opened the door and waited. The visitor, it turned out, was far less prepared for the conversation than the child was."]}]}
];
let publishedBooks=[];
let activeBook=null,activeChapter=0,readerMode="",activeSelection=null,hideTimer=0,readerSessionStart=0,minuteTimer=0;
const isReduced=()=>document.body.classList.contains("cl-reduced-motion");
const readJSON=(key,fallback)=>{try{const v=JSON.parse(localStorage.getItem(key)||"null");return v==null?fallback:v}catch{return fallback}};
const writeJSON=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value))}catch{}};
const progressMap=()=>readJSON(PROGRESS_KEY,{});
const savedIds=()=>Array.isArray(readJSON(SAVED_KEY,[]))?readJSON(SAVED_KEY,[]):[];
const savedDashboard=()=>readJSON("clickers-dashboard-saved-v1",[]);
const allBooks=()=>[...publishedBooks,...SEED_BOOKS];
const findBook=id=>allBooks().find(b=>String(b.id)===String(id));
const colorsFor=b=>b.colors||["#735642","#252733"];
const coverMarkup=(b,cls="cl-book-front")=>{
 const c=colorsFor(b),cover=b.cover||b.cover_path||"";
 return '<div class="'+cls+'" style="--cover-a:'+esc(c[0])+';--cover-b:'+esc(c[1])+'">'+(cover?'<img src="'+esc(cover)+'" alt="Cover of '+esc(b.title)+'" loading="lazy">':'<small>'+esc(b.coverLabel||"CLICKERS EDITION")+'</small><strong>'+esc(b.title)+'</strong><em>'+esc(b.author||"")+'</em>')+'</div>';
};
const bookObjectMarkup=(b)=>'<div class="cl-book-3d" style="--cover-a:'+esc(colorsFor(b)[0])+';--cover-b:'+esc(colorsFor(b)[1])+'"><div class="cl-book-pages"></div><div class="cl-book-spine">'+esc(b.title)+'</div>'+coverMarkup(b)+'</div>';
function toast(message){const node=$("cl-toast");if(!node)return;node.textContent=message;node.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>node.classList.remove("show"),2200)}
function readerToast(message){const node=$("cl-reader-toast");if(!node)return;node.textContent=message;node.classList.add("show");clearTimeout(readerToast.timer);readerToast.timer=setTimeout(()=>node.classList.remove("show"),1900)}
function getProgressEntries(){
 const p=progressMap();
 return Object.entries(p).map(([id,value])=>({book:findBook(id),id,progress:value||{}})).filter(x=>x.book).sort((a,b)=>(Number(b.progress.lastRead)||0)-(Number(a.progress.lastRead)||0));
}
function progressPercent(progress){
 if(Number.isFinite(Number(progress.percent)))return Math.max(0,Math.min(100,Number(progress.percent)));
 const book=findBook(progress.bookId||"");
 const total=Math.max(1,(book&&book.chapters||[]).length);
 return Math.round(((Number(progress.chapterIndex)||0)+.12)/total*100);
}
function cardButton(b,kind,index=0){
 const c=colorsFor(b),pct=progressMap()[String(b.id)]?progressPercent(progressMap()[String(b.id)]):0;
 if(kind==="continue")return '<article class="cl-continue-card" data-book-card="'+esc(b.id)+'"><button class="cl-book-open" data-book-open="'+esc(b.id)+'" type="button" aria-label="Inspect '+esc(b.title)+'">'+bookObjectMarkup(b)+'</button><div class="cl-book-progress"><span style="--progress:'+pct+'%"></span></div><div class="cl-continue-copy"><strong>'+esc(b.title)+'</strong><small>'+(pct?pct+'% read':"Start preview")+'</small></div><div class="cl-wood-shelf-line"></div></article>';
 if(kind==="trend")return '<button class="cl-trend-card" type="button" data-book-open="'+esc(b.id)+'"><span class="cl-trend-main"><i class="cl-trend-rank">'+String(index+1).padStart(2,"0")+'</i><span class="cl-trend-cover" style="--cover-a:'+esc(c[0])+';--cover-b:'+esc(c[1])+'">'+esc(b.shortTitle||b.title)+'</span><span class="cl-trend-details"><strong>'+esc(b.title)+'</strong><small>'+esc(b.author||"Clickers author")+'</small></span></span><span class="cl-trend-meta"><span>'+esc(b.genre||"Fiction")+'</span><span>'+Number(b.pages||200)+' pages</span></span></button>';
 return '<button class="cl-classic-card" type="button" data-book-open="'+esc(b.id)+'"><span class="cl-classic-cover" style="--cover-a:'+esc(c[0])+';--cover-b:'+esc(c[1])+'"><small>'+esc(b.coverLabel||"CLASSIC")+'</small><strong>'+esc(b.shortTitle||b.title)+'</strong></span><span class="cl-classic-info"><strong>'+esc(b.title)+'</strong><small>'+esc(b.author||"Clickers author")+'</small><small>CURATED EDITION</small></span></button>';
}
function renderContinue(){
 const target=$("cl-continue-track");if(!target)return;
 const recent=getProgressEntries().slice(0,6).map(x=>x.book);
 let list=recent.slice();
 for(const b of publishedBooks){if(list.length>=6)break;if(!list.some(x=>String(x.id)===String(b.id)))list.push(b)}
 for(const b of SEED_BOOKS){if(list.length>=6)break;if(!list.some(x=>String(x.id)===String(b.id)))list.push(b)}
 list=list.slice(0,6);
 target.innerHTML=list.length?list.map(b=>cardButton(b,"continue")).join(""):'<div class="cl-shelf-empty"><span>✦</span><div><b>Your reading shelf is empty.</b><small>Choose a book below to begin a reading session.</small></div></div>';
}
function renderTrending(q=""){
 const target=$("cl-trending-row");if(!target)return;
 const list=SEED_BOOKS.filter(b=>!q||[b.title,b.author,b.genre].join(" ").toLowerCase().includes(q)).slice(0,6);
 target.innerHTML=list.map((b,i)=>cardButton(b,"trend",i)).join("")||'<div class="cl-shelf-empty">No matching books in this shelf.</div>';
}
function renderClassics(q=""){
 const target=$("cl-classics-row");if(!target)return;
 const list=SEED_BOOKS.filter(b=>!q||[b.title,b.author,b.genre].join(" ").toLowerCase().includes(q)).slice(0,6);
 target.innerHTML=list.map(b=>cardButton(b,"classic")).join("")||'<div class="cl-shelf-empty">No matching classic titles.</div>';
}
function updateActivity(){
 const progress=getProgressEntries(),highlights=readJSON(HIGHLIGHTS_KEY,[]),saved=[...new Set([...savedIds(),...savedDashboard()])];
 if($("cl-bookmark-count"))$("cl-bookmark-count").textContent=String(saved.length);
 if($("cl-highlight-count"))$("cl-highlight-count").textContent=String(Array.isArray(highlights)?highlights.length:0);
 if($("cl-saved-stat"))$("cl-saved-stat").textContent=String(saved.length);
 const minutes=Number(readJSON(MINUTES_KEY,0))||0;
 if($("cl-reading-time"))$("cl-reading-time").textContent=Math.floor(minutes/60)+"h "+(minutes%60)+"m";
 const days=readJSON(DAYS_KEY,[]);
 const set=new Set(days);
 const now=new Date();const today=now.getDay();
 document.querySelectorAll("#cl-week-days span").forEach((node,i)=>{
   const offset=(i+1)%7;const day=new Date(now);day.setDate(now.getDate()-((today-offset+7)%7));
   node.classList.toggle("done",set.has(day.toISOString().slice(0,10)));
 });
 const savedCount=[...new Set([...savedIds(),...savedDashboard()])].length;
 if($("cl-current-title")&&progress.length){
  const last=progress[0],book=last.book,chapter=Math.min(Number(last.progress.chapterIndex)||0,Math.max(0,(book.chapters||[]).length-1));
  $("cl-current-title").textContent=book.title;$("cl-current-author").textContent=book.author||"";
  $("cl-current-chapter").textContent=last.progress.chapterTitle||"Chapter "+(chapter+1);
  const pct=progressPercent({...last.progress,bookId:book.id});
  $("cl-current-percent").textContent=pct+"%";
  $("cl-current-progress-fill").style.width=pct+"%";
  const coverNode=document.querySelector(".cl-current-cover");
  if(coverNode){const cover=book.cover||book.cover_path||"";coverNode.style.setProperty("--cover-a",colorsFor(book)[0]);coverNode.style.setProperty("--cover-b",colorsFor(book)[1]);coverNode.innerHTML=cover?'<img src="'+esc(cover)+'" alt="Cover of '+esc(book.title)+'">':'<span>'+esc(book.shortTitle||book.title)+'</span><small>'+esc(book.author||"")+'</small>';}
 }else if($("cl-current-title")){
  $("cl-current-title").textContent="A story is waiting";$("cl-current-author").textContent="Choose a book to begin";
  $("cl-current-chapter").textContent="Your reading desk";$("cl-current-percent").textContent="Ready";$("cl-current-progress-fill").style.width="0%";
 }
}
function filteredBooks(q){
 const dynamic=publishedBooks.filter(b=>[b.title,b.author,b.genre,b.description].join(" ").toLowerCase().includes(q));
 const seeds=SEED_BOOKS.filter(b=>[b.title,b.author,b.genre,b.description].join(" ").toLowerCase().includes(q));
 return [...seeds,...dynamic];
}
function renderSearch(q=""){
 const list=filteredBooks(q);
 const target=$("cl-classics-row");
 if(q){
  if(target)target.innerHTML=list.slice(0,6).map(b=>cardButton(b,"classic")).join("")||'<div class="cl-shelf-empty">No books match that search.</div>';
  renderTrending(q);
 }else renderClassics();
}
function currentBook(){
 const entries=getProgressEntries();return entries.length?entries[0].book:SEED_BOOKS[0];
}
function openInspection(id){
 const b=findBook(id);if(!b)return;activeBook=b;
 const overlay=$("cl-inspection");if(!overlay)return;
 $("cl-inspection-kicker").textContent=b.source==="published"?"CLICKERS PUBLISHED BOOK":"CURATED CLASSIC / READING PREVIEW";
 $("cl-inspection-title").textContent=b.title;$("cl-inspection-byline").textContent=b.author||"Clickers author";
 $("cl-inspection-description").textContent=b.synopsis||b.description||"Open this book to discover the story inside.";
 $("cl-inspection-tags").innerHTML=(b.tags||[b.genre||"Fiction","Reading preview"]).slice(0,4).map(t=>'<span>'+esc(t)+'</span>').join("");
 const c=colorsFor(b),front=$("cl-inspect-front"),back=$("cl-inspect-back"),spine=$("cl-inspect-spine");
 front.style.setProperty("--cover-a",c[0]);front.style.setProperty("--cover-b",c[1]);
 const cover=b.cover||b.cover_path||"";
 front.innerHTML=cover?'<img src="'+esc(cover)+'" alt="Cover of '+esc(b.title)+'">':'<small>'+esc(b.coverLabel||"CLICKERS EDITION")+'</small><strong>'+esc(b.title)+'</strong><small>'+esc(b.author||"")+'</small>';
 back.innerHTML='<strong>ABOUT THIS BOOK</strong><span>'+esc(b.synopsis||b.description||"A story waiting to be discovered.")+'</span><small>'+esc(b.genre||"FICTION")+' · '+Number(b.pages||200)+' PAGES</small>';
 spine.textContent=b.title;
 const isSaved=[...savedIds(),...savedDashboard()].map(String).includes(String(b.id));
 $("cl-inspection-save").textContent=isSaved?"♥ Saved":"♡ Save to list";
 const node=$("cl-inspection-book");node.classList.remove("flipping");node.style.transform="rotateY(-16deg) rotateX(3deg)";
 overlay.classList.add("open");overlay.setAttribute("aria-hidden","false");
 document.body.style.overflow="hidden";
}
function closeInspection(){
 const overlay=$("cl-inspection");if(!overlay)return;overlay.classList.remove("open");overlay.setAttribute("aria-hidden","true");
 if(!$("reader").classList.contains("open"))document.body.style.overflow="";
}
let dragState=null,rotationY=-16,rotationX=3;
const inspectionBook=$("cl-inspection-book");
inspectionBook.addEventListener("pointerdown",e=>{dragState={x:e.clientX,y:e.clientY,ry:rotationY,rx:rotationX,id:e.pointerId};inspectionBook.setPointerCapture(e.pointerId);});
inspectionBook.addEventListener("pointermove",e=>{if(!dragState)return;rotationY=dragState.ry+(e.clientX-dragState.x)*.72;rotationX=Math.max(-16,Math.min(16,dragState.rx-(e.clientY-dragState.y)*.28));inspectionBook.style.transform="rotateY("+rotationY+"deg) rotateX("+rotationX+"deg)";});
inspectionBook.addEventListener("pointerup",()=>{dragState=null});
inspectionBook.addEventListener("pointercancel",()=>{dragState=null});
function saveSeedBook(book){
 const ids=savedDashboard().map(String),id=String(book.id),has=ids.includes(id);
 writeJSON("clickers-dashboard-saved-v1",has?ids.filter(x=>x!==id):[id,...ids]);
 updateActivity();$("cl-inspection-save").textContent=has?"♡ Save to list":"♥ Saved";
 toast(has?"Removed from your Clickers shelf.":"Saved to your Clickers shelf.");
}
function openBookReader(b){
 if(!b)return;
 if(b.source==="published"&&window.CLICKERS_STORE){
   readerMode="store";window.CLICKERS_STORE.openReader(b.id);return;
 }
 openCustomReader(b);
}
function openCustomReader(b){
 activeBook=b;readerMode="custom";
 const map=progressMap();activeChapter=Math.max(0,Math.min(Number(map[String(b.id)]?.chapterIndex)||0,(b.chapters||[]).length-1));
 $("reader").classList.add("open");$("reader").setAttribute("aria-hidden","false");$("reader").style.visibility="visible";$("reader").style.opacity="1";
 document.body.style.overflow="hidden";
 renderCustomChapter();populateChapterSelect();updateReaderBookmark();showReaderControls();
 markReadingDay();readerSessionStart=Date.now();clearInterval(minuteTimer);minuteTimer=setInterval(trackReadingMinute,60000);
}
function populateChapterSelect(){
 const select=$("cl-chapter-selector");if(!select||!activeBook)return;
 const chapters=activeBook.chapters||[];
 select.innerHTML=chapters.length?chapters.map((ch,i)=>'<option value="'+i+'" '+(i===activeChapter?"selected":"")+'>'+esc(ch.title||("Chapter "+(i+1)))+'</option>').join(""):'<option value="0">Preview unavailable</option>';
 select.disabled=chapters.length<2;
}
function renderCustomChapter(){
 if(!activeBook)return;
 const chapters=activeBook.chapters||[],ch=chapters[activeChapter];
 $("readerBookTitle").textContent=activeBook.title;
 $("readerTitle").textContent=ch?ch.title:activeBook.title;
 $("readerSubtitle").textContent=ch?"ILLUSTRATIVE PREVIEW · "+String(activeBook.genre||"FICTION").toUpperCase():"PREVIEW NOT YET AVAILABLE";
 $("readerContent").innerHTML=ch&&Array.isArray(ch.paragraphs)?ch.paragraphs.map(p=>"<p>"+esc(p)+"</p>").join(""):'<p>The author has not published a reading sample for this title yet. You can save the book and return when its first chapter is available.</p>';
 applyStoredHighlights();
 $("prevChapter").disabled=activeChapter<=0;
 $("nextChapter").disabled=activeChapter>=chapters.length-1||!chapters.length;
 const progress=progressMap()[String(activeBook.id)]||{};
 const chapterPct=Number(progress.chapterProgress?.[activeChapter]??progress.percent)||0;
 if($("readerProgress"))$("readerProgress").textContent=chapterPct?Math.round(chapterPct)+"% of this chapter":"Chapter "+(activeChapter+1)+" / "+Math.max(1,chapters.length);
 if($("cl-progress-slider"))$("cl-progress-slider").value=chapterPct;
 updatePageCount(chapterPct);
 writeProgress({percent:chapterPct});
 populateChapterSelect();updateReaderBookmark();
}
function writeProgress(extra={}){
 if(!activeBook)return;
 const map=progressMap(),old=map[String(activeBook.id)]||{},ch=(activeBook.chapters||[])[activeChapter];
 const chapterProgress={...(old.chapterProgress||{})};if(extra.percent!==undefined)chapterProgress[activeChapter]=Number(extra.percent)||0;
 map[String(activeBook.id)]={...old,...extra,chapterProgress,chapterIndex:activeChapter,chapterTitle:ch?.title||("Chapter "+(activeChapter+1)),lastRead:Date.now()};
 writeJSON(PROGRESS_KEY,map);updateActivity();renderContinue();
}
function updatePageCount(percent=0){
 const n=$("cl-page-count");if(!n)return;
 const pages=Math.max(1,Math.ceil(((activeBook?.chapters?.[activeChapter]?.paragraphs||[]).join(" ").split(/\s+/).length||250)/220));
 const page=Math.max(1,Math.min(pages,Math.ceil((percent/100)*pages)||1));
 n.textContent="PAGE "+page+" / "+pages;
}
function updateReaderBookmark(){
 if(!$("readerSave")||!activeBook)return;
 const has=activeBook.source==="published"?savedIds().map(String).includes(String(activeBook.id)):savedDashboard().map(String).includes(String(activeBook.id));
 $("readerSave").textContent=has?"♥":"♧";
 $("readerSave").setAttribute("aria-pressed",String(has));
}
function setCustomChapter(index){
 const total=(activeBook?.chapters||[]).length;
 if(readerMode!=="custom"||index<0||index>=total)return;
 activeChapter=index;renderCustomChapter();if($("cl-reader-scroll"))$("cl-reader-scroll").scrollTo({top:0,behavior:isReduced()?"auto":"smooth"});playPaper();
}
function setReaderProgress(value){
 if(!activeBook)return;
 const pct=Math.max(0,Math.min(100,Number(value)||0));
 if(readerMode==="custom")writeProgress({percent:pct});
 else{
  const map=progressMap(),id=String(activeBook.id),old=map[id]||{};
  const chapterProgress={...(old.chapterProgress||{}),[activeChapter]:pct};map[id]={...old,percent:pct,chapterProgress,chapterIndex:activeChapter,chapterTitle:old.chapterTitle||("Chapter "+(activeChapter+1)),lastRead:Date.now()};writeJSON(PROGRESS_KEY,map);updateActivity();
 }
 $("readerProgress").textContent=Math.round(pct)+"% of this chapter";$("cl-progress-slider").value=pct;updatePageCount(pct);renderContinue();
}
function markReadingDay(){
 const days=readJSON(DAYS_KEY,[]),today=new Date().toISOString().slice(0,10);
 if(!days.includes(today)){days.push(today);writeJSON(DAYS_KEY,days.slice(-30));}updateActivity();
}
function trackReadingMinute(){
 const minutes=(Number(readJSON(MINUTES_KEY,0))||0)+1;writeJSON(MINUTES_KEY,minutes);updateActivity();
}
function openReaderFromInspection(){
 if(!activeBook)return;
 const book=activeBook,node=$("cl-inspection-book");
 node.classList.add("flipping");
 if(!isReduced())playPaper();
 setTimeout(()=>{closeInspection();node.classList.remove("flipping");openBookReader(book);},isReduced()?0:570);
}
function syncReaderFromStore(book,index){
 if(book){activeBook=book;activeBook.source="published";activeChapter=Number(index)||0;readerMode="store";populateChapterSelect();updateReaderBookmark();markReadingDay();readerSessionStart=Date.now();clearInterval(minuteTimer);minuteTimer=setInterval(trackReadingMinute,60000);showReaderControls();syncStoreReaderProgress();}
}
function syncStoreReaderProgress(){
 if(!activeBook||readerMode!=="store")return;
 const idx=window.CLICKERS_STORE?.getActiveChapter?.()??activeChapter;activeChapter=idx;
 const p=progressMap()[String(activeBook.id)]||{};
 const pct=Number(p.chapterProgress?.[idx]??p.percent)||0;
 if($("cl-progress-slider"))$("cl-progress-slider").value=pct;
 updatePageCount(pct);
 if($("cl-chapter-selector"))$("cl-chapter-selector").value=String(idx);
 updateReaderBookmark();
}
function showReaderControls(){
 const shell=document.querySelector(".cl-reader-shell");if(!shell)return;
 shell.classList.remove("controls-hidden");clearTimeout(hideTimer);
 hideTimer=setTimeout(()=>{if(!$("cl-selection-menu").hidden||!$("cl-note-composer").hidden)return;shell.classList.add("controls-hidden")},2600);
}
function hideReaderControls(){
 const shell=document.querySelector(".cl-reader-shell");if(shell&&!activeSelection&&$("cl-selection-menu").hidden)shell.classList.add("controls-hidden");
}
function resetReaderState(){
 clearInterval(minuteTimer);clearTimeout(hideTimer);activeBook=null;readerMode="";activeSelection=null;
 $("cl-selection-menu").hidden=true;$("cl-note-composer").hidden=true;
 const shell=document.querySelector(".cl-reader-shell");shell?.classList.remove("controls-hidden");
 renderContinue();updateActivity();
}
function toggleBookmark(){
 if(!activeBook)return;
 if(readerMode==="store"&&window.CLICKERS_STORE){window.CLICKERS_STORE.save(activeBook.id);updateReaderBookmark();updateActivity();return;}
 const ids=savedDashboard().map(String),id=String(activeBook.id),has=ids.includes(id);
 writeJSON("clickers-dashboard-saved-v1",has?ids.filter(x=>x!==id):[id,...ids]);updateReaderBookmark();updateActivity();readerToast(has?"Bookmark removed":"Book saved to your library");
}
function selectedText(){
 const sel=window.getSelection();return sel&&sel.toString().trim().length>4?sel.toString().trim(): "";
}
function positionSelectionMenu(range){
 const menu=$("cl-selection-menu"),shell=document.querySelector(".cl-reader-shell"),box=range.getBoundingClientRect(),frame=shell.getBoundingClientRect();
 menu.hidden=false;
 const left=Math.max(10,Math.min(frame.width-195,box.left-frame.left+box.width/2-85));
 const top=Math.max(75,box.top-frame.top-42+ $("cl-reader-scroll").scrollTop);
 menu.style.left=left+"px";menu.style.top=top+"px";
}
document.addEventListener("selectionchange",()=>{
 const sel=window.getSelection();if(!sel||sel.isCollapsed)return;
 const content=$("readerContent");if(!content||!content.contains(sel.anchorNode))return;
 const text=selectedText(),range=sel.rangeCount?sel.getRangeAt(0).cloneRange():null;
 if(text&&range){activeSelection={text,range,bookId:activeBook?.id||"",chapterIndex:activeChapter};positionSelectionMenu(range);showReaderControls();}
});
function saveHighlight(){
 if(!activeSelection||!activeBook)return;
 const entry={bookId:String(activeBook.id),bookTitle:activeBook.title,chapterIndex:activeChapter,text:activeSelection.text,createdAt:Date.now()};
 try{activeSelection.range.surroundContents(Object.assign(document.createElement("mark"),{className:"cl-highlight"}));}catch{const mark=document.createElement("mark");mark.className="cl-highlight";mark.appendChild(activeSelection.range.extractContents());activeSelection.range.insertNode(mark);}
 const all=readJSON(HIGHLIGHTS_KEY,[]);all.push(entry);writeJSON(HIGHLIGHTS_KEY,all);
 $("cl-selection-menu").hidden=true;window.getSelection()?.removeAllRanges();activeSelection=null;updateActivity();readerToast("Passage highlighted and saved.");
}
function openNoteComposer(){
 if(!activeSelection)return;
 $("cl-selection-menu").hidden=true;$("cl-note-text").value="";$("cl-note-composer").hidden=false;$("cl-note-text").focus();showReaderControls();
}
function saveNote(){
 if(!activeSelection||!activeBook)return;
 const note=$("cl-note-text").value.trim();if(!note){readerToast("Add a thought before saving.");return;}
 const all=readJSON(NOTES_KEY,[]);all.push({bookId:String(activeBook.id),bookTitle:activeBook.title,chapterIndex:activeChapter,text:activeSelection.text,note,createdAt:Date.now()});writeJSON(NOTES_KEY,all);
 $("cl-note-composer").hidden=true;$("cl-selection-menu").hidden=true;window.getSelection()?.removeAllRanges();activeSelection=null;readerToast("Note saved beside this passage.");
}
function applyStoredHighlights(){
 if(!activeBook)return;
 const entries=readJSON(HIGHLIGHTS_KEY,[]).filter(x=>String(x.bookId)===String(activeBook.id)&&Number(x.chapterIndex)===activeChapter);
 const root=$("readerContent");
 entries.forEach(item=>{
  if(!item.text)return;
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let node;
  while((node=walker.nextNode())){
   const idx=node.nodeValue.indexOf(item.text);if(idx<0)continue;
   const range=document.createRange();range.setStart(node,idx);range.setEnd(node,idx+item.text.length);
   const mark=document.createElement("mark");mark.className="cl-highlight";try{range.surroundContents(mark)}catch{};break;
  }
 });
}
function filterQuery(){
 const q=$("cl-search").value.trim().toLowerCase();renderSearch(q);
 if(q)$("classics").scrollIntoView({behavior:isReduced()?"auto":"smooth",block:"start"});
}
function setGenre(room){
 document.body.dataset.room=room;
 document.querySelectorAll(".cl-genre-card").forEach(btn=>btn.classList.toggle("active",btn.dataset.room===room));
 window.ClickersLibraryScene?.setGenre?.(room);
 window.dispatchEvent(new CustomEvent("clickers:genre-change",{detail:{genre:room}}));
 if(room==="classics"||room==="fiction")renderSearch("");
}
function makeDust(){
 const layer=$("cl-dust-layer");if(!layer)return;
 for(let i=0;i<38;i++){const dot=document.createElement("i");dot.className="cl-dust";dot.style.left=(Math.random()*100)+"%";dot.style.top=(Math.random()*100)+"%";dot.style.setProperty("--dur",(10+Math.random()*18)+"s");dot.style.setProperty("--dx",(-24+Math.random()*48)+"px");dot.style.animationDelay=(-Math.random()*18)+"s";layer.appendChild(dot)}
}
let audioContext=null,ambientSource=null,ambientGain=null,ambientFilter=null;
function audioCtx(){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;if(!audioContext)audioContext=new C();return audioContext}
function playTap(){
 if(!audioContext||audioContext.state!=="running")return;
 const osc=audioContext.createOscillator(),gain=audioContext.createGain();osc.type="sine";osc.frequency.setValueAtTime(190,audioContext.currentTime);osc.frequency.exponentialRampToValueAtTime(95,audioContext.currentTime+.07);gain.gain.setValueAtTime(.045,audioContext.currentTime);gain.gain.exponentialRampToValueAtTime(.001,audioContext.currentTime+.09);osc.connect(gain);gain.connect(audioContext.destination);osc.start();osc.stop(audioContext.currentTime+.1);
}
function playPaper(){
 if(!audioContext||audioContext.state!=="running")return;
 const n=Math.floor(audioContext.sampleRate*.38),buffer=audioContext.createBuffer(1,n,audioContext.sampleRate),data=buffer.getChannelData(0);
 for(let i=0;i<n;i++)data[i]=(Math.random()*2-1)*Math.pow(1-i/n,1.7);
 const source=audioContext.createBufferSource(),filter=audioContext.createBiquadFilter(),gain=audioContext.createGain();source.buffer=buffer;filter.type="lowpass";filter.frequency.value=2600;gain.gain.setValueAtTime(.001,audioContext.currentTime);gain.gain.linearRampToValueAtTime(.035,audioContext.currentTime+.04);gain.gain.exponentialRampToValueAtTime(.001,audioContext.currentTime+.37);source.connect(filter);filter.connect(gain);gain.connect(audioContext.destination);source.start();
}
async function setAmbience(enabled){
 if(!enabled){if(ambientGain&&audioContext)ambientGain.gain.setTargetAtTime(0,audioContext.currentTime,.4);$("cl-ambience-toggle").checked=false;$("cl-ambience-button").classList.remove("active");$("cl-ambience-button").setAttribute("aria-pressed","false");return}
 const ctx=audioCtx();if(!ctx){toast("Audio ambience is not supported in this browser.");return}
 await ctx.resume();
 if(!ambientSource){
  const buffer=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate),data=buffer.getChannelData(0);
  for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*.24;
  ambientSource=ctx.createBufferSource();ambientSource.buffer=buffer;ambientSource.loop=true;
  ambientFilter=ctx.createBiquadFilter();ambientFilter.type="lowpass";ambientFilter.frequency.value=230;ambientFilter.Q.value=.6;
  ambientGain=ctx.createGain();ambientGain.gain.value=.012;ambientSource.connect(ambientFilter);ambientFilter.connect(ambientGain);ambientGain.connect(ctx.destination);ambientSource.start();
 }
 ambientGain.gain.setTargetAtTime(.012,ctx.currentTime,.65);$("cl-ambience-toggle").checked=true;$("cl-ambience-button").classList.add("active");$("cl-ambience-button").setAttribute("aria-pressed","true");
}
function updateThemeToggle(){
 const on=document.body.dataset.warmUi==="true";document.body.dataset.warmUi=String(!on);$("cl-theme-toggle").textContent=on?"☾":"☼"; 
}
function initEvents(){
 document.addEventListener("click",e=>{
  const open=e.target.closest("[data-book-open]");if(open){const b=findBook(open.dataset.bookOpen);if(b)openInspection(b.id);return}
  const close=e.target.closest("[data-inspection-close]");if(close){closeInspection();return}
  const room=e.target.closest("[data-room]");if(room){setGenre(room.dataset.room);return}
 });
 $("cl-start-reading").addEventListener("click",()=>openInspection(SEED_BOOKS[0].id));
 $("cl-current-continue").addEventListener("click",()=>openBookReader(currentBook()));
 $("cl-current-card").addEventListener("click",e=>{if(e.target.closest("[data-current-bookmark]")){const b=currentBook();if(b.source==="published"&&window.CLICKERS_STORE)window.CLICKERS_STORE.save(b.id);else saveSeedBook(b);return}});
 $("cl-flip-inside").addEventListener("click",openReaderFromInspection);
 $("cl-inspection-save").addEventListener("click",()=>{if(activeBook){if(activeBook.source==="published"&&window.CLICKERS_STORE){window.CLICKERS_STORE.save(activeBook.id);$("cl-inspection-save").textContent="♥ Saved";updateActivity()}else saveSeedBook(activeBook)}});
 $("cl-search").addEventListener("input",filterQuery);
 $("cl-theme-toggle").addEventListener("click",updateThemeToggle);
 $("cl-notifications").addEventListener("click",()=>{const p=$("cl-notice-popover"),open=p.hidden;p.hidden=!open;$("cl-notifications").setAttribute("aria-expanded",String(open))});
 $("cl-settings").addEventListener("click",()=>{$("cl-settings-popover").hidden=!$("cl-settings-popover").hidden});
 $("cl-reduced-motion-toggle").addEventListener("change",e=>{document.body.classList.toggle("cl-reduced-motion",e.target.checked);if(e.target.checked){document.querySelectorAll(".cl-dust").forEach(x=>x.remove())}else makeDust();localStorage.setItem("clickers-reduced-motion",String(e.target.checked))});
 $("cl-ambience-toggle").addEventListener("change",e=>setAmbience(e.target.checked));
 $("cl-ambience-button").addEventListener("click",()=>{const enabled=!$("cl-ambience-toggle").checked;$("cl-ambience-toggle").checked=enabled;setAmbience(enabled)});
 $("cl-mobile-menu").addEventListener("click",()=>{document.body.classList.toggle("cl-mobile-open");$("cl-mobile-menu").setAttribute("aria-expanded",String(document.body.classList.contains("cl-mobile-open")))});
 $("closeReader").addEventListener("click",()=>{if(readerMode==="custom"){resetReaderState()}});
 $("readerSave").addEventListener("click",()=>{if(readerMode==="custom")toggleBookmark()});
 $("cl-chapter-selector").addEventListener("change",e=>{const index=Number(e.target.value);if(readerMode==="custom")setCustomChapter(index);else if(readerMode==="store"){playPaper();window.CLICKERS_STORE?.setChapter?.(index)}});
 $("cl-progress-slider").addEventListener("input",e=>setReaderProgress(e.target.value));
 $("prevChapter").addEventListener("click",()=>{if(readerMode==="custom")setCustomChapter(activeChapter-1);else if(readerMode==="store")playPaper()});
 $("nextChapter").addEventListener("click",()=>{if(readerMode==="custom")setCustomChapter(activeChapter+1);else if(readerMode==="store")playPaper()});
 $("cl-highlight-action").addEventListener("click",saveHighlight);$("cl-note-action").addEventListener("click",openNoteComposer);
 $("cl-note-cancel").addEventListener("click",()=>{$("cl-note-composer").hidden=true;showReaderControls()});
 $("cl-note-save").addEventListener("click",saveNote);
 $("reader").addEventListener("mousemove",showReaderControls);
 $("reader").addEventListener("touchstart",showReaderControls,{passive:true});
 $("cl-reader-scroll").addEventListener("click",e=>{if(!e.target.closest("button,select,input,textarea"))showReaderControls()});
 $("readerContent").addEventListener("click",showReaderControls);
 document.addEventListener("keydown",e=>{
  if(e.key==="/"&& !["INPUT","TEXTAREA"].includes(document.activeElement.tagName)){e.preventDefault();$("cl-search").focus()}
  if(e.key==="Escape"&&$("cl-inspection").classList.contains("open"))closeInspection();
 });
 document.addEventListener("pointerover",e=>{if(e.target.closest("[data-book-open]"))playTap()});
 document.addEventListener("click",e=>{if(!e.target.closest(".cl-popover,#cl-settings,.cl-notification-button")&& !$("cl-notice-popover").hidden)$("cl-notice-popover").hidden=true});
}
window.addEventListener("cl:inspect-book",event=>{if(event.detail?.id)openInspection(event.detail.id)});
window.addEventListener("clickers:catalogue-ready",event=>{
 publishedBooks=(event.detail?.books||[]).map(b=>({...b,source:"published",colors:["#70563f","#27303b"],pages:b.pages||Math.max(80,(b.chapters||[]).length*18)}));
 renderContinue();updateActivity();
});
window.addEventListener("clickers:reader-opened",e=>syncReaderFromStore(e.detail?.book,e.detail?.chapterIndex));
window.addEventListener("clickers:chapter-rendered",e=>{
 if(readerMode==="store"){activeBook=e.detail?.book||activeBook;activeChapter=Number(e.detail?.chapterIndex)||0;populateChapterSelect();syncStoreReaderProgress();applyStoredHighlights();renderContinue();updateActivity();showReaderControls()}
});
window.addEventListener("clickers:reader-closed",resetReaderState);
window.addEventListener("clickers:saved-updated",()=>{renderContinue();updateActivity()});
window.addEventListener("storage",e=>{if([PROGRESS_KEY,SAVED_KEY,HIGHLIGHTS_KEY].includes(e.key)){renderContinue();updateActivity()}});
makeDust();initEvents();
if(window.CLICKERS_STORE?.getBooks)publishedBooks=window.CLICKERS_STORE.getBooks().map(b=>({...b,source:"published",colors:["#70563f","#27303b"]}));
renderContinue();renderTrending();renderClassics();updateActivity();
$("cl-year").textContent=new Date().getFullYear();
if(localStorage.getItem("clickers-reduced-motion")==="true"){$("cl-reduced-motion-toggle").checked=true;document.body.classList.add("cl-reduced-motion");document.querySelectorAll(".cl-dust").forEach(x=>x.remove())}
})();
