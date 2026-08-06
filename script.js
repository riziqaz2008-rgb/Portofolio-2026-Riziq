gsap.registerPlugin(ScrollTrigger);

const cards = gsap.utils.toArray('.card-item');

// 1. Setup Z-Index & Titik Transformasi
cards.forEach((card, i) => {
  gsap.set(card, { 
    zIndex: i + 1,
    transformOrigin: "top center"
  });
});

// 2. Timeline GSAP (Dioptimalkan untuk Presisi)
const tl = gsap.timeline({
  scrollTrigger: {
    trigger: '#stacking-section',
    start: 'center center',
    // Jarak scroll dibuat proporsional dengan tinggi layar dan jumlah kartu
    end: () => `+=${window.innerHeight * cards.length}`, 
    scrub: 0.2, // Dibuat sangat kecil agar lengket dengan jari/mouse, bikin snap lebih akurat
    pin: true,
    anticipatePin: 1,
    invalidateOnRefresh: true,
    // --- FITUR SNAP MATEMATIS (Sangat Presisi) ---
    snap: {
      // Membagi titik henti secara sempurna. Misal 3 kartu: titiknya di 0, 0.5, dan 1
      snapTo: 1 / (cards.length - 1), 
      duration: { min: 0.2, max: 0.4 }, // Dibuat lebih cepat agar terasa tegas
      delay: 0.05, // Jeda ngerem diperpendek
      ease: "power2.inOut" // Transisi ngerem yang lebih natural
    }
  }
});

// 3. Eksekusi Animasi
cards.forEach((card, i) => {
  if (i === 0) return;

  // Animasi A: Kartu sebelumnya mengecil
  tl.to(cards[i - 1], {
    scale: 0.9, // Diperkecil jadi 0.9 agar efek tumpuknya lebih tegas
    opacity: 0.4, // Dibuat lebih gelap agar fokus langsung ke kartu baru
    duration: 1,
    ease: "none"
  }, `stack-${i}`); // Label tetap dipakai HANYA untuk mensinkronkan Animasi A & B

  // Animasi B: Kartu baru naik
  tl.fromTo(card, 
    { 
      y: () => window.innerHeight, // Dijamin muncul dari luar batas bawah layar
      opacity: 1 // Bayangan ditebalkan agar efek 3D lebih pop-up
    },
    { 
      y: 0, 
      duration: 1, 
      ease: "none" 
    }, 
    `stack-${i}`
  );
});

gsap.registerPlugin(ScrollTrigger);

let mm = gsap.matchMedia();

mm.add("(min-width: 768px)", () => {
    gsap.fromTo("#video-wrapper", 
        {
            width: "40dvw",
            maxHeight: "50vh",
            borderRadius: "2rem"
        },
        {
            width: "75dvw",
            maxHeight: "70vh",
            borderRadius: "1rem",
            ease: "power1.inOut",
            scrollTrigger: {
                trigger: "#video-container",
                start: "center center",
                end: "+=1000",
                scrub: 1,
                pin: true,
                anticipatePin: 1,
                invalidateOnRefresh: true
            }
        }
    );
});

mm.add("(max-width: 767px)", () => {
    gsap.fromTo("#video-wrapper", 
        {
            width: "80dvw",
            borderRadius: "1.5rem"
        },
        {
            width: "95dvw",
            borderRadius: "0.5rem",
            ease: "power1.inOut",
            scrollTrigger: {
                trigger: "#video-container",
                start: "center center",
                end: "+=800",
                scrub: 1,
                pin: true,
                anticipatePin: 1,
                invalidateOnRefresh: true
            }
        }
    );
});

document.addEventListener("DOMContentLoaded", () => {
    const drawer = document.getElementById("drawer");
    const menuBtn = document.getElementById("menuBtn");
    const menuIcon = document.getElementById("menuIcon");
    const drawerItems = document.querySelectorAll(".drawer-item");

    if (drawer && menuBtn) {
        const toggleDrawer = () => {
            const isOpen = !drawer.classList.contains("translate-y-full");

            if (isOpen) {
                drawer.classList.add("translate-y-full");
                if (menuIcon) {
                    menuIcon.classList.remove("bx-x");
                    menuIcon.classList.add("bxs-menu");
                }
                drawerItems.forEach((item) => {
                    item.classList.add("opacity-0", "-translate-x-10", "scale-95");
                    item.classList.remove("opacity-100", "translate-x-0", "scale-100");
                });
            } else {
                drawer.classList.remove("translate-y-full");
                if (menuIcon) {
                    menuIcon.classList.remove("bxs-menu");
                    menuIcon.classList.add("bx-x");
                }
                drawerItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.classList.remove("opacity-0", "-translate-x-10", "scale-95");
                        item.classList.add("opacity-100", "translate-x-0", "scale-100");
                    }, index * 60);
                });
            }
        };

        menuBtn.addEventListener("click", toggleDrawer);

        drawerItems.forEach((item) => {
            if (item.tagName === "A") {
                item.addEventListener("click", () => {
                    drawer.classList.add("translate-y-full");
                    if (menuIcon) {
                        menuIcon.classList.remove("bx-x");
                        menuIcon.classList.add("bxs-menu");
                    }
                    drawerItems.forEach((el) => {
                        el.classList.add("opacity-0", "-translate-x-10", "scale-95");
                        el.classList.remove("opacity-100", "translate-x-0", "scale-100");
                    });
                });
            }
        });
    }

    const containerHover = document.getElementById('hover-container');
    const cursorImg = document.getElementById('cursor-image');

    if (containerHover && cursorImg) {
        containerHover.addEventListener('mousemove', (e) => {
            cursorImg.style.left = `${e.clientX}px`;
            cursorImg.style.top = `${e.clientY}px`;
        });
        containerHover.addEventListener('mouseenter', () => {
            cursorImg.style.opacity = '1';
        });
        containerHover.addEventListener('mouseleave', () => {
            cursorImg.style.opacity = '0';
        });
    }

    const scrambleEl = document.getElementById('scramble-text');
    if (scrambleEl) {
        const originalText = scrambleEl.innerText;
        const techChars = '0123456789<>[]{}/*-+~#&@!=%?$|_\\^';

        function coolScramble(element, finalString, speed = 25) {
            let iteration = 0;
            clearInterval(element.interval);
            
            element.interval = setInterval(() => {
                element.innerText = finalString
                    .split('')
                    .map((letter, index) => {
                        if (letter === ' ') return ' ';
                        if (index < Math.floor(iteration)) return finalString[index];
                        return techChars[Math.floor(Math.random() * techChars.length)];
                    })
                    .join('');
                
                if (iteration >= finalString.length) {
                    clearInterval(element.interval);
                    element.innerText = finalString; 
                }
                iteration += 0.4;
            }, speed);
        }

        coolScramble(scrambleEl, originalText);
        scrambleEl.addEventListener('mouseenter', () => {
            coolScramble(scrambleEl, originalText);
        });
    }

    const icon1 = document.getElementById("icon1");
    const icon2 = document.getElementById("icon2");
    let start = null;

    if (icon1 && icon2) {
        function animate(timestamp) {
            if (!start) start = timestamp;
            const time = (timestamp - start) / 1000;
            const progress = (time % 2) / 2;
            let y1 = 0;
            let y2 = 0;

            if (progress < 0.5) {
                y1 = Math.sin(progress * Math.PI * 2) * -12;
            } else {
                y2 = Math.sin((progress - 0.5) * Math.PI * 2) * -12;
            }

            icon1.style.transform = `translateY(${y1}px)`;
            icon2.style.transform = `translateY(${y2}px)`;
            requestAnimationFrame(animate);
        }
        requestAnimationFrame(animate);
    }

    const splashScreen = document.getElementById('splash-screen');
    const greetingElement = document.getElementById('greeting-text');

    if (splashScreen && greetingElement) {
        const greetings = [
            { text: "Hello", emoji: "👋", color: "text-blue-500" },     
            { text: "Halo", emoji: "✨", color: "text-red-500" },      
            { text: "こんにちは <span class='text-2xl md:text-3xl opacity-75 font-semibold ml-1'>(Konnichiwa)</span>", emoji: "🌸", color: "text-pink-500" }, 
            { text: "你好 <span class='text-2xl md:text-3xl opacity-75 font-semibold ml-1'>(Ni Hao)</span>", emoji: "🏮", color: "text-orange-500" }, 
            { text: "Bonjour", emoji: "🥐", color: "text-cyan-500" },    
            { text: "안녕하세요 <span class='text-2xl md:text-3xl opacity-75 font-semibold ml-1'>(Annyeonghaseyo)</span>", emoji: "🫰", color: "text-purple-500" }, 
            { text: "Ciao", emoji: "🍕", color: "text-green-500" }        
        ];
        const baseTextClasses = "text-4xl md:text-6xl font-extrabold flex flex-wrap items-center justify-center text-center gap-2 md:gap-4 transition-all duration-300 ease-in-out";
        let currentIdx = 0;

        function showNextGreeting() {
            if (currentIdx >= greetings.length) {
                setTimeout(() => {
                    sessionStorage.setItem('splashPlayed', 'true');
                    splashScreen.classList.add('opacity-0', 'pointer-events-none', '-translate-y-5');
                    document.body.classList.remove('overflow-hidden');
                    setTimeout(() => splashScreen.remove(), 800); 
                }, 300);
                return;
            }

            const current = greetings[currentIdx];
            greetingElement.innerHTML = `${current.text} <span>${current.emoji}</span>`;
            greetingElement.className = `${baseTextClasses} ${current.color} opacity-100 translate-y-0`;

            setTimeout(() => {
                greetingElement.className = `${baseTextClasses} ${current.color} opacity-0 translate-y-4`;
                currentIdx++;
                setTimeout(showNextGreeting, 300); 
            }, 600);
        }

        if (sessionStorage.getItem('splashPlayed')) {
            splashScreen.remove();
            document.body.classList.remove('overflow-hidden');
        } else {
            setTimeout(showNextGreeting, 200);
        }
    }

    const spotlightArea = document.getElementById('home');
    const cellsContainer = document.getElementById('hero-grid-cells');
    
    if (spotlightArea && cellsContainer) {
        function buildGrid() {
            const cellSize = 44; 
            const cols = Math.ceil(spotlightArea.offsetWidth / cellSize) + 1;
            const rows = Math.ceil(spotlightArea.offsetHeight / cellSize) + 1;
            const total = cols * rows;
        
            cellsContainer.innerHTML = '';
            const fragment = document.createDocumentFragment();
            
            for (let i = 0; i < total; i++) {
                const cell = document.createElement('div');
                cell.className = 'w-11 h-11 border-r border-b border-gray-100 bg-transparent transition-colors duration-[800ms] ease-out hover:bg-blue-600 hover:duration-0';
                fragment.appendChild(cell);
            }
            cellsContainer.appendChild(fragment);
        }
        buildGrid();
        window.addEventListener('resize', buildGrid);
    }

    const tabContainer = document.getElementById("tab-bahasa");
    if (tabContainer) {
        const items = tabContainer.querySelectorAll(".group");
        let activeTabIndex = 0;
        let autoScrollInterval;

        function scrollToNextItem() {
            if (window.innerWidth >= 768) return;
            activeTabIndex++;
            if (activeTabIndex >= items.length) activeTabIndex = 0;

            const targetItem = items[activeTabIndex];
            const scrollPos = targetItem.offsetLeft - (tabContainer.clientWidth / 2) + (targetItem.clientWidth / 2);
            
            tabContainer.scrollTo({
                left: scrollPos,
                behavior: "smooth"
            });
        }

        function startAutoScroll() {
            autoScrollInterval = setInterval(scrollToNextItem, 3000);
        }

        function stopAutoScroll() {
            clearInterval(autoScrollInterval);
        }

        startAutoScroll();
        tabContainer.addEventListener("touchstart", stopAutoScroll);
        tabContainer.addEventListener("touchend", () => {
            setTimeout(startAutoScroll, 1000); 
        });
        window.addEventListener("resize", () => {
            stopAutoScroll();
            if (window.innerWidth < 768) {
                startAutoScroll();
            }
        });
    }

    const ghostCard = document.getElementById('ghost-card');
    const ghostEyes = document.getElementById('ghost-eyes');

    if (ghostCard && ghostEyes) {
        document.addEventListener('mousemove', (e) => {
            const rect = ghostCard.getBoundingClientRect();
            const ghostX = rect.left + rect.width / 2;
            const ghostY = rect.top + rect.height / 2;

            const deltaX = e.clientX - ghostX;
            const deltaY = e.clientY - ghostY;

            const isLeft = deltaX < 0;
            const scaleX = isLeft ? -1 : 1;

            const maxTilt = 20; 
            const normX = Math.max(-1, Math.min(1, deltaX / (window.innerWidth / 2)));
            const normY = Math.max(-1, Math.min(1, deltaY / (window.innerHeight / 2)));

            const rotateY = normX * maxTilt;
            const rotateX = -normY * maxTilt;

            ghostCard.style.transform = `scaleX(${scaleX}) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

            const maxEyeOffset = 18; 
            let eyeX = normX * maxEyeOffset;
            let eyeY = normY * maxEyeOffset;

            if (isLeft) {
                eyeX = -eyeX;
            }

            ghostEyes.style.transform = `translate(${eyeX}px, ${eyeY}px)`;
        });
    }
});

          document.addEventListener("DOMContentLoaded", () => {
      
  // 1. SPLASH SCREEN & GREETING
  const splash = document.getElementById('splash-screen');
  const greeting = document.getElementById('greeting-text');

  setTimeout(() => {
    if (greeting) greeting.classList.remove('opacity-0', 'translate-y-4');
  }, 100);

  setTimeout(() => {
    if (splash) {
      splash.style.opacity = '0';
      setTimeout(() => { splash.style.display = 'none'; }, 800);
    }
  }, 1200);

  // 2. HERO GRID HOVER EFFECT
  const spotlightArea = document.getElementById('home');
  const cellsContainer = document.getElementById('hero-grid-cells');
 
  function buildGrid() {
    if (!spotlightArea || !cellsContainer) return;

    const cellSize = 44; 
    const cols = Math.ceil(spotlightArea.offsetWidth / cellSize) + 1;
    const rows = Math.ceil(spotlightArea.offsetHeight / cellSize) + 1;
    const total = cols * rows;
 
    cellsContainer.innerHTML = '';
    const fragment = document.createDocumentFragment();
    
    for (let i = 0; i < total; i++) {
      const cell = document.createElement('div');
      cell.className = 'w-11 h-11 border-r border-b border-gray-100 dark:border-slate-900 bg-transparent transition-colors duration-[800ms] ease-out hover:bg-blue-600 hover:duration-0';
      fragment.appendChild(cell);
    }
    cellsContainer.appendChild(fragment);
  }
 
  buildGrid();
  window.addEventListener('resize', buildGrid);

  // 3. DARK MODE TOGGLE & LOCALSTORAGE
  const darkBtn = document.getElementById('darkBtn');
  const darkIcon = document.getElementById('darkIcon');
  const htmlElement = document.documentElement;

  // Cek state dari localStorage atau sistem saat halaman pertama kali dimuat
  const currentTheme = localStorage.getItem('theme');
  if (currentTheme === 'dark' || (!currentTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      htmlElement.classList.add('dark');
      if (darkIcon) {
          darkIcon.classList.remove('bx-moon-stars', 'bx-moon');
          darkIcon.classList.add('bx-sun');
      }
  }

  // Event listener untuk tombol toggle
  if (darkBtn) {
      darkBtn.addEventListener('click', () => {
          htmlElement.classList.toggle('dark');
          
          // Tambahkan efek putar kecil saat diklik
          if (darkIcon) {
              darkIcon.style.transform = 'rotate(360deg)';
              setTimeout(() => {
                  darkIcon.style.transform = 'rotate(0deg)';
              }, 300);
          }
          
          if (htmlElement.classList.contains('dark')) {
              localStorage.setItem('theme', 'dark');
              if (darkIcon) {
                  darkIcon.classList.remove('bx-moon-stars', 'bx-moon');
                  darkIcon.classList.add('bx-sun');
              }
          } else {
              localStorage.setItem('theme', 'light');
              if (darkIcon) {
                  darkIcon.classList.remove('bx-sun');
                  darkIcon.classList.add('bx-moon-stars');
              }
          }
      });
  }

});

// 1. FUNGSI TAB (Wajib di luar DOMContentLoaded)
  function openTab(tabId, element) {
    // Sembunyikan semua tab
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach((content) => {
      content.classList.add('!hidden');
    });

    // Tampilkan tab yang dipilih
    const selectedTab = document.getElementById(tabId);
    if (selectedTab) {
      selectedTab.classList.remove('!hidden');
    }

    // Reset tombol tab
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach((btn) => {
      btn.classList.remove('bg-primary', 'text-white');
      btn.classList.add('bg-gray-200', 'dark:bg-neutral-950', 'text-gray-700');
    });

    // Aktifkan tombol yang diklik
    element.classList.remove('bg-gray-200', 'dark:bg-neutral-950', 'text-gray-700');
    element.classList.add('bg-primary', 'text-white');
  }

  // 2. LOGIKA UTAMA SISA SCRIPT KAMU
  document.addEventListener("DOMContentLoaded", () => {
    // Splash screen, Grid hover, Dark mode, Drawer menu tetapkan di sini seperti sebelumnya...
  });

  document.addEventListener("DOMContentLoaded", () => {
  // 1. Ambil semua tombol yang berfungsi sebagai pemicu accordion
  const accordionButtons = document.querySelectorAll('[data-accordion-target]');

  accordionButtons.forEach(button => {
    button.addEventListener('click', () => {
      // 2. Dapatkan elemen konten yang akan dibuka/ditutup
      const targetId = button.getAttribute('data-accordion-target');
      const targetBody = document.querySelector(targetId);
      
      // 3. Cek apakah statusnya sedang terbuka atau tertutup
      const isExpanded = button.getAttribute('aria-expanded') === 'true';
      
      // 4. Dapatkan ikon panah (chevron) untuk dianimasikan
      const icon = button.querySelector('[data-accordion-icon]');
      
      // Tambahkan efek transisi pada ikon agar rotasinya halus
      if (icon) {
        icon.style.transition = 'transform 0.3s ease';
      }

      if (isExpanded) {
        // --- JIKA SEDANG TERBUKA, MAKA TUTUP ---
        button.setAttribute('aria-expanded', 'false');
        targetBody.classList.add('hidden');
        if (icon) icon.style.transform = 'rotate(0deg)';
      } else {
        // --- JIKA SEDANG TERTUTUP, MAKA BUKA ---
        
        // Opsional: Jika kamu ingin accordion lain tertutup otomatis saat satu dibuka (Mode Solo)
        // Hapus tanda komentar (//) pada blok kode di bawah ini:
        
        /*
        document.querySelectorAll('[data-accordion-target]').forEach(otherBtn => {
           otherBtn.setAttribute('aria-expanded', 'false');
           const otherBody = document.querySelector(otherBtn.getAttribute('data-accordion-target'));
           otherBody.classList.add('hidden');
           const otherIcon = otherBtn.querySelector('[data-accordion-icon]');
           if (otherIcon) otherIcon.style.transform = 'rotate(0deg)';
        });
        */
        
        button.setAttribute('aria-expanded', 'true');
        targetBody.classList.remove('hidden');
        if (icon) icon.style.transform = 'rotate(180deg)';
      }
    });
  });
});