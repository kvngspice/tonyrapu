import { useState, useEffect, useRef } from "react";
 
const SECTIONS = [
  { id: "story", label: "Story" },
  { id: "roles", label: "Life's Work" },
  { id: "impact", label: "Impact" },
  { id: "journey", label: "Journey" },
  { id: "ministries", label: "Ministries" },
  { id: "documentary", label: "Film" },
];
 
const SOCIAL_LINKS = [
  {
    name: "Instagram",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" className="social-svg">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
    url: "https://www.instagram.com/tonyrapu/",
    color: "#E4405F",
  },
  {
    name: "X",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="social-svg">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
    url: "https://x.com/drtonyrapu",
    color: "#000000",
  },
  {
    name: "YouTube",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" className="social-svg">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
    url: "https://youtube.com/@tonyrapu",
    color: "#FF0000",
  },
  {
    name: "TikTok",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="social-svg">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
      </svg>
    ),
    url: "https://tiktok.com/@tonyrapu",
    color: "#69C9D0",
  },
];
 
const ROLES = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
    title: "Medical Doctor",
    desc: "Trained physician who practiced at Eko Hospital, Lagos. His medical expertise now fuels evidence-based approaches to addiction recovery and community health interventions through the Freedom Foundation.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
    title: "Pastor & Teacher",
    desc: "Senior Pastor of The House of Freedom, overseeing a network of churches reaching diverse demographics, from Lagos professionals to indigent communities. Known for preaching an intelligent yet uncompromising gospel.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: "Social Reformer",
    desc: 'Founder of the Freedom Foundation, championing addiction recovery, poverty alleviation and the reintegration of marginalized populations. His work has been documented in the acclaimed "My Lagos Diaries" series.',
  },
];
 
const IMPACT_ITEMS = [
  { tag: "Rehabilitation", name: "Genesis House", desc: "A residential rehabilitation programme for young women who have survived sexual abuse and exploitation, providing safety, counseling and a path to healing and self-sufficiency." },
  { tag: "Recovery", name: "House of Refuge", desc: "A dedicated centre for individuals battling drug and alcohol addiction, offering structured recovery programmes, vocational training and community reintegration support." },
  { tag: "Education", name: "Bethesda Child Support Agency", desc: "Providing educational opportunities and support to children from impoverished backgrounds, ensuring that poverty does not define a child's future." },
];
 
const TIMELINE = [
  { year: "1957", heading: "Born in Kano", text: "Born January 1st in Kano State, the only son in an Igbo Catholic family of six children. Raised with strong values of faith and academic discipline." },
  { year: "1986", heading: "Conversion at Eko Hospital Era", text: "While practicing medicine at Eko Hospital, Lagos, he gave his life to Christ at a Friendship Bible Study in his sister's Ikoyi home. Meets Pastor E.A. Adeboye shortly after." },
  { year: "1987", heading: "Marriage", text: "Marries Nkoyo Bassey, a lawyer who would become his lifelong partner in both family and ministry. Together they would raise three children." },
  { year: "1991", heading: "Leads RCCG Apapa Parish", text: "Leads 50 newly converted Christians to establish the Apapa Parish of RCCG. Plants churches in nightclubs, cinemas and restaurants. Begins naming individual parishes: Jesus House, City of David, Courage Centre." },
  { year: "1994", heading: "International Church Planting", text: "Plants Jesus House London, followed by Jesus House DC in 1995 and City of David, Lagos in 1996. The Apapa family grows to over 1,100 churches across 110 countries." },
  { year: "2000s", heading: "House of Freedom & Freedom Foundation", text: "Founds the House of Freedom church network and the Freedom Foundation, establishing Genesis House, House of Refuge and Bethesda to serve Lagos's most vulnerable populations." },
  { year: "2016", heading: "My Lagos Diaries", text: 'Produces the acclaimed documentary series "My Lagos Diaries" in collaboration with the Ford Foundation, chronicling his social reform work on the streets of Lagos.' },
  { year: "Today", heading: "Continuing the Mission", text: "Leads the House of Freedom network of This Present House, The Waterbrook, God Bless Nigeria, The Potter's House, Holy Hill and Mount Zion, reaching every stratum of Lagos society." },
];
 
const MINISTRIES = [
  { name: "This Present House", desc: "The flagship church, located at The Dome, Freedom Way, Lekki Phase 1, Lagos. A community of faith, purpose and transformation." },
  { name: "The Waterbrook Church", desc: "Reaching the unchurched generation with a place driven by purpose and standing on truth for young adults." },
  { name: "God Bless Nigeria", desc: "A vibrant expression of practical Christianity reaching out to indigent and underserved communities across Lagos." },
  { name: "The Potter's House", desc: "A community church in Costain, fostering spiritual growth and leadership development at the grassroots level." },
  { name: "Holy Hill Lagos", desc: "Located at Ebonylife Place, Victoria Island. A place to transform lives through the love of Christ, one life at a time." },
  { name: "Mount Zion", desc: "Reaching communities in areas like Alpha Beach and Jakande, bringing faith and hope to every corner of Lagos." },
];
 
// Mobile Menu Button (Top Right Jumbotron)
function MobileMenuButton({ isOpen, toggleMenu, theme }) {
  return (
    <>
      <button
        className={`mobile-menu-btn ${isOpen ? "open" : ""}`}
        onClick={toggleMenu}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
      >
        <span></span>
        <span></span>
      </button>
      <style>{`
        .mobile-menu-btn {
          position: fixed;
          top: calc(16px + env(safe-area-inset-top, 0px));
          right: 16px;
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: ${theme.bgSecondary};
          border: 1.5px solid ${theme.accent};
          box-shadow: 0 4px 20px rgba(0,0,0,0.2);
          cursor: pointer;
          z-index: 1002;
          display: none;
          align-items: center;
          justify-content: center;
          padding: 0;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
 
        .mobile-menu-btn:hover {
          transform: scale(1.05);
          box-shadow: 0 6px 25px rgba(59,130,246,0.25);
        }
 
        .mobile-menu-btn span {
          position: absolute;
          width: 22px;
          height: 2.5px;
          background: ${theme.accent};
          border-radius: 2px;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
 
        .mobile-menu-btn span:first-child {
          transform: translateY(-6px);
        }
 
        .mobile-menu-btn span:last-child {
          transform: translateY(6px);
        }
 
        .mobile-menu-btn.open span:first-child {
          transform: translateY(0) rotate(45deg);
        }
 
        .mobile-menu-btn.open span:last-child {
          transform: translateY(0) rotate(-45deg);
        }
 
        @media (max-width: 768px) {
          .mobile-menu-btn {
            display: flex;
          }
        }
      `}</style>
    </>
  );
}
 
// Simplified Mobile Menu Overlay
function MobileMenu({ isOpen, onClose, theme }) {
  return (
    <>
      <div className={`mobile-menu-overlay ${isOpen ? "open" : ""}`} onClick={onClose} />
      <div className={`mobile-menu-panel ${isOpen ? "open" : ""}`}>
        <div className="mobile-menu-content">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="mobile-menu-link"
              onClick={(e) => {
                e.preventDefault();
                onClose();
                setTimeout(() => document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" }), 100);
              }}
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
      <style>{`
        .mobile-menu-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.5);
          backdrop-filter: blur(5px);
          z-index: 1000;
          opacity: 0;
          visibility: hidden;
          transition: all 0.3s ease;
        }
 
        .mobile-menu-overlay.open {
          opacity: 1;
          visibility: visible;
        }
 
        .mobile-menu-panel {
          position: fixed;
          top: 0;
          right: 0;
          width: min(82vw, 300px);
          height: 100vh;
          height: 100dvh;
          background: ${theme.bgSecondary};
          border-left: 1px solid ${theme.borderLight};
          z-index: 1001;
          transform: translateX(100%);
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
          box-shadow: -5px 0 30px rgba(0,0,0,0.2);
          overflow-y: auto;
          -webkit-overflow-scrolling: touch;
        }
 
        .mobile-menu-panel.open {
          transform: translateX(0);
        }
 
        .mobile-menu-content {
          padding: calc(84px + env(safe-area-inset-top, 0px)) 20px calc(24px + env(safe-area-inset-bottom, 0px));
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
 
        .mobile-menu-link {
          padding: 16px 20px;
          font-family: 'Oswald', sans-serif;
          font-size: 1.15rem;
          color: ${theme.text};
          text-decoration: none;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          border-bottom: 1px solid ${theme.border};
          transition: all 0.2s ease;
        }
 
        .mobile-menu-link:hover,
        .mobile-menu-link:focus-visible {
          color: ${theme.accent};
          padding-left: 25px;
          background: ${theme.bgTertiary};
        }
      `}</style>
    </>
  );
}
 
// Theme Toggle Component
function ThemeToggle({ isDark, toggleTheme }) {
  return (
    <button
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      style={{
        background: "transparent",
        border: isDark ? "1px solid rgba(255,255,255,0.2)" : "1px solid rgba(0,0,0,0.1)",
        borderRadius: "30px",
        width: "50px",
        height: "26px",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: isDark ? "flex-end" : "flex-start",
        padding: "0 3px",
        transition: "all 0.3s ease",
        marginLeft: "2rem",
      }}
    >
      <span
        style={{
          width: "20px",
          height: "20px",
          borderRadius: "50%",
          background: isDark ? "#3b82f6" : "#fbbf24",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "all 0.3s ease",
          fontSize: "12px",
        }}
      >
        {isDark ? "🌙" : "☀️"}
      </span>
    </button>
  );
}
 
// Social Media Tray Component
function SocialTray() {
  return (
    <div className="social-tray">
      {SOCIAL_LINKS.map((social) => (
        <a
          key={social.name}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          className="social-link"
          aria-label={social.name}
          style={{ "--hover-color": social.color }}
        >
          <span className="social-icon">{social.icon}</span>
          <span className="social-name">{social.name}</span>
        </a>
      ))}
    </div>
  );
}
 
/* Fade-in on scroll hook */
function useFadeIn(threshold = 0.1) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold, rootMargin: "0px 0px -50px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}
 
function FadeIn({ children, delay = 0, className = "", style = {} }) {
  const { ref, visible } = useFadeIn();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: `all 0.9s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
 
/* ═══════════════════════════════════════
   MAIN APP
   ═══════════════════════════════════════ */
export default function TonyRapuWebsite() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);
 
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    const handleResize = () => {
      if (window.innerWidth > 768) setMenuOpen(false);
    };
 
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    handleResize();
 
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);
 
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);
 
  const toggleTheme = () => setIsDark(!isDark);
  const theme = isDark ? darkTheme : lightTheme;
  const styles = createStyles(theme);
 
  return (
    <div style={styles.body} className={isDark ? "dark-theme" : "light-theme"}>
      <style>{isDark ? globalCSSDark : globalCSSLight}</style>
      <style>{sharedCSS}</style>
 
      {/* SOCIAL TRAY */}
      <SocialTray />
 
      {/* MOBILE MENU BUTTON AND OVERLAY */}
      <MobileMenuButton isOpen={menuOpen} toggleMenu={() => setMenuOpen(!menuOpen)} theme={theme} />
      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} theme={theme} />
 
      {/* DESKTOP NAV */}
      <nav className="desktop-nav" style={{ ...styles.nav, ...(scrolled ? styles.navScrolled : {}) }}>
        <a
          href="#"
          style={styles.navLogo}
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          TONY RAPU
        </a>
        <div style={{ display: "flex", alignItems: "center" }}>
          <ul style={styles.navLinks}>
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  style={styles.navLink}
                  className="nav-link"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle isDark={isDark} toggleTheme={toggleTheme} />
        </div>
      </nav>
 
      {/* HERO */}
      <section style={styles.hero} className="hero-section">
        <div style={styles.montageBg}>
          <video autoPlay muted loop playsInline style={styles.heroVideo}>
            <source src="/montage.mp4" type="video/mp4" />
          </video>
        </div>
        <div style={styles.heroOverlay} />
        <div className="hero-glow" />
        <div style={styles.heroNameContainer}>
          <div className="hero-name-tony">TONY</div>
          <div className="hero-name-rapu">RAPU</div>
          <div className="hero-tagline">
            <span style={{ color: theme.accent, fontWeight: 700 }}>Pastor</span>
            &nbsp;&nbsp;·&nbsp;&nbsp;Doctor&nbsp;&nbsp;·&nbsp;&nbsp;
            <span style={{ color: theme.accent, fontWeight: 700 }}>Reformer</span>
          </div>
        </div>
        <div className="scroll-ind">
          <span style={{ color: theme.textSecondary, fontSize: "0.65rem", letterSpacing: "0.25em", textTransform: "uppercase", fontWeight: 500 }}>Scroll</span>
          <svg className="scroll-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={theme.accent} strokeWidth="2">
            <path d="M12 5v14M19 12l-7 7-7-7" />
          </svg>
        </div>
      </section>
 
      {/* STORY */}
      <section id="story" className="section-bg-dark">
        <div style={styles.container}>
          <div style={styles.storyGrid} className="story-grid">
            <div>
              <FadeIn>
                <div style={styles.sectionLabel}>
                  <span style={styles.labelLine} /> The Story
                </div>
              </FadeIn>
              <FadeIn delay={0.1}>
                <h2 style={styles.sectionTitle}>A man with a calling</h2>
              </FadeIn>
              <FadeIn delay={0.2}>
                <p style={styles.sectionDesc}>
                  Pastor Tony Rapu was born on January 1, 1957 in Kano State, the only son in an Igbo Catholic family of six children.
                  Educated at the prestigious King's College Lagos and later the University of Ibadan, he studied Zoology before
                  enrolling in medical school, qualifying as a doctor and practicing at Eko Hospital in Lagos.
                </p>
              </FadeIn>
              <FadeIn delay={0.3}>
                <p style={{ ...styles.sectionDesc, marginTop: "1.5rem" }}>
                  In 1986, while still practicing medicine, everything changed. At a Bible study meeting in his sister's
                  Ikoyi home, Tony gave his life to Christ. Shortly after, he met Pastor E.A. Adeboye, General Overseer
                  of the Redeemed Christian Church of God, who described their encounter as divine, declaring that God
                  told him this young doctor would help carry the gospel to the ends of the earth.
                </p>
              </FadeIn>
              <FadeIn delay={0.35}>
                <p style={{ ...styles.sectionDesc, marginTop: "1.5rem" }}>
                  Under Adeboye's mentorship, Rapu pioneered a radical approach, planting churches in nightclubs,
                  cinema halls and restaurants, attracting professionals and the marginalized alike. In 1987, he married
                  Nkoyo Bassey, a lawyer who became his lifelong partner in both family and ministry. Today, as Senior
                  Pastor of the House of Freedom and founder of the Freedom Foundation, he continues to heal bodies,
                  transform souls and rebuild communities across Lagos and beyond.
                </p>
              </FadeIn>
              <FadeIn delay={0.4}>
                <blockquote style={styles.aboutQuote}>
                  "If I have a thousand boys like Tony Rapu I will deliver the world to Jesus Christ in less than 5 years."
                  <span style={{ fontStyle: "normal", fontSize: "0.85rem", color: theme.textMuted, display: "block", marginTop: "0.5rem" }}>
                    Pastor E.A. Adeboye
                  </span>
                </blockquote>
              </FadeIn>
            </div>
            <FadeIn delay={0.2}>
              <div style={styles.portraitContainer} className="portrait-container">
                <div style={styles.portraitFrame} className="portrait-frame">
                  <img src="/tonyrapu.png" alt="Pastor Tony Rapu" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  <div style={{ ...styles.portraitCorner, top: -1, left: -1 }} />
                  <div style={{ ...styles.portraitCorner, top: -1, right: -1, transform: "rotate(90deg)" }} />
                  <div style={{ ...styles.portraitCorner, bottom: -1, left: -1, transform: "rotate(-90deg)" }} />
                  <div style={{ ...styles.portraitCorner, bottom: -1, right: -1, transform: "rotate(180deg)" }} />
                </div>
                <div style={styles.portraitCaption}>
                  <div style={styles.portraitCaptionName}>Pastor Tony Rapu</div>
                  <div style={styles.portraitCaptionRole}>Husband · Father · Pastor · Doctor · Reformer</div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
 
      {/* ROLES */}
      <section id="roles" className="section-bg-base">
        <div style={styles.container}>
          <FadeIn>
            <div style={styles.sectionLabel}>
              <span style={styles.labelLine} /> Life's Work
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 style={styles.sectionTitle}>Three Dimensions<br />of Impact</h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p style={styles.sectionDesc}>A life defined by healing, teaching and transformation, each role informing and enriching the others.</p>
          </FadeIn>
          <div style={styles.rolesGrid} className="roles-grid">
            {ROLES.map((role, i) => (
              <FadeIn key={i} delay={0.1 * (i + 1)}>
                <div style={styles.roleCard} className="role-card">
                  <div style={styles.roleIcon}>{role.icon}</div>
                  <h3 style={styles.roleTitle}>{role.title}</h3>
                  <p style={styles.roleDesc}>{role.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
 
      {/* QUOTE BANNER */}
      <div className="section-bg-gradient">
        <div style={styles.container}>
          <div className="quote-mark-left">"</div>
          <div className="quote-mark-right">"</div>
          <FadeIn>
            <p style={styles.quoteText}>
              "He is often described as a pastor for the broken and forgotten, one who goes where many others would not."
            </p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p style={styles.quoteAttr}>On Tony Rapu's Legacy</p>
          </FadeIn>
        </div>
      </div>
 
      {/* IMPACT */}
      <section id="impact" className="section-bg-dark">
        <div style={styles.container}>
          <FadeIn>
            <div style={styles.sectionLabel}>
              <span style={styles.labelLine} /> Social Impact
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 style={styles.sectionTitle}>Rebuilding Lives<br />Through the Freedom Foundation</h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p style={styles.sectionDesc}>Through faith-based outreach and practical intervention, the Freedom Foundation has created pathways from despair to dignity.</p>
          </FadeIn>
          <div style={styles.impactGrid} className="impact-grid">
            {IMPACT_ITEMS.map((item, i) => (
              <FadeIn key={i} delay={0.1 * (i + 1)}>
                <div style={styles.impactCard} className="impact-card">
                  <span style={styles.impactTag}>{item.tag}</span>
                  <h3 style={styles.impactName}>{item.name}</h3>
                  <p style={styles.impactDesc}>{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
 
      {/* TIMELINE */}
      <section id="journey" className="section-bg-base">
        <div style={styles.container}>
          <FadeIn>
            <div style={styles.sectionLabel}>
              <span style={styles.labelLine} /> The Journey
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 style={styles.sectionTitle}>A Life Unfolding</h2>
          </FadeIn>
          <div style={styles.timelineContainer} className="timeline-container">
            <div style={styles.timelineLine} className="timeline-line" />
            {TIMELINE.map((t, i) => (
              <FadeIn key={i}>
                <div style={styles.timelineItem} className="timeline-item">
                  <div style={styles.timelineDot} className="timeline-dot" />
                  <div style={styles.timelineYear} className="timeline-year">{t.year}</div>
                  <div style={styles.timelineContent} className="timeline-content">
                    <h4 style={styles.timelineHeading}>{t.heading}</h4>
                    <p style={styles.timelineText}>{t.text}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
 
      {/* MINISTRIES */}
      <section id="ministries" className="section-bg-dark">
        <div style={styles.container}>
          <FadeIn>
            <div style={styles.sectionLabel}>
              <span style={styles.labelLine} /> The Network
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 style={styles.sectionTitle}>House of Freedom</h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p style={styles.sectionDesc}>A network of faith-based expressions, each serving a unique community, connected by threads of vibrant worship, social reformation and excellence.</p>
          </FadeIn>
          <FadeIn>
            <div style={styles.ministriesGrid} className="ministries-grid">
              {MINISTRIES.map((m, i) => (
                <div key={i} style={styles.ministryItem} className="ministry-item">
                  <h4 style={styles.ministryName}>{m.name}</h4>
                  <p style={styles.ministryDesc}>{m.desc}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>
 
      {/* DOCUMENTARY */}
      <section id="documentary" className="section-bg-dark" style={{ overflow: "hidden" }}>
        <div style={styles.container}>
          <div style={styles.docGrid} className="doc-grid">
            <FadeIn>
              <div style={styles.docVisual} className="doc-visual">
                <div style={styles.playBtn} className="play-btn">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill={theme.accent}>
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </div>
                <div style={styles.docBgText}>MY LAGOS DIARIES</div>
              </div>
            </FadeIn>
            <div>
              <FadeIn>
                <div style={styles.sectionLabel}>
                  <span style={styles.labelLine} /> Documentary
                </div>
              </FadeIn>
              <FadeIn delay={0.1}>
                <h2 style={styles.sectionTitle}>My Lagos<br />Diaries</h2>
              </FadeIn>
              <FadeIn delay={0.2}>
                <p style={styles.sectionDesc}>
                  A critically acclaimed documentary series produced in collaboration with the Ford Foundation. Through raw,
                  unflinching storytelling, the series chronicles Dr. Rapu's social reform work on the streets of Lagos,
                  capturing stories of addiction, recovery, poverty and redemption.
                </p>
              </FadeIn>
              <FadeIn delay={0.3}>
                <p style={{ ...styles.sectionDesc, marginTop: "1rem" }}>
                  The films reveal a Lagos most never see, and a man who walks its hardest roads to bring light where there is none.
                </p>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
 
      {/* FOOTER */}
      <footer style={styles.footer} className="site-footer">
        <div style={styles.container}>
          <div style={styles.footerInner} className="footer-inner">
            <div>
              <div style={styles.footerBrand}>TONY RAPU</div>
              <p style={styles.footerBrandDesc} className="footer-brand-desc">
                Pastor, Medical Doctor, Social Reformer. Dedicated to healing bodies, transforming souls and rebuilding communities across Nigeria.
              </p>
            </div>
            <div>
              <h5 style={styles.footerHeading}>Ministry</h5>
              {["This Present House", "The Waterbrook", "God Bless Nigeria", "Holy Hill Lagos"].map((l) => (
                <a key={l} href="#" style={styles.footerLink} className="footer-link">{l}</a>
              ))}
            </div>
            <div>
              <h5 style={styles.footerHeading}>Foundation</h5>
              {["Freedom Foundation", "Genesis House", "House of Refuge", "Bethesda Agency"].map((l) => (
                <a key={l} href="#" style={styles.footerLink} className="footer-link">{l}</a>
              ))}
            </div>
            <div>
              <h5 style={styles.footerHeading}>Connect</h5>
              <a href="https://www.instagram.com/tonyrapu/" target="_blank" rel="noreferrer" style={styles.footerLink} className="footer-link">Instagram</a>
              <a href="https://x.com/drtonyrapu" target="_blank" rel="noreferrer" style={styles.footerLink} className="footer-link">X (Twitter)</a>
              <a href="https://thispresenthouse.org" target="_blank" rel="noreferrer" style={styles.footerLink} className="footer-link">Church Website</a>
            </div>
          </div>
          <div style={styles.footerBottom} className="footer-bottom">
            <span>&copy; 2026 Tony Rapu. All rights reserved.</span>
            <span>Husband · Father · Pastor · Doctor · Mentor · Reformer</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
 
// Theme definitions
const darkTheme = {
  bg: "#050508",
  bgSecondary: "#0c0c10",
  bgTertiary: "#12121a",
  text: "#f0eff4",
  textSecondary: "#9b99a9",
  textMuted: "#5e5c6b",
  accent: "#3b82f6",
  accentLight: "#60a5fa",
  border: "rgba(255,255,255,0.06)",
  borderLight: "rgba(59,130,246,0.15)",
  quoteColor: "#93c5fd",
  timelineYear: "rgba(59,130,246,0.2)",
  overlay: "rgba(5,5,8,0.3)",
};
 
const lightTheme = {
  bg: "#f8fafc",
  bgSecondary: "#ffffff",
  bgTertiary: "#f1f5f9",
  text: "#1e293b",
  textSecondary: "#475569",
  textMuted: "#64748b",
  accent: "#2563eb",
  accentLight: "#3b82f6",
  border: "rgba(0,0,0,0.08)",
  borderLight: "rgba(37,99,235,0.15)",
  quoteColor: "#1e40af",
  timelineYear: "rgba(37,99,235,0.15)",
  overlay: "rgba(255,255,255,0.3)",
};
 
function createStyles(theme) {
  return {
    body: {
      fontFamily: "'DM Sans', sans-serif",
      background: theme.bg,
      color: theme.text,
      overflowX: "hidden",
      WebkitFontSmoothing: "antialiased",
      minHeight: "100vh",
      margin: 0,
      padding: 0,
      width: "100%",
      transition: "background-color 0.3s ease, color 0.3s ease",
    },
    container: {
      width: "100%",
      maxWidth: 1400,
      margin: "0 auto",
      padding: "0 clamp(1.25rem, 5vw, 3rem)",
    },
    nav: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      padding: "1.5rem clamp(1.5rem, 5vw, 3rem)",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      transition: "all 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
      width: "100%",
    },
    navScrolled: {
      background: theme.bg === "#050508" ? "rgba(5,5,8,0.92)" : "rgba(255,255,255,0.92)",
      backdropFilter: "blur(20px)",
      padding: "1rem clamp(1.5rem, 5vw, 3rem)",
      borderBottom: `1px solid ${theme.borderLight}`,
      boxShadow: theme.bg === "#050508" ? "none" : "0 2px 10px rgba(0,0,0,0.05)",
    },
    navLogo: {
      fontFamily: "'Oswald', sans-serif",
      fontSize: "clamp(0.9rem, 2.5vw, 1.1rem)",
      fontWeight: 700,
      letterSpacing: "0.15em",
      color: theme.text,
      textDecoration: "none",
      textTransform: "uppercase",
    },
    navLinks: {
      display: "flex",
      gap: "clamp(1rem, 3vw, 2.5rem)",
      listStyle: "none",
      margin: 0,
      padding: 0,
    },
    navLink: {
      color: theme.textSecondary,
      textDecoration: "none",
      fontSize: "clamp(0.7rem, 1.5vw, 0.8rem)",
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      fontWeight: 500,
    },
    hero: {
      position: "relative",
      width: "100%",
      height: "100vh",
      overflow: "hidden",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
    montageBg: { position: "absolute", inset: 0, zIndex: 0, overflow: "hidden" },
    heroVideo: { width: "100%", height: "100%", objectFit: "cover" },
    heroOverlay: {
      position: "absolute",
      inset: 0,
      zIndex: 1,
      background:
        theme.bg === "#050508"
          ? "linear-gradient(180deg, rgba(5,5,8,0.3) 0%, rgba(5,5,8,0.1) 40%, rgba(5,5,8,0.5) 100%), linear-gradient(135deg, rgba(29,78,216,0.15) 0%, transparent 50%)"
          : "linear-gradient(180deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.1) 40%, rgba(255,255,255,0.5) 100%), linear-gradient(135deg, rgba(37,99,235,0.1) 0%, transparent 50%)",
    },
    heroNameContainer: {
      position: "relative",
      zIndex: 2,
      textAlign: "center",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "0 clamp(1rem, 5vw, 2rem)",
      width: "100%",
    },
    sectionLabel: {
      fontSize: "clamp(0.6rem, 1.5vw, 0.7rem)",
      letterSpacing: "0.3em",
      textTransform: "uppercase",
      color: theme.accent,
      marginBottom: "clamp(1rem, 2vw, 1.5rem)",
      fontWeight: 600,
      display: "flex",
      alignItems: "center",
      gap: "1rem",
    },
    labelLine: { display: "inline-block", width: 30, height: 1, background: theme.accent, flexShrink: 0 },
    sectionTitle: {
      fontFamily: "'Playfair Display', serif",
      fontSize: "clamp(1.75rem, 5vw, 3.5rem)",
      fontWeight: 700,
      lineHeight: 1.15,
      maxWidth: 700,
      marginBottom: "clamp(1rem, 2vw, 1.5rem)",
      color: theme.text,
    },
    sectionDesc: {
      fontSize: "clamp(0.95rem, 2vw, 1.05rem)",
      lineHeight: 1.8,
      color: theme.textSecondary,
      maxWidth: 600,
    },
    storyGrid: {
      display: "grid",
      gridTemplateColumns: "1.1fr 0.9fr",
      gap: "clamp(2rem, 6vw, 5rem)",
      alignItems: "center",
    },
    aboutQuote: {
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: "clamp(1.2rem, 3vw, 1.5rem)",
      fontStyle: "italic",
      color: theme.quoteColor,
      lineHeight: 1.6,
      marginTop: "2rem",
      paddingLeft: "clamp(1rem, 3vw, 2rem)",
      borderLeft: `2px solid ${theme.accent}`,
      maxWidth: 500,
    },
    portraitContainer: { display: "flex", flexDirection: "column", alignItems: "center", gap: "1.5rem" },
    portraitFrame: {
      width: "100%",
      maxWidth: 440,
      aspectRatio: "3/4",
      position: "relative",
      background: theme.bgTertiary,
      border: `1px solid ${theme.borderLight}`,
      overflow: "hidden",
    },
    portraitCorner: {
      position: "absolute",
      width: 30,
      height: 30,
      borderTop: `2px solid ${theme.accent}`,
      borderLeft: `2px solid ${theme.accent}`,
    },
    portraitCaption: { textAlign: "center" },
    portraitCaptionName: {
      fontFamily: "'Playfair Display', serif",
      fontSize: "clamp(1rem, 2.5vw, 1.15rem)",
      fontWeight: 700,
      marginBottom: "0.3rem",
      color: theme.text,
    },
    portraitCaptionRole: {
      fontSize: "clamp(0.65rem, 1.5vw, 0.75rem)",
      color: theme.textMuted,
      letterSpacing: "0.15em",
      textTransform: "uppercase",
    },
    rolesGrid: {
      margin: "clamp(2rem, 4vw, 3rem) 0 0",
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: "clamp(1rem, 3vw, 2rem)",
    },
    roleCard: {
      padding: "clamp(1.5rem, 4vw, 3rem) clamp(1.5rem, 3vw, 2.5rem)",
      background: theme.bgSecondary,
      border: `1px solid ${theme.border}`,
      transition: "all 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
      position: "relative",
      overflow: "hidden",
      height: "100%",
    },
    roleIcon: {
      width: 50,
      height: 50,
      marginBottom: "1.5rem",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      border: `1px solid ${theme.accent}`,
      color: theme.accent,
    },
    roleTitle: {
      fontFamily: "'Playfair Display', serif",
      fontSize: "clamp(1.2rem, 2.5vw, 1.5rem)",
      fontWeight: 700,
      marginBottom: "1rem",
      color: theme.text,
    },
    roleDesc: { fontSize: "clamp(0.9rem, 1.8vw, 0.95rem)", lineHeight: 1.7, color: theme.textSecondary },
    impactGrid: {
      margin: "clamp(2rem, 4vw, 3rem) 0 0",
      display: "grid",
      gridTemplateColumns: "repeat(2, 1fr)",
      gap: "clamp(1rem, 3vw, 2rem)",
    },
    impactCard: {
      padding: "clamp(1.5rem, 4vw, 3rem)",
      border: `1px solid ${theme.border}`,
      transition: "all 0.4s",
      cursor: "default",
      height: "100%",
      background: theme.bgSecondary,
    },
    impactTag: {
      display: "inline-block",
      padding: "0.3rem 1rem",
      border: `1px solid ${theme.accent}`,
      color: theme.accent,
      fontSize: "clamp(0.6rem, 1.5vw, 0.7rem)",
      letterSpacing: "0.15em",
      textTransform: "uppercase",
      fontWeight: 600,
      marginBottom: "1.5rem",
    },
    impactName: {
      fontFamily: "'Playfair Display', serif",
      fontSize: "clamp(1.2rem, 2.5vw, 1.4rem)",
      fontWeight: 700,
      marginBottom: "0.8rem",
      color: theme.text,
    },
    impactDesc: { fontSize: "clamp(0.9rem, 1.8vw, 0.95rem)", lineHeight: 1.7, color: theme.textSecondary },
    timelineContainer: { margin: "clamp(2rem, 4vw, 3rem) 0 0", position: "relative" },
    timelineLine: {
      position: "absolute",
      left: "50%",
      top: 0,
      bottom: 0,
      width: 1,
      background: theme.borderLight,
      transform: "translateX(-50%)",
    },
    timelineItem: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "clamp(1.5rem, 4vw, 4rem)",
      marginBottom: "clamp(2rem, 5vw, 4rem)",
      position: "relative",
    },
    timelineDot: {
      position: "absolute",
      left: "50%",
      top: "1.5rem",
      width: 11,
      height: 11,
      background: theme.bg,
      border: `2px solid ${theme.accent}`,
      borderRadius: "50%",
      transform: "translateX(-50%)",
      zIndex: 1,
    },
    timelineYear: {
      fontFamily: "'Oswald', sans-serif",
      fontSize: "clamp(2rem, 5vw, 3rem)",
      fontWeight: 700,
      color: theme.timelineYear,
      textAlign: "right",
      paddingRight: "clamp(1rem, 3vw, 2rem)",
      lineHeight: 1,
    },
    timelineContent: { paddingLeft: "clamp(1rem, 3vw, 2rem)" },
    timelineHeading: {
      fontFamily: "'Playfair Display', serif",
      fontSize: "clamp(1.05rem, 2.5vw, 1.2rem)",
      fontWeight: 700,
      marginBottom: "0.5rem",
      color: theme.text,
    },
    timelineText: { fontSize: "clamp(0.875rem, 1.8vw, 0.9rem)", lineHeight: 1.7, color: theme.textSecondary },
    ministriesGrid: {
      margin: "clamp(2rem, 4vw, 3rem) 0 0",
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: 1,
      background: theme.border,
    },
    ministryItem: {
      background: theme.bgSecondary,
      padding: "clamp(1.5rem, 4vw, 2.5rem)",
      transition: "all 0.4s",
      cursor: "default",
    },
    ministryName: {
      fontFamily: "'Playfair Display', serif",
      fontSize: "clamp(1.05rem, 2.5vw, 1.15rem)",
      fontWeight: 700,
      marginBottom: "0.8rem",
      color: theme.text,
    },
    ministryDesc: { fontSize: "clamp(0.85rem, 1.8vw, 0.85rem)", lineHeight: 1.7, color: theme.textMuted },
    quoteText: {
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: "clamp(1.35rem, 4vw, 2.5rem)",
      fontWeight: 300,
      fontStyle: "italic",
      maxWidth: 800,
      margin: "0 auto 2rem",
      lineHeight: 1.6,
      position: "relative",
      zIndex: 1,
      padding: "0 clamp(0.5rem, 3vw, 2rem)",
      textAlign: "center",
      color: theme.text,
    },
    quoteAttr: {
      fontSize: "clamp(0.7rem, 1.5vw, 0.8rem)",
      letterSpacing: "0.2em",
      textTransform: "uppercase",
      color: theme.accent,
      fontWeight: 600,
      position: "relative",
      zIndex: 1,
      textAlign: "center",
    },
    docGrid: {
      display: "grid",
      gridTemplateColumns: "1.2fr 1fr",
      gap: "clamp(2rem, 6vw, 4rem)",
      alignItems: "center",
    },
    docVisual: {
      aspectRatio: "16/10",
      background: theme.bgTertiary,
      border: `1px solid ${theme.border}`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      position: "relative",
      overflow: "hidden",
    },
    playBtn: {
      width: "clamp(60px, 10vw, 80px)",
      height: "clamp(60px, 10vw, 80px)",
      borderRadius: "50%",
      border: `2px solid ${theme.accent}`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      transition: "all 0.4s",
      zIndex: 1,
    },
    docBgText: {
      position: "absolute",
      fontFamily: "'Oswald', sans-serif",
      fontSize: "clamp(2rem, 6vw, 4rem)",
      fontWeight: 700,
      color: theme.bg === "#050508" ? "rgba(59,130,246,0.04)" : "rgba(37,99,235,0.04)",
      whiteSpace: "nowrap",
      bottom: "1rem",
      left: "1rem",
      textTransform: "uppercase",
      letterSpacing: "0.05em",
    },
    footer: {
      padding: "clamp(2rem, 6vw, 4rem) 0 clamp(1.5rem, 4vw, 2rem)",
      borderTop: `1px solid ${theme.borderLight}`,
      width: "100%",
      background: theme.bg,
    },
    footerInner: {
      display: "grid",
      gridTemplateColumns: "2fr 1fr 1fr 1fr",
      gap: "clamp(1.5rem, 4vw, 3rem)",
      marginBottom: "clamp(2rem, 5vw, 4rem)",
    },
    footerBrand: {
      fontFamily: "'Oswald', sans-serif",
      fontSize: "clamp(1.2rem, 3vw, 1.5rem)",
      fontWeight: 700,
      marginBottom: "1rem",
      textTransform: "uppercase",
      letterSpacing: "0.05em",
      color: theme.text,
    },
    footerBrandDesc: {
      fontSize: "clamp(0.85rem, 1.8vw, 0.9rem)",
      color: theme.textMuted,
      lineHeight: 1.7,
      maxWidth: 300,
    },
    footerHeading: {
      fontSize: "clamp(0.65rem, 1.5vw, 0.7rem)",
      letterSpacing: "0.2em",
      textTransform: "uppercase",
      color: theme.accent,
      fontWeight: 600,
      marginBottom: "clamp(1rem, 2vw, 1.5rem)",
    },
    footerLink: {
      display: "block",
      color: theme.textMuted,
      textDecoration: "none",
      fontSize: "clamp(0.85rem, 1.8vw, 0.9rem)",
      marginBottom: "0.8rem",
    },
    footerBottom: {
      display: "flex",
      justifyContent: "space-between",
      paddingTop: "clamp(1.5rem, 3vw, 2rem)",
      borderTop: `1px solid ${theme.border}`,
      fontSize: "clamp(0.7rem, 1.5vw, 0.8rem)",
      color: theme.textMuted,
      flexWrap: "wrap",
      gap: "1rem",
    },
  };
}
 
/* ═══════════════════════════════════════
   SHARED CSS: social tray plus responsive layout
   ═══════════════════════════════════════ */
const sharedCSS = `
  .social-tray {
    position: fixed;
    right: 30px;
    top: 50%;
    transform: translateY(-50%);
    z-index: 99;
    display: flex;
    flex-direction: column;
    gap: 15px;
    background: rgba(5,5,8,0.8);
    backdrop-filter: blur(20px);
    padding: 20px 12px;
    border-radius: 40px;
    border: 1px solid rgba(59,130,246,0.15);
    box-shadow: 0 10px 40px rgba(0,0,0,0.1);
    transition: background 0.3s ease, border-color 0.3s ease;
  }
  .light-theme .social-tray {
    background: rgba(255,255,255,0.8);
    border: 1px solid rgba(37,99,235,0.15);
  }
  .social-link {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 45px;
    height: 45px;
    border-radius: 50%;
    background: #0c0c10;
    border: 1px solid rgba(255,255,255,0.06);
    color: #9b99a9;
    text-decoration: none;
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    position: relative;
    overflow: hidden;
    flex-shrink: 0;
  }
  .light-theme .social-link {
    background: #ffffff;
    border: 1px solid rgba(0,0,0,0.08);
    color: #475569;
  }
  .social-link:hover,
  .social-link:focus-visible {
    border-color: var(--hover-color);
    color: var(--hover-color);
    box-shadow: 0 5px 20px rgba(0,0,0,0.15);
  }
  .social-icon {
    font-size: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .social-name {
    position: absolute;
    right: 100%;
    margin-right: 10px;
    background: #050508;
    color: #f0eff4;
    padding: 5px 12px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 500;
    white-space: nowrap;
    opacity: 0;
    transform: translateX(10px);
    transition: all 0.3s ease;
    pointer-events: none;
    border: 1px solid rgba(255,255,255,0.06);
  }
  .light-theme .social-name {
    background: #f8fafc;
    color: #1e293b;
    border: 1px solid rgba(0,0,0,0.08);
  }
  .social-link:hover .social-name {
    opacity: 1;
    transform: translateX(0);
  }
 
  /* ── Responsive layout ── */
  .desktop-nav { display: flex; }
 
  @media (hover: hover) {
    .social-link:hover { transform: translateX(-5px); }
  }
 
  @media (max-width: 1024px) {
    .roles-grid { grid-template-columns: repeat(2, 1fr) !important; }
    .ministries-grid { grid-template-columns: repeat(2, 1fr) !important; }
  }
 
  @media (max-width: 768px) {
    .desktop-nav { display: none !important; }
 
    .hero-section { height: 100svh !important; }
 
    .story-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
    .portrait-container { order: -1 !important; }
 
    .roles-grid { grid-template-columns: 1fr !important; }
    .impact-grid { grid-template-columns: 1fr !important; }
    .ministries-grid { grid-template-columns: 1fr !important; }
    .doc-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
 
    .timeline-line { left: 5px !important; transform: none !important; }
    .timeline-item {
      grid-template-columns: 1fr !important;
      gap: 0.4rem !important;
      margin-bottom: 2.5rem !important;
      padding-left: 34px !important;
    }
    .timeline-dot { left: 5px !important; top: 0.4rem !important; }
    .timeline-year { text-align: left !important; padding-right: 0 !important; font-size: 1.75rem !important; }
    .timeline-content { padding-left: 0 !important; }
 
    .footer-inner { grid-template-columns: 1fr 1fr !important; gap: 2rem !important; }
    .footer-brand-desc { max-width: 100% !important; }
    .footer-bottom { flex-direction: column !important; text-align: center !important; align-items: center !important; }
    .site-footer { padding-bottom: calc(96px + env(safe-area-inset-bottom, 0px)) !important; }
 
    .scroll-ind { display: none !important; }
 
    /* Tray moves to a bottom bar so it never sits on top of body copy */
    .social-tray {
      flex-direction: row;
      top: auto;
      right: auto;
      left: 50%;
      bottom: calc(14px + env(safe-area-inset-bottom, 0px));
      transform: translateX(-50%);
      gap: 10px;
      padding: 10px 14px;
    }
    .social-link { width: 42px; height: 42px; }
    .social-link:hover { transform: none; }
    .social-name { display: none; }
 
    .quote-mark-left, .quote-mark-right { display: none !important; }
  }
 
  @media (max-width: 560px) {
    .footer-inner { grid-template-columns: 1fr !important; text-align: center !important; }
    .footer-brand-desc { margin: 0 auto !important; }
    .doc-visual { aspect-ratio: 16 / 11 !important; }
  }
 
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
`;
 
/* ═══════════════════════════════════════
   GLOBAL CSS: DARK THEME
   ═══════════════════════════════════════ */
const globalCSSDark = `
@import url('https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=DM+Sans:wght@300;400;500;600;700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&display=swap');
 
* { margin: 0; padding: 0; box-sizing: border-box; }
html, body, #root { width: 100%; margin: 0; padding: 0; background: #050508; overflow-x: hidden; }
html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; }
 
.dark-theme .section-bg-dark { background: #0c0c10; width: 100%; padding: clamp(3.5rem, 10vw, 8rem) 0; }
.dark-theme .section-bg-base { background: #050508; width: 100%; padding: clamp(3.5rem, 10vw, 8rem) 0; }
.dark-theme .section-bg-gradient { background: linear-gradient(135deg, #12121a 0%, #050508 100%); width: 100%; padding: clamp(3.5rem, 10vw, 8rem) 0; text-align: center; position: relative; overflow: hidden; }
 
.dark-theme .hero-name-tony, .dark-theme .hero-name-rapu {
  font-family: 'Oswald', sans-serif; font-weight: 700; text-transform: uppercase;
  line-height: 0.88; letter-spacing: -0.02em;
  font-size: clamp(4rem, 15vw, 22rem); opacity: 0;
  transform: translateY(80px) scale(0.95); filter: blur(8px);
}
.dark-theme .hero-name-tony {
  color: #fff; animation: heroReveal 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.3s forwards;
  text-shadow: 0 4px 60px rgba(0,0,0,0.5), 0 0 120px rgba(59,130,246,0.15);
}
.dark-theme .hero-name-rapu {
  color: #60a5fa; animation: heroReveal 1.2s cubic-bezier(0.16, 1, 0.3, 1) 1.1s forwards;
  text-shadow: 0 4px 60px rgba(0,0,0,0.5), 0 0 80px rgba(59,130,246,0.3), 0 0 200px rgba(59,130,246,0.1);
}
.dark-theme .hero-tagline {
  margin-top: clamp(1rem, 3vw, 1.5rem); font-size: clamp(0.7rem, 2vw, 1.1rem);
  letter-spacing: 0.35em; text-transform: uppercase; color: rgba(255,255,255,0.6);
  font-weight: 500; opacity: 0; animation: fadeUp 1s ease 2s forwards;
}
.dark-theme .hero-glow {
  position: absolute; width: clamp(300px, 80vw, 600px); height: clamp(300px, 80vw, 600px);
  border-radius: 50%; background: radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%);
  top: 20%; left: 60%; transform: translate(-50%, -50%); z-index: 1;
  animation: glowPulse 6s ease-in-out infinite; pointer-events: none;
}
.dark-theme .quote-mark-left, .dark-theme .quote-mark-right {
  position: absolute; font-family: 'Playfair Display', serif;
  font-size: clamp(10rem, 25vw, 20rem); color: rgba(59,130,246,0.04); line-height: 1;
}
.dark-theme .nav-link:hover { color: #fff !important; }
.dark-theme .role-card:hover { border-color: rgba(59,130,246,0.2) !important; box-shadow: 0 20px 60px rgba(59,130,246,0.08); }
.dark-theme .ministry-item:hover { background: #12121a !important; }
.dark-theme .play-btn:hover { background: #3b82f6 !important; }
.dark-theme .play-btn:hover svg { fill: #050508 !important; }
.dark-theme .footer-link:hover { color: #60a5fa !important; }
 
@keyframes heroReveal {
  0% { opacity: 0; transform: translateY(80px) scale(0.95); filter: blur(8px); }
  60% { filter: blur(0); }
  100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
}
@keyframes fadeUp { from { opacity: 0; transform: translateY(15px); } to { opacity: 1; transform: translateY(0); } }
@keyframes glowPulse {
  0%, 100% { opacity: 0.6; transform: translate(-50%, -50%) scale(1); }
  50% { opacity: 1; transform: translate(-50%, -50%) scale(1.15); }
}
 
.scroll-ind { position: absolute; bottom: clamp(1.5rem, 4vw, 2.5rem); left: 50%; transform: translateX(-50%); z-index: 3; display: flex; flex-direction: column; align-items: center; gap: 0.5rem; opacity: 0; animation: fadeUp 1s ease 2.5s forwards; }
.scroll-arrow { animation: scrollBounce 2s ease-in-out infinite; }
@keyframes scrollBounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(8px); } }
 
.quote-mark-left { top: -2rem; left: 5%; }
.quote-mark-right { bottom: -6rem; right: 5%; transform: rotate(180deg); }
.portrait-frame { transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1); }
.portrait-frame:hover { border-color: rgba(59,130,246,0.35) !important; box-shadow: 0 20px 80px rgba(59,130,246,0.12); transform: translateY(-4px); }
 
@media (max-width: 480px) {
  .hero-name-tony, .hero-name-rapu { font-size: clamp(3rem, 19vw, 5rem) !important; }
  .hero-tagline { font-size: 0.6rem !important; letter-spacing: 0.2em !important; }
}
`;
 
/* ═══════════════════════════════════════
   GLOBAL CSS: LIGHT THEME
   ═══════════════════════════════════════ */
const globalCSSLight = `
@import url('https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=DM+Sans:wght@300;400;500;600;700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&display=swap');
 
* { margin: 0; padding: 0; box-sizing: border-box; }
html, body, #root { width: 100%; margin: 0; padding: 0; background: #f8fafc; overflow-x: hidden; }
html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; }
 
.light-theme .section-bg-dark { background: #ffffff; width: 100%; padding: clamp(3.5rem, 10vw, 8rem) 0; }
.light-theme .section-bg-base { background: #f8fafc; width: 100%; padding: clamp(3.5rem, 10vw, 8rem) 0; }
.light-theme .section-bg-gradient { background: linear-gradient(135deg, #f1f5f9 0%, #f8fafc 100%); width: 100%; padding: clamp(3.5rem, 10vw, 8rem) 0; text-align: center; position: relative; overflow: hidden; }
 
.light-theme .hero-name-tony, .light-theme .hero-name-rapu {
  font-family: 'Oswald', sans-serif; font-weight: 700; text-transform: uppercase;
  line-height: 0.88; letter-spacing: -0.02em;
  font-size: clamp(4rem, 15vw, 22rem); opacity: 0;
  transform: translateY(80px) scale(0.95); filter: blur(8px);
}
.light-theme .hero-name-tony {
  color: #1e293b; animation: heroReveal 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.3s forwards;
  text-shadow: 0 4px 60px rgba(0,0,0,0.1), 0 0 120px rgba(37,99,235,0.1);
}
.light-theme .hero-name-rapu {
  color: #2563eb; animation: heroReveal 1.2s cubic-bezier(0.16, 1, 0.3, 1) 1.1s forwards;
  text-shadow: 0 4px 60px rgba(0,0,0,0.1), 0 0 80px rgba(37,99,235,0.2), 0 0 200px rgba(37,99,235,0.08);
}
.light-theme .hero-tagline {
  margin-top: clamp(1rem, 3vw, 1.5rem); font-size: clamp(0.7rem, 2vw, 1.1rem);
  letter-spacing: 0.35em; text-transform: uppercase; color: rgba(30,41,59,0.6);
  font-weight: 500; opacity: 0; animation: fadeUp 1s ease 2s forwards;
}
.light-theme .hero-glow {
  position: absolute; width: clamp(300px, 80vw, 600px); height: clamp(300px, 80vw, 600px);
  border-radius: 50%; background: radial-gradient(circle, rgba(37,99,235,0.08) 0%, transparent 70%);
  top: 20%; left: 60%; transform: translate(-50%, -50%); z-index: 1;
  animation: glowPulse 6s ease-in-out infinite; pointer-events: none;
}
.light-theme .quote-mark-left, .light-theme .quote-mark-right {
  position: absolute; font-family: 'Playfair Display', serif;
  font-size: clamp(10rem, 25vw, 20rem); color: rgba(37,99,235,0.04); line-height: 1;
}
.light-theme .nav-link:hover { color: #1e293b !important; }
.light-theme .role-card:hover { border-color: rgba(37,99,235,0.2) !important; box-shadow: 0 20px 60px rgba(37,99,235,0.08); }
.light-theme .ministry-item:hover { background: #f1f5f9 !important; }
.light-theme .play-btn:hover { background: #2563eb !important; }
.light-theme .play-btn:hover svg { fill: #ffffff !important; }
.light-theme .footer-link:hover { color: #2563eb !important; }
 
@keyframes heroReveal {
  0% { opacity: 0; transform: translateY(80px) scale(0.95); filter: blur(8px); }
  60% { filter: blur(0); }
  100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
}
@keyframes fadeUp { from { opacity: 0; transform: translateY(15px); } to { opacity: 1; transform: translateY(0); } }
@keyframes glowPulse {
  0%, 100% { opacity: 0.6; transform: translate(-50%, -50%) scale(1); }
  50% { opacity: 1; transform: translate(-50%, -50%) scale(1.15); }
}
 
.scroll-ind { position: absolute; bottom: clamp(1.5rem, 4vw, 2.5rem); left: 50%; transform: translateX(-50%); z-index: 3; display: flex; flex-direction: column; align-items: center; gap: 0.5rem; opacity: 0; animation: fadeUp 1s ease 2.5s forwards; }
.scroll-arrow { animation: scrollBounce 2s ease-in-out infinite; }
@keyframes scrollBounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(8px); } }
 
.quote-mark-left { top: -2rem; left: 5%; }
.quote-mark-right { bottom: -6rem; right: 5%; transform: rotate(180deg); }
.portrait-frame { transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1); }
.portrait-frame:hover { border-color: rgba(37,99,235,0.35) !important; box-shadow: 0 20px 80px rgba(37,99,235,0.12); transform: translateY(-4px); }
 
@media (max-width: 480px) {
  .hero-name-tony, .hero-name-rapu { font-size: clamp(3rem, 19vw, 5rem) !important; }
  .hero-tagline { font-size: 0.6rem !important; letter-spacing: 0.2em !important; }
}
`;
 