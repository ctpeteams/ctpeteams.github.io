/* ===== Free CTPETEAMS Wallpapers — dissolving crossfade rotator, right column =====
   Cycles through the free phone wallpapers every 5 seconds, in order.
   The active slide dissolves in over the previous one (CSS opacity transition,
   1s) — smooth and liquid, not a snap. Only the visible slide is clickable;
   tapping it downloads that wallpaper straight to the phone (same-origin link
   with the download attribute). Pauses when the tab is hidden; respects
   reduced-motion. */
(function(){
  var slides = document.querySelectorAll('.wp-stage .wp-slide');
  var label = document.getElementById('wallpapers-rotator-label');
  if(!slides.length) return;
  var idx = -1, timer = null, reduceMotion = false, pending = -1;
  try{ reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches; }catch(e){}
  function nameOf(slide){
    var img = slide.querySelector('img');
    return img ? img.alt : '';
  }
  function loadWpImg(slide){
    /* Mobile delivery: non-active wallpaper slides carry data-src/data-srcset
       (+ <source data-srcset>) and fetch nothing until shown. */
    var img = slide.querySelector('img');
    if(!img || !img.hasAttribute('data-src')) return;
    var pic = img.parentNode;
    var source = pic ? pic.querySelector('source') : null;
    if(source && source.hasAttribute('data-srcset')) source.setAttribute('srcset', source.getAttribute('data-srcset'));
    img.setAttribute('srcset', img.getAttribute('data-srcset'));
    img.setAttribute('src', img.getAttribute('data-src'));
    img.removeAttribute('data-src');
    img.removeAttribute('data-srcset');
    if(source) source.removeAttribute('data-srcset');
  }
  function show(i){
    /* A slide only becomes visible once its image has actually arrived —
       never a broken icon or a black stage on slow data. While one slide
       is still loading, further ticks keep returning here instead of
       queuing up. A broken file is skipped, not shown. */
    if(i === idx || i === pending) return;
    var target = slides[i];
    var img = target.querySelector('img');
    function activate(){
      pending = -1;
      if(idx >= 0) slides[idx].classList.remove('is-active');
      idx = i;
      target.classList.add('is-active');
      if(label){ label.textContent = nameOf(target); }
      /* Preload the following slide during this 5s window, so its turn
         is never a black wait on slow data. */
      loadWpImg(slides[(i + 1) % slides.length]);
    }
    if(!img){ activate(); return; }
    if(img.hasAttribute('data-src')){
      pending = i;
      var settled = false;
      var done = function(ok){
        if(settled || pending !== i) return;
        settled = true;
        if(ok){ activate(); }
        else { pending = -1; var n = (i + 1) % slides.length; if(n !== idx) show(n); }
      };
      img.addEventListener('load', function(){ done(true); }, { once: true });
      img.addEventListener('error', function(){ done(false); }, { once: true });
      loadWpImg(target);
      if(img.complete){ done(img.naturalWidth > 0); }
    } else if(img.complete && img.naturalWidth === 0){
      /* Eager slide (slide 0) that failed to load: skip it, never show it. */
      var n2 = (i + 1) % slides.length;
      if(n2 !== idx) show(n2);
    } else {
      activate();
    }
  }
  function next(){ show((idx + 1) % slides.length); }
  function stop(){ if(timer){ clearInterval(timer); timer = null; } }
  function start(){
    stop();
    if(reduceMotion) return;
    timer = setInterval(next, 5000);
  }
  document.addEventListener('visibilitychange', function(){ if(document.hidden){ stop(); } else { start(); } });
  /* Ensure exactly one slide is active on load (the first, per the HTML). */
  slides.forEach(function(s){ s.classList.remove('is-active'); });
  show(0);
  start();
})();
