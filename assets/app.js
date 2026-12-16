
(function(){
  /* 三字心法 tab */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab-btn'));
  var panels = {
    yu: document.getElementById('panel-yu'),
    shan: document.getElementById('panel-shan'),
    dao: document.getElementById('panel-dao')
  };
  function selectTab(key){
    tabs.forEach(function(btn){
      var on = btn.getAttribute('data-tab') === key;
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    Object.keys(panels).forEach(function(k){
      if(!panels[k]) return;
      if(k === key){ panels[k].removeAttribute('hidden'); }
      else { panels[k].setAttribute('hidden',''); }
    });
  }
  tabs.forEach(function(btn){
    btn.setAttribute('aria-pressed', btn.getAttribute('aria-selected') === 'true' ? 'true' : 'false');
    btn.addEventListener('click', function(){ selectTab(btn.getAttribute('data-tab')); });
  });

  /* 慢养清单 */
  var chks = Array.prototype.slice.call(document.querySelectorAll('[data-chk]'));
  var count = document.getElementById('chkCount');
  var meter = document.getElementById('chkMeter');
  var hint = document.getElementById('chkHint');
  var hints = [
    '先挑一件最不费力的，做起来就好。',
    '已经开了一个好头，别急着加码。',
    '三件了，今天的节奏稳住了。',
    '过半了，身体正在慢慢记下这份规律。',
    '只差一两件，今天过得很妥帖。',
    '就剩最后一件，收个尾。',
    '六件都做到了——今天很从容，明天也这样就好。'
  ];
  function renderChk(){
    var n = 0;
    chks.forEach(function(c){ if(c.checked) n++; });
    if(count) count.textContent = n + ' / ' + chks.length;
    if(meter) meter.style.width = (chks.length ? (n / chks.length) * 100 : 0) + '%';
    if(hint) hint.textContent = hints[Math.min(n, hints.length - 1)];
  }
  chks.forEach(function(c){ c.addEventListener('change', renderChk); });
  renderChk();

})();
