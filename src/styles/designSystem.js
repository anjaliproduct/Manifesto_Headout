export const designSystem = {
  colors: {
    plum: '#230042',
    white: '#FFFFFF',
    lavenderMist: '#F8F6FF',
    charcoal: '#444444',
  },
  fonts: {
    heading: '"Bricolage Grotesque", system-ui, sans-serif',
    body: '"Inter", system-ui, sans-serif',
  },
  sections: {
    defaultHeight: '400px',
    heroHeight: '846px',
    introductionHeight: '946px',
    onboardHeight: '540px',
    footerHeight: '100px',
    contentPaddingY: '96px',
  },
  layout: {
    maxWidth: '1180px',
    pagePaddingMobile: '20px',
    pagePaddingTablet: '40px',
    pagePaddingDesktop: '64px',
  },
  breakpoints: {
    mobile: '480px',
    tablet: '768px',
    desktop: '1024px',
    largeDesktop: '1440px',
  },
};

export function applyDesignTokens() {
  const root = document.documentElement;

  root.style.setProperty('--color-plum', designSystem.colors.plum);
  root.style.setProperty('--color-white', designSystem.colors.white);
  root.style.setProperty('--color-lavender-mist', designSystem.colors.lavenderMist);
  root.style.setProperty('--color-charcoal', designSystem.colors.charcoal);
  root.style.setProperty('--font-heading', designSystem.fonts.heading);
  root.style.setProperty('--font-body', designSystem.fonts.body);
  root.style.setProperty('--section-default-height', designSystem.sections.defaultHeight);
  root.style.setProperty('--section-hero-height', designSystem.sections.heroHeight);
  root.style.setProperty('--section-introduction-height', designSystem.sections.introductionHeight);
  root.style.setProperty('--section-onboard-height', designSystem.sections.onboardHeight);
  root.style.setProperty('--section-footer-height', designSystem.sections.footerHeight);
  root.style.setProperty('--section-content-padding-y', designSystem.sections.contentPaddingY);
  root.style.setProperty('--layout-max-width', designSystem.layout.maxWidth);
  root.style.setProperty('--page-padding-mobile', designSystem.layout.pagePaddingMobile);
  root.style.setProperty('--page-padding-tablet', designSystem.layout.pagePaddingTablet);
  root.style.setProperty('--page-padding-desktop', designSystem.layout.pagePaddingDesktop);
}
