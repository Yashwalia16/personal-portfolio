(function () {
      'use strict';

      if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
      }

      // Dynamic copyright year
      const yearEl = document.getElementById('copyright-year');
      if (yearEl) yearEl.textContent = String(new Date().getFullYear());

      // Toast helper
      const toastEl = document.getElementById('toast');
      let toastTimer = null;
      function showToast(msg) {
        if (!toastEl) return;
        toastEl.textContent = msg;
        toastEl.classList.remove('opacity-0', 'translate-y-4');
        toastEl.classList.add('opacity-100', 'translate-y-0');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
          toastEl.classList.add('opacity-0', 'translate-y-4');
          toastEl.classList.remove('opacity-100', 'translate-y-0');
        }, 3000);
      }

      const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isMobile = window.innerWidth < 768;

      /* ============================================================
         1. CALM, SUBTLE THREE.JS MONOCHROME BACKDROP
      ============================================================ */
      const canvas = document.getElementById('studio-canvas');
      if (canvas && window.THREE && !prefersReducedMotion) {
        try {
          const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
          renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
          renderer.setSize(window.innerWidth, window.innerHeight);
          renderer.setClearColor(0x000000, 1);

          const scene = new THREE.Scene();
          scene.fog = new THREE.FogExp2(0x000000, 0.08);

          const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 60);
          camera.position.set(0, 1.2, 9);

          const grid = new THREE.GridHelper(32, 32, 0x222222, 0x111111);
          grid.position.y = -2.8;
          scene.add(grid);

          const count = isMobile ? 45 : 95;
          const pos = new Float32Array(count * 3);
          for (let i = 0; i < count; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 18;
            pos[i * 3 + 1] = (Math.random() - 0.4) * 9;
            pos[i * 3 + 2] = (Math.random() - 0.5) * 14;
          }
          const geo = new THREE.BufferGeometry();
          geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
          const mat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.028, transparent: true, opacity: 0.28 });
          const motes = new THREE.Points(geo, mat);
          scene.add(motes);

          const clock = new THREE.Clock();
          function renderLoop() {
            requestAnimationFrame(renderLoop);
            const t = clock.getElapsedTime();
            motes.rotation.y = t * 0.01;
            renderer.render(scene, camera);
          }
          renderLoop();

          window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
          });
        } catch (err) {
          // Graceful fallback if WebGL unavailable
        }
      }

      /* ============================================================
         2. AUTO-GENERATE & DOWNLOAD PDF RESUME FROM WEBSITE DATA
      ============================================================ */
      function generateAndDownloadResume() {
        try {
          if (window.jspdf && window.jspdf.jsPDF) {
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF({ unit: 'pt', format: 'a4' });
            const pageW = 595.28;
            const margin = 46;
            const maxW = pageW - margin * 2;
            let y = 50;

            // Header Block
            doc.setTextColor(0, 0, 0);
            doc.setFont('helvetica', 'bold');
            doc.setFontSize(22);
            doc.text('YASH WALIA', margin, y);
            y += 17;

            doc.setFont('helvetica', 'normal');
            doc.setFontSize(10.5);
            doc.setTextColor(55, 55, 55);
            doc.text('B.Tech Computer Science Undergraduate  |  DIT University, Dehradun, Uttarakhand', margin, y);
            y += 14;

            doc.setFontSize(9.2);
            doc.setTextColor(75, 75, 75);
            doc.text('yashwalia0616@gmail.com   |   github.com/Yashwalia16   |   linkedin.com/in/yash-walia-165877303', margin, y);
            y += 12;

            doc.setDrawColor(0, 0, 0);
            doc.setLineWidth(1.4);
            doc.line(margin, y, pageW - margin, y);
            y += 22;

            function addSection(title) {
              doc.setFont('helvetica', 'bold');
              doc.setFontSize(10);
              doc.setTextColor(0, 0, 0);
              doc.text(title.toUpperCase(), margin, y);
              y += 5;
              doc.setDrawColor(165, 165, 165);
              doc.setLineWidth(0.6);
              doc.line(margin, y, pageW - margin, y);
              y += 14;
            }

            function addWrapped(text, x, fontSize, color, lineGap) {
              doc.setFont('helvetica', 'normal');
              doc.setFontSize(fontSize);
              doc.setTextColor(color, color, color);
              const lines = doc.splitTextToSize(text, maxW - (x - margin));
              doc.text(lines, x, y);
              y += lines.length * lineGap;
            }

            // Profile Summary
            addSection('Profile Summary');
            addWrapped(
              'Third-year B.Tech Computer Science undergraduate at DIT University, Dehradun, focused on Artificial Intelligence, Machine Learning, Deep Learning, Python, and Web Development. Student leader serving as Chairperson of the DITU ACM Student Chapter (2026–2027), with hands-on experience in frontend development, GitHub repository management, team coordination, and cPanel deployment.',
              margin, 9.5, 45, 13
            );
            y += 12;

            // Education
            addSection('Education');
            doc.setFont('helvetica', 'bold');
            doc.setFontSize(10);
            doc.setTextColor(0, 0, 0);
            doc.text('DIT University, Dehradun, Uttarakhand', margin, y);
            doc.setFont('helvetica', 'normal');
            doc.setFontSize(9.2);
            doc.setTextColor(80, 80, 80);
            doc.text('Currently Third Year', pageW - margin, y, { align: 'right' });
            y += 13;
            doc.setFontSize(9.5);
            doc.setTextColor(55, 55, 55);
            doc.text('Bachelor of Technology (B.Tech) — Computer Science', margin, y);
            y += 17;

            doc.setFont('helvetica', 'bold');
            doc.setFontSize(10);
            doc.setTextColor(0, 0, 0);
            doc.text('Olympus High, Dehradun, Uttarakhand', margin, y);
            doc.setFont('helvetica', 'normal');
            doc.setFontSize(9.2);
            doc.setTextColor(80, 80, 80);
            doc.text('Schooling', pageW - margin, y, { align: 'right' });
            y += 13;
            doc.setFontSize(9.5);
            doc.setTextColor(55, 55, 55);
            doc.text('School Education — School Headboy (2023–2024)', margin, y);
            y += 22;

            // Technical Skills
            addSection('Technical Skills');
            const skills = [
              ['Programming Languages:', 'C, Java, Python, R, JavaScript'],
              ['Web Development:', 'HTML5, CSS3, JavaScript'],
              ['Tools & Platforms:', 'Git, GitHub, cPanel'],
              ['DSA & Core Concepts:', 'Data Structures, Graph Algorithms'],
              ['Areas of Interest:', 'Artificial Intelligence (AI), Machine Learning (ML), Deep Learning (DL), Python, Development, Web Development'],
            ];
            skills.forEach(([label, val]) => {
              doc.setFont('helvetica', 'bold');
              doc.setFontSize(9.5);
              doc.setTextColor(0, 0, 0);
              doc.text(label, margin, y);
              const labelW = doc.getTextWidth(label) + 6;
              doc.setFont('helvetica', 'normal');
              doc.setTextColor(50, 50, 50);
              const lines = doc.splitTextToSize(val, maxW - labelW);
              doc.text(lines, margin + labelW, y);
              y += lines.length * 13 + 3;
            });
            y += 10;

            // Featured Project
            addSection('Featured Project');
            doc.setFont('helvetica', 'bold');
            doc.setFontSize(10);
            doc.setTextColor(0, 0, 0);
            doc.text('DITU ACM Student Chapter — Official Website', margin, y);
            doc.setFont('helvetica', 'normal');
            doc.setFontSize(9);
            doc.setTextColor(80, 80, 80);
            doc.text('https://ditu.acm.org/', pageW - margin, y, { align: 'right' });
            y += 13;
            const projBullets = [
              'Developed frontend components using HTML, CSS, and JavaScript for the chapter’s official web platform.',
              'Managed the GitHub repository (github.com/Yashwalia16/Ditu-acm-website) and integrated collaborative team contributions.',
              'Managed website deployment, hosting, and ongoing structural maintenance through cPanel.',
            ];
            projBullets.forEach((b) => {
              doc.setFont('helvetica', 'normal');
              doc.setFontSize(9.3);
              doc.setTextColor(45, 45, 45);
              doc.text('•', margin + 2, y);
              const lines = doc.splitTextToSize(b, maxW - 14);
              doc.text(lines, margin + 12, y);
              y += lines.length * 12.5 + 2;
            });
            y += 10;

            // Leadership & Experience
            addSection('Leadership & Experience');
            const roles = [
              {
                title: 'Chairperson — DITU ACM Student Chapter',
                period: '2026–2027',
                bullets: [
                  'Leading student chapter initiatives, coordinating the core team, and supporting technical workshops and events.',
                  'Encouraging student participation and guiding collaborative chapter activities and growth.',
                ],
              },
              {
                title: 'Head of Public Relations — DITU ACM Student Chapter',
                period: '2025–2026',
                bullets: [
                  'Managed chapter communication, outreach, event publicity, and promotional initiatives.',
                  'Supported student engagement and chapter visibility across campus events.',
                ],
              },
              {
                title: 'Core Member — DIT University ACM Student Chapter',
                period: '2024–2025',
                bullets: [
                  'Collaborated with the team on student technical events and supported day-to-day chapter execution.',
                ],
              },
              {
                title: 'School Headboy — Olympus High, Dehradun',
                period: '2023–2024',
                bullets: [
                  'Represented the student body, coordinated school-level events, and fostered teamwork and campus initiatives.',
                ],
              },
            ];

            roles.forEach((role) => {
              doc.setFont('helvetica', 'bold');
              doc.setFontSize(9.8);
              doc.setTextColor(0, 0, 0);
              doc.text(role.title, margin, y);
              doc.setFont('helvetica', 'normal');
              doc.setFontSize(9);
              doc.setTextColor(80, 80, 80);
              doc.text(role.period, pageW - margin, y, { align: 'right' });
              y += 13;
              role.bullets.forEach((b) => {
                doc.setFont('helvetica', 'normal');
                doc.setFontSize(9.2);
                doc.setTextColor(45, 45, 45);
                doc.text('•', margin + 2, y);
                const lines = doc.splitTextToSize(b, maxW - 14);
                doc.text(lines, margin + 12, y);
                y += lines.length * 12 + 2;
              });
              y += 6;
            });

            // Footer line inside PDF
            y = Math.max(y + 10, 785);
            doc.setDrawColor(210, 210, 210);
            doc.setLineWidth(0.5);
            doc.line(margin, y - 12, pageW - margin, y - 12);
            doc.setFont('helvetica', 'normal');
            doc.setFontSize(8.2);
            doc.setTextColor(120, 120, 120);
            doc.text('Yash Walia  •  B.Tech Computer Science  •  DIT University, Dehradun', margin, y);
            doc.text('Project: ditu.acm.org', pageW - margin, y, { align: 'right' });

            doc.save('Yash_Walia_Resume.pdf');
            showToast('Downloaded Yash_Walia_Resume.pdf');
            return;
          }
        } catch (err) {
          // Fallback below
        }

        const fallbackText = [
          'YASH WALIA',
          'B.Tech Computer Science Undergraduate | DIT University, Dehradun',
          'Email: yashwalia0616@gmail.com | GitHub: https://github.com/Yashwalia16 | LinkedIn: https://www.linkedin.com/in/yash-walia-165877303/',
          '',
          'SUMMARY',
          'Third-year B.Tech Computer Science undergraduate at DIT University, Dehradun, focused on AI, ML, Deep Learning, Python, and Web Development. Chairperson of DITU ACM Student Chapter (2026–2027).',
          '',
          'EDUCATION',
          '- DIT University, Dehradun: B.Tech Computer Science (Third Year)',
          '- Olympus High, Dehradun: School Education (Headboy, 2023–2024)',
          '',
          'TECHNICAL SKILLS',
          '- Languages: C, Java, Python, R, JavaScript',
          '- Web: HTML5, CSS3, JavaScript',
          '- Tools: Git, GitHub, cPanel',
          '- DSA & Core Concepts: Data Structures, Graph Algorithms',
          '- Interests: AI, ML, Deep Learning, Python, Development, Web Development',
          '',
          'FEATURED PROJECT',
          '- DITU ACM Student Chapter Official Website (https://ditu.acm.org/)',
          '  Source: https://github.com/Yashwalia16/Ditu-acm-website',
          '',
          'LEADERSHIP & EXPERIENCE',
          '- 2026–2027: Chairperson, DITU ACM Student Chapter',
          '- 2025–2026: Head of Public Relations, DITU ACM Student Chapter',
          '- 2024–2025: Core Member, DIT University ACM Student Chapter',
          '- 2023–2024: School Headboy, Olympus High, Dehradun',
        ].join('\n');
        const blob = new Blob([fallbackText], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Yash_Walia_Resume.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast('Downloaded Yash_Walia_Resume.txt');
      }

      const heroResumeBtn = document.getElementById('hero-download-resume-btn');
      const sectionResumeBtn = document.getElementById('resume-download-btn');
      const modalDownloadResumeBtn = document.getElementById('modal-download-resume-btn');
      const resumePreviewBtn = document.getElementById('resume-preview-btn');
      const resumeModal = document.getElementById('resume-modal');
      const resumeModalClose = document.getElementById('resume-modal-close');

      if (heroResumeBtn) heroResumeBtn.addEventListener('click', generateAndDownloadResume);
      if (sectionResumeBtn) sectionResumeBtn.addEventListener('click', generateAndDownloadResume);
      if (modalDownloadResumeBtn) modalDownloadResumeBtn.addEventListener('click', generateAndDownloadResume);

      function openResumeModal() {
        if (!resumeModal) return;
        resumeModal.classList.remove('hidden');
        resumeModal.classList.add('flex');
        document.body.style.overflow = 'hidden';
      }
      function closeResumeModal() {
        if (!resumeModal) return;
        resumeModal.classList.add('hidden');
        resumeModal.classList.remove('flex');
        document.body.style.overflow = '';
      }
      if (resumePreviewBtn) resumePreviewBtn.addEventListener('click', openResumeModal);
      if (resumeModalClose) resumeModalClose.addEventListener('click', closeResumeModal);
      if (resumeModal) {
        resumeModal.addEventListener('click', (e) => {
          if (e.target === resumeModal) closeResumeModal();
        });
      }
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeResumeModal();
      });

      /* ============================================================
         3. COPY EMAIL BUTTON
      ============================================================ */
      const copyEmailBtn = document.getElementById('copy-email-btn');
      if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', () => {
          const email = 'yashwalia0616@gmail.com';
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(email).then(() => {
              showToast('Copied: ' + email);
            }).catch(() => {
              const ta = document.createElement('textarea');
              ta.value = email;
              document.body.appendChild(ta);
              ta.select();
              document.execCommand('copy');
              document.body.removeChild(ta);
              showToast('Copied: ' + email);
            });
          } else {
            const ta = document.createElement('textarea');
            ta.value = email;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
            showToast('Copied: ' + email);
          }
        });
      }

      /* ============================================================
         4. SUBTLE 3D TILT ON BROWSER MOCKUP
      ============================================================ */
      const browserMockup = document.getElementById('browser-mockup');
      if (browserMockup && !isMobile && !prefersReducedMotion) {
        browserMockup.addEventListener('mousemove', (e) => {
          const rect = browserMockup.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;
          browserMockup.style.transform = `rotateY(${x * 7}deg) rotateX(${-y * 5}deg)`;
        });
        browserMockup.addEventListener('mouseleave', () => {
          browserMockup.style.transform = 'rotateY(0deg) rotateX(0deg)';
        });
      }

      /* ============================================================
         5. NAVBAR SCROLL STATE & MOBILE MENU
      ============================================================ */
      const navbar = document.getElementById('navbar');
      const navLinks = document.querySelectorAll('.nav-link');
      const sections = document.querySelectorAll('main section[id]');

      function onScrollUI() {
        const y = window.scrollY;
        if (navbar) {
          if (y > 36) navbar.classList.add('scrolled');
          else navbar.classList.remove('scrolled');
        }
        let currentId = 'home';
        sections.forEach((sec) => {
          if (y >= sec.offsetTop - 220) currentId = sec.id;
        });
        navLinks.forEach((link) => {
          const href = link.getAttribute('href') || '';
          if (href === '#' + currentId) {
            link.classList.add('active', 'text-white');
            link.classList.remove('text-secondary');
          } else {
            link.classList.remove('active', 'text-white');
            link.classList.add('text-secondary');
          }
        });
      }
      window.addEventListener('scroll', onScrollUI, { passive: true });
      onScrollUI();

      const mobileMenuBtn = document.getElementById('mobile-menu-btn');
      const mobileMenuClose = document.getElementById('mobile-menu-close');
      const mobileMenu = document.getElementById('mobile-menu');
      const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

      if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
          mobileMenu.classList.remove('hidden');
          mobileMenu.classList.add('flex');
          mobileMenuBtn.setAttribute('aria-expanded', 'true');
        });
      }
      function closeMobileMenu() {
        if (!mobileMenu) return;
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('flex');
        if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
      }
      if (mobileMenuClose) mobileMenuClose.addEventListener('click', closeMobileMenu);
      mobileNavLinks.forEach((link) => link.addEventListener('click', closeMobileMenu));

      const backToTopBtn = document.getElementById('back-to-top-btn');
      if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      }

      /* ============================================================
         6. SMOOTH ENTRANCE & SCROLL REVEALS
      ============================================================ */
      if (window.gsap && window.ScrollTrigger && !prefersReducedMotion) {
        gsap.registerPlugin(ScrollTrigger);
        gsap.from(['#hero-title', '#hero-subtitle', '#hero-interests', '#hero-ctas'], {
          y: 18,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
        });
        gsap.from('#portrait-wrapper', {
          x: 32,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          delay: 0.12,
        });
        document.querySelectorAll('.reveal-block').forEach((el) => {
          gsap.from(el, {
            y: 22,
            opacity: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          });
        });
      }
    })();
