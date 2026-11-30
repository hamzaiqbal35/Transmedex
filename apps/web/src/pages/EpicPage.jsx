import React from 'react';
import EMRPageLayout from '@/components/EMRPageLayout.jsx';

export default function EpicPage() {
  return (
    <EMRPageLayout
      breadcrumbLabel="Epic"
      title="Epic Medical Billing Services"
      subtitle="Accelerate reimbursements inside Epic EHR with dedicated specialty coders, Epic-native charge validation, and persistent denial appeals."
      primaryCtaLabel="Request Epic Consult"
      heroHighlights={[
        { label: 'Environment', value: 'Epic Native Login' },
        { label: 'Clean Claims', value: '98.9% First-Pass' },
      ]}
      certificationsBar={false}
      overviewTitle="How TransMedex optimizes Epic EHR billing"
      overviewParagraphs={[
        'Epic is built for complex enterprise and multi-specialty workflows. TransMedex aligns your order entry, charge capture, and payer rules inside Epic so claims clear payers on the first pass.',
      ]}
      overviewSubcards={[
        { title: 'Integrated charge workflows', text: 'Clinical order entry aligned cleanly with CPT and ICD-10 capture inside Epic.' },
        { title: 'Claim rules optimization', text: 'Payer edit tuning to reduce workqueue holds and accelerate cash flow.' },
      ]}
      overviewPrimaryCta="Request Epic Consult"
      heroImage="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80"
      heroImageAlt="Hospital corridor and clinical care operations integrated with Epic EHR"
      heroImageCaption="Enterprise Epic Resolute charge & workqueue alignment"
      cardsSectionTitle="Outcomes across Epic-powered organizations"
      cards={[
        { title: 'Faster Claim Approval', description: 'Epic-adapted workflows and pre-submission scrubbing reduce clearinghouse rejections.' },
        { title: 'Higher Net Reimbursement', description: 'Specialty coding experts validate modifier logic and prevent under-coding.' },
        { title: 'Lower Denial Rates', description: 'Root-cause analysis and appeals across Epic Resolute workqueues.' },
        { title: 'Clinical Documentation Support', description: 'Guidance on consults, procedures, and lab orders to substantiate medical necessity.' },
        { title: 'CPT / ICD-10 / HCPCS Coding', description: 'Certified Epic coders align every encounter with current payer guidelines.' },
        { title: 'Clearinghouse Communication', description: 'End-to-end management of electronic filing, ERA remittance, and eligibility checks.' },
      ]}
      stepsTitle="Epic medical billing onboarding workflow"
      stepsSubtitle="Proven Epic implementation from pre-bill discovery through monthly KPI optimization."
      steps={[
        { step: 'STEP 01', title: 'Billing Audit & Pre-Bill Discovery', description: 'Review Epic charge capture and workqueues to build a prioritized action plan within 10 days.' },
        { step: 'STEP 02', title: 'HIPAA-Compliant System Access', description: 'Specialists operate inside your Epic environment via audited, encrypted credentials.' },
        { step: 'STEP 03', title: 'Epic Workflow Alignment', description: 'Configure charge capture, coding, and follow-up queues around your Epic build.' },
        { step: 'STEP 04', title: 'Claims Processing Launch', description: 'Clean claims file daily with pre-submission checks and active appeals support.' },
        { step: 'STEP 05', title: 'Monthly KPI & Rule Updates', description: 'Ongoing performance scorecards, code updates, and denial trend reviews.' },
      ]}
      metrics={[
        { value: '$500M+', label: 'Value of claims processed' },
        { value: '24', label: 'Average A/R days' },
        { value: '48 Hours', label: 'Turnaround time' },
        { value: '99%', label: 'Client retention' },
        { value: '2.7M', label: 'Claims processed' },
        { value: '98%', label: 'First-pass clean claims' },
        { value: '5–10%', label: 'Revenue lift baseline' },
        { value: '30%', label: 'Reduction in aged A/R' },
      ]}
      comparisonTitle="In-house Epic billing vs. outsourcing to TransMedex"
      comparisonSubtitle="Compare internal Epic team overhead against dedicated Epic revenue cycle specialists."
      comparisonColumns={['Feature', 'In-House Epic Team', 'TransMedex']}
      comparisonRows={[
        { label: 'Team structure', left: 'Smaller local or shared staff', right: 'Dedicated Epic billing specialists' },
        { label: 'Coding reviews', left: 'Periodic internal spot checks', right: 'Continuous Epic revenue integrity audits' },
        { label: 'Denial management', left: 'Handled between daily tasks', right: 'Dedicated denial specialists & appeals pod' },
        { label: 'Revenue capture', left: 'Reactive post-denial fixes', right: 'Proactive pre-bill charge capture' },
        { label: 'Pricing model', left: 'Fixed internal payroll overhead', right: 'Flexible collection-based pricing' },
      ]}
      specialtiesTitle="Specialties supported in Epic billing"
      specialtiesSubtitle="Full specialty coding coverage from primary care to complex hospital-based procedures."
      specialties={['Cardiology', 'Orthopedics', 'Nephrology', 'Pediatrics', 'Pain Management', 'Neurology', 'OBGYN', 'Gastroenterology']}
      secondaryImage="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80"
      secondaryImageAlt="Healthcare revenue cycle analyst reviewing Epic claim metrics"
      secondaryImageCaption="Automated Edit Rules & Specialty Coding"
      closingTitle="Enterprise Epic compliance & coding"
      closingBody="ISO 27001 security controls and HIPAA-compliant Epic access backed by AAPC-certified specialists."
      closingPrimaryLabel="Schedule Epic Consultation"
    />
  );
}
