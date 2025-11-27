 // Basic interactivity: mobile nav, smooth offset scroll for sticky header & form validation
    (function(){
      document.getElementById('year').textContent = new Date().getFullYear();

      const menuBtn = document.getElementById('menuBtn');
      const navList = document.getElementById('navList');
      menuBtn.addEventListener('click', ()=>{
        if(navList.style.display === 'flex') navList.style.display = 'none';
        else navList.style.display = 'flex';
        navList.style.flexDirection = 'column';
      });

      // Smooth scroll with offset to account for sticky header
      document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', function(e){
          const target = document.querySelector(this.getAttribute('href'));
          if(!target) return;
          e.preventDefault();
          const headerOffset = 75 + (window.innerWidth < 880 ? 200 : 20);
          const elementPosition = target.getBoundingClientRect().top + window.pageYOffset;
          const offsetPosition = elementPosition - headerOffset;
          window.scrollTo({top: offsetPosition, behavior: 'smooth'});
          // close mobile nav if open
          if(window.innerWidth < 880) navList.style.display = 'none';
        });
      });

      // Contact form validation (simple, client-side)
      const form = document.getElementById('contactForm');
      const formError = document.getElementById('formError');
      const resetBtn = document.getElementById('resetBtn');

      function isValidEmail(e){
        // simple regex — replace with more strict if needed
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
      }

      form.addEventListener('submit', function(e){
        e.preventDefault();
        formError.style.display = 'none';
        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const message = form.message.value.trim();
        if(!name || !email || !message){
          formError.textContent = 'Please fill in all fields.';
          formError.style.display = 'block';
          return;
        }
        if(!isValidEmail(email)){
          formError.textContent = 'Please enter a valid email address.';
          formError.style.display = 'block';
          return;
        }

        // Here you would normally send the form to your backend or a service like Formspree, Netlify Forms, etc.
        // For now we show a success state and reset the form.
        formError.style.color = 'var(--accent)';
        formError.textContent = 'Thanks — message simulated as sent!';
        formError.style.display = 'block';
        setTimeout(()=>{
          form.reset();
          formError.style.display = 'none';
          formError.style.color = '#ffb4b4';
        },2000);
      });

      resetBtn.addEventListener('click', ()=>{
        form.reset();
        formError.style.display = 'none';
      });

      // small accessibility: focus visible outline
      document.addEventListener('keyup', (e)=>{
        if(e.key === 'Tab') document.body.classList.add('show-focus');
      });
    })();