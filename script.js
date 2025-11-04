// script.js - simple interactions: reveal overlay, add sparkles, reveal sections on scroll
document.addEventListener('DOMContentLoaded', function(){
  const btn = document.getElementById('forgiveBtn');
  const overlay = document.getElementById('overlay');
  const close = document.getElementById('closeOverlay');

  btn.addEventListener('click', function(){
    overlay.classList.add('show');
    overlay.setAttribute('aria-hidden','false');
    createSparkles(18);
  });

  close.addEventListener('click', function(){
    overlay.classList.remove('show');
    overlay.setAttribute('aria-hidden','true');
  });

  // scroll reveal for letter and images
  const observer = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.style.transform = 'translateY(0)';
        entry.target.style.opacity = '1';
      } else {
        entry.target.style.transform = 'translateY(20px)';
        entry.target.style.opacity = '0.6';
      }
    });
  }, {threshold:0.2});

  document.querySelectorAll('.letter, .gallery .photo, .photo.big').forEach(el=>{
    el.style.transition = 'transform .8s ease, opacity .8s ease';
    el.style.transform = 'translateY(20px)';
    el.style.opacity = '0.6';
    observer.observe(el);
  });

});

// Sparkles generator
function createSparkles(n){
  for(let i=0;i<n;i++){
    const s = document.createElement('div');
    s.className='sparkle';
    s.style.left = (20 + Math.random()*60) + '%';
    s.style.bottom = (10 + Math.random()*20) + '%';
    s.style.width = (6 + Math.random()*10) + 'px';
    s.style.height = s.style.width;
    s.style.animationDuration = (2 + Math.random()*3) + 's';
    document.body.appendChild(s);
    setTimeout(()=> s.remove(), 5000 + Math.random()*2000);
  }
}
