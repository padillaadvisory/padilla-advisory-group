
  (function(){
    var els = document.querySelectorAll('.reveal');
    if(!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches){
      els.forEach(function(e){e.classList.add('in');}); return;
    }
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
    }, {threshold:0.12});
    els.forEach(function(e){io.observe(e);});
  })();

  // Close the header menus on an outside click, a link click, or Escape
  (function(){
    var menus = document.querySelectorAll('.nav details');
    function closeAll(except){ menus.forEach(function(d){ if(d !== except) d.open = false; }); }
    document.addEventListener('click', function(e){
      var inside = e.target.closest('.nav details');
      closeAll(e.target.closest('.drop a') ? null : inside);
    });
    document.addEventListener('keydown', function(e){
      if(e.key !== 'Escape') return;
      menus.forEach(function(d){ if(d.open){ d.open = false; d.querySelector('summary').focus(); } });
    });
  })();
