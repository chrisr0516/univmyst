(function(){
  var root=document.documentElement;
  function set(l){root.setAttribute('data-lang',l);root.lang=l;
    document.querySelectorAll('.lang button').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-set')===l);});}
  set(location.hash==='#es'?'es':'en');
  document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',function(){set(b.getAttribute('data-set'));});});
})();
