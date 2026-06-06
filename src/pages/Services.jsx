import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Code, 
  Smartphone, 
  Palette, 
  Search, 
  Video, 
  Megaphone, 
  Box, 
  Layers,
  Compass,
  ArrowRight
} from 'lucide-react';
import PageTransition from '../components/PageTransition';

export default function Services() {
  const serviceList = [
    {
      title: 'Custom Software Solutions',
      desc: 'Architecting scalable backend databases, microservice pipelines, and custom logic modules engineered to handle heavy operational demand.',
      icon: <Code size={20} />,
      size: 'large'
    },
    {
      title: 'Web & App Development',
      desc: 'Engineering ultra-fast single page web apps and native iOS & Android mobile platforms using modular React frameworks.',
      icon: <Smartphone size={20} />,
      size: 'medium'
    },
    {
      title: 'UI/UX Design',
      desc: 'Designing user-friendly flows, structural wireframes, visual prototypes, and atomic design systems targeting high conversions.',
      icon: <Palette size={20} />,
      size: 'medium'
    },
    {
      title: 'Branding & Strategy',
      desc: 'Defining premium corporate identities, logo architectures, brand narratives, and long-term digital growth roadmaps.',
      icon: <Compass size={20} />,
      size: 'medium'
    },
    {
      title: 'SEM / SEO Services',
      desc: 'Optimizing search visibilities, semantic audits, crawler logs, indexation paths, and targeted advertising pipelines.',
      icon: <Search size={20} />,
      size: 'medium'
    },
    {
      title: 'Design & Media Production',
      desc: 'Producing unified branding guides, corporate story videos, high-fidelity graphics, and cinematic motion designs.',
      icon: <Video size={20} />,
      size: 'large'
    },
    {
      title: 'Digital Marketing',
      desc: 'Deploying high-ROI advertising campaigns across social pipelines, audience tracking setups, and automated funnel triggers.',
      icon: <Megaphone size={20} />,
      size: 'medium'
    },
    {
      title: '3D Architectural Modelling',
      desc: 'Building high-fidelity interior and exterior CAD renderings, structural elevations, and virtual walkthrough tours.',
      icon: <Box size={20} />,
      size: 'large'
    },
    {
      title: '3D Marketing',
      desc: 'Leveraging web-based interactive 3D product configurations, CGI animations, and spatial presentation models.',
      icon: <Layers size={20} />,
      size: 'medium'
    }
  ];

  const gridVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <PageTransition>
      <div className="services-page">
        {/* Header */}
        <section className="services-hero container">
          <span className="section-label">Capabilities</span>
          <h1 className="services-title">
            We Build <br />
            <span style={{ color: 'var(--accent-color)' }}>Digital Solutions</span>
          </h1>
          <p className="services-subtitle">
            SudoTech combines deep software engineering with premium creative design. Explore our core services below.
          </p>
        </section>

        {/* Bento Grid */}
        <section className="services-grid-section">
          <div className="container">
            <motion.div 
              variants={gridVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-50px' }}
              className="bento-grid"
            >
              {serviceList.map((service) => (
                <motion.div
                  key={service.title}
                  variants={cardVariants}
                  className={`bento-card bento-${service.size}`}
                >
                  <div className="bento-card-header">
                    <span className="bento-icon-box">{service.icon}</span>
                    <h3 className="bento-card-title">{service.title}</h3>
                  </div>
                  
                  <p className="bento-card-desc">{service.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="editorial-section" style={{ borderBottom: 'none', paddingBottom: '10rem' }}>
          <div className="container">
            <div className="cta-card">
              <h3 className="services-cta-title" style={{ fontSize: '2rem', fontFamily: 'var(--font-display)' }}>Require a Custom Integration?</h3>
              <p className="services-cta-desc">
                Most platforms require a custom blend of code, design, and rendering. Let's configure a plan that fits.
              </p>
              <Link to="/contact" className="btn-taste btn-taste-accent services-cta-btn">
                Configure Project <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
