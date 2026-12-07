
(function(){
  var rot=document.getElementById('promoRotator');
  if(!rot) return;
  var main=rot.closest('main');
  var slides=Array.prototype.slice.call(rot.querySelectorAll('.promo-slide'));
  if(slides.length<2) return;
  var order=slides.map(function(_,i){return i});
  for(var i=order.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=order[i];order[i]=order[j];order[j]=t;}
  var cur=0, timer=null;
  function show(n){slides[order[cur]].classList.remove('is-active');cur=(n+order.length)%order.length;slides[order[cur]].classList.add('is-active');}
  function next(){show(cur+1);}
  function prev(){show(cur-1);}
  function start(){if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; stop(); timer=setInterval(next,11000);}
  function stop(){if(timer){clearInterval(timer);timer=null;}}
  rot.querySelector('.promo-next').addEventListener('click',function(){next();start();});
  rot.querySelector('.promo-prev').addEventListener('click',function(){prev();start();});
  document.addEventListener('visibilitychange',function(){if(document.hidden){stop();}else{start();}});
  slides.forEach(function(s){
    s.addEventListener('click',function(e){
      e.preventDefault();
      var feed=document.getElementById('feed-'+s.getAttribute('data-feed'));
      if(!feed||!main) return;
      main.querySelectorAll('.vertical-feed').forEach(function(f){f.classList.remove('active');});
      feed.classList.add('active');
      main.classList.add('showing-vertical');
      feed.scrollIntoView({block:'start'});
    });
  });
  main.querySelectorAll('[data-back]').forEach(function(b){
    b.addEventListener('click',function(){
      main.classList.remove('showing-vertical');
      main.querySelectorAll('.vertical-feed').forEach(function(f){f.classList.remove('active');});
      rot.scrollIntoView({block:'start'});
    });
  });
  show(0); start();
})();
