import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={{ padding: '6rem 0 3rem', borderTop: '1px solid var(--glass-border)', marginTop: '4rem' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem' }}>
          <div>
            <h3 style={{ marginBottom: '1.5rem', fontFamily: 'var(--font-heading)' }}>AANGAN</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              Bringing people together, one courtyard at a time. The ultimate platform for local gatherings.
            </p>
          </div>
          <div>
            <h4 style={{ marginBottom: '1.2rem', fontSize: '1rem' }}>Platform</h4>
            <ul style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              <li style={{ marginBottom: '0.8rem' }}><a href="#features">Features</a></li>
              <li style={{ marginBottom: '0.8rem' }}><a href="#agenda">Agenda</a></li>
              <li style={{ marginBottom: '0.8rem' }}><button style={{ background: 'none', color: 'inherit', padding: 0 }}>Join as Host</button></li>
            </ul>
          </div>
          <div>
            <h4 style={{ marginBottom: '1.2rem', fontSize: '1rem' }}>Legal</h4>
            <ul style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              <li style={{ marginBottom: '0.8rem' }}><Link to="/privacy">Privacy Policy</Link></li>
              <li style={{ marginBottom: '0.8rem' }}><Link to="/terms">Terms & Conditions</Link></li>
            </ul>
          </div>
          <div>
            <h4 style={{ marginBottom: '1.2rem', fontSize: '1rem' }}>Connect</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              support@aangan.app
            </p>
          </div>
        </div>
        <div style={{ marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid var(--glass-border)', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
          © {new Date().getFullYear()} Aangan App. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
