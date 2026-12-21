(() => {
    const $ = (s, r = document) => r.querySelector(s);
    const $$ = (s, r = document) => [...r.querySelectorAll(s)];
    const root = document.documentElement;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = matchMedia('(pointer: fine)').matches;
    const libs = !!(window.gsap && window.ScrollTrigger);
    const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const lerp = (a, b, t) => a + (b - a) * t;
    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
    const LOGO = 'USLU'; // girişteki maske ve sondaki parçacık yazısı

    /* ================= Çeviriler ================= */
    const T = {
        tr: {
            loading: 'Yükleniyor', hint: 'Kaydırarak içeri gir', menu: 'Menü',
            navAbout: 'Hakkımda', navServices: 'Ne Yapıyorum', navGoals: 'Hedeflerim', navContact: 'İletişim',
            heroSubtitle: 'Junior Yazılım Geliştirici, IT Uzmanı, Teknoloji Tutkunu', heroBtn: 'Çalışmalarımı Keşfet',
            aboutTitle: 'Hakkımda',
            aboutP1: 'Merhaba! Ben Mehmet USLU, 2006 doğumluyum. Yazılım geliştirme ve IT sistemlerine yoğun ilgi duyan bir teknoloji tutkunuyum. Şu an bir lojistik şirketinde IT Uzmanı olarak çalışıyorum; teknik destek ve ağ yönetimi görevlerini yürütüyorum.',
            aboutP2: 'Yazılım geliştirmenin yanı sıra, lojistik operasyonlarında kullanılan teknolojilerle ilgili pratik deneyime sahibim. Özellikle barkod sistemleri ve operasyonel IT çözümlerinin kurulumu, kullanımı ve temel yönetimi konularında çalışıyorum. Bu deneyim bana, gerçek dünya ortamlarında problem çözme ve sistemleri verimli bir şekilde yönetme becerileri kazandırdı.',
            aboutP3: 'Kariyer hedefim bilgisayar programlama alanında uzmanlaşmak ve yenilikçi yazılım projeleri geliştirmektir. Yeni teknolojiler öğrenerek ve kişisel projeler geliştirerek becerilerimi sürekli olarak geliştirmeye çalışıyorum. Yapay zeka araçlarıyla yazılım geliştirmekten, teknik problemleri çözmekten ve fikirleri işlevsel sistemlere dönüştürmekten keyif alıyorum.',
            servicesTitle: 'Neler Yapıyorum?',
            serv1Title: 'Yazılım Geliştirme', serv1Desc: 'Yapay zeka destekli araçlarla yazılım geliştiriyorum.',
            serv2Title: 'IT Destek', serv2Desc: 'Donanım ve yazılım sorunları için hızlı ve etkili teknik destek ve sorun giderme sağlıyorum.',
            serv3Title: 'Öğrenim & Gelişim', serv3Desc: 'Kurslar ve bireysel projeler aracılığıyla programlama ve IT alanındaki becerilerimi sürekli artırıyorum.',
            n1: 'El terminali', n2: 'Yazıcı', n3: 'Bilgisayar', n4: 'Ağ', n5: 'Sunucu', nBad: 'Arıza', nOk: 'Çözüldü',
            m1: 'Programlama', m2: 'Ağ yönetimi', m3: 'Yapay zeka araçları', m4: 'Kişisel projeler',
            goalsTitle: 'Hedeflerim',
            goal1Title: 'Uzmanlık', goal1Desc: 'Birden çok programlama dilinde uzmanlığa sahip yetkin bir yazılım geliştirici olmak.',
            goal2Title: 'Açık Kaynak', goal2Desc: 'Açık kaynak projelere katkıda bulunmak ve diğer geliştiricilerle etkili işbirlikleri yapmak.',
            goal3Title: 'Güncel Kalmak', goal3Desc: 'En son teknoloji trendlerini ve paradigma değişimlerini sürekli olarak takip etmek.',
            contactTitle: 'İletişime Geç',
            contactDesc: 'İşbirliği yapmak veya teknoloji hakkında konuşmak mı istiyorsunuz? Sizden haber almaktan mutluluk duyarım!',
            footerRights: 'Tüm hakları saklıdır.', backToTop: 'Başa Dön',
            marquee: ['Yazılım geliştirme', 'IT destek', 'Ağ yönetimi', 'Barkod sistemleri']
        },
        en: {
            loading: 'Loading', hint: 'Scroll to enter', menu: 'Menu',
            navAbout: 'About', navServices: 'Services', navGoals: 'Goals', navContact: 'Contact',
            heroSubtitle: 'Junior Software Developer, IT Specialist, Technology Enthusiast', heroBtn: 'Discover My Work',
            aboutTitle: 'About Me',
            aboutP1: "Hello! I'm Mehmet USLU, born in 2006. I am a technology enthusiast with a strong interest in both software development and IT systems. I currently work as an IT Specialist at a logistics company, handling technical support and network management.",
            aboutP2: 'In addition to software development, I have practical experience with technologies used in logistics operations. In particular, I work with barcode systems and operational IT solutions, including their setup, usage, and basic management. This experience has given me valuable problem-solving skills and the ability to manage systems efficiently in real-world environments.',
            aboutP3: 'My career goal is to specialize in computer programming and develop innovative software projects. I continuously work on improving my skills by learning new technologies and building personal projects. I enjoy developing software with AI tools, solving technical problems, and turning ideas into functional systems.',
            servicesTitle: 'What I Do',
            serv1Title: 'Software Development', serv1Desc: 'Developing software with AI-powered tools.',
            serv2Title: 'IT Support', serv2Desc: 'Providing technical support and troubleshooting for hardware and software issues efficiently.',
            serv3Title: 'Learning & Development', serv3Desc: 'Continuously enhancing my skills in programming and IT through courses and individual projects.',
            n1: 'Handheld', n2: 'Printer', n3: 'Computer', n4: 'Network', n5: 'Server', nBad: 'Fault', nOk: 'Resolved',
            m1: 'Programming', m2: 'Network management', m3: 'AI tools', m4: 'Personal projects',
            goalsTitle: 'My Goals',
            goal1Title: 'Proficiency', goal1Desc: 'Become a proficient software developer with expertise in multiple programming languages.',
            goal2Title: 'Open Source', goal2Desc: 'Contribute to open-source projects and collaborate effectively with other developers.',
            goal3Title: 'Stay Updated', goal3Desc: 'Stay continually updated with the latest technology trends and paradigm advancements.',
            contactTitle: 'Get In Touch',
            contactDesc: "Interested in collaborating or just want to discuss technology? I'd love to hear from you!",
            footerRights: 'All rights reserved.', backToTop: 'Back to Top',
            marquee: ['Software development', 'IT support', 'Network management', 'Barcode systems']
        }
    };

    const splitChars = el => {
        const text = el.textContent.trim();
        el.setAttribute('aria-label', text);
        el.innerHTML = text.split(/\s+/).map(w => `<span class="word" aria-hidden="true">${[...w].map(c => `<span class="char">${esc(c)}</span>`).join('')}</span>`).join(' ');
        return $$('.char', el);
    };

    const langBox = $('#lang'), mq = $('#mq'), words = $('.words'), menuBtn = $('#menuBtn'), header = $('#top');
    let lang = 'tr', wordEls = [], wordsLit = -1, afterLang = null;
    try { if (localStorage.getItem('lang') === 'en') lang = 'en'; } catch (e) { }

    function setLang(l) {
        lang = l;
        const d = T[l];
        root.lang = l;
        langBox.dataset.active = l;
        $$('#lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l));
        menuBtn.setAttribute('aria-label', d.menu);
        $$('[data-t]').forEach(el => { el.textContent = d[el.dataset.t]; el.removeAttribute('aria-label'); });
        words.innerHTML = d.aboutP1.split(' ').map(w => `<span class="w">${esc(w)}</span>`).join(' ');
        wordEls = $$('.w', words);
        wordsLit = -1;
        mq.innerHTML = d.marquee.concat(d.marquee).map(t => `<span>${esc(t)}</span>`).join('');
        if (afterLang) afterLang();
    }
    $$('#lang button').forEach(b => b.addEventListener('click', () => {
        if (b.dataset.lang === lang) return;
        setLang(b.dataset.lang);
        try { localStorage.setItem('lang', lang); } catch (e) { }
    }));
    setLang(lang);

    /* ================= Yumuşak kaydırma, menü, bağlantılar ================= */
    let lenis = null;
    const setMenu = open => {
        header.classList.toggle('open', open);
        menuBtn.setAttribute('aria-expanded', open);
        if (lenis) open ? lenis.stop() : lenis.start();
    };
    menuBtn.addEventListener('click', () => setMenu(!header.classList.contains('open')));
    addEventListener('keydown', e => { if (e.key === 'Escape' && header.classList.contains('open')) { setMenu(false); menuBtn.focus(); } });

    const goTo = (id, now) => {
        const el = id === '#home' ? 0 : document.getElementById(id.slice(1));
        if (el === null) return;
        // sabitlenen bölümlerde bölümün başına git
        const target = el === 0 ? 0 : (el.closest('.pin-spacer') || el).getBoundingClientRect().top + scrollY;
        if (lenis && now) lenis.resize(); // sabitlemeler sayfayı uzattı, yeni yüksekliği öğrensin
        if (lenis) lenis.scrollTo(target, now ? { immediate: true, force: true } : { duration: id === '#home' ? 2.8 : 1.8 });
        else scrollTo(0, target);
    };
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
        e.preventDefault();
        if (header.classList.contains('open')) setMenu(false);
        goTo(a.getAttribute('href'));
    }));

    /* ================= Editör: kendi kendine yazan kod ================= */
    const snippets = [
        { f: 'ogren.py', code: ['def ogren(dil):', '    pratik = proje(dil)', '    return pratik.ustalik()', '', 'for dil in ["Python", "JS", "C#"]:', '    ogren(dil)'] },
        { f: 'app.js', code: ['const hedef = "uzmanlık";', '', 'async function gelis(dil) {', '  await proje(dil);', '  return seviye + 1;', '}'] },
        { f: 'Program.cs', code: ['public class Gelistirici {', '  public void Ogren(string dil) {', '    Pratik(dil);', '    Seviye++;', '  }', '}'] }
    ];
    const KW = new Set(['def', 'for', 'in', 'return', 'const', 'async', 'function', 'await', 'public', 'class', 'void', 'string']);
    const paint = line => {
        let out = '';
        line.replace(/("[^"]*")|([A-Za-z_]\w*)(\()?|([\s\S])/g, (m, str, word, paren) => {
            if (str) out += `<span class="s">${esc(str)}</span>`;
            else if (word) out += (KW.has(word) ? `<span class="k">${word}</span>` : paren ? `<span class="f">${word}</span>` : word) + (paren || '');
            else out += esc(m);
            return m;
        });
        return out;
    };
    const tabs = $('#tabs'), area = $('#codeArea');
    tabs.innerHTML = snippets.map(s => `<span>${s.f}</span>`).join('');
    let snip = 0;
    const showSnippet = () => {
        $$('span', tabs).forEach((t, i) => t.classList.toggle('on', i === snip));
        let delay = 0;
        area.innerHTML = snippets[snip].code.map(ln => {
            const h = `<span class="l" style="--n:${ln.length};animation-delay:${delay.toFixed(2)}s;animation-timing-function:steps(${Math.max(ln.length, 1)},end)">${paint(ln) || ' '}</span>`;
            delay += ln ? .5 : .1;
            return h;
        }).join('');
        snip = (snip + 1) % snippets.length;
    };
    showSnippet();

    const loader = $('#loader'), maskSvg = $('#maskSvg');

    // Hareket azaltılmışsa ya da kütüphaneler yoksa paneller alt alta dizilir
    if (reduce || !libs) root.classList.add('flat');
    if (!libs) { loader.remove(); root.classList.add('no-gl'); return; }

    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    if (!reduce && window.Lenis) {
        lenis = new Lenis({ lerp: .09 });
        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add(t => lenis.raf(t * 1000));
        gsap.ticker.lagSmoothing(0);
        lenis.stop();
    }

    const ldNum = $('#ldNum'), ldBar = $('#ldBar'), shown = { v: 0 };
    const setProgress = v => gsap.to(shown, {
        v, duration: .6, ease: 'power2.out', overwrite: true,
        onUpdate: () => { ldNum.textContent = Math.round(shown.v); ldBar.style.transform = `scaleX(${shown.v / 100})`; }
    });
    setProgress(18);

    /* ================= Kod yağmuru ================= */
    const rc = $('#rain'), rctx = rc.getContext('2d');
    const glyphs = '01<>/{}[]#$%&*+=ĞÜŞİÖÇABCDEF0101'.split('');
    let rw = 0, rh = 0, drops = [], speeds = [], lastRain = 0;
    const rainSize = new ResizeObserver(() => {
        rw = rc.clientWidth; rh = rc.clientHeight;
        rc.width = rw; rc.height = rh;
        const cols = Math.ceil(rw / 16);
        drops = Array.from({ length: cols }, () => Math.random() * -30);
        speeds = Array.from({ length: cols }, () => .4 + Math.random() * .8);
    });
    rainSize.observe(rc);
    const stepRain = () => {
        rctx.fillStyle = 'rgba(3,3,8,.13)';
        rctx.fillRect(0, 0, rw, rh);
        rctx.font = '14px "JetBrains Mono", ui-monospace, monospace';
        for (let i = 0; i < drops.length; i++) {
            const y = drops[i] * 16;
            rctx.fillStyle = Math.random() < .06 ? '#ffffff' : i % 3 ? '#ff5a36' : '#8a2e1c';
            rctx.fillText(glyphs[(Math.random() * glyphs.length) | 0], i * 16, y);
            if (y > rh && Math.random() > .96) drops[i] = 0;
            drops[i] += speeds[i];
        }
    };

    /* ================= İmleç, manyetik butonlar, karışan harfler ================= */
    if (fine && !reduce) {
        root.classList.add('has-cursor');
        const cur = $('#cursor'), dot = $('.dot', cur), ring = $('.ring', cur);
        gsap.set(cur, { opacity: 0 });
        const dx = gsap.quickSetter(dot, 'x', 'px'), dy = gsap.quickSetter(dot, 'y', 'px');
        const rx = gsap.quickTo(ring, 'x', { duration: .5, ease: 'power3' }), ry = gsap.quickTo(ring, 'y', { duration: .5, ease: 'power3' });
        addEventListener('pointermove', e => { cur.style.opacity = 1; dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); });
        root.addEventListener('pointerleave', () => { cur.style.opacity = 0; });
        $$('a, button').forEach(a => {
            a.addEventListener('pointerenter', () => root.classList.add('cur-hover'));
            a.addEventListener('pointerleave', () => root.classList.remove('cur-hover'));
        });
        $$('.mag').forEach(m => {
            const o = { duration: .8, ease: 'elastic.out(1,.4)' }, qx = gsap.quickTo(m, 'x', o), qy = gsap.quickTo(m, 'y', o);
            m.addEventListener('pointermove', e => { const r = m.getBoundingClientRect(); qx((e.clientX - r.left - r.width / 2) * .35); qy((e.clientY - r.top - r.height / 2) * .35); });
            m.addEventListener('pointerleave', () => { qx(0); qy(0); });
        });
        const GLY = 'ABCDEFGHIJKLMNOPRSTUVYZ0123456789#%&*';
        $$('.scr').forEach(el => {
            let raf = 0;
            el.addEventListener('pointerenter', () => {
                const final = T[lang][el.dataset.t];
                let f = 0;
                cancelAnimationFrame(raf);
                const step = () => {
                    if (final !== T[lang][el.dataset.t]) return;
                    el.textContent = [...final].map((c, i) => i < f / 2 || c === ' ' ? c : GLY[(Math.random() * GLY.length) | 0]).join('');
                    if (f++ < final.length * 2) raf = requestAnimationFrame(step); else el.textContent = final;
                };
                step();
            });
        });
    }

    /* ================= WebGL parçacık sistemi =================
       Her parçacığın 6 hedef konumu var; kaydırma hangi ikisinin arasında olduğunu belirler:
       0 işlemci, 1 kum tepeleri, 2 barkod, 3 </>, 4 galaksi, 5 USLU */
    function initGL() {
        if (!window.THREE) return null;
        let renderer;
        try { renderer = new THREE.WebGLRenderer({ canvas: $('#gl'), antialias: false, alpha: true, powerPreference: 'high-performance' }); }
        catch (e) { return null; }
        const PR = Math.min(devicePixelRatio || 1, 2);
        renderer.setPixelRatio(PR);
        renderer.setSize(innerWidth, innerHeight, false);
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, .1, 100);
        camera.position.set(0, 0, 8);
        const visH = 16 * Math.tan(Math.PI / 8);

        const N = innerWidth < 800 ? 11000 : 24000;
        const rnd = Math.random, gauss = () => (rnd() + rnd() + rnd() - 1.5) / 1.5, sgn = () => (rnd() < .5 ? -1 : 1);

        // 2B tuvale çizilen şekli nokta bulutuna çevirir
        const sample = (W, H, draw) => {
            const c = document.createElement('canvas'); c.width = W; c.height = H;
            const g = c.getContext('2d'); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
            draw(g);
            const d = g.getImageData(0, 0, W, H).data, pix = [];
            for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) if (d[(y * W + x) * 4 + 3] > 128) pix.push(x - W / 2, H / 2 - y);
            return () => { const k = ((rnd() * pix.length / 2) | 0) * 2; return [pix[k] + rnd() * 2, pix[k + 1] + rnd() * 2]; };
        };
        const FONT = '"Inter Tight", "Inter", sans-serif';
        const bars = [3, 1, 1, 2, 1, 3, 2, 1, 1, 1, 4, 1, 2, 2, 1, 1, 3, 1, 1, 2, 2, 1, 1, 3, 1, 2, 1, 1, 4, 1, 1, 2, 3, 1, 1, 1, 2, 2, 1, 3, 1, 1, 2, 1, 1];
        const barU = 1160 / bars.reduce((a, b) => a + b, 0);
        const pBar = sample(1200, 700, g => {
            let x = 20;
            bars.forEach((w, i) => { if (i % 2 === 0) g.fillRect(x, 40, w * barU, 410); x += w * barU; });
        });
        const pUrl = sample(1200, 700, g => { g.font = `700 166px ${FONT}`; g.fillText('mehmetuslu.tr', 600, 580); });
        const pCode = sample(1500, 760, g => { g.font = `700 640px ${FONT}`; g.fillText('</>', 750, 380); });
        let nameW = 1100;
        const pName = sample(1600, 480, g => {
            g.font = `700 400px ${FONT}`;
            if ('letterSpacing' in g) g.letterSpacing = '-14px';
            g.fillText(LOGO, 800, 240); nameW = g.measureText(LOGO).width;
        });
        const dune = (x, z) => .5 * Math.sin(x * .42 + z * .3) + .28 * Math.sin(x * 1.05 - z * .7 + 1.3) + .35 * Math.cos(z * .38 + x * .12);

        // işlemci: gövde, çekirdek, bacaklar ve ucu halkalı devre yolları (köşeleri [dışa, yana] olan kırık çizgiler)
        const PIN = [-3, -2, -1, 0, 1, 2, 3].map(k => {
            const s = k * .29, t = s + Math.sign(k) * [0, .06, .2, .42][Math.abs(k)], end = [2.35, 1.98, 2.3, 1.95][Math.abs(k)], o = 1.6;
            return [[1.46, s], [o, s], [o + Math.abs(t - s), t], [end, t]];
        });
        const turn = (a, b, q) => (q === 0 ? [a, b] : q === 1 ? [-b, a] : q === 2 ? [-a, -b] : [b, -a]); // dört kenara döndür
        // her tanecik bir doğru parçası üzerinde sürekli akar: [başlangıç xyz, yön xyz, yol no + faz]
        const flow = (a, b, q, z, wide, lane) => {
            const w = (rnd() - .5) * wide, [x, y] = turn(a[0], a[1], q), [X, Y] = turn(b[0], b[1], q), l = Math.hypot(X - x, Y - y) || 1;
            return [x - (Y - y) / l * w, y + (X - x) / l * w, z, X - x, Y - y, 0, lane + rnd() * .999];
        };
        const chip = () => {
            const r = rnd(), q = (rnd() * 4) | 0, rim = (h, z, cw) => flow([h, cw ? h : -h], [h, cw ? -h : h], q, z, .024, 0);
            if (r < .16) { const f = rnd(); return rim(1.18, f < .5 ? .16 : f < .75 ? -.16 : (rnd() * 2 - 1) * .16, f >= .5 && f < .75); } // gövde kenarı
            if (r < .19) return [(rnd() * 2 - 1) * 1.18, (rnd() * 2 - 1) * 1.18, .16, 0, 0, 0, 0]; // gövde yüzü
            if (r < .29) return rnd() < .7 ? rim(.66, .26, true) : rim(.56, .26, false); // çekirdek çerçevesi
            if (r < .48) { // çekirdek hücreleri; bir kısmı ışık olup yükselir
                const c = () => (((rnd() * 4) | 0) - 1.5) * .26 + (rnd() - .5) * .17;
                return [c(), c(), .26, 0, 0, r < .41 ? 0 : 1, rnd() * .999];
            }
            const k = (rnd() * 7) | 0, path = PIN[k], s = path[0][1], lane = 1 + q * 7 + k, inward = lane % 2 === 1;
            const go = (a, b, z, wide) => (inward ? flow(b, a, q, z, wide, lane) : flow(a, b, q, z, wide, lane)); // tek yollar içeri, çiftler dışarı
            if (r < .59) return go([.66, clamp(s, -.58, .58)], [1.18, s], .165, .03); // çekirdekten bacağa
            if (r < .71) return go([1.18, s], path[0], (rnd() - .5) * .08, .11); // bacak
            if (r < .78) { // uç halkası
                const a = ((rnd() * 10) | 0) * .62832, e = path[3], c = t => [e[0] + .07 + Math.cos(t) * .07, e[1] + Math.sin(t) * .07];
                return flow(c(a), c(a + .62832), q, 0, .012, 0);
            }
            const len = path.slice(1).map((c, i) => Math.hypot(c[0] - path[i][0], c[1] - path[i][1]));
            let d = rnd() * (len[0] + len[1] + len[2]), i = 0;
            while (i < 2 && d > len[i]) d -= len[i++];
            return go(path[i], path[i + 1], 0, .028);
        };

        const A = Array.from({ length: 6 }, () => new Float32Array(N * 3)), R = new Float32Array(N), F = new Float32Array(N * 4);
        const SOLID = Math.floor(N * .84); // kalanı çevredeki toz
        // sıra karıştırılır; böylece yavaş cihazda parçacıkların yarısını çizmek şekilleri bozmaz
        const order = Array.from({ length: N }, (_, i) => i);
        for (let i = N - 1; i > 0; i--) { const j = (rnd() * (i + 1)) | 0; [order[i], order[j]] = [order[j], order[i]]; }
        for (let n = 0; n < N; n++) {
            const i = order[n], j = n * 3, put = (s, x, y, z) => { A[s][j] = x; A[s][j + 1] = y; A[s][j + 2] = z; };
            R[n] = rnd();
            F[n * 4 + 3] = -1; // -1: çevrede dönen toz
            if (i < SOLID) { const c = chip(); put(0, c[0], c[1], c[2]); F.set(c.slice(3), n * 4); }
            else if (i % 2) { const a = rnd() * 6.2832, q = Math.sqrt(rnd()) * 2.7; put(0, Math.cos(a) * q, (rnd() * 2 - 1) * .95, Math.sin(a) * q); } // girişte harflerin içini doldurur
            else { const u = rnd() * 2 - 1, th = rnd() * 6.2832, rr = Math.sqrt(1 - u * u), rad = 2.4 + rnd() ** 2 * 2.8; put(0, Math.cos(th) * rr * rad, u * rad, Math.sin(th) * rr * rad); }
            const gx = rnd() * 22 - 11, gz = -13 + rnd() * 16;
            put(1, gx, -1.75 + dune(gx, gz), gz);
            if (rnd() < .05) put(2, (rnd() * 2 - 1) * 2.75, 0, 9); // z = 9: lazer çizgisi
            else { const [x, y] = rnd() < .34 ? pUrl() : pBar(); put(2, x * 4.9 / 1200, y * 4.9 / 1200, gauss() * .1); }
            const [cx, cy] = pCode(); put(3, cx * .0052, cy * .0052, (rnd() - .5) * .6);
            const gr = rnd() ** 1.6 * 4.6, br = (i % 3) / 3 * 6.2832 + gr * 1.15, sc = .3 + gr * .1;
            put(4, Math.cos(br) * gr + rnd() ** 3 * sgn() * sc * 2.2, rnd() ** 3 * sgn() * sc, Math.sin(br) * gr + rnd() ** 3 * sgn() * sc * 2.2);
            const [nx, ny] = pName(); put(5, nx * 8.8 / nameW, ny * 8.8 / nameW, gauss() * .14);
        }

        const geo = new THREE.BufferGeometry();
        A.forEach((a, i) => geo.setAttribute(i ? 'p' + i : 'position', new THREE.BufferAttribute(a, 3)));
        geo.setAttribute('aRand', new THREE.BufferAttribute(R, 1));
        geo.setAttribute('aFlow', new THREE.BufferAttribute(F, 4));
        const col = c => ({ value: new THREE.Color(c) });
        const u = {
            uTime: { value: 0 }, uProg: { value: 0 }, uPR: { value: PR }, uSweep: { value: 99 }, uIntro: { value: reduce ? 1 : 0 }, uDim: { value: 1 },
            uMouse: { value: new THREE.Vector3(99, 99, 0) }, uMStr: { value: 0 }, uC1: col('#4a63ff'), uC2: col('#dcf3ff'), uEmber: col('#ff5a36')
        };
        const mat = new THREE.ShaderMaterial({
            uniforms: u, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
            vertexShader: `
                uniform float uTime, uProg, uPR, uSweep, uIntro, uMStr, uDim;
                uniform vec3 uMouse, uC1, uC2, uEmber;
                attribute vec3 p1, p2, p3, p4, p5;
                attribute float aRand;
                attribute vec4 aFlow;
                varying vec3 vCol; varying float vA;
                vec3 rotY(vec3 p, float a) { float c = cos(a), s = sin(a); return vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z); }
                vec3 rotX(vec3 p, float a) { float c = cos(a), s = sin(a); return vec3(p.x, c * p.y - s * p.z, s * p.y + c * p.z); }
                float laser() { return .43 + sin(uTime * 1.3) * .88; }
                float flowT() { return fract(aFlow.w + uTime * (.22 + aRand * .5) / max(length(aFlow.xyz), .04)); }
                vec3 chipP() { return position + aFlow.xyz * flowT(); }
                float pulse(vec3 q) { return uTime > 0. ? exp(-pow((length(q.xy) - fract(uTime * .26) * 4.4 + .5) * 2.6, 2.)) : 0.; }
                vec3 shape(float i) {
                    if (i < .5) {
                        if (aFlow.w < 0.) { vec3 p = rotY(position, uTime * .16); p.z *= .6; return p; }
                        vec3 q = chipP();
                        q.z += pulse(q) * (.12 + aRand * .5); // çekirdekten yayılan dalga tanecikleri yüzeyden kaldırır
                        vec3 p = rotX(rotY(q, -.3 + sin(uTime * .55) * .55), .42 + sin(uTime * .43) * .16);
                        p.y += sin(uTime * .9) * .07;
                        return p;
                    }
                    if (i < 1.5) { vec3 p = p1; p.y += sin(p.x * .8 + uTime * .7) * .12 + sin(p.z * 1.3 - uTime * .5) * .08; return p; }
                    if (i < 2.5) { vec3 p = p2.z > 5. ? vec3(p2.x, laser(), .16) : p2; return rotX(rotY(p, -.25 + sin(uTime * .45) * .3), .08); }
                    if (i < 3.5) return rotX(rotY(p3, sin(uTime * .5) * .6), .12);
                    if (i < 4.5) return rotX(rotY(p4, uTime * .06), .6);
                    return p5;
                }
                void main() {
                    float pr = clamp(uProg, 0., 5.);
                    float seg = min(floor(pr), 4.);
                    float d = aRand * .35;
                    float k = smoothstep(d, d + .65, pr - seg);
                    vec3 pos = mix(shape(seg), shape(seg + 1.), k);
                    float wBar = 1. - clamp(abs(pr - 2.), 0., 1.);
                    float wFlat = max(wBar, clamp(pr - 4., 0., 1.));
                    vec3 n = vec3(sin(aRand * 43. + uTime * .6), cos(aRand * 27. + uTime * .5), sin(aRand * 71. + uTime * .7));
                    pos += n * (mix(.03, .012, max(wFlat, 1. - clamp(pr * 2., 0., 1.))) + sin(k * 3.14159) * .8);
                    pos *= mix(.04, 1., uIntro);
                    vec4 wp = modelMatrix * vec4(pos, 1.);
                    vec2 dm = wp.xy - uMouse.xy;
                    float dist = length(dm);
                    wp.xy += dm / (dist + .001) * smoothstep(1.1, 0., dist) * .45 * uMStr;
                    vec4 mv = viewMatrix * wp;
                    gl_Position = projectionMatrix * mv;
                    gl_PointSize = 27. * (.55 + aRand * .9) * uPR / (-mv.z);
                    vec3 c = mix(uC1, uC2, smoothstep(-.2, 1.1, aRand + pos.y * .15));
                    float wTer = 1. - clamp(abs(pr - 1.), 0., 1.);
                    c = mix(c, uEmber, wTer * smoothstep(-1.4, -2.2, pos.y) * .95);
                    float isL = p2.z > 5. ? 1. : 0.;
                    float hot = wBar * max(isL, exp(-pow((p2.y - laser()) * 7., 2.)));
                    c = mix(c, uEmber * 1.25, hot);
                    // çip: yollarda koşan sinyal, yanıp sönen hücreler, çekirdekten yükselen ışık
                    float wChip = 1. - clamp(pr * 2., 0., 1.);
                    float lane = floor(aFlow.w), glow = 1.;
                    vec3 cp = chipP();
                    float sig = lane < 1. ? 0. : wChip * exp(-pow((fract(max(abs(cp.x), abs(cp.y)) * .55 + (mod(lane, 2.) * 2. - 1.) * uTime * .6 + lane * .37) - .5) * 8., 2.));
                    if (aFlow.z > .5) glow = pow(1. - flowT(), 1.5) * 1.1;
                    else if (lane == 0. && dot(aFlow.xyz, aFlow.xyz) == 0. && abs(position.z - .26) < .01) {
                        vec2 id = floor(position.xy / .26 + 2.);
                        glow = .25 + 1.5 * pow(.5 + .5 * sin(uTime * (1.6 + fract(id.x * .37 + id.y * .61) * 2.2) + id.x * 2.1 + id.y * 4.7), 2.);
                    }
                    if (aFlow.w >= 0.) glow += pulse(cp) * .9;
                    c = mix(c, vec3(1.), sig * .8);
                    float wGal = 1. - clamp(abs(pr - 4.), 0., 1.);
                    float wTxt = clamp(pr - 4., 0., 1.);
                    float sw = exp(-pow((wp.x - uSweep) * 1.4, 2.)) * wTxt;
                    vCol = c + sw * .9;
                    vA = (.34 + aRand * .6) * (1. + sw * 1.5 + wTer * .5 + wGal * .4 + wFlat * .35 + hot * .8 + sig * 2.2) * mix(1., glow, wChip) * uIntro * uDim;
                }`,
            fragmentShader: `
                varying vec3 vCol; varying float vA;
                void main() {
                    float a = smoothstep(.5, 0., length(gl_PointCoord - .5));
                    if (a < .01) discard;
                    gl_FragColor = vec4(vCol, a * a * vA);
                }`
        });
        const pts = new THREE.Points(geo, mat);
        pts.frustumCulled = false;
        scene.add(pts);

        // sahne başına konum ve genişlik
        const OFFD = [[2.3, .1], [0, -.55], [2.45, 0], [2.3, .85], [2.8, -.1], [0, .92]];
        const OFFM = [[0, 1.25], [0, 0], [0, 1.35], [0, .7], [0, 1.35], [0, 1.3]];
        const WID = [5.4, 0, 5.4, 6.4, 6.5, 9.6];

        // style.css'teki dikey düzen koşuluyla aynı olmalı
        const stacked = matchMedia('(max-width: 800px), (max-aspect-ratio: 5/4)');
        const ndc = new THREE.Vector2(), par = new THREE.Vector2(), ray = new THREE.Vector3(), mT = new THREE.Vector3();
        let hover = false;
        addEventListener('pointermove', e => { hover = true; ndc.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2); par.copy(ndc); });
        const out = () => { hover = false; par.set(0, 0); };
        root.addEventListener('pointerleave', out);
        for (const ev of ['pointerup', 'pointercancel']) addEventListener(ev, e => { if (e.pointerType !== 'mouse') out(); });
        addEventListener('resize', () => {
            renderer.setSize(innerWidth, innerHeight, false);
            camera.aspect = innerWidth / innerHeight;
            camera.updateProjectionMatrix();
        });

        // yavaş cihazda önce çözünürlüğü, sonra parçacık sayısını düşür
        let tier = 0, acc = 0, cnt = 0;
        const adapt = dt => {
            if (tier > 1 || dt > 250) return;
            acc += dt;
            if (++cnt < 80) return;
            const avg = acc / cnt; acc = cnt = 0;
            if (avg > 30) { if (tier++ === 0) { renderer.setPixelRatio(1); u.uPR.value = 1; } else geo.setDrawRange(0, N / 2); }
        };

        function render(time, dt, prog, heroK, panelK, lift) {
            adapt(dt);
            u.uTime.value = reduce ? 0 : time;
            u.uProg.value = prog;
            u.uDim.value = 1 - panelK * .5;
            const mob = stacked.matches, off = mob ? OFFM : OFFD, visW = visH * camera.aspect;
            const low = clamp((900 - innerHeight) / 260, 0, 1); // kısa ekranda logo küçülüp yukarı çıkar
            const fx = mob ? 1 : Math.min(1, visW / 10.6);
            const sc = i => (WID[i] ? Math.min(1, visW * .92 / WID[i]) : 1) * (i === 0 ? (mob ? 1 : .86) : i === 2 ? (mob ? .92 : .86) : i === 5 && !mob ? lerp(.84, .62, low) : 1);
            const stage = i => i === 0
                ? [lerp(0, off[0][0] * fx, heroK), lerp(0, off[0][1], heroK), lerp(visW * .8 / 4, mob ? Math.min(sc(0), .58) : sc(0), heroK)]
                : i === 3 ? [lerp(off[3][0] * fx, 0, panelK), lerp(off[3][1], .2, panelK), sc(3) * (1 + panelK * .5)]
                    : [off[i][0] * fx, off[i][1] + (i === 5 && !mob ? low * .75 : 0) + (mob && lift[i] ? lift[i] * visH : 0), sc(i)]; // dar ekranda şekil yazıyla birlikte kayar
            const s0 = Math.min(Math.floor(prog), 4), f = prog - s0, e = f * f * (3 - 2 * f), P = stage(s0), Q = stage(s0 + 1);
            pts.position.set(lerp(P[0], Q[0], e), lerp(P[1], Q[1], e), 0);
            pts.scale.setScalar(lerp(P[2], Q[2], e));
            const span = 4.4 * pts.scale.x, ph = (time / 4.2) % 1;
            u.uSweep.value = !reduce && ph < .6 ? pts.position.x + span * (ph / .6 * 2.6 - 1.3) : 99;
            ray.set(ndc.x, ndc.y, .5).unproject(camera).sub(camera.position).normalize();
            mT.copy(camera.position).addScaledVector(ray, -camera.position.z / ray.z);
            u.uMouse.value.lerp(mT, .2);
            u.uMStr.value = lerp(u.uMStr.value, hover && !reduce ? 1 : 0, .06);
            if (!reduce) {
                camera.position.x += (par.x * .55 - camera.position.x) * .04;
                camera.position.y += (par.y * .35 - camera.position.y) * .04;
            }
            camera.lookAt(0, 0, 0);
            renderer.render(scene, camera);
        }
        return { render, intro: u.uIntro };
    }

    /* ================= Giriş maskesi ================= */
    const mText = $('#mText'), meas = $('#measure'), mg = $('#mg');
    let origin = '0 0';
    // Yakınlaşma, kelimenin ortasına en yakın harf gövdesine nişan alır (boşluğa denk gelirse ekran kararırdı)
    function layoutMask() {
        const W = maskSvg.clientWidth || innerWidth, H = maskSvg.clientHeight || innerHeight, fs = Math.min(W * .33, H * .56);
        maskSvg.setAttribute('viewBox', `0 0 ${W} ${H}`);
        for (const r of [$('#mRect'), $('#cover')]) { r.setAttribute('width', W); r.setAttribute('height', H); }
        for (const t of [mText, meas]) { t.setAttribute('x', W / 2); t.setAttribute('y', H / 2); t.setAttribute('font-size', fs); }
        let ox = W / 2;
        const total = meas.getComputedTextLength(), c = document.createElement('canvas');
        c.width = Math.ceil(total + fs); c.height = Math.ceil(fs * 1.4);
        const g = c.getContext('2d');
        g.font = `700 ${fs}px "Inter Tight", "Inter", sans-serif`;
        if ('letterSpacing' in g) g.letterSpacing = `${-.04 * fs}px`;
        g.textBaseline = 'middle';
        g.fillText(LOGO, 0, c.height / 2);
        const ww = g.measureText(LOGO).width, row = g.getImageData(0, c.height >> 1, c.width, 1).data;
        let best = null, start = -1;
        for (let x = 0; x <= c.width; x++) {
            const on = x < c.width && row[x * 4 + 3] > 200;
            if (on && start < 0) start = x;
            if (!on && start >= 0) {
                const mid = (start + x) / 2;
                if (x - start > fs * .06 && (best === null || Math.abs(mid - ww / 2) < Math.abs(best - ww / 2))) best = mid;
                start = -1;
            }
        }
        if (best !== null && total > 0) ox = W / 2 - total / 2 + best * total / ww;
        origin = `${ox} ${H / 2}`;
    }

    /* ================= Sahneleri kur ================= */
    function build() {
        const gl = initGL();
        if (!gl) root.classList.add('no-gl');
        setProgress(100);
        const hero = { k: reduce ? 1 : 0 };
        const morph = [];
        const enter = (sel, end = 'top 15%') => morph.push(ScrollTrigger.create({ trigger: sel, start: 'top bottom', end }));

        // 1) yazının içinden geçiş, ardından isim
        if (!reduce) {
            layoutMask();
            ScrollTrigger.addEventListener('refreshInit', layoutMask);
            const chars = splitChars($('h1'));
            gsap.set(chars, { yPercent: 125 });
            gsap.set('.lead, .hero-copy .cta', { autoAlpha: 0 });
            gsap.timeline({ scrollTrigger: { trigger: '#home', start: 'top top', end: '+=170%', pin: true, scrub: .8, invalidateOnRefresh: true } })
                .to('.hint', { autoAlpha: 0, duration: .12 }, 0)
                .to(mg, { scale: 70, svgOrigin: () => origin, ease: 'power3.in', duration: 1 }, 0)
                .to(hero, { k: 1, duration: .5, ease: 'power2.inOut' }, .72)
                .to(maskSvg, { autoAlpha: 0, duration: .1, ease: 'none' }, .9)
                .to(chars, { yPercent: 0, stagger: .012, duration: .35, ease: 'power3.out' }, .95)
                .to('.lead, .hero-copy .cta', { autoAlpha: 1, duration: .25, stagger: .08 }, 1.12)
                .to({}, { duration: .4 });
        }

        // 2) Hakkımda: kelimeler kaydırdıkça yanar
        enter('#about-me');
        let about = null;
        if (!reduce) about = ScrollTrigger.create({ trigger: '#about-me', start: 'top top', end: '+=120%', pin: true });

        // 3) barkod
        enter('#experience');
        const rise = (els, trigger, start) => gsap.from(els, { opacity: 0, y: 46, stagger: .12, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger, start } });
        if (!reduce) $$('#experience .rise').forEach(p => rise(p, p, 'top 85%'));

        // kayan şerit
        const loop = gsap.to(mq, { xPercent: -50, duration: 28, ease: 'none', repeat: -1 });
        loop.totalTime(28 * 500);
        let boost = 0, dir = 1, skew = 0;
        ScrollTrigger.create({
            trigger: '.band', start: 'top bottom', end: 'bottom top',
            onUpdate: s => { const v = s.getVelocity(); dir = v < 0 ? -1 : 1; boost = Math.min(Math.abs(v) / 250, 7); }
        });

        // harf harf gelen başlıklar; dil değişince metin bozulmaz
        const reveals = [];
        const reveal = (el, trigger, start) => {
            if (reduce) return;
            const r = { el, on: false };
            reveals.push(r);
            gsap.set(el, { opacity: 0 });
            ScrollTrigger.create({
                trigger, start, once: true,
                onEnter: () => {
                    r.on = true;
                    gsap.set(el, { opacity: 1 });
                    gsap.from(splitChars(el), { yPercent: 125, stagger: .025, duration: 1.1, ease: 'expo.out' });
                }
            });
        };

        // 4) </> ve yatay pencereler
        enter('#what-i-do');
        reveal($('#what-i-do h2'), '#what-i-do', 'top 45%');
        const track = $('#track'), panels = $$('.panel', track);
        const near = ScrollTrigger.create({ trigger: '#features', start: 'top 90%', end: 'top top' });
        const dist = () => Math.max(0, track.scrollWidth - innerWidth);
        if (!reduce) gsap.to(track, {
            x: () => -dist(), ease: 'none',
            scrollTrigger: {
                trigger: '#features', start: 'top top', end: () => '+=' + dist() * 1.15, pin: true, scrub: .8, invalidateOnRefresh: true,
                onUpdate: s => { skew = clamp(s.getVelocity() / -300, -8, 8); }
            }
        });
        const coverflow = () => {
            const vw = innerWidth, small = vw < 800;
            for (const p of panels) {
                const r = p.getBoundingClientRect(), c = clamp(((r.left + r.width / 2) / vw - .5) * 2, -1.4, 1.4);
                gsap.set(p, { rotationY: c * (small ? -9 : -20), z: -Math.abs(c) * (small ? 70 : 150), skewX: skew, transformPerspective: 1600 });
            }
            skew *= .9;
        };

        // 5) galaksi
        enter('#my-goals');
        reveal($('#my-goals h2'), '#my-goals h2', 'top 85%');
        if (!reduce) $$('.goal').forEach(g => rise(g, g, 'top 90%'));

        // 6) final
        enter('#contact', 'top 20%');
        reveal($('#contact h2'), '#contact', 'top 45%');
        if (!reduce) rise('#contact .rise', '#contact', 'top 45%');

        afterLang = () => {
            // görünmüş başlıklar yeni dilde yeniden canlanır
            for (const r of reveals) if (r.on) gsap.from(splitChars(r.el), { yPercent: 125, stagger: .02, duration: .8, ease: 'expo.out' });
            ScrollTrigger.refresh();
        };

        // tek döngü: parçacıklar, kelimeler, pencereler, yağmur, şerit
        const nebula = $('.nebula'), sideA = $('#experience'), sideB = $('#my-goals');
        let prog = 0, lit = 0, lastSnip = 0;
        gsap.ticker.add((time, dt) => {
            const target = morph.reduce((a, s) => a + s.progress, 0);
            prog = reduce ? Math.round(target) : prog + (target - prog) * .08;
            const panelK = near.progress * (1 - morph[3].progress);
            const up = el => Math.max(0, -el.getBoundingClientRect().top / innerHeight);
            if (gl) gl.render(time, dt, prog, hero.k, panelK, { 2: up(sideA), 4: up(sideB) });
            nebula.style.opacity = (lerp(1, .32, hero.k) + morph[4].progress * .4).toFixed(3);

            lit = reduce ? 1 : lit + (about.progress * 1.12 - lit) * .12;
            const n = lit * (wordEls.length + 4);
            if (Math.abs(n - wordsLit) > .01) { wordsLit = n; wordEls.forEach((w, i) => { w.style.opacity = clamp((n - i) / 4, .2, 1); }); }

            const tr = track.getBoundingClientRect();
            if (!reduce && tr.bottom > 0 && tr.top < innerHeight) {
                coverflow();
                if (time - lastRain > .05) { lastRain = time; stepRain(); }
                if (time - lastSnip > 6) { lastSnip = time; showSnippet(); }
            }
            boost *= .93;
            loop.timeScale(reduce ? 0 : dir * (1 + boost));
        });

        ScrollTrigger.refresh();

        // başka bir sayfadan #contact gibi bir bağlantıyla gelindiyse doğrudan oraya
        if (location.hash.length > 1 && document.getElementById(location.hash.slice(1))) goTo(location.hash, true);

        gsap.delayedCall(reduce ? 0 : .7, () => {
            gsap.to(loader, { clipPath: 'inset(0 0 100% 0)', duration: reduce ? 0 : 1.1, ease: 'expo.inOut', onComplete: () => loader.remove() });
            if (reduce) return;
            if (gl) gsap.to(gl.intro, { value: 1, duration: 2.4, ease: 'expo.out', delay: .3 });
            gsap.delayedCall(.7, () => { if (lenis) lenis.start(); });
        });
    }

    const fonts = document.fonts
        ? Promise.all(['700 100px "Inter Tight"', '500 100px "Inter Tight"'].map(f => document.fonts.load(f, 'USLUmehtığş</>.'))).catch(() => { })
        : Promise.resolve();
    Promise.race([fonts, new Promise(r => setTimeout(r, 3000))]).then(() => {
        setProgress(64);
        requestAnimationFrame(() => {
            try { build(); }
            catch (e) { // beklenmedik bir hatada içerik yine de okunur kalsın
                console.error(e);
                ScrollTrigger.getAll().forEach(t => t.kill(true));
                gsap.set('h1 .char, .lead, .cta, .reveal, .rise', { clearProps: 'all' });
                root.classList.add('flat', 'no-gl');
                loader.remove();
                if (lenis) lenis.start();
            }
        });
    });
})();
