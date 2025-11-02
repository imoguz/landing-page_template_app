import dynamic from 'next/dynamic';

// Slug based mapping
export const sections = {
  'featured-cards-section': dynamic(() =>
    import('@/components/section-renderer/featured-cards/FeaturedCardsSection')
  ),
  'header-section': dynamic(() =>
    import('@/components/section-renderer/header/HeaderSection')
  ),
  'faq-section': dynamic(() =>
    import('@/components/section-renderer/faq-section/FAQSection')
  ),
  'hero-section': dynamic(() =>
    import('@/components/section-renderer/hero-section/HeroSection')
  ),
  // 'highlight-section': dynamic(() =>
  //   import('@/components/section-renderer/highlight-section/HighlightSection')
  // ),
};
