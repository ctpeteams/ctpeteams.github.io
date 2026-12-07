
(function(){
  /* ===== View switching — tabs, nav, left menu and in-page buttons all drive it ===== */
  var tabs = document.querySelectorAll('.portal-tab');
  var panels = document.querySelectorAll('.portal-view');
  var menuLinks = document.querySelectorAll('#portalMenu a[data-menu-view]');
  var navLinks = document.querySelectorAll('.nav-strip a[data-nav-view]');

  function showView(name){
    Array.prototype.forEach.call(panels, function(p){
      p.classList.toggle('is-active', p.getAttribute('data-view-panel') === name);
    });
    Array.prototype.forEach.call(tabs, function(t){
      var on = t.getAttribute('data-view') === name;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    Array.prototype.forEach.call(menuLinks, function(a){
      a.classList.toggle('is-active', a.getAttribute('data-menu-view') === name);
    });
    Array.prototype.forEach.call(navLinks, function(a){
      a.classList.toggle('is-active', a.getAttribute('data-nav-view') === name);
    });
  }
  function gotoView(name, anchor){
    showView(name);
    var el = anchor ? document.getElementById(anchor) : document.getElementById('portal');
    if(el) el.scrollIntoView({ behavior:'smooth', block:'start' });
  }
  Array.prototype.forEach.call(tabs, function(t){
    t.addEventListener('click', function(){ showView(t.getAttribute('data-view')); });
  });
  Array.prototype.forEach.call(menuLinks, function(a){
    a.addEventListener('click', function(e){ e.preventDefault(); gotoView(a.getAttribute('data-menu-view')); });
  });
  Array.prototype.forEach.call(navLinks, function(a){
    a.addEventListener('click', function(e){ e.preventDefault(); gotoView(a.getAttribute('data-nav-view')); });
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-goto-view]'), function(el){
    el.addEventListener('click', function(e){
      e.preventDefault();
      gotoView(el.getAttribute('data-goto-view'));
    });
    if(el.tagName === 'TR'){
      el.addEventListener('keydown', function(e){
        if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); gotoView(el.getAttribute('data-goto-view')); }
      });
    }
  });

  /* ===== Task detail — same nine tasks as the board, tables and prototype ===== */
  var TASKS = {
    t1:{ title:'Define the project scope', desc:'What this project is, and what it is not. Alex wrote the scope that every later task hangs off.', owner:'Alex', role:'Planning', status:'Done', statusClass:'pill-done', energy:'Flowing', energyClass:'pill-flow', board:'M1 · Scope & Requirements — Done column', time:'4.0 h', flow:'Planning workstream — flowing', block:'Nothing — this task is complete. The scope is the reference for the requirements still being finalised.' },
    t2:{ title:'Build the first prototype', desc:'The first working version — enough to prove the shape of the thing before the core build started.', owner:'Sam', role:'Development', status:'Done', statusClass:'pill-done', energy:'Flowing', energyClass:'pill-flow', board:'M2 · Prototype & Core Build — Done column', time:'6.0 h', flow:'Development workstream — flowing', block:'Nothing — this task is complete, and it unblocked Develop the core features.' },
    t3:{ title:'Finalize the requirements', desc:'The requirements the build and the launch both depend on. Nearly finalised — one open pass remains, and it is the last open item in Milestone 1.', owner:'Alex', role:'Planning', status:'To do', statusClass:'pill-grey', energy:'Flowing', energyClass:'pill-flow', board:'M1 · Scope & Requirements — To do column', time:'4.5 h', flow:'Planning workstream — flowing', block:'Nothing structural — it simply needs Alex\u2019s final pass. It has already carried past the end of its time-box.' },
    t4:{ title:'Develop the core features', desc:'The core build itself. Sam is carrying it, the energy is flowing, and it is the largest single block of logged time on the project.', owner:'Sam', role:'Development', status:'In progress', statusClass:'pill-grey', energy:'Flowing', energyClass:'pill-flow', board:'M2 · Prototype & Core Build — In progress column', time:'8.0 h', flow:'Development workstream — flowing', block:'Nothing — moving. The watch item is load: Sam is carrying the whole build alone.' },
    t5:{ title:'Review the design draft', desc:'Jo\u2019s review of the current design draft (design-draft-v2.png, in Files). The approval task in Milestone 3 waits on this review landing.', owner:'Jo', role:'Design', status:'In progress', statusClass:'pill-grey', energy:'Flowing', energyClass:'pill-flow', board:'M2 · Prototype & Core Build — In progress column', time:'5.5 h', flow:'Design workstream — flowing at this task, blocked downstream', block:'Nothing at this task — but its output is what Approve the final deliverable is waiting on.' },
    t6:{ title:'Prepare the launch materials', desc:'The copy and materials for the launch (launch-materials-copy.docx, in Files). Written and ready to assemble once the launch date is locked.', owner:'Max', role:'Content', status:'To do', statusClass:'pill-grey', energy:'Flowing', energyClass:'pill-flow', board:'M3 · Launch — To do column', time:'4.0 h', flow:'Content workstream — flowing', block:'Nothing — the copy work is done in draft. Final assembly waits on the launch date from Operations.' },
    t7:{ title:'Announce the launch', desc:'The public announcement (launch-announcement-draft.docx, in Files — held). Rin has the draft; it cannot go out until the deliverable is approved and the event is scheduled.', owner:'Rin', role:'Marketing', status:'In progress', statusClass:'pill-grey', energy:'Stalled', energyClass:'pill-stalled', board:'M3 · Launch — In progress column', time:'3.5 h', flow:'Marketing workstream — stalled', block:'Stalled behind Approve the final deliverable and Schedule the launch event. The draft is ready; the launch underneath it is not.' },
    t8:{ title:'Approve the final deliverable', desc:'Jo\u2019s sign-off on the final deliverable. It waits on the design review finishing — and the launch announcement waits on this.', owner:'Jo', role:'Design', status:'Blocked', statusClass:'pill-blocked', energy:'Blocked', energyClass:'pill-blocked', board:'M3 · Launch — Blocked column', time:'4.0 h', flow:'Design workstream — blocked', block:'Blocked behind Review the design draft. Once Jo\u2019s review lands, this approval can move — it is a queue, not a refusal.' },
    t9:{ title:'Schedule the launch event', desc:'The launch event — the venue, the date, the agenda. Kit holds the operations role, but the venue is not confirmed yet.', owner:'Kit', role:'Operations', status:'Blocked', statusClass:'pill-blocked', energy:'Blocked', energyClass:'pill-blocked', board:'M3 · Launch — Blocked column', time:'5.0 h', flow:'Operations workstream — blocked', block:'The venue is not confirmed. Kit needs the venue contacts to lock the date — that is the blockage in the flow.' }
  };
  var STATUS_ORDER = ['To do','In progress','Blocked','Done'];
  var currentTask = 't9';

  var el = {
    title: document.getElementById('taskTitle'),
    desc: document.getElementById('taskDesc'),
    owner: document.getElementById('taskOwner'),
    role: document.getElementById('taskRole'),
    statusWrap: document.getElementById('taskStatusWrap'),
    energyWrap: document.getElementById('taskEnergyWrap'),
    board: document.getElementById('taskBoard'),
    time: document.getElementById('taskTime'),
    flow: document.getElementById('taskFlow'),
    block: document.getElementById('taskBlock')
  };
  function pill(cls, text){ return '<span class="pill ' + cls + '">' + text + '</span>'; }
  function openTask(id, scroll){
    var t = TASKS[id];
    if(!t) return;
    currentTask = id;
    el.title.textContent = t.title;
    el.desc.textContent = t.desc;
    el.owner.textContent = t.owner;
    el.role.textContent = t.role;
    el.statusWrap.innerHTML = pill(t.statusClass, t.status);
    el.energyWrap.innerHTML = pill(t.energyClass, t.energy);
    el.board.textContent = t.board;
    el.time.textContent = t.time;
    el.flow.textContent = t.flow;
    el.block.textContent = t.block;
    if(scroll){
      showView('tasks');
      document.getElementById('taskDetailAnchor').scrollIntoView({ behavior:'smooth', block:'start' });
    }
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-task]'), function(node){
    node.addEventListener('click', function(){ openTask(node.getAttribute('data-task'), true); });
    if(node.tagName === 'TR'){
      node.addEventListener('keydown', function(e){
        if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); openTask(node.getAttribute('data-task'), true); }
      });
    }
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-open-task]'), function(node){
    node.addEventListener('click', function(){ openTask(node.getAttribute('data-open-task'), true); });
  });
  document.getElementById('taskCycleBtn').addEventListener('click', function(){
    var t = TASKS[currentTask];
    var i = STATUS_ORDER.indexOf(t.status);
    var next = STATUS_ORDER[(i + 1) % STATUS_ORDER.length];
    t.status = next;
    t.statusClass = next === 'Done' ? 'pill-done' : (next === 'Blocked' ? 'pill-blocked' : 'pill-grey');
    el.statusWrap.innerHTML = pill(t.statusClass, t.status);
  });

  /* ===== Time logging — adds to the sheet on this page only ===== */
  var totalHours = 47.5;
  var personHours = { Resofactor:3.0, Alex:8.5, Sam:14.0, Jo:9.5, Max:4.0, Rin:3.5, Kit:5.0 };
  var personRole = { Resofactor:'Resofactor · Lead', Alex:'Alex · Planning', Sam:'Sam · Development', Jo:'Jo · Design', Max:'Max · Content', Rin:'Rin · Marketing', Kit:'Kit · Operations' };
  var form = document.getElementById('timeForm');
  var timeErr = document.getElementById('timeErr');
  form.addEventListener('submit', function(e){
    e.preventDefault();
    var person = document.getElementById('timePerson').value;
    var task = document.getElementById('timeTask').value;
    var hrs = parseFloat(document.getElementById('timeHours').value);
    if(isNaN(hrs) || hrs < 0.25 || hrs > 24){ timeErr.style.display = 'block'; return; }
    timeErr.style.display = 'none';
    var tr = document.createElement('tr');
    function cell(label, text){
      var td = document.createElement('td');
      td.setAttribute('data-l', label);
      td.textContent = text;
      return td;
    }
    tr.appendChild(cell('Person', personRole[person]));
    tr.appendChild(cell('Task', task));
    tr.appendChild(cell('Work', 'Logged just now (mock-up)'));
    tr.appendChild(cell('Hours', hrs.toFixed(1)));
    document.getElementById('timesheetBody').appendChild(tr);
    totalHours += hrs;
    personHours[person] += hrs;
    var totalText = totalHours.toFixed(1) + ' h';
    document.getElementById('timeTotal').textContent = totalHours.toFixed(1) + ' hours';
    document.getElementById('statHours').textContent = totalText;
    document.getElementById('statHoursSide').textContent = totalText;
    var hv = document.querySelector('[data-hours-for="' + person + '"]');
    if(hv) hv.textContent = personHours[person].toFixed(1) + ' h';
    tr.scrollIntoView({ behavior:'smooth', block:'center' });
  });
})();
