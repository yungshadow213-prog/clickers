(()=>{"use strict";
const $=id=>document.getElementById(id);
const esc=value=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const safeCover=value=>{const s=String(value||"").trim();if(/^https?:\\/\\//i.test(s))return s;if(!s||/^(?:data:|javascript:|\\/\\/)/i.test(s))return "";return "./"+s.replace(/^\\.\\//,"");};
const palette=[["#76513a","#27211d"],["#485b5c","#1a2528"],["#76504e","#291c23"],["#6d684a","#27281e"],["#4d4b69","#1d1d2c"],["#765d3e","#2a2118"]];
let catalogue=[];
function renderShelf(){const node=$("cw-shelf-books");if(!node)return;
 if(!catalogue.length){node.innerHTML='<div class="cw-shelf-empty"><span class="cw-shelf-empty-mark">✳</span><div><b>The shelves are being prepared.</b><small>Published books will appear here automatically.</small></div></div>';return;}
 node.innerHTML=catalogue.slice(0,8).map((book,index)=>{const cover=safeCover(book.cover),colors=palette[index%palette.length];return '<a class="cw-shelf-book" href="./book.html?book='+encodeURIComponent(book.id)+'" aria-label="Open '+esc(book.title)+' by '+esc(book.author||"Clickers author")+'">'+(cover?'<img src="'+esc(cover)+'" alt="Cover of '+esc(book.title)+'" loading="lazy">':'<span class="cw-shelf-cover-fallback" style="--cover-a:'+colors[0]+';--cover-b:'+colors[1]+'"><small>CLICKERS / ORIGINAL</small><strong>'+esc(book.title)+'</strong><small>BY '+esc(book.author||"CLICKERS AUTHOR")+'</small></span>')+'</a>';}).join("");
}
function renderContinue(){const node=$("cw-continue-slot");if(!node)return;
 let progress={};try{progress=JSON.parse(localStorage.getItem("clickers-reading-progress-v1")||"{}")||{};}catch{}
 const entries=Object.entries(progress).filter(([id,p])=>p&&Number.isFinite(Number(p.chapterIndex))&&catalogue.some(book=>String(book.id)===String(id))).sort((a,b)=>(Number(b[1].lastRead)||0)-(Number(a[1].lastRead)||0));
 if(!entries.length){node.innerHTML='<div class="cw-desk-empty-book" aria-hidden="true"><span>c.</span></div><div class="cw-continue-copy"><small>THE NEXT CHAPTER IS WAITING</small><h3>Your story will be right here.</h3><p>Open a book and Clickers will keep your place on this device.</p><a href="./store.html">FIND YOUR FIRST STORY <b>↗</b></a></div>';return;}
 const [id,p]=entries[0],book=catalogue.find(item=>String(item.id)===String(id)),cover=safeCover(book.cover),chapter=Math.max(0,Number(p.chapterIndex)||0);
 node.innerHTML=(cover?'<img class="cw-continue-cover" src="'+esc(cover)+'" alt="Cover of '+esc(book.title)+'">':'<div class="cw-desk-empty-book" aria-hidden="true"><span>c.</span></div>')+'<div class="cw-continue-copy"><small>BACK TO YOUR STORY / '+esc(book.genre||"FICTION").toUpperCase()+'</small><h3>'+esc(book.title)+'</h3><p>Pick up at '+esc(p.chapterTitle||("Chapter "+(chapter+1)))+'.</p><a href="./index.html?book='+encodeURIComponent(book.id)+'">CONTINUE READING <b>↗</b></a></div>';
}
function renderSaved(){let saved=[];try{saved=JSON.parse(localStorage.getItem("clickers-reading-list-v1")||"[]")||[];}catch{};const n=$("cw-saved-total");if(n)n.textContent=String(saved.length).padStart(2,"0");}
function update(){renderShelf();renderContinue();renderSaved();}
window.addEventListener("clickers:catalogue-ready",event=>{catalogue=Array.isArray(event.detail?.books)?event.detail.books:[];update();});
document.addEventListener("click",event=>{if(event.target.closest("[data-save-book]"))window.setTimeout(renderSaved,0);});
window.addEventListener("storage",event=>{if(event.key==="clickers-reading-list-v1"||event.key==="clickers-reading-progress-v1")update();});
catalogue=Array.isArray(window.READING_ROOM_BOOKS)?window.READING_ROOM_BOOKS.slice():[];
update();
})();