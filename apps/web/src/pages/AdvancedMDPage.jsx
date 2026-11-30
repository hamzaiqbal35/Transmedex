import React from 'react';
import { ShieldCheck, Users, BarChart3, ClipboardCheck, TrendingUp } from 'lucide-react';
import EMRPageLayout from '@/components/EMRPageLayout.jsx';

export default function AdvancedMDPage() {
  return (
    <EMRPageLayout
      breadcrumbLabel="AdvancedMD"
      title="AdvancedMD Medical Billing Services | Certified Coders Inside Your Plan"
      subtitle="AdvancedMD practices increase cash flow and reduce denials with embedded specialists managing payer rules, coding validation, payment posting, and denial appeals."
      primaryCtaLabel="Get AdvancedMD Support"
      heroHighlights={[
        { label: 'Trusted by', value: '900+ Providers' },
        { label: 'Clean Claims', value: '98.9% First-Pass' },
      ]}
      pillars={[
        { title: 'Trusted by 900+ Providers', icon: <Users className="h-5 w-5" /> },
        { title: 'Certified AdvancedMD Billers', icon: <ShieldCheck className="h-5 w-5" /> },
        { title: 'End-to-End Billing Support', icon: <BarChart3 className="h-5 w-5" /> },
        { title: 'Specialized Claims Submission', icon: <ClipboardCheck className="h-5 w-5" /> },
        { title: 'Faster Reimbursement Cycles', icon: <TrendingUp className="h-5 w-5" /> },
      ]}
      overviewTitle="How TransMedex optimizes AdvancedMD billing"
      overviewParagraphs={[
        'AdvancedMD combines practice management, scheduling, and billing, yet requires ongoing payer rule tuning and specialist coding oversight to turn encounters into timely reimbursements.',
        'TransMedex embeds directly into your AdvancedMD instance with rules configuration, charge scrubbing, claims monitoring, and ERA reconciliation.',
      ]}
      overviewPrimaryCta="Book a Free Demo"
      overviewSecondaryCta="See Medical Billing Services"
      heroImage="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80"
      heroImageAlt="Medical team coordinating patient encounters inside AdvancedMD"
      heroImageCaption="AdvancedMD ClaimInspector Tuning & Charge Reconciliation"
      cardsSectionTitle="How TransMedex resolves common AdvancedMD billing bottlenecks"
      cards={[
        {
          title: 'Claims Rejecting on Default Rules',
          description: 'We refine default AdvancedMD payer rules and ClaimInspector edits that cause avoidable claim rejections.',
        },
        {
          title: 'Charge Entry Gaps',
          description: 'Our team reconciles daily encounters against fee schedules so no billable services slip through.',
        },
        {
          title: 'Under-Coding & Slow Velocity',
          description: 'Certified specialty coders review clinical documentation to prevent under-coding and improve clean claim speed.',
        },
        {
          title: 'Aged Patient A/R',
          description: 'Structured patient statements and portal balance workflows lower bad debt and accelerate collections.',
        },
        {
          title: 'Prior Authorization Tracking',
          description: 'Proactive authorization tracking prevents pre-visit cancellations and payer denials.',
        },
        {
          title: 'CPT, ICD-10 & HCPCS Validation',
          description: 'Specialty coding support tailored to AdvancedMD claims and commercial payer edits.',
        },
      ]}
      stepsTitle="Structured AdvancedMD onboarding"
      stepsSubtitle="A rapid, five-step implementation built to stabilize clean claims without disrupting clinical care."
      steps={[
        {
          step: 'STEP 01',
          title: 'Discovery Audit',
          description: 'We audit claims and payer rules across your recent encounters to align charge capture with AdvancedMD configuration.',
        },
        {
          step: 'STEP 02',
          title: 'Access & Workflow Baseline',
          description: 'We validate encrypted system access, work queues, and payer setups to pinpoint where revenue is leaking.',
        },
        {
          step: 'STEP 03',
          title: 'Workflow Alignment',
          description: 'AdvancedMD claim edits and routing rules are customized to your specialty mix and referral patterns.',
        },
        {
          step: 'STEP 04',
          title: 'Claims Go-Live',
          description: 'Pilot batches are scrubbed and filed electronically with daily monitoring for zero backlog.',
        },
        {
          step: 'STEP 05',
          title: 'Weekly KPI & Rule Updates',
          description: 'Ongoing weekly reporting and rule tuning keep denials low and reimbursements consistent.',
        },
      ]}
      metrics={[
        { value: '$500M+', label: 'Value of claims processed' },
        { value: '24', label: 'Average A/R days' },
        { value: '48 Hours', label: 'Submission turnaround' },
        { value: '99%', label: 'Client retention' },
        { value: '2.7M', label: 'Claims processed' },
        { value: '98%', label: 'First-pass clean claims' },
        { value: '5–10%', label: 'Revenue lift baseline' },
        { value: '30%', label: 'Reduction in aged A/R' },
      ]}
      comparisonTitle="AdvancedMD in-house RCM vs. outsourcing to TransMedex"
      comparisonSubtitle="Compare fixed internal overhead against a dedicated AdvancedMD billing pod."
      comparisonColumns={['Feature', 'Internal AdvancedMD Team', 'TransMedex']}
      comparisonRows={[
        { label: 'Team assignment', left: 'Shared internal billing staff', right: 'Dedicated TransMedex AdvancedMD specialists' },
        { label: 'Coding coverage', left: 'Generalist billing oversight', right: 'AAPC-certified specialty coders' },
        { label: 'Pricing model', left: 'Fixed payroll & benefits overhead', right: 'Performance-aligned percentage of collections' },
        { label: 'A/R analysis', left: 'Standard portal summaries', right: 'Weekly denial & root-cause analytics' },
        { label: 'Reporting depth', left: 'Default AdvancedMD dashboards', right: 'Custom financial KPIs and action plans' },
      ]}
      specialtiesTitle="Specialties supported in AdvancedMD"
      specialtiesSubtitle="Tailored CPT and modifier workflows across medical and surgical practices."
      specialties={['Cardiology', 'Neurology', 'Orthopedics', 'Pain Management', 'OBGYN', 'Pediatrics', 'Gastroenterology', 'Primary Care']}
      closingTitle="Continuous AdvancedMD billing oversight"
      closingBody="Your revenue cycle stays backed by ISO 27001 controls, HIPAA compliance, and certified coding specialists."
      closingPrimaryLabel="Request AdvancedMD Help"
    />
  );
}
