(()=>{
"use strict";
const SEED_BOOKS=[
{id:"classic-dorian",title:"The Picture of Dorian Gray",author:"Oscar Wilde",genre:"Classics",pages:254,tags:["Gothic","Philosophy"],description:"A beautiful portrait becomes the keeper of a secret that its subject is determined to hide.",synopsis:"In a richly furnished London studio, an artist completes a portrait that seems to hold more than the likeness of its subject. As admiration, vanity and consequence begin to circle one another, the portrait becomes an unsettling witness to a life lived without limits.",colors:["#87977A","#485847"],coverLabel:"A NOVEL",chapters:[{title:"The Portrait",paragraphs:["The afternoon had settled over the studio like a soft gold veil. Beyond the open window, the city moved in a distant murmur, but inside the room every sound seemed to pause around the unfinished portrait. The painter stood back from his easel, studying the face he had spent so many weeks trying to understand.","Dorian arrived without announcing himself. He had the careless ease of someone who had not yet learned that admiration can become a kind of prison. He looked from the canvas to the painter, then back again, and for a moment the two images seemed to compete for the same breath.","A strange silence followed. The portrait was not merely handsome; it appeared to remember something that had not happened yet. Dorian smiled at the thought, though he could not have explained why the room suddenly felt colder."]},{title:"A Wish Kept Quiet",paragraphs:["The house was full of voices that evening, yet Dorian found himself listening for a sound no one else could hear: the faint creak of the studio door. He had begun to think of the portrait as another person in the house, one who watched without interrupting.","He stood before it longer than he intended. Outside, the last warmth left the windows. Inside, the painted eyes remained bright, patient and entirely still."]}]},
{id:"classic-pride",title:"Pride and Prejudice",author:"Jane Austen",genre:"Classics",pages:432,tags:["Society","Romance"],description:"A sharp, witty story of first impressions, family expectations and the difficult business of knowing another person.",synopsis:"In a close-knit English neighbourhood, a lively family finds its future unsettled by new arrivals, old assumptions and a succession of social encounters. Elizabeth Bennet is observant, quick-witted and not easily persuaded to change her mind.",colors:["#D8C0AC","#A2776A"],coverLabel:"JANE AUSTEN",chapters:[{title:"A New Neighbour",paragraphs:["The news travelled through the village long before the new neighbour's carriage reached the house. By breakfast, every family seemed to know a different version of the same story, and each version arrived with a fresh certainty attached to it.","Elizabeth listened from her place beside the window. She had learned that the first account of any event was rarely the most useful, especially when it concerned a stranger whose character had already been decided by people who had not met him.","By afternoon, the lane was bright with rain-washed leaves. A carriage passed the gate, slowed, and disappeared beyond the bend. Elizabeth returned to her book, though she had turned the same page three times."]},{title:"The Evening Invitation",paragraphs:["The invitation arrived on thick cream paper, folded with a care that suggested its sender expected to be remembered. It altered the mood of the house at once. Even the servants seemed to move more quickly.","Elizabeth read the note twice, smiling at the small details that everyone else had overlooked. The evening promised little certainty, which was precisely what made it interesting."]}]},
{id:"classic-frankenstein",title:"Frankenstein",author:"Mary Shelley",genre:"Gothic",pages:280,tags:["Gothic","Science"],description:"An ambitious voyage and a dangerous experiment raise questions about creation, responsibility and isolation.",synopsis:"A correspondent travelling through the northern seas writes home about an expedition that has become increasingly uncertain. Far from familiar streets, the landscape feels immense, beautiful and indifferent.",colors:["#68766D","#303B36"],coverLabel:"MARY SHELLEY",chapters:[{title:"The Northern Passage",paragraphs:["The ship moved through a field of pale light. Ice gathered along the edges of the water, breaking apart whenever the hull disturbed it. The men spoke less as the days passed, as though the cold had made conversation an unnecessary expense.","From the deck, the world looked almost empty. There were no familiar roofs, no roads and no signs that anyone had ever expected to return from this place. The captain kept a careful record, but even his handwriting began to lean with the motion of the vessel.","On the horizon, a dark shape appeared and vanished behind the drifting mist. No one agreed on what they had seen. By nightfall, every man aboard had found a reason to look toward the same patch of ice."]},{title:"A Figure on the Ice",paragraphs:["The following morning brought a silence so complete that the crew could hear the small movements of the ship beneath their feet. Then a voice came from beyond the rail, thin with exhaustion but unmistakably human.","The stranger carried no map, and his eyes held the fixed attention of someone who had been following a thought for far too long."]}]},
{id:"classic-alice",title:"Alice's Adventures in Wonderland",author:"Lewis Carroll",genre:"Fantasy",pages:192,tags:["Fantasy","Adventure"],description:"A curious afternoon opens into a world where logic bends, creatures argue and nothing stays ordinary for long.",synopsis:"A quiet afternoon gives way to an impossible journey. A hurried white rabbit, a curious doorway and a series of peculiar conversations lead Alice into a place governed by rules that refuse to stay still.",colors:["#D2CDAA","#77866B"],coverLabel:"LEWIS CARROLL",chapters:[{title:"Down the Rabbit-Hole",paragraphs:["The afternoon was warm enough to make the garden feel sleepy. Alice had tried to read for a while, but the words kept losing their place on the page. She watched the slow movement of the leaves and wondered whether the day had anything more interesting planned.","A small white figure hurried across the grass. It looked at a watch, spoke to itself and disappeared through a narrow opening beneath the hedge. Alice stood at once. Curiosity, she had discovered, was much quicker than caution.","The passage was darker than she expected. It sloped gently downward, and the sounds of the garden faded behind her. Ahead, a pale square of light appeared, then another, as if the world were opening one little door at a time."]},{title:"A Room of Doors",paragraphs:["The room was full of doors, each one neatly finished and each one locked. A small table stood in the centre, holding a key that looked far too important to have been left unattended.","Alice turned it over in her hand. Somewhere beyond the walls, a clock began to count down."]}]},
{id:"classic-dracula",title:"Dracula",author:"Bram Stoker",genre:"Mystery",pages:418,tags:["Gothic","Suspense"],description:"A journey through unfamiliar country leads to a remote castle and a host whose hospitality feels carefully rehearsed.",synopsis:"A young traveller records the details of a professional visit that becomes steadily more unsettling. The mountains are beautiful, the road is difficult, and the castle at its end seems to keep its own hours.",colors:["#914F50","#4D292D"],coverLabel:"BRAM STOKER",chapters:[{title:"The Castle Road",paragraphs:["The train left the last familiar station beneath a sky that had already begun to darken. Each stop carried a different name, and each name seemed less certain than the one before it. The passengers spoke quietly, watching the mountains gather beyond the glass.","At the final station, a carriage waited without a driver in sight. The horses shifted uneasily as the road climbed into the hills. Our destination had been described as a place of great age and excellent views, but neither description explained why the valley had gone so silent.","By the time the castle appeared, the moon had cleared the ridge. Its windows reflected no light. I checked my watch, then the note in my pocket, and wondered whether the appointment had been made for my convenience or for someone else's."]},{title:"The Guest Chamber",paragraphs:["The door opened before I had finished knocking. A tall figure stood in the entrance, one hand resting on the dark wood as though he had been waiting there for hours.","The welcome was courteous, almost ceremonial. Only the absence of ordinary household sounds made it difficult to feel at ease."]}]},
{id:"classic-sherlock",title:"The Adventures of Sherlock Holmes",author:"Arthur Conan Doyle",genre:"Mystery",pages:307,tags:["Detective","Mystery"],description:"An observant detective and his companion examine the small details everyone else overlooks.",synopsis:"A familiar London morning is interrupted by a visitor carrying a problem that seems simple only from a distance. Holmes notices the details first; the explanation comes later.",colors:["#AE8352","#694A2F"],coverLabel:"A. C. DOYLE",chapters:[{title:"The Visitor",paragraphs:["The rain had left the pavements shining, and the city smelled of wet stone and coal smoke. Holmes sat beside the window, turning a small object between his fingers while I tried to guess what had brought it into the room.","A knock interrupted my thoughts. Our visitor entered with the careful manner of someone who had rehearsed the first sentence many times and had forgotten it at the door. Holmes looked once at the visitor's gloves, once at the cuffs, and then invited him to sit.","The story, when it came, was ordinary in every detail except the one that mattered. Holmes listened without interruption. When the account ended, he asked a question so small that I nearly missed its importance."]},{title:"The Missing Detail",paragraphs:["Holmes moved to the desk and placed the object beneath the lamp. What had seemed like a scratch was, under the brighter light, a deliberate mark.","The visitor leaned forward. I saw the expression change before either of them spoke."]}]}
,{id:"classic-wilde",title:"The Canterville Ghost",author:"Oscar Wilde",genre:"Classics",pages:92,tags:["Classic","Ghost story"],description:"An old English house keeps a secret that refuses to be frightened away.",synopsis:"A family moves into an old country house despite the warnings attached to its history. The haunting that follows is not quite what anyone expects, and the ghost discovers that this household has its own peculiar rules.",colors:["#6c704f","#292c28"],coverLabel:"OSCAR WILDE",chapters:[{title:"The House at Canterville",paragraphs:["The house stood at the end of a long avenue, where the trees leaned toward one another as if they had spent generations sharing the same secret. Its windows were tall, its stonework dark with age, and its rooms held the cool smell of timber and rain.","The new family arrived with trunks, laughter and a confidence that seemed out of place among the old portraits. They had heard the stories, of course. They simply did not consider stories a reason to change their plans.","That first evening, a mark appeared on the floor beside the fireplace. It was small, unmistakable and very old. The housekeeper looked at it once, sighed, and went to fetch a cloth."]},{title:"A Visitor After Midnight",paragraphs:["A sound travelled along the corridor after midnight: not a footstep, but the careful dragging of something that did not wish to be noticed.","The youngest member of the family opened the door and waited. The visitor, it turned out, was far less prepared for the conversation than the child was."]}]}
];

SEED_BOOKS.push(
{id:"classic-gatsby",title:"The Great Gatsby",author:"F. Scott Fitzgerald",genre:"Classics",pages:180,tags:["Classics","Modernism"],description:"A summer of grand houses, old longing and a mystery hidden behind bright windows.",synopsis:"On Long Island, a young narrator becomes drawn into the glittering world of a neighbour whose parties seem to gather half the city. Beneath the music and bright rooms, a more private story begins to surface.",colors:["#536D6A","#273A3C"],coverLabel:"F. SCOTT FITZGERALD",chapters:[{title:"The Green Light",paragraphs:["The first evening I saw the house, its windows were lit against the water. The garden seemed to hold the last warmth of the day, and the music carried across the lawn in small, bright fragments.","Across the bay, a single green light rested near the edge of the shore. It was hardly more than a pinprick, but the whole view appeared to arrange itself around it. I had the odd feeling that someone was waiting for the night to make a promise.","By morning, the lawn was quiet again. The chairs stood in careful rows, the glasses had been collected, and the house looked like a place that had never made a sound."]},{title:"An Invitation",paragraphs:["The invitation arrived in an envelope thick enough to suggest that the sender expected a reply. My name had been written with a deliberate hand, and the address was exact.","I had not expected to be included in the evening. That was perhaps why I found myself considering the invitation longer than I should have."]}]},
{id:"classic-jane-eyre",title:"Jane Eyre",author:"Charlotte Brontë",genre:"Classics",pages:532,tags:["Classics","Romance"],description:"An independent young woman searches for a life shaped by conscience, tenderness and self-respect.",synopsis:"A quiet childhood gives way to a new position at a remote house. Its rooms are full of old habits and guarded conversations, and Jane begins to discover that independence can be both a shelter and a difficult choice.",colors:["#826E58","#39352E"],coverLabel:"CHARLOTTE BRONTË",chapters:[{title:"The Red Room",paragraphs:["The house was too large for the number of people who lived in it. Its corridors carried every small sound, and the rooms seemed to keep the memory of those who had once walked through them.","I was led to a chamber whose curtains were heavier than the daylight. The furniture stood in exact order, but nothing about the room felt welcoming. I remember the cold of the floor and the strange impression that the mirror was watching me.","When the door closed, the silence became complete. I sat very still, trying to understand why an ordinary room could make a person feel so far from the world."]},{title:"A New House",paragraphs:["The road climbed beyond the last cottages, passing fields that had been softened by rain. I watched the hedges and stone walls slide past and wondered what kind of life waited at the end of the journey.","The house appeared at the crest of the hill, quiet and solid against the afternoon sky."]}]},
{id:"classic-lighthouse",title:"To the Lighthouse",author:"Virginia Woolf",genre:"Classics",pages:209,tags:["Classics","Modernism"],description:"A family summer, a distant lighthouse and the passing of time seen through the movement of ordinary days.",synopsis:"On a summer afternoon by the sea, a family makes plans around a lighthouse visible beyond the bay. The years that follow alter the house, the people and the meaning of that distant light.",colors:["#77877E","#35464B"],coverLabel:"VIRGINIA WOOLF",chapters:[{title:"The Window",paragraphs:["The light lay across the sitting room in long, pale bands. Beyond the window, the garden moved gently in the wind, and the sea appeared and disappeared between the trees.","Someone mentioned the lighthouse. It stood far beyond the bay, white against the blue distance, and the thought of reaching it seemed to change the afternoon. The simplest plans can become the shape of a whole season.","Later, when the room had grown quiet, the same view remained. The light shifted by degrees, and the house seemed to breathe with the changing tide."]},{title:"The Summer House",paragraphs:["The house carried the sound of the sea into every room. Even when the windows were closed, the day arrived with salt in the air and a faint movement in the curtains.","There were plans for the coming week, and then there were the things nobody said aloud."]}]},
{id:"classic-room-own",title:"A Room of One's Own",author:"Virginia Woolf",genre:"Philosophy",pages:112,tags:["Essays","Philosophy","Classics"],description:"A lucid meditation on writing, independence, time and the material conditions that make creative work possible.",synopsis:"Beginning with a simple question about women and fiction, this essay follows the importance of space, money, education and uninterrupted time in the life of a writer.",colors:["#A18A6C","#4D554B"],coverLabel:"VIRGINIA WOOLF",chapters:[{title:"A Door of One's Own",paragraphs:["A thought needs somewhere to settle. It may arrive while walking, waiting or watching a room change with the light, but it rarely grows well when every minute belongs to someone else.","The room in question need not be grand. It needs a door that can be closed, a desk that can be left as it is, and enough time for an idea to become more than a passing visitor.","When the afternoon light reached the far wall, the page looked less like a task and more like an invitation. The work could begin again."]},{title:"The Necessary Quiet",paragraphs:["There is a kind of quiet that is not the absence of sound, but the presence of attention. It is made slowly, with space, patience and the freedom to return to a sentence until it says what it means.","The smallest room can hold a wide world when the person inside it is allowed to think."]}]}
);
let publishedBooks=[];
const $=id=>document.getElementById(id);
const esc=v=>String(v==null?"":v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const escapeSvg=v=>String(v==null?"":v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"}[c]));
const readJSON=(key,fallback)=>{try{const v=JSON.parse(localStorage.getItem(key)||"null");return v==null?fallback:v}catch{return fallback}};
const writeJSON=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value))}catch(e){console.warn("Could not save this reading-room preference.",e)}};
const PROGRESS_KEY="clickers-reading-progress-v1",SAVED_KEY="clickers-reading-list-v1",PINS_KEY="clickers-private-shelf-v1";
const HIGHLIGHTS_KEY="clickers-highlights-v1",NOTES_KEY="clickers-reader-notes-v1",DAYS_KEY="clickers-reading-days-v1";
const DAILY_KEY="clickers-reading-minutes-by-day-v1",GOAL_KEY="clickers-daily-reading-goal-v1",ANNUAL_KEY="clickers-annual-book-goal-v1",COMPLETED_KEY="clickers-books-completed-v1";
let activeBook=null,activeChapter=0,readerSource="custom",activeSelection=null,controlsTimer=0,sessionTimer=0;
let selectedGenre="Classics",libraryStatus="All Books",libraryView="grid",listTab="Private Shelf",searchQuery="",hoveredBook=null,readingStartedAt=0;
let readerFontSize=Math.max(16,Math.min(30,Number(readJSON("clickers-reader-font-size-v1",20))||20));
let readerTheme=["paper","warm","ink"].includes(readJSON("clickers-reader-theme-v1","warm"))?readJSON("clickers-reader-theme-v1","warm"):"warm";
const themePalettes=[
 ["#78866F","#3B5748"],["#A27E69","#50423B"],["#687E84","#354B53"],["#94745E","#523A34"],["#8C8A71","#4F5141"],["#7C6F86","#40384E"]
];
const allBooks=()=>[...publishedBooks,...SEED_BOOKS];
const localDateKey=(date=new Date())=>{const y=date.getFullYear(),m=String(date.getMonth()+1).padStart(2,"0"),d=String(date.getDate()).padStart(2,"0");return y+"-"+m+"-"+d;};
const chapterPercent=book=>{const p=bookProgress(book),ix=Number(p.chapterIndex)||0;return Math.max(0,Math.min(100,Number(p.chapterProgress?.[ix]??p.percent)||0));};
const findBook=id=>allBooks().find(b=>String(b.id)===String(id));
const progressMap=()=>readJSON(PROGRESS_KEY,{});
const savedIds=()=>Array.isArray(readJSON(SAVED_KEY,[]))?readJSON(SAVED_KEY,[]):[];
function colorsFor(book){if(book.colors&&book.colors.length)return book.colors;return themePalettes[Math.abs(String(book.id).split("").reduce((a,c)=>a+c.charCodeAt(0),0))%themePalettes.length]}
function coverLines(title){
 const words=String(title||"A story").split(/\s+/),lines=[];let line="";
 words.forEach(word=>{const next=line?line+" "+word:word;if(next.length>17&&line){lines.push(line);line=word}else line=next});if(line)lines.push(line);return lines.slice(0,4)
}
function coverSvg(book){
 const id=String(book.id||"book").replace(/[^a-z0-9]/gi,""),c=colorsFor(book),lines=coverLines(book.title),fontSize=lines.join("").length>29?25:30;
 const titleLines=lines.map((line,i)=>'<tspan x="160" dy="'+(i?33:0)+'">'+escapeSvg(line)+'</tspan>').join("");
 const motifs=[
 '<path d="M160 105 C120 135 125 190 160 214 C195 190 200 135 160 105Z" fill="none" stroke="#D6C29C" stroke-width="2"/><path d="M160 110V210 M130 150L190 185 M190 150L130 185" fill="none" stroke="#D6C29C" stroke-width="1.2"/>',
 '<circle cx="160" cy="160" r="42" fill="none" stroke="#D6C29C" stroke-width="2"/><circle cx="160" cy="160" r="31" fill="none" stroke="#D6C29C" stroke-width="1"/><path d="M160 108V212 M108 160H212" stroke="#D6C29C" stroke-width="1"/>',
 '<path d="M160 115 C110 140 122 185 160 210 C198 185 210 140 160 115Z" fill="none" stroke="#D6C29C" stroke-width="2"/><path d="M160 125V201 M160 160 C140 145 133 139 126 131 M160 178 C180 160 188 152 194 142" fill="none" stroke="#D6C29C" stroke-width="1.3"/>',
 '<path d="M120 205V145 C120 115 200 115 200 145V205 M138 205V150 C138 133 182 133 182 150V205" fill="none" stroke="#D6C29C" stroke-width="2"/>',
 '<path d="M112 170 C140 130 178 127 210 145 M115 185 C146 160 180 160 208 177 M130 200 C151 184 176 185 194 196" fill="none" stroke="#D6C29C" stroke-width="2"/>',
 '<path d="M160 113 L202 160 L160 207 L118 160Z M160 126V194 M126 160H194" fill="none" stroke="#D6C29C" stroke-width="1.6"/>'
 ];
 const motif=motifs[Math.abs(id.split("").reduce((a,ch)=>a+ch.charCodeAt(0),0))%motifs.length];
 return '<svg viewBox="0 0 320 440" role="img" aria-label="Illustrated cover for '+escapeSvg(book.title)+' by '+escapeSvg(book.author)+'" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g'+id+'" x1="0" y1="0" x2="1" y2="1"><stop stop-color="'+escapeSvg(c[0])+'"/><stop offset="1" stop-color="'+escapeSvg(c[1])+'"/></linearGradient><filter id="grain'+id+'"><feTurbulence type="fractalNoise" baseFrequency=".82" numOctaves="3" stitchTiles="stitch"/><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 .12 0"/></filter></defs><rect width="320" height="440" fill="url(#g'+id+')"/><rect x="12" y="12" width="296" height="416" fill="none" stroke="#E1D0AC" stroke-opacity=".75" stroke-width="2"/><rect x="20" y="20" width="280" height="400" fill="none" stroke="#E1D0AC" stroke-opacity=".26"/><rect width="320" height="440" filter="url(#grain'+id+')" opacity=".3"/><g opacity=".9">'+motif+'</g><path d="M64 86H256 M64 344H256" stroke="#E2D2B2" stroke-opacity=".75"/><text x="160" y="62" text-anchor="middle" fill="#F4E9D4" font-family="Georgia,serif" font-size="13" letter-spacing="3">'+escapeSvg(book.coverLabel||"CLICKERS EDITION")+'</text><text x="160" y="265" text-anchor="middle" fill="#F9EEDB" font-family="Georgia,serif" font-size="'+fontSize+'" font-weight="600">'+titleLines+'</text><text x="160" y="378" text-anchor="middle" fill="#E9D9B9" font-family="Georgia,serif" font-style="italic" font-size="17">'+escapeSvg(book.author||"")+'</text><text x="160" y="402" text-anchor="middle" fill="#D8C39D" font-family="Arial,sans-serif" font-size="8" letter-spacing="3">A CLICKERS READING EDITION</text></svg>';
}
function safeCover(value){
 const raw=String(value||"").trim();if(!raw||/^(?:data:|javascript:|\/\/)/i.test(raw))return "";
 if(/^https:\/\//i.test(raw))return raw;
 if(/^\//.test(raw)||/^\.\//.test(raw))return raw;
 return "./"+raw.replace(/^\.?\//,"");
}
function coverHtml(book,extra=""){
 const url=safeCover(book.cover||book.cover_path||"");
 return url?'<img class="'+extra+'" src="'+esc(url)+'" alt="Cover of '+esc(book.title)+'" loading="lazy">':coverSvg(book);
}
function pins(){
 let ids=readJSON(PINS_KEY,null);
 if(!Array.isArray(ids)){ids=["classic-dorian","classic-gatsby","classic-jane-eyre","classic-lighthouse","classic-room-own"];writeJSON(PINS_KEY,ids)}
 return ids.map(String).filter((id,i,a)=>a.indexOf(id)===i&&!!findBook(id));
}
function bookProgress(book){return progressMap()[String(book.id)]||{}}
function ratingText(book){
 const raw=Number(book.rating||book.average_rating||0);
 return raw>0?"★ "+raw.toFixed(1):"NOT RATED";
}
function percentRead(book){
 const p=bookProgress(book),count=Math.max(1,(book.chapters||[]).length);
 if(p.chapterIndex!=null){const ix=Math.max(0,Math.min(count-1,Number(p.chapterIndex)||0));return Math.max(0,Math.min(100,Math.round(((ix+chapterPercent(book)/100)/count)*100)))}
 if(p.percent!=null)return Math.max(0,Math.min(100,Number(p.percent)||0));
 return 0;
}
function isFinished(book){const p=bookProgress(book),last=Math.max(0,(book.chapters||[]).length-1);return p.finished===true||p.status==="Finished"||(Number(p.chapterIndex)>=last&&chapterPercent(book)>=100)}
function readStatus(book){
 const p=bookProgress(book);
 if(isFinished(book))return "Finished";
 if(p.lastRead||Number(p.percent)>0||Number(p.chapterIndex)>0)return "Currently Reading";
 if(savedIds().map(String).includes(String(book.id))||pins().includes(String(book.id)))return "Want to Read";
 return "All Books";
}
function getHighlights(){return readJSON(HIGHLIGHTS_KEY,[])}
function getNotes(){return readJSON(NOTES_KEY,[])}
function getRecentBooks(){
 return Object.entries(progressMap()).map(([id,p])=>({book:findBook(id),progress:p||{}})).filter(x=>x.book).sort((a,b)=>(Number(b.progress.lastRead)||0)-(Number(a.progress.lastRead)||0))
}
function currentBook(){
 const recent=getRecentBooks();return recent.length?recent[0].book:(pins().map(findBook).filter(Boolean)[0]||SEED_BOOKS[0])
}
function toast(message){
 const node=$("sanctuary-toast");if(!node)return;node.textContent=message;node.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>node.classList.remove("show"),2100)
}
function readerToast(message){
 const node=$("reader-toast");if(!node)return;node.textContent=message;node.classList.add("show");clearTimeout(readerToast.timer);readerToast.timer=setTimeout(()=>node.classList.remove("show"),1900)
}
function updateCurrentCard(book){
 if(!book)return;hoveredBook=book;
 $("current-mini-cover").innerHTML=coverHtml(book);
 $("current-book-title").textContent=book.title;
 $("current-book-author").textContent=book.author||"Clickers author";
 const p=bookProgress(book),pct=percentRead(book),chapterPct=chapterPercent(book);
 $("current-book-chapter").textContent=p.chapterTitle||(p.chapterIndex!=null?"Chapter "+(Number(p.chapterIndex)+1):"On your private shelf");
 $("current-progress").style.width=pct+"%";
 $("current-progress-label").textContent=pct?pct+"% of this book":(chapterPct?"Chapter "+(Number(p.chapterIndex||0)+1)+" · "+chapterPct+"%":"Ready when you are");
 $("currently-reading-card").classList.add("is-active");
}
function renderLists(){
 const target=$("lists-content");if(!target)return;
 let books=[];
 if(listTab==="Private Shelf")books=pins().map(findBook).filter(Boolean);
 else if(listTab==="Saved for Later")books=savedIds().map(findBook).filter(Boolean);
 if(listTab==="Highlights"){
  const highlights=getHighlights();
  target.innerHTML=highlights.length?highlights.slice().reverse().map(item=>'<article class="saved-passage"><small>'+esc(item.bookTitle||"SAVED PASSAGE")+' · CHAPTER '+(Number(item.chapterIndex||0)+1)+'</small><blockquote>“'+esc(item.text)+'”</blockquote><button type="button" data-open-book="'+esc(item.bookId)+'">Return to this book →</button></article>').join(""):'<div class="library-empty"><strong>No highlights saved yet.</strong><p>Select a passage while reading and keep the words that stay with you.</p></div>';
  return;
 }
 if(listTab==="Notes"){
  const notes=getNotes();
  target.innerHTML=notes.length?notes.slice().reverse().map(item=>'<article class="saved-passage"><small>'+esc(item.bookTitle||"READING NOTE")+' · CHAPTER '+(Number(item.chapterIndex||0)+1)+'</small><blockquote>“'+esc(item.text)+'”</blockquote><p>'+esc(item.note)+'</p><button type="button" data-open-book="'+esc(item.bookId)+'">Return to this book →</button></article>').join(""):'<div class="library-empty"><strong>Your notes will live here.</strong><p>Add a note to any passage from the reading view.</p></div>';
  return;
 }
 target.innerHTML=books.length?books.map(b=>{
  const pinned=pins().includes(String(b.id)),pct=percentRead(b);
  return '<article class="library-book-card"><button class="library-card-cover" type="button" data-open-book="'+esc(b.id)+'">'+coverHtml(b)+'</button><div class="library-card-meta"><span>'+esc(b.genre||"FICTION")+'</span><span>'+(pinned?"ON PRIVATE SHELF":"SAVED")+'</span></div><h3>'+esc(b.title)+'</h3><p>By '+esc(b.author||"Clickers author")+'</p><div class="library-card-progress"><span style="width:'+pct+'%"></span></div><div class="library-card-actions"><button type="button" data-open-book="'+esc(b.id)+'">Open book →</button><button type="button" '+(listTab==="Private Shelf"?'data-pin-book="'+esc(b.id)+'"':'data-list-remove="'+esc(b.id)+'"')+'>'+(listTab==="Private Shelf"?"Unpin":"Remove")+'</button></div></article>';
 }).join(""):'<div class="library-empty"><strong>'+(listTab==="Private Shelf"?"Your private shelf is empty.":"No saved books yet.")+'</strong><p>Pin or save a title from any shelf to keep it close.</p></div>';
}
function updateActivitySummary(){
 const today=localDateKey(),minutes=Number(readJSON(DAILY_KEY,{})[today])||0,goal=Number(readJSON(GOAL_KEY,30))||30;
 const streak=streakMetrics().current,highlights=getHighlights().length,completed=completedCount();
 if($("highlight-total"))$("highlight-total").textContent=highlights;
 if($("activity-streak-count"))$("activity-streak-count").textContent=streak;
 if($("activity-books-count"))$("activity-books-count").textContent=completed;
 if($("activity-highlights-count"))$("activity-highlights-count").textContent=highlights;
 if($("activity-minutes-count"))$("activity-minutes-count").textContent=minutes;
 if($("activity-goal-count"))$("activity-goal-count").textContent=goal;
 if($("activity-minutes-fill"))$("activity-minutes-fill").style.width=Math.min(100,minutes/goal*100)+"%";
}
function renderProof(){
 const saved=new Set([...savedIds().map(String),...pins()]);
 $("saved-total").textContent=saved.size;updateActivitySummary();
}
function bookCard(book,kind){
 const pct=percentRead(book),p=bookProgress(book),isPinned=pins().includes(String(book.id)),status=readStatus(book);
 const chapter=(p.chapterIndex!=null?"Chapter "+(Number(p.chapterIndex)+1)+" of "+Math.max(1,(book.chapters||[]).length):"Not started");
 return '<article class="book-ledger-card" data-book-card="'+esc(book.id)+'"><button class="book-card-action" type="button" data-open-book="'+esc(book.id)+'" aria-label="Read '+esc(book.title)+'"><div class="editorial-book">'+coverHtml(book)+'</div></button><div class="ledger-metadata"><strong class="ledger-title">'+esc(book.title)+'</strong><small class="ledger-author">'+esc(book.author||"Clickers author")+'</small><div class="ledger-progress"><span style="width:'+pct+'%"></span></div><small class="ledger-chapter">'+esc(chapter)+(pct?" · "+pct+"%":"")+'</small><div class="ledger-actions"><button type="button" data-open-book="'+esc(book.id)+'"> '+(pct?"Resume →":"Start reading →")+'</button><button class="pin-book '+(isPinned?"pinned":"")+'" type="button" data-pin-book="'+esc(book.id)+'" aria-pressed="'+isPinned+'">'+(isPinned?"✓ On private shelf":"+ Pin to shelf")+'</button></div></div></article>';
}
function renderContinue(){
 const target=$("continue-books");if(!target)return;
 const list=[],seen=new Set();
 getRecentBooks().forEach(x=>{if(!seen.has(String(x.book.id))&&list.length<6){seen.add(String(x.book.id));list.push(x.book)}});
 pins().map(findBook).filter(Boolean).forEach(b=>{if(!seen.has(String(b.id))&&list.length<6){seen.add(String(b.id));list.push(b)}});
 SEED_BOOKS.forEach(b=>{if(!seen.has(String(b.id))&&list.length<6){seen.add(String(b.id));list.push(b)}});
 target.innerHTML=list.length?list.map(b=>bookCard(b,"continue")).join(""):'<div class="empty-shelf-message"><strong>Your reading ledge is waiting.</strong><small>Open a book from the library and it will appear here.</small></div>';
}
function renderLibrary(){
 const target=$("library-books");if(!target)return;
 let books=allBooks().filter(b=>!searchQuery||[b.title,b.author,b.genre,b.description].join(" ").toLowerCase().includes(searchQuery));
 if(libraryStatus==="Currently Reading")books=books.filter(b=>readStatus(b)==="Currently Reading");
 else if(libraryStatus==="Want to Read")books=books.filter(b=>readStatus(b)==="Want to Read");
 else if(libraryStatus==="Finished")books=books.filter(isFinished);
 else if(libraryStatus==="Highlights"){const ids=new Set(getHighlights().map(x=>String(x.bookId)));books=books.filter(b=>ids.has(String(b.id)))}
 const sort=$("library-sort")?.value||"recent";
 if(sort==="title")books.sort((a,b)=>a.title.localeCompare(b.title));
 else if(sort==="author")books.sort((a,b)=>(a.author||"").localeCompare(b.author||""));
 else books.sort((a,b)=>(Number(bookProgress(b).lastRead)||0)-(Number(bookProgress(a).lastRead)||0));
 $("library-count").textContent=books.length+" "+(books.length===1?"title":"titles");
 target.classList.toggle("shelf-view",libraryView==="shelf");
 target.innerHTML=books.length?books.map(b=>{
   const pct=percentRead(b),p=bookProgress(b),status=readStatus(b),pinned=pins().includes(String(b.id));
   return '<article class="library-book-card"><button class="library-card-cover" data-open-book="'+esc(b.id)+'" type="button" aria-label="Open '+esc(b.title)+'">'+coverHtml(b)+'</button><div class="library-card-meta"><span>'+esc(b.genre||"Fiction")+'</span><span>'+esc(status)+'</span></div><h3>'+esc(b.title)+'</h3><p>By '+esc(b.author||"Clickers author")+'</p><div class="library-card-progress"><span style="width:'+pct+'%"></span></div><div class="library-card-actions"><button type="button" data-open-book="'+esc(b.id)+'">'+(pct?"Continue reading":"Open book")+' →</button><button type="button" data-pin-book="'+esc(b.id)+'">'+(pinned?"✓ Unpin":"＋ Pin")+'</button></div></article>';
 }).join(""):'<div class="library-empty"><strong>No books in this view just yet.</strong><p>Try another filter, or discover something from the curated shelves.</p></div>';
}
const genreQuotes={
 "All Wings":"A library is a thousand rooms waiting to be opened.",
 "Classics":"A classic is a book that keeps finding its way back to you.",
 "Modern Fiction":"The present is full of stories still learning their names.",
 "Philosophy":"Some books do not give answers. They teach us how to ask.",
 "Mystery":"Every quiet room keeps one small secret.",
 "Poetry":"A few well-chosen words can make a whole room of feeling.",
 "Sci-Fi":"The farthest worlds often tell us the most about this one."
};
function matchesGenre(book,genre){
 if(genre==="All Wings")return true;
 const text=[book.genre,...(book.tags||[]),book.title].join(" ").toLowerCase();
 if(genre==="Classics")return /classic|gothic|austen|wilde|shelley|carroll|bront|woolf|doyle|stoker|fitzgerald/.test(text);
 if(genre==="Modern Fiction")return /fiction|modern|contemporary/.test(text);
 if(genre==="Philosophy")return /philosophy|essay|ideas|thought/.test(text);
 if(genre==="Mystery")return /mystery|detective|noir|suspense|thriller|dracula|sherlock/.test(text);
 if(genre==="Poetry")return /poetry|poem|verse/.test(text);
 if(genre==="Sci-Fi")return /sci.?fi|science fiction|speculative|space/.test(text);
 return true;
}
function updateGenreCounts(){
 const map={"classics":"Classics","fiction":"Modern Fiction","philosophy":"Philosophy","mystery":"Mystery","poetry":"Poetry","scifi":"Sci-Fi"};
 Object.entries(map).forEach(([key,genre])=>{const node=$("room-count-"+key);if(node){const count=allBooks().filter(b=>matchesGenre(b,genre)).length;node.textContent=count+" "+(count===1?"title":"titles")}})
}
function setGenre(genre){
 updateGenreCounts();
 selectedGenre=genre;
 document.querySelectorAll("[data-genre]").forEach(b=>{const on=b.dataset.genre===genre;b.classList.toggle("active",on);b.setAttribute("aria-selected",String(on))});
 document.querySelectorAll("[data-genre-room]").forEach(b=>b.classList.toggle("active",b.dataset.genreRoom===genre));
 $("genre-quote").textContent=genreQuotes[genre]||genreQuotes["All Wings"];
 $("genre-emblem").textContent=({"All Wings":"⌂","Classics":"⌂","Modern Fiction":"▧","Philosophy":"✳","Mystery":"⚿","Poetry":"❧","Sci-Fi":"◌"})[genre]||"⌂";
 $("genre-count").textContent=String(allBooks().filter(b=>matchesGenre(b,genre)).length).padStart(2,"0");
 $("genre-shelf-title").textContent=genre==="All Wings"?"A selection from across the library":"A selection from "+genre;
 const list=allBooks().filter(b=>matchesGenre(b,genre));
 $("genre-result-count").textContent=list.length+" "+(list.length===1?"book":"books");
 $("genre-books").innerHTML=list.length?list.slice(0,8).map(b=>{
   const pinned=pins().includes(String(b.id));return '<article class="library-book-card"><button class="library-card-cover" data-open-book="'+esc(b.id)+'" type="button" aria-label="Read '+esc(b.title)+'">'+coverHtml(b)+'</button><div class="library-card-meta"><span>'+esc(b.genre||genre)+'</span><span>CURATED</span></div><h3>'+esc(b.title)+'</h3><p>By '+esc(b.author||"Clickers author")+'</p><div class="library-card-actions"><button type="button" data-open-book="'+esc(b.id)+'">Read preview →</button><button type="button" data-pin-book="'+esc(b.id)+'">'+(pinned?"✓ Pinned":"＋ Pin to shelf")+'</button></div></article>';
 }).join(""):'<div class="library-empty"><strong>This wing is still being arranged.</strong><p>New titles will appear here as they are published.</p></div>';
 document.body.dataset.wing=genre.toLowerCase().replace(/[^a-z]+/g,"-");
 window.ClickersLibraryScene?.setGenre?.(genre);
}
function renderPrivateShelf(){
 const books=pins().map(findBook).filter(Boolean).slice(0,7);
 window.ClickersLibraryScene?.setBooks?.(books.map(b=>({id:b.id,title:b.title,author:b.author,color:colorsFor(b)[0],color2:colorsFor(b)[1],cover:b.cover||b.cover_path||""})));
 if(hoveredBook&&!books.some(b=>String(b.id)===String(hoveredBook.id)))hoveredBook=null;
 updateCurrentCard(hoveredBook||currentBook());
}
function togglePin(id){
 const key=String(id),ids=pins(),has=ids.includes(key);
 if(has)writeJSON(PINS_KEY,ids.filter(x=>x!==key));
 else{const next=[key,...ids].slice(0,8);writeJSON(PINS_KEY,next)}
 renderPrivateShelf();renderContinue();renderLibrary();setGenre(selectedGenre);renderLists();renderProof();
 toast(has?"Removed from your private shelf.":"Added to your private shelf.");
}
function toggleSaved(id){
 if(window.CLICKERS_STORE&&findBook(id)?.source==="published"){window.CLICKERS_STORE.save(id);return}
 const ids=savedIds().map(String),key=String(id),has=ids.includes(key);
 writeJSON(SAVED_KEY,has?ids.filter(x=>x!==key):[key,...ids]);renderLibrary();renderLists();renderProof();toast(has?"Removed from your reading list.":"Saved to your reading list.")
}
function bookToReader(book){
 if(!book)return;
 if(book.source==="published"&&window.CLICKERS_STORE?.openReader){window.CLICKERS_STORE.openReader(book.id);return}
 activeBook=book;readerSource="custom";activeChapter=Math.max(0,Math.min(Number(bookProgress(book).chapterIndex)||0,(book.chapters||[]).length-1));
 openCustomReader(); 
}
function applyReaderTheme(theme=readerTheme){
 if(!["paper","warm","ink"].includes(theme))theme="warm";
 readerTheme=theme;const panel=document.querySelector(".reader-panel");
 panel.classList.remove("reader-theme-paper","reader-theme-warm","reader-theme-ink");panel.classList.add("reader-theme-"+theme);
 document.querySelectorAll("[data-reader-theme]").forEach(button=>{const active=button.dataset.readerTheme===theme;button.classList.toggle("active",active);button.setAttribute("aria-pressed",String(active))});
 writeJSON("clickers-reader-theme-v1",theme);
}
function changeReaderFontSize(delta=0){
 readerFontSize=Math.max(16,Math.min(30,readerFontSize+delta));
 const panel=document.querySelector(".reader-panel");panel.style.setProperty("--reader-font-size",readerFontSize+"px");
 writeJSON("clickers-reader-font-size-v1",readerFontSize);
}
function navigateChapter(direction){
 const next=activeChapter+direction;
 if(readerSource==="published")window.CLICKERS_STORE?.setChapter?.(next);else setChapter(next);
}
function openCustomReader(){
 const reader=$("reader");reader.classList.add("open");reader.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";
 const panel=document.querySelector(".reader-panel");panel.classList.remove("controls-hidden");
 applyReaderTheme(readerTheme);changeReaderFontSize(0);
 renderCustomChapter();fillChapterSelect();updateBookmarkButton();saveCustomProgress({});showReaderControls();startReadingSession();
}
function renderCustomChapter(){
 if(!activeBook)return;
 const chapters=activeBook.chapters||[],ch=chapters[activeChapter],content=$("readerContent");
 $("readerBookTitle").textContent=activeBook.title;$("readerTitle").textContent=ch?.title||activeBook.title;
 $("readerSubtitle").textContent="ILLUSTRATIVE READING PREVIEW · "+String(activeBook.genre||"FICTION").toUpperCase();
 content.innerHTML=ch&&Array.isArray(ch.paragraphs)?ch.paragraphs.map(p=>"<p>"+esc(p)+"</p>").join(""):'<p>A reading sample for this title will appear here when it is available.</p>';
 applyHighlights();
 $("prevChapter").disabled=activeChapter<=0;$("nextChapter").disabled=activeChapter>=chapters.length-1||!chapters.length;
 const p=bookProgress(activeBook),pct=Number(p.chapterProgress?.[activeChapter]??(activeChapter===Number(p.chapterIndex||0)?p.percent:0))||0;
 $("readerProgress").textContent=pct?Math.round(pct)+"% of this chapter":"Chapter "+(activeChapter+1)+" / "+Math.max(1,chapters.length);
 $("reader-progress-slider").value=pct;updatePageCounter(pct);fillChapterSelect();
}
function fillChapterSelect(){
 const select=$("reader-chapter-select");if(!select||!activeBook)return;
 const chapters=activeBook.chapters||[];
 select.innerHTML=chapters.length?chapters.map((ch,i)=>'<option value="'+i+'" '+(i===activeChapter?"selected":"")+'>'+esc(ch.title||("Chapter "+(i+1)))+'</option>').join(""):'<option value="0">Preview not available</option>';
 select.disabled=chapters.length<2;
}
function updatePageCounter(pct=0){
 const words=(activeBook?.chapters?.[activeChapter]?.paragraphs||[]).join(" ").split(/\s+/).length||250,pages=Math.max(1,Math.ceil(words/220));
 $("reader-page-count").textContent="PAGE "+Math.max(1,Math.min(pages,Math.ceil(pct/100*pages)||1))+" / "+pages;
}
function saveCustomProgress(extra={}){
 if(!activeBook)return;
 const map=progressMap(),key=String(activeBook.id),old=map[key]||{},chapterProgress={...(old.chapterProgress||{})};
 if(extra.percent!==undefined)chapterProgress[activeChapter]=Number(extra.percent)||0;
 const isFinalChapter=activeChapter>=Math.max(0,(activeBook.chapters||[]).length-1),completed=isFinalChapter&&Number(extra.percent)>=100;
 map[key]={...old,...extra,...(completed?{finished:true,finishedAt:old.finishedAt||Date.now()}:{}),chapterIndex:activeChapter,chapterProgress,chapterTitle:activeBook.chapters?.[activeChapter]?.title||("Chapter "+(activeChapter+1)),lastRead:Date.now()};
 writeJSON(PROGRESS_KEY,map);renderPrivateShelf();renderContinue();renderLibrary();renderLists();renderProof();
}
function setChapter(index){
 const count=activeBook?.chapters?.length||0;if(index<0||index>=count)return;
 activeChapter=index;renderCustomChapter();saveCustomProgress({});$("reader-scroll").scrollTo({top:0,behavior:reducedMotion()?"auto":"smooth"});playPaperSound();
}
function progressForReader(value){
 const pct=Math.max(0,Math.min(100,Number(value)||0));
 if(readerSource==="published")window.CLICKERS_STORE?.setProgress?.(pct);else saveCustomProgress({percent:pct});
 $("readerProgress").textContent=Math.round(pct)+"% of this chapter";$("reader-progress-slider").value=pct;updatePageCounter(pct);
}
function updateBookmarkButton(){
 if(!activeBook)return;const saved=savedIds().map(String).includes(String(activeBook.id));
 $("readerSave").textContent=saved?"♥":"♧";$("readerSave").setAttribute("aria-pressed",String(saved));
}
function toggleReaderBookmark(){if(activeBook){toggleSaved(activeBook.id);updateBookmarkButton()}}
function markReadingDay(){
 const days=readJSON(DAYS_KEY,[]),today=localDateKey();
 if(!days.includes(today)){days.push(today);writeJSON(DAYS_KEY,days.slice(-400))}
 updateStreakModal();
}
function startReadingSession(){
 clearInterval(sessionTimer);readingStartedAt=Date.now();
 sessionTimer=setInterval(()=>{const mins=Math.floor((Date.now()-readingStartedAt)/60000);if(mins>0){addReadingMinutes(1);readingStartedAt=Date.now()}},60000)
}
function stopReadingSession(){clearInterval(sessionTimer);sessionTimer=0}
function addReadingMinutes(amount){
 const today=localDateKey(),map=readJSON(DAILY_KEY,{});
 map[today]=(Number(map[today])||0)+amount;writeJSON(DAILY_KEY,map);
 markReadingDay();updateStreakModal();
}
function streakMetrics(){
 const dates=[...new Set(readJSON(DAYS_KEY,[]))].sort(),today=localDateKey();
 let current=0,check=new Date();check.setHours(12,0,0,0);
 const hasToday=dates.includes(today);if(!hasToday)check.setDate(check.getDate()-1);
 const set=new Set(dates);
 while(set.has(localDateKey(check))){current++;check.setDate(check.getDate()-1)}
 let longest=0,run=0,prev=null;
 dates.forEach(date=>{const [y,m,d]=date.split("-").map(Number),stamp=Date.UTC(y,m-1,d);if(prev!==null&&((stamp-prev)/86400000)===1)run++;else run=1;longest=Math.max(longest,run);prev=stamp});
 return {current,longest,dates};
}
function completedCount(){
 const year=new Date().getFullYear();
 return allBooks().filter(b=>{const p=bookProgress(b),stamp=Number(p.finishedAt||p.lastRead)||0;return isFinished(b)&&stamp&&new Date(stamp).getFullYear()===year}).length
}
function updateStreakModal(){
 const metrics=streakMetrics(),today=localDateKey(),mins=Number(readJSON(DAILY_KEY,{})[today])||0,goal=Number(readJSON(GOAL_KEY,30))||30,annual=Number(readJSON(ANNUAL_KEY,24))||24;
 $("minutes-read").textContent=mins;$("goal-minutes-label").textContent=goal;$("goal-progress-fill").style.width=Math.min(100,mins/goal*100)+"%";
 $("current-streak").textContent=metrics.current;$("longest-streak").textContent=metrics.longest;$("header-streak-count").textContent=metrics.current;
 $("completed-books").textContent=completedCount();$("annual-goal-value").textContent=annual;$("completed-year").textContent=new Date().getFullYear();$("annual-goal").value=annual;
 const dayNames=["M","T","W","T","F","S","S"],week=$("week-circles"),monday=new Date();monday.setDate(monday.getDate()-((monday.getDay()+6)%7));
 week.innerHTML=dayNames.map((d,i)=>{const date=new Date(monday);date.setDate(monday.getDate()+i);const key=localDateKey(date);return '<span class="'+(metrics.dates.includes(key)?"done":"")+'" title="'+key+'">'+d+'</span>'}).join("");
 $("streak-open").setAttribute("aria-label",metrics.current+" day reading streak");updateActivitySummary();
}
function openModal(id){const modal=$(id);modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden"}
function closeModal(id){const modal=$(id);modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow=""}
function reducedMotion(){return document.body.classList.contains("reduce-motion")||window.matchMedia("(prefers-reduced-motion: reduce)").matches}
let audioCtx=null;
function audio(){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;if(!audioCtx)audioCtx=new C();return audioCtx}
function playTapSound(){if(!$("ambient-sound").checked)return;const c=audio();if(!c)return;c.resume();const o=c.createOscillator(),g=c.createGain();o.type="sine";o.frequency.setValueAtTime(210,c.currentTime);o.frequency.exponentialRampToValueAtTime(125,c.currentTime+.055);g.gain.setValueAtTime(.025,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.08);o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+.09)}
function playPaperSound(){if(!$("ambient-sound").checked)return;const c=audio();if(!c)return;c.resume();const len=Math.floor(c.sampleRate*.26),buf=c.createBuffer(1,len,c.sampleRate),data=buf.getChannelData(0);for(let i=0;i<len;i++)data[i]=(Math.random()*2-1)*Math.pow(1-i/len,1.8);const src=c.createBufferSource(),filter=c.createBiquadFilter(),gain=c.createGain();src.buffer=buf;filter.type="lowpass";filter.frequency.value=2200;gain.gain.setValueAtTime(.001,c.currentTime);gain.gain.linearRampToValueAtTime(.025,c.currentTime+.04);gain.gain.exponentialRampToValueAtTime(.001,c.currentTime+.25);src.connect(filter);filter.connect(gain);gain.connect(c.destination);src.start()}
function openReadingControls(){
 const panel=document.querySelector(".reader-panel");panel.classList.remove("controls-hidden");clearTimeout(controlsTimer);
 controlsTimer=setTimeout(()=>{if(!$("reader-selection-menu").hidden||!$("reader-note-popover").hidden)return;panel.classList.add("controls-hidden")},2600)
}
function showReaderControls(){openReadingControls()}
function selectionText(){const sel=window.getSelection();return sel?sel.toString().trim():""}
function positionSelection(range){
 const menu=$("reader-selection-menu"),box=range.getBoundingClientRect(),frame=document.querySelector(".reader-panel").getBoundingClientRect();
 menu.hidden=false;menu.style.left=Math.max(10,Math.min(frame.width-180,box.left-frame.left+box.width/2-78))+"px";
 menu.style.top=Math.max(70,box.top-frame.top-42+$("reader-scroll").scrollTop)+"px";openReadingControls()
}
document.addEventListener("selectionchange",()=>{
 const sel=window.getSelection(),root=$("readerContent");if(!sel||sel.isCollapsed||!root||!root.contains(sel.anchorNode))return;
 const text=selectionText();if(text.length<4)return;
 activeSelection={text,range:sel.getRangeAt(0).cloneRange(),bookId:activeBook?.id||window.CLICKERS_STORE?.getActiveBook?.()?.id,chapterIndex};
 if(activeSelection.bookId)positionSelection(activeSelection.range)
});
function applyHighlights(){
 if(!activeBook)return;
 const entries=getHighlights().filter(x=>String(x.bookId)===String(activeBook.id)&&Number(x.chapterIndex)===activeChapter),root=$("readerContent");
 entries.forEach(item=>{if(!item.text)return;const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let node;while((node=walker.nextNode())){const i=node.nodeValue.indexOf(item.text);if(i<0)continue;const range=document.createRange();range.setStart(node,i);range.setEnd(node,i+item.text.length);const mark=document.createElement("mark");mark.className="reader-highlight";try{range.surroundContents(mark)}catch{}break}})
}
function saveHighlight(){
 if(!activeSelection||!activeBook)return;
 const item={bookId:String(activeBook.id),bookTitle:activeBook.title,chapterIndex:activeChapter,text:activeSelection.text,createdAt:Date.now()};
 try{const mark=document.createElement("mark");mark.className="reader-highlight";activeSelection.range.surroundContents(mark)}catch{const mark=document.createElement("mark");mark.className="reader-highlight";try{mark.appendChild(activeSelection.range.extractContents());activeSelection.range.insertNode(mark)}catch{}}
 const list=getHighlights();list.push(item);writeJSON(HIGHLIGHTS_KEY,list);
 $("reader-selection-menu").hidden=true;window.getSelection()?.removeAllRanges();activeSelection=null;renderLibrary();renderLists();renderProof();toast("Passage highlighted and saved.")
}
function openNote(){
 if(!activeSelection)return;$("reader-selection-menu").hidden=true;$("reader-note-text").value="";$("reader-note-popover").hidden=false;$("reader-note-text").focus();openReadingControls()
}
function saveNote(){
 if(!activeSelection||!activeBook)return;const note=$("reader-note-text").value.trim();if(!note){readerToast("Add a thought before saving.");return}
 const list=getNotes();list.push({bookId:String(activeBook.id),bookTitle:activeBook.title,chapterIndex:activeChapter,text:activeSelection.text,note,createdAt:Date.now()});writeJSON(NOTES_KEY,list);
 $("reader-note-popover").hidden=true;$("reader-selection-menu").hidden=true;window.getSelection()?.removeAllRanges();activeSelection=null;renderLibrary();renderLists();readerToast("Your note is saved beside this passage.")
}
function onReaderChapterRendered(book,index){
 if(book){activeBook=book;readerSource="published";activeChapter=Number(index)||0;fillChapterSelect();const p=bookProgress(book),pct=Number(p.chapterProgress?.[activeChapter]??p.percent)||0;$("reader-progress-slider").value=pct;updatePageCounter(pct);updateBookmarkButton();applyHighlights();startReadingSession()}
}
function onReaderOpened(book,index){if(!book)return;activeBook=book;readerSource="published";activeChapter=Number(index)||0;onReaderChapterRendered(book,activeChapter);fillChapterSelect();updateBookmarkButton();openReadingControls()}
function resetReader(){
 stopReadingSession();clearTimeout(controlsTimer);activeBook=null;readerSource="custom";activeSelection=null;
 $("reader-selection-menu").hidden=true;$("reader-note-popover").hidden=true;
 document.querySelector(".reader-panel").classList.remove("controls-hidden");
 renderPrivateShelf();renderContinue();renderLibrary();renderProof();updateStreakModal()
}
function handlePinAndOpen(e){
 const pin=e.target.closest("[data-pin-book]");if(pin){e.preventDefault();e.stopPropagation();togglePin(pin.dataset.pinBook);return true}
 const remove=e.target.closest("[data-list-remove]");if(remove){e.preventDefault();e.stopPropagation();toggleSaved(remove.dataset.listRemove);renderLists();return true}
 const open=e.target.closest("[data-open-book]");if(open){const book=findBook(open.dataset.openBook);bookToReader(book);return true}
 return false
}
function initSectionNavigation(){
 const sections=["home","continue","genres","library","lists","activity","community"].map(id=>$(id)).filter(Boolean);
 const activate=id=>{
  const navKey=(id==="continue"||id==="activity")?"library":id;
  document.querySelectorAll("[data-nav]").forEach(node=>node.classList.toggle("active",node.dataset.nav===navKey));
  document.querySelectorAll("[data-rail]").forEach(node=>node.classList.toggle("active",node.dataset.rail===id||(id==="continue"&&node.dataset.rail==="library")));
 };
 if("IntersectionObserver" in window){
  const io=new IntersectionObserver(entries=>{const visible=entries.filter(x=>x.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio);if(visible[0])activate(visible[0].target.id)},{rootMargin:"-18% 0px -62% 0px",threshold:[0,.15,.35,.6]});
  sections.forEach(node=>io.observe(node));
 }
}
function init(){
 $("sanctuary-year").textContent=new Date().getFullYear();
 applyReaderTheme(readerTheme);changeReaderFontSize(0);
 if(window.CLICKERS_STORE?.getBooks)publishedBooks=window.CLICKERS_STORE.getBooks().map(b=>({...b,source:"published",colors:b.colors||["#8D7B67","#51483D"]}));
 renderPrivateShelf();renderContinue();renderLibrary();setGenre("Classics");renderLists();renderProof();updateStreakModal();initSectionNavigation();
 const initial=hoveredBook||currentBook();updateCurrentCard(initial);
 $("start-reading").addEventListener("click",()=>bookToReader(currentBook()));
 $("current-resume").addEventListener("click",()=>bookToReader(hoveredBook||currentBook()));
 $("streak-open").addEventListener("click",()=>openModal("streak-modal"));
 $("activity-streak-open").addEventListener("click",()=>openModal("streak-modal"));
 $("log-session").addEventListener("click",()=>{addReadingMinutes(10);toast("Ten minutes added to today's reading.");});
 $("save-annual-goal").addEventListener("click",()=>{const val=Math.max(1,Math.min(200,Number($("annual-goal").value)||24));writeJSON(ANNUAL_KEY,val);updateStreakModal();toast("Your annual reading goal was updated.");});
 document.addEventListener("click",e=>{
  if(handlePinAndOpen(e))return;
  if(e.target.closest("[data-close-streak]")){closeModal("streak-modal");return}
  if(e.target.closest("[data-close-preferences]")){closeModal("preferences-modal");return}
  if(e.target.closest(".notification-trigger")){$("notification-popover").hidden=!$("notification-popover").hidden;return}
 });
 $("preferences-open").addEventListener("click",()=>openModal("preferences-modal"));
 $("reduced-motion").addEventListener("change",e=>{document.body.classList.toggle("reduce-motion",e.target.checked);writeJSON("clickers-reduced-motion",e.target.checked)});
 $("ambient-sound").addEventListener("change",e=>{if(e.target.checked){const c=audio();if(c)c.resume()}});
 $("mobile-menu-button").addEventListener("click",()=>{const open=document.body.classList.toggle("mobile-nav-open");$("mobile-menu-button").setAttribute("aria-expanded",String(open))});
 $("sanctuary-search").addEventListener("input",e=>{searchQuery=e.target.value.trim().toLowerCase();renderLibrary();});
 $("sanctuary-search").addEventListener("keydown",e=>{if(e.key==="Enter")$("library").scrollIntoView({behavior:reducedMotion()?"auto":"smooth"})});
 $("library-sort").addEventListener("change",renderLibrary);
 document.querySelectorAll("[data-status]").forEach(btn=>btn.addEventListener("click",()=>{libraryStatus=btn.dataset.status;document.querySelectorAll("[data-status]").forEach(b=>b.classList.toggle("active",b===btn));renderLibrary()}));
 document.querySelectorAll("[data-view]").forEach(btn=>btn.addEventListener("click",()=>{libraryView=btn.dataset.view;document.querySelectorAll("[data-view]").forEach(b=>{const on=b===btn;b.classList.toggle("active",on);b.setAttribute("aria-pressed",String(on))});renderLibrary()}));
 document.querySelectorAll("[data-genre]").forEach(btn=>btn.addEventListener("click",()=>setGenre(btn.dataset.genre)));
 document.querySelectorAll("[data-genre-room]").forEach(btn=>btn.addEventListener("click",()=>setGenre(btn.dataset.genreRoom)));
 document.querySelectorAll("[data-list-tab]").forEach(btn=>btn.addEventListener("click",()=>{listTab=btn.dataset.listTab;document.querySelectorAll("[data-list-tab]").forEach(x=>x.classList.toggle("active",x===btn));renderLists()}));
 $("reader-chapter-select").addEventListener("change",e=>{const ix=Number(e.target.value);if(readerSource==="published")window.CLICKERS_STORE?.setChapter?.(ix);else setChapter(ix)});
 $("reader-progress-slider").addEventListener("input",e=>progressForReader(e.target.value));
 $("prevChapter").addEventListener("click",()=>navigateChapter(-1));
 $("nextChapter").addEventListener("click",()=>navigateChapter(1));
 $("fontDown").addEventListener("click",()=>changeReaderFontSize(-1));
 $("fontUp").addEventListener("click",()=>changeReaderFontSize(1));
 document.querySelectorAll("[data-reader-theme]").forEach(button=>button.addEventListener("click",()=>applyReaderTheme(button.dataset.readerTheme)));
 $("reader-highlight").addEventListener("click",saveHighlight);$("reader-note").addEventListener("click",openNote);
 $("reader-note-cancel").addEventListener("click",()=>{$("reader-note-popover").hidden=true;openReadingControls()});
 $("reader-note-save").addEventListener("click",saveNote);
 $("readerSave").addEventListener("click",toggleReaderBookmark);
 $("reader").addEventListener("mousemove",openReadingControls);$("reader").addEventListener("touchstart",openReadingControls,{passive:true});
 $("reader-scroll").addEventListener("scroll",()=>{if(!activeBook)return;const el=$("reader-scroll"),pct=Math.round(el.scrollTop/Math.max(1,el.scrollHeight-el.clientHeight)*100);if(readerSource==="custom"){const p=bookProgress(activeBook);if(Math.abs(Number(p.chapterProgress?.[activeChapter]??0)-pct)>8)saveCustomProgress({percent:pct})}else if(Math.abs(Number(bookProgress(activeBook).chapterProgress?.[activeChapter]??0)-pct)>8)window.CLICKERS_STORE?.setProgress?.(pct)});
 $("reader").addEventListener("click",e=>{if(e.target=== $("reader"))$("closeReader").click()});
 document.addEventListener("keydown",e=>{
  if(e.key==="/"&&!["INPUT","TEXTAREA","SELECT"].includes(document.activeElement.tagName)){e.preventDefault();$("sanctuary-search").focus()}
  if(e.key==="Escape"){if($("streak-modal").classList.contains("open"))closeModal("streak-modal");else if($("preferences-modal").classList.contains("open"))closeModal("preferences-modal");else if($("reader").classList.contains("open"))window.CLICKERS_STORE?.closeReader?.()}
 });
 document.addEventListener("pointerover",e=>{if(e.target.closest("[data-open-book]"))playTapSound()});
 window.addEventListener("clickers:catalogue-ready",e=>{publishedBooks=(e.detail?.books||[]).map(b=>({...b,source:"published",colors:b.colors||["#8D7B67","#51483D"]}));renderPrivateShelf();renderContinue();renderLibrary();setGenre(selectedGenre);renderProof()});
 window.addEventListener("clickers:reader-opened",e=>onReaderOpened(e.detail?.book,e.detail?.chapterIndex));
 window.addEventListener("clickers:private-shelf-hover",e=>{const b=findBook(e.detail?.id);updateCurrentCard(b||currentBook())});
 window.addEventListener("clickers:private-shelf-open",e=>{const b=findBook(e.detail?.id);if(b)bookToReader(b)});
 window.addEventListener("clickers:chapter-rendered",e=>{if(readerSource==="published"){onReaderChapterRendered(e.detail?.book,e.detail?.chapterIndex);openReadingControls()}});
 window.addEventListener("clickers:progress-updated",()=>{renderPrivateShelf();renderContinue();renderLibrary();renderLists();renderProof();updateStreakModal()});
 window.addEventListener("clickers:reader-closed",resetReader);
 window.addEventListener("clickers:saved-updated",()=>{renderPrivateShelf();renderContinue();renderLibrary();renderLists();renderProof()});
 window.addEventListener("storage",e=>{if([PROGRESS_KEY,SAVED_KEY,PINS_KEY,HIGHLIGHTS_KEY,NOTES_KEY,DAYS_KEY].includes(e.key)){renderPrivateShelf();renderContinue();renderLibrary();renderLists();renderProof();updateStreakModal()}});
 if(readJSON("clickers-reduced-motion",false)){$("reduced-motion").checked=true;document.body.classList.add("reduce-motion")}
 window.ClickersSanctuary={
  getBooks:()=>allBooks().slice(),
  getPinnedBooks:()=>pins().map(findBook).filter(Boolean),
  getBook:id=>findBook(id),
  pin:togglePin,
  open: id=>bookToReader(findBook(id)),
  setHover:id=>{const b=findBook(id);if(b)updateCurrentCard(b)}
 };
}
init();
})();