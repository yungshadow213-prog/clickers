/* Deterministic SVG bookshelf: the screenshot's physical book spines and oak ledge,
   kept crisp at every viewport and individually interactive. */
(()=>{
 "use strict";
 const host=document.getElementById("private-shelf-scene");
 if(!host)return;
 const esc=value=>String(value??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"}[ch]));
 const validColor=(value,fallback)=>/^#[0-9a-f]{6}$/i.test(String(value||""))?value:fallback;
 const palette=[
  ["#80613F","#3E3025"],["#68705E","#303B32"],["#8D6650","#49352B"],["#6F7779","#354247"],["#9A8060","#4E3C2B"],["#775A4D","#362723"],["#8C8B72","#4B5140"]
 ];
 let currentBooks=[];
 const titleFor=book=>String(book.title||"A book");
 function bookSvg(book,index,x){
  const pair=book.colors||[];
  const a=validColor(book.color||pair[0],palette[index%palette.length][0]);
  const b=validColor(book.color2||pair[1],palette[index%palette.length][1]);
  const width=[43,47,42,49,45,44,48][index%7];
  const height=[205,214,200,209,202,218,206][index%7];
  const top=-height;
  const safeId="spine-"+String(book.id||index).replace(/[^a-z0-9_-]/gi,"");
  const title=titleFor(book);
  const author=String(book.author||"CLICKERS EDITION").toUpperCase();
  const maxLen=Math.max(78,height-42);
  const titleSize=title.length>25?8.4:title.length>18?9.2:10.2;
  const authorSize=5.5;
  return `
  <g class="private-shelf-book" data-book-id="${esc(book.id)}" role="button" tabindex="0" aria-label="Open ${esc(title)} by ${esc(author)}">
   <ellipse cx="${width/2+2}" cy="2" rx="${width*.72}" ry="4.2" fill="#65503A" opacity=".18" filter="url(#softBookShadow)"/>
   <path d="M0 ${top+5} L5 ${top} L${width+3} ${top} L${width} ${top+5} Z" fill="#F0E5D0" stroke="#A48A67" stroke-width=".6"/>
   <path d="M${width} ${top+5} L${width+5} ${top+1} L${width+5} 0 L${width} 0 Z" fill="#5B4734" opacity=".55"/>
   <rect x="0" y="${top+4}" width="${width}" height="${height-4}" rx="2.2" fill="url(#${safeId}-spine)" stroke="#6D5239" stroke-opacity=".48" stroke-width=".7"/>
   <rect x="2" y="${top+7}" width="1.5" height="${height-14}" fill="#F1D9A9" opacity=".33"/>
   <rect x="${width-3}" y="${top+8}" width="1" height="${height-16}" fill="#211C17" opacity=".26"/>
   <rect x="5" y="${top+10}" width="${width-10}" height="${height-20}" rx="1" fill="none" stroke="#D8BD8A" stroke-opacity=".5" stroke-width=".65"/>
   <path d="M7 ${top+22} H${width-7} M7 -18 H${width-7}" stroke="#E0C18A" stroke-opacity=".64" stroke-width=".8"/>
   <circle cx="${width/2}" cy="${top+33}" r="3.1" fill="none" stroke="#E0C18A" stroke-opacity=".62" stroke-width=".7"/>
   <path d="M${width/2} ${top+29} v8 M${width/2-3} ${top+33} h6" stroke="#E0C18A" stroke-opacity=".55" stroke-width=".55"/>
   <text class="book-spine-title" x="${width/2}" y="${top+height*.58}" fill="#F2DDAE" font-family="Georgia,serif" font-size="${titleSize}" text-anchor="middle" dominant-baseline="middle" transform="rotate(-90 ${width/2} ${top+height*.58})" textLength="${maxLen}" lengthAdjust="spacingAndGlyphs">${esc(title)}</text>
   <text x="${width/2}" y="-8" fill="#E7CEA0" opacity=".85" font-family="Arial,sans-serif" font-size="${authorSize}" text-anchor="middle" letter-spacing=".4" transform="rotate(-90 ${width/2} -8)" textLength="${Math.min(62,author.length*3.1)}" lengthAdjust="spacingAndGlyphs">${esc(author)}</text>
   <path d="M7 ${top+height-16} H${width-7} M7 ${top+height-12} H${width-7}" stroke="#E0C18A" stroke-opacity=".42" stroke-width=".6"/>
   <rect x="0" y="${top+4}" width="${width}" height="${height-4}" fill="url(#${safeId}-shine)" opacity=".44" pointer-events="none"/>
   <defs>
    <linearGradient id="${safeId}-spine" x1="0" y1="0" x2="1" y2="0">
     <stop offset="0" stop-color="#211B17" stop-opacity=".5"/><stop offset=".13" stop-color="${a}"/>
     <stop offset=".48" stop-color="${a}"/><stop offset=".79" stop-color="${b}"/><stop offset="1" stop-color="#211B17" stop-opacity=".38"/>
    </linearGradient>
    <linearGradient id="${safeId}-shine" x1="0" y1="0" x2="1" y2="0">
     <stop offset="0" stop-color="#FFF4D8" stop-opacity=".16"/><stop offset=".27" stop-color="#FFF4D8" stop-opacity=".0"/><stop offset=".8" stop-color="#2D2016" stop-opacity=".08"/><stop offset="1" stop-color="#1F1711" stop-opacity=".25"/>
    </linearGradient>
   </defs>
  </g>`;
 }
 function brassBookends(){
  return `
   <g fill="none" stroke="url(#brass)" stroke-linecap="round" stroke-linejoin="round">
    <path d="M101 237 V183 Q101 176 108 176 H119" stroke-width="3.2"/>
    <path d="M95 238 H129 Q133 238 133 234" stroke-width="3"/>
    <path d="M508 237 V183 Q508 176 501 176 H490" stroke-width="3.2"/>
    <path d="M514 238 H480 Q476 238 476 234" stroke-width="3"/>
   </g>
   <g fill="#C1A16F" opacity=".55"><circle cx="102" cy="182" r="2.1"/><circle cx="507" cy="182" r="2.1"/></g>`;
 }
 function sceneSvg(books){
  const count=Math.max(1,books.length),widths=books.map((b,i)=>[43,47,42,49,45,44,48][i%7]);
  const total=widths.reduce((a,b)=>a+b,0)+Math.max(0,count-1)*8;
  let x=Math.max(122,(620-total)/2);
  const spines=books.map((book,i)=>{const current=x;const svg=bookSvg(book,i,current);x+=widths[i]+8;return `<g transform="translate(${current},242)">${svg}</g>`}).join("");
  return `
  <svg viewBox="0 0 620 290" preserveAspectRatio="xMidYMid meet" role="group" aria-label="Light oak shelf with ${count} pinned books">
   <defs>
    <filter id="shelfShadow" x="-15%" y="-70%" width="130%" height="230%"><feGaussianBlur stdDeviation="9"/></filter>
    <filter id="softBookShadow" x="-35%" y="-20%" width="170%" height="190%"><feGaussianBlur stdDeviation="2.8"/></filter>
    <linearGradient id="brass" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#8D7048"/><stop offset=".35" stop-color="#E5C995"/><stop offset=".66" stop-color="#B48F5C"/><stop offset="1" stop-color="#80613B"/></linearGradient>
    <linearGradient id="oakTop" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#F0DFC3"/><stop offset=".5" stop-color="#D8BB96"/><stop offset="1" stop-color="#C5A078"/></linearGradient>
    <linearGradient id="oakFront" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#D5B58C"/><stop offset=".22" stop-color="#C5A079"/><stop offset=".7" stop-color="#B28C65"/><stop offset="1" stop-color="#98744F"/></linearGradient>
    <pattern id="oakGrain" width="132" height="18" patternUnits="userSpaceOnUse"><path d="M0 4 C32 1 57 8 87 4 S120 3 132 5 M-5 12 C22 9 48 14 75 11 S112 11 137 13" fill="none" stroke="#886442" stroke-opacity=".14" stroke-width=".7"/><path d="M12 7 C31 5 43 8 58 7" fill="none" stroke="#FFF7E8" stroke-opacity=".23" stroke-width=".6"/></pattern>
    <linearGradient id="bookendMetal" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#8E7048"/><stop offset=".28" stop-color="#D4B77D"/><stop offset=".55" stop-color="#F1D9A6"/><stop offset="1" stop-color="#A17F4F"/></linearGradient>
   </defs>
   <ellipse cx="322" cy="258" rx="272" ry="16" fill="#6D5238" opacity=".18" filter="url(#shelfShadow)"/>
   ${brassBookends()}
   ${spines}
   <path d="M37 245 H584 L578 258 H44 Z" fill="url(#oakFront)" stroke="#A47E55" stroke-opacity=".48" stroke-width=".8"/>
   <path d="M39 242 H583 L584 248 H37 Z" fill="url(#oakTop)" stroke="#B18D65" stroke-opacity=".48" stroke-width=".7"/>
   <path d="M39 242 H583 L584 258 H37 Z" fill="url(#oakGrain)" opacity=".9"/>
   <path d="M42 244 H580" stroke="#FFF6E4" stroke-opacity=".72" stroke-width="1"/>
   <path d="M45 253 C133 251 194 255 275 252 S443 254 576 251" fill="none" stroke="#886442" stroke-opacity=".27" stroke-width=".8"/>
   <path d="M37 258 H584" stroke="#A17C55" stroke-opacity=".5" stroke-width=".7"/>
   <path d="M51 260 H570" stroke="#FFF7E8" stroke-opacity=".19" stroke-width=".7"/>
  </svg>`;
 }
 function setBooks(books){
  currentBooks=(Array.isArray(books)?books:[]).slice(0,7);
  host.innerHTML=sceneSvg(currentBooks);
 }
 function activateBook(bookId){
  if(!bookId)return;
  window.dispatchEvent(new CustomEvent("clickers:private-shelf-open",{detail:{id:bookId}}));
 }
 host.addEventListener("pointerover",event=>{
  const group=event.target.closest("[data-book-id]");
  if(!group)return;
  if(group.dataset.bookId!==host.dataset.hoveredBook){
   host.dataset.hoveredBook=group.dataset.bookId;
   window.dispatchEvent(new CustomEvent("clickers:private-shelf-hover",{detail:{id:group.dataset.bookId}}));
  }
 });
 host.addEventListener("pointerout",event=>{
  const old=event.target.closest("[data-book-id]");
  if(!old||old.contains(event.relatedTarget))return;
  /* Keep the selected book active while the pointer travels from its spine
     to the floating Currently Reading card elsewhere inside the hero. */
  if(event.relatedTarget?.closest?.(".hero-architecture"))return;
  if(!host.contains(event.relatedTarget?.closest?.("[data-book-id]"))){
   delete host.dataset.hoveredBook;
   window.dispatchEvent(new CustomEvent("clickers:private-shelf-hover",{detail:{id:null}}));
  }
 });
 const hero=host.closest(".hero-architecture");
 hero?.addEventListener("pointerleave",()=>{
  delete host.dataset.hoveredBook;
  window.dispatchEvent(new CustomEvent("clickers:private-shelf-hover",{detail:{id:null}}));
 });
 host.addEventListener("click",event=>{
  const group=event.target.closest("[data-book-id]");if(group)activateBook(group.dataset.bookId);
 });
 host.addEventListener("keydown",event=>{
  const group=event.target.closest("[data-book-id]");
  if(group&&(event.key==="Enter"||event.key===" ")){event.preventDefault();activateBook(group.dataset.bookId)}
 });
 window.ClickersLibraryScene={setBooks,setGenre:()=>{},dispose:()=>{host.replaceChildren()}};
 const initial=window.ClickersSanctuary?.getPinnedBooks?.()||[];
 setBooks(initial.map(book=>({id:book.id,title:book.title,author:book.author,colors:book.colors,color:book.colors?.[0],color2:book.colors?.[1]})));
 window.addEventListener("clickers:catalogue-ready",()=>setBooks(window.ClickersSanctuary?.getPinnedBooks?.()||[]));
})();