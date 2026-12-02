import React from 'react';
import ServicePageLayout from '@/components/ServicePageLayout.jsx';

function MedicalAuditPage() {
  return (
    <ServicePageLayout
      layoutVariant="dark-bento"
      breadcrumbLabel="Medical Billing Audits"
      title="Medical Billing Audits"
      subtitle="Comprehensive audits across coding, documentation, billing, and compliance to identify revenue leaks, prevent claim denials, and reduce regulatory risk before external audits occur."
      heroImage="https://images.unsplash.com/photo-1686061594225-3e92c0cd51b0?auto=format&fit=crop&w=1200&q=80"
      heroChecklistTitle="Comprehensive Auditing"
      heroChecklist={[
        'Identify undercoding and overcoding risks',
        'Ensure OIG and Medicare compliance',
        'Detailed revenue leakage analysis',
        'Actionable feedback for providers',
      ]}
      overviewTitle="Proactive Billing Audits Prevent Costly Issues"
      overviewSubtitle="We conduct comprehensive audits of your coding accuracy, documentation completeness, billing processes, and compliance protocols. Each audit identifies specific revenue leaks, denial patterns, and regulatory risks—with actionable recommendations to address findings before external auditors or payers conduct investigations."
      capabilities={[
        {
          title: 'Coding Accuracy Audits',
          description: 'Comprehensive review of ICD-10, CPT, and modifier coding against clinical documentation and payer guidelines.',
        },
        {
          title: 'Documentation Completeness',
          description: 'Assessment of clinical documentation to verify it adequately supports all codes assigned and billed.',
        },
        {
          title: 'Denial Root-Cause Analysis',
          description: 'Detailed analysis of claim denials to identify patterns and underlying billing or coding issues.',
        },
        {
          title: 'Revenue Cycle Assessment',
          description: 'End-to-end review from charge capture through collections to uncover process inefficiencies.',
        },
      ]}
      metricsTitle="Audit Impact"
      metrics={[
        { value: '$127K', label: 'Avg revenue recovered per audit' },
        { value: '83%', label: 'Compliance risk reduction' },
        { value: '2–3 wks', label: 'Timeline for comprehensive audit' },
      ]}
      cardsTitle="Types of Medical Audits We Perform"
      cardsColumns={3}
      cards={[
        { title: 'Coding Audits', description: 'Diagnosis and procedure code accuracy per guidelines' },
        { title: 'Documentation Audits', description: 'Assessment of clinical documentation completeness' },
        { title: 'Billing Process Audits', description: 'Analysis of billing practices and error patterns' },
        { title: 'Compliance Audits', description: 'Evaluation of regulatory and payer policy adherence' },
        { title: 'Revenue Cycle Audits', description: 'Comprehensive RCM review from charge to collections' },
        { title: 'Payer Audit Preparation', description: 'Support for external audits by insurance companies' },
      ]}
      integrationsTitle="Specialty-Specific Audit Expertise"
      integrations={['Orthopedics', 'Cardiology', 'Behavioral Health', 'Primary Care', 'Urgent Care', 'Surgery']}
      compliance={{
        title: 'Audit Compliance & Reporting',
        description: 'Detailed audit reports with findings, recommendations, and implementation roadmaps. Executive summaries for leadership and compliance documentation.',
        items: [
          'Detailed audit reports with findings',
          'Actionable improvement recommendations',
          'Executive summary for leadership',
          'Implementation timeline & support',
        ],
      }}
      faqTitle="Medical Audit FAQs"
      faqs={[
        {
          question: 'How often should we conduct billing audits?',
          answer: 'We recommend annual comprehensive audits for most practices, with quarterly spot-checks on high-volume areas. Practices experiencing rising denials or coding changes benefit from more frequent reviews.',
        },
        {
          question: 'What sample size is needed for a valid audit?',
          answer: 'Statistical validity typically requires 100–300 claims for small practices and 300–500 claims for larger multi-provider groups across major service lines.',
        },
        {
          question: 'What happens after the audit is completed?',
          answer: 'We deliver a detailed claim-by-claim report, an executive risk summary, and a remediation plan, followed by provider and coder feedback sessions.',
        },
      ]}
      ctaTitle="Identify Revenue Recovery & Compliance Issues Today"
      ctaSubtitle="A comprehensive audit uncovers billing leaks and provides a roadmap for improvement. Schedule your audit now to maximize revenue and reduce regulatory risk."
      ctaPrimaryLabel="Schedule your audit"
    />
  );
}

export default MedicalAuditPage;
