import React from 'react';
import SEO from '../components/SEO';

const Terms = () => {
  return (
    <div className="policy-container animate-fade-in">
      <SEO title="Terms & Conditions" description="Terms and conditions for using the Aangan platform." />
      <div className="container">
        <h1>Terms & Conditions</h1>
        <div className="policy-content">
          <p>Last updated: April 20, 2026</p>
          <p>By using Aangan, you agree to the following terms and conditions. Please read them carefully.</p>
          
          <h2>1. Use of the Platform</h2>
          <p>You must be at least 18 years old to use this platform. You are responsible for maintaining the confidentiality of your account.</p>
          
          <h2>2. Host Responsibilities</h2>
          <p>Hosts are responsible for the accuracy of their event listings and the safety of the venues they provide. Aangan is not liable for issues arising during physical gatherings.</p>
          
          <h2>3. Prohibited Content</h2>
          <p>Users may not post illegal, offensive, or harmful content. We reserve the right to remove any content or user that violates these standards.</p>
          
          <h2>4. Intellectual Property</h2>
          <p>The Aangan name, logo, and all original content are the property of Aangan and protected by copyright laws.</p>
          
          <h2>5. Limitation of Liability</h2>
          <p>Aangan provides a platform for connectivity and is not responsible for the behavior of its users or the outcome of events coordinated through the app.</p>
        </div>
      </div>
    </div>
  );
};

export default Terms;
