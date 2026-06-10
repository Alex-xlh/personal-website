import '../styles/main.css';

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Navigation Setup
  const navbar = document.querySelector('.navbar');
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const navItems = document.querySelectorAll('.nav-links a');

  // Mobile menu toggle
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  // Scroll effect on navbar
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      
      // Close mobile menu if open
      if (navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
      }

      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        // Offset for navbar
        const navbarHeight = navbar.offsetHeight || 80;
        const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navbarHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // Typewriter effect
  const typewriterElement = document.querySelector('.typewriter');
  if (typewriterElement) {
    const roles = ['AI 应用开发者', '研发工程师候选人', 'LLM Agent 探索者', '系统方向学习者'];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingDelay = 150;
    
    function type() {
      const currentRole = roles[roleIndex];
      
      if (isDeleting) {
        typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typingDelay = 50; // Faster deleting
      } else {
        typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typingDelay = 150; // Normal typing
      }
      
      if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        typingDelay = 1500; // Pause at end
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingDelay = 500; // Pause before new word
      }
      
      setTimeout(type, typingDelay);
    }
    
    // Start typing
    setTimeout(type, 1000);
  }

  // Intersection Observer for Scroll Animations
  const animateElements = document.querySelectorAll('.animate-on-scroll');
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };
  
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target); // Only animate once
      }
    });
  }, observerOptions);
  
  animateElements.forEach(el => {
    observer.observe(el);
  });

  // Project Filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all
      filterBtns.forEach(b => b.classList.remove('active'));
      // Add active to current
      btn.classList.add('active');
      
      const filterValue = btn.getAttribute('data-filter');
      
      projectCards.forEach(card => {
        if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.8)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300); // Wait for animation
        }
      });
    });
  });

  // Set active nav link on scroll
  const sections = document.querySelectorAll('section[id]');
  
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 100;
      const sectionId = current.getAttribute('id');
      const navLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);
      
      if (navLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navLink.classList.add('active');
        } else {
          navLink.classList.remove('active');
        }
      }
    });
  });

  // Web Pet Logic
  const webPet = document.getElementById('web-pet');
  const petBubble = document.getElementById('pet-bubble');
  const petMessages = [
    "欢迎来到陆杭的个人网站！",
    "可以先看看 AI Agent 项目。",
    "RAG 助手项目也很值得一看。",
    "系统底层项目在项目区下半部分。",
    "欢迎通过邮箱联系交流。"
  ];
  
  if (webPet) {
    let isDragging = false;
    let currentX;
    let currentY;
    let initialX;
    let initialY;
    let xOffset = 0;
    let yOffset = 0;

    const dragStart = (e) => {
      if (e.type === "touchstart") {
        initialX = e.touches[0].clientX - xOffset;
        initialY = e.touches[0].clientY - yOffset;
      } else {
        initialX = e.clientX - xOffset;
        initialY = e.clientY - yOffset;
      }
      if (e.target === webPet || webPet.contains(e.target)) {
        isDragging = true;
      }
    };

    const dragEnd = () => {
      initialX = currentX;
      initialY = currentY;
      isDragging = false;
    };

    const drag = (e) => {
      if (isDragging) {
        e.preventDefault();
        if (e.type === "touchmove") {
          currentX = e.touches[0].clientX - initialX;
          currentY = e.touches[0].clientY - initialY;
        } else {
          currentX = e.clientX - initialX;
          currentY = e.clientY - initialY;
        }

        xOffset = currentX;
        yOffset = currentY;
        setTranslate(currentX, currentY, webPet);
      }
    };

    const setTranslate = (xPos, yPos, el) => {
      el.style.transform = `translate3d(${xPos}px, ${yPos}px, 0)`;
    };

    window.addEventListener("mousedown", dragStart, false);
    window.addEventListener("mouseup", dragEnd, false);
    window.addEventListener("mousemove", drag, false);
    
    window.addEventListener("touchstart", dragStart, { passive: false });
    window.addEventListener("touchend", dragEnd, false);
    window.addEventListener("touchmove", drag, { passive: false });

    // Click interaction
    let bubbleTimeout;
    webPet.addEventListener('click', (e) => {
      // Prevent trigger if it was a drag
      if (Math.abs(xOffset - (currentX || 0)) > 5) return;
      
      const randomMsg = petMessages[Math.floor(Math.random() * petMessages.length)];
      petBubble.textContent = randomMsg;
      petBubble.classList.add('show');
      
      clearTimeout(bubbleTimeout);
      bubbleTimeout = setTimeout(() => {
        petBubble.classList.remove('show');
      }, 3000);
    });
  }

  // Music Player Logic
  const musicBtn = document.getElementById('music-toggle');
  const bgMusic = document.getElementById('bg-music');
  
  if (musicBtn && bgMusic) {
    bgMusic.volume = 0.3; // Set default volume lower

    let isMusicBusy = false;
    let playRequestId = 0;

    const syncMusicButtonState = () => {
      musicBtn.classList.toggle('playing', !bgMusic.paused && !bgMusic.ended);
      musicBtn.disabled = isMusicBusy;
    };

    bgMusic.addEventListener('play', syncMusicButtonState);
    bgMusic.addEventListener('pause', syncMusicButtonState);
    bgMusic.addEventListener('ended', syncMusicButtonState);

    musicBtn.addEventListener('click', async () => {
      if (isMusicBusy) return;

      try {
        if (bgMusic.paused || bgMusic.ended) {
          isMusicBusy = true;
          const requestId = ++playRequestId;
          syncMusicButtonState();
          await bgMusic.play();
          if (requestId !== playRequestId) return;
        } else {
          playRequestId++;
          bgMusic.pause();
        }
      } catch (err) {
        console.error('Audio playback failed:', err);
      } finally {
        isMusicBusy = false;
        syncMusicButtonState();
      }
    });
  }
});
