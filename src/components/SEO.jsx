import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ title, description, keywords, url }) => {
  const siteName = "CastFlow | Student-Led Technology & Creative Initiative";
  const defaultDescription = "CastFlow is an independent, student-led technology and creative initiative where students collaborate, explore new technologies, gain practical experience and build their professional portfolios through real-world projects.";
  const defaultKeywords = "CastFlow, Student-Led Technology Initiative, Creative Initiative, Student Portfolio, Web Development, AI Automation, Collaborative Learning";

  const seoTitle = title ? `${title} | CastFlow` : siteName;
  const seoDescription = description || defaultDescription;
  const seoKeywords = keywords || defaultKeywords;
  const canonicalUrl = `https://www.castflow.in${url || ''}`;

  // Organization Schema
  const schemaOrgJSONLD = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "CastFlow",
    "url": "https://www.castflow.in",
    "logo": "https://www.castflow.in/logo.png",
    "description": seoDescription,
    "sameAs": [
      "https://www.linkedin.com/company/castflow",
      "https://twitter.com/castflow"
    ]
  };

  // Initiative & Areas of Expertise Schema for SEO
  const schemaServiceJSONLD = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "CastFlow",
    "image": "https://www.castflow.in/logo.png",
    "url": "https://www.castflow.in",
    "description": "Independent student-led technology and creative initiative focused on practical learning, web development, AI automation, and portfolio building.",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Areas of Expertise",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Web Development",
            "description": "Custom website development, React web applications, and digital portfolio projects."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Digital Strategy",
            "description": "SEO, content strategy, and collaborative digital growth experiments."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "AI Automation",
            "description": "Business workflow automation, intelligent chatbots, and practical AI integration."
          }
        }
      ]
    }
  };

  // Combine schemas
  const schemas = [schemaOrgJSONLD, schemaServiceJSONLD];

  return (
    <Helmet>
      {/* Standard metadata tags */}
      <title>{seoTitle}</title>
      <meta name="description" content={seoDescription} />
      <meta name="keywords" content={seoKeywords} />
      <meta name="author" content="CastFlow" />
      <link rel="canonical" href={canonicalUrl} />

      {/* OpenGraph tags (for Facebook, LinkedIn, etc.) */}
      <meta property="og:title" content={seoTitle} />
      <meta property="og:description" content={seoDescription} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content={siteName} />

      {/* Twitter Card tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={seoTitle} />
      <meta name="twitter:description" content={seoDescription} />

      {/* Inject JSON-LD Schema explicitly on every page load */}
      <script type="application/ld+json">
        {JSON.stringify(schemas)}
      </script>
    </Helmet>
  );
};

export default SEO;
