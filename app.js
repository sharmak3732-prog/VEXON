(function(){ try{ emailjs.init("eds7Yrr7rmg40V1L5"); }catch(e){} })();

/* ════════════════════════════════
   DATA
════════════════════════════════ */
const products = [
  {id:'vx300-set',name:'VX-300 Cricket Set',badge:'Best Seller',badgeType:'',brand:'Vexon',desc:'Cricket bat No. 3 with 24" stumps and tennis ball. Perfect for beginners.',features:['No. 3 Size','Tennis Ball','24" Stump','Kids Safe'],price:649,original:899,img:'WhatsApp Image 2026-05-27 at 10.30.46 AM.jpeg',category:'set',qty:0,trending:95},
  {id:'vx700-set',name:'VX-700 Pro Set',badge:'Hot',badgeType:'hot',brand:'Vexon',desc:'No. 7 full-size bat with premium 24" stumps and tennis ball. For serious players.',features:['No. 7 Size','Full Size','24" Stump','Pro Grade'],price:849,original:1199,img:'WhatsApp Image 2026-05-27 at 10.30.45 AM.jpeg',category:'set',qty:0,trending:87},
  {id:'dominator-set',name:'Dominator Complete Set',badge:'30% OFF',badgeType:'',brand:'Vexon',desc:'Full cricket kit with Dominator bat, neon stumps, leather ball, and carry bag.',features:['Leather Ball','Carry Bag','Neon Stumps','Premium'],price:1299,original:1849,img:'WhatsApp Image 2026-05-27 at 10.30.46 AM (2).jpeg',category:'set',qty:0,trending:72},
  {id:'vexon-x-bat',name:'Vexon X Pro Bat',badge:'New',badgeType:'',brand:'Vexon',desc:'Multi-design professional bat. Lightweight & balanced for powerful strokes.',features:['Multi-Design','Balanced','Light Weight','Pro Grip'],price:599,original:799,img:'WhatsApp Image 2026-05-27 at 10.30.46 AM (1).jpeg',category:'bat',qty:0,trending:60}
];

const testimonials=[
  {name:"Arjun Sharma",role:"School Cricket Team Captain",text:"The VX-700 Pro completely changed my batting. The grip is perfect and the balance is unreal. I've recommended it to my entire team!",stars:5,city:"Delhi"},
  {name:"Priya Verma",role:"Parent",text:"Ordered the Dominator Set as a birthday gift for my son. Super fast delivery and the packaging was perfect. He hasn't stopped playing since!",stars:5,city:"Mumbai"},
  {name:"Rohit Mehta",role:"Club Cricketer",text:"Good quality for the price. The bat feels solid and the stumps are sturdy. Only wish the carry bag was a little bigger!",stars:4,city:"Pune"},
  {name:"Sachin Kumar",role:"Cricket Coach",text:"I've tried many brands but Vexon's quality at this price point is unbeatable. My entire academy now uses their equipment.",stars:5,city:"Chennai"}
];

const blogPosts=[
  {emoji:"🏏",cat:"Batting Tips",title:"How to Improve Your Cover Drive",excerpt:"The cover drive is the most elegant shot in cricket. Here's how to perfect your technique in just 2 weeks.",date:"May 20, 2026",readTime:"4 min"},
  {emoji:"⚡",cat:"Training",title:"5 Drills to Boost Your Batting Speed",excerpt:"Speed and reflexes are everything. These 5 simple drills will sharpen your game noticeably within days.",date:"May 15, 2026",readTime:"3 min"},
  {emoji:"🧠",cat:"Strategy",title:"Reading the Bowler: A Beginner's Guide",excerpt:"Great batsmen win games in their head before they step to the crease. Learn how to read spin and pace early.",date:"May 10, 2026",readTime:"5 min"},
  {emoji:"🛡️",cat:"Equipment",title:"How to Choose the Right Cricket Bat Size",excerpt:"Wrong bat size = wrong shots. This complete guide helps you pick the perfect bat size for your age and height.",date:"May 5, 2026",readTime:"3 min"}
];

const galleryItems=["🏏","⚾","🏆","🎯","💪","🔥","✨","🎪","🌟"];
const instaEmojis=["🏏","⚡","🏆","🎯","💪","🔥","🌟","⚾","🎪","👑","🎪","🌈"];

let cart=[], wishlist=[], activeFilter='all', selectedRating=0;
let reviewsList=[
  {name:"Arjun Sharma",rating:5,text:"Amazing quality bat! The VX-700 Pro feels really solid in hand and my son loves it. Great grip too.",date:"May 2026"},
  {name:"Priya Verma",rating:5,text:"Ordered the Dominator Set as a birthday gift. Super fast delivery, packaging was perfect. Totally worth it!",date:"May 2026"},
  {name:"Rohit M.",rating:4,text:"Good lightweight bat for kids. Stitching on the carry bag could be a bit stronger but overall happy with the purchase.",date:"Apr 2026"}
];
let currentSlide=0, authTab='login', loggedInUser=null;
let adminOrders=[
  {id:"VX-2026-1001",product:"VX-700 Pro Set",amount:"₹849",status:"delivered",customer:"Arjun Sharma"},
  {id:"VX-2026-1002",product:"Dominator Set",amount:"₹1,299",status:"processing",customer:"Priya Verma"},
  {id:"VX-2026-1003",product:"VX-300 Cricket Set",amount:"₹649",status:"shipped",customer:"Rohit Mehta"},
  {id:"VX-2026-1004",product:"Vexon X Pro Bat",amount:"₹599",status:"processing",customer:"Sachin Kumar"}
];

/* ════════════════════════════════
   LOADER
════════════════════════════════ */
window.addEventListener('load',()=>{
  let pct=0;
  const fill=document.getElementById('loaderFill');
  const pctEl=document.getElementById('loaderPct');
  const iv=setInterval(()=>{
    pct+=Math.random()*15;
    if(pct>=100){pct=100;clearInterval(iv);
      setTimeout(()=>{
        const l=document.getElementById('loader');
        l.style.opacity='0';setTimeout(()=>l.style.display='none',500);
      },300);
    }
    fill.style.width=pct+'%';
    pctEl.textContent=Math.floor(pct)+'%';
  },80);
  typeEffect();
  renderProducts();
  renderTrending();
  renderTestimonials();
  renderAIRecs();
  renderVideoGrid();
  renderGallery();
  renderBlog();
  renderInstaFeed();
  renderReviews();
  initCounters();
  startLiveVisitors();
  showAdminTab('overview');
  initChat();
});

/* ════════════════════════════════
   TYPING EFFECT
════════════════════════════════ */
function typeEffect(){
  const el=document.getElementById('typingText');
  const txt="PLAY LONG. ";
  let i=0;
  const iv=setInterval(()=>{
    if(i<txt.length){el.textContent+=txt[i];i++;}
    else clearInterval(iv);
  },80);
}

/* ════════════════════════════════
   LIVE VISITORS
════════════════════════════════ */
function startLiveVisitors(){
  const el=document.getElementById('visitorCount');
  let v=parseInt(el.textContent)||243;
  setInterval(()=>{
    v+=Math.floor(Math.random()*7)-3;
    if(v<150)v=150;if(v>500)v=500;
    el.textContent=v;
  },3000);
}

/* ════════════════════════════════
   SMART SEARCH
════════════════════════════════ */
function handleSearch(){
  const q=document.getElementById('searchInput').value.toLowerCase();
  const sugg=document.getElementById('searchSuggestions');
  if(!q){sugg.style.display='none';renderProducts();return;}
  const matches=products.filter(p=>p.name.toLowerCase().includes(q)||p.desc.toLowerCase().includes(q)||p.category.includes(q));
  if(matches.length>0){
    sugg.style.display='block';
    sugg.innerHTML=matches.map(p=>`<div onclick="selectSuggestion('${p.id}')">🏏 ${p.name} — ₹${p.price}</div>`).join('');
  } else {
    sugg.style.display='block';
    sugg.innerHTML='<div style="color:var(--gray)">No products found</div>';
  }
  renderProducts();
}
function selectSuggestion(id){
  const p=products.find(x=>x.id===id);
  if(!p)return;
  document.getElementById('searchInput').value=p.name;
  document.getElementById('searchSuggestions').style.display='none';
  renderProducts();
}
document.addEventListener('click',e=>{if(!e.target.closest('.search-wrap'))document.getElementById('searchSuggestions').style.display='none';});
function filterProducts(){renderProducts();}

/* ════════════════════════════════
   FILTER & RENDER PRODUCTS
════════════════════════════════ */
function setFilter(type,btn){
  activeFilter=type;
  document.querySelectorAll('#filterBtns button').forEach(b=>{b.className='btn-outline';b.style.cssText='padding:8px 20px;font-size:12px;';});
  btn.className='btn-primary ripple-container';btn.style.cssText='padding:8px 20px;font-size:12px;';
  renderProducts();
}

function renderProducts(){
  const query=document.getElementById('searchInput').value.toLowerCase();
  const grid=document.getElementById('productsGrid');
  // Show skeletons first
  grid.innerHTML=Array(4).fill(`<div class="skeleton-card"><div class="skeleton skeleton-img"></div><div class="skeleton-info"><div class="skeleton skeleton-line" style="width:60%;"></div><div class="skeleton skeleton-line" style="width:80%;height:20px;"></div><div class="skeleton skeleton-line" style="width:90%;"></div></div></div>`).join('');
  setTimeout(()=>{
    const filtered=products.filter(p=>{
      const matchCat=activeFilter==='all'||p.category===activeFilter;
      const matchSearch=!query||p.name.toLowerCase().includes(query)||p.desc.toLowerCase().includes(query);
      return matchCat&&matchSearch;
    });
    if(filtered.length===0){grid.innerHTML='<p style="color:rgba(255,255,255,.3);grid-column:1/-1;text-align:center;padding:60px;font-size:18px;">No products found 🏏</p>';return;}
    grid.innerHTML=filtered.map((p,idx)=>`
      <div class="product-card reveal" data-id="${p.id}" style="transition-delay:${idx*.08}s">
        <div class="product-img-wrap">
          <img src="${p.img}" alt="${p.name}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22><rect width=%22200%22 height=%22200%22 fill=%22%231a1a1a%22/><text y=%22110%22 x=%22100%22 font-size=%2250%22 text-anchor=%22middle%22>🏏</text></svg>'">
          ${p.badge?`<div class="product-badge ${p.badgeType}">${p.badge}</div>`:''}
          <button class="wishlist-heart ${wishlist.find(w=>w.id===p.id)?'active':''}" onclick="toggleWishlistItem('${p.id}',this)" title="Add to Wishlist">${wishlist.find(w=>w.id===p.id)?'♥':'♡'}</button>
          <button class="qv-trigger" onclick="openQV('${p.id}')">👁 Quick View</button>
        </div>
        <div class="product-info">
          <div class="product-brand">${p.brand}</div>
          <div class="product-name">${p.name}</div>
          <div class="product-desc">${p.desc}</div>
          <div class="product-features">${p.features.map(f=>`<span class="feature-pill">${f}</span>`).join('')}</div>
          <div class="product-footer">
            <div class="product-price"><span class="original">₹${p.original.toLocaleString('en-IN')}</span>₹${p.price.toLocaleString('en-IN')}</div>
            <div class="product-footer-btns">
              <button class="add-to-cart ripple-container" onclick="addToCartById('${p.id}',this)">+ Add</button>
              <button class="shop-now-btn" onclick="openShop('${p.id}')">🛍 Shop</button>
            </div>
          </div>
        </div>
      </div>`).join('');
    document.querySelectorAll('.product-card').forEach(card=>{
      applyTilt(card);
      setTimeout(()=>card.classList.add('revealed'),30);
    });
    initRipple();
  },500);
}

/* ════════════════════════════════
   TRENDING
════════════════════════════════ */
function renderTrending(){
  const sorted=[...products].sort((a,b)=>b.trending-a.trending);
  document.getElementById('trendingGrid').innerHTML=sorted.map((p,i)=>`
    <div class="trending-card">
      <div class="trending-rank">#${i+1}</div>
      <img class="trending-img" src="${p.img}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%22 height=%22100%22><rect width=%22100%22 height=%22100%22 fill=%22%231a1a1a%22/><text y=%2260%22 x=%2250%22 font-size=%2230%22 text-anchor=%22middle%22>🏏</text></svg>'" alt="${p.name}">
      <div class="trending-info">
        <div class="trending-name">${p.name}</div>
        <div class="trending-bar-wrap"><div class="trending-bar-fill" style="width:${p.trending}%;"></div></div>
      </div>
      <div>
        <div class="trending-price">₹${p.price}</div>
        <div class="trending-pct">${p.trending}% hot</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px;">
        <button class="add-to-cart ripple-container" onclick="addToCartById('${p.id}',this)" style="white-space:nowrap;padding:8px 14px;font-size:11px;">+ Add</button>
        <button class="shop-now-btn" onclick="openQV('${p.id}')" style="white-space:nowrap;padding:7px 12px;font-size:10px;">👁 View</button>
      </div>
    </div>`).join('');
  initRipple();
}

/* ════════════════════════════════
   TESTIMONIALS SLIDER
════════════════════════════════ */
function renderTestimonials(){
  const track=document.getElementById('testimonialTrack');
  const dots=document.getElementById('sliderDots');
  track.innerHTML=testimonials.map(t=>`
    <div class="testimonial-slide">
      <div class="testimonial-card">
        <div class="testimonial-quote">❝</div>
        <div class="testimonial-stars">${'★'.repeat(t.stars)}</div>
        <div class="testimonial-text">${t.text}</div>
        <div class="testimonial-author">
          <div class="testimonial-avatar">${t.name[0]}</div>
          <div><div class="testimonial-name">${t.name}</div><div class="testimonial-role">${t.role} · ${t.city}</div></div>
        </div>
      </div>
    </div>`).join('');
  dots.innerHTML=testimonials.map((_,i)=>`<div class="slider-dot ${i===0?'active':''}" onclick="goSlide(${i})"></div>`).join('');
  setInterval(()=>nextSlide(),4000);
}
function goSlide(n){
  currentSlide=n;
  document.getElementById('testimonialTrack').style.transform=`translateX(-${n*100}%)`;
  document.querySelectorAll('.slider-dot').forEach((d,i)=>d.classList.toggle('active',i===n));
}
function nextSlide(){goSlide((currentSlide+1)%testimonials.length);}
function prevSlide(){goSlide((currentSlide-1+testimonials.length)%testimonials.length);}

/* ════════════════════════════════
   AI RECOMMENDATIONS
════════════════════════════════ */
function renderAIRecs(){
  const reasons=["Top pick for beginners 🎯","Most popular this week 🔥","Best value for money 💡","Coaches' favorite 🏅"];
  document.getElementById('aiRecsGrid').innerHTML=products.slice(0,3).map((p,i)=>`
    <div class="ai-rec-card">
      <img class="ai-rec-img" src="${p.img}" alt="${p.name}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%22 height=%22100%22><rect width=%22100%22 height=%22100%22 fill=%22%231a1a1a%22/><text y=%2260%22 x=%2250%22 font-size=%2230%22 text-anchor=%22middle%22>🏏</text></svg>'">
      <div style="flex:1;">
        <div class="ai-rec-reason">${reasons[i]}</div>
        <div class="ai-rec-name">${p.name}</div>
        <div class="ai-rec-price">₹${p.price}</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:7px;align-items:flex-end;">
        <button class="add-to-cart ripple-container" onclick="addToCartById('${p.id}',this)" style="white-space:nowrap;padding:9px 16px;font-size:11px;">+ Add</button>
        <button class="shop-now-btn" onclick="openQV('${p.id}')" style="white-space:nowrap;font-size:10px;padding:7px 12px;">👁 Quick View</button>
      </div>
    </div>`).join('');
  initRipple();
}

/* ════════════════════════════════
   VIDEO GRID
════════════════════════════════ */
const videoData=[
  {title:"VX-700 Pro Bat Review",emoji:"🏏",duration:"2:34"},
  {title:"Dominator Set Unboxing",emoji:"📦",duration:"3:12"},
  {title:"How to Pick the Right Bat",emoji:"🎯",duration:"4:05"},
  {title:"Cricket Tips with Vexon",emoji:"⚡",duration:"5:20"}
];
function renderVideoGrid(){
  const cats=["Bat Review","Unboxing","Buying Guide","Tips & Tricks"];
  document.getElementById('videoGrid').innerHTML=videoData.map((v,i)=>`
    <div class="video-card" onclick="openVideoModal('${v.title}','${v.emoji}')">
      <div class="video-thumb">
        <span class="v-emoji">${v.emoji}</span>
        <div class="video-overlay">
          <div class="v-play-btn">▶</div>
        </div>
        <div class="video-duration">${v.duration}</div>
      </div>
      <div class="video-info">
        <div class="video-title">${v.title}</div>
        <div class="video-category">${cats[i]||'Cricket'}</div>
      </div>
    </div>`).join('');
}
function openVideoModal(title,emoji){
  document.getElementById('videoTitle').textContent=title;
  document.getElementById('videoEmoji').textContent=emoji;
  document.getElementById('videoModal').classList.add('open');
}
function closeVideoModal(e){if(e.target===document.getElementById('videoModal'))document.getElementById('videoModal').classList.remove('open');}

/* ════════════════════════════════
   GALLERY
════════════════════════════════ */
function renderGallery(){
  const labels=["Club Match","Street Cricket","Tournament","Practice","Beach Cricket","Rain Game","Night Match","School Sports","Colony League"];
  document.getElementById('galleryGrid').innerHTML=galleryItems.map((em,i)=>`
    <div class="gallery-item">
      <span style="font-size:64px;z-index:1;position:relative;">${em}</span>
      <div class="gallery-overlay">
        <div class="gallery-tag">${labels[i]||'Vexon Play'}</div>
        <div class="gallery-icon">📷</div>
      </div>
    </div>`).join('');
}

/* ════════════════════════════════
   BLOG
════════════════════════════════ */
function renderBlog(){
  document.getElementById('blogGrid').innerHTML=blogPosts.map(p=>`
    <div class="blog-card">
      <div class="blog-img">
        <span>${p.emoji}</span>
        <div class="blog-cat-badge">${p.cat}</div>
      </div>
      <div class="blog-content">
        <div class="blog-title">${p.title}</div>
        <div class="blog-excerpt">${p.excerpt}</div>
        <div class="blog-meta"><span>${p.date} · ${p.readTime} read</span><span class="read-more">Read More →</span></div>
      </div>
    </div>`).join('');
}

/* ════════════════════════════════
   INSTAGRAM FEED
════════════════════════════════ */
function renderInstaFeed(){
  document.getElementById('instaGrid').innerHTML=instaEmojis.map(em=>`
    <div class="insta-item" title="View on Instagram"><span>${em}</span></div>`).join('');
}

/* ════════════════════════════════
   CART
════════════════════════════════ */
function addToCartById(id,btn){
  const p=products.find(x=>x.id===id);
  if(!p)return;
  try{document.getElementById('clickSound').play();}catch(e){}
  const existing=cart.find(c=>c.id===id);
  if(existing)existing.qty++;else cart.push({...p,qty:1});
  updateCartUI();
  if(btn){btn.textContent='✓ Added';btn.classList.add('added');setTimeout(()=>{btn.textContent='+ Add';btn.classList.remove('added');},1200);}
  showToast(`🏏 ${p.name} added to cart!`);
  document.querySelector('.cart-btn').animate([{transform:'scale(1)'},{transform:'scale(1.15)'},{transform:'scale(1)'}],{duration:300});
}
function updateCartUI(){
  const count=cart.reduce((s,i)=>s+i.qty,0);
  document.getElementById('cartCount').textContent=count;
  const total=cart.reduce((s,i)=>s+i.price*i.qty,0);
  document.getElementById('cartTotal').textContent='₹'+total.toLocaleString('en-IN');
  const footer=document.getElementById('cartFooter');
  const itemsEl=document.getElementById('cartItems');
  if(cart.length===0){
    itemsEl.innerHTML='<div class="cart-empty"><div class="empty-icon">🏏</div><p>No items yet. Start shopping!</p></div>';
    footer.style.display='none';
  } else {
    footer.style.display='block';
    itemsEl.innerHTML=cart.map(item=>`
      <div class="cart-item">
        <img src="${item.img}" alt="${item.name}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%22 height=%22100%22><rect width=%22100%22 height=%22100%22 fill=%22%231a1a1a%22/><text y=%2260%22 x=%2250%22 font-size=%2230%22 text-anchor=%22middle%22>🏏</text></svg>'">
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">₹${item.price.toLocaleString('en-IN')}</div>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="changeQty('${item.id}',-1)">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="changeQty('${item.id}',1)">+</button>
          </div>
        </div>
        <button class="remove-item" onclick="removeFromCart('${item.id}')">✕</button>
      </div>`).join('');
    initRipple();
  }
}
function changeQty(id,d){const item=cart.find(c=>c.id===id);if(!item)return;item.qty+=d;if(item.qty<=0)cart=cart.filter(c=>c.id!==id);updateCartUI();}
function removeFromCart(id){cart=cart.filter(c=>c.id!==id);updateCartUI();}
function toggleCart(){document.getElementById('cartSidebar').classList.toggle('open');document.getElementById('cartOverlay').classList.toggle('open');}

/* ════════════════════════════════
   WISHLIST
════════════════════════════════ */
function toggleWishlistItem(id,btn){
  const p=products.find(x=>x.id===id);if(!p)return;
  const idx=wishlist.findIndex(w=>w.id===id);
  if(idx>-1){
    wishlist.splice(idx,1);
    btn.textContent='♡';btn.classList.remove('active');
    showToast('Removed from wishlist');
  } else {
    wishlist.push(p);
    btn.textContent='♥';btn.classList.add('active');
    showToast(`♥ ${p.name} saved to wishlist!`);
  }
  updateWishlistUI();
}
function updateWishlistUI(){
  const cnt=wishlist.length;
  // Navbar badge
  const badge=document.getElementById('wishlistCount');
  if(cnt>0){badge.textContent=cnt;badge.style.display='inline-flex';}else{badge.style.display='none';}
  // Sidebar count badge in header
  const wlBadge=document.getElementById('wlCountBadge');
  if(wlBadge){if(cnt>0){wlBadge.textContent=cnt;wlBadge.style.display='inline-flex';}else{wlBadge.style.display='none';}}
  // Footer
  const footer=document.getElementById('wishlistFooter');
  const emptyState=document.getElementById('wishlistEmpty');
  const itemsEl=document.getElementById('wishlistItems');
  const footerCount=document.getElementById('wlFooterCount');
  const footerTotal=document.getElementById('wlFooterTotal');
  if(cnt===0){
    itemsEl.innerHTML='';
    if(emptyState)itemsEl.appendChild(emptyState);
    else itemsEl.innerHTML=`<div class="wishlist-empty-state"><div class="wishlist-empty-icon">♡</div><div class="wishlist-empty-title">Your Wishlist is Empty</div><div class="wishlist-empty-sub">Tap the ♡ on any product to save it here for later!</div></div>`;
    if(footer)footer.style.display='none';
    return;
  }
  if(footer)footer.style.display='block';
  const total=wishlist.reduce((s,p)=>s+p.price,0);
  if(footerCount)footerCount.textContent=cnt+' item'+(cnt>1?'s':'')+' saved';
  if(footerTotal)footerTotal.textContent='₹'+total.toLocaleString('en-IN');
  itemsEl.innerHTML=wishlist.map(p=>`
    <div class="wl-item-card">
      <img class="wl-item-img" src="${p.img}" alt="${p.name}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%22 height=%22100%22><rect width=%22100%22 height=%22100%22 fill=%22%231a1a1a%22/><text y=%2260%22 x=%2250%22 font-size=%2230%22 text-anchor=%22middle%22>🏏</text></svg>'">
      <div class="wl-item-body">
        <div class="wl-item-brand">${p.brand}</div>
        <div class="wl-item-name">${p.name}</div>
        <div class="wl-item-price-row">
          <span class="wl-item-price">₹${p.price.toLocaleString('en-IN')}</span>
          <span class="wl-item-original">₹${p.original.toLocaleString('en-IN')}</span>
          <span class="wl-item-save">Save ₹${(p.original-p.price).toLocaleString('en-IN')}</span>
        </div>
      </div>
      <div class="wl-item-actions">
        <button class="wl-add-btn" onclick="addToCartById('${p.id}',this)">+ Cart</button>
        <button class="wl-remove-btn" onclick="removeFromWishlist('${p.id}')" title="Remove">✕</button>
      </div>
    </div>`).join('');
  initRipple();
}
function removeFromWishlist(id){
  const p=products.find(x=>x.id===id);
  wishlist=wishlist.filter(w=>w.id!==id);
  // Update heart buttons on product cards
  document.querySelectorAll(`.wishlist-heart`).forEach(btn=>{
    const card=btn.closest('[data-id="'+id+'"]');
    if(card){btn.textContent='♡';btn.classList.remove('active');}
  });
  updateWishlistUI();
  showToast(p?`Removed ${p.name} from wishlist`:'Removed from wishlist');
}
function addAllWishlistToCart(){
  if(!wishlist.length)return;
  wishlist.forEach(p=>{
    const existing=cart.find(c=>c.id===p.id);
    if(existing)existing.qty++;else cart.push({...p,qty:1});
  });
  updateCartUI();
  showToast(`🛒 ${wishlist.length} items added to cart!`);
  toggleWishlist();
  setTimeout(()=>toggleCart(),400);
}
function toggleWishlist(){document.getElementById('wishlistSidebar').classList.toggle('open');document.getElementById('wishlistOverlay').classList.toggle('open');}

/* ════════════════════════════════
   EMAILJS ORDER NOTIFICATION
════════════════════════════════ */
function sendOrderEmail(orderDetails){
  // orderDetails: { customerName, items, total, payMethod, phone }
  const params={
    to_name: 'Vexon Admin',
    from_name: orderDetails.customerName || 'Customer',
    order_items: orderDetails.items,
    order_total: '₹' + orderDetails.total.toLocaleString('en-IN'),
    pay_method: orderDetails.payMethod,
    customer_phone: orderDetails.phone || 'Not provided',
    order_time: new Date().toLocaleString('en-IN',{timeZone:'Asia/Kolkata'}),
    message: `New Order Received!\n\nItems:\n${orderDetails.items}\n\nTotal: ₹${orderDetails.total.toLocaleString('en-IN')}\nPayment: ${orderDetails.payMethod}\nPhone: ${orderDetails.phone||'Not provided'}\nTime: ${new Date().toLocaleString('en-IN',{timeZone:'Asia/Kolkata'})}`
  };
  try{
    emailjs.send('service_yo215h9','template_67t1hbb',params)
      .then(()=>console.log('Order email sent ✅'))
      .catch(e=>console.warn('Order email failed:',e));
  }catch(e){console.warn('EmailJS not available for order:',e);}
}

/* ════════════════════════════════
   CHECKOUT
════════════════════════════════ */
function buildCartOrderText(){
  const lines=cart.map(i=>`• ${i.name} x${i.qty} — ₹${(i.price*i.qty).toLocaleString('en-IN')}`).join('\n');
  const total=cart.reduce((s,i)=>s+i.price*i.qty,0);
  return{lines,total};
}
function cartPayWhatsApp(){
  if(!cart.length)return;
  const{lines,total}=buildCartOrderText();
  const msg=encodeURIComponent(`Hi Vexon! 🏏 I'd like to place an order:\n\n${lines}\n\n*Total: ₹${total.toLocaleString('en-IN')}*\n\nPlease confirm and share payment details.`);
  window.open(`https://wa.me/919997181941?text=${msg}`,'_blank');
  sendOrderEmail({customerName:loggedInUser?.name||'Guest',items:lines,total,payMethod:'WhatsApp / UPI-Cash'});
  fireConfetti();
  cart=[];updateCartUI();toggleCart();showToast('Order sent on WhatsApp! 💬');
}
function cartPayUPI(){
  if(!cart.length)return;
  const{lines,total}=buildCartOrderText();
  const note=cart.map(i=>i.name).join(', ');
  window.location.href=`upi://pay?pa=sharmak3732@upi&pn=Vexon+Sports&am=${total}&cu=INR&tn=${encodeURIComponent(note)}`;
  sendOrderEmail({customerName:loggedInUser?.name||'Guest',items:lines,total,payMethod:'UPI (GPay/PhonePe/Paytm)'});
  showToast('Opening UPI app… 📲');
}
function cartPayCOD(){
  if(!cart.length)return;
  const{lines,total}=buildCartOrderText();
  const msg=encodeURIComponent(`Hi Vexon! 🏏 Cash on Delivery order:\n\n${lines}\n\n*Total: ₹${total.toLocaleString('en-IN')}*\n\nPlease share delivery details.`);
  window.open(`https://wa.me/919997181941?text=${msg}`,'_blank');
  sendOrderEmail({customerName:loggedInUser?.name||'Guest',items:lines,total,payMethod:'Cash on Delivery (COD)'});
  fireConfetti();
  cart=[];updateCartUI();toggleCart();showToast('COD order sent! 💵');
}

/* ════════════════════════════════
   CONFETTI
════════════════════════════════ */
function fireConfetti(){
  if(typeof confetti==='undefined')return;
  confetti({particleCount:120,spread:80,origin:{y:.6},colors:['#8FE01A','#ffffff','#F5A623']});
  setTimeout(()=>confetti({particleCount:60,angle:60,spread:55,origin:{x:0}}),300);
  setTimeout(()=>confetti({particleCount:60,angle:120,spread:55,origin:{x:1}}),500);
}

/* ════════════════════════════════
   ORDER TRACKING
════════════════════════════════ */
function trackOrder(){
  const id=document.getElementById('trackingInput').value.trim();
  if(!id){showToast('⚠️ Enter an Order ID');return;}
  const statuses=['Processing','Shipped','Out for Delivery','Delivered'];
  const sIdx=Math.floor(Math.random()*4);
  const status=statuses[sIdx];
  const result=document.getElementById('trackingResult');
  document.getElementById('trackOrderId').textContent=id;
  const days=['Today','Tomorrow','In 2 days','Delivered'][sIdx];
  document.getElementById('trackETA').textContent=days;
  const colors={Processing:'var(--orange)',Shipped:'var(--lime)','Out for Delivery':'var(--lime)',Delivered:'#1db954'};
  document.getElementById('trackStatusBadge').innerHTML=`<span class="status-badge ${status.toLowerCase().replace(/ /g,'-')}" style="background:rgba(143,224,26,.1);color:${colors[status]};">${status}</span>`;
  const steps=[{icon:'📦',label:'Order Placed'},{icon:'🏭',label:'Processing'},{icon:'🚚',label:'Shipped'},{icon:'🏠',label:'Delivered'}];
  document.getElementById('trackingSteps').innerHTML=steps.map((s,i)=>`
    ${i>0?`<div class="tracking-connector ${i<=sIdx?'done':''}"></div>`:''}
    <div class="tracking-step">
      <div class="tracking-step-circle ${i<sIdx?'done':i===sIdx?'active':''}">${i<=sIdx?s.icon:'○'}</div>
      <div class="tracking-step-label">${s.label}</div>
    </div>`).join('');
  document.getElementById('trackMsg').innerHTML=`<span style="color:var(--lime);font-weight:700;">${status==='Delivered'?'✅ Package delivered!':'📦 Your order is on its way!'}</span><br><span style="color:rgba(255,255,255,.5);font-size:13px;">Order ID: ${id} · Status: ${status}</span>`;
  result.style.display='block';result.scrollIntoView({behavior:'smooth',block:'nearest'});
}

/* ════════════════════════════════
   SHOP MODAL
════════════════════════════════ */
function openShop(id){
  const p=products.find(x=>x.id===id);if(!p)return;
  const ex=document.getElementById('shopModal');if(ex)ex.remove();
  const modal=document.createElement('div');modal.id='shopModal';
  modal.style.cssText='position:fixed;inset:0;z-index:3000;background:rgba(0,0,0,.85);display:flex;align-items:center;justify-content:center;padding:20px;animation:fadeIn .25s ease;';
  modal.innerHTML=`<div style="background:#161616;border:1px solid rgba(143,224,26,.25);border-radius:12px;max-width:520px;width:100%;padding:36px 32px;position:relative;animation:slideUp .3s cubic-bezier(.22,1,.36,1);max-height:90vh;overflow-y:auto;">
    <button onclick="document.getElementById('shopModal').remove()" style="position:absolute;top:16px;right:16px;background:none;border:1px solid rgba(255,255,255,.15);color:#fff;width:34px;height:34px;border-radius:6px;font-size:18px;cursor:pointer;">✕</button>
    <img src="${p.img}" alt="${p.name}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22><rect width=%22200%22 height=%22200%22 fill=%22%231a1a1a%22/><text y=%22110%22 x=%22100%22 font-size=%2250%22 text-anchor=%22middle%22>🏏</text></svg>'" style="width:100%;max-height:220px;object-fit:contain;border-radius:8px;background:#1a1a1a;margin-bottom:24px;">
    <div style="font-size:11px;color:#8FE01A;letter-spacing:2px;text-transform:uppercase;margin-bottom:6px;">${p.brand}</div>
    <div style="font-family:'Barlow Condensed',sans-serif;font-size:28px;font-weight:800;margin-bottom:10px;">${p.name}</div>
    <p style="font-size:14px;color:rgba(255,255,255,.5);line-height:1.6;margin-bottom:18px;">${p.desc}</p>
    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:20px;">${p.features.map(f=>`<span style="background:rgba(143,224,26,.08);border:1px solid rgba(143,224,26,.2);color:rgba(143,224,26,.8);font-size:11px;padding:3px 10px;border-radius:20px;">${f}</span>`).join('')}</div>
    <div style="padding-top:18px;border-top:1px solid rgba(255,255,255,.08);">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;">
        <div><div style="font-size:14px;color:#888;text-decoration:line-through;">₹${p.original.toLocaleString('en-IN')}</div><div style="font-family:'Barlow Condensed',sans-serif;font-size:34px;font-weight:900;">₹${p.price.toLocaleString('en-IN')}</div></div>
        <div style="background:rgba(143,224,26,.1);border:1px solid rgba(143,224,26,.25);border-radius:6px;padding:8px 14px;text-align:center;"><div style="font-size:10px;color:#8FE01A;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:2px;">You Save</div><div style="font-family:'Barlow Condensed',sans-serif;font-size:20px;font-weight:900;color:#8FE01A;">₹${(p.original-p.price).toLocaleString('en-IN')}</div></div>
      </div>
      <button onclick="payViaWhatsApp('${p.id}')" style="width:100%;display:flex;align-items:center;gap:14px;background:linear-gradient(135deg,#075e54,#128c7e);border:none;border-radius:8px;padding:14px 18px;cursor:pointer;margin-bottom:10px;font-family:'Barlow',sans-serif;"><span style="font-size:26px;">💬</span><div style="text-align:left;"><div style="color:#fff;font-weight:800;font-size:14px;">Pay via WhatsApp</div><div style="color:rgba(255,255,255,.6);font-size:12px;">Send order on WhatsApp & pay via UPI / cash</div></div><span style="margin-left:auto;color:rgba(255,255,255,.5);font-size:18px;">→</span></button>
      <button onclick="payViaUPI('${p.id}')" style="width:100%;display:flex;align-items:center;gap:14px;background:linear-gradient(135deg,#1a237e,#283593);border:none;border-radius:8px;padding:14px 18px;cursor:pointer;margin-bottom:10px;font-family:'Barlow',sans-serif;"><span style="font-size:26px;">📲</span><div style="text-align:left;"><div style="color:#fff;font-weight:800;font-size:14px;">Pay via UPI</div><div style="color:rgba(255,255,255,.6);font-size:12px;">GPay, PhonePe, Paytm, BHIM</div></div><span style="margin-left:auto;color:rgba(255,255,255,.5);font-size:18px;">→</span></button>
      <button onclick="payCOD('${p.id}')" style="width:100%;display:flex;align-items:center;gap:14px;background:#1e1e1e;border:1px solid rgba(255,255,255,.1);border-radius:8px;padding:14px 18px;cursor:pointer;font-family:'Barlow',sans-serif;"><span style="font-size:26px;">💵</span><div style="text-align:left;"><div style="color:#fff;font-weight:800;font-size:14px;">Cash on Delivery</div><div style="color:rgba(255,255,255,.6);font-size:12px;">Pay when your order arrives at your door</div></div><span style="margin-left:auto;color:rgba(255,255,255,.5);font-size:18px;">→</span></button>
      <p style="text-align:center;font-size:11px;color:rgba(255,255,255,.2);margin-top:12px;">🔒 Secure & trusted · Made in India</p>
    </div>
  </div>`;
  modal.addEventListener('click',e=>{if(e.target===modal)modal.remove();});
  if(!document.getElementById('shopModalStyles')){const s=document.createElement('style');s.id='shopModalStyles';s.textContent='@keyframes slideUp{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:translateY(0)}}@keyframes fadeIn{from{opacity:0}to{opacity:1}}';document.head.appendChild(s);}
  document.body.appendChild(modal);
}
function payViaWhatsApp(id){const p=products.find(x=>x.id===id);if(!p)return;const msg=encodeURIComponent(`Hi Vexon! 🏏 I want to order:\n\n*${p.name}*\nPrice: ₹${p.price}\n\nPlease confirm my order and share payment details.`);window.open(`https://wa.me/919997181941?text=${msg}`,'_blank');sendOrderEmail({customerName:loggedInUser?.name||'Guest',items:`• ${p.name} x1 — ₹${p.price}`,total:p.price,payMethod:'WhatsApp / UPI-Cash'});document.getElementById('shopModal')?.remove();fireConfetti();showToast('Opening WhatsApp… 💬');}
function payViaUPI(id){const p=products.find(x=>x.id===id);if(!p)return;window.location.href=`upi://pay?pa=sharmak3732@upi&pn=Vexon+Sports&am=${p.price}&cu=INR&tn=${encodeURIComponent(p.name)}`;document.getElementById('shopModal')?.remove();showToast('Opening UPI app… 📲');}
function payCOD(id){const p=products.find(x=>x.id===id);if(!p)return;const msg=encodeURIComponent(`Hi Vexon! 🏏 Cash on Delivery:\n\n*${p.name}*\nPrice: ₹${p.price}\n\nPlease share delivery details.`);window.open(`https://wa.me/919997181941?text=${msg}`,'_blank');sendOrderEmail({customerName:loggedInUser?.name||'Guest',items:`• ${p.name} x1 — ₹${p.price}`,total:p.price,payMethod:'Cash on Delivery (COD)'});document.getElementById('shopModal')?.remove();fireConfetti();showToast('COD order sent! 💵');}

/* ════════════════════════════════
   LOGIN / AUTH
════════════════════════════════ */
function openLoginModal(){document.getElementById('loginModal').classList.add('open');}
function closeLoginModal(e){if(e.target===document.getElementById('loginModal'))closeModal('loginModal');}
function closeModal(id){document.getElementById(id).classList.remove('open');}
function switchAuthTab(tab){
  authTab=tab;
  document.querySelectorAll('.modal-tab').forEach((t,i)=>t.classList.toggle('active',(tab==='login'&&i===0)||(tab==='signup'&&i===1)));
  document.getElementById('signupExtra').style.display=tab==='signup'?'block':'none';
  document.querySelector('#authForm .btn-primary').textContent=tab==='login'?'Login':'Create Account';
  document.getElementById('authTitle').textContent=tab==='login'?'Welcome Back':'Create Account';
  document.getElementById('authSubtitle').textContent=tab==='login'?'Login to track orders, save wishlist & more.':'Join 50,000+ Vexon players today.';
}
function handleAuth(){
  const email=document.getElementById('authEmail').value;
  const name=document.getElementById('authName')?.value||email.split('@')[0];
  if(!email){showToast('⚠️ Enter your email');return;}
  loggedInUser={name,email};
  document.getElementById('authArea').innerHTML=`<div class="auth-user"><div class="auth-avatar">${name[0].toUpperCase()}</div><span style="font-size:13px;">${name.split(' ')[0]}</span><button onclick="logoutUser()" style="background:none;border:none;color:var(--gray);cursor:pointer;font-size:20px;" title="Logout">⇠</button></div>`;
  // Secret admin: any email with "admin"
  if(email.includes('admin')){setTimeout(()=>{document.getElementById('adminDashboard').classList.add('open');showAdminTab('overview');},300);}
  closeModal('loginModal');showToast(`👋 Welcome, ${name.split(' ')[0]}!`);
}
function logoutUser(){
  loggedInUser=null;
  document.getElementById('authArea').innerHTML=`<button class="btn-outline" onclick="openLoginModal()" style="padding:8px 16px;font-size:12px;">Login</button>`;
  showToast('Logged out successfully');
}

/* ════════════════════════════════
   ADMIN DASHBOARD
════════════════════════════════ */
function closeAdmin(){document.getElementById('adminDashboard').classList.remove('open');}
function showAdminTab(tab){
  document.querySelectorAll('.admin-nav-item').forEach(el=>el.classList.remove('active'));
  const tabs=['overview','orders','products','reviews'];
  const idx=tabs.indexOf(tab);
  document.querySelectorAll('.admin-nav-item')[idx]?.classList.add('active');
  const c=document.getElementById('adminContent');
  if(tab==='overview'){
    c.innerHTML=`<h2 style="font-family:'Barlow Condensed',sans-serif;font-size:28px;font-weight:900;margin-bottom:24px;">Dashboard Overview</h2>
    <div class="admin-stats-grid">
      <div class="admin-stat-card"><div class="admin-stat-num">₹34,820</div><div class="admin-stat-label">Total Revenue</div></div>
      <div class="admin-stat-card"><div class="admin-stat-num">47</div><div class="admin-stat-label">Orders This Week</div></div>
      <div class="admin-stat-card"><div class="admin-stat-num">4.8★</div><div class="admin-stat-label">Avg Rating</div></div>
      <div class="admin-stat-card"><div class="admin-stat-num">243</div><div class="admin-stat-label">Live Visitors</div></div>
    </div>
    <div style="background:var(--card-bg);border:1px solid var(--border);border-radius:8px;padding:24px;">
      <h3 style="font-family:'Barlow Condensed',sans-serif;font-size:20px;margin-bottom:16px;">Recent Orders</h3>
      ${renderAdminTable()}
    </div>`;
  } else if(tab==='orders'){
    c.innerHTML=`<h2 style="font-family:'Barlow Condensed',sans-serif;font-size:28px;font-weight:900;margin-bottom:24px;">All Orders</h2><div style="background:var(--card-bg);border:1px solid var(--border);border-radius:8px;padding:24px;">${renderAdminTable()}</div>`;
  } else if(tab==='products'){
    c.innerHTML=`<h2 style="font-family:'Barlow Condensed',sans-serif;font-size:28px;font-weight:900;margin-bottom:24px;">Products</h2>
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:16px;">
    ${products.map(p=>`<div style="background:var(--card-bg);border:1px solid var(--border);border-radius:8px;padding:16px;"><div style="font-weight:700;margin-bottom:4px;">${p.name}</div><div style="color:var(--lime);font-weight:900;font-family:'Barlow Condensed',sans-serif;font-size:20px;">₹${p.price}</div><div style="font-size:12px;color:var(--gray);">${p.category}</div></div>`).join('')}
    </div>`;
  } else if(tab==='reviews'){
    c.innerHTML=`<h2 style="font-family:'Barlow Condensed',sans-serif;font-size:28px;font-weight:900;margin-bottom:24px;">Customer Reviews</h2>
    <div style="display:flex;flex-direction:column;gap:12px;">
    ${reviewsList.map(r=>`<div style="background:var(--card-bg);border:1px solid var(--border);border-radius:8px;padding:18px;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><span style="font-weight:700;">${r.name}</span><span style="color:#ffd700;">${'★'.repeat(r.rating)}</span></div><p style="font-size:13px;color:rgba(255,255,255,.6);">${r.text}</p></div>`).join('')}
    </div>`;
  }
}
function renderAdminTable(){
  return`<table class="admin-table"><thead><tr><th>Order ID</th><th>Customer</th><th>Product</th><th>Amount</th><th>Status</th></tr></thead><tbody>
    ${adminOrders.map(o=>`<tr><td style="color:var(--lime);font-weight:700;">${o.id}</td><td>${o.customer}</td><td>${o.product}</td><td>${o.amount}</td><td><span class="status-badge ${o.status}">${o.status}</span></td></tr>`).join('')}
  </tbody></table>`;
}

/* ════════════════════════════════
   CHAT WIDGET
════════════════════════════════ */
const botReplies={
  'hi':['Hello! Welcome to Vexon 🏏 How can I help you today?'],
  'hello':['Hey there! What can I help you with?'],
  'price':['Our products range from ₹599 to ₹1,299. Check the products section for details!'],
  'delivery':['We deliver across India! Free shipping on orders above ₹999. Dispatch in 24 hrs.'],
  'shipping':['Free shipping on orders above ₹999! We deliver PAN India in 3-5 days.'],
  'return':['Easy 7-day returns. Just WhatsApp us at +91 9997181941.'],
  'cod':['Yes! Cash on Delivery is available across India. Click Shop on any product.'],
  'bat':['We have multiple bats — VX-300 (₹649), VX-700 Pro (₹849) and Vexon X Pro (₹599). Which interests you?'],
  'set':['Our bestseller is the Dominator Set at ₹1,299 with bat, stumps, ball & bag!'],
  'default':["Thanks for reaching out! For quick help, WhatsApp us at +91 9997181941 or check our products section."]
};
function initChat(){
  addChatMsg('bot',"Hi! 👋 I'm the Vexon Support Bot. Ask me about products, delivery, or payments!");
}
function toggleChat(){
  const w=document.getElementById('chatWindow');
  const b=document.getElementById('chatBadge');
  w.classList.toggle('open');
  b.style.display='none';
}
function addChatMsg(type,text){
  const m=document.getElementById('chatMessages');
  const d=document.createElement('div');
  d.className=`chat-msg ${type}`;
  d.innerHTML=`<span class="bubble">${text}</span>`;
  m.appendChild(d);m.scrollTop=m.scrollHeight;
}
function sendChatMsg(){
  const input=document.getElementById('chatInput');
  const msg=input.value.trim();if(!msg)return;
  addChatMsg('user',msg);input.value='';
  setTimeout(()=>{
    const key=Object.keys(botReplies).find(k=>msg.toLowerCase().includes(k))||'default';
    const replies=botReplies[key];
    addChatMsg('bot',replies[Math.floor(Math.random()*replies.length)]);
  },600);
}

/* ════════════════════════════════
   PUSH NOTIFICATIONS
════════════════════════════════ */
function requestPushNotification(){
  if('Notification' in window){
    Notification.requestPermission().then(p=>{
      if(p==='granted'){
        new Notification('Vexon Sports 🏏',{body:'You\'ll now get alerts on exclusive deals & new arrivals!',icon:'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><text y="80" font-size="80">🏏</text></svg>'});
        showToast('🔔 Notifications enabled!');
      } else showToast('Notifications blocked by browser');
    });
  } else showToast('Notifications not supported in this browser');
}

/* ════════════════════════════════
   REVIEWS
════════════════════════════════ */
const starSpans=document.querySelectorAll('#starsInput span');
starSpans.forEach(s=>{
  s.addEventListener('mouseenter',()=>{const v=+s.dataset.val;starSpans.forEach(x=>x.classList.toggle('hovered',+x.dataset.val<=v));});
  s.addEventListener('mouseleave',()=>{starSpans.forEach(x=>x.classList.remove('hovered'));});
  s.addEventListener('click',()=>{selectedRating=+s.dataset.val;starSpans.forEach(x=>x.classList.toggle('active',+x.dataset.val<=selectedRating));});
});
function submitReview(){
  const name=document.getElementById('rv-name').value.trim();
  const text=document.getElementById('rv-text').value.trim();
  if(!name){showToast('⚠️ Enter your name');return;}
  if(!selectedRating){showToast('⚠️ Select a rating');return;}
  if(!text){showToast('⚠️ Write a review');return;}
  const m=new Date();
  reviewsList.unshift({name,rating:selectedRating,text,date:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m.getMonth()]+' '+m.getFullYear()});
  document.getElementById('rv-name').value='';document.getElementById('rv-text').value='';
  selectedRating=0;starSpans.forEach(x=>x.classList.remove('active','hovered'));
  renderReviews();showToast('🏏 Review posted! Thanks!');
}
function renderReviews(){
  const list=document.getElementById('reviewsList');
  const badge=document.getElementById('reviewCountBadge');
  const avgBar=document.getElementById('avgRatingBar');
  badge.textContent=reviewsList.length+(reviewsList.length===1?' Review':' Reviews');
  if(reviewsList.length===0){list.innerHTML='<div style="text-align:center;padding:40px;color:rgba(255,255,255,.2);" id="noReviewsMsg"><div style="font-size:40px;margin-bottom:12px;">🏏</div><p>Be the first to review!</p></div>';avgBar.style.display='none';return;}
  avgBar.style.display='flex';
  const avg=(reviewsList.reduce((s,r)=>s+r.rating,0)/reviewsList.length).toFixed(1);
  document.getElementById('avgScore').textContent=avg;
  document.getElementById('avgStars').textContent='★'.repeat(Math.round(avg))+'☆'.repeat(5-Math.round(avg));
  document.getElementById('avgLabel').textContent='Based on '+reviewsList.length+' review'+(reviewsList.length>1?'s':'');
  list.innerHTML=reviewsList.map((r,i)=>`
    <div class="review-card" style="animation-delay:${i*.07}s">
      <div class="review-card-top">
        <div class="reviewer-info">
          <div class="reviewer-avatar">${r.name[0].toUpperCase()}</div>
          <div><div class="reviewer-name">${esc(r.name)}</div><div class="reviewer-date">${r.date}</div></div>
        </div>
        <div class="review-stars">${'★'.repeat(r.rating)+'☆'.repeat(5-r.rating)}</div>
      </div>
      <div class="review-text">${esc(r.text)}</div>
      <div class="review-verified">✔ Verified Purchase</div>
    </div>`).join('');
}
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}

/* ════════════════════════════════
   CONTACT / EMAIL
════════════════════════════════ */
function sendMail(){
  const params={name:document.getElementById('name').value,email:document.getElementById('email').value,phone:document.getElementById('phone').value,message:document.getElementById('message').value};
  if(!params.name||!params.email){showToast('⚠️ Fill required fields');return;}
  try{
    emailjs.send('service_yo215h9','template_67t1hbb',params).then(()=>{
      showToast('✅ Message sent!');
      ['name','email','phone','message'].forEach(id=>document.getElementById(id).value='');
    }).catch(()=>showToast('❌ Failed to send. Try WhatsApp.'));
  }catch(e){showToast('❌ EmailJS not loaded. Try WhatsApp.');}
}

/* ════════════════════════════════
   DARK / LIGHT MODE TOGGLE
════════════════════════════════ */
function toggleTheme(){
  const isLight=document.body.classList.toggle('light-mode');
  const btn=document.getElementById('themeToggle');
  btn.textContent=isLight?'☀️':'🌙';
  localStorage.setItem('vexon-theme',isLight?'light':'dark');
}
(function(){
  const saved=localStorage.getItem('vexon-theme');
  if(saved==='light'){
    document.body.classList.add('light-mode');
    const btn=document.getElementById('themeToggle');
    if(btn)btn.textContent='☀️';
  }
})();


/* ════════════════════════════════
   QUICK VIEW MODAL
════════════════════════════════ */
function openQV(id){
  const p=products.find(x=>x.id===id);if(!p)return;
  const fallback=`data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect width="200" height="200" fill="%231a1a1a"/><text y="110" x="100" font-size="50" text-anchor="middle">🏏</text></svg>`;
  // Image
  const img=document.getElementById('qvImg');
  img.src=p.img; img.onerror=()=>img.src=fallback;
  // Badges
  let badges='';
  if(p.badge) badges+=`<span class="qv-badge ${p.badgeType==='hot'?'hot':'lime'}">${p.badge}</span>`;
  badges+=`<span class="qv-badge lime">Save ₹${(p.original-p.price).toLocaleString('en-IN')}</span>`;
  document.getElementById('qvBadges').innerHTML=badges;
  document.getElementById('qvBrand').textContent=p.brand;
  document.getElementById('qvName').textContent=p.name;
  document.getElementById('qvDesc').textContent=p.desc;
  document.getElementById('qvFeatures').innerHTML=p.features.map(f=>`<span class="feature-pill">${f}</span>`).join('');
  document.getElementById('qvPrice').textContent='₹'+p.price.toLocaleString('en-IN');
  document.getElementById('qvOriginal').textContent='₹'+p.original.toLocaleString('en-IN');
  document.getElementById('qvSave').textContent=`🎉 You Save ₹${(p.original-p.price).toLocaleString('en-IN')} (${Math.round((p.original-p.price)/p.original*100)}% OFF)`;
  // Buttons
  const addBtn=document.getElementById('qvAddBtn');
  addBtn.onclick=()=>{
    addToCartById(p.id,addBtn);
    addBtn.textContent='✓ Added!'; addBtn.classList.add('added');
    setTimeout(()=>{addBtn.textContent='+ Add to Cart';addBtn.classList.remove('added');},1500);
  };
  document.getElementById('qvShopBtn').onclick=()=>{openShop(p.id);document.getElementById('qvOverlay').classList.remove('open');};
  document.getElementById('qvOverlay').classList.add('open');
  initRipple();
}
function closeQV(e){if(e.target===document.getElementById('qvOverlay'))document.getElementById('qvOverlay').classList.remove('open');}
// Close QV on Escape
document.addEventListener('keydown',e=>{if(e.key==='Escape'){document.getElementById('qvOverlay')?.classList.remove('open');}});

function toggleMobileMenu(){
  const h=document.getElementById('hamburger');
  const m=document.getElementById('mobileMenu');
  h.classList.toggle('open');m.classList.toggle('open');
}
function closeMobileMenu(){
  document.getElementById('hamburger').classList.remove('open');
  document.getElementById('mobileMenu').classList.remove('open');
}

/* ════════════════════════════════
   TOAST
════════════════════════════════ */
function showToast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2800);}

/* ════════════════════════════════
   NAVBAR SCROLL
════════════════════════════════ */
window.addEventListener('scroll',()=>{
  const scrollTop=window.scrollY;
  const docH=document.body.scrollHeight-window.innerHeight;
  document.getElementById('scrollProgress').style.width=(scrollTop/docH*100)+'%';
  document.getElementById('navbar').classList.toggle('scrolled',scrollTop>50);
});

/* ════════════════════════════════
   CUSTOM CURSOR + TRAIL
════════════════════════════════ */
const cursor=document.getElementById('cursor');
const cursorRing=document.getElementById('cursor-ring');
let cx=0,cy=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{
  cx=e.clientX;cy=e.clientY;
  cursor.style.left=cx+'px';cursor.style.top=cy+'px';
  // cursor trail
  const trail=document.createElement('div');
  trail.className='cursor-trail';
  trail.style.cssText=`left:${cx}px;top:${cy}px;width:8px;height:8px;`;
  document.body.appendChild(trail);
  setTimeout(()=>trail.remove(),600);
});
(function animateRing(){rx+=(cx-rx)*.12;ry+=(cy-ry)*.12;cursorRing.style.left=rx+'px';cursorRing.style.top=ry+'px';requestAnimationFrame(animateRing);})();
document.querySelectorAll('a,button').forEach(el=>{
  el.addEventListener('mouseenter',()=>{cursor.style.width='20px';cursor.style.height='20px';cursorRing.style.width='52px';cursorRing.style.height='52px';});
  el.addEventListener('mouseleave',()=>{cursor.style.width='12px';cursor.style.height='12px';cursorRing.style.width='38px';cursorRing.style.height='38px';});
});

/* ════════════════════════════════
   PARTICLES
════════════════════════════════ */
const canvas=document.getElementById('particleCanvas');
const ctx2=canvas.getContext('2d');
canvas.width=window.innerWidth;canvas.height=window.innerHeight;
window.addEventListener('resize',()=>{canvas.width=window.innerWidth;canvas.height=window.innerHeight;});
const particles=Array.from({length:50},()=>({x:Math.random()*canvas.width,y:Math.random()*canvas.height,r:Math.random()*2+.5,dx:(Math.random()-.5)*.4,dy:(Math.random()-.5)*.4,opacity:Math.random()*.4+.1,color:Math.random()>.6?'143,224,26':'255,255,255'}));
(function drawP(){
  ctx2.clearRect(0,0,canvas.width,canvas.height);
  particles.forEach((p,i)=>{
    p.x+=p.dx;p.y+=p.dy;
    if(p.x<0)p.x=canvas.width;if(p.x>canvas.width)p.x=0;
    if(p.y<0)p.y=canvas.height;if(p.y>canvas.height)p.y=0;
    ctx2.beginPath();ctx2.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx2.fillStyle=`rgba(${p.color},${p.opacity})`;ctx2.fill();
    for(let j=i+1;j<particles.length;j++){
      const p2=particles[j];const d=Math.hypot(p.x-p2.x,p.y-p2.y);
      if(d<100){ctx2.beginPath();ctx2.moveTo(p.x,p.y);ctx2.lineTo(p2.x,p2.y);ctx2.strokeStyle=`rgba(143,224,26,${.05*(1-d/100)})`;ctx2.lineWidth=.5;ctx2.stroke();}
    }
  });
  requestAnimationFrame(drawP);
})();

/* ════════════════════════════════
   SCROLL REVEAL
════════════════════════════════ */
const obs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('revealed');obs.unobserve(e.target);}});},{threshold:.12});
document.querySelectorAll('.reveal,.reveal-left,.reveal-right').forEach(el=>obs.observe(el));

/* ════════════════════════════════
   ACHIEVEMENT COUNTER
════════════════════════════════ */
function initCounters(){
  const cObs=new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        animateCounter(e.target);cObs.unobserve(e.target);
      }
    });
  },{threshold:.5});
  document.querySelectorAll('.counter').forEach(el=>cObs.observe(el));
}
function animateCounter(el){
  const target=parseInt(el.dataset.target);
  const suffix=el.dataset.suffix||'';
  const isDecimal=el.dataset.decimal==='true';
  let start=0;const dur=1800;const step=target/dur*16;
  const iv=setInterval(()=>{
    start+=step;
    if(start>=target){start=target;clearInterval(iv);}
    if(isDecimal){el.textContent=(start/10).toFixed(1)+suffix;}
    else if(target>=1000){el.textContent=Math.floor(start/1000)+'K'+suffix;}
    else{el.textContent=Math.floor(start)+suffix;}
  },16);
}

/* ════════════════════════════════
   3D TILT
════════════════════════════════ */
function applyTilt(card){
  if(card._tiltInit)return;
  card._tiltInit=true;
  card.addEventListener('mousemove',e=>{
    const rect=card.getBoundingClientRect();
    const x=(e.clientX-rect.left)/rect.width-.5;
    const y=(e.clientY-rect.top)/rect.height-.5;
    card.style.transform=`perspective(600px) rotateY(${x*12}deg) rotateX(${-y*12}deg) translateY(-6px)`;
    card.style.setProperty('--mx',(e.clientX-rect.left)/rect.width*100+'%');
    card.style.setProperty('--my',(e.clientY-rect.top)/rect.height*100+'%');
  });
  card.addEventListener('mouseleave',()=>{
    card.style.transform='translateY(0)';
    setTimeout(()=>{ card.style.transform=''; },300);
  });
}

/* ════════════════════════════════
   RIPPLE
════════════════════════════════ */
function initRipple(){
  document.querySelectorAll('.ripple-container').forEach(btn=>{
    if(btn._rippleInit)return;btn._rippleInit=true;
    btn.addEventListener('click',e=>{
      const rect=btn.getBoundingClientRect();
      const r=document.createElement('span');r.className='ripple';
      const size=Math.max(rect.width,rect.height);
      r.style.cssText=`width:${size}px;height:${size}px;left:${e.clientX-rect.left-size/2}px;top:${e.clientY-rect.top-size/2}px`;
      btn.appendChild(r);setTimeout(()=>r.remove(),600);
    });
  });
}
initRipple();
renderReviews();
