
(function(){
  var feed = document.getElementById('feed');
  var empty = document.getElementById('feedEmpty');

  function esc(s){
    return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

  /* --- Composer: post to the top of the wall --- */
  var ta = document.getElementById('composerText');
  var err = document.getElementById('composerErr');
  var audience = document.getElementById('composerAudience');
  var chips = { project:false, task:false, photo:false };
  function bindChip(id, key){
    var el = document.getElementById(id);
    el.addEventListener('click', function(){
      chips[key] = !chips[key];
      el.setAttribute('aria-pressed', chips[key] ? 'true' : 'false');
    });
  }
  bindChip('chipProject','project'); bindChip('chipTask','task'); bindChip('chipPhoto','photo');

  document.getElementById('postBtn').addEventListener('click', function(){
    var text = ta.value.trim();
    if(!text){ err.style.display = 'block'; ta.focus(); return; }
    err.style.display = 'none';
    var type = chips.project ? 'project' : 'team';
    var tags = [];
    if(chips.project) tags.push('Project update');
    if(chips.task) tags.push('Task');
    if(chips.photo) tags.push('Photo');
    var tagHtml = tags.length ? ' · ' + esc(tags.join(' · ')) : '';
    var article = document.createElement('article');
    article.className = 'block post';
    article.setAttribute('data-type', type);
    article.innerHTML =
      '<div class="post-head">' +
        '<img class="av av-md" src="/assets/mockups/resofactor-avatar.jpg" alt="Resofactor" width="150" height="150" />' +
        '<div class="post-who"><div class="post-name">Resofactor</div>' +
        '<div class="post-meta">Founder, CTP Space Systems · Just now · Posted to ' + esc(audience.value) + tagHtml + '</div></div>' +
        '<span class="pill pill-flow post-tag">New</span>' +
      '</div>' +
      '<div class="post-body"><p>' + esc(text).replace(/\n/g,'<br />') + '</p></div>' +
      '<div class="post-actions">' +
        '<button type="button" class="act-btn js-like" aria-pressed="false">▲ Resonate · <span class="like-count">0</span></button>' +
        '<button type="button" class="act-btn js-comment-toggle" aria-expanded="false">Comment</button>' +
        '<button type="button" class="act-btn js-share">Share · <span class="share-count">0</span></button>' +
      '</div>' +
      '<div class="post-comments"><form class="comment-form">' +
        '<img class="av av-sm" src="/assets/mockups/resofactor-avatar.jpg" alt="" width="150" height="150" />' +
        '<input type="text" placeholder="Write a comment…" aria-label="Write a comment" />' +
        '<button type="submit" class="btn btn-sm">Post</button>' +
      '</form></div>';
    feed.insertBefore(article, feed.firstChild);
    wirePost(article);
    ta.value = '';
    Object.keys(chips).forEach(function(k){ chips[k] = false; });
    ['chipProject','chipTask','chipPhoto'].forEach(function(id){ document.getElementById(id).setAttribute('aria-pressed','false'); });
    applyFilter(currentFilter);
    article.scrollIntoView({ behavior:'smooth', block:'center' });
  });

  /* --- Per-post actions: resonate, share, comments --- */
  function wirePost(article){
    var like = article.querySelector('.js-like');
    if(like){
      like.addEventListener('click', function(){
        var on = like.getAttribute('aria-pressed') === 'true';
        var count = like.querySelector('.like-count');
        count.textContent = parseInt(count.textContent,10) + (on ? -1 : 1);
        like.setAttribute('aria-pressed', on ? 'false' : 'true');
      });
    }
    var share = article.querySelector('.js-share');
    if(share){
      share.addEventListener('click', function(){
        var count = share.querySelector('.share-count');
        count.textContent = parseInt(count.textContent,10) + 1;
      });
    }
    var toggle = article.querySelector('.js-comment-toggle');
    var box = article.querySelector('.post-comments');
    if(toggle && box){
      toggle.addEventListener('click', function(){
        var open = box.classList.toggle('open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        if(open){ var inp = box.querySelector('input'); if(inp) inp.focus(); }
      });
    }
    var form = article.querySelector('.comment-form');
    if(form && box){
      form.addEventListener('submit', function(e){
        e.preventDefault();
        var inp = form.querySelector('input');
        var text = inp.value.trim();
        if(!text) return;
        var c = document.createElement('div');
        c.className = 'comment';
        c.innerHTML = '<img class="av av-sm" src="/assets/mockups/resofactor-avatar.jpg" alt="" width="150" height="150" />' +
          '<div class="cb"><b>Resofactor</b><p>' + esc(text) + '</p></div>';
        box.insertBefore(c, form);
        inp.value = '';
      });
    }
  }
  Array.prototype.forEach.call(feed.querySelectorAll('.post'), wirePost);

  /* --- Feed filters --- */
  var currentFilter = 'all';
  var tabs = document.querySelectorAll('.feed-tab');
  function applyFilter(f){
    currentFilter = f;
    var visible = 0;
    Array.prototype.forEach.call(feed.querySelectorAll('.post'), function(p){
      var show = (f === 'all' || p.getAttribute('data-type') === f);
      p.style.display = show ? '' : 'none';
      if(show) visible++;
    });
    empty.style.display = visible ? 'none' : 'block';
  }
  Array.prototype.forEach.call(tabs, function(tab){
    tab.addEventListener('click', function(){
      Array.prototype.forEach.call(tabs, function(t){ t.classList.remove('is-active'); t.setAttribute('aria-selected','false'); });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected','true');
      applyFilter(tab.getAttribute('data-filter'));
    });
  });
})();
