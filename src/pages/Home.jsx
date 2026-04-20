import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, Calendar, MessageSquare, ShieldCheck, MapPin, 
  Zap, ChevronDown, Star, ArrowRight, Play 
} from 'lucide-react';
import SEO from '../components/SEO';

const Home = () => {
  return (
    <div className="home-page">
      <SEO 
        title="Connect & Gather" 
        description="Aangan is the premium community platform for hosting and discovering local events."
      />
      
      {/* Hero Section */}
      <section className="hero" style={{ paddingBottom: '10rem' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '4rem', flexWrap: 'wrap' }}>
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-content"
            style={{ flex: 1, minWidth: '320px' }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 16px', background: 'rgba(30,77,74,0.05)', borderRadius: '100px', marginBottom: '20px' }}>
              <span style={{ width: '8px', height: '8px', background: 'var(--primary)', borderRadius: '50%' }}></span>
              <span style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--primary)', letterSpacing: '1px', textTransform: 'uppercase' }}>Join the movement</span>
            </div>
            <h1 className="animate-fade-in" style={{ fontSize: '5rem', marginBottom: '2rem' }}>
              Bring Back <br/> The <span className="gradient-text">Courtyard</span> Spirit.
            </h1>
            <p style={{ fontSize: '1.3rem', marginBottom: '3rem', lineHeight: '1.6' }}>
              Aangan reinvented. A digital space where neighbors become friends and communities thrive through shared experiences.
            </p>
            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
              <button className="btn-primary" style={{ padding: '1.2rem 2.5rem', borderRadius: '12px' }}>Download the App</button>
              <button style={{ 
                background: 'white', 
                color: 'var(--primary)', 
                border: '1px solid var(--primary)',
                padding: '1.2rem 2.5rem',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}> <Play size={18} fill="currentColor" /> Watch Story</button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            style={{ flex: 1, minWidth: '320px', position: 'relative' }}
          >
            <div style={{ 
              position: 'relative', 
              zIndex: 2, 
              background: 'white', 
              padding: '10px', 
              borderRadius: '40px', 
              boxShadow: '0 50px 100px rgba(30,77,74,0.15)' 
            }}>
              <img 
                src="/assets/app_mockup.png" 
                alt="Aangan App Preview" 
                style={{ width: '100%', borderRadius: '32px', display: 'block' }}
              />
            </div>
            {/* Decorative circles */}
            <div style={{ position: 'absolute', top: '-10%', right: '-10%', width: '200px', height: '200px', background: 'var(--secondary)', borderRadius: '50%', filter: 'blur(100px)', opacity: 0.2, zIndex: 1 }}></div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <div className="container">
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="stats-bar"
        >
          <StatItem number="10k+" label="Active Communities" />
          <StatItem number="250k" label="Events Hosted" />
          <StatItem number="4.9" label="App Store Rating" />
          <StatItem number="50k" label="Monthly Active" />
        </motion.div>
      </div>

      {/* Features Section */}
      <section id="features" className="features" style={{ paddingTop: '12rem' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '6rem' }}>
            <h2 style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }}>Designed for Connectivity</h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>
              We've stripped away the noise to focus on what truly matters: real human interaction.
            </p>
          </div>
          
          <div className="features-grid">
            <FeatureCard 
              icon={<Calendar size={32} />} 
              title="Seamless Hosting" 
              desc="From local pottery workshops to backyard concerts, listing an event takes less than 60 seconds."
              delay={0}
            />
            <FeatureCard 
              icon={<MessageSquare size={32} />} 
              title="Contextual Chat" 
              desc="Every event gets its own dedicated space for coordination, photo sharing, and making plans."
              delay={0.1}
            />
            <FeatureCard 
              icon={<ShieldCheck size={32} />} 
              title="Verified Circles" 
              desc="Host and join with confidence with our comprehensive identity verification and community trust scores."
              delay={0.2}
            />
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section style={{ background: 'white' }}>
        <div className="container">
          <h2 style={{ fontSize: '3rem', textAlign: 'center', marginBottom: '5rem' }}>How Aangan Works</h2>
          <div className="steps-grid">
            <Step number="01" title="Discover" desc="Browse curated gatherings happening in your neighborhood. Filter by interests like 'Art', 'Music', or 'Wellness'." />
            <Step number="02" title="Join & Chat" desc="Request to join and instantly enter the event's inner circle to coordinate with your host and fellow participants." />
            <Step number="03" title="Gather" desc="Meet up in the real world, share the experience, and grow your local network one courtyard at a time." />
          </div>
        </div>
      </section>

      {/* Agenda Section */}
      <section id="agenda" className="agenda-section" style={{ background: '#FAF7F2' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '6rem', alignItems: 'center' }}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 style={{ fontSize: '3.5rem', marginBottom: '2rem', lineHeight: 1.1 }}>
                Our <span className="gradient-text">Commitment</span> to You
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <AgendaItem 
                  icon={<Star className="gradient-text" />} 
                  title="Quality Over Quantity" 
                  desc="We don't optimize for scrolls; we optimize for goals—specifically, real-life meetings." 
                />
                <AgendaItem 
                  icon={<MapPin className="gradient-text" />} 
                  title="Rooted Locally" 
                  desc="Your data stays local. We prioritize community privacy and neighborhood-driven growth." 
                />
                <AgendaItem 
                  icon={<Zap className="gradient-text" />} 
                  title="Direct Action" 
                  desc="Experience a zero-ad, zero-distraction interface designed to get you out of the house." 
                />
              </div>
            </motion.div>
            
            <motion.div 
              style={{ background: 'var(--primary)', padding: '4rem', borderRadius: '40px', color: 'white', position: 'relative', overflow: 'hidden' }}
              whileHover={{ scale: 1.02 }}
            >
              <h3 style={{ fontSize: '2.5rem', color: 'white', marginBottom: '2rem' }}>Join the Host Network</h3>
              <p style={{ fontSize: '1.1rem', marginBottom: '3rem', opacity: 0.9 }}>
                Community leaders choose Aangan to manage their gatherings. Get exclusive access to host tools, analytics, and neighborhood outreach features.
              </p>
              <button style={{ 
                background: 'white', 
                color: 'var(--primary)', 
                padding: '1.2rem 3rem', 
                borderRadius: '50px', 
                fontSize: '1.1rem', 
                fontWeight: '700',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}>Become a Host <ArrowRight size={20} /></button>
              
              <div style={{ position: 'absolute', bottom: '-10%', right: '-10%', width: '150px', height: '150px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%' }}></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq">
        <div className="container">
          <h2 style={{ fontSize: '3rem', textAlign: 'center', marginBottom: '4rem' }}>Questions?</h2>
          <div className="faq-container">
            <FAQItem question="Is Aangan free to use?" answer="Yes! Aangan is free for participants. Hosts can manage up to 3 events per month for free, with premium tools available for community leaders." />
            <FAQItem question="How do you ensure user safety?" answer="All hosts undergo identity verification. We also use a community trust score system where participants can leave reviews after every event." />
            <FAQItem question="What kind of events can I host?" answer="Anything that brings people together! From book clubs and yoga in the park to professional workshops and neighborhood potlucks." />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section style={{ padding: '4rem 0 8rem' }}>
        <div className="container">
          <motion.div 
            whileHover={{ y: -5 }}
            className="glass-panel" 
            style={{ 
              padding: '6rem 4rem', 
              textAlign: 'center', 
              background: 'linear-gradient(135deg, var(--primary) 0%, #153937 100%)', 
              color: 'white',
              border: 'none',
              borderRadius: '40px'
            }}
          >
            <h2 style={{ fontSize: '4rem', color: 'white', marginBottom: '2rem' }}>The future is local.</h2>
            <p style={{ fontSize: '1.4rem', maxWidth: '700px', margin: '0 auto 4rem', opacity: 0.9 }}>
              Experience the platform that's turning digital connections into lifelong neighborly bonds.
            </p>
            <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" style={{ height: '60px', cursor: 'pointer' }} />
              <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Play Store" style={{ height: '60px', cursor: 'pointer' }} />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

const StatItem = ({ number, label }) => (
  <div className="stat-item">
    <span className="stat-number">{number}</span>
    <span className="stat-label">{label}</span>
  </div>
);

const FeatureCard = ({ icon, title, desc, delay }) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    whileHover={{ y: -10 }}
    className="feature-card glass-panel"
  >
    <div className="feature-icon">{icon}</div>
    <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>{title}</h3>
    <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: '1.7' }}>{desc}</p>
  </motion.div>
);

const Step = ({ number, title, desc }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="step-card"
  >
    <span className="step-number">{number}</span>
    <h3 style={{ fontSize: '1.8rem', marginBottom: '1.5rem' }}>{title}</h3>
    <p style={{ color: 'var(--text-muted)', lineHeight: '1.7' }}>{desc}</p>
  </motion.div>
);

const AgendaItem = ({ icon, title, desc }) => (
  <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
    <div style={{ marginTop: '0.4rem', padding: '10px', background: 'rgba(30,77,74,0.05)', borderRadius: '12px' }}>{icon}</div>
    <div>
      <h4 style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>{title}</h4>
      <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: '1.6' }}>{desc}</p>
    </div>
  </div>
);

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="faq-item">
      <div className="faq-question" onClick={() => setIsOpen(!isOpen)}>
        {question}
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
          <ChevronDown size={20} />
        </motion.div>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="faq-answer"
          >
            {answer}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Home;
