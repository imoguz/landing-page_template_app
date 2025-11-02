'use client';

import { useParams } from 'next/navigation';
import { Spin } from 'antd';
import { useGetProjectQuery } from '@/rtk/api/projectApi';
import HeaderSection from '@/components/section-editors/header-section/HeaderSection';
import FeaturedCardsSection from '@/components/section-editors/featured-cards-section/FeaturedCardSection';
import FAQSection from '@/components/section-editors/faq-section/FAQSection';
import HighlightsSection from '@/components/section-editors/highlights-section/HighlightsSection';
import HeroSection from '@/components/section-editors/hero-section/HeroSection';

export default function CustomizeSectionPage() {
  const { projectId, sectionId } = useParams();
  const { data, isLoading, isError } = useGetProjectQuery(projectId);

  if (isLoading) return <Spin />;
  if (isError) return <div className="p-6 text-red-500">Failed to load</div>;

  const project = data?.data;
  const section = project?.sections.find((s) => s._id === sectionId);
  if (!section) {
    return <div className="p-6 text-gray-500">Section not found</div>;
  }

  // Dynamic render
  const renderCustomizer = () => {
    switch (section.template.slug) {
      case 'header-section':
        return (
          <HeaderSection
            section={section}
            projectId={projectId}
            project={project}
          />
        );
      case 'featured-cards-section':
        return <FeaturedCardsSection section={section} projectId={projectId} />;
      case 'faq-section':
        return <FAQSection section={section} projectId={projectId} />;
      case 'highlights-section':
        return <HighlightsSection section={section} projectId={projectId} />;
      case 'hero-section':
        return <HeroSection section={section} projectId={projectId} />;

      default:
        return <div>No customizer for {section.template.slug}</div>;
    }
  };

  return <div className="p-6">{renderCustomizer()}</div>;
}
