import { useState, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import { AnimatePresence, motion } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { siteConfig } from './data/portfolio';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Journey from './sections/Journey';
import SkillsHub from './sections/SkillsHub';
import ProjectShowcase from './sections/ProjectShowcase';
import AchievementCenter from './sections/AchievementCenter';
import Experience from './sections/Experience';
import RecruiterDashboard from './sections/RecruiterDashboard';
import Testimonials from './sections/Testimonials';
import ContactCenter from './sections/ContactCenter';

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: siteConfig.name,
  jobTitle: siteConfig.title,
  url: siteConfig.seo.url,
  email: siteConfig.email,
  address: { '@type': 'PostalAddress', addressLocality: siteConfig.location },
  sameAs: Object.values(siteConfig.social),
  description: siteConfig.seo.description,
};

export default function App() {
  const [loading, setLoading] = useState(true);
  const handleLoadComplete = useCallback(() => setLoading(false), []);

  return (
    <ThemeProvider>
      <Helmet>
        <html lang="en" />
        <title>{`${siteConfig.name} | ${siteConfig.title}`}</title>
        <meta name="description" content={siteConfig.seo.description} />
        <meta name="keywords" content={siteConfig.seo.keywords} />
        <meta name="author" content={siteConfig.name} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={siteConfig.seo.url} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={`${siteConfig.name} | Premium Portfolio`} />
        <meta property="og:description" content={siteConfig.seo.description} />
        <meta property="og:url" content={siteConfig.seo.url} />
        <meta property="og:image" content={`${siteConfig.seo.url}${siteConfig.seo.ogImage}`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${siteConfig.name} | Premium Portfolio`} />
        <meta name="twitter:description" content={siteConfig.seo.description} />
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Helmet>

      <AnimatePresence mode="wait">
        {loading && <LoadingScreen key="loader" onComplete={handleLoadComplete} />}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <a href="#hero" className="skip-link">
            Skip to main content
          </a>
          <Navbar />
          <main>
            <Hero />
            <About />
            <Journey />
            <SkillsHub />
            <ProjectShowcase />
            <AchievementCenter />
            <Experience />
            <RecruiterDashboard />
            <Testimonials />
            <ContactCenter />
          </main>
          <Footer />
        </motion.div>
      )}
    </ThemeProvider>
  );
}
