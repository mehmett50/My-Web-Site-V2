document.addEventListener("DOMContentLoaded", () => {
    // Header scroll effect
    const header = document.querySelector("header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    // Reveal elements on scroll
    const revealElements = document.querySelectorAll(".about-content, .card, .contact-container, .section-title");

    // Add initial styles for animation
    revealElements.forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(40px)";
        el.style.transition = "all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Translation Logic
    const translations = {
        en: {
            navAbout: "About",
            navServices: "Services",
            navGoals: "Goals",
            navContact: "Contact",
            heroTitle: "Mehmet USLU",
            heroSubtitle: "Junior Software Developer | IT Specialist | Technology Enthusiast",
            heroBtn: "Discover My Work",
            aboutTitle: "About Me",
            aboutP1: "Hello! I'm Mehmet USLU, born in 2006. I am a technology enthusiast with a strong interest in both software development and IT systems. I currently work as an IT Specialist at a logistics company, handling technical support and network management.",
            aboutP2: "In addition to software development, I have practical experience with technologies used in logistics operations. In particular, I work with barcode systems and operational IT solutions, including their setup, usage, and basic management. This experience has given me valuable problem-solving skills and the ability to manage systems efficiently in real-world environments.",
            aboutP3: "My career goal is to specialize in computer programming and develop innovative software projects. I continuously work on improving my skills by learning new technologies and building personal projects. I enjoy developing software with AI tools, solving technical problems, and turning ideas into functional systems.",
            servicesTitle: "What I Do",
            serv1Title: "Software Development",
            serv1Desc: "Developing software with AI-powered tools.",
            serv2Title: "IT Support",
            serv2Desc: "Providing technical support and troubleshooting for hardware and software issues efficiently.",
            serv3Title: "Learning & Development",
            serv3Desc: "Continuously enhancing my skills in programming and IT through courses and individual projects.",
            goalsTitle: "My Goals",
            goal1Title: "Proficiency",
            goal1Desc: "Become a proficient software developer with expertise in multiple programming languages.",
            goal2Title: "Open Source",
            goal2Desc: "Contribute to open-source projects and collaborate effectively with other developers.",
            goal3Title: "Stay Updated",
            goal3Desc: "Stay continually updated with the latest technology trends and paradigm advancements.",
            contactTitle: "Get In Touch",
            contactDesc: "Interested in collaborating or just want to discuss technology? I'd love to hear from you!",
            footerRights: "&copy; 2026 Mehmet USLU. All rights reserved.",
            backToTop: 'Back to Top <i class="fa-solid fa-arrow-up"></i>'
        },
        tr: {
            navAbout: "Hakkımda",
            navServices: "Ne Yapıyorum",
            navGoals: "Hedeflerim",
            navContact: "İletişim",
            heroTitle: "Mehmet USLU",
            heroSubtitle: "Junior Yazılım Geliştirici | IT Uzmanı | Teknoloji Tutkunu",
            heroBtn: "Çalışmalarımı Keşfet",
            aboutTitle: "Hakkımda",
            aboutP1: "Merhaba! Ben Mehmet USLU, 2006 doğumluyum. Yazılım geliştirme ve IT sistemlerine yoğun ilgi duyan bir teknoloji tutkunuyum. Şu an bir lojistik şirketinde IT Uzmanı olarak çalışıyorum; teknik destek ve ağ yönetimi görevlerini yürütüyorum.",
            aboutP2: "Yazılım geliştirmenin yanı sıra, lojistik operasyonlarında kullanılan teknolojilerle ilgili pratik deneyime sahibim. Özellikle barkod sistemleri ve operasyonel IT çözümlerinin kurulumu, kullanımı ve temel yönetimi konularında çalışıyorum. Bu deneyim bana, gerçek dünya ortamlarında problem çözme ve sistemleri verimli bir şekilde yönetme becerileri kazandırdı.",
            aboutP3: "Kariyer hedefim bilgisayar programlama alanında uzmanlaşmak ve yenilikçi yazılım projeleri geliştirmektir. Yeni teknolojiler öğrenerek ve kişisel projeler geliştirerek becerilerimi sürekli olarak geliştirmeye çalışıyorum. Yapay zeka araçlarıyla yazılım geliştirmekten, teknik problemleri çözmekten ve fikirleri işlevsel sistemlere dönüştürmekten keyif alıyorum.",
            servicesTitle: "Neler Yapıyorum?",
            serv1Title: "Yazılım Geliştirme",
            serv1Desc: "Yapay zeka destekli araçlarla yazılım geliştiriyorum.",
            serv2Title: "IT Destek",
            serv2Desc: "Donanım ve yazılım sorunları için hızlı ve etkili teknik destek ve sorun giderme sağlıyorum.",
            serv3Title: "Öğrenim & Gelişim",
            serv3Desc: "Kurslar ve bireysel projeler aracılığıyla programlama ve IT alanındaki becerilerimi sürekli artırıyorum.",
            goalsTitle: "Hedeflerim",
            goal1Title: "Uzmanlık",
            goal1Desc: "Birden çok programlama dilinde uzmanlığa sahip yetkin bir yazılım geliştirici olmak.",
            goal2Title: "Açık Kaynak",
            goal2Desc: "Açık kaynak projelere katkıda bulunmak ve diğer geliştiricilerle etkili işbirlikleri yapmak.",
            goal3Title: "Güncel Kalmak",
            goal3Desc: "En son teknoloji trendlerini ve paradigma değişimlerini sürekli olarak takip etmek.",
            contactTitle: "İletişime Geç",
            contactDesc: "İşbirliği yapmak veya teknoloji hakkında konuşmak mı istiyorsunuz? Sizden haber almaktan mutluluk duyarım!",
            footerRights: "&copy; 2026 Mehmet USLU. Tüm hakları saklıdır.",
            backToTop: 'Başa Dön <i class="fa-solid fa-arrow-up"></i>'
        }
    };

    const langBtns = document.querySelectorAll(".lang-btn");
    const translateElements = document.querySelectorAll("[data-translate]");
    const langSwitch = document.getElementById("langSwitch");

    // Applies a language to the page. `animate: false` is used on initial load
    // so translations (script.js) are always the single source of truth,
    // without waiting for a click and without a needless fade on first paint.
    function applyLanguage(lang, { animate = true } = {}) {
        if (!translations[lang]) return;

        langBtns.forEach(b => b.classList.toggle("active", b.getAttribute("data-lang") === lang));
        langSwitch.setAttribute("data-active", lang);

        translateElements.forEach(el => {
            const key = el.getAttribute("data-translate");
            if (!translations[lang][key]) return;

            const update = () => { el.innerHTML = translations[lang][key]; };

            if (!animate) {
                update();
                return;
            }

            // Slight fade effect to feel modern
            el.style.transition = 'opacity 0.15s ease';
            el.style.opacity = '0';
            setTimeout(() => {
                update();
                el.style.opacity = '1';
            }, 150);
        });
    }

    langBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const lang = btn.getAttribute("data-lang");
            if (btn.classList.contains("active")) return; // Avoid redundant clicks
            applyLanguage(lang);
        });
    });

    // Apply the language that's already marked active in the HTML (data-active
    // on #langSwitch) as soon as the page loads, so script.js text is shown
    // immediately instead of relying on the static text baked into index.html.
    applyLanguage(langSwitch.getAttribute("data-active") || "tr", { animate: false });
});
