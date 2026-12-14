function detectPakistan(){
  let tz=""; try{ tz=Intl.DateTimeFormat().resolvedOptions().timeZone||""; }catch(e){}
  const locales=(navigator.languages&&navigator.languages.length)?navigator.languages:[navigator.language||""];
  return tz==="Asia/Karachi"||locales.some(function(l){return /[-_]PK\b/i.test(l||"");});
}
const inPakistan=detectPakistan();
function pakistanView(){ return inPakistan; }
function viewLabel(){ return pakistanView()?"Pakistan view":"International view"; }
/* Region rules: global picks appear in both views. Pakistan-marketplace
   picks appear in the Pakistan view only, unless the owner flags a specific
   overseas-shipped item with overseas:true. Merchant codes are internal. */
function productVisible(p){ return !!p && (pakistanView() || p.overseas===true || p.merchant==="global"); }
function visibleProducts(){ return Object.values(PRODUCTS).filter(productVisible); }
function visibleInCategory(c){ return c.products.filter(productVisible); }
const wish=new Set(); let compare=[];
let catState={slug:null,sub:"All",sort:"featured"};
const app=document.getElementById("app");
const I={
  heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19.5 12.6 12 20l-7.5-7.4A5 5 0 1 1 12 6.2a5 5 0 1 1 7.5 6.4Z"/></svg>',
  scales:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3v18M5 7l7-2 7 2M3 13l2-6 2 6a3.5 3.5 0 0 1-4 0ZM17 13l2-6 2 6a3.5 3.5 0 0 1-4 0ZM8 21h8"/></svg>',
  arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  ext:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M9 7h8v8"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5.5"/></svg>'
};
function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;"); }
/* The earlier category photograph for each card and category page.
   Toys keeps the owner's RC truck with two more Traxxas vehicles
   in the dark studio there. The circling
   hero tiles carry their own earlier graphics, on their original
   backgrounds, in HERO_TILES. */
function img(id){
  if(id==="toys-hero") return "assets/media/pullcart-toys-rc-studio.webp";
  if(id==="beauty-hero") return "assets/media/pullcart-beauty-hero-v2.webp";
  if(id==="auto-hero") return "assets/media/pullcart-auto-garage-v2.webp";
  if(id==="gaming-hero") return "assets/media/pullcart-gaming-hero-v2.webp";
  if(id==="fitness-hero") return "assets/media/pullcart-fitness-hero-v2.webp";
  if(id==="women-hero") return "assets/media/pullcart-women-hero-v3.webp";
  if(id==="sports-hero") return "assets/media/pullcart-sports-hero-v2.webp";
  if(id==="groceries-hero") return "assets/media/pullcart-groceries-hero-v2.webp";
  if(id==="kitchen-hero") return "assets/media/pullcart-kitchen-hero-v2.webp";
  return "assets/v2-"+id+".webp";
}
function catAlt(c){ return (CAT_ALT[c.slug]||c.name)+" — category visual"; }
function catBy(slug){ return CATS.filter(function(c){return c.slug===slug;})[0]; }
function subsOf(c){ const out=[]; visibleInCategory(c).forEach(function(p){ if(out.indexOf(p.sub)<0) out.push(p.sub); }); return out; }
function subSlug(s){ return String(s).toLowerCase().replace(/&/g," and ").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,""); }
function subHref(c,sub){ return "#/c/"+c.slug+"/"+subSlug(sub); }
/* ---------- the full category menu ----------
   Hot categories first, Hobby Cars as its own stop beside Toys &
   Hobbies (Diecast Models stays under Toys), then the rest of the
   twelve. The bar is
   measured, never guessed: as many stops as the width holds stay in
   the open, the remainder move under More with their sub-categories,
   and the count is worked out again whenever the width changes.
   Sub-categories are the catalogue's own, in the visitor's region,
   so no menu stop ever leads to an empty page. */
const MENU_LABELS={electronics:"Electronics",women:"Women's Fashion",beauty:"Beauty",
  home:"Home & Living",toys:"Toys & Hobbies",gaming:"PC & Gaming",kitchen:"Kitchen",
  men:"Men's Fashion",fitness:"Fitness",auto:"Automotive",sports:"Sports",groceries:"Groceries"};
const MENU_CATS=["electronics","women","beauty","home","toys","gaming","kitchen","men",
  "fitness","auto","sports","groceries"];
const MENU_ITEMS=[{slug:"electronics"},{slug:"women"},{slug:"beauty"},{slug:"home"},
  {slug:"toys"},
  {slug:"toys",sub:"RC Vehicles",label:"Hobby Cars"},
  {slug:"gaming"},{slug:"kitchen"},{slug:"men"},{slug:"fitness"},{slug:"auto"},
  {slug:"sports"},{slug:"groceries"}];
const CHEV='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
function subLabel(c,sub){
  if(c.slug==="toys"&&sub==="RC Vehicles") return "RC Cars & Trucks";
  if(c.slug==="toys"&&sub==="Diecast & Models") return "Diecast Models";
  return sub;
}
function orderedSubs(c){
  const vis=subsOf(c);
  const pref=c.slug==="toys"
    ? ["RC Vehicles","Diecast & Models","Building Sets","Collectibles"]
    : c.areas.map(function(a){return a[0];});
  return pref.filter(function(s){return vis.indexOf(s)>=0;})
    .concat(vis.filter(function(s){return pref.indexOf(s)<0;}));
}
function subCount(c,sub){
  return visibleInCategory(c).filter(function(p){return p.sub===sub;}).length;
}
function menuSubList(c){
  return orderedSubs(c).map(function(s){
    return '<li><a href="'+subHref(c,s)+'"><span>'+esc(subLabel(c,s))+'</span><small>'+subCount(c,s)+'</small></a></li>';
  }).join("");
}
function catDropHTML(c){
  return '<div class="cat-drop"><div class="cat-drop-card">'+
    '<a class="cat-drop-media" href="#/c/'+c.slug+'" aria-label="'+esc(c.name)+'">'+
      '<img src="'+img(c.slug+"-hero")+'" alt="" loading="lazy" />'+
      '<span>'+visibleInCategory(c).length+' picks</span></a>'+
    '<div class="cat-drop-body"><p class="cat-drop-name">'+esc(c.name)+'</p>'+
      '<p class="cat-drop-tag">'+esc(c.tag)+'</p>'+
      '<ul class="cat-subs">'+menuSubList(c)+'</ul>'+
      '<a class="cat-drop-all" href="#/c/'+c.slug+'">View all '+esc(c.name)+' '+I.arrow+'</a>'+
    '</div></div></div>';
}
const catMenu=document.getElementById("cat-menu");
const catPanel=document.getElementById("cat-panel");
const catBurger=document.getElementById("cat-burger");
let menuOverflow=[];
function renderCatMenu(){
  catMenu.innerHTML=MENU_ITEMS.filter(function(it){
      const c=catBy(it.slug);
      return c&&(!it.sub||subsOf(c).indexOf(it.sub)>=0);
    }).map(function(it){
      const c=catBy(it.slug);
      if(it.sub) return '<div class="cat-item hot" data-menu-item data-slug="'+c.slug+
        '" data-sub-slug="'+subSlug(it.sub)+'" data-label="'+esc(it.label)+'">'+
        '<a class="cat-link" href="'+subHref(c,it.sub)+'">'+esc(it.label)+'</a></div>';
      return '<div class="cat-item" data-menu-item data-slug="'+c.slug+'">'+
        '<a class="cat-link" href="#/c/'+c.slug+'" aria-haspopup="true">'+
        esc(MENU_LABELS[c.slug]||c.name)+CHEV+'</a>'+catDropHTML(c)+'</div>';
    }).join("")+
    '<div class="cat-item more" id="cat-more">'+
      '<button class="cat-link" type="button" aria-haspopup="true">More'+CHEV+'</button>'+
      '<div class="cat-drop" id="more-drop"></div></div>';
  /* the phone panel: the Hobby Cars stop, then all twelve categories,
     each opening its own sub-categories */
  const toys=catBy("toys");
  const hot=[["RC Vehicles","Hobby Cars"]]
    .filter(function(h){return subsOf(toys).indexOf(h[0])>=0;})
    .map(function(h){ const n=subCount(toys,h[0]);
      return '<a href="'+subHref(toys,h[0])+'"><b>'+esc(h[1])+'</b>'+
      '<span>'+n+(n===1?" pick":" picks")+'</span></a>'; }).join("");
  catPanel.innerHTML='<div class="cat-panel-in"><div class="cat-hot">'+hot+'</div>'+
    MENU_CATS.map(function(slug){
      const c=catBy(slug);
      return '<div class="acc" data-acc-cat="'+c.slug+'"><div class="acc-row">'+
        '<a class="acc-main" href="#/c/'+c.slug+'"><img src="'+img(c.slug+"-hero")+'" alt="" loading="lazy" />'+
        '<span><b>'+esc(c.name)+'</b><small>'+visibleInCategory(c).length+' picks · guide</small></span></a>'+
        '<button class="acc-btn" type="button" data-acc="'+c.slug+'" aria-expanded="false" '+
          'aria-controls="acc-'+c.slug+'" aria-label="Sub-categories of '+esc(c.name)+'">'+CHEV+'</button></div>'+
        '<div class="acc-subs" id="acc-'+c.slug+'" hidden>'+
          orderedSubs(c).map(function(s){
            return '<a href="'+subHref(c,s)+'">'+esc(subLabel(c,s))+' <small>'+subCount(c,s)+'</small></a>';
          }).join("")+
          '<a class="all" href="#/c/'+c.slug+'">View all</a>'+
        '</div></div>';
    }).join("")+
    '<div class="cat-panel-links">'+
      '<a href="#/categories">All Guides</a><a href="#/">Home</a>'+
      '<a href="#/page/about">About</a><a href="#/page/faq">FAQ</a>'+
      '<a href="#/page/disclosure">Affiliate Disclosure</a><a href="#/wishlist">Your Wishlist</a>'+
    '</div></div>';
}
function renderMore(hidden){
  const secs=hidden.map(function(el){
    const c=catBy(el.getAttribute("data-slug"));
    const subSlugWanted=el.getAttribute("data-sub-slug");
    if(subSlugWanted){
      const sub=subsOf(c).filter(function(s){return subSlug(s)===subSlugWanted;})[0];
      return '<div class="more-sec"><h3><a href="'+subHref(c,sub)+'">'+
        esc(el.getAttribute("data-label"))+'</a></h3><ul><li><a href="#/c/'+c.slug+'"><span>'+
        esc(c.name)+'</span><small>'+visibleInCategory(c).length+'</small></a></li></ul></div>';
    }
    return '<div class="more-sec"><h3><a href="#/c/'+c.slug+'">'+esc(c.name)+'</a></h3>'+
      '<ul>'+menuSubList(c)+'</ul></div>';
  });
  secs.push('<div class="more-sec"><p class="more-kick">PULLCART</p><ul>'+
    '<li><a href="#/categories"><span>All Twelve Guides</span></a></li>'+
    '<li><a href="#/page/about"><span>About</span></a></li>'+
    '<li><a href="#/page/faq"><span>FAQ</span></a></li>'+
    '<li><a href="#/page/disclosure"><span>Affiliate Disclosure</span></a></li>'+
    '</ul></div>');
  const cols=Math.min(3,secs.length);
  const drop=document.getElementById("more-drop");
  drop.style.width="min("+(cols===1?280:cols===2?440:624)+"px,calc(100vw - 32px))";
  drop.innerHTML='<div class="more-card"><div class="more-grid" style="grid-template-columns:repeat('+
    cols+',minmax(0,1fr))">'+secs.join("")+'</div></div>';
}
function updateMenuActive(){
  const parts=location.hash.replace(/^#\/?/,"").split("/");
  const slug=parts[0]==="c"?parts[1]:null, sub=parts[0]==="c"?(parts[2]||""):"";
  const items=Array.prototype.slice.call(catMenu.querySelectorAll("[data-menu-item]"));
  const hotOn=items.some(function(el){
    return el.getAttribute("data-slug")===slug&&el.getAttribute("data-sub-slug")===sub&&sub; });
  items.forEach(function(el){
    const elSub=el.getAttribute("data-sub-slug");
    el.classList.toggle("on",el.getAttribute("data-slug")===slug&&
      (elSub?elSub===sub:!hotOn));
  });
  const more=document.getElementById("cat-more");
  if(more) more.classList.toggle("on",menuOverflow.some(function(el){return el.classList.contains("on");}));
  Array.prototype.forEach.call(catPanel.querySelectorAll("[data-acc-cat]"),function(el){
    el.classList.toggle("on",el.getAttribute("data-acc-cat")===slug);
  });
}
function layoutCatMenu(){
  if(window.innerWidth<=880) return;
  const items=Array.prototype.slice.call(catMenu.querySelectorAll("[data-menu-item]"));
  const more=document.getElementById("cat-more");
  if(!items.length||!more) return;
  items.forEach(function(el){ el.classList.remove("menu-off","align-right"); });
  const avail=catMenu.clientWidth, reserve=more.offsetWidth+2;
  let used=0; menuOverflow=[];
  items.forEach(function(el){
    const w=el.offsetWidth+2;
    if(!menuOverflow.length&&used+w+reserve<=avail) used+=w;
    else{ menuOverflow.push(el); el.classList.add("menu-off"); }
  });
  renderMore(menuOverflow);
  items.forEach(function(el){
    if(el.classList.contains("menu-off")) return;
    if(el.getBoundingClientRect().left+398>window.innerWidth-12) el.classList.add("align-right");
  });
  updateMenuActive();
}
function closeCatPanel(){
  catPanel.hidden=true; catBurger.setAttribute("aria-expanded","false");
}
renderCatMenu();
layoutCatMenu();
if(document.fonts&&document.fonts.ready) document.fonts.ready.then(layoutCatMenu);
let menuResizeTimer;
window.addEventListener("resize",function(){
  clearTimeout(menuResizeTimer);
  menuResizeTimer=setTimeout(function(){
    if(window.innerWidth>880) closeCatPanel();
    layoutCatMenu();
  },120);
});
/* after a menu click the dropdown steps aside until the pointer leaves */
catMenu.addEventListener("click",function(e){
  const a=e.target.closest("a"); if(!a) return;
  const item=a.closest(".cat-item");
  if(item){ item.classList.add("drop-off");
    item.addEventListener("mouseleave",function(){item.classList.remove("drop-off");},{once:true}); }
  if(document.activeElement&&document.activeElement.blur) document.activeElement.blur();
});
catBurger.addEventListener("click",function(){
  const open=catPanel.hidden;
  catPanel.hidden=!open;
  catBurger.setAttribute("aria-expanded",open?"true":"false");
  if(open) catPanel.scrollTop=0;
});
catPanel.addEventListener("click",function(e){
  const btn=e.target.closest("[data-acc]");
  if(btn){
    const box=document.getElementById("acc-"+btn.getAttribute("data-acc"));
    const open=box.hidden;
    Array.prototype.forEach.call(catPanel.querySelectorAll(".acc-subs"),function(s){s.hidden=true;});
    Array.prototype.forEach.call(catPanel.querySelectorAll("[data-acc]"),function(b){
      b.setAttribute("aria-expanded","false"); });
    box.hidden=!open; btn.setAttribute("aria-expanded",open?"true":"false");
    return;
  }
  if(e.target.closest("a")) closeCatPanel();
});
document.addEventListener("keydown",function(e){
  if(e.key==="Escape") closeCatPanel();
});
/* Standing product-image rule (see --product-background): p.visual must be
   a transparent cutout of the original product. This shared renderer puts
   every current and future product on the one PULLCART background, complete
   inside its frame, in cards, product pages, rails, search results,
   wishlist, comparison and related picks. Do not add an opaque black or
   white product background, a crop, or a product-image zoom. */
function mediaHTML(p){ return '<img class="product-image" src="'+img(p.visual)+'" data-label="'+esc(p.visualLabel)+'" alt="'+esc(p.visualLabel)+' — '+(p.visual.slice(-5)==="-hero"?"category visual":"product-type visual")+'" loading="eager" />'; }
function visualChip(p){ return p.visual.slice(-5)==="-hero"?"CATEGORY VISUAL":"TYPE VISUAL"; }
function priceLink(p,cls){
  return '<a class="'+(cls||"price-btn")+'" href="'+esc(p.url)+'" target="_blank" rel="noopener" data-product-link="'+p.id+'">Check Price '+I.ext+'</a>';
}
function bindProductLinks(){
  if(!window.museShopping) return;
  document.querySelectorAll("[data-product-link]").forEach(function(a){
    const p=PRODUCTS[a.getAttribute("data-product-link")];
    if(p) window.museShopping.bindProduct(a,{type:"browser",citation_id:"pullcart-"+p.id,url:p.url,name:p.name,image_url:null});
  });
}
let toastTimer;
function toast(msg){ const t=document.getElementById("toast"); t.textContent=msg; t.classList.add("on");
  clearTimeout(toastTimer); toastTimer=setTimeout(function(){t.classList.remove("on");},2600); }
function badges(){
  const w=document.getElementById("wish-badge"),c=document.getElementById("cmp-badge");
  const wn=Array.from(wish).filter(function(id){return productVisible(PRODUCTS[id]);}).length;
  const cn=compare.filter(function(id){return productVisible(PRODUCTS[id]);}).length;
  w.textContent=wn; w.classList.toggle("on",wn>0); c.textContent=cn; c.classList.toggle("on",cn>0);
}
function otherViewNote(n,what){
  return n?'<p class="count-note" style="margin-top:20px">'+n+' '+what+(n===1?" is":"s are")+
    ' not shown in your region.</p>':"";
}
function card(p){
  return '<article class="p-card"><div class="p-media product-media"><a href="#/p/'+p.id+'" aria-label="'+esc(p.name)+'">'+mediaHTML(p)+'</a>'+
    '<span class="visual-chip">'+visualChip(p)+'</span>'+
    '<button class="wish-btn'+(wish.has(p.id)?" on":"")+'" data-act="wish" data-id="'+p.id+'" aria-label="Save '+esc(p.name)+' to wishlist">'+I.heart+'</button></div>'+
    '<div class="p-body"><span class="p-sub">'+esc(p.cat.name)+' · '+esc(p.sub)+'</span>'+
    '<h3 class="p-name"><a href="#/p/'+p.id+'">'+esc(p.name)+'</a></h3>'+
    '<p class="p-note">'+esc(p.note)+'</p>'+
    '<div class="p-acts">'+priceLink(p)+
    '<button class="cmp-btn'+(compare.indexOf(p.id)>=0?" on":"")+'" data-act="cmp" data-id="'+p.id+'" aria-label="Compare '+esc(p.name)+'" title="Add to comparison">'+I.scales+'</button></div></div></article>';
}
function catTile(c,cls){
  return '<a class="cat-tile '+(cls||"")+'" href="#/c/'+c.slug+'">'+
    '<img src="'+img(c.slug+"-hero")+'" alt="'+esc(catAlt(c))+'" loading="eager" />'+
    '<span class="cat-count">'+visibleInCategory(c).length+' picks · guide</span>'+
    '<span class="cat-meta"><h3>'+esc(c.name)+'</h3><p>'+esc(c.tag)+'</p></span>'+
    '<span class="cat-arrow">'+I.arrow+'</span></a>';
}
function bento(){
  const spans=["w2","","","","","w2","w2","","","","w2"];
  return '<div class="bento">'+CATS.map(function(c,i){return catTile(c,spans[i]);}).join("")+'</div>';
}
function crumb(items){
  return '<nav class="crumb" aria-label="Breadcrumb">'+items.map(function(it,i){
    return (i?'<span aria-hidden="true">/</span>':"")+(it[1]?'<a href="'+it[1]+'">'+esc(it[0])+'</a>':'<span>'+esc(it[0])+'</span>');
  }).join("")+'</nav>';
}
/* The shopping universe in motion: the original layered composition, slowly
   orbiting the centre like stars. Every tile keeps its depth — front tiles
   travel a wider orbit, larger and crisper; back tiles a tighter one,
   smaller and softer, behind the words. Orbits are measured from the hero
   box with the tile's own size, bob and parallax reserved, so nothing ever
   leaves the screen. Hover or keyboard focus eases the turn to a stop. */
let heroAnim=null;
function initHero(){
  const hero=document.getElementById("hero");
  if(!hero) return;
  if(heroAnim) cancelAnimationFrame(heroAnim);
  const els=Array.prototype.slice.call(hero.querySelectorAll(".tile"));
  /* the orbit box: the whole hero on desktop, the square circle stage
     on phones and tablets (see the --stage rules in the stylesheet) */
  const stage=hero.querySelector(".tiles");
  const still=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let turn=0, speed=1, goal=1, last=0, t=0;
  let px=0, py=0, tx=0, ty=0, boxW=0, sizes=[];
  function narrow(){ return hero.clientWidth<=880; }
  function measure(){
    boxW=hero.clientWidth;
    sizes=els.map(function(el){ return [el.offsetWidth,el.offsetHeight]; });
  }
  function place(){
    if(hero.clientWidth!==boxW) measure();
    const W=stage.clientWidth, H=stage.clientHeight, cx=W/2, cy=H/2;
    const small=narrow();
    els.forEach(function(el,i){
      const d=HERO_TILES[+el.getAttribute("data-tile")];
      const front=d.layer==="front";
      const w=sizes[i][0], h=sizes[i][1];
      /* on the small circle each star keeps its own paired angle
         (see HERO_TILES), so the pairs, the single and the gaps
         between them turn together */
      const a=((small&&d.m!=null?d.m:d.a)+turn)*Math.PI/180, c=Math.cos(a), n=Math.sin(a);
      let ox, oy, bob, driftX, driftY;
      if(small){
        /* a true circle, like planets: the big front tiles on their
           orbit, each smaller partner tucked at its big tile's corner
           a step further out, the single on its own. Every depth is
           clamped fully inside the stage — the pad also covers the
           float bob, so no tile ever touches an edge, whatever the
           phone width. Partners share a bob phase, so a pair floats
           as one piece and never pulls apart */
        const pad=9;
        const r=Math.min(Math.max(0,Math.min(cx-w/2,cy-h/2)-pad),Math.min(W,H)*d.mr);
        ox=r*c; oy=r*n;
        bob=still?0:Math.sin(t*.55+d.ph)*2.5;
        driftX=0; driftY=0;
      }else{
        /* desktop: the original soft-cornered orbit, pulled in a little
           so every tile keeps a clear margin from the screen edges —
           the pad reserves that margin, the bob and the parallax */
        const pad=front?54:40;
        const rx=Math.max(0,(cx-w/2-pad))*(front?1:.82);
        const ry=Math.max(0,(cy-h/2-pad))*(front?1:.88);
        const e=.62;
        ox=rx*Math.sign(c)*Math.pow(Math.abs(c),e);
        oy=ry*Math.sign(n)*Math.pow(Math.abs(n),e);
        bob=still?0:Math.sin(t*.55+d.a)*4;
        const depth=front?1:.45;
        driftX=px*10*depth; driftY=py*7*depth;
      }
      const x=cx+ox-w/2+driftX;
      const y=cy+oy-h/2+bob+driftY;
      el.style.transform="translate3d("+x.toFixed(1)+"px,"+y.toFixed(1)+"px,0)";
    });
  }
  measure(); place();
  if(still) return;
  hero.addEventListener("pointermove",function(ev){
    const r=hero.getBoundingClientRect();
    tx=((ev.clientX-r.left)/r.width-.5)*2;
    ty=((ev.clientY-r.top)/r.height-.5)*2;
  });
  hero.addEventListener("pointerleave",function(){ tx=0; ty=0; goal=1; });
  els.forEach(function(el){
    el.addEventListener("pointerenter",function(){ goal=0; });
    el.addEventListener("pointerleave",function(){ goal=1; });
    el.addEventListener("focusin",function(){ goal=0; });
    el.addEventListener("focusout",function(){ goal=1; });
  });
  function frame(now){
    if(!document.body.contains(hero)){ heroAnim=null; return; }
    const dt=Math.min(.05,last?(now-last)/1000:0); last=now; t+=dt;
    speed+=(goal-speed)*Math.min(1,dt*3.2);
    /* one gentle turn in 80 seconds on desktop; the small circle turns a
       little faster, so the circulation is clearly alive on a phone */
    turn=(turn+dt*speed*(narrow()?7:4.5))%360;
    px+=(tx-px)*Math.min(1,dt*3); py+=(ty-py)*Math.min(1,dt*3);
    place();
    heroAnim=requestAnimationFrame(frame);
  }
  heroAnim=requestAnimationFrame(frame);
}
function viewHome(){
  const tiles=HERO_TILES.map(function(t,i){
    return '<div class="tile '+t.layer+'" data-tile="'+i+'">'
      +'<a class="tile-card" style="animation-delay:'+(0.15+i*0.11)+'s" href="#/c/'+t.c+'" aria-label="Explore '+esc(t.lab)+'">'
      +'<img src="'+t.src+'" alt="'+esc(t.alt)+'" fetchpriority="high" />'
      +'<span class="tile-lab"><i></i><span class="lab-full">'+esc(t.lab)+'</span><span class="lab-short">'+esc(t.s)+'</span></span></a></div>';
  }).join("");
  const feats=[
    {slug:"electronics",vis:"electronics-9",rev:false},
    {slug:"kitchen",vis:"kitchen-2",rev:true},
    {slug:"home",vis:"home-3",rev:false}
  ].map(function(f){
    const c=catBy(f.slug);
    return '<article class="feature'+(f.rev?" rev":"")+'"><div class="f-media product-media"><img class="product-image" src="'+img(f.vis)+'" alt="'+esc(c.name)+' — category visual" loading="eager" /><span class="visual-chip">GUIDE</span></div>'+
      '<div class="f-body"><span class="p-sub">'+esc(c.name)+' · Buying guide</span><h3>'+esc(c.guideTitle)+'</h3><p>'+esc(c.guide[0])+'</p>'+
      '<div class="f-acts"><a class="btn" href="#/c/'+c.slug+'">Read the guide '+I.arrow+'</a></div></div></article>';
  }).join("");
  const rail=CATS.map(function(c){ const s=visibleInCategory(c); return s.length?card(s[0]):""; }).join("");
  const collections=COLLECTIONS.map(function(col){
    const items=col.ids.map(function(id){return PRODUCTS[id];}).filter(productVisible);
    return '<article class="collection"><span class="collection-media product-media"><img class="product-image" src="'+img(col.img)+'" alt="'+esc(col.t)+' — category visual" loading="eager" /></span><div>'+
      '<span class="p-sub">'+col.k+'</span><h3>'+esc(col.t)+'</h3><p>'+esc(col.p)+'</p><ul>'+
      items.map(function(p){return '<li><a href="#/p/'+p.id+'"><span>'+esc(p.name)+'</span><span aria-hidden="true">→</span></a></li>';}).join("")+
      '</ul></div></article>';
  }).join("");
  app.innerHTML=
  '<section class="hero" id="hero">'+
    '<div class="ring r1"></div><div class="ring r2"></div><div class="ring r3"></div>'+
    '<div class="orbit" aria-hidden="true"><i></i><i></i><i></i></div>'+
    '<div class="tiles">'+tiles+'</div>'+
    '<div class="hero-center">'+
      '<img class="hero-logo" src="assets/media/pullcart-logo.png" alt="PULLCART" />'+
      '<span class="hero-kick"><b>'+viewLabel().toUpperCase()+'</b> GUIDES BEFORE GRID</span>'+
      '<h1>Every cart.<br /><span class="o">One universe.</span></h1>'+
      '<p class="hero-sub">Twelve buying guides and a short list of specific, useful picks — chosen for shoppers in Pakistan and beyond, with links to check the latest price and details at the partner store.</p>'+
      '<div class="hero-ctas"><a class="btn" href="#/categories">Explore the guides '+I.arrow+'</a>'+
      '<a class="btn btn-ghost" href="#/page/about">How PULLCART works</a></div>'+
      '<div class="hero-stats"><span><b>12</b> guides</span><span><b>'+visibleProducts().length+'</b> picks in this view</span><span><b>2</b> region views</span></div>'+
    '</div></section>'+
  '<div class="wrap">'+
  '<section class="block"><div class="sec-head"><div><h2>Twelve worlds, <span class="o">one cart</span></h2>'+
  '<p>Every category opens with a buying guide, the checks that matter, and a short list of specific products.</p></div>'+
  '<a class="sec-link" href="#/categories">All guides '+I.arrow+'</a></div>'+bento()+'</section>'+
  '<section class="block"><div class="sec-head"><div><h2>Start with the <span class="o">guide</span></h2>'+
  '<p>Three editorial starting points. The guide comes first; the product links follow.</p></div></div>'+feats+'</section>'+
  '<section class="block"><div class="sec-head"><div><h2>One pick from <span class="o">every world</span></h2>'+
  '<p>Specific products with original buying notes. Use “Check Price” to see the latest price and details at the partner store.</p></div></div>'+
  '<div class="rail">'+rail+'</div></section>'+
  '<section class="block"><div class="sec-head"><div><h2>Curated <span class="o">collections</span></h2>'+
  '<p>Small, practical groups built around a routine rather than a catalogue.</p></div></div>'+
  '<div class="collection-grid">'+collections+'</div></section>'+
  '<section class="block"><div class="sec-head"><div><h2>How PULLCART <span class="o">works</span></h2></div></div>'+
  '<div class="steps">'+
    '<div class="step"><span class="n">01</span><h3>Read</h3><p>Each world starts with a buying guide: what matters, what to measure, and the mistakes that cause returns.</p></div>'+
    '<div class="step"><span class="n">02</span><h3>Compare &amp; save</h3><p>Put up to three specific picks side by side and keep a wishlist for your visit. No invented ratings, discounts or stock claims.</p></div>'+
    '<div class="step"><span class="n">03</span><h3>Check the listing</h3><p>“Check Price” opens the specific product at a partner store, where you can check the latest price, delivery, seller and returns details. PULLCART may earn a commission on qualifying purchases through affiliate links — never at extra cost to you.</p></div>'+
  '</div>'+
  '<div class="launch"><img src="assets/media/pullcart-logo.png" alt="PULLCART logo" /><div>'+
  '<h2>A short list, kept honest.</h2>'+
  '<p>We would rather guide you well through a few specific products than bury you in an endless grid. Photographs here are labelled product-type visuals; confirm the exact item, the latest price and the seller at the partner store before ordering.</p>'+
  '</div></div></section></div>';
  initHero();
}
function viewCategories(){
  app.innerHTML='<div class="wrap"><div class="view-head">'+crumb([["Home","#/"],["Guides"]])+
    '<h1>Twelve worlds</h1><p>A buying guide, the checks that matter, and specific picks in every category — in the '+viewLabel().toLowerCase()+'.</p></div>'+
    '<section class="block" style="padding-top:38px">'+bento()+'</section></div>';
}
function catHero(c){
  const v=c.index%3, count=visibleInCategory(c).length;
  const chips='<div class="ch-chips">'+orderedSubs(c).map(function(s){return '<a href="'+subHref(c,s)+'">'+esc(subLabel(c,s))+'</a>';}).join("")+
    '<span>'+count+' picks</span></div>';
  const head=crumb([["Home","#/"],["Guides","#/categories"],[c.name]])+
    '<h1>'+esc(c.name)+'</h1><p class="ch-tag">'+esc(c.tag)+'</p><p class="ch-desc">'+esc(c.desc)+'</p>'+chips;
  if(v===0) return '<section class="ch-full"><img src="'+img(c.slug+"-hero")+'" alt="'+esc(catAlt(c))+'" fetchpriority="high" /><div class="ch-in wrap">'+head+'</div></section>';
  if(v===1) return '<section class="ch-split wrap"><div class="ch-in">'+head+'</div>'+
    '<div class="ch-split-img"><img src="'+img(c.slug+"-hero")+'" alt="'+esc(catAlt(c))+'" fetchpriority="high" />'+
    '<div class="ch-float"><b>'+esc(c.tag)+'</b><span>Guide first</span></div></div></section>';
  return '<section class="ch-center wrap"><div class="ch-in">'+head+'</div>'+
    '<div class="ch-wide"><img src="'+img(c.slug+"-hero")+'" alt="'+esc(catAlt(c))+'" fetchpriority="high" />'+
    '<div class="ch-float"><b>'+count+' specific picks</b><span>'+viewLabel()+'</span></div></div></section>';
}
function viewCategory(slug,keepScroll,requestedSub){
  const c=catBy(slug); if(!c){viewHome();return;}
  if(catState.slug!==slug) catState={slug:slug,sub:"All",sort:"featured"};
  if(requestedSub!==undefined){
    const match=subsOf(c).filter(function(s){return subSlug(s)===requestedSub;})[0];
    catState.sub=match||"All";
  }
  if(catState.sub!=="All"&&subsOf(c).indexOf(catState.sub)<0) catState.sub="All";
  const available=visibleInCategory(c);
  let list=available.filter(function(p){return catState.sub==="All"||p.sub===catState.sub;});
  if(catState.sort==="az") list=list.slice().sort(function(x,y){return x.name.localeCompare(y.name);});
  if(catState.sort==="za") list=list.slice().sort(function(x,y){return y.name.localeCompare(x.name);});
  const chips='<a class="chip'+(catState.sub==="All"?" on":"")+'" href="#/c/'+c.slug+'">All</a>'+
    orderedSubs(c).map(function(s){return '<a class="chip'+(catState.sub===s?" on":"")+'" href="'+subHref(c,s)+'">'+esc(subLabel(c,s))+'</a>';}).join("");
  const guide='<section class="guide"><div><span class="p-sub">Buying guide · '+esc(c.name)+'</span><h2>'+esc(c.guideTitle)+'</h2>'+
    c.guide.map(function(t){return '<p>'+esc(t)+'</p>';}).join("")+'</div>'+
    '<aside class="check-card"><h3>Before you buy</h3><ul class="hl">'+
    c.checks.map(function(t){return '<li>'+I.check+'<span>'+esc(t)+'</span></li>';}).join("")+
    '<li>'+I.check+'<span>Latest price, seller, delivery and returns details at the partner store</span></li></ul></aside></section>';
  const areas='<section class="block"><div class="sec-head"><div><h2>Sub-category <span class="o">guidance</span></h2>'+
    '<p>What to prioritise in each corner of '+esc(c.name)+'.</p></div></div><div class="area-grid">'+
    c.areas.map(function(a){return '<article class="area-card"><h3>'+esc(a[0])+'</h3><p>'+esc(a[1])+'</p></article>';}).join("")+
    '</div></section>';
  const related=[1,2,3].map(function(n){return CATS[(c.index+n)%CATS.length];});
  const subArea=catState.sub==="All"?null:c.areas.filter(function(a){return a[0]===catState.sub;})[0];
  const subHead=catState.sub==="All"?"":'<div class="sub-page-head"><span>'+esc(c.name.toUpperCase())+
    '</span><h2>'+esc(subLabel(c,catState.sub))+'</h2>'+
    (subArea?'<p>'+esc(subArea[1])+'</p>':"")+'</div>';
  app.innerHTML=catHero(c)+'<div class="wrap">'+guide+
    '<div class="filterbar"><div class="chips" role="group" aria-label="Filter by sub-category">'+chips+'</div>'+
    '<label>SORT <select id="sort-sel" aria-label="Sort picks">'+
      '<option value="featured"'+(catState.sort==="featured"?" selected":"")+'>Editor\'s order</option>'+
      '<option value="az"'+(catState.sort==="az"?" selected":"")+'>Name A–Z</option>'+
      '<option value="za"'+(catState.sort==="za"?" selected":"")+'>Name Z–A</option>'+
    '</select></label></div>'+subHead+
    '<p class="count-note">'+list.length+' specific pick'+(list.length===1?"":"s")+' in the '+viewLabel().toLowerCase()+' · photographs are product-type visuals</p>'+
    (list.length?'<div class="grid4">'+list.map(card).join("")+'</div>':
      '<div class="empty"><h2>Nothing in this view</h2><p>Try another sub-category.</p></div>')+
    areas+
    '<section class="block"><div class="sec-head"><div><h2>Keep <span class="o">orbiting</span></h2><p>Related guides in the PULLCART universe.</p></div></div>'+
    '<div class="bento" style="grid-template-columns:repeat(3,1fr)">'+related.map(function(r){return catTile(r);}).join("")+'</div></section></div>';
  if(keepScroll){ const fb=document.querySelector(".filterbar"); if(fb) fb.scrollIntoView({block:"start"}); }
}
function viewProduct(id){
  const p=PRODUCTS[id]; if(!p){viewHome();return;}
  if(!productVisible(p)){
    app.innerHTML='<div class="wrap"><div class="view-head">'+crumb([["Home","#/"],["Product"]])+
      '<h1>Not shown in this view</h1><p>This pick is not part of the '+viewLabel().toLowerCase()+'. Browse the picks shown in your region.</p></div>'+
      '<div class="empty"><img src="assets/media/pullcart-favicon.png" alt="" /><h2>Plenty still in orbit</h2><p>Twelve guides are open in this view.</p><a class="btn" href="#/categories">Explore the guides '+I.arrow+'</a></div></div>';
    return;
  }
  const c=p.cat;
  const related=visibleInCategory(c).filter(function(x){return x.id!==p.id;});
  app.innerHTML='<div class="wrap"><div style="padding-top:30px">'+
    crumb([["Home","#/"],[c.name,"#/c/"+c.slug],[p.sub,subHref(c,p.sub)],[p.name]])+'</div>'+
    '<div class="pd"><div><div class="pd-media product-media">'+mediaHTML(p)+'<span class="visual-chip">'+visualChip(p)+'</span></div>'+
    '<p class="visual-note">Category photography, not a photograph of this exact model. Confirm the exact item at the partner store.</p></div>'+
    '<div><span class="p-sub">'+esc(c.name)+' · '+esc(p.sub)+'</span><h1>'+esc(p.name)+'</h1><p class="pd-note">'+esc(p.note)+'</p>'+
    '<div class="pd-acts">'+priceLink(p,"btn")+
    '<button class="btn btn-ghost" data-act="wish" data-id="'+p.id+'">'+(wish.has(p.id)?"Saved to wishlist":"Save to wishlist")+'</button>'+
    '<button class="btn btn-ghost" data-act="cmp" data-id="'+p.id+'">'+(compare.indexOf(p.id)>=0?"In comparison":"Compare")+'</button></div>'+
    '<p class="pd-disc">Affiliate disclosure: PULLCART does not sell this product. The button opens a partner store; PULLCART may earn a commission on qualifying purchases through affiliate links, at no extra cost to you. <a href="#/page/disclosure">Full disclosure</a></p>'+
    '<ul class="hl">'+p.attrs.map(function(a){return '<li>'+I.check+'<span>'+esc(a)+'</span></li>';}).join("")+'</ul></div></div>'+
    '<div class="pd-details"><article class="detail-card"><span class="p-sub">Editor\'s note</span><h2>Why it is on the list</h2>'+
      '<p>'+esc(p.note)+'</p><p>'+esc(c.guide[0])+'</p><h3>Buying checks</h3><ul class="hl">'+
      c.checks.map(function(t){return '<li>'+I.check+'<span>'+esc(t)+'</span></li>';}).join("")+
      '<li>'+I.check+'<span>Exact variant, seller, delivery and returns on the listing</span></li></ul></article>'+
      '<aside class="detail-card"><span class="p-sub">At a glance</span><h2>Details</h2><table class="spec-table"><tbody>'+
      '<tr><th scope="row">Product</th><td>'+esc(p.name)+'</td></tr>'+
      '<tr><th scope="row">Category</th><td>'+esc(c.name)+'</td></tr>'+
      '<tr><th scope="row">Sub-category</th><td>'+esc(p.sub)+'</td></tr>'+
      p.attrs.map(function(a,i){return '<tr><th scope="row">Key detail '+(i+1)+'</th><td>'+esc(a)+'</td></tr>';}).join("")+
      '</tbody></table><p style="margin-top:18px">Full specifications belong to the listing, where variants and included items are stated for the exact item you select.</p></aside></div>'+
    (related.length?'<section class="block"><div class="sec-head"><div><h2>More from <span class="o">'+esc(c.name)+'</span></h2>'+
      '<p>The rest of this guide\'s short list.</p></div><a class="sec-link" href="#/c/'+c.slug+'">Read the guide '+I.arrow+'</a></div>'+
      '<div class="grid4">'+related.map(card).join("")+'</div></section>':"")+'</div>';
}
function viewWishlist(){
  const items=Array.from(wish).map(function(id){return PRODUCTS[id];}).filter(productVisible);
  const other=wish.size-items.length;
  app.innerHTML='<div class="wrap"><div class="view-head">'+crumb([["Home","#/"],["Wishlist"]])+
    '<h1>Your wishlist</h1><p>Saved for this visit. Every pick links to its specific partner-store listing.</p></div>'+
    (items.length?'<section class="block" style="padding-top:38px"><div class="grid4">'+items.map(card).join("")+'</div>'+otherViewNote(other,"saved pick")+'</section>'
      :'<div class="empty"><img src="assets/media/pullcart-favicon.png" alt="" /><h2>'+(other?"Saved in the other view":"Your cart is still floating")+'</h2><p>'+(other?"Those picks are not shown in your region.":"Tap the heart on any pick and it will orbit here.")+'</p><a class="btn" href="#/categories">Explore the guides '+I.arrow+'</a></div>')+'</div>';
}
function viewCompare(){
  const items=compare.map(function(id){return PRODUCTS[id];}).filter(productVisible);
  const other=compare.filter(function(id){return PRODUCTS[id];}).length-items.length;
  let body;
  if(!items.length){
    body='<div class="empty"><img src="assets/media/pullcart-favicon.png" alt="" /><h2>'+(other?"Chosen in the other view":"Nothing to compare yet")+'</h2><p>'+(other?"Choose from the picks shown in your region.":"Add up to three picks with the scales button on any card.")+'</p><a class="btn" href="#/categories">Find picks to compare '+I.arrow+'</a></div>';
  }else{
    body='<section class="block" style="padding-top:38px"><div class="cmp-grid">'+items.map(function(p){
      return '<article class="cmp-col"><div class="p-media product-media"><a href="#/p/'+p.id+'">'+mediaHTML(p)+'</a><span class="visual-chip">'+visualChip(p)+'</span></div>'+
      '<div class="cmp-rows"><div class="cmp-row"><b>Pick</b><span class="p-name"><a href="#/p/'+p.id+'">'+esc(p.name)+'</a></span></div>'+
      '<div class="cmp-row"><b>World</b>'+esc(p.cat.name)+'</div><div class="cmp-row"><b>Sub-category</b>'+esc(p.sub)+'</div>'+
      '<div class="cmp-row"><b>Key details</b>'+esc(p.attrs.join(" · "))+'</div>'+
      '<div class="cmp-row"><b>Editor\'s note</b>'+esc(p.note)+'</div>'+
      '<div class="p-acts">'+priceLink(p)+
      '<button class="cmp-btn" data-act="cmp" data-id="'+p.id+'" aria-label="Remove '+esc(p.name)+' from comparison" title="Remove"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div></div></article>';
    }).join("")+'</div><p class="count-note" style="margin-top:20px">Compared on stated details and buying checks — no invented ratings or discounts.</p>'+
    otherViewNote(other,"comparison pick")+'<button class="btn btn-ghost" data-act="clear-compare">Clear comparison</button></section>';
  }
  app.innerHTML='<div class="wrap"><div class="view-head">'+crumb([["Home","#/"],["Comparison"]])+
    '<h1>Side by side</h1><p>Up to three picks, judged on what is actually stated.</p></div>'+body+'</div>';
}
function searchHints(){ return pakistanView()?["Earbuds","Air fryer","Khaddar","Treadmill","Dash cam","Biryani","Guide"]:["Earbuds","Console","Comforter","Skincare","Tumbler","Guide"]; }
function searchAll(q){
  q=q.trim().toLowerCase(); if(!q) return {cats:[],prods:[]};
  const words=q.split(/\s+/);
  function hit(s){ s=s.toLowerCase(); return words.every(function(w){return s.indexOf(w)>=0;}); }
  return {
    cats:CATS.filter(function(c){return hit(c.name+" "+c.tag+" "+c.guideTitle+" "+c.guide.join(" ")+" "+c.areas.map(function(a){return a.join(" ");}).join(" "));}),
    prods:visibleProducts().filter(function(p){return hit(p.name+" "+p.sub+" "+p.cat.name+" "+p.note+" "+p.attrs.join(" "));})
  };
}
function viewSearch(q){
  const r=searchAll(q);
  app.innerHTML='<div class="wrap"><div class="view-head">'+crumb([["Home","#/"],["Search"]])+
    '<h1>“'+esc(q)+'”</h1><p>'+r.prods.length+' pick'+(r.prods.length===1?"":"s")+(r.cats.length?' and '+r.cats.length+' guide'+(r.cats.length===1?"":"s"):"")+' match your search in the '+viewLabel().toLowerCase()+'.</p></div>'+
    (r.cats.length?'<section class="block" style="padding-top:36px"><div class="bento" style="grid-template-columns:repeat(3,1fr)">'+r.cats.slice(0,3).map(function(c){return catTile(c);}).join("")+'</div></section>':"")+
    (r.prods.length?'<section class="block" style="padding-top:36px"><div class="grid4">'+r.prods.map(card).join("")+'</div></section>'
      :(r.cats.length?"":'<div class="empty"><img src="assets/media/pullcart-favicon.png" alt="" /><h2>No orbit found</h2><p>Try a shorter word — or browse the twelve guides.</p><a class="btn" href="#/categories">All guides '+I.arrow+'</a></div>'))+'</div>';
}
const PAGES={
  about:{t:"About PULLCART",h:
    '<p class="lede">PULLCART is a cinematic product-discovery platform for shoppers in Pakistan and beyond — part buying guide, part editorial shopping magazine.</p>'+
    '<h2>What we do</h2><p>We publish twelve category guides and a short list of specific products in each. Picks are selected for clear everyday utility and current shopper demand, then written up in our own words with the checks that matter before you buy.</p>'+
    '<h2>What we don\'t do</h2><p>PULLCART does not sell, stock, fulfil or ship anything, and we are not the store you buy from. Every pick links to a specific partner-store listing, where price, delivery, payment, seller and returns are handled by that store; check the latest details there.</p>'+
    '<h2>Why no prices on our pages?</h2><p>Prices change, and a typed number goes stale the day it is written. “Check Price” takes you to the partner store to check the latest price and details, rather than asking you to trust an old figure.</p>'+
    '<h2>Photography</h2><p>Images on PULLCART are category and product-type visuals, labelled as such. They set the scene; confirm the exact model, variant and packaging at the partner store.</p>'+
    '<h2>Region views</h2><p>The Pakistan view shows the full short list, including picks from Pakistan marketplaces. The international view shows the international picks. Your device timezone and locale choose the view automatically.</p>'},
  contact:{t:"Contact",h:
    '<p class="lede">The right inbox depends on the question — and for orders, it is never us.</p>'+
    '<h2>Orders, delivery and returns</h2><p>PULLCART never takes orders or payments. Anything about an order — delivery, refunds, returns, warranty or a seller — is handled by the partner store and the seller on the listing you bought from. Keep your order confirmation from that store; it contains the correct support route.</p>'+
    '<h2>Editorial corrections</h2><p>If a guide or buying note on PULLCART is wrong, the detail that matters is the product name and the page you saw it on. Product specifications, variants and included items are always governed by the partner-store listing.</p>'+
    '<h2>Brands and sellers</h2><p>Picks are chosen editorially for utility and shopper demand. Commission does not buy a place in a guide, and any sponsored placement would be labelled as sponsored.</p>'},
  faq:{t:"Frequently Asked Questions",h:
    '<p class="lede">Short answers, in plain language.</p>'+
    '<h2>Does PULLCART sell these products?</h2><p>No. We publish guides and link to specific products at partner stores. The store and its seller handle price, payment, delivery, warranty and returns.</p>'+
    '<h2>Why is there no price on the card?</h2><p>Because prices change. “Check Price” opens the specific listing, where you can check the latest price and delivery details.</p>'+
    '<h2>Is the photograph the exact model?</h2><p>No — photographs are labelled product-type visuals. Always judge the exact model, colour and variant from the partner-store listing.</p>'+
    '<h2>Why do some picks only appear in Pakistan?</h2><p>Pakistan-marketplace picks are shown to visitors in Pakistan. The international view keeps the international picks. Your view is chosen automatically from your device timezone and locale.</p>'+
    '<h2>Do you earn money from links?</h2><p>PULLCART may earn a commission on qualifying purchases made through affiliate links, at no extra cost to you. See the affiliate disclosure for the full picture.</p>'+
    '<h2>Where is my wishlist saved?</h2><p>In your browser, for this visit only. There are no PULLCART accounts and no checkout here.</p>'},
  disclosure:{t:"Affiliate Disclosure",h:
    '<p class="lede">Plain language, no small-print games: PULLCART is an affiliate platform.</p>'+
    '<h2>How we earn</h2><p>Links marked “Check Price” open specific products at partner stores. PULLCART may earn a commission on qualifying purchases made through affiliate links. It never changes the price you pay.</p>'+
    '<h2>Prices and availability</h2><p>We do not type prices, discounts, ratings or stock levels onto our pages. Check the latest price, seller, delivery and availability details at the partner store for the variant you select; those details can change at any time.</p>'+
    '<h2>Images and copy</h2><p>Our guides and buying notes are written by PULLCART. Photographs are category and product-type visuals, labelled as such, not photographs of the exact model.</p>'+
    '<h2>Editorial independence</h2><p>Commission does not buy a place in a guide. Picks are chosen for utility and shopper demand; any sponsored placement would be labelled as sponsored, separately from this disclosure.</p>'+
    '<h2>Who you buy from</h2><p>Always a partner store and its sellers — never PULLCART.</p>'},
  privacy:{t:"Privacy Policy",h:
    '<p class="lede">The short version: this site asks for nothing and keeps nothing.</p>'+
    '<h2>On this site</h2><p>There are no accounts, no forms collecting personal details, and no checkout. Your wishlist and comparison exist only in your browser for the current visit. To choose the Pakistan or international view, the page reads your device timezone and locale on your device; PULLCART does not send or store that signal. Search runs entirely on your device.</p>'+
    '<h2>Partner stores</h2><p>Clicking through to a partner store is subject to that store\'s own privacy policy, and the store may use standard affiliate tracking to attribute a commission.</p>'+
    '<h2>What we will never do</h2><ul><li>Sell personal data.</li><li>Ask for payment details — payment only ever happens at a partner store.</li><li>Hide tracking behind vague language.</li></ul>'},
  terms:{t:"Terms of Use",h:
    '<p class="lede">Using PULLCART means reading a discovery magazine that links out to partner stores — not shopping in a store we operate.</p>'+
    '<h2>Nature of the service</h2><p>PULLCART provides buying guides, editorial picks and outbound product links. We are not the seller of any product, and no contract of sale is formed with PULLCART. Purchases happen with a partner store under that store\'s terms.</p>'+
    '<h2>Prices and availability</h2><p>Price, availability, seller, delivery charges and returns are set by the partner store and can change at any time; check the latest details there. Always confirm the exact variant and final total before ordering.</p>'+
    '<h2>Content</h2><p>The PULLCART name, logo and editorial content belong to PULLCART. Product names and merchant marks belong to their owners. Photographs are category and product-type visuals; confirm the exact item at the partner store.</p>'+
    '<h2>Your judgement</h2><p>Guides are general buying help, not personal, medical, financial or safety advice. Read labels, age guidance, ingredients, compatibility and warranty terms on the listing before you buy.</p>'}
};
function viewPage(name){
  const p=PAGES[name]||PAGES.about;
  app.innerHTML='<div class="page">'+crumb([["Home","#/"],[p.t]])+'<h1>'+esc(p.t)+'</h1>'+p.h+
    '<p style="margin-top:44px"><a class="btn" href="#/categories">Back to the guides '+I.arrow+'</a></p></div>';
}
function route(){
  const parts=location.hash.replace(/^#\/?/,"").split("/");
  closeSearch(); closeCatPanel();
  if(parts[0]==="c"&&parts[1]) viewCategory(parts[1],false,parts[2]||"");
  else if(parts[0]==="p"&&parts[1]) viewProduct(parts[1]);
  else if(parts[0]==="categories") viewCategories();
  else if(parts[0]==="wishlist") viewWishlist();
  else if(parts[0]==="compare") viewCompare();
  else if(parts[0]==="search") viewSearch(decodeURIComponent(parts.slice(1).join("/")||""));
  else if(parts[0]==="page") viewPage(parts[1]);
  else viewHome();
  /* a sub-category stop lands on its own filtered picks, under the
     sticky header; every other page starts at its top */
  const fb=parts[0]==="c"&&parts[2]&&catState.sub!=="All"
    ? document.querySelector(".filterbar") : null;
  if(fb){
    const land=function(){
      const head=document.querySelector("header.site");
      window.scrollTo(0,Math.max(0,fb.getBoundingClientRect().top+window.scrollY-
        (head?head.offsetHeight:0)-12));
    };
    land(); requestAnimationFrame(land);
  } else window.scrollTo(0,0);
  updateMenuActive(); badges(); bindProductLinks();
}
function rerender(){
  const parts=location.hash.replace(/^#\/?/,"").split("/");
  if(parts[0]==="c") viewCategory(parts[1],false,parts[2]||"");
  else if(parts[0]==="p") viewProduct(parts[1]);
  else if(parts[0]==="wishlist") viewWishlist();
  else if(parts[0]==="compare") viewCompare();
  else if(parts[0]==="search") viewSearch(decodeURIComponent(parts.slice(1).join("/")||""));
  else if(parts[0]==="categories") viewCategories();
  else if(parts[0]==="page") viewPage(parts[1]);
  else viewHome();
  badges(); bindProductLinks();
}
const overlay=document.getElementById("search-overlay");
const sInput=document.getElementById("search-input");
const sSugg=document.getElementById("search-sugg");
const sHint=document.getElementById("search-hint");
function renderSugg(){
  const q=sInput.value;
  if(!q.trim()){ sSugg.innerHTML="";
    sHint.innerHTML="Popular orbits<br />"+searchHints().map(function(w){
      return '<button type="button" data-act="hint" data-q="'+esc(w)+'">'+esc(w)+'</button>';}).join("");
    return; }
  const r=searchAll(q);
  sHint.innerHTML=(r.prods.length+r.cats.length)?"Press Enter for full results.":"No matches — try a shorter word.";
  sSugg.innerHTML=
    r.cats.slice(0,3).map(function(c){
      return '<a href="#/c/'+c.slug+'"><img src="'+img(c.slug+"-hero")+'" alt="" /><span><span class="s-name">'+esc(c.name)+'</span><br /><span class="s-meta">'+esc(c.guideTitle)+'</span></span><span class="s-tag chip">Guide</span></a>';
    }).join("")+
    r.prods.slice(0,7).map(function(p){
      return '<a href="#/p/'+p.id+'"><span class="sugg-media product-media"><img class="product-image" src="'+img(p.visual)+'" alt="" /></span><span><span class="s-name">'+esc(p.name)+'</span><br /><span class="s-meta">'+esc(p.cat.name)+' · '+esc(p.sub)+'</span></span><span class="s-tag chip">Pick</span></a>';
    }).join("");
}
function openSearch(){ overlay.classList.add("open"); renderSugg(); setTimeout(function(){sInput.focus();},40); }
function closeSearch(){ overlay.classList.remove("open"); }
sInput.addEventListener("input",renderSugg);
document.getElementById("search-form").addEventListener("submit",function(e){
  e.preventDefault(); const q=sInput.value.trim();
  if(q){ closeSearch(); location.hash="#/search/"+encodeURIComponent(q); }
});
overlay.addEventListener("click",function(e){ if(e.target===overlay) closeSearch(); });
document.addEventListener("keydown",function(e){ if(e.key==="Escape") closeSearch(); });
document.addEventListener("click",function(e){
  const b=e.target.closest("[data-act]"); if(!b) return;
  const act=b.getAttribute("data-act"),id=b.getAttribute("data-id");
  if(act==="open-search") openSearch();
  else if(act==="close-search") closeSearch();
  else if(act==="go-wishlist") location.hash="#/wishlist";
  else if(act==="go-compare") location.hash="#/compare";
  else if(act==="hint"){ sInput.value=b.getAttribute("data-q"); renderSugg(); sInput.focus(); }
  else if(act==="wish"){
    if(!productVisible(PRODUCTS[id])) return;
    if(wish.has(id)){wish.delete(id);toast("Removed from your wishlist.");}
    else{wish.add(id);toast("Saved to your wishlist for this visit.");}
    rerender();
  }
  else if(act==="cmp"){
    if(!productVisible(PRODUCTS[id])) return;
    const i=compare.indexOf(id);
    const shown=compare.filter(function(x){return productVisible(PRODUCTS[x]);}).length;
    if(i>=0){compare.splice(i,1);toast("Removed from comparison.");}
    else if(shown>=3){toast("Comparison holds three picks — remove one first.");return;}
    else{compare.push(id);toast("Added to comparison ("+(shown+1)+" of 3).");}
    rerender();
  }
  else if(act==="clear-compare"){ compare=[]; rerender(); }
});
document.addEventListener("change",function(e){
  if(e.target.id==="sort-sel"){ catState.sort=e.target.value; viewCategory(catState.slug,true); badges(); bindProductLinks(); }
});
document.getElementById("foot-cats-a").innerHTML=CATS.slice(0,6).map(function(c){
  return '<li><a href="#/c/'+c.slug+'">'+esc(c.name)+'</a></li>';}).join("");
document.getElementById("foot-cats-b").innerHTML=CATS.slice(6).map(function(c){
  return '<li><a href="#/c/'+c.slug+'">'+esc(c.name)+'</a></li>';}).join("");

/* Graceful visual fallback when external assets/v2-*.webp cutouts are not yet present in assets/ */
function makeVisualPlaceholder(label, isDark){
  const safe = String(label || "PULLCART visual").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
  const words = safe.split(/\s+/);
  const lines = [];
  let cur = "";
  for(let i=0;i<words.length;i++){
    const next = cur ? cur + " " + words[i] : words[i];
    if(next.length > 22 && cur){ lines.push(cur); cur = words[i]; }
    else cur = next;
  }
  if(cur) lines.push(cur);
  const shown = lines.slice(0,3);
  if(lines.length > 3) shown[2] = shown[2].slice(0,19) + "…";
  const textEls = shown.map(function(ln, idx){
    const y = (isDark ? 156 : 158) + idx * 24 - ((shown.length - 1) * 10);
    return '<text x="200" y="'+y+'" text-anchor="middle" font-family="Manrope,Inter,system-ui,sans-serif" font-weight="800" font-size="18" fill="'+(isDark ? "#ffffff" : "#141417")+'">'+ln+'</text>';
  }).join("");
  const svg = isDark
    ? '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">'
      + '<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#17171b"/><stop offset="100%" stop-color="#26262e"/></linearGradient></defs>'
      + '<rect width="400" height="300" fill="url(#bg)"/>'
      + '<circle cx="200" cy="112" r="24" fill="rgba(255,106,0,0.16)" stroke="#ff6a00" stroke-width="2"/>'
      + '<circle cx="200" cy="112" r="7" fill="#ff6a00"/>'
      + textEls
      + '<text x="200" y="218" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-weight="700" font-size="11" letter-spacing="2" fill="#ffa25e">PULLCART GUIDE</text>'
      + '</svg>'
    : '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">'
      + '<rect x="54" y="42" width="292" height="216" rx="26" fill="rgba(255,255,255,0.68)" stroke="rgba(17,17,20,0.08)" stroke-width="1.5"/>'
      + '<circle cx="200" cy="96" r="20" fill="rgba(255,106,0,0.12)" stroke="#ff6a00" stroke-width="2"/>'
      + '<circle cx="200" cy="96" r="6" fill="#ff6a00"/>'
      + textEls
      + '<text x="200" y="218" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-weight="700" font-size="10.5" letter-spacing="1.8" fill="#8a8a94">PULLCART VISUAL</text>'
      + '</svg>';
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
document.addEventListener("error", function(e){
  const el = e.target;
  if(!el || el.tagName !== "IMG" || el.dataset.fallbackApplied) return;
  el.dataset.fallbackApplied = "1";
  const src = el.getAttribute("src") || "";
  if(src.indexOf("assets/v2-electronics-hero.webp") >= 0){
    el.src = "assets/media/tile-electronics.webp";
    return;
  }
  if(src.indexOf("assets/v2-home-hero.webp") >= 0){
    el.src = "assets/media/tile-home.webp";
    return;
  }
  const label = (el.getAttribute("data-label") || el.getAttribute("alt") || "PULLCART visual").split(" — ")[0];
  const isDark = !el.classList.contains("product-image");
  el.src = makeVisualPlaceholder(label, isDark);
}, true);

window.addEventListener("hashchange",route);
route();
