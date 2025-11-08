document.addEventListener('DOMContentLoaded', function(){
  function reveal(){ document.querySelectorAll('.fade-up').forEach(function(el){
    var rect = el.getBoundingClientRect();
    if(rect.top < (window.innerHeight || document.documentElement.clientHeight) - 60){
      el.classList.add('visible');
    }
  }); }
  reveal(); window.addEventListener('scroll', reveal);

  document.querySelectorAll('.gallery-item').forEach(function(img){
    img.addEventListener('click', function(){
      var src = img.getAttribute('data-src') || img.src;
      var modalImg = document.getElementById('galleryModalImg');
      if(modalImg) modalImg.src = src;
      var modalEl = document.getElementById('galleryModal');
      if(modalEl) new bootstrap.Modal(modalEl).show();
    });
  });

  var form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', function(e){
      if(!form.checkValidity()){
        e.preventDefault(); e.stopPropagation();
        form.classList.add('was-validated');
        if(window.jQuery){
          var $first = $(form).find(':invalid').first();
          $first.focus();
          $first.closest('.mb-3')
          .animate({left:-6},50)
          .animate({left:6},50)
          .animate({left:0},50);
        }
      } else {
        e.preventDefault();
        var btn = form.querySelector('button[type=submit]'); 
        btn.disabled=true; btn.innerText='Sending...';
        setTimeout(function(){ 
          btn.disabled=false; btn.innerText='Send'; 
          form.reset(); alert('Thanks'); }, 900);
      }
    });
  }

  if(window.jQuery)
    { $(function(){ $('body').hide().fadeIn(300); 
}); }
});
