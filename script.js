(() => {
  const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
  const header=$('.site-header'),nav=$('.main-nav'),links=$$('.nav-link'),glider=$('.nav-glider'),cursorGlass=$('.nav-cursor-glass'),toggle=$('.menu-toggle');
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const WA='2348037173866';
  // Short branded intro; the page itself loads underneath without waiting on animation.
  const intro=$('#brand-intro');
  let introClosed=false;
  const closeIntro=()=>{if(introClosed)return;introClosed=true;intro?.classList.add('done');document.body.classList.remove('loading');window.setTimeout(()=>intro?.remove(),650)};
  if(intro){
    const safetyTimer=window.setTimeout(closeIntro,2400);
    window.addEventListener('load',()=>window.setTimeout(()=>{window.clearTimeout(safetyTimer);closeIntro()},450),{once:true});
    if(reduce)closeIntro();
  }
  const moveGlass=link=>{if(!link||innerWidth<=760)return;const nr=nav.getBoundingClientRect(),lr=link.getBoundingClientRect();const x=lr.left-nr.left;glider.style.width=lr.width+'px';glider.style.transform='translateX('+x+'px)';if(cursorGlass){cursorGlass.style.width=lr.width+'px';cursorGlass.style.transform='translateX('+x+'px)'}};
  links.forEach(a=>{a.addEventListener('mouseenter',()=>moveGlass(a));a.addEventListener('focus',()=>moveGlass(a));a.addEventListener('click',()=>{links.forEach(x=>x.classList.toggle('active',x===a));nav.classList.remove('open');toggle?.setAttribute('aria-expanded','false')})});
  nav?.addEventListener('mouseleave',()=>moveGlass($('.nav-link.active')));
  window.addEventListener('resize',()=>moveGlass($('.nav-link.active')));
  const sections=$$('main section[id]');
  const scrollUpdate=()=>{header?.classList.toggle('scrolled',scrollY>35);let current='home';sections.forEach(s=>{if(scrollY>=s.offsetTop-180)current=s.id});links.forEach(a=>{const active=a.getAttribute('href')==='#'+current;a.classList.toggle('active',active);if(active)moveGlass(a)})};
  addEventListener('scroll',scrollUpdate,{passive:true});scrollUpdate();addEventListener('load',()=>moveGlass($('.nav-link.active')));
  toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
  const reveals=$$('.reveal');
  if('IntersectionObserver'in window&&!reduce){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.12});reveals.forEach(el=>io.observe(el))}else reveals.forEach(el=>el.classList.add('visible'));
  $('#year').textContent=new Date().getFullYear();
  

  // Filterable catalogue
  $$('.filter-chip').forEach(btn=>btn.addEventListener('click',()=>{$$('.filter-chip').forEach(b=>b.classList.toggle('active',b===btn));$$('.product-card').forEach(card=>{const show=btn.dataset.filter==='all'||card.dataset.category===btn.dataset.filter;card.classList.toggle('is-hidden',!show)})}));

  // Enquiry bag: no invented prices; final quote is confirmed by the bakery.
  const bag=new Map(),drawer=$('#cart-drawer'),backdrop=$('.cart-backdrop');
  const openBag=()=>{drawer.classList.add('open');drawer.setAttribute('aria-hidden','false');backdrop.classList.add('show')};
  const closeBag=()=>{drawer.classList.remove('open');drawer.setAttribute('aria-hidden','true');backdrop.classList.remove('show')};
  const renderBag=()=>{const items=$('.cart-items');items.innerHTML='';let count=0;bag.forEach((qty,name)=>{count+=qty;const row=document.createElement('div');row.className='cart-row';const info=document.createElement('div');const title=document.createElement('strong');title.textContent=name;const note=document.createElement('small');note.textContent='Price to be confirmed';info.append(title,note);const controls=document.createElement('div');controls.className='quantity-controls';const minus=document.createElement('button');minus.type='button';minus.textContent='−';minus.setAttribute('aria-label','Remove one '+name);minus.addEventListener('click',()=>{const n=(bag.get(name)||0)-1;if(n<=0)bag.delete(name);else bag.set(name,n);renderBag()});const number=document.createElement('span');number.textContent=qty;const plus=document.createElement('button');plus.type='button';plus.textContent='+';plus.setAttribute('aria-label','Add one '+name);plus.addEventListener('click',()=>{bag.set(name,(bag.get(name)||0)+1);renderBag()});controls.append(minus,number,plus);row.append(info,controls);items.append(row)});if(!count){const empty=document.createElement('p');empty.className='cart-empty';empty.textContent='Your bag is waiting for something lovely.';items.append(empty)}$$('.cart-count').forEach(x=>x.textContent=count);$('.cart-whatsapp').disabled=!count};
  $$('.add-cart').forEach(btn=>btn.addEventListener('click',()=>{const name=btn.dataset.product;bag.set(name,(bag.get(name)||0)+1);renderBag();openBag()}));
  $('.cart-trigger')?.addEventListener('click',openBag);$('.cart-close')?.addEventListener('click',closeBag);backdrop?.addEventListener('click',closeBag);
  $('.cart-whatsapp')?.addEventListener('click',()=>{const lines=[...bag].map(([name,qty])=>qty+' × '+name);const message='Hello BIG TREAT PLC, I would like to enquire about these items:\n'+lines.join('\n')+'\nPlease confirm availability and prices.';window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(message),'_blank','noopener')});
  addEventListener('keydown',e=>{if(e.key==='Escape'){closeBag();closeLightbox()}});

  // WhatsApp custom cake request
  $('#cake-form')?.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(e.currentTarget);const message=['Hello BIG TREAT PLC, I would like to request a custom cake.','Name: '+data.get('customer'),'Phone: '+data.get('phone'),'Occasion: '+data.get('occasion'),'Preferred date: '+data.get('date'),'Size/servings: '+(data.get('size')||'Not specified'),'Design/flavour notes: '+(data.get('notes')||'Not specified')].join('\n');window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(message),'_blank','noopener')});

  // Accessible gallery and product lightbox
  const lightbox=$('.lightbox'),lightboxImg=$('.lightbox img');
  function closeLightbox(){lightbox?.classList.remove('open');if(lightboxImg)lightboxImg.src=''}
  $$('.lightbox-trigger,.gallery-item').forEach(el=>el.addEventListener('click',()=>{const img=$('img',el);if(!img)return;lightboxImg.src=img.currentSrc||img.src;lightboxImg.alt=img.alt;lightbox.classList.add('open')}));
  $('.lightbox-close')?.addEventListener('click',closeLightbox);lightbox?.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox()});
})();