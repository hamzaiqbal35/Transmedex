import React from 'react';
import ServicePageLayout from '@/components/ServicePageLayout.jsx';

function MIPSConsultingPage() {
  return (
    <ServicePageLayout
      layoutVariant="dark-bento"
      breadcrumbLabel="MIPS Consulting"
      title="MIPS Consulting & Compliance"
      subtitle="Strategic MIPS consulting to optimize performance scores, complete improvement activities, and avoid downward payment adjustments under the Quality Payment Program."
      heroImage="https://images.unsplash.com/photo-1748609160056-7b95f30041f0?auto=format&fit=crop&w=1200&q=80"
      heroChecklistTitle="MIPS Score Optimization"
      heroChecklist={[
        'Avoid Medicare payment penalties',
        'Maximize positive payment adjustments',
        'Custom quality measure selection',
        'End-to-end data submission support',
      ]}
      overviewTitle="Comprehensive MIPS Strategy & Execution"
      overviewSubtitle="We provide end-to-end MIPS support: performance category selection, measure selection, improvement activity planning, EHR implementation guidance, and quarterly reporting to CMS to maximize your final score and avoid penalties."
      capabilities={[
        {
          title: 'Performance Category Assessment',
          description: 'Evaluate Merit-based Incentive Payment System (MIPS) vs. Advanced APM eligibility based on practice size and revenue.',
        },
        {
          title: 'Measure Selection & Planning',
          description: 'Strategic selection of quality and cost measures aligned with your specialty and operational capabilities.',
        },
        {
          title: 'Improvement Activity Completion',
          description: 'Documentation and attestation of improvement activities to meet MIPS scoring requirements.',
        },
        {
          title: 'CMS Reporting & Optimization',
          description: 'Accurate quarterly and annual performance data submission to maximize final MIPS score.',
        },
      ]}
      metricsTitle="QPP Impact"
      metrics={[
        { value: '45%', label: 'Avg. MIPS score improvement' },
        { value: '0%', label: 'Payment penalties incurred' },
        { value: '99%', label: 'CMS compliance rate' },
      ]}
      cardsTitle="MIPS Program Expertise by Specialty"
      cardsColumns={4}
      cards={[
        { title: 'Primary Care', description: 'Preventive care & chronic disease management' },
        { title: 'Orthopedics', description: 'Surgical outcomes & patient safety measures' },
        { title: 'Cardiology', description: 'Heart disease management & quality metrics' },
        { title: 'Behavioral Health', description: 'Mental health outcomes & treatment compliance' },
      ]}
      integrationsTitle="EHR & Data Platform Integration"
      integrations={['eClinicalWorks', 'Epic', 'Cerner', 'Athenahealth', 'NextGen', 'Medidata']}
      compliance={{
        title: 'Compliance & Documentation',
        description: 'Full audit trail, HIPAA compliance, and CMS-aligned reporting documentation.',
        items: [
          'CMS Quality Reporting System (QRS) expertise',
          'Annual MIPS performance audits',
          'HIPAA-compliant data handling',
          'Real-time performance tracking',
        ],
      }}
      faqTitle="MIPS Program FAQs"
      faqs={[
        {
          question: 'What is MIPS and who is eligible?',
          answer: 'MIPS (Merit-based Incentive Payment System) is part of the CMS Quality Payment Program. Most clinicians with over $90K in Medicare Part B allowed charges are subject to MIPS reporting requirements.',
        },
        {
          question: "What happens if I don't report MIPS?",
          answer: 'Non-reporting results in a downward payment adjustment (penalty) of up to 9%. Reporting, even with a baseline score, helps avoid automatic penalties.',
        },
        {
          question: 'How is the MIPS score calculated?',
          answer: 'MIPS combines performance categories: Quality (30%), Cost (30%), Improvement Activities (15%), and Promoting Interoperability (25%) for a total of 100 points.',
        },
      ]}
      ctaTitle="Maximize Your MIPS Performance & Avoid Penalties"
      ctaSubtitle="Get expert guidance on measure selection, improvement activities, and CMS reporting to optimize your MIPS score."
      ctaPrimaryLabel="Get MIPS strategy session"
    />
  );
}

export default MIPSConsultingPage;
