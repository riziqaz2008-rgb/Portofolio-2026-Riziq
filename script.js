gsap.registerPlugin(ScrollTrigger);

function openTab(tabId, element) {
  document.querySelectorAll('.tab-content').forEach((content) => {
    content.classList.add('!hidden');
  });

  const selectedTab = document.getElementById(tabId);
  if (selectedTab) {
    selectedTab.classList.remove('!hidden');
  }

  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.classList.remove('bg-primary', 'text-white');
    btn.classList.add('bg-gray-200', 'dark:bg-neutral-950', 'text-gray-700');
  });

  element.classList.remove('bg-gray-200', 'dark:bg-neutral-950', 'text-gray-700');
  element.classList.add('bg-primary', 'text-white');
}

const cards = gsap.utils.toArray('.card-item');
cards.forEach((card, i) => {
  gsap.set(card, { zIndex: i + 1, transformOrigin: "top center" });
});

if (cards.length) {
  const stackTl = gsap.timeline({
    scrollTrigger: {
      trigger: '#stacking-section',
      start: 'center center',
      end: () => `+=${window.innerHeight * cards.length}`,
      scrub: 0.2,
      pin: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      snap: {
        snapTo: 1 / (cards.length - 1),
        duration: { min: 0.2, max: 0.4 },
        delay: 0.05,
        ease: "power2.inOut"
      }
    }
  });

  cards.forEach((card, i) => {
    if (i === 0) return;
    stackTl
      .to(cards[i - 1], { scale: 0.9, opacity: 0.4, duration: 1, ease: "none" }, `stack-${i}`)
      .fromTo(card, { y: () => window.innerHeight, opacity: 1 }, { y: 0, duration: 1, ease: "none" }, `stack-${i}`);
  });
}

const mm = gsap.matchMedia();
mm.add("(min-width: 768px)", () => {
  gsap.fromTo("#video-wrapper", 
    { width: "40dvw", maxHeight: "50vh", borderRadius: "2rem" },
    {
      width: "75dvw", maxHeight: "70vh", borderRadius: "1rem", ease: "power1.inOut",
      scrollTrigger: {
        trigger: "#video-container", start: "center center", end: "+=1000", scrub: 1, pin: true, anticipatePin: 1, invalidateOnRefresh: true
      }
    }
  );
});

mm.add("(max-width: 767px)", () => {
  gsap.fromTo("#video-wrapper", 
    { width: "80dvw", borderRadius: "1.5rem" },
    {
      width: "95dvw", borderRadius: "0.5rem", ease: "power1.inOut",
      scrollTrigger: {
        trigger: "#video-container", start: "center center", end: "+=800", scrub: 1, pin: true, anticipatePin: 1, invalidateOnRefresh: true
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
      drawer.classList.toggle("translate-y-full");
      
      if (menuIcon) {
        menuIcon.classList.toggle("bx-x", !isOpen);
        menuIcon.classList.toggle("bxs-menu", isOpen);
      }

      drawerItems.forEach((item, index) => {
        if (isOpen) {
          item.classList.add("opacity-0", "-translate-x-10", "scale-95");
          item.classList.remove("opacity-100", "translate-x-0", "scale-100");
        } else {
          setTimeout(() => {
            item.classList.remove("opacity-0", "-translate-x-10", "scale-95");
            item.classList.add("opacity-100", "translate-x-0", "scale-100");
          }, index * 60);
        }
      });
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
    containerHover.addEventListener('mouseenter', () => cursorImg.style.opacity = '1');
    containerHover.addEventListener('mouseleave', () => cursorImg.style.opacity = '0');
  }

  const scrambleEl = document.getElementById('scramble-text');
  if (scrambleEl) {
    const originalText = scrambleEl.innerText;
    const techChars = '0123456789<>[]{}/*-+~#&@!=%?$|_\\^';

    const coolScramble = (element, finalString, speed = 25) => {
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
    };

    coolScramble(scrambleEl, originalText);
    scrambleEl.addEventListener('mouseenter', () => coolScramble(scrambleEl, originalText));
  }

  const icon1 = document.getElementById("icon1");
  const icon2 = document.getElementById("icon2");
  if (icon1 && icon2) {
    let start = null;
    const animate = (timestamp) => {
      if (!start) start = timestamp;
      const progress = (((timestamp - start) / 1000) % 2) / 2;
      let y1 = 0, y2 = 0;

      if (progress < 0.5) {
        y1 = Math.sin(progress * Math.PI * 2) * -12;
      } else {
        y2 = Math.sin((progress - 0.5) * Math.PI * 2) * -12;
      }

      icon1.style.transform = `translateY(${y1}px)`;
      icon2.style.transform = `translateY(${y2}px)`;
      requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }

  const splashScreen = document.getElementById('splash-screen');
  const greetingElement = document.getElementById('greeting-text');

  if (splashScreen && greetingElement) {
    const greetings = [
      { text: "Hello", emoji: "👋", color: "text-[#424ccc]" },
      { text: "Halo", emoji: "✨", color: "text-red-500" },
      { text: "こんにちは <span class='text-2xl md:text-3xl opacity-75 font-semibold ml-1'>(Konnichiwa)</span>", emoji: "🌸", color: "text-pink-500" },
      { text: "你好 <span class='text-2xl md:text-3xl opacity-75 font-semibold ml-1'>(Ni Hao)</span>", emoji: "🏮", color: "text-orange-500" },
      { text: "Bonjour", emoji: "🥐", color: "text-cyan-500" },
      { text: "안녕하세요 <span class='text-2xl md:text-3xl opacity-75 font-semibold ml-1'>(Annyeonghaseyo)</span>", emoji: "🫰", color: "text-purple-500" },
      { text: "Ciao", emoji: "🍕", color: "text-green-500" }
    ];
    const baseTextClasses = "text-4xl md:text-6xl font-extrabold flex flex-wrap items-center justify-center text-center gap-2 md:gap-4 transition-all duration-300 ease-in-out";
    let currentIdx = 0;

    const showNextGreeting = () => {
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
    };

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
    const buildGrid = () => {
      const cellSize = 44;
      const cols = Math.ceil(spotlightArea.offsetWidth / cellSize) + 1;
      const rows = Math.ceil(spotlightArea.offsetHeight / cellSize) + 1;

      cellsContainer.innerHTML = '';
      const fragment = document.createDocumentFragment();

      for (let i = 0; i < cols * rows; i++) {
        const cell = document.createElement('div');
        cell.className = 'w-11 h-11 border-r border-b border-gray-100 dark:border-slate-900 bg-transparent transition-colors duration-[800ms] ease-out hover:bg-[#424ccc] hover:duration-0';
        fragment.appendChild(cell);
      }
      cellsContainer.appendChild(fragment);
    };

    buildGrid();
    window.addEventListener('resize', buildGrid);
  }

  const tabContainer = document.getElementById("tab-bahasa");
  if (tabContainer) {
    const items = tabContainer.querySelectorAll(".group");
    let activeTabIndex = 0;
    let autoScrollInterval;

    const scrollToNextItem = () => {
      if (window.innerWidth >= 768) return;
      activeTabIndex = (activeTabIndex + 1) % items.length;
      const targetItem = items[activeTabIndex];
      const scrollPos = targetItem.offsetLeft - (tabContainer.clientWidth / 2) + (targetItem.clientWidth / 2);

      tabContainer.scrollTo({ left: scrollPos, behavior: "smooth" });
    };

    const startAutoScroll = () => autoScrollInterval = setInterval(scrollToNextItem, 3000);
    const stopAutoScroll = () => clearInterval(autoScrollInterval);

    startAutoScroll();
    tabContainer.addEventListener("touchstart", stopAutoScroll);
    tabContainer.addEventListener("touchend", () => setTimeout(startAutoScroll, 1000));
    window.addEventListener("resize", () => {
      stopAutoScroll();
      if (window.innerWidth < 768) startAutoScroll();
    });
  }

  const ghostCard = document.getElementById('ghost-card');
  const ghostEyes = document.getElementById('ghost-eyes');

  if (ghostCard && ghostEyes) {
    document.addEventListener('mousemove', (e) => {
      const rect = ghostCard.getBoundingClientRect();
      const deltaX = e.clientX - (rect.left + rect.width / 2);
      const deltaY = e.clientY - (rect.top + rect.height / 2);

      const isLeft = deltaX < 0;
      const scaleX = isLeft ? -1 : 1;
      const normX = Math.max(-1, Math.min(1, deltaX / (window.innerWidth / 2)));
      const normY = Math.max(-1, Math.min(1, deltaY / (window.innerHeight / 2)));

      ghostCard.style.transform = `scaleX(${scaleX}) rotateX(${-normY * 20}deg) rotateY(${normX * 20}deg)`;

      let eyeX = normX * 18;
      let eyeY = normY * 18;
      if (isLeft) eyeX = -eyeX;

      ghostEyes.style.transform = `translate(${eyeX}px, ${eyeY}px)`;
    });
  }

  const darkBtn = document.getElementById('darkBtn');
  const darkIcon = document.getElementById('darkIcon');
  const htmlElement = document.documentElement;
  const currentTheme = localStorage.getItem('theme');

  if (currentTheme === 'dark' || (!currentTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    htmlElement.classList.add('dark');
    if (darkIcon) {
      darkIcon.classList.remove('bx-moon-stars', 'bx-moon');
      darkIcon.classList.add('bx-sun');
    }
  }

  if (darkBtn) {
    darkBtn.addEventListener('click', () => {
      htmlElement.classList.toggle('dark');
      if (darkIcon) {
        darkIcon.style.transform = 'rotate(360deg)';
        setTimeout(() => darkIcon.style.transform = 'rotate(0deg)', 300);
      }
      const isDark = htmlElement.classList.contains('dark');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      if (darkIcon) {
        darkIcon.classList.toggle('bx-sun', isDark);
        darkIcon.classList.toggle('bx-moon-stars', !isDark);
        darkIcon.classList.remove('bx-moon');
      }
    });
  }

  const accordionButtons = document.querySelectorAll('[data-accordion-target]');
  accordionButtons.forEach(button => {
    button.addEventListener('click', () => {
      const targetBody = document.querySelector(button.getAttribute('data-accordion-target'));
      const isExpanded = button.getAttribute('aria-expanded') === 'true';
      const icon = button.querySelector('[data-accordion-icon]');

      if (icon) icon.style.transition = 'transform 0.3s ease';
      button.setAttribute('aria-expanded', !isExpanded);
      if (targetBody) targetBody.classList.toggle('hidden', isExpanded);
      if (icon) icon.style.transform = isExpanded ? 'rotate(0deg)' : 'rotate(180deg)';
    });
  });
});

window.addEventListener("load", () => {
  gsap.timeline({ defaults: { duration: 0.8, ease: "power3.out" } })
    .from("#MainNavbar", { y: -70, opacity: 0 })
    .from("#revolusiBtn", { y: 35, opacity: 0 }, "-=0.35")
    .from("#hover-container, .text-body", { y: 50, opacity: 0, stagger: 0.12 }, "-=0.3")
    .from("#hero-btn", { y: 30, opacity: 0, scale: 0.97, duration: 1.1 }, "-=0.4")
    .from("#icon1, #icon2", { y: 20, opacity: 0, scale: 0.85 }, "-=0.45");
});

gsap.timeline({
  scrollTrigger: { trigger: "#skill", start: "top 75%", once: true },
  defaults: { duration: 0.7, ease: "power3.out", clearProps: "opacity,transform,visibility" }
})
.from("#skill .max-w-7xl > .flex", { y: 40, autoAlpha: 0 })
.from("#skill .tab-btn", { y: 30, autoAlpha: 0, stagger: 0.08 }, "-=0.4")
.from("#tab-bahasa .group", { y: 35, autoAlpha: 0, stagger: 0.06 }, "-=0.3");

gsap.timeline({
  scrollTrigger: { trigger: "#process", start: "top 70%", once: true },
  defaults: { ease: "power4.out", duration: 0.8, clearProps: "all" }
})
.from("#process .text-center", { y: 30, autoAlpha: 0, duration: 1 })
.from("#process .relative > div[class*='h-1']", { scaleX: 0, transformOrigin: "left center", duration: 1, ease: "power3.inOut" }, "-=0.6")
.from("#process .grid > .group", { autoAlpha: 0, stagger: 0.2, duration: 0.5 }, "-=0.8")
.from("#process .group .rounded-full", { scale: 0, autoAlpha: 0, stagger: 0.2, ease: "back.out(1.2)", duration: 0.6 }, "<")
.from("#process .group .text-5xl", { x: 20, autoAlpha: 0, stagger: 0.2, duration: 0.6 }, "<+=0.2")
.from(["#process .group h3", "#process .group p"], { y: 15, autoAlpha: 0, stagger: 0.1, duration: 0.5 }, "<+=0.2");

gsap.timeline({
  scrollTrigger: { trigger: "#about", start: "top 70%", once: true },
  defaults: { ease: "power4.out", duration: 0.8, clearProps: "all" }
})
.from("#about .mb-14", { y: 30, autoAlpha: 0, duration: 1 })
.from("#about .relative.h-72 p", { scale: 0.9, autoAlpha: 0, duration: 1.2 }, "-=0.6")
.from("#about img", { y: 40, scale: 0.9, autoAlpha: 0, duration: 1, ease: "back.out(1.2)" }, "-=0.8")
.from("#about .left-4 i", { x: -30, autoAlpha: 0, stagger: 0.12, duration: 0.6 }, "-=0.6")
.from("#about .right-4 > div", { x: 30, autoAlpha: 0, stagger: 0.12, duration: 0.6 }, "<")
.from(["#about h3", "#about p.font-mono", "#about .flex-wrap a"], { y: 20, autoAlpha: 0, stagger: 0.12, duration: 0.6 }, "-=0.4");

gsap.timeline({
  scrollTrigger: { trigger: "#project", start: "top 70%", once: true },
  defaults: { ease: "power4.out", duration: 0.8, clearProps: "all" }
})
.from(["#project .bxs-folder-open", "#project h1", "#project p"], { y: 30, autoAlpha: 0, stagger: 0.12, duration: 0.7 })
.from("#project .group > div", { y: 60, rotateX: 60, scale: 0.85, autoAlpha: 0, duration: 1.2, ease: "power3.out" }, "-=0.4")
.from("#project .group > div > div:nth-child(1)", { x: 0, scale: 0.9, duration: 0.8 }, "-=0.8")
.from("#project .group > div > div:nth-child(2)", { x: 0, scale: 0.9, duration: 0.8 }, "<")
.from("#project .group > div > div:nth-child(3)", { y: 40, scale: 0.8, autoAlpha: 0, duration: 0.9, ease: "back.out(1.3)" }, "-=0.6");

gsap.timeline({
  scrollTrigger: { trigger: '[id="Q&A"]', start: "top 75%", once: true },
  defaults: { ease: "power4.out", duration: 0.8, clearProps: "all" }
})
.from(['[id="Q&A"] .bx-info-octagon', '[id="Q&A"] h1', '[id="Q&A"] p'], { y: 30, autoAlpha: 0, stagger: 0.12, duration: 0.7 })
.from('[id="Q&A"] [id^="accordion-color-"]', { y: 40, autoAlpha: 0, scale: 0.96, stagger: 0.15, duration: 0.8, ease: "back.out(1.2)" }, "-=0.4");

gsap.timeline({
  scrollTrigger: { trigger: "#contact", start: "top 75%", once: true },
  defaults: { ease: "power4.out", duration: 0.8, clearProps: "all" }
})
.from(["#contact h2", "#contact p.text-lg"], { y: 30, autoAlpha: 0, stagger: 0.12, duration: 0.7 })
.from("#ghost-perspective-container", { scale: 0.4, y: 40, autoAlpha: 0, duration: 1, ease: "back.out(1.5)" }, "-=0.4")
.from("#contact a", { y: 25, autoAlpha: 0, scale: 0.95, stagger: 0.15, duration: 0.6, ease: "power3.out" }, "-=0.5");

gsap.timeline({
  scrollTrigger: { trigger: "footer", start: "top 90%", once: true },
  defaults: { ease: "power4.out", duration: 0.8, clearProps: "all" }
})
.from("footer .mb-6", { x: -30, autoAlpha: 0, duration: 0.7 })
.from("footer .grid > div", { y: 30, autoAlpha: 0, stagger: 0.12, duration: 0.6 }, "-=0.4")
.from("footer hr", { scaleX: 0, autoAlpha: 0, duration: 0.8, ease: "power3.inOut" }, "-=0.3")
.from(["footer .sm\\:flex > span", "footer .sm\\:flex div a"], { y: 15, autoAlpha: 0, stagger: 0.08, duration: 0.5 }, "-=0.4");


const translations = {
  id: {
    nav_home: "Beranda",
    nav_about: "Tentang",
    nav_project: "Projek",
    nav_qa: "Q&A",
    nav_contact: "Kontak",
    nav_login: "Masuk",
    hero_badge: "Revolusi Portofolio Digital",
    hero_title: "Aku, Achmad Riziq Al Azzim",
    hero_subtitle: "Website Developer",
    hero_desc: "Perjalanan pengembangan diri dan mimpi yang tidak dibatasi oleh ruang dan waktu,<br class='hidden md:inline'> untuk menciptakan masa depan penuh peluang & harapan.",
    btn_learn: "Pelajari Lebih Lanjut",
    btn_detail: "Lihat Detail",
    footer_about: "Tentang Kami",
    footer_privacy: "Kebijakan Privasi",
    footer_terms: "Syarat & Ketentuan",
    lang_current: "Bahasa Indonesia",
    lang_next: "EN",

    skills_title_1: "Keahlian",
    skills_title_2: "Utama.",
    skills_desc: "Pengembangan diri, tidak dibatasi oleh ruang dan waktu,<br class='hidden md:inline'> Tentukan pilihanmu.",
    tab_languages: "Bahasa",
    tab_frameworks: "Framework",
    tab_software: "Software",

    process_title_1: "Tahapan",
    process_title_2: "Belajar.",
    process_subtitle: "Langkah konkrit dari sekedar ide ke solusi nyata.",
    process_step1_title: "Awal Belajar",
    process_step1_desc: "Mengenal dasar pemrograman dan web development.",
    process_step2_title: "Eksplorasi Teknologi",
    process_step2_desc: "Belajar Laravel, Tailwind CSS, JavaScript, dan MySQL.",
    process_step3_title: "Pengalaman",
    process_step3_desc: "Mengerjakan berbagai proyek untuk meningkatkan kemampuan.",
    process_step4_title: "Masa Depan",
    process_step4_desc: "Terus berkembang dan menciptakan aplikasi yang bermanfaat.",

    about_title_1: "Tentang",
    about_title_2: "Saya.",
    about_subtitle: "Sedikit cerita di balik RiziqDev.",
    about_stat_years: "Tahun",
    about_stat_projects: "Projek",
    about_stat_skills: "Skill",
    about_role: "Founder & CEO",
    about_btn_project: "Lihat Projek",

    edu_completed: "Selesai",
    edu_in_progress: "Berjalan",
    edu_present: "Sekarang",
    edu_btn_more: "Selengkapnya",

    edu_sd_badge: "Sekolah Dasar",
    edu_sd_desc: "Menyelesaikan pendidikan dasar dengan fokus pada pembentukan karakter dan dasar akademik.",
    edu_sd_tag1: "Juara Kelas 6 thn+",
    edu_sd_tag2: "Paskib",
    edu_sd_tag3: "Ekskul Olahraga",

    edu_smp_badge: "Sekolah Menengah Pertama",
    edu_smp_desc: "Mengembangkan kemampuan sosial, organisasi, serta prestasi akademik di tingkat menengah.",
    edu_smp_tag1: "Juara Kelas",
    edu_smp_tag2: "Lomba Cerdas Cermat",
    edu_smp_tag3: "Klub Komputer",

    edu_smk_badge: "Sekolah Menengah Kejuruan",
    edu_smk_period: "2024 - Sekarang",
    edu_smk_desc: "Fokus mendalami penjurusan studi dan mempersiapkan diri menuju jenjang pendidikan tinggi.",
    edu_smk_tag1: "Rekayasa Perangkat Lunak",
    edu_smk_tag2: "Lomba Web Design",
    edu_smk_tag3: "Magang Industri",

    projects_title_1: "Projek",
    projects_title_2: "Terbaru.",
    projects_subtitle: "Sekilas tampilan dari beberapa produk yang sudah saya bangun.",

    qa_title_1: "Informasi",
    qa_title_2: " & QNA.",
    qa_subtitle: "Dapatkan informasi inti serta QNA tentang pertanyaan umum.",
    qa_q1_title: "Siapa itu <span class='text-[#424ccc]'>Riziq</span>?",
    qa_q1_ans: "Riziq adalah seorang anak kelahiran kota Samarinda, Kalimantan Timur.",
    qa_q2_title: "Berapa <span class='text-[#424ccc]'>Umurnya</span>?",
    qa_q2_ans: "Usia saya 17 tahun karena saya kelahiran desember 2008.",
    qa_q3_title: "Dimana <span class='text-[#424ccc]'>Lokasinya</span>?",
    qa_q3_ans: "Saat ini berdomisili di wilayah Samarinda, Kalimantan Timur.",

    contact_title_1: "Jika You",
    contact_title_2: "Punya Ide.",
    contact_subtitle: "Just Call Me, Because I Always Ready.",
    contact_btn_wa: "Chat WhatsApp",
    contact_btn_all: "Semua Kontak"
  },
  en: {
    nav_home: "Home",
    nav_about: "About",
    nav_project: "Projects",
    nav_qa: "Q&A",
    nav_contact: "Contact",
    nav_login: "Login",
    hero_badge: "Digital Portfolio Revolution",
    hero_title: "I'm Achmad Riziq Al Azzim",
    hero_subtitle: "Website Developer",
    hero_desc: "A journey of self-development and dreams unbound by space and time,<br class='hidden md:inline'> to create a future full of opportunities & hope.",
    btn_learn: "Learn More",
    btn_detail: "View Details",
    footer_about: "About Us",
    footer_privacy: "Privacy Policy",
    footer_terms: "Terms & Conditions",
    lang_current: "English",
    lang_next: "ID",

    skills_title_1: "Main",
    skills_title_2: "Skills.",
    skills_desc: "Self-development, unbound by space and time,<br class='hidden md:inline'> Make your choice.",
    tab_languages: "Languages",
    tab_frameworks: "Frameworks",
    tab_software: "Software",

    process_title_1: "Learning",
    process_title_2: "Process.",
    process_subtitle: "Concrete steps from simple ideas to real-world solutions.",
    process_step1_title: "Early Learning",
    process_step1_desc: "Getting to know the fundamentals of programming and web development.",
    process_step2_title: "Tech Exploration",
    process_step2_desc: "Learning Laravel, Tailwind CSS, JavaScript, and MySQL.",
    process_step3_title: "Practical Experience",
    process_step3_desc: "Working on various projects to enhance practical skills.",
    process_step4_title: "Future Goals",
    process_step4_desc: "Continuously growing and creating impactful applications.",

    about_title_1: "About",
    about_title_2: "Me.",
    about_subtitle: "A little story behind RiziqDev.",
    about_stat_years: "Years",
    about_stat_projects: "Projects",
    about_stat_skills: "Skills",
    about_role: "Founder & CEO",
    about_btn_project: "View Projects",

    edu_completed: "Completed",
    edu_in_progress: "In Progress",
    edu_present: "Present",
    edu_btn_more: "Read More",

    edu_sd_badge: "Elementary School",
    edu_sd_desc: "Completed primary education with a focus on character building and academic fundamentals.",
    edu_sd_tag1: "Class Top Rank 6+ yrs",
    edu_sd_tag2: "Flag Hoisting Troop",
    edu_sd_tag3: "Sports Extracurricular",

    edu_smp_badge: "Junior High School",
    edu_smp_desc: "Developed social skills, organizational involvement, and academic achievement in secondary school.",
    edu_smp_tag1: "Class Top Rank",
    edu_smp_tag2: "Quiz Bowl Competition",
    edu_smp_tag3: "Computer Club",

    edu_smk_badge: "Vocational High School",
    edu_smk_period: "2024 - Present",
    edu_smk_desc: "Focusing on Software Engineering specialization and preparing for higher education.",
    edu_smk_tag1: "Software Engineering",
    edu_smk_tag2: "Web Design Competition",
    edu_smk_tag3: "Industry Internship",

    projects_title_1: "Latest",
    projects_title_2: "Projects.",
    projects_subtitle: "A glimpse of several products I have built.",

    qa_title_1: "Information",
    qa_title_2: " & Q&A.",
    qa_subtitle: "Get core information and answers to frequently asked questions.",
    qa_q1_title: "Who is <span class='text-[#424ccc]'>Riziq</span>?",
    qa_q1_ans: "Riziq is a native of Samarinda City, East Kalimantan.",
    qa_q2_title: "How old <span class='text-[#424ccc]'>is he</span>?",
    qa_q2_ans: "I am 17 years old, born in December 2008.",
    qa_q3_title: "Where is the <span class='text-[#424ccc]'>location</span>?",
    qa_q3_ans: "Currently based in Samarinda, East Kalimantan.",

    contact_title_1: "If You Have",
    contact_title_2: "An Idea.",
    contact_subtitle: "Just Call Me, Because I'm Always Ready.",
    contact_btn_wa: "Chat WhatsApp",
    contact_btn_all: "All Contacts"
  }
};

let currentLang = localStorage.getItem('selected_language') || 'id';

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('selected_language', lang);

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      el.innerHTML = translations[lang][key];
    }
  });

  const mobileLabel = document.getElementById('mobileLangLabel');
  const mobileTarget = document.getElementById('mobileLangTarget');

  if (mobileLabel) mobileLabel.textContent = translations[lang].lang_current;
  if (mobileTarget) mobileTarget.textContent = translations[lang].lang_next;
}

function toggleLanguage() {
  const nextLang = currentLang === 'id' ? 'en' : 'id';
  applyLanguage(nextLang);
}

document.addEventListener('DOMContentLoaded', () => {
  applyLanguage(currentLang);

  const btnDesktop = document.getElementById('langBtnDesktop');
  if (btnDesktop) {
    btnDesktop.addEventListener('click', toggleLanguage);
  }

  const btnMobile = document.getElementById('langBtnMobile');
  if (btnMobile) {
    btnMobile.addEventListener('click', toggleLanguage);
  }
});

document.addEventListener('DOMContentLoaded', () => {
  window.currentLang = window.currentLang || localStorage.getItem('selected_language') || 'id';

  function applyLanguage(lang) {
    window.currentLang = lang;
    localStorage.setItem('selected_language', lang);

    if (typeof translations !== 'undefined') {
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
          el.innerHTML = translations[lang][key];
        }
      });

      const mobileLabel = document.getElementById('mobileLangLabel');
      const mobileTarget = document.getElementById('mobileLangTarget');

      if (mobileLabel) mobileLabel.textContent = translations[lang].lang_current;
      if (mobileTarget) mobileTarget.textContent = translations[lang].lang_next;
    }

    const langIconDesktop = document.getElementById('langIconDesktop');
    if (langIconDesktop) {
      if (lang === 'en') {
        langIconDesktop.classList.add('text-[#424ccc]', 'dark:text-[#424ccc]');
        langIconDesktop.classList.remove('text-gray-700', 'dark:text-slate-200');
      } else {
        langIconDesktop.classList.remove('text-[#424ccc]', 'dark:text-[#424ccc]');
        langIconDesktop.classList.add('text-gray-700', 'dark:text-slate-200');
      }
    }
  }

  window.toggleLanguage = function() {
    const nextLang = window.currentLang === 'id' ? 'en' : 'id';
    applyLanguage(nextLang);
  };

  applyLanguage(window.currentLang);

  const btnDesktop = document.getElementById('langBtnDesktop');
  if (btnDesktop) {
    btnDesktop.addEventListener('click', window.toggleLanguage);
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      navLinks.forEach(item => {
        item.classList.remove('text-[#424ccc]', 'dark:text-[#424ccc]');
        item.classList.add('text-gray-900', 'dark:text-slate-200');
      });

      this.classList.remove('text-gray-900', 'dark:text-slate-200');
      this.classList.add('text-[#424ccc]', 'dark:text-[#424ccc]');
    });
  });
});

gsap.registerPlugin(ScrollTrigger);

gsap.to(".kotak-jejak", {
    y: -200,
    rotation: 10,
    ease: "power1.out",
    scrollTrigger: {
        trigger: ".kotak-jejak",
        start: "top bottom",
        end: "bottom top",   
        scrub: 1,          
    }
});
