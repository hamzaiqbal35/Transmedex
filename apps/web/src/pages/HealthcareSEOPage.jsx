import React from 'react';
import ServicePageLayout from '@/components/ServicePageLayout.jsx';

function HealthcareSEOPage() {
  return (
    <ServicePageLayout
      breadcrumbLabel="Healthcare SEO"
      title="Healthcare SEO services"
      subtitle="Grow your practice with strategic digital marketing. Our healthcare SEO experts help you rank higher in search results, attract more patients, and build a strong online presence while maintaining HIPAA compliance."
      overviewTitle="Grow your practice online"
      overviewSubtitle="In today's digital age, patients search online for healthcare providers. Our SEO strategies ensure your practice appears at the top of search results when potential patients are looking for the services you offer. We combine technical expertise with healthcare industry knowledge to deliver results."
      overviewChecklist={[
        'Increase online visibility',
        'Attract more patients',
        'HIPAA-compliant strategies',
        'Local SEO optimization',
        'Content marketing',
        'Reputation management',
      ]}
      metricsTitle="SEO results"
      metrics={[
        { value: '187%', label: 'Average increase in organic traffic' },
        { value: '3.4x', label: 'More patient inquiries' },
        { value: '90 days', label: 'To see measurable results' },
      ]}
      cardsTitle="Our SEO services"
      cardsSubtitle="Comprehensive digital marketing solutions for healthcare practices."
      cardsColumns={3}
      cards={[
        {
          title: 'Website optimization',
          description: 'Technical SEO improvements to ensure your website ranks well in search results.',
        },
        {
          title: 'Local SEO',
          description: 'Optimize your Google Business Profile and local listings to attract nearby patients.',
        },
        {
          title: 'Content creation',
          description: 'Educational blog posts and articles that establish your expertise and improve rankings.',
        },
        {
          title: 'Keyword research',
          description: 'Identify the search terms potential patients use to find healthcare services.',
        },
        {
          title: 'Link building',
          description: 'Develop high-quality backlinks from reputable healthcare and medical websites.',
        },
        {
          title: 'Analytics & reporting',
          description: 'Track your SEO performance with detailed monthly reports and insights.',
        },
      ]}
      ctaTitle="Start growing your practice online"
      ctaSubtitle="Let our healthcare SEO experts help you attract more patients and build a stronger online presence."
      ctaPrimaryLabel="Get started"
    />
  );
}

export default HealthcareSEOPage;
