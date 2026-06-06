import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, CheckCircle, Send } from 'lucide-react';
import PageTransition from '../components/PageTransition';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [selectedServices, setSelectedServices] = useState([]);
  const [timeline, setTimeline] = useState(3);
  const [budget, setBudget] = useState('Growth');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  const servicesList = [
    'Software', 'Web & App', 'UI/UX Design', 
    'SEO / SEM', 'Media Prod', 'Marketing', 
    '3D Modelling', '3D Marketing'
  ];

  const budgetTiers = ['Starter', 'Growth', 'Enterprise'];

  const toggleService = (service) => {
    if (selectedServices.includes(service)) {
      setSelectedServices(selectedServices.filter((s) => s !== service));
    } else {
      setSelectedServices([...selectedServices, service]);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const calculateComplexity = () => {
    let score = selectedServices.length * 15;
    if (budget === 'Enterprise') score += 30;
    if (budget === 'Growth') score += 15;
    if (timeline < 2) score += 20; 
    return Math.min(100, score || 10);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setFormError('Please fill out all required fields.');
      return;
    }
    
    setFormError('');
    setIsSubmitted(true);

    const subject = `SudoTech Project Scope Inquiry - ${formData.name}`;
    const body = `Hi SudoTech Team,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nProject Scope Parameters:\n- Selected Services: ${selectedServices.length > 0 ? selectedServices.join(', ') : 'None'}\n- Project Timeline: ${timeline} month(s)\n- Budget Category: ${budget}\n- Scope Complexity Score: ${calculateComplexity()}%\n\nDetailed Inquiry Message:\n${formData.message}\n\n[End of Inquiry Payload]`;

    // Open mail client
    window.location.href = `mailto:sudotech2026@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const generatePlaceholderMessage = () => {
    const servicesStr = selectedServices.length > 0 
      ? selectedServices.join(', ') 
      : '[No services selected]';
    return `Hi SudoTech team,\n\nI am interested in collaborating on a project focusing on: ${servicesStr}.\nEstimated Timeline: ${timeline} Month(s).\nBudget Tier: ${budget}.\n\nHere are some additional details: `;
  };

  const autofillMessage = () => {
    setFormData({
      ...formData,
      message: generatePlaceholderMessage()
    });
  };

  return (
    <PageTransition>
      <div className="contact-page">
        {/* Hero */}
        <section className="contact-hero container">
          <span className="section-label">Connect</span>
          <h1 className="contact-title">Let's build something <span style={{ color: 'var(--accent-color)' }}>amazing</span></h1>
          <p className="contact-subtitle">
            Configure your project parameters or send SudoTech a direct message.
          </p>
        </section>

        {/* Layout Grid */}
        <section className="contact-layout-section" style={{ padding: '2rem 0 10rem' }}>
          <div className="container contact-grid">
            
            {/* Left Column: Info & Interactive Builder */}
            <div className="contact-info-panel">
              
              {/* Business Card Info */}
              <div className="info-cards-wrapper">
                <h3 className="panel-header">// Contact Channels</h3>
                
                <div className="contact-card-item">
                  <span className="contact-icon-wrapper-large"><Phone size={18} /></span>
                  <div>
                    <span className="info-label">Phone</span>
                    <a href="tel:+254793896667" className="info-value">+254 793 896 667</a>
                  </div>
                </div>

                <div className="contact-card-item">
                  <span className="contact-icon-wrapper-large"><Mail size={18} /></span>
                  <div>
                    <span className="info-label">Email</span>
                    <a href="mailto:sudotech2026@gmail.com" className="info-value">sudotech2026@gmail.com</a>
                  </div>
                </div>

                <div className="contact-card-item">
                  <span className="contact-icon-wrapper-large"><MapPin size={18} /></span>
                  <div>
                    <span className="info-label">Location</span>
                    <span className="info-value">Kenya</span>
                  </div>
                </div>
              </div>

              {/* Interactive Scope Builder */}
              <div className="project-planner">
                <h3 className="panel-header">// Project Planner</h3>
                <p className="planner-intro">Select your specs to write your project inquiry layout.</p>
                
                {/* Services */}
                <div className="planner-group">
                  <label className="planner-label">Choose Services</label>
                  <div className="planner-pills">
                    {servicesList.map((service) => {
                      const isActive = selectedServices.includes(service);
                      return (
                        <button
                          key={service}
                          type="button"
                          onClick={() => toggleService(service)}
                          className={`planner-pill interactive-pill ${isActive ? 'active' : ''}`}
                        >
                          {service}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Timeline */}
                <div className="planner-group">
                  <div className="planner-slider-header">
                    <label className="planner-label">Duration Scale</label>
                    <span className="slider-value">{timeline} {timeline === 1 ? 'month' : 'months'}</span>
                  </div>
                  <input 
                    type="range" 
                    min="1" 
                    max="6" 
                    value={timeline} 
                    onChange={(e) => setTimeline(parseInt(e.target.value))}
                    className="planner-range-slider"
                  />
                </div>

                {/* Budget */}
                <div className="planner-group">
                  <label className="planner-label">Budget Tier</label>
                  <div className="planner-pills-row">
                    {budgetTiers.map((tier) => (
                      <button
                        key={tier}
                        type="button"
                        onClick={() => setBudget(tier)}
                        className={`planner-pill interactive-pill ${budget === tier ? 'active' : ''}`}
                      >
                        {tier}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Score */}
                <div className="complexity-output">
                  <div className="complexity-header">
                    <span>Scope Scale Complexity</span>
                    <span>{calculateComplexity()}%</span>
                  </div>
                  <div className="complexity-bar-track">
                    <motion.div 
                      className="complexity-bar-fill"
                      animate={{ width: `${calculateComplexity()}%` }}
                      transition={{ type: 'spring', stiffness: 80 }}
                    />
                  </div>
                </div>

                {/* Fill */}
                <button
                  type="button"
                  onClick={autofillMessage}
                  className="btn-taste btn-taste-outline autofill-btn"
                >
                  Write Out Message Template
                </button>
              </div>

            </div>

            {/* Right Column: Form Panel */}
            <div className="contact-form-panel">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form 
                    key="contact-form"
                    onSubmit={handleSubmit}
                    className="contact-form"
                    initial={{ opacity: 0, x: 15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -15 }}
                    transition={{ duration: 0.5 }}
                  >
                    <h3 className="panel-header">// Send Message</h3>
                    
                    {formError && <div className="form-error-banner">{formError}</div>}

                    {/* Name */}
                    <div className="form-group-float">
                      <input 
                        type="text" 
                        id="name"
                        name="name" 
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder=" "
                        className="form-input-float"
                      />
                      <label htmlFor="name" className="form-label-float">Your Name *</label>
                    </div>

                    {/* Email */}
                    <div className="form-group-float">
                      <input 
                        type="email" 
                        id="email"
                        name="email" 
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder=" "
                        className="form-input-float"
                      />
                      <label htmlFor="email" className="form-label-float">Your Email *</label>
                    </div>

                    {/* Message */}
                    <div className="form-group-float">
                      <textarea 
                        id="message"
                        name="message" 
                        required
                        rows="6"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder=" "
                        className="form-input-float"
                      />
                      <label htmlFor="message" className="form-label-float">Describe Project Specs *</label>
                    </div>

                    <button type="submit" className="btn-taste btn-taste-accent form-submit-btn">
                      Transmit Inquiry <Send size={12} style={{ marginLeft: '10px' }} />
                    </button>
                  </motion.form>
                ) : (
                  <motion.div 
                    key="success-card"
                    className="success-state"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                  >
                    <CheckCircle size={40} className="success-icon" />
                    <h3 className="success-title">Transmission Successful</h3>
                    <p className="success-desc">
                      Thank you, <strong>{formData.name}</strong>. Your project parameter logs have been compiled. A mail client prompt has been generated to transmit your message to <strong>sudotech2026@gmail.com</strong>.
                    </p>
                    <button 
                      type="button" 
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({ name: '', email: '', message: '' });
                        setSelectedServices([]);
                      }}
                      className="btn-taste btn-taste-outline success-reset-btn"
                    >
                      Reset Console
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </section>
      </div>
    </PageTransition>
  );
}
