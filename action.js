

const SERVICE_ID = 'service_ps9kegm';
const TEMPLATE_ID = 'template_wtcus6c';
const PUBLIC_KEY = 'xeIJTa4k0-iNahBWu';
    // Initialize EmailJS
 
    emailjs.init(PUBLIC_KEY);


      //animation
        (function(){
  const role = document.getElementById('role');
  const wordNodes = Array.from(role.querySelectorAll('.word'));
  const CYCLE = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--cycle')) || 5.2;
  const SHOW_TIME = Math.max(1.6, CYCLE - 1.2);
  let active = 0;

  // Build letters
  wordNodes.forEach((wn)=>{
    const text = wn.getAttribute('data-word') || '';
    wn.innerHTML = '';
    const chars = Array.from(text);
    wn.dataset.len = chars.length;
    chars.forEach((ch,i)=>{
      const span = document.createElement('span');
      span.className = 'char';
      span.innerHTML = ch === ' ' ? '&nbsp;' : ch;
      span.style.setProperty('--i', i);
      span.style.setProperty('--len', chars.length);
      wn.appendChild(span);
    });
    wn.classList.add('inactive');
  });

  function showWord(index){
    const current = wordNodes[index];
    current.classList.remove('inactive','exit');
    current.classList.add('enter');
    wordNodes.forEach((w,i)=>{
      if(i!==index){
        w.classList.remove('enter');
        w.classList.add('inactive');
      }
    });
    setTimeout(()=>{
      current.classList.remove('enter');
      current.classList.add('exit');
      setTimeout(()=> {
        current.classList.remove('exit');
        current.classList.add('inactive');
      }, 760);
    }, SHOW_TIME*1000);
  }

  showWord(active);
  setInterval(()=>{
    active = (active+1) % wordNodes.length;
    showWord(active);
  }, CYCLE * 1000);
})();

    document.addEventListener('DOMContentLoaded', function() {
            const menuToggle = document.querySelector('.menu-toggle');
            const navMenu = document.querySelector('#header ul');
            const overlay = document.querySelector('.overlay');
            const closeBtn = document.querySelector('.close-btn');

            menuToggle.addEventListener('click', function() {
                navMenu.classList.toggle('active');
                overlay.classList.toggle('active');
                menuToggle.classList.toggle('active');
                document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : 'auto';
            });

            closeBtn.addEventListener('click', closeMenu);
            overlay.addEventListener('click', closeMenu);

            // Close menu when clicking links
            document.querySelectorAll('#header ul li a').forEach(link => {
                link.addEventListener('click', () => {
                    closeMenu();
                });
            });

            function closeMenu() {
                navMenu.classList.remove('active');
                overlay.classList.remove('active');
                menuToggle.classList.remove('active');
                document.body.style.overflow = 'auto';
            }

            // Header transparency on scroll
           
        });

        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        
        // This targets only the CTA click to #about
        if (targetId === '#sec') { 
            e.preventDefault();
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
            // You may want to add logic here to close the menu if it's open, 
            // but your existing menu closing logic should handle it.
        }
    });
});



// 🌊 Fade-in when contact card scrolls into view
window.addEventListener("scroll", function() {
  const card = document.querySelector(".contact-card");
  if (!card) return;
  const triggerBottom = window.innerHeight * 0.9;
  const cardTop = card.getBoundingClientRect().top;
  if (cardTop < triggerBottom) {
    card.classList.add("visible");
  }
});







        window.addEventListener('scroll', function()  {
    let value = this.window.scrollY;

    text.style.top = 44 + value * -0.2 + '%';
    cloud.style.left = value * 2 + 'px';

    bird1.style.top = value * 0.1 + 'px';
    bird1.style.left = value * 1 + 'px';

    bird2.style.top = value * -0.1 + 'px';
    bird2.style.left = value * -2 + 'px';

    

    sky.style.top = value * 0.25 + 'px';

    
    sun.style.top = value * 1 + 'px';



    const ctaContainer = document.getElementById('parallax-cta-container');
    if (ctaContainer) {
        // Horizontal Motion (Moves LEFT due to negative multiplier)
        ctaContainer.style.left = `calc(50% + ${value * -0.7}px)`;
        
        // Vertical Motion (Slightly down to match horizon)
        ctaContainer.style.transform = `translateX(-50%) translateY(${value *0.1}px)`;
    }
      
     fish5.style.left = (value - 750) * 1 + 'px';
     skfish.style.right = (value - 1290) * 1 +'px';
      
     
})


  
   
  

  document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', function(event) {
      event.preventDefault();

      emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, this)
        .then(function() {
          alert('✅ Message sent successfully!');
          form.reset();
        }, function(error) {
          alert('❌ Failed to send message. Please try again.');
          console.error('Error:', error);
        });
    });
  });
