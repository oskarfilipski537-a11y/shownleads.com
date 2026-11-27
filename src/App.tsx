/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ClientLogos } from './components/ClientLogos';
import { PricingPlans } from './components/PricingPlans';
import { DeliveringPayPerResults } from './components/DeliveringPayPerResults';
import { DifferentiationSector } from './components/DifferentiationSector';
import { HowPayPerResultWorks } from './components/HowPayPerResultWorks';
import { PayPerResultSector } from './components/PayPerResultSector';
import { NumbersProof } from './components/NumbersProof';
import { Testimonials } from './components/Testimonials';
import { ComparisonTable } from './components/ComparisonTable';
import { FAQ } from './components/FAQ';
import { FinalCTA } from './components/FinalCTA';
import { CursorGlow } from './components/CursorGlow';
import { QuizModal } from './components/QuizModal';
import { SpecialistModal } from './components/SpecialistModal';
import { Toast } from './components/Toast';
import { LanguageProvider } from './context/LanguageContext';

// Subpages
import { CompanyPage } from './pages/CompanyPage';
import { LeadGenPage } from './pages/LeadGenPage';
import { AppointmentsPage } from './pages/AppointmentsPage';
import { OurCompaniesPage } from './pages/OurCompaniesPage';
import { OurServicesPage } from './pages/OurServicesPage';
import { CaseStudiesPage } from './pages/CaseStudiesPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { BlogArticlePage } from './pages/BlogArticlePage';

import { AppPage } from './types';

const DEFAULT_TITLE =
  'ShownLeads | Booked Estimate Appointments for Attic Insulation Contractors';
const DEFAULT_DESCRIPTION =
  'ShownLeads books and confirms estimate appointments for attic insulation contractors. You only pay for appointments that show.';
const BLOG_SLUG = 'blog/how-attic-insulation-contractors-get-more-booked-estimates';
const BLOG_TITLE =
  'How Attic Insulation Contractors Can Get More Booked Estimates | ShownLeads';
const BLOG_DESCRIPTION =
  'Learn why so many attic insulation estimates go nowhere, and how qualified, price educated homeowners with a deposit paid change your close rate.';

function getInitialPage(): AppPage {
  if (typeof window !== 'undefined') {
    const pathname = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
    const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
    const params = new URLSearchParams(window.location.search);
    const paramPage = (params.get('p') || params.get('page') || '').toLowerCase();
    const route = pathname || hash || paramPage;

    if (route === BLOG_SLUG) return BLOG_SLUG;
    if (route.startsWith('company')) return 'company';
    if (route.startsWith('lead-gen')) {
      window.history.replaceState({}, '', '/appointment-setting');
      return 'appointment-setting';
    }
    if (route.startsWith('appointment-setting')) return 'appointment-setting';
    if (route.startsWith('appointments')) return 'appointments';
    if (route.startsWith('our-companies') || route.startsWith('companies')) return 'our-companies';
    if (route.startsWith('our-services') || route.startsWith('services')) return 'our-services';
    if (route.startsWith('case-studies')) return 'case-studies';
    if (route.includes('privacy')) return 'privacy-policy';
    if (route.includes('terms') || route.includes('condition')) return 'terms-and-conditions';
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<AppPage>(getInitialPage);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isSpecialistOpen, setIsSpecialistOpen] = useState(false);
  const [isToastVisible, setIsToastVisible] = useState(false);
  const [applicantName, setApplicantName] = useState<string | undefined>(undefined);

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPage(getInitialPage());
    };
    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  useEffect(() => {
    const canonicalHref =
      currentPage === 'home'
        ? 'https://www.shownleads.com/'
        : `https://www.shownleads.com/${currentPage}`;

    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalHref);

    const title = currentPage === BLOG_SLUG ? BLOG_TITLE : DEFAULT_TITLE;
    const description = currentPage === BLOG_SLUG ? BLOG_DESCRIPTION : DEFAULT_DESCRIPTION;

    document.title = title;
    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) el.setAttribute('content', content);
    };
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);

    const existingArticleSchema = document.getElementById('article-jsonld');
    if (existingArticleSchema) {
      existingArticleSchema.remove();
    }
    if (currentPage === BLOG_SLUG) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = 'article-jsonld';
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'How Attic Insulation Contractors Can Get More Booked Estimates',
        author: {
          '@type': 'Person',
          name: 'Oskar Jan Filipski',
        },
        publisher: {
          '@type': 'Organization',
          name: 'ShownLeads',
        },
        datePublished: '2026-11-17',
      });
      document.head.appendChild(script);
    }
  }, [currentPage]);

  const navigateTo = useCallback((page: AppPage, hash?: string) => {
    setCurrentPage(page);
    const targetPath =
      page === 'home'
        ? hash
          ? `/${hash}`
          : '/'
        : hash
          ? `/${page}${hash}`
          : `/${page}`;
    if (window.location.pathname + window.location.hash !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    if (hash) {
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleOpenQuiz = useCallback(() => {
    setIsQuizOpen(true);
  }, []);

  const handleCloseQuiz = useCallback(() => {
    setIsQuizOpen(false);
  }, []);

  const handleOpenSpecialist = useCallback(() => {
    setIsSpecialistOpen(true);
  }, []);

  const handleCloseSpecialist = useCallback(() => {
    setIsSpecialistOpen(false);
  }, []);

  const handleQuizCompleted = useCallback((name?: string) => {
    setApplicantName(name);
    setIsToastVisible(true);
  }, []);

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#07080c] text-[#fffdf9] font-sans antialiased relative selection:bg-blue-500/30 selection:text-white">
        <CursorGlow />

        <Navbar
          onOpenQuiz={handleOpenQuiz}
          currentPage={currentPage}
          onNavigate={navigateTo}
        />

        {currentPage === 'home' && (
          <main id="main-content">
            <Hero onOpenQuiz={handleOpenQuiz} onTalkToSpecialist={handleOpenSpecialist} />

            <ClientLogos />

            <PricingPlans onOpenQuiz={handleOpenQuiz} onTalkToSpecialist={handleOpenSpecialist} />

            <DeliveringPayPerResults onOpenQuiz={handleOpenQuiz} />

            <DifferentiationSector onOpenQuiz={handleOpenQuiz} />

            <HowPayPerResultWorks onOpenQuiz={handleOpenQuiz} />

            <PayPerResultSector onOpenQuiz={handleOpenQuiz} />

            <NumbersProof />

            <Testimonials onOpenQuiz={handleOpenQuiz} />

            <ComparisonTable />

            <FAQ onOpenQuiz={handleOpenQuiz} onTalkToSpecialist={handleOpenSpecialist} />

            <FinalCTA onOpenQuiz={handleOpenQuiz} onNavigate={navigateTo} />
          </main>
        )}

        {currentPage === 'company' && (
          <main id="main-content">
            <CompanyPage
              onOpenQuiz={handleOpenQuiz}
              onOpenSpecialist={handleOpenSpecialist}
              onNavigateHome={() => navigateTo('home')}
            />
            <FinalCTA onOpenQuiz={handleOpenQuiz} onNavigate={navigateTo} />
          </main>
        )}

        {currentPage === 'appointment-setting' && (
          <main id="main-content">
            <LeadGenPage
              onOpenQuiz={handleOpenQuiz}
              onOpenSpecialist={handleOpenSpecialist}
              onNavigateHome={() => navigateTo('home')}
            />
            <FinalCTA onOpenQuiz={handleOpenQuiz} onNavigate={navigateTo} />
          </main>
        )}

        {currentPage === 'appointments' && (
          <main id="main-content">
            <AppointmentsPage
              onOpenQuiz={handleOpenQuiz}
              onOpenSpecialist={handleOpenSpecialist}
              onNavigateHome={() => navigateTo('home')}
            />
            <FinalCTA onOpenQuiz={handleOpenQuiz} onNavigate={navigateTo} />
          </main>
        )}

        {currentPage === 'our-companies' && (
          <main id="main-content">
            <OurCompaniesPage
              onOpenQuiz={handleOpenQuiz}
              onOpenSpecialist={handleOpenSpecialist}
              onNavigateHome={() => navigateTo('home')}
            />
            <FinalCTA onOpenQuiz={handleOpenQuiz} onNavigate={navigateTo} />
          </main>
        )}

        {currentPage === 'our-services' && (
          <main id="main-content">
            <OurServicesPage
              onOpenQuiz={handleOpenQuiz}
              onOpenSpecialist={handleOpenSpecialist}
              onNavigateHome={() => navigateTo('home')}
            />
            <FinalCTA onOpenQuiz={handleOpenQuiz} onNavigate={navigateTo} />
          </main>
        )}

        {currentPage === 'case-studies' && (
          <main id="main-content">
            <CaseStudiesPage
              onOpenQuiz={handleOpenQuiz}
              onOpenSpecialist={handleOpenSpecialist}
              onNavigateHome={() => navigateTo('home')}
            />
            <FinalCTA onOpenQuiz={handleOpenQuiz} onNavigate={navigateTo} />
          </main>
        )}

        {currentPage === 'privacy-policy' && (
          <main id="main-content">
            <PrivacyPolicyPage
              onNavigateHome={() => navigateTo('home')}
              onNavigate={navigateTo}
            />
            <FinalCTA onOpenQuiz={handleOpenQuiz} onNavigate={navigateTo} hideBookingWidget={true} />
          </main>
        )}

        {currentPage === 'terms-and-conditions' && (
          <main id="main-content">
            <TermsPage
              onNavigateHome={() => navigateTo('home')}
              onNavigate={navigateTo}
            />
            <FinalCTA onOpenQuiz={handleOpenQuiz} onNavigate={navigateTo} hideBookingWidget={true} />
          </main>
        )}

        {currentPage === BLOG_SLUG && (
          <main id="main-content">
            <BlogArticlePage
              onNavigateHome={() => navigateTo('home')}
              onNavigate={navigateTo}
            />
            <FinalCTA onOpenQuiz={handleOpenQuiz} onNavigate={navigateTo} />
          </main>
        )}

        <QuizModal
          isOpen={isQuizOpen}
          onClose={handleCloseQuiz}
          onCompleted={handleQuizCompleted}
        />

        <SpecialistModal
          isOpen={isSpecialistOpen}
          onClose={handleCloseSpecialist}
        />

        <Toast
          isVisible={isToastVisible}
          onClose={() => setIsToastVisible(false)}
          applicantName={applicantName}
          title="Application Received"
          message="Your qualification responses have been logged. A senior growth strategist is reviewing your territory and ad account data, and will finalize your custom performance plan before your call."
        />
      </div>
    </LanguageProvider>
  );
}
