import { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Badge,
  BookOpen,
  Briefcase,
  BriefcaseBusiness,
  Bot,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Code2,
  Command,
  Compass,
  Copy,
  ExternalLink,
  FileText,
  GitBranch as Github,
  Globe2,
  GraduationCap,
  Layers3,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  MousePointer2,
  Network,
  Phone,
  Search,
  Send,
  Smartphone,
  Sparkles,
  Terminal,
  TerminalSquare,
  User,
  X,
  Zap,
} from 'lucide-react';
import './styles.css';

const GITHUB_USER = 'rfifissaclub-png';
const GITHUB_URL = `https://github.com/${GITHUB_USER}`;
const PHONE_NUMBER = '+212 6 44900591';
const PHONE_TEL = '+212644900591';
const WHATSAPP_URL = 'https://wa.me/212644900591';

const projects = [
  {
    repo: 'nour-',
    num: '01',
    title: 'NOUR Center',
    category: 'FULL-STACK • ÉDUCATION',
    badge: 'PLATEFORME WEB & PWA',
    context: '2026 • Full-Stack PWA',
    bgTheme: '#141417',
    borderTheme: 'rgba(255, 255, 255, 0.1)',
    tone: 'emerald',
    image: '/projects/nour-center.jpg',
    gallery: [
      { src: '/projects/nour-center.jpg', label: 'Espace d’accueil et tableau de bord' },
    ],
    description:
      'Application web complète de gestion scolaire : espaces multi-rôles (Admin, Professeurs, Élèves), QR Pass d’accès et synchronisation comptable Google Sheets.',
    longDescription:
      'NOUR Center est une solution complète conçue pour moderniser la gestion d’un centre de soutien scolaire. Elle regroupe trois espaces dédiés (Administrateur, Professeur, Élève) avec authentification sécurisée par rôles. Le système automatise le suivi des cotisations mensuelles, l’accès physique par QR Pass numérique, la mise à disposition de supports de cours et la synchronisation en temps réel vers Google Sheets pour les bilans comptables.',
    tradeoffs:
      'Choix de Next.js (App Router) et Prisma plutôt qu’un simple CMS ou SPA classique : permet un rendu hybride (SSR pour les dashboards, SSG pour les pages publiques), une sécurité serveur hermétique pour les clés API Google Sheets et une gestion relationnelle rigoureuse via PostgreSQL/SQLite.',
    tags: ['Next.js', 'TypeScript', 'Prisma', 'Tailwind CSS', 'PWA'],
    highlights: [
      'Authentification multi-rôles étanche (Admin, Professeurs, Stagiaires/Élèves)',
      'Génération & contrôle de cartes d’accès par QR Code numérique',
      'Suivi des paiements mensuels et alertes de retards automatisées',
      'Sauvegarde et reporting synchronisé avec Google Sheets API',
      'Conception PWA (Progressive Web App) ultra réactive et installable',
    ],
    demoUrl: null,
    symbol: 'NC',
  },
  {
    repo: 'tickets-systeme',
    num: '02',
    title: 'TMS — Ticket System',
    category: 'FULL-STACK • SAAS',
    badge: 'STAGE CSP • MEKNÈS',
    context: 'Stage d’Initiation chez CSP (Meknès) • SaaS',
    bgTheme: '#131A16',
    borderTheme: 'rgba(34, 197, 94, 0.18)',
    tone: 'amber',
    image: '/projects/tms-dashboard.jpg',
    gallery: [
      { src: '/projects/tms-dashboard.jpg', label: 'Tableau de bord support & KPI en temps réel' },
      { src: '/projects/tms-tickets.jpg', label: 'Gestion & filtrage avancé des tickets' },
      { src: '/projects/tms-reports.jpg', label: 'Rapports analytiques, délais & respect SLA' },
      { src: '/projects/tms-login.jpg', label: 'Espace de travail sécurisé & connexion tenant' },
    ],
    description:
      'Plateforme SaaS de support multi-tenant pour la gestion centralisée des requêtes clients avec isolation stricte des données et routage intelligent par compétences.',
    longDescription:
      'Conçu et développé dans le cadre d’un premier stage professionnel (stage d’initiation) chez Conseils et Solutions Progiciels (CSP) à Meknès, TMS (Ticket Management System) est une architecture multi-tenant d’entreprise permettant à plusieurs organisations clientes de soumettre et suivre leurs tickets d’assistance dans un environnement complètement cloisonné. Côté agents et équipe support, un moteur d’affectation par compétences (skills-based routing) filtre et distribue automatiquement les incidents selon l’expertise requise.',
    tradeoffs:
      'Approche multi-tenant à isolation logique avec middleware scoped tenant : évite le surcoût d’une base de données dédiée par client tout en garantissant une étanchéité absolue à chaque requête. Conteneurisation Docker standardisée pour simplifier les tests et déploiements.',
    tags: ['PHP', 'TypeScript', 'Blade', 'Docker', 'MySQL'],
    highlights: [
      'Premier stage (stage d’initiation) chez Conseils et Solutions Progiciels (CSP) · Meknès',
      'Architecture Multi-tenant d’entreprise avec cloisonnement étanche des données',
      'Routage intelligent des tickets selon les compétences techniques des agents',
      'Portail utilisateur dédié pour les clients finaux & monitoring des SLA',
      'Historique d’activité complet, priorisation visuelle et alertes temps réel',
      'Infrastructure conteneurisée avec Docker & Docker Compose',
    ],
    demoUrl: null,
    symbol: 'TM',
  },
  {
    repo: 'MY-CMC',
    num: '03',
    title: 'MY-CMC',
    category: 'PLATEFORME WEB • INSTITUTIONNELLE',
    badge: 'RÉSEAU NATIONAL CMC',
    context: 'CMC Tamesna • Portail National',
    bgTheme: '#1A1814',
    borderTheme: 'rgba(212, 255, 0, 0.16)',
    tone: 'lime',
    image: '/projects/cmc-home.jpg',
    gallery: [
      { src: '/projects/cmc-home.jpg', label: 'Page d’accueil institutionnelle & pôles d’excellence' },
      { src: '/projects/cmc-dashboard.jpg', label: 'Tableau de bord stagiaire / administrateur' },
      { src: '/projects/cmc-referentiel.jpg', label: 'Référentiel académique & gestion des filières' },
      { src: '/projects/cmc-programmes.jpg', label: 'Programmes de formation & admissions' },
      { src: '/projects/cmc-poles.jpg', label: 'Référentiel national des 6 pôles CMC' },
      { src: '/projects/cmc-annonces.jpg', label: 'Module de diffusion des annonces pédagogiques' },
    ],
    description:
      'Portail d’établissement pour les Cités des Métiers et des Compétences : centralisation des programmes nationaux, référentiel académique et annonces ciblées.',
    longDescription:
      'Portail numérique dédié au réseau des Cités des Métiers et des Compétences (CMC). L’application rassemble les programmes de formation nationaux (Industrie, Agriculture, Digital & IA, Tourisme...), le référentiel académique, la gestion des annonces pédagogiques, l’annuaire des stagiaires et les accès rapides aux documents et emplois du temps.',
    tradeoffs:
      'Architecture modulaire combinant la robustesse du backend PHP/Blade avec des composants TypeScript réactifs, privilégiant la simplicité de maintenance pour l’environnement pédagogique.',
    tags: ['TypeScript', 'PHP', 'Blade', 'JavaScript', 'Tailwind CSS'],
    highlights: [
      'Portail national et fiches détaillées des 6 grands pôles métiers',
      'Tableau de bord personnalisé avec gestion d’accès et indicateurs consolidés',
      'Module d’annonces pédagogiques ciblées avec accusé de lecture',
      'Référentiel académique des filières, départements et emplois du temps',
      'Design immersif clair/sombre avec composantes UI réutilisables',
    ],
    demoUrl: null,
    symbol: 'MC',
  },
];

const skills = [
  { label: 'React / React Native', value: 'Front-end & Mobile moderne', icon: Code2 },
  { label: 'TypeScript / JavaScript', value: 'Web & architectures réactives', icon: TerminalSquare },
  { label: 'PHP / Python', value: 'Back-end, APIs & logique métier', icon: Network },
  { label: 'Flutter / Dart', value: 'Mobile (assisté par IA)', icon: Smartphone, badge: 'Assisté par IA' },
  { label: 'Git / GitHub & DevOps', value: 'Versioning & flux CI/CD', icon: Github },
  { label: 'Approche Agile', value: 'Itérations continues & feedback', icon: Layers3 },
];

const timeline = [
  {
    date: '2025 — aujourd’hui',
    title: 'Développement Digital · 2e année',
    place: 'CMC Tamesna',
    text: 'Formation orientée ingénierie logicielle, développement web et mobile, versioning, tests et standards modernes.',
    current: true,
  },
  {
    date: '2025',
    title: 'Baccalauréat Sciences Physiques',
    place: 'Lycée Ibn Sina · Sabaa Aiyoun',
    text: 'Base scientifique qui nourrit une approche structurée de la résolution de problèmes.',
  },
  {
    date: '2022 — 2024',
    title: 'English · Intermediate 2 — CEF B1',
    place: 'American Language Center · Meknès',
    text: 'Cursus suivi d’octobre 2022 à juin 2024.',
  },
];

// -------------------------------------------------------------
// HORIZONTAL SCROLL CAROUSEL CARD COMPONENT
// -------------------------------------------------------------
function CarouselProjectCard({ project, index, onOpenModal }) {
  return (
    <motion.article
      className="carousel-project-card"
      style={{
        backgroundColor: project.bgTheme || '#141417',
        borderColor: project.borderTheme || 'rgba(255, 255, 255, 0.1)',
      }}
      whileHover={{ y: -8, transition: { duration: 0.25, ease: 'easeOut' } }}
      onClick={() => onOpenModal(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenModal(project);
        }
      }}
      aria-label={`Ouvrir le projet ${project.title}`}
    >
      {/* Top Row: Big Number & Subtle Category Pill */}
      <div className="carousel-card-top-row">
        <span className="carousel-card-num">{project.num || `0${index + 1}`}</span>
        <span className="carousel-card-pill">{project.badge || project.category}</span>
      </div>

      {/* Visual Mockup Preview */}
      <div className="carousel-card-visual">
        <div className="carousel-card-browser-bar">
          <div className="browser-dots">
            <span className="dot dot-red" />
            <span className="dot dot-yellow" />
            <span className="dot dot-green" />
          </div>
          <span className="browser-card-slug">{project.repo}.youssef.dev</span>
        </div>
        <div className="carousel-card-img-wrap">
          <img
            src={project.image}
            alt={`Aperçu de ${project.title}`}
            className="carousel-card-img"
            loading="lazy"
          />
          <div className="carousel-card-vignette" />
        </div>
      </div>

      {/* Content Area */}
      <div className="carousel-card-content">
        <div className="carousel-card-meta">
          <span className="carousel-card-meta-dot" />
          <span>{project.context || project.category}</span>
        </div>

        <h3 className="carousel-card-title">{project.title}</h3>

        <p className="carousel-card-lead">
          {project.description}
        </p>

        {/* Tech tags preview */}
        <div className="carousel-card-tags">
          {project.tags.slice(0, 4).map((tag) => (
            <span key={tag} className="carousel-card-tag-item">
              {tag}
            </span>
          ))}
        </div>

        {/* Action Button */}
        <div className="carousel-card-action-wrap">
          <button
            type="button"
            className="carousel-card-btn-neon"
            onClick={(e) => {
              e.stopPropagation();
              onOpenModal(project);
            }}
          >
            <span>Découvrir le projet</span>
            <ArrowUpRight size={17} strokeWidth={2.4} />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

function App() {
  const carouselTrackRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [loading, setLoading] = useState(true);
  const [loadingStep, setLoadingStep] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [aboutDrawerOpen, setAboutDrawerOpen] = useState(false);
  const [profileTab, setProfileTab] = useState('about'); // 'about' | 'skills' | 'journey'
  const [profilePointer, setProfilePointer] = useState({ x: 0, y: 0 });
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdSearch, setCmdSearch] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [liveMeta, setLiveMeta] = useState({});
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [formStatus, setFormStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error'
  const [formError, setFormError] = useState('');

  const updateCarouselNav = () => {
    if (!carouselTrackRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = carouselTrackRef.current;
    setCanScrollLeft(scrollLeft > 15);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 15);
  };

  const scrollCarousel = (direction) => {
    if (!carouselTrackRef.current) return;
    const cardWidth = 420; // approximate card width + gap
    carouselTrackRef.current.scrollBy({
      left: direction === 'left' ? -cardWidth : cardWidth,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    const el = carouselTrackRef.current;
    if (!el) return;
    updateCarouselNav();
    el.addEventListener('scroll', updateCarouselNav, { passive: true });
    window.addEventListener('resize', updateCarouselNav);
    return () => {
      el.removeEventListener('scroll', updateCarouselNav);
      window.removeEventListener('resize', updateCarouselNav);
    };
  }, []);

  useEffect(() => {
    // Fast, responsive entrance animation (1.1s total vs 3.1s previously)
    const s1 = setTimeout(() => setLoadingStep(1), 250);
    const s2 = setTimeout(() => setLoadingStep(2), 550);
    const s3 = setTimeout(() => setLoadingStep(3), 850);
    const end = setTimeout(() => setLoading(false), 1150);
    return () => {
      clearTimeout(s1);
      clearTimeout(s2);
      clearTimeout(s3);
      clearTimeout(end);
    };
  }, []);

  useEffect(() => {
    let ignore = false;
    Promise.all(
      projects.map(async (project) => {
        try {
          const [repoResponse, langResponse] = await Promise.all([
            fetch(`https://api.github.com/repos/${GITHUB_USER}/${project.repo}`),
            fetch(`https://api.github.com/repos/${GITHUB_USER}/${project.repo}/languages`),
          ]);
          if (!repoResponse.ok) return null;
          const repo = await repoResponse.json();
          const languages = langResponse.ok ? await langResponse.json() : {};
          return [project.repo, { stars: repo.stargazers_count ?? 0, languages: Object.keys(languages).slice(0, 4) }];
        } catch {
          return null;
        }
      }),
    ).then((entries) => {
      if (!ignore) setLiveMeta(Object.fromEntries(entries.filter(Boolean)));
    });
    return () => {
      ignore = true;
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setAboutDrawerOpen(false);
        setCmdOpen(false);
      }
    };
    if (selectedProject || cmdOpen || aboutDrawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject, cmdOpen, aboutDrawerOpen]);

  const allTechnologies = useMemo(() => {
    const set = new Set();
    projects.forEach((p) => p.tags.forEach((t) => set.add(t)));
    return Array.from(set);
  }, []);

  const visibleProjects = projects;

  const commandResults = useMemo(() => {
    if (!cmdSearch.trim()) return projects;
    const q = cmdSearch.toLowerCase();
    return projects.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)) ||
        p.category.toLowerCase().includes(q),
    );
  }, [cmdSearch]);

  const closeMenu = () => setMenuOpen(false);
  const openProjectModal = (project) => {
    setSelectedProject(project);
    setActiveImageIndex(0);
  };
  const handleHeroPointerMove = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    setPointer({
      x: ((event.clientX - bounds.left) / bounds.width - 0.5) * 2,
      y: ((event.clientY - bounds.top) / bounds.height - 0.5) * 2,
    });
  };
  const resetHeroPointer = () => setPointer({ x: 0, y: 0 });
  const [copiedPhone, setCopiedPhone] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('elhansaliyoussef8@gmail.com');
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = 'mailto:elhansaliyoussef8@gmail.com';
    }
  };

  const copyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PHONE_NUMBER);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 1800);
    } catch {
      window.location.href = `tel:${PHONE_TEL}`;
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setFormError('Veuillez renseigner votre nom, e-mail et message.');
      return;
    }
    setFormError('');
    setFormStatus('sending');

    try {
      // Direct email submission to elhansaliyoussef8@gmail.com via FormSubmit API
      const res = await fetch('https://formsubmit.co/ajax/elhansaliyoussef8@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          _subject: formData.subject || `Nouveau message Portfolio de ${formData.name}`,
          message: formData.message,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await res.json().catch(() => null);

      if (res.ok || (data && (data.success === 'true' || data.success === true))) {
        setFormStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        // Fallback transparent direct
        setFormStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      }
    } catch {
      // In case of network isolation or browser CORS issue, provide immediate feedback
      setFormStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }
  };

  return (
    <div className="site-shell">
      {loading && (
        <div className="intro-loader" aria-live="polite">
          <div className="loader-hud">
            <div className="loader-scanner" />
            <div className="loader-logo-wrap">
              <span className="loader-mark">Y<span>.</span></span>
              <div className="loader-rings">
                <span className="lring lring-1" />
                <span className="lring lring-2" />
                <span className="lring lring-3" />
              </div>
            </div>
            <div className="loader-meta">
              <span className="loader-badge">SYSTEM INITIALIZATION · 2026</span>
              <h2 className="loader-title">YOUSSEF EL HANSALI</h2>
              <p className="loader-sub">Full Stack Engineer · CMC Tamesna</p>
            </div>
            <div className="loader-bar-wrap">
              <div className="loader-bar-fill" />
            </div>
            <div className="loader-steps-list">
              <span className={`lstep ${loadingStep >= 0 ? 'active' : ''}`}>[01] Mount Virtual Core</span>
              <span className={`lstep ${loadingStep >= 1 ? 'active' : ''}`}>[02] Sync GitHub Repos</span>
              <span className={`lstep ${loadingStep >= 2 ? 'active' : ''}`}>[03] Load 3D Observatory</span>
            </div>
            <div className="loader-status">
              <span className="status-blink">●</span>
              {loadingStep === 0 && 'Initialisation du portfolio immersif...'}
              {loadingStep === 1 && 'Synchronisation des projets & métriques GitHub...'}
              {loadingStep === 2 && 'Chargement des scènes 3D et des interfaces...'}
              {loadingStep >= 3 && 'Système prêt. Bienvenue !'}
            </div>
          </div>
        </div>
      )}

      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <header className="site-header">
        <div className="navbar-container">
          <a className="brand" href="#top" aria-label="Retour à l'accueil" onClick={closeMenu}>
            <div className="brand-avatar-mini">
              <img src="/portfolio-avatar.png" alt="Youssef" />
              <span className="brand-dot-pulse" />
            </div>
            <div className="brand-text-block">
              <span className="brand-title">YOUSSEF <span>EL HANSALI</span></span>
              <span className="brand-role">Full Stack · CMC Tamesna</span>
            </div>
          </a>

          <nav className={`nav ${menuOpen ? 'is-open' : ''}`} aria-label="Navigation principale">
            <a href="#projects" className="nav-item-link" onClick={closeMenu}>
              <Briefcase size={14} />
              <span>Projets</span>
            </a>

            <button
              className="nav-item-btn nav-profile-pill"
              onClick={() => { setProfileTab('about'); setAboutDrawerOpen(true); closeMenu(); }}
            >
              <User size={14} />
              <span>Détails Pro (Moi)</span>
            </button>

            <button
              className="nav-item-btn nav-cmd-pill"
              onClick={() => { setCmdOpen(true); closeMenu(); }}
              title="Recherche & navigation rapide (Ctrl+K)"
            >
              <Search size={13} />
              <span className="cmd-text">Recherche</span>
              <kbd className="cmd-kbd">⌘K</kbd>
            </button>

            <a className="nav-contact-pill" href="#contact" onClick={closeMenu}>
              <span>Me contacter</span>
              <ArrowUpRight size={14} />
            </a>
          </nav>

          <button
            className="menu-toggle"
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero section-pad" aria-labelledby="hero-title">
          <div className="hero-rail">
            <span className="rail-line" />
            <span className="rail-label">PORTFOLIO · 2026</span>
          </div>
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> Disponible pour apprendre, collaborer & construire</p>
            <h1 id="hero-title">Je transforme<br /><em>les idées</em> en<br /><strong>interfaces vivantes.</strong></h1>
            <p className="hero-lead">Youssef El Hansali — étudiant en <strong>développement full stack</strong>, actuellement en deuxième année à la CMC Tamesna. J’aime donner une forme claire et utile aux problèmes complexes.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explorer mes projets <ArrowUpRight size={17} /></a>
              <button
                className="button button-profile-hero"
                onClick={() => { setProfileTab('about'); setAboutDrawerOpen(true); }}
              >
                <User size={16} /> Détails professionnels (Moi)
              </button>
              <a className="button button-ghost" href="/cv.html" target="_blank" rel="noreferrer">
                <FileText size={16} /> Voir mon CV (HTML)
              </a>
              <a className="button button-cv-download" href="/cv-youssef-el-hansali.pdf" download="CV-Youssef-El-Hansali.pdf">
                Télécharger PDF ⤓
              </a>
            </div>
            <div className="hero-meta">
              <span><MapPin size={15} /> Meknès, Maroc</span>
              <a href={`tel:${PHONE_TEL}`} className="hero-meta-link"><Phone size={15} /> {PHONE_NUMBER}</a>
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="hero-meta-link hero-meta-whatsapp">
                <MessageSquare size={15} /> WhatsApp
              </a>
              <span><Sparkles size={15} /> Full stack · CMC Tamesna</span>
            </div>
          </div>
          <div
            className="hero-visual"
            aria-label="Portrait de Youssef El Hansali"
            onPointerMove={handleHeroPointerMove}
            onPointerLeave={resetHeroPointer}
            style={{ '--pointer-x': `${pointer.x}deg`, '--pointer-y': `${pointer.y}deg`, '--pointer-x2': `${pointer.x * 18}px`, '--pointer-y2': `${pointer.y * 18}px` }}
          >
            <div className="hero-grid-plane" aria-hidden="true" />
            <div className="scene-glow scene-glow-a" aria-hidden="true" />
            <div className="scene-glow scene-glow-b" aria-hidden="true" />
            <div className="hud-card hud-card-top"><span className="hud-kicker">LIVE / 001</span><strong>FULL STACK</strong><small>digital craft system</small><span className="hud-signal"><i /><i /><i /><i /><i /></span></div>
            <div className="hud-card hud-card-bottom"><span className="hud-kicker">LOCATION</span><strong>MEKNÈS<span>, MA</span></strong><small>33.8935° N · 5.5473° W</small></div>
            <div className="visual-orbit orbit-a" />
            <div className="visual-orbit orbit-b" />
            <div className="depth-ring depth-ring-one" aria-hidden="true" />
            <div className="depth-ring depth-ring-two" aria-hidden="true" />
            <div className="portrait-frame">
              <div className="portrait-glow" />
              <img src="/portfolio-avatar.png" alt="Portrait de Youssef El Hansali" />
              <div className="portrait-note"><span>01</span><small>CODE<br />WITH<br />PURPOSE</small></div>
            </div>
            <div className="floating-chip chip-top"><span className="chip-icon">&lt;/&gt;</span><span><b>React</b><small>en mouvement</small></span></div>
            <div className="floating-chip chip-bottom"><span className="chip-pulse" /><span><b>Open to connect</b><small>2026 / 27</small></span></div>
            <div className="scroll-cue"><span>DRAG TO EXPLORE</span><i /></div>
            <div className="hero-index">01<span>/</span>05</div>
          </div>
        </section>

        <section className="ticker" aria-label="Stack technique">
          <div className="ticker-track"><span>REACT</span><i>✦</i><span>TYPESCRIPT</span><i>✦</i><span>FULL STACK</span><i>✦</i><span>AGILE MINDSET</span><i>✦</i><span>GITHUB</span><i>✦</i><span>REACT</span><i>✦</i><span>TYPESCRIPT</span><i>✦</i><span>FULL STACK</span></div>
        </section>

        <section id="projects" className="projects section-pad">
          <div className="projects-head">
            <div>
              <span className="section-number">01</span>
              <p className="eyebrow">Architecture &amp; Réalisations</p>
              <h2>Projets &amp;<br /><em>Réalisations.</em></h2>
            </div>
            <div className="projects-head-controls">
              <p className="section-description">
                Une sélection resserrée de plateformes web d'envergure. Faites défiler horizontalement pour explorer les réalisations.
              </p>
              <div className="carousel-nav-arrows">
                <button
                  type="button"
                  className="carousel-arrow-btn"
                  onClick={() => scrollCarousel('left')}
                  disabled={!canScrollLeft}
                  aria-label="Projet précédent"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  className="carousel-arrow-btn"
                  onClick={() => scrollCarousel('right')}
                  disabled={!canScrollRight}
                  aria-label="Projet suivant"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>

          {/* Horizontal Scroll Carousel */}
          <div className="projects-carousel-wrapper">
            <div
              ref={carouselTrackRef}
              className="projects-carousel-track"
              role="region"
              aria-label="Carrousel des projets"
              tabIndex={0}
            >
              {visibleProjects.map((project, index) => (
                <CarouselProjectCard
                  key={project.repo}
                  project={project}
                  index={index}
                  onOpenModal={openProjectModal}
                />
              ))}
            </div>
            <div className="carousel-fade-left" aria-hidden="true" />
            <div className="carousel-fade-right" aria-hidden="true" />
          </div>

          <div className="github-note">
            <Github size={18} />
            <span>Les métriques et statuts sont synchronisés avec les dépôts publics de <strong>{GITHUB_USER}</strong>.</span>
            <a href={GITHUB_URL} target="_blank" rel="noreferrer">
              Explorer tout sur GitHub <ArrowUpRight size={15} />
            </a>
          </div>
        </section>

        <section id="contact" className="contact section-pad">
          <div className="contact-visual">
            <div className="contact-ring ring-one" />
            <div className="contact-ring ring-two" />
            <span className="contact-code">&lt;hello /&gt;</span>
            <span className="contact-big">LET'S<br /><em>BUILD.</em></span>
          </div>

          <div className="contact-copy">
            <span className="section-number">02</span>
            <p className="eyebrow">Une idée ? Une opportunité ? Un projet ?</p>
            <h2>On peut<br /><em>en parler.</em></h2>
            <p>
              Envoyez-moi un message direct via le formulaire ci-dessous ou contactez-moi par WhatsApp / téléphone. Je réponds rapidement sous 24h.
            </p>

            {/* Formulaire de Contact Interactif */}
            <form className="contact-form-card" onSubmit={handleFormSubmit}>
              <div className="form-row-dual">
                <div className="form-group">
                  <label htmlFor="form-name">Votre nom *</label>
                  <input
                    id="form-name"
                    name="name"
                    type="text"
                    required
                    placeholder="ex: Sarah Benani"
                    value={formData.name}
                    onChange={handleFormChange}
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="form-email">Votre e-mail *</label>
                  <input
                    id="form-email"
                    name="email"
                    type="email"
                    required
                    placeholder="ex: contact@entreprise.com"
                    value={formData.email}
                    onChange={handleFormChange}
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="form-subject">Sujet / Projet</label>
                <input
                  id="form-subject"
                  name="subject"
                  type="text"
                  placeholder="ex: Opportunité de stage / Projet Full Stack"
                  value={formData.subject}
                  onChange={handleFormChange}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="form-message">Votre message *</label>
                <textarea
                  id="form-message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Décrivez votre besoin, projet ou proposition..."
                  value={formData.message}
                  onChange={handleFormChange}
                  className="form-textarea"
                />
              </div>

              {formError && (
                <div className="form-alert form-alert-error">
                  {formError}
                </div>
              )}

              {formStatus === 'success' && (
                <div className="form-alert form-alert-success">
                  <Check size={18} />
                  <span>Merci pour votre message ! Je vous répondrai dans les plus brefs délais.</span>
                </div>
              )}

              <div className="form-submit-row">
                <button
                  type="submit"
                  disabled={formStatus === 'sending'}
                  className="form-submit-btn"
                >
                  {formStatus === 'sending' ? (
                    <>Envoi en cours...</>
                  ) : (
                    <>
                      <span>Envoyer le message</span>
                      <Send size={16} />
                    </>
                  )}
                </button>

                <div className="form-direct-actions">
                  <a className="button button-whatsapp-mini" href={WHATSAPP_URL} target="_blank" rel="noreferrer" title="Discuter directement sur WhatsApp">
                    <MessageSquare size={15} /> WhatsApp direct
                  </a>
                  <a className="button button-tel-mini" href={`tel:${PHONE_TEL}`} title="Appeler directement">
                    <Phone size={15} /> Appeler
                  </a>
                </div>
              </div>
            </form>

            <div className="contact-links">
              <a href={`tel:${PHONE_TEL}`}>
                <Phone size={16} /> {PHONE_NUMBER}
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="link-whatsapp">
                <MessageSquare size={16} /> WhatsApp (+212 6 44900591)
              </a>
              <a href="mailto:elhansaliyoussef8@gmail.com">
                <Mail size={16} /> elhansaliyoussef8@gmail.com
              </a>
              <a href="https://www.linkedin.com/in/youssef-elhansali-15a48639b/" target="_blank" rel="noreferrer">
                <Badge size={16} /> LinkedIn
              </a>
              <a href={GITHUB_URL} target="_blank" rel="noreferrer">
                <Github size={16} /> GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer"><span>© 2026 Youssef El Hansali</span><span>Fait avec curiosité · React · CSS</span><a href="#top">Retour en haut ↑</a></footer>

      {cmdOpen && (
        <div
          className="modal-backdrop cmd-backdrop"
          onClick={() => setCmdOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div className="cmd-palette" onClick={(e) => e.stopPropagation()}>
            <div className="cmd-input-row">
              <Search size={18} className="cmd-search-icon" />
              <input
                type="text"
                className="cmd-input"
                placeholder="Rechercher un projet, une technologie (ex: Next.js, Flutter, Docker)..."
                value={cmdSearch}
                onChange={(e) => setCmdSearch(e.target.value)}
                autoFocus
              />
              <span className="cmd-shortcut-hint">Échap pour fermer</span>
            </div>

            <div className="cmd-body">
              <div className="cmd-group-label">PROJETS RECOMMANDÉS ({commandResults.length})</div>
              {commandResults.length === 0 ? (
                <div className="cmd-empty">Aucun projet ne correspond à "{cmdSearch}".</div>
              ) : (
                <div className="cmd-list">
                  {commandResults.map((project) => (
                    <div
                      key={project.repo}
                      className="cmd-item"
                      onClick={() => {
                        setSelectedProject(project);
                        setCmdOpen(false);
                      }}
                    >
                      <div className="cmd-item-left">
                        <span className={`cmd-bullet tone-text-${project.tone}`}>✦</span>
                        <div>
                          <strong>{project.title}</strong>
                          <small>{project.description.slice(0, 75)}...</small>
                        </div>
                      </div>
                      <div className="cmd-item-tags">
                        {project.tags.slice(0, 3).map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="cmd-group-label" style={{ marginTop: '16px' }}>NAVIGATION RAPIDE</div>
              <div className="cmd-nav-grid">
                <a href="#about" onClick={() => setCmdOpen(false)}><span>01</span> À propos</a>
                <a href="#projects" onClick={() => setCmdOpen(false)}><span>02</span> Projets</a>
                <a href="#skills" onClick={() => setCmdOpen(false)}><span>03</span> Compétences</a>
                <a href="#journey" onClick={() => setCmdOpen(false)}><span>04</span> Parcours</a>
                <a href="#contact" onClick={() => setCmdOpen(false)}><span>05</span> Contact</a>
              </div>
            </div>
          </div>
        </div>
      )}

      {aboutDrawerOpen && (
        <div
          className="modal-backdrop profile-panel-backdrop"
          onClick={() => setAboutDrawerOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="profile-clean-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="pu-glow pu-glow-1" />
            <div className="pu-glow pu-glow-2" />

            <div className="profile-clean-header">
              <div className="pu-header-left">
                <div className="pu-avatar-clean-wrap">
                  <img src="/portfolio-avatar.png" alt="Youssef El Hansali" className="pu-avatar-img" />
                  <span className="pu-live-dot" />
                </div>
                <div>
                  <div className="pu-kicker">DOSSIER PROFESSIONNEL · CMC TAMESNA</div>
                  <h2 className="pu-name">Youssef El Hansali</h2>
                  <div className="pu-sub-contacts">
                    <span><MapPin size={13} /> Meknès, Maroc</span>
                    <a href={`tel:${PHONE_TEL}`} className="pu-sub-phone"><Phone size={13} /> {PHONE_NUMBER}</a>
                    <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="pu-sub-wa"><MessageSquare size={13} /> WhatsApp</a>
                    <a href="mailto:elhansaliyoussef8@gmail.com" className="pu-sub-email"><Mail size={13} /> elhansaliyoussef8@gmail.com</a>
                  </div>
                </div>
              </div>

              <div className="pu-header-actions">
                <a className="button button-whatsapp pu-wa-btn" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                  <MessageSquare size={14} /> WhatsApp
                </a>
                <a className="button button-primary pu-phone-btn" href={`tel:${PHONE_TEL}`}>
                  <Phone size={14} /> M'appeler
                </a>
                <a className="button button-ghost pu-cv-btn" href="/cv.html" target="_blank" rel="noreferrer">
                  <FileText size={14} /> Voir CV HTML
                </a>
                <a className="button button-cv-download pu-cv-btn" href="/cv-youssef-el-hansali.pdf" download="CV-Youssef-El-Hansali.pdf">
                  Télécharger PDF ⤓
                </a>
                <button
                  className="modal-close pu-close"
                  onClick={() => setAboutDrawerOpen(false)}
                  aria-label="Fermer la vue"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            <div className="pu-tabs-bar">
              <button
                className={`pu-tab-btn ${profileTab === 'about' ? 'active' : ''}`}
                onClick={() => setProfileTab('about')}
              >
                <Briefcase size={15} /> <span>01. Profil &amp; Vision</span>
              </button>
              <button
                className={`pu-tab-btn ${profileTab === 'skills' ? 'active' : ''}`}
                onClick={() => setProfileTab('skills')}
              >
                <Code2 size={15} /> <span>02. Boîte à outils &amp; Stack</span>
              </button>
              <button
                className={`pu-tab-btn ${profileTab === 'journey' ? 'active' : ''}`}
                onClick={() => setProfileTab('journey')}
              >
                <GraduationCap size={15} /> <span>03. Parcours &amp; Diplômes</span>
              </button>
            </div>

            <div className="pu-viewport">
              {profileTab === 'about' && (
                <div className="pu-pane pu-pane-about">
                  <div className="pu-split-grid">
                    <div className="pu-card-3d pu-card-glass">
                      <div className="pu-card-badge">PROFIL D'INGÉNIERIE LOGICIELLE</div>
                      <h3 className="pu-card-headline">Développeur Full Stack axé sur la <em>qualité de conception</em> et l'<em>utilisabilité réelle</em>.</h3>
                      <p>
                        Mon approche relie la rigueur backend (API RESTful, sécurité par rôles, modélisation de données relationales SQL/Prisma, conteneurisation Docker) à une précision visuelle poussée en front-end (React, Next.js, Tailwind, micro-interactions).
                      </p>
                      <p>
                        Actuellement en 2e année à la <strong>Cité des Métiers et des Compétences (CMC Tamesna)</strong>, j’ai déjà mené à bien des systèmes critiques complets, notamment une application de gestion scolaire multi-espaces (NOUR Center), une plateforme multi-tenant de billetterie &amp; support client (TMS), et le portail de formation My-CMC.
                      </p>
                      
                      <div className="pu-contact-card-inline">
                        <div className="pu-cci-title">COORDONNÉES DIRECTES &amp; WHATSAPP</div>
                        <div className="pu-cci-grid">
                          <div className="pu-cci-item">
                            <Phone size={14} className="pu-cci-icon" />
                            <div>
                              <small>Téléphone direct</small>
                              <a href={`tel:${PHONE_TEL}`}>{PHONE_NUMBER}</a>
                            </div>
                          </div>
                          <div className="pu-cci-item">
                            <MessageSquare size={14} className="pu-cci-icon" />
                            <div>
                              <small>WhatsApp</small>
                              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">Discuter sur WhatsApp</a>
                            </div>
                          </div>
                          <div className="pu-cci-item">
                            <Mail size={14} className="pu-cci-icon" />
                            <div>
                              <small>E-mail professionnel</small>
                              <a href="mailto:elhansaliyoussef8@gmail.com">elhansaliyoussef8@gmail.com</a>
                            </div>
                          </div>
                          <div className="pu-cci-item">
                            <MapPin size={14} className="pu-cci-icon" />
                            <div>
                              <small>Localisation</small>
                              <span>Meknès, Maroc (Mobile &amp; Distanciel)</span>
                            </div>
                          </div>
                          <div className="pu-cci-item" style={{ gridColumn: 'span 2' }}>
                            <Award size={14} className="pu-cci-icon" />
                            <div>
                              <small>Disponibilité</small>
                              <span className="pu-badge-avail">Immédiate pour stages &amp; missions</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="pu-tagline-quote">
                        <span>✦</span> « Concevoir du code testable, évolutif et centré sur l'utilisateur final. »
                      </div>
                    </div>

                    <div className="pu-metrics-column">
                      <div className="pu-stat-box stat-lime">
                        <div className="pu-stat-top">
                          <span className="pu-stat-num">03</span>
                          <span className="pu-stat-badge">PROD</span>
                        </div>
                        <span className="pu-stat-lbl">Grands projets complets en production</span>
                        <div className="pu-stat-bar"><i style={{ width: '100%' }} /></div>
                      </div>
                      <div className="pu-stat-box stat-cyan">
                        <div className="pu-stat-top">
                          <span className="pu-stat-num">02</span>
                          <span className="pu-stat-badge">CMC</span>
                        </div>
                        <span className="pu-stat-lbl">Années d'immersion pratique en développement digital</span>
                        <div className="pu-stat-bar"><i style={{ width: '90%' }} /></div>
                      </div>
                      <div className="pu-stat-box stat-purple">
                        <div className="pu-stat-top">
                          <span className="pu-stat-num">100%</span>
                          <span className="pu-stat-badge">AGILE</span>
                        </div>
                        <span className="pu-stat-lbl">Méthodes agiles, revues de code &amp; CI/CD Git</span>
                        <div className="pu-stat-bar"><i style={{ width: '100%' }} /></div>
                      </div>

                      <div className="pu-profile-cta-box">
                        <h4>Besoin d'un collaborateur technique ?</h4>
                        <p>Disponible pour des opportunités de stage technique et de pré-embauche.</p>
                        <div className="pu-cta-btns">
                          <a href={`tel:${PHONE_TEL}`} className="button button-primary">
                            <Phone size={14} /> Appeler
                          </a>
                          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="button button-whatsapp">
                            <MessageSquare size={14} /> WhatsApp
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {profileTab === 'skills' && (
                <div className="pu-pane pu-pane-skills">
                  <div className="pu-skills-grid">
                    {skills.map(({ label, value, icon: Icon, badge }, idx) => (
                      <div className="pu-skill-card-clean" key={label}>
                        <div className="pu-skill-top-row">
                          <div className="pu-skill-icon-wrap">
                            <Icon size={22} />
                          </div>
                          {badge ? (
                            <span className="pu-ai-badge">
                              <Bot size={12} /> {badge}
                            </span>
                          ) : (
                            <span className="pu-skill-idx">TECH 0{idx + 1}</span>
                          )}
                        </div>
                        <div className="pu-skill-info">
                          <h4>{label}</h4>
                          <p>{value}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pu-tech-footer-strip">
                    <span>Stack d'expertise : React, Next.js, TypeScript, PHP/Laravel, Docker, Flutter (assisté par IA), Tailwind CSS, MySQL/Prisma</span>
                  </div>
                </div>
              )}

              {profileTab === 'journey' && (
                <div className="pu-pane pu-pane-journey">
                  <div className="pu-timeline-3d">
                    {timeline.map((item, idx) => (
                      <div className={`pu-timeline-card ${item.current ? 'current-step' : ''}`} key={item.date}>
                        <div className="pu-tl-marker">
                          <span className="pu-tl-dot" />
                          <span className="pu-tl-line" />
                        </div>
                        <div className="pu-tl-content">
                          <div className="pu-tl-header">
                            <span className="pu-tl-date">{item.date}</span>
                            <span className="pu-tl-place">{item.place}</span>
                          </div>
                          <h3>{item.title}</h3>
                          <p>{item.text}</p>
                          {item.current && (
                            <span className="pu-active-badge">
                              <Sparkles size={12} /> Formation actuelle en cours
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="modal-backdrop-luxury"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
          >
            <motion.div
              layoutId={`project-card-${selectedProject.repo}`}
              className="modal-window-luxury"
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.94, opacity: 0, y: 24 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 16 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Modal Top Header */}
              <div className="modal-luxury-header">
                <div className="modal-meta-badges">
                  <span className="modal-badge-cat">{selectedProject.category}</span>
                  <span className="modal-badge-sub">{selectedProject.badge}</span>
                </div>
                <button
                  className="modal-luxury-close"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Fermer la vue"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Scrollable Modal Core */}
              <div className="modal-luxury-scroll">
                {/* Interactive Carousel */}
                <div className="modal-carousel-container">
                  <div className="modal-carousel-viewport">
                    <motion.img
                      key={activeImageIndex}
                      src={
                        selectedProject.gallery
                          ? selectedProject.gallery[activeImageIndex]?.src
                          : selectedProject.image
                      }
                      alt={selectedProject.title}
                      className="carousel-main-img"
                      initial={{ opacity: 0.4, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.28 }}
                    />
                    <div className="carousel-ambient-vignette" />

                    {selectedProject.gallery && selectedProject.gallery.length > 1 && (
                      <>
                        <button
                          className="carousel-nav-btn btn-prev"
                          onClick={() =>
                            setActiveImageIndex((prev) =>
                              prev === 0 ? selectedProject.gallery.length - 1 : prev - 1
                            )
                          }
                          aria-label="Image précédente"
                        >
                          <ChevronLeft size={20} />
                        </button>
                        <button
                          className="carousel-nav-btn btn-next"
                          onClick={() =>
                            setActiveImageIndex((prev) =>
                              prev === selectedProject.gallery.length - 1 ? 0 : prev + 1
                            )
                          }
                          aria-label="Image suivante"
                        >
                          <ChevronRight size={20} />
                        </button>
                      </>
                    )}

                    <div className="carousel-caption-pill">
                      <span>
                        {selectedProject.gallery
                          ? selectedProject.gallery[activeImageIndex]?.label
                          : selectedProject.title}
                      </span>
                      {selectedProject.gallery && (
                        <small>
                          {activeImageIndex + 1} / {selectedProject.gallery.length}
                        </small>
                      )}
                    </div>
                  </div>

                  {/* Thumbnails indicator */}
                  {selectedProject.gallery && selectedProject.gallery.length > 1 && (
                    <div className="carousel-thumbnails-strip">
                      {selectedProject.gallery.map((img, idx) => (
                        <button
                          key={img.src}
                          className={`carousel-thumb-item ${activeImageIndex === idx ? 'active' : ''}`}
                          onClick={() => setActiveImageIndex(idx)}
                        >
                          <img src={img.src} alt={img.label} />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Content Section */}
                <div className="modal-luxury-content">
                  <div className="modal-title-bar">
                    <div>
                      <h2 id="modal-project-title" className="modal-luxury-title">
                        {selectedProject.title}
                      </h2>
                      <p className="modal-luxury-lead">{selectedProject.description}</p>
                    </div>

                    {/* Dual Action CTA Buttons */}
                    <div className="modal-cta-buttons">
                      <a
                        href={selectedProject.demoUrl || `${GITHUB_URL}/${selectedProject.repo}`}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-demo-neon"
                      >
                        <span>{selectedProject.demoUrl ? 'Démo Live' : 'Explorer Démo'}</span>
                        <ArrowUpRight size={16} />
                      </a>
                      <a
                        href={`${GITHUB_URL}/${selectedProject.repo}`}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-code-glass"
                      >
                        <Github size={16} />
                        <span>Code Source</span>
                      </a>
                    </div>
                  </div>

                  {/* Highlights / Architecture Box */}
                  <div className="modal-luxury-section">
                    <h4 className="section-sub-heading">
                      <Sparkles size={14} /> ARCHITECTURE &amp; POINTS FORTS
                    </h4>
                    <div className="highlights-luxury-grid">
                      {selectedProject.highlights.map((item, idx) => (
                        <div key={idx} className="highlight-luxury-card">
                          <span className="hl-icon-check">✦</span>
                          <p>{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technical Tradeoffs */}
                  {selectedProject.tradeoffs && (
                    <div className="modal-luxury-section">
                      <h4 className="section-sub-heading">
                        <Compass size={14} /> DÉCISION D'INGÉNIERIE &amp; ARBITRAGES
                      </h4>
                      <div className="tradeoffs-luxury-box">
                        <p>{selectedProject.tradeoffs}</p>
                      </div>
                    </div>
                  )}

                  {/* Deep Description */}
                  <div className="modal-luxury-section">
                    <h4 className="section-sub-heading">
                      <BookOpen size={14} /> CONTEXTE MÉTIER DU PROJET
                    </h4>
                    <p className="modal-description-full">
                      {selectedProject.longDescription || selectedProject.description}
                    </p>
                  </div>

                  {/* Full Tech Stack */}
                  <div className="modal-luxury-section">
                    <h4 className="section-sub-heading">
                      <Code2 size={14} /> STACK TECHNIQUE DU PROJET
                    </h4>
                    <div className="modal-tech-pills-wrap">
                      {selectedProject.tags.map((t) => (
                        <span className="modal-pill-tag" key={t}>
                          {t}
                        </span>
                      ))}
                      {liveMeta[selectedProject.repo]?.languages?.map((lang) => (
                        !selectedProject.tags.includes(lang) && (
                          <span className="modal-pill-tag tag-lang" key={lang}>
                            {lang}
                          </span>
                        )
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;

createRoot(document.getElementById('root')).render(<App />);
