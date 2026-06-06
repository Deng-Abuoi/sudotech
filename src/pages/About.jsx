import { motion } from 'framer-motion';
import { Eye, Target, Users, Heart, Zap } from 'lucide-react';
import PageTransition from '../components/PageTransition';

export default function About() {
  const values = [
    {
      title: 'Innovation-First',
      desc: 'We explore the bleeding edge of software engineering, 3D systems, and creative media to build architectures that are built for tomorrow.',
      icon: <Zap size={20} />
    },
    {
      title: 'Deep Connection',
      desc: 'Technology is more than code. It is an identity, a story, and a pipeline to build real connections between brands and their audiences.',
      icon: <Users size={20} />
    },
    {
      title: 'Integrity & Detail',
      desc: 'We are obsessed with pixel-perfection, clean semantic structures, and building robust, maintainable applications.',
      icon: <Heart size={20} />
    }
  ];

  return (
    <PageTransition>
      <div className="about-page">
        {/* Intro Hero */}
        <section className="about-hero container">
          <span className="section-label">Story</span>
          <h1 className="about-title">
            Architects of <br />
            <span style={{ color: 'var(--accent-color)' }}>Digital Progress</span>
          </h1>
          <p className="about-subtitle">
            SudoTech is a leading creative technology company. We deliver modern, scalable, and visually powerful solutions that help brands grow in the digital era.
          </p>
        </section>

        {/* Story details */}
        <section className="section-chapter container">
          <div className="split-overlap-grid">
            <motion.div 
              className="story-card"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <h3 className="story-header">// Our Philosophy</h3>
              <p className="story-text">
                At SudoTech, we believe technology is more than systems and code — it is a tool for connection, identity, storytelling, and progress. We aim to bridge creativity and technology to empower startups, businesses, and organizations.
              </p>
              <p className="story-text">
                Whether constructing custom APIs, high-performance web applications, or immersive 3D architectural elevations, our approach is defined by engineering precision and modern visual aesthetics.
              </p>
            </motion.div>

            <div className="vision-mission-column">
              {/* Vision */}
              <motion.div 
                className="vision-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="card-icon-header">
                  <span className="about-card-icon"><Eye size={18} /></span>
                  <h4>Vision</h4>
                </div>
                <p>
                  To become a leading African digital innovation and creative technology company shaping the future through design, technology, and media.
                </p>
              </motion.div>

              {/* Mission */}
              <motion.div 
                className="mission-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="card-icon-header">
                  <span className="about-card-icon"><Target size={18} /></span>
                  <h4>Mission</h4>
                </div>
                <p>
                  To build impactful digital solutions that empower brands, communities, and businesses through creativity, innovation, and technology.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="section-chapter container" style={{ paddingBottom: '12rem' }}>
          <div className="section-header text-center-desktop">
            <span className="section-label" style={{ justifyContent: 'center' }}>Values</span>
            <h2 className="section-title">Core Parameters</h2>
          </div>

          <div className="values-grid">
            {values.map((val, idx) => (
              <motion.div 
                key={val.title}
                className="value-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="value-icon-circle">{val.icon}</div>
                <h3 className="value-title">{val.title}</h3>
                <p className="value-desc">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
