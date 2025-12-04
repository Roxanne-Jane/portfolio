document.addEventListener('DOMContentLoaded', () => {
  // Smooth scroll
  document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Hamburger menu toggle
const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('.navbar');

if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
        nav.classList.toggle('open');
    });
}


  // Highlight active section
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('nav a');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => { if(scrollY >= sec.offsetTop-200) current = sec.getAttribute('id'); });
    navLinks.forEach(a => { a.classList.remove('active'); if(a.getAttribute('href')===`#${current}`) a.classList.add('active'); });
  });

  // Fade-in / slide-up
  const faders = document.querySelectorAll('section, .service, #about img');
  const appearOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
  const appearOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => { 
      if(!entry.isIntersecting) return; 
      entry.target.classList.add('appear'); 
      observer.unobserve(entry.target); 
    });
  }, appearOptions);
  faders.forEach(fader => { 
    fader.classList.add('fade-section'); 
    appearOnScroll.observe(fader); 
  });

  // Loader hide
  const loader = document.querySelector('.loader');
  if(loader) loader.style.display='none';

  // Dark mode toggle
  const toggleBtn = document.querySelector('.theme-toggle');
  if(toggleBtn){ 
    toggleBtn.addEventListener('click', () => { 
      document.body.classList.toggle('dark-mode'); 
    }); 
  }

  // Typewriter effect
  function typeWriter(el,text,speed=100){ 
    let i=0; 
    function type(){ 
      if(i<text.length){
        el.innerHTML+=text.charAt(i);
        i++;
        setTimeout(type,speed);
      } 
    } 
    type();
  }
  const typeEl = document.querySelector('#home h1'); 
  if(typeEl){ 
    typeEl.innerHTML=''; 
    typeWriter(typeEl,'Welcome to My Creative Portfolio'); 
  }

  // Navbar color change
  window.addEventListener('scroll',()=>{
    const header=document.querySelector('header'); 
    if(window.scrollY>50){ 
      header.style.background='rgba(5,4,10,0.95)'; 
    }else{ 
      header.style.background='rgba(5,4,10,0.85)'; 
    } 
  });

  // ----------------------------
  // CONTACT FORM USING EMAILJS
  // ----------------------------
  const contactForm = document.getElementById('contact-form');
  if(contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();

      // Replace 'service_wo03204' and 'template_example' with your actual IDs
      emailjs.sendForm('service_wo03204', 'template_og66cbg', this, 'RlCX3f5VbM22C9wB7')
      .then(() => {
        alert('Message sent successfully!');
        contactForm.reset();
      }, (error) => {
        alert('Oops! Something went wrong: ' + JSON.stringify(error));
      });
    });
  }
});
