import React, { useState, useEffect } from 'react';

// Icons as SVG components to keep it clean and robust
const ClockIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const LightningIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

const EyeIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const TargetIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
  </svg>
);

const ShieldIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const AwardIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="7" />
    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: '8px' }}>
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

// Circular Zodiac Wheel SVG
const ZodiacWheel = ({ className }) => (
  <svg className={className} viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="0.5">
    <circle cx="100" cy="100" r="95" strokeDasharray="3, 3" />
    <circle cx="100" cy="100" r="85" />
    <circle cx="100" cy="100" r="65" />
    
    {/* Coordinate lines */}
    <line x1="100" y1="5" x2="100" y2="195" />
    <line x1="5" y1="100" x2="195" y2="100" />
    
    {/* Diagonals */}
    <line x1="33" y1="33" x2="167" y2="167" />
    <line x1="167" y1="33" x2="33" y2="167" />

    <line x1="10" y1="65" x2="190" y2="135" />
    <line x1="10" y1="135" x2="190" y2="65" />
    <line x1="65" y1="10" x2="135" y2="190" />
    <line x1="65" y1="190" x2="135" y2="10" />

    {/* Zodiac symbols placeholders */}
    <circle cx="100" cy="100" r="75" strokeWidth="0.25" strokeDasharray="1, 4" />
  </svg>
);

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // Parallax scroll state
  const [scrollOffset, setScrollOffset] = useState(0);

  // Rotating words for hero header flipping text
  const rotatingWords = ["Intelligence", "Decisions", "Leadership", "Moment"];
  const [activeWordIdx, setActiveWordIdx] = useState(0);

  // Hero Image Slider State
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);
  const heroSlides = [
    {
      image: "/gaurav_vadehra_portrait.png",
      alt: "Gaurav Vadehra - Portrait"
    },
    {
      image: "/gaurav_vadehra_portrait.png", 
      alt: "Gaurav Vadehra - Consultation"
    }
  ];

  // Testimonial list
  const testimonials = [
    {
      name: "Arjun Mehta",
      role: "CEO, Manufacturing Enterprise",
      quote: "STI helped me see the inflection point in our business earlier than any report or forecast. We entered the market at the right time and saw results in months — expanding to 2 new markets with 40% growth.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
    },
    {
      name: "Neha Kapoor",
      role: "Founder & CEO, Tech Company",
      quote: "The clarity I gained about timing changed the way I lead my team and make decisions. STI gave me confidence in moments where uncertainty was high, helping us raise funding at the right time with ideal valuation.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80"
    },
    {
      name: "Rohan Sethi",
      role: "Investor & Portfolio Advisor",
      quote: "STI has improved my decision filter. I walk away from the wrong deals faster and stay with the right ones longer. It has protected my capital and strengthened returns with better timing.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80"
    },
    {
      name: "Pooja Malhotra",
      role: "COO, Healthcare Organization",
      quote: "In crisis situations, STI helps me stay calm, read the real situation, and take decisions that bring stability when it matters most. Led the organization through a critical transition smoothly.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80"
    }
  ];

  // Diagnostic State
  const [diagStep, setDiagStep] = useState(1);
  const [diagAnswers, setDiagAnswers] = useState({ q1: '', q2: '', q3: '' });
  const [diagUserInfo, setDiagUserInfo] = useState({ name: '', email: '' });
  const [diagResult, setDiagResult] = useState(null);

  // Monitor scroll for headers & parallax
  useEffect(() => {
    const handleScroll = () => {
      setScrollOffset(window.scrollY);
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Text rotation interval (every 3 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveWordIdx((prev) => (prev + 1) % rotatingWords.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Hero slideshow interval (every 6 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveHeroSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  // Diagnostic logic
  const selectDiagAnswer = (question, answer) => {
    setDiagAnswers(prev => ({ ...prev, [question]: answer }));
    setTimeout(() => {
      setDiagStep(prev => prev + 1);
    }, 300);
  };

  const submitDiagnostic = (e) => {
    e.preventDefault();
    if (!diagUserInfo.name || !diagUserInfo.email) return;

    let profile = "";
    let description = "";

    if (diagAnswers.q1 === 'A' || diagAnswers.q2 === 'A') {
      profile = "The High-Velocity Impulse Responder";
      description = "You possess exceptional drive and bias for action. However, when pressure spikes, your default response is acceleration, which can sometimes lead to premature entry, reactive negotiations, or misreading critical partner signals. The STI program will teach you the art of structured pause and neutral observation, turning raw speed into tactical timing.";
    } else if (diagAnswers.q2 === 'B') {
      profile = "The Analytical Over-Wait Strategist";
      description = "You are highly thorough and value-driven. However, you are prone to gathering excessive data as a shield against uncertainty, leading to minor delays that allow windows of opportunity to close. The STI program will give you the framework to identify hidden inflection points early, enabling you to step forward with absolute clarity before all data is public.";
    } else {
      profile = "The Unsynchronized Visionary";
      description = "You see the macro-opportunities long before others. However, you sometimes struggle to synchronize your moves with the actual pacing of your team, market readiness, or investor appetites. The STI program will provide the concrete tools to audit environment dynamics and match your vision to real-world calendar alignment.";
    }

    setDiagResult({ profile, description });
    setDiagStep(5);
  };

  const resetDiagnostic = () => {
    setDiagStep(1);
    setDiagAnswers({ q1: '', q2: '', q3: '' });
    setDiagUserInfo({ name: '', email: '' });
    setDiagResult(null);
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    alert("Thank you. Your request for a Private Briefing has been received. Gaurav Vadehra's office will reach out to you within 24 hours.");
    setIsBookingOpen(false);
  };

  return (
    <>
      {/* Header */}
      <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          {/* Logo badge matching Ornet style */}
          <a href="#" className="logo-group-badge">
            <span className="logo-text-large">VADEHRA</span>
            <span className="logo-text-small">ASTROLOGY</span>
          </a>

          <ul className="nav-menu">
            <li><a href="#" className="nav-link active">Home</a></li>
            
            {/* About Dropdown */}
            <li className="nav-item-dropdown">
              <a href="#about" className="nav-link">About <span className="arrow-down">▾</span></a>
              <ul className="dropdown-submenu">
                <li><a href="#about">Gaurav Vadehra</a></li>
                <li><a href="#framework">The STI Philosophy</a></li>
                <li><a href="#testimonials">Client Success</a></li>
              </ul>
            </li>

            {/* Workshops Mega Menu */}
            <li className="nav-item-megamenu">
              <a href="#framework" className="nav-link">Workshops <span className="arrow-down">▾</span></a>
              <div className="megamenu-dropdown">
                <div className="megamenu-column">
                  <h5>STI Masterclasses</h5>
                  <a href="#framework">1-Day Executive Intensive</a>
                  <a href="#framework">Corporate Boardroom Alignments</a>
                  <a href="#framework">Closed-Room Strategy Briefing</a>
                </div>
                <div className="megamenu-column">
                  <h5>Core Frameworks</h5>
                  <a href="#framework">Decisional Composure Audit</a>
                  <a href="#framework">Natural Cycle Tracking</a>
                  <a href="#framework">Situational Signal Awareness</a>
                </div>
              </div>
            </li>

            {/* Consultations Mega Menu */}
            <li className="nav-item-megamenu">
              <a href="#diagnostic" className="nav-link">Consultations <span className="arrow-down">▾</span></a>
              <div className="megamenu-dropdown">
                <div className="megamenu-column">
                  <h5>Private Advisory</h5>
                  <a href="#diagnostic">Founder Astro-Advisory</a>
                  <a href="#diagnostic">Venture Capital Partner Counsel</a>
                  <a href="#diagnostic">Executive Transition Planning</a>
                </div>
                <div className="megamenu-column">
                  <h5>Assessments</h5>
                  <a href="#diagnostic">Decisional Friction Audit</a>
                  <a href="#diagnostic">Business Vastu Audits</a>
                  <a href="#diagnostic">Personal Astro-Map Reading</a>
                </div>
              </div>
            </li>

            {/* Resources Mega Menu */}
            <li className="nav-item-megamenu">
              <a href="#diagnostic" className="nav-link">Resources <span className="arrow-down">▾</span></a>
              <div className="megamenu-dropdown">
                <div className="megamenu-column">
                  <h5>Insights</h5>
                  <a href="#diagnostic">Market Cycle Letters</a>
                  <a href="#diagnostic">Astrological Essays</a>
                  <a href="#diagnostic">Video Archive</a>
                </div>
                <div className="megamenu-column">
                  <h5>Workshop Docs</h5>
                  <a href="#diagnostic">STI Syllabus Brochure</a>
                  <a href="#diagnostic">Executive Case Studies</a>
                  <a href="#diagnostic">Participant Guides</a>
                </div>
              </div>
            </li>

            <li><a href="#diagnostic" className="nav-link">Timing Test</a></li>
          </ul>

          <button className="btn nav-cta-btn" onClick={() => setIsBookingOpen(true)}>
            Contact
          </button>

          <button className="hamburger">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      {/* Hero Section - Exactly Inspired by Astrology DEMO Video Layout */}
      <section className="hero-sec">
        {/* Background Zodiac Wheels */}
        <ZodiacWheel className="zodiac-bg left" />
        <ZodiacWheel className="zodiac-bg right" />

        {/* Scroll Parallax Floating Elements - Planet and Crystal */}
        <img 
          src="/jupiter_planet.png" 
          alt="Jupiter" 
          className="floating-item jupiter" 
          style={{ transform: `translateY(${scrollOffset * 0.18}px) rotate(${scrollOffset * 0.04}deg)` }}
        />
        <img 
          src="/black_crystal.png" 
          alt="Crystal" 
          className="floating-item crystal" 
          style={{ transform: `translateY(${scrollOffset * -0.12}px) rotate(${scrollOffset * -0.02}deg)` }}
        />

        <div className="container hero-grid">
          {/* Left Text Block */}
          <div className="hero-left-col">
            <h1 className="hero-title">
              The Secrets of <br />
              <span className="flipping-word-container">
                {rotatingWords.map((word, idx) => (
                  <span 
                    key={word} 
                    className={`flipping-word ${idx === activeWordIdx ? 'active' : ''}`}
                  >
                    {word}
                  </span>
                ))}
              </span>
            </h1>
            <span className="hero-meta-subtitle">Strategic Timing Consulting</span>
            <div className="hero-small-heading">Unveil Your Decisional Path</div>
            <p className="hero-desc-short">
              Step into the objective alignment of strategic timing. Let our timing frameworks guide you through market cycles, revealing key insight.
            </p>
            <button onClick={() => setIsBookingOpen(true)} className="btn btn-secondary">
              Request a Briefing
            </button>
          </div>

          {/* Center Arched Image Frame Slider */}
          <div className="hero-center-col">
            <div className="hero-arched-wrapper">
              <div className="slideshow-track">
                {heroSlides.map((slide, idx) => (
                  <div 
                    key={idx} 
                    className={`slideshow-slide ${idx === activeHeroSlide ? 'active' : ''}`}
                  >
                    <img 
                      src={slide.image} 
                      alt={slide.alt} 
                      className={`hero-image ${idx === 1 ? 'zoomed-in' : ''}`} 
                    />
                  </div>
                ))}
              </div>
              
              {/* Slide indicators */}
              <div className="slideshow-indicators">
                {heroSlides.map((_, idx) => (
                  <button 
                    key={idx} 
                    className={`slideshow-dot ${idx === activeHeroSlide ? 'active' : ''}`}
                    onClick={() => setActiveHeroSlide(idx)}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Text Block */}
          <div className="hero-right-col">
            <div className="hero-right-text-block">
              <h2 className="hero-right-title">Discover Your Destiny <br /><em>with Clarity</em></h2>
              <button onClick={() => setIsBookingOpen(true)} className="btn btn-primary hero-bottom-cta-btn">
                Apply Online
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Core Concept Section */}
      <section className="section dark">
        <div className="container">
          <div className="concept-panel">
            <h2 className="concept-title">Most Decisions Are Not Wrong. <span>They Are Mis-timed.</span></h2>
            <p className="concept-desc">
              When the moment is misread, even the most brilliant strategy loses its impact. Strategic Timing Intelligence (STI) helps leaders map the hidden structure of time before pressure forces their hand.
            </p>
            <div className="concept-grid">
              <div className="concept-card">
                <div className="concept-icon"><ClockIcon /></div>
                <h3 className="concept-card-title">Pressure</h3>
                <p className="concept-card-desc">creates false urgency, prompting premature actions.</p>
              </div>
              <div className="concept-card">
                <div className="concept-icon"><LightningIcon /></div>
                <h3 className="concept-card-title">Urgency</h3>
                <p className="concept-card-desc">forces knee-jerk reactions over strategic foresight.</p>
              </div>
              <div className="concept-card">
                <div className="concept-icon"><EyeIcon /></div>
                <h3 className="concept-card-title">Reaction</h3>
                <p className="concept-card-desc">distorts objectivity and situational awareness.</p>
              </div>
              <div className="concept-card">
                <div className="concept-icon"><TargetIcon /></div>
                <h3 className="concept-card-title">Distorted Perception</h3>
                <p className="concept-card-desc">fatally disrupts high-stakes deal execution.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Star Guide Style Biography Section */}
      <section id="about" className="section" style={{ backgroundColor: '#FAF8F5' }}>
        <div className="container bio-grid-layout">
          <div className="bio-left-text">
            <span className="hero-subtitle">Timing Consultant</span>
            <h2>Gaurav Vadehra</h2>
            <p className="bio-text">
              Gaurav Vadehra has spent nearly three decades guiding high-impact founders, CEOs, and investment partners through critical moments of transition, transaction, and timing uncertainty.
            </p>
            <p className="bio-text">
              By synthesis of deep natural cycle knowledge, systemic observation, and executive training, Gaurav delivers an objective perspective that strips away the emotional bias.
            </p>
            <button className="btn btn-secondary" onClick={() => setIsBookingOpen(true)}>Book a Call</button>
            
            <div className="bio-stats-numbers">
              <div className="stat-num-box">
                <span className="stat-value">30 +</span>
                <span className="stat-lbl">Years Experience</span>
              </div>
              <div className="stat-num-box">
                <span className="stat-value">1k +</span>
                <span className="stat-lbl">Consultations</span>
              </div>
            </div>
          </div>
          
          <div className="bio-right-circular-frame">
            <div className="circular-portrait-container">
              {/* Starburst graphic behind circular image */}
              <div className="circular-starburst-border"></div>
              <img src="/gaurav_vadehra_portrait.png" alt="Gaurav Vadehra" className="circular-portrait" />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Card Spread Fan Section - Replicating Tarot Fan Interaction */}
      <section className="section dark overflow-hidden" style={{ borderTop: '1px solid rgba(192, 172, 147, 0.25)' }}>
        <div className="container text-center">
          <span className="hero-subtitle" style={{ color: 'var(--primary-gold)' }}>Timing Wisdom</span>
          <h2 className="concept-title" style={{ color: '#FFFFFF', marginBottom: '16px' }}>
            Guided by Cycles, <br />
            <span>Revealed by the Framework</span>
          </h2>
          <p style={{ maxWidth: '600px', margin: '0 auto 60px auto', fontSize: '15px' }}>
            Hover or interact with the STI Decisional Filter Cards below to unpack the layers of Gaurav Vadehra's workshop content.
          </p>

          <div className="interactive-card-fan">
            <div className="fan-card card-1">
              <div className="card-face-front">
                <div className="card-logo">✦</div>
                <div className="card-title">Neutral Observation</div>
              </div>
            </div>
            <div className="fan-card card-2">
              <div className="card-face-front">
                <div className="card-logo">✦</div>
                <div className="card-title">Environmental Mapping</div>
              </div>
            </div>
            <div className="fan-card card-3">
              <div className="card-face-front">
                <div className="card-logo">✦</div>
                <div className="card-title">Weak Signal Audit</div>
              </div>
            </div>
            <div className="fan-card card-4">
              <div className="card-face-front">
                <div className="card-logo">✦</div>
                <div className="card-title">Timing Cycles</div>
              </div>
            </div>
            <div className="fan-card card-5">
              <div className="card-face-front">
                <div className="card-logo">✦</div>
                <div className="card-title">Decisional Composure</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Framework Section */}
      <section id="framework" className="section">
        <div className="container">
          <div className="framework-grid">
            <div className="framework-card">
              <div className="framework-header">
                <div className="framework-card-icon"><ShieldIcon /></div>
                <h2 className="framework-card-title">Reading the Moment</h2>
              </div>
              <p className="framework-subtitle">STI gives leaders a clear structure to observe, interpret, and respond with absolute accuracy.</p>
              <ul className="framework-list">
                <li className="framework-item">
                  <span className="framework-item-bullet">✦</span>
                  <span className="framework-item-text">Neutral observation free from emotional distortion</span>
                </li>
                <li className="framework-item">
                  <span className="framework-item-bullet">✦</span>
                  <span className="framework-item-text">Environmental awareness and situational dynamics mapping</span>
                </li>
                <li className="framework-item">
                  <span className="framework-item-bullet">✦</span>
                  <span className="framework-item-text">Weak signal recognition before trend shifts occur</span>
                </li>
                <li className="framework-item">
                  <span className="framework-item-bullet">✦</span>
                  <span className="framework-item-text">Contextual analysis matching historical cycles</span>
                </li>
                <li className="framework-item">
                  <span className="framework-item-bullet">✦</span>
                  <span className="framework-item-text">Timing-based interpretation of client and market readiness</span>
                </li>
              </ul>
            </div>

            <div className="framework-card">
              <div className="framework-header">
                <div className="framework-card-icon"><AwardIcon /></div>
                <h2 className="framework-card-title">Leadership Requirements</h2>
              </div>
              <p className="framework-subtitle">Clarity, composure, and timing intelligence when environments become complex.</p>
              <ul className="framework-list">
                <li className="framework-item">
                  <span className="framework-item-bullet">✦</span>
                  <span className="framework-item-text">Ability to separate valuable signal from background noise</span>
                </li>
                <li className="framework-item">
                  <span className="framework-item-bullet">✦</span>
                  <span className="framework-item-text">Avoiding immediate emotional overreactions to crises</span>
                </li>
                <li className="framework-item">
                  <span className="framework-item-bullet">✦</span>
                  <span className="framework-item-text">Interpreting partner and opponent alignment clearly</span>
                </li>
                <li className="framework-item">
                  <span className="framework-item-bullet">✦</span>
                  <span className="framework-item-text">Recognizing timing shifts before the window closes</span>
                </li>
                <li className="framework-item">
                  <span className="framework-item-bullet">✦</span>
                  <span className="framework-item-text">Making massive decisions with quiet internal conviction</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Structural Model Diagram Section */}
      <section className="section" style={{ backgroundColor: 'rgba(197, 168, 128, 0.02)', borderTop: '1px solid var(--border-gold)' }}>
        <div className="container">
          <div className="theory-banner">
            <p className="theory-banner-text">
              "Every situation contains a hidden structure. When the key elements are identified correctly, interpretation becomes clearer and decisions become effortless."
            </p>
          </div>

          <div className="theory-grid">
            <div className="theory-card">
              <h3 className="theory-card-title">A Clearer Way to Read the Moment</h3>
              <div className="diagram-container">
                <svg className="diagram-svg" viewBox="0 0 200 200">
                  {/* Outer Circle */}
                  <circle cx="100" cy="100" r="80" fill="none" stroke="rgba(192, 172, 147, 0.4)" strokeWidth="1" strokeDasharray="3, 3" />
                  
                  {/* Triangle Connections */}
                  <polygon points="100,50 50,135 150,135" fill="none" stroke="#C0AC93" strokeWidth="1" />
                  
                  {/* Node 1: Agent */}
                  <circle cx="100" cy="50" r="18" fill="#FFFFFF" stroke="#C0AC93" strokeWidth="1" />
                  <text x="100" y="53" textAnchor="middle" fontSize="9">AGENT</text>
                  
                  {/* Node 2: Event */}
                  <circle cx="50" cy="135" r="18" fill="#FFFFFF" stroke="#C0AC93" strokeWidth="1" />
                  <text x="50" y="138" textAnchor="middle" fontSize="9">EVENT</text>

                  {/* Node 3: Perceiver */}
                  <circle cx="150" cy="135" r="18" fill="#FFFFFF" stroke="#C0AC93" strokeWidth="1" />
                  <text x="150" y="138" textAnchor="middle" fontSize="7.5">PERCEIVER</text>

                  {/* Center Core */}
                  <circle cx="100" cy="105" r="8" fill="#C0AC93" opacity="0.15" />
                  <circle cx="100" cy="105" r="3" fill="#C0AC93" />
                </svg>
              </div>
            </div>

            <div className="theory-card">
              <h3 className="theory-card-title">A Focused One-Day Executive Experience</h3>
              <ul className="benefits-list">
                <li className="benefit-item">
                  <div className="benefit-checkbox">✓</div>
                  <span className="benefit-text">Mastering neutral observation in chaotic environments</span>
                </li>
                <li className="benefit-item">
                  <div className="benefit-checkbox">✓</div>
                  <span className="benefit-text">Decoding cycles and external timing triggers</span>
                </li>
                <li className="benefit-item">
                  <div className="benefit-checkbox">✓</div>
                  <span className="benefit-text">Identifying weak signals and opportunity indicators</span>
                </li>
                <li className="benefit-item">
                  <div className="benefit-checkbox">✓</div>
                  <span className="benefit-text">Managing fear, excitement, and impatience in negotiations</span>
                </li>
                <li className="benefit-item">
                  <div className="benefit-checkbox">✓</div>
                  <span className="benefit-text">Establishing a daily discipline for decisional clarity</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Application Sectors Section */}
      <section id="sectors" className="section dark">
        <div className="container">
          <div className="section-header">
            <h2>Where STI Can Be Applied</h2>
            <p>Strategic timing principles transcend traditional advisory, integrating into every core dimension of high-stakes corporate leadership.</p>
          </div>
          <div className="sectors-wrapper">
            <div className="sectors-grid">
              <div className="sector-card">
                <div className="sector-icon">✦</div>
                <span className="sector-name">M&A & Deal Closing</span>
              </div>
              <div className="sector-card">
                <div className="sector-icon">✦</div>
                <span className="sector-name">Market Entry & Launch</span>
              </div>
              <div className="sector-card">
                <div className="sector-icon">✦</div>
                <span className="sector-name">C-Suite Hiring</span>
              </div>
              <div className="sector-card">
                <div className="sector-icon">✦</div>
                <span className="sector-name">Investor Rounds</span>
              </div>
              <div className="sector-card">
                <div className="sector-icon">✦</div>
                <span className="sector-name">Crisis & Pivot Management</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Decisional Friction Diagnostic */}
      <section id="diagnostic" className="diagnostic-section">
        <div className="container">
          <div className="section-header">
            <h2>Assess Your Decisional Friction</h2>
            <p>Identify the hidden bottlenecks in your executive timing style and discover how to correct them.</p>
          </div>

          <div className="diagnostic-card">
            {diagStep < 4 && (
              <div className="diagnostic-progress">
                <div className={`progress-bar ${diagStep >= 1 ? 'active' : ''}`}></div>
                <div className={`progress-bar ${diagStep >= 2 ? 'active' : ''}`}></div>
                <div className={`progress-bar ${diagStep >= 3 ? 'active' : ''}`}></div>
              </div>
            )}

            {diagStep === 1 && (
              <div className="diagnostic-step">
                <h3>Question 1: What is your primary bottleneck in execution?</h3>
                <div className="diagnostic-options">
                  <button className="diagnostic-opt-btn" onClick={() => selectDiagAnswer('q1', 'A')}>
                    Reacting under pressure to immediate competitive moves or crises
                  </button>
                  <button className="diagnostic-opt-btn" onClick={() => selectDiagAnswer('q1', 'B')}>
                    Hesitating on launch dates, letting competitors move first
                  </button>
                  <button className="diagnostic-opt-btn" onClick={() => selectDiagAnswer('q1', 'C')}>
                    Misinterpreting partner motivations or investor dynamics during deals
                  </button>
                </div>
              </div>
            )}

            {diagStep === 2 && (
              <div className="diagnostic-step">
                <h3>Question 2: How would you evaluate your decision-making cadence?</h3>
                <div className="diagnostic-options">
                  <button className="diagnostic-opt-btn" onClick={() => selectDiagAnswer('q2', 'A')}>
                    Fast and instinctual, but occasionally premature
                  </button>
                  <button className="diagnostic-opt-btn" onClick={() => selectDiagAnswer('q2', 'B')}>
                    Highly thorough, sometimes resulting in analysis paralysis
                  </button>
                  <button className="diagnostic-opt-btn" onClick={() => selectDiagAnswer('q2', 'C')}>
                    Variable — depends heavily on internal alignment
                  </button>
                </div>
              </div>
            )}

            {diagStep === 3 && (
              <div className="diagnostic-step">
                <h3>Question 3: In moments of high market volatility, your default state is:</h3>
                <div className="diagnostic-options">
                  <button className="diagnostic-opt-btn" onClick={() => selectDiagAnswer('q3', 'A')}>
                    Intense action — pushing the team to pivot and build
                  </button>
                  <button className="diagnostic-opt-btn" onClick={() => selectDiagAnswer('q3', 'B')}>
                    Quiet reflection — pausing to see where the dust settles
                  </button>
                  <button className="diagnostic-opt-btn" onClick={() => selectDiagAnswer('q3', 'C')}>
                    Anxious observation — seeking external advisors' consensus
                  </button>
                </div>
              </div>
            )}

            {diagStep === 4 && (
              <div className="diagnostic-step">
                <h3>Submit to View Decisional Profile</h3>
                <form className="diagnostic-form" onSubmit={submitDiagnostic}>
                  <label className="modal-label" htmlFor="diag-name">Full Name</label>
                  <input 
                    type="text" 
                    id="diag-name"
                    required
                    className="diagnostic-input" 
                    placeholder="Enter your name" 
                    value={diagUserInfo.name}
                    onChange={(e) => setDiagUserInfo(prev => ({ ...prev, name: e.target.value }))}
                  />

                  <label className="modal-label" htmlFor="diag-email">Work Email</label>
                  <input 
                    type="email" 
                    id="diag-email"
                    required
                    className="diagnostic-input" 
                    placeholder="Enter your professional email" 
                    value={diagUserInfo.email}
                    onChange={(e) => setDiagUserInfo(prev => ({ ...prev, email: e.target.value }))}
                  />
                  
                  <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
                    <button type="button" className="btn btn-secondary" onClick={() => setDiagStep(3)}>Back</button>
                    <button type="submit" className="btn btn-primary" style={{ flexGrow: 1 }}>Generate Assessment</button>
                  </div>
                </form>
              </div>
            )}

            {diagStep === 5 && diagResult && (
              <div className="diagnostic-step" style={{ textAlign: 'center' }}>
                <h4 className="diagnostic-result-header">Your Decisional Profile</h4>
                <div className="diagnostic-result-score">{diagResult.profile}</div>
                <p className="diagnostic-result-desc">{diagResult.description}</p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
                  <button className="btn btn-secondary" onClick={resetDiagnostic}>Retake Test</button>
                  <button className="btn btn-primary" onClick={() => setIsBookingOpen(true)}>Discuss Profile with Gaurav</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Testimonials Carousel Section */}
      <section id="testimonials" className="testimonials-section">
        <div className="container">
          <div className="section-header">
            <h2>Voices of Leaders</h2>
            <p>Real impact. Quiet confidence. Discover how other executives synchronized their timing with STI.</p>
          </div>

          <div className="carousel-container">
            <button className="carousel-nav-btn prev" onClick={handlePrevSlide} aria-label="Previous testimonial">◀</button>
            <button className="carousel-nav-btn next" onClick={handleNextSlide} aria-label="Next testimonial">▶</button>
            
            <div className="carousel-track" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
              {testimonials.map((t, idx) => (
                <div className="carousel-slide" key={idx}>
                  <div className="testimonial-card">
                    <div className="testimonial-quote-icon">“</div>
                    <p className="testimonial-quote">{t.quote}</p>
                    <div className="testimonial-user">
                      <img src={t.image} alt={t.name} className="testimonial-avatar" />
                      <div className="testimonial-user-info">
                        <span className="testimonial-name">{t.name}</span>
                        <span className="testimonial-role">{t.role}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="carousel-indicators">
              {testimonials.map((_, idx) => (
                <div 
                  key={idx} 
                  className={`indicator-dot ${currentSlide === idx ? 'active' : ''}`}
                  onClick={() => setCurrentSlide(idx)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Box Section */}
      <section className="section" style={{ borderTop: '1px solid var(--border-gold)', backgroundColor: 'rgba(197, 168, 128, 0.01)' }}>
        <div className="container">
          <div className="callout-box">
            <h2 className="callout-title">For Leaders Who Want to Read the Moment Better</h2>
            <p className="callout-desc">
              Get raw clarity. Reclaim decisional composure. Secure a private closed-room executive session for your senior leadership team.
            </p>
            <div className="callout-ctas">
              <button onClick={() => setIsBookingOpen(true)} className="btn btn-primary">
                Apply for Private Briefing <ArrowRightIcon />
              </button>
              <a href="#diagnostic" className="btn btn-secondary">
                Take Timing Assessment
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        {/* Zodiac footer curve graphic */}
        <div className="footer-zodiac-curve-divider">
          <ZodiacWheel className="footer-zodiac-divider-wheel" />
        </div>

        <div className="container footer-grid">
          <div className="footer-brand">
            <h4>VADEHRA ASTROLOGY CONSULTING</h4>
            <p className="footer-brand-desc">Timing. Clarity. Alignment. Premium consulting services for corporate visionaries and executives.</p>
            <div className="social-links">
              <a href="#" className="social-link-icon" aria-label="LinkedIn">in</a>
              <a href="#" className="social-link-icon" aria-label="Instagram">ig</a>
              <a href="#" className="social-link-icon" aria-label="YouTube">yt</a>
            </div>
          </div>

          <div className="footer-nav">
            <h4>Quick Links</h4>
            <ul className="footer-nav-list">
              <li><a href="#" className="footer-nav-link">Home</a></li>
              <li><a href="#about" className="footer-nav-link">About Gaurav</a></li>
              <li><a href="#framework" className="footer-nav-link">The STI Framework</a></li>
              <li><a href="#sectors" className="footer-nav-link">Industries Served</a></li>
              <li><a href="#diagnostic" className="footer-nav-link">Timing Assessment</a></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4>Get In Touch</h4>
            <div className="footer-contact-info">
              <div className="footer-contact-item">
                <span className="footer-contact-item-icon">✉</span>
                <span>connect@vadehra.com</span>
              </div>
              <div className="footer-contact-item">
                <span className="footer-contact-item-icon">☎</span>
                <span>+91 98100 12345</span>
              </div>
              <div className="footer-contact-item">
                <span className="footer-contact-item-icon">📍</span>
                <span>New Delhi, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="container footer-bottom">
          <p>© {new Date().getFullYear()} Vadehra Consulting. All rights reserved.</p>
          <p>Discretion & Confidentiality Guaranteed.</p>
        </div>
      </footer>

      {/* Booking Form Modal */}
      {isBookingOpen && (
        <div className="modal-overlay" onClick={() => setIsBookingOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setIsBookingOpen(false)}>×</button>
            <h3 className="modal-title">Request Private Briefing</h3>
            <p className="modal-subtitle">Direct, confidential inquiry with Gaurav Vadehra's office.</p>
            <form className="modal-form" onSubmit={handleBookingSubmit}>
              <div>
                <label className="modal-label" htmlFor="name">Name</label>
                <input type="text" id="name" required className="diagnostic-input" placeholder="e.g. Johnathan Doe" />
              </div>

              <div>
                <label className="modal-label" htmlFor="org">Organization</label>
                <input type="text" id="org" required className="diagnostic-input" placeholder="e.g. Acme Corporation" />
              </div>

              <div>
                <label className="modal-label" htmlFor="email">Work Email</label>
                <input type="email" id="email" required className="diagnostic-input" placeholder="e.g. john@company.com" />
              </div>

              <div>
                <label className="modal-label" htmlFor="brief">Brief description of timing bottleneck</label>
                <textarea id="brief" rows="3" className="diagnostic-input" placeholder="e.g., Upcoming M&A integration, market expansion timing uncertainty..." style={{ resize: 'none' }}></textarea>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '10px' }}>
                Submit Private Application
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
