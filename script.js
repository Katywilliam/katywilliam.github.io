/* ===================================
   MARIE LOUISE CATHÉRINE WILLIAM — PORTFOLIO
   script.js
=================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ------ TRADUCTIONS FR / EN ------ */
  const translations = {
    fr: {
      nav_about:     'À propos',
      nav_skills:    'Compétences',
      nav_projects:  'Projets',
      nav_parcours:  'Parcours',
      nav_contact:   'Contact',
      status:        '',
      hero_line1:    'Marie Louise Cathérine William',
      hero_sub:      "Développeuse web full-stack passionnée par la création d'expériences numériques utiles et bien conçues — de la base de données à l'interface.",
      hero_cta1:     'Voir mes projets',
      hero_cta2:     'Me contacter',
      hero_title:    'Développeuse Full-Stack',
      hero_location: 'Dakar, Sénégal',
      about_label:   'À propos',
      about_title:   'Code, design & passion du web',
      about_p1:      "Étudiante en L3 Informatique à l'UNCHK de Dakar, je conçois des applications web robustes et intuitives, avec une attention particulière à l'expérience utilisateur et à la qualité du code.",
      about_p2:      "Mon projet phare TerangaService reflète ma capacité à gérer un produit full-stack de bout en bout — de la modélisation de base de données à l'interface responsive, en passant par l'architecture Laravel.",
      about_p3:      "Parallèlement à mes études, j'ai développé des compétences en marketing digital et e-commerce, ce qui me permet d'adopter une vision globale des projets numériques.",
      stat1_n: '28+', stat1_d: 'Vues Blade développées',
      stat2_n: '3',   stat2_d: 'Rôles utilisateurs gérés',
      stat3_n: 'L3',  stat3_d: 'Informatique · UNCHK',
      stat4_n: '100%',stat4_d: 'Projets livrés sur GitHub',
      cert_title:    'Certifications',
      skills_label:  'Compétences',
      skills_title:  'Ma stack technique',
      skills_desc:   "Un ensemble de technologies maîtrisées, du back-end robuste à l'interface élégante.",
      proj_label:    'Projets',
      proj_title:    "Ce que j'ai construit",
      proj1_badge:   'Projet phare',
      proj1_desc:    "Plateforme de mise en relation entre clients et prestataires de services à domicile (plombiers, électriciens, cuisiniers…) à Dakar. Architecture Laravel 10 multi-rôles, dashboard admin Chart.js, chatbot IA, interface responsive Bootstrap 5.",
      proj2_badge:   'Projet web',
      proj2_desc:    "Plateforme e-commerce de mode & accessoires luxe multi-pages — catalogue femme, homme, accessoires, panier, inscription et contact. Design immersif palette or & noir, typographie Playfair Display.",
      proj_github:   'GitHub',
      proj_demo:     'Démo',
      parc_label:    'Parcours',
      parc_title:    'Mon chemin',
      contact_label: 'Contact',
      contact_title: 'Travaillons ensemble',
      contact_sub:   "Je suis disponible pour un stage en développement web. N'hésitez pas à me contacter pour échanger sur votre projet.",
      contact_mail:  'katywilliam307@gmail.com',
      contact_gh:    'github.com/Katywilliam',
      form_name:     'Prénom & Nom',
      form_email:    'Email',
      form_subject:  'Sujet',
      form_message:  'Votre message',
      form_send:     'Envoyer le message',
      form_ok:       'Message envoyé ! Je vous répondrai dans les meilleurs délais.',
      footer_copy:   '© 2025 Marie Louise Cathérine William — Développeuse Web Full-Stack',
      footer_top:    'Haut de page',
    },
    en: {
      nav_about:     'About',
      nav_skills:    'Skills',
      nav_projects:  'Projects',
      nav_parcours:  'Journey',
      nav_contact:   'Contact',
      status:        '',
      hero_line1:    'Marie Louise Cathérine William',
      hero_sub:      "Full-stack web developer passionate about building useful, well-crafted digital experiences — from the database to the interface.",
      hero_cta1:     'See my projects',
      hero_cta2:     'Get in touch',
      hero_title:    'Full-Stack Developer',
      hero_location: 'Dakar, Senegal',
      about_label:   'About',
      about_title:   'Code, design & passion for the web',
      about_p1:      "I'm a third-year Computer Science student at UNCHK in Dakar, building robust and intuitive web applications with a strong focus on user experience and code quality.",
      about_p2:      "My flagship project TerangaService demonstrates my ability to manage a full-stack product end-to-end — from database modeling to responsive UI, through Laravel architecture.",
      about_p3:      "Alongside my studies, I have developed skills in digital marketing and e-commerce, giving me a holistic view of digital projects.",
      stat1_n: '28+', stat1_d: 'Blade views developed',
      stat2_n: '3',   stat2_d: 'User roles managed',
      stat3_n: 'L3',  stat3_d: 'Computer Science · UNCHK',
      stat4_n: '100%',stat4_d: 'Projects shipped on GitHub',
      cert_title:    'Certifications',
      skills_label:  'Skills',
      skills_title:  'My tech stack',
      skills_desc:   'A set of mastered technologies, from solid back-end to polished front-end.',
      proj_label:    'Projects',
      proj_title:    "What I've built",
      proj1_badge:   'Main project',
      proj1_desc:    'A platform connecting clients with verified home service providers (plumbers, electricians, cooks…) in Dakar. Laravel 10 multi-role architecture, Chart.js admin dashboard, AI chatbot, responsive Bootstrap 5 UI.',
      proj2_badge:   'Web project',
      proj2_desc:    'Multi-page luxury fashion e-commerce platform — women, men, accessories, cart, signup and contact pages. Immersive design with gold & black palette, Playfair Display typography and polished CSS animations.',
      proj_github:   'GitHub',
      proj_demo:     'Live Demo',
      parc_label:    'Journey',
      parc_title:    'My path',
      contact_label: 'Contact',
      contact_title: "Let's work together",
      contact_sub:   'Have a project idea, a question or an opportunity? Feel free to get in touch.',
      contact_mail:  'katywilliam307@gmail.com',
      contact_gh:    'github.com/Katywilliam',
      form_name:     'Full Name',
      form_email:    'Email',
      form_subject:  'Subject',
      form_message:  'Your message',
      form_send:     'Send message',
      form_ok:       "Message sent! I'll get back to you as soon as possible.",
      footer_copy:   '© 2025 Marie Louise Cathérine William — Full-Stack Web Developer',
      footer_top:    'Back to top',
    }
  };

  let currentLang = 'fr';

  // Met à jour le texte sans toucher aux SVG ni aux enfants complexes
  function setTranslation(el, text) {
    // Si l'élément a des enfants SVG ou autres éléments → cherche un noeud texte direct
    const hasChildElements = Array.from(el.childNodes).some(n => n.nodeType === 1);
    if (hasChildElements) {
      // Cherche un noeud texte direct (pas dans un enfant)
      let textNode = Array.from(el.childNodes).find(n => n.nodeType === 3 && n.textContent.trim());
      if (textNode) {
        textNode.textContent = text;
      } else {
        // Cherche un <span> enfant direct dédié à la traduction
        const span = el.querySelector('span[data-i18n]');
        if (span) span.textContent = text;
      }
    } else {
      el.textContent = text;
    }
  }

  function applyLang(lang) {
    const t = translations[lang];
    if (!t) return;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (t[key] !== undefined) setTranslation(el, t[key]);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (t[key] !== undefined) el.placeholder = t[key];
    });
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });
    document.documentElement.lang = lang;
    currentLang = lang;
  }

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang));
  });

  applyLang('fr');

  /* ------ NAVBAR SCROLL ------ */
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
      updateActiveNav();
    }, { passive: true });
  }

  /* ------ BURGER MENU MOBILE ------ */
  const burger = document.querySelector('.burger');
  const mobileMenu = document.querySelector('.nav-mobile-menu');
  if (burger && mobileMenu) {
    burger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
    document.querySelectorAll('.nav-mobile-menu a').forEach(a => {
      a.addEventListener('click', () => mobileMenu.classList.remove('open'));
    });
  }

  /* ------ LIEN ACTIF DANS LA NAV ------ */
  function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.scrollY + 90;
    sections.forEach(s => {
      const id = s.getAttribute('id');
      const link = document.querySelector('.nav-links a[href="#' + id + '"]');
      if (link) {
        link.classList.toggle('active', scrollY >= s.offsetTop && scrollY < s.offsetTop + s.offsetHeight);
      }
    });
  }

  /* ------ BARRES DE COMPÉTENCES ------ */
  const heroCard = document.querySelector('.hero-card');
  if (heroCard) {
    const animateBars = () => {
      heroCard.querySelectorAll('.skill-bar-fill').forEach(fill => {
        fill.style.width = fill.dataset.width || '0%';
      });
    };
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries, obs) => {
        entries.forEach(e => { if (e.isIntersecting) { animateBars(); obs.unobserve(e.target); } });
      }, { threshold: 0.1 }).observe(heroCard);
    } else {
      animateBars(); // fallback navigateurs anciens
    }
  }

  /* ------ FORMULAIRE DE CONTACT ------ */
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('.btn-send');
      const originalHTML = btn.innerHTML;
      btn.innerHTML = '<span>Envoi en cours…</span>';
      btn.disabled = true;
      setTimeout(() => {
        form.reset();
        btn.innerHTML = originalHTML;
        btn.disabled = false;
        applyLang(currentLang);
        const success = document.getElementById('form-success');
        if (success) {
          success.style.display = 'block';
          setTimeout(() => { success.style.display = 'none'; }, 5000);
        }
      }, 1200);
    });
  }

  /* ------ SMOOTH SCROLL ------ */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        window.scrollTo({ top: target.offsetTop - 68, behavior: 'smooth' });
        // Fermer le menu mobile si ouvert
        if (mobileMenu) mobileMenu.classList.remove('open');
      }
    });
  });

});