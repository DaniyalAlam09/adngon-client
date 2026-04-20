import React from 'react';
import SEO from '../components/SEO';

const PrivacyPolicy = () => {
  return (
    <div className="policy-container animate-fade-in">
      <SEO title="Privacy Policy" description="Read our privacy policy to understand how we protect your data." />
      <div className="container">
        <h1>Privacy Policy</h1>
        <div className="policy-content">
          <p>Last updated: April 20, 2026</p>
          <p>At Aangan, we take your privacy seriously. This Privacy Policy explains how we collect, use, and protect your information when you use our mobile application and website.</p>
          
          <h2>1. Information We Collect</h2>
          <p>We collect information you provide directly to us, such as your name, email address, and event details. We also collect location data to help you find nearby events, provided you give us permission.</p>
          
          <h2>2. How We Use Your Information</h2>
          <p>We use your information to operate and improve our platform, facilitate communication between hosts and participants, and ensure the safety of our community.</p>
          
          <h2>3. Sharing of Information</h2>
          <p>We do not sell your personal information. We only share data necessary to facilitate event coordination or when required by law.</p>
          
          <h2>4. Data Security</h2>
          <p>We implement industry-standard security measures to protect your data. However, no method of transmission over the internet is 100% secure.</p>
          
          <h2>5. Your Rights</h2>
          <p>You have the right to access, correct, or delete your personal information at any time through the app settings or by contacting us.</p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
