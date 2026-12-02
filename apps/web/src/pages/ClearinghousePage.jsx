import React from 'react';
import ServicePageLayout from '@/components/ServicePageLayout.jsx';

function ClearinghousePage() {
  return (
    <ServicePageLayout
      layoutVariant="pipeline-hero"
      breadcrumbLabel="Clearinghouse"
      heroImage="https://images.unsplash.com/photo-1518186285589-2f7649de83e0?auto=format&fit=crop&w=1200&q=80"
      title="Clearinghouse services"
      subtitle="Streamline your claim submission process with our advanced clearinghouse platform. Submit claims electronically to hundreds of payers, track status in real-time, and receive payments faster with automated ERA processing."
      overviewTitle="Fast, secure claim transmission"
      overviewSubtitle="Our clearinghouse platform connects your practice to hundreds of insurance payers through secure, HIPAA-compliant electronic data interchange. Claims are scrubbed for errors before submission, reducing rejections and accelerating payment cycles."
      overviewChecklist={[
        'Electronic claim submission',
        'Real-time claim status tracking',
        'Automated error detection',
        'Direct payer connections',
        'ERA and EFT processing',
        'HIPAA-compliant transmission',
      ]}
      metricsTitle="Clearinghouse performance"
      metrics={[
        { value: '97.8%', label: 'Clean claim submission rate' },
        { value: '24hrs', label: 'Average claim acknowledgment time' },
        { value: '500+', label: 'Connected insurance payers' },
      ]}
      cardsTitle="Clearinghouse features"
      cardsSubtitle="Everything you need for efficient electronic claim processing."
      cardsColumns={3}
      cards={[
        {
          title: 'Claim scrubbing',
          description: 'Advanced algorithms detect and correct errors before claims are submitted to payers.',
        },
        {
          title: 'Multi-payer support',
          description: 'Submit claims to hundreds of insurance payers through a single platform.',
        },
        {
          title: 'Status tracking',
          description: 'Monitor claim status in real-time from submission to payment.',
        },
        {
          title: 'ERA processing',
          description: 'Automated posting of electronic remittance advice for faster reconciliation.',
        },
        {
          title: 'Rejection management',
          description: 'Immediate notification of rejections with detailed error descriptions.',
        },
        {
          title: 'Reporting',
          description: 'Comprehensive reports on claim submission, acceptance, and payment trends.',
        },
      ]}
      ctaTitle="Streamline your claim submission"
      ctaSubtitle="Connect to hundreds of payers and accelerate your payment cycles with our clearinghouse platform."
      ctaPrimaryLabel="Get started"
    />
  );
}

export default ClearinghousePage;
