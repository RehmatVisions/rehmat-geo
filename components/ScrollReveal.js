'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/* ----------------------------------------------------------------
   Per-selector AOS variant mapping
   Each entry: [cssSelector, aosVariant, staggered?]
   ---------------------------------------------------------------- */
const RULES = [
  // Rebuilt Rehmat Ads homepage
  ['.new-hero-copy .eyebrow', 'fade-right', false],
  ['.new-hero-copy h1', 'fade-up', false],
  ['.new-hero-copy .new-hero-lead', 'fade-up', false],
  ['.new-hero-copy .new-hero-actions', 'scale-up', false],
  ['.hero-specialty-row, .hero-location-note', 'fade-up-sm', false],
  ['.new-hero-visual', 'scale-up', false],
  ['.new-stat-band > div', 'fade-up', true],
  ['.new-intro > .eyebrow, .new-intro > div', 'fade-up', false],
  ['.new-services .section-heading', 'fade-up', false],
  ['.new-service-card', 'fade-up', true],
  ['.new-fiverr-gigs .section-heading', 'fade-up', false],
  ['.fiverr-gig-grid article', 'fade-up', true],
  ['.new-feature-inner > div', 'fade-up', false],
  ['.new-hub-grid > div', 'fade-up', false],
  ['.new-process .wrap > .eyebrow, .new-process .wrap > h2', 'fade-up', false],
  ['.new-process-grid article', 'fade-up', true],
  ['.new-home-portfolio-inner > div', 'fade-up', false],
  ['.new-insights .section-heading', 'fade-up', false],
  ['.new-insight-grid article', 'fade-up', true],
  ['.new-about-strip .wrap > *', 'fade-up', false],
  ['.new-faq .faq-layout > div:first-child', 'fade-right', false],
  ['.new-faq .faq-list details', 'fade-up', true],
  ['.new-final-cta .wrap > *', 'fade-up', false],

  // About, service, portfolio and detail-page storytelling
  ['.new-about-profile > *', 'fade-up', true],
  ['.new-about-values .wrap > article', 'fade-up', true],
  ['.new-services-page .new-offer-row', 'fade-up', true],
  ['.new-offer-row > *', 'fade-up', false],
  ['.new-portfolio-feature > *, .new-portfolio-secondary', 'fade-up', true],
  ['.new-portfolio-grid article, .new-portfolio-card', 'fade-up', true],
  ['.new-insight-article > *', 'fade-up', true],
  ['.new-ad-package-grid > article, .new-deliverable-grid > article', 'fade-up', true],
  ['.new-dark-panel > *, .new-eligibility-grid > *', 'fade-up', true],
  ['.new-faq-block .faq-list details', 'fade-up', true],
  ['.content-section > *', 'fade-up', true],
  ['.contact-panel > *', 'fade-up', true],
  ['.cta-band > *', 'fade-up', true],
  ['.new-page-intro > *', 'fade-up', false],
  ['.page-intro-visual, .page-visual-caption', 'scale-up', false],
  ['.new-hub-grid > *, .new-feature-inner > *', 'fade-up', true],
  ['.new-home-portfolio-card', 'scale-up', false],
  ['.new-stat-band > p', 'fade-up-sm', false],

  // Shared page sections and inner-page storytelling
  ['.premium-page-intro > *, .new-page-intro > *', 'fade-up', true],
  ['.new-about-profile > *, .new-about-values .wrap > *', 'fade-up', true],
  ['.new-portfolio-feature > *, .new-portfolio-secondary > *', 'fade-up', true],
  ['.new-portfolio-grid > *, .new-portfolio-card', 'fade-up', true],
  ['.new-services-page > *, .new-services-page .wrap > *', 'fade-up', true],
  ['.new-hub-eligibility > *, .new-dark-inner > *', 'fade-up', true],
  ['.new-ad-package-grid > *, .new-deliverable-grid > *', 'fade-up', true],
  ['.new-process-grid > article', 'fade-up', true],
  ['.faq-layout > *, .faqInner > *', 'fade-up', false],
  ['.skillsIntro, .skillsGrid > article', 'fade-up', true],
  ['.testimonials .heading, .testimonials .grid > article', 'fade-up', true],
  ['.contact-panel > *, .contact-form > *', 'fade-up', true],
  ['.cta-band > *, .final-cta > *', 'fade-up', true],
  ['.resource-grid > *, .article-grid > *', 'fade-up', true],
  ['.case-study-section > *, .case-feature > *', 'fade-up', true],

  // Hero — excluded (handled by CSS keyframes)

  // Feature band
  ['.featureBand, [class*="featureBand"]',           'scale-up',   false],

  // Intro strip headings + paragraph
  ['.intro-strip .eyebrow',                          'fade-right',  false],
  ['.intro-strip h2',                                'fade-up',     false],
  ['.intro-strip > p:last-child',                    'fade-up',     false],

  // Services section — heading + grid cards
  ['.services-home .section-heading',                'fade-up',     false],
  ['.home-service',                                  'fade-up',     true ],

  // Process steps
  ['.process-section .eyebrow, .process-section h2', 'fade-up',     false],
  ['.process-grid article',                          'fade-up',     true ],

  // Case study
  ['.case-home .eyebrow, .case-home h2',             'fade-right',  false],
  ['.case-home > .wrap > div:last-child',            'fade-left',   false],
  ['.case-home p:not(.eyebrow)',                     'fade-up-sm',  false],

  // Testimonials
  ['.testimonials > *, [class*="testimonials"] > *', 'fade-up',     false],
  ['[class*="testimonials"] article, [class*="card"]','fade-up',    true ],

  // Insights / articles
  ['.insights-home .section-heading',               'fade-up',     false],
  ['.article-card',                                  'fade-up',     true ],

  // FAQ
  ['.faq-layout > div:first-child',                  'fade-right',  false],
  ['.faq-list details',                              'fade-up',     true ],

  // Final CTA
  ['.final-cta .eyebrow, .final-cta h2',             'fade-up',     false],
  ['.final-cta .button',                             'scale-up',    false],

  // Inner pages — page intro
  ['.page-intro h1',                                 'fade-up',     false],
  ['.intro-copy',                                    'fade-up',     false],

  // Generic prose sections
  ['.content-section h2',                            'fade-up',     false],
  ['.prose p',                                       'fade-up-sm',  true ],

  // Service cards
  ['.service-card',                                  'fade-up',     true ],

  // Resource cards
  ['.resource-card',                                 'fade-up',     true ],

  // Case feature
  ['.case-feature',                                  'scale-up',    false],

  // Step list rows
  ['.step-row',                                      'fade-up',     true ],

  // Article body sections
  ['.article-body > section',                        'fade-up',     true ],

  // Contact panel
  ['.contact-panel',                                 'scale-up',    false],
];

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const main = document.querySelector('main');
    if (!main) return;

    const seen = new Set();
    const targets = [];

    RULES.forEach(([selector, variant, stagger]) => {
      const nodes = Array.from(main.querySelectorAll(selector));
      nodes.forEach((el, localIdx) => {
        // Skip hero children
        if (el.closest('.hero-responsive')) return;
        if (seen.has(el)) return;
        seen.add(el);

        el.dataset.aos = variant;
        el.dataset.scrollReveal = 'pending';

        if (stagger) {
          const delay = Math.min(localIdx % 6, 5) * 80;
          el.style.setProperty('--scroll-reveal-delay', `${delay}ms`);
        }

        targets.push(el);
      });
    });

    // Site-wide safety net: cover every section on every route, including
    // inner-page layouts that do not use one of the named component classes.
    main.querySelectorAll('section').forEach((section) => {
      const directChildren = Array.from(section.children);
      const wrapper = directChildren.length === 1 &&
        directChildren[0].matches('.wrap, .container, .inner, .content-inner')
        ? directChildren[0]
        : section;
      Array.from(wrapper.children).forEach((el, localIdx) => {
        if (seen.has(el) || el.closest('.hero-responsive')) return;
        // Avoid revealing structural/script-only nodes.
        if (el.matches('script, style, noscript')) return;
        seen.add(el);
        el.dataset.aos = 'fade-up';
        el.dataset.scrollReveal = 'pending';
        el.style.setProperty('--scroll-reveal-delay', `${Math.min(localIdx, 5) * 70}ms`);
        targets.push(el);
      });
    });

    // Also cover page-level content blocks outside semantic section wrappers.
    main.querySelectorAll(':scope > article, :scope > .content-section, :scope > .prose').forEach((el) => {
      if (seen.has(el)) return;
      seen.add(el);
      el.dataset.aos = 'fade-up';
      el.dataset.scrollReveal = 'pending';
      targets.push(el);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.dataset.scrollReveal = 'visible';
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -7% 0px', threshold: 0.06 }
    );

    targets.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      targets.forEach((el) => {
        delete el.dataset.scrollReveal;
        delete el.dataset.aos;
        el.style.removeProperty('--scroll-reveal-delay');
      });
    };
  }, [pathname]);

  return null;
}
