import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ title, description, keywords, ogImage }) => {
  const siteTitle = "Aangan | Connect, Gather, Celebrate";
  const defaultDesc = "Aangan is the ultimate community platform to host, discover, and join local events. Connect with your neighbors and celebrate together.";
  
  return (
    <Helmet>
      <title>{title ? `${title} | Aangan` : siteTitle}</title>
      <meta name="description" content={description || defaultDesc} />
      <meta name="keywords" content={keywords || "events, local community, hosting, meetups, gatherings, Aangan app"} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title || siteTitle} />
      <meta property="og:description" content={description || defaultDesc} />
      {ogImage && <meta property="og:image" content={ogImage} />}
      
      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:title" content={title || siteTitle} />
      <meta property="twitter:description" content={description || defaultDesc} />
      
      {/* Canonical Link */}
      <link rel="canonical" href={window.location.href} />
    </Helmet>
  );
};

export default SEO;
