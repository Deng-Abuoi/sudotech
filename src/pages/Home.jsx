import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { ArrowRight, Code, Smartphone, Palette, Search, Video, Box } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import CanvasParticles from '../components/CanvasParticles';

// Interactive Scroll-Driven Word Opacity Reveal
function ScrollRevealText() {
  const containerRef = useRef(null);
  const text = "At SudoTech, we believe technology is more than systems and code — it is a tool for connection, identity, storytelling, and progress. We bridge creativity and technology to empower startups, communities, and businesses across Africa.";
  const words = text.split(" ");

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end center"]
  });

  return (
    <div ref={containerRef} className="reveal-text-container">
      {words.map((word, i) => {
        // Map word indexes to opacity ranges
        const start = i / words.length;
        const end = (i + 1.5) / words.length;
        // eslint-disable-next-line react-hooks-rules-of-hooks
        const opacity = useTransform(scrollYProgress, [start, end], [0.1, 1]);

        return (
          <motion.span 
            key={i} 
            className="reveal-word"
            style={{ opacity }}
          >
            {word}
          </motion.span>
        );
      })}
    </div>
  );
}

export default function Home() {
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const bentoGridVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const bentoCardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const marqueeItems = [
    'Software Solutions',
    'Web & App Dev',
    'UI/UX Design',
    'SEO / SEM Services',
    'Media Production',
    '3D Visualization',
    'Digital Marketing'
  ];

  return (
    <PageTransition>
      <div className="home-page">
        {/* HERO SECTION - Cinematic Center Stance */}
        <section className="hero-section container" style={{ position: 'relative', overflow: 'hidden' }}>
          <CanvasParticles />
          <div className="hero-content" style={{ position: 'relative', zIndex: 1 }}>
            <span className="hero-badge">
              // Digital Architecture Studio
            </span>
            
            {/* Clean Minimal Typography Heading */}
            <h1 className="hero-title">
              We shape digital systems <br />
              to innovate and transform.
            </h1>

            <p className="hero-description">
              SudoTech delivers high-craft software engineering, premium visual designs, and immersive 3D modelling. Built to scale businesses and amplify storytelling across Africa.
            </p>

            <div className="hero-actions">
              <Link to="/contact" className="btn-taste btn-taste-accent">
                Start A Project <ArrowRight size={16} />
              </Link>
              <Link to="/services" className="btn-taste btn-taste-outline">
                Explore Capabilities
              </Link>
            </div>
          </div>
        </section>

        {/* Infinite Typography Marquee Banner */}
        <div className="marquee-container">
          <div className="marquee-content">
            {/* Duplicate list to enable continuous looping */}
            {[...marqueeItems, ...marqueeItems].map((item, idx) => (
              <span key={idx} className="marquee-item">
                {item} <span className="marquee-dot" />
              </span>
            ))}
          </div>
        </div>

        {/* INTERACTION INTEREST: Gapless Bento Grid */}
        <section className="section-chapter container">
          <span className="section-label">Selected Focus</span>
          <h2 className="section-title" style={{ maxWidth: '600px' }}>
            Engineering meets <br />
            creative media.
          </h2>

          <motion.div 
            variants={bentoGridVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-50px' }}
            className="bento-grid"
          >
            {/* Card 1: Custom Software Solutions (Large) */}
            <motion.div variants={bentoCardVariants} className="bento-card bento-large">
              <div className="bento-card-header">
                <span className="bento-icon-box"><Code size={20} /></span>
                <h3 className="bento-card-title">Custom Software Solutions</h3>
              </div>
              <p className="bento-card-desc">
                Architecting robust database systems, scalable APIs, and secure microservices built to withstand heavy traffic and operational scale.
              </p>
            </motion.div>

            {/* Card 2: Web & Mobile Apps (Medium) */}
            <motion.div 
              variants={bentoCardVariants} 
              className="bento-card bento-medium"
            >
              <div className="bento-card-header">
                <span className="bento-icon-box"><Smartphone size={20} /></span>
                <h3 className="bento-card-title">Web & App Development</h3>
              </div>
              <p className="bento-card-desc">
                Engineering high-performance single page web applications and native mobile portals using clean, modular code.
              </p>
            </motion.div>

            {/* Card 3: UI/UX & Design Systems (Medium) */}
            <motion.div variants={bentoCardVariants} className="bento-card bento-medium">
              <div className="bento-card-header">
                <span className="bento-icon-box"><Palette size={20} /></span>
                <h3 className="bento-card-title">UI/UX Design</h3>
              </div>
              <p className="bento-card-desc">
                Designing conversion-oriented user flows, interactive blueprints, and pixel-perfect atomic design systems.
              </p>
            </motion.div>

            {/* Card 4: 3D Visualization & Architectural Modelling (Large) */}
            <motion.div variants={bentoCardVariants} className="bento-card bento-large">
              <div className="bento-card-header">
                <span className="bento-icon-box"><Box size={20} /></span>
                <h3 className="bento-card-title">3D Architectural Modelling</h3>
              </div>
              <p className="bento-card-desc">
                Constructing cinematic 3D interior and exterior elevations, layouts, and virtual walkthroughs.
              </p>
            </motion.div>
          </motion.div>
        </section>

        {/* DESIRE: Word-by-Word Scroll Opacity Reveal */}
        <section className="section-chapter container">
          <ScrollRevealText />
        </section>

        {/* ACTION: Massive Action Footer CTA */}
        <section className="section-chapter container" style={{ paddingBottom: '12rem' }}>
          <div className="cta-card" style={{ borderRadius: '32px', border: '1px solid var(--border-color)' }}>
            <h2 className="cta-title">
              Let's create something <span className="highlight-text">significant</span>.
            </h2>
            <p className="cta-desc">
              Contact our engineering and creative team today. We'll set up a briefing and estimate scope complexity.
            </p>
            <Link to="/contact" className="btn-taste btn-taste-accent cta-btn">
              Configure Project <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
