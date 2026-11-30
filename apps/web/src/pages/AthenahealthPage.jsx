import React from 'react';
import { ShieldCheck, CheckCircle2, Users, BarChart3, TrendingUp } from 'lucide-react';
import EMRPageLayout from '@/components/EMRPageLayout.jsx';

export default function AthenahealthPage() {
  return (
    <EMRPageLayout
      breadcrumbLabel="athenahealth"
      title="athenahealth Billing Services for Faster Reimbursements"
      subtitle="TransMedex helps athenahealth practices eliminate post-go-live revenue leakage, clear work queues, and lift first-pass clean claim rates."
      primaryCtaLabel="Get Athena Support"
      heroHighlights={[
        { label: 'Trusted by', value: '850+ Physicians' },
        { label: 'Specialties', value: '60+ Covered' },
      ]}
      pillars={[
        { title: 'Trusted by 850+ Physicians', icon: <Users className="h-5 w-5" /> },
        { title: '60+ Specialties Supported', icon: <TrendingUp className="h-5 w-5" /> },
        { title: 'Certified Athena Billers', icon: <ShieldCheck className="h-5 w-5" /> },
        { title: 'End-to-End Athena RCM', icon: <BarChart3 className="h-5 w-5" /> },
        { title: '98.9% Clean Claim Rate', icon: <CheckCircle2 className="h-5 w-5" /> },
      ]}
      overviewTitle="Ready to optimize your athenahealth billing?"
      overviewParagraphs={[
        'TransMedex integrates directly inside athenaCollector and athenaClinicals with secure access, rule tuning, and structured A/R follow-up.',
      ]}
      overviewPrimaryCta="Get Athena Billing Support"
      heroImage="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80"
      heroImageAlt="Physicians collaborating inside athenaClinicals and athenaCollector workflows"
      heroImageCaption="Native athenaCollector Hold-Queue & Rules Optimization"
      cardsSectionTitle="Why athenahealth practices partner with TransMedex"
      cards={[
        {
          title: 'Post-Go-Live Revenue Recovery',
          description: 'We plug encounter-to-claim leaks after athenahealth transitions so zero billable visits stall.',
        },
        {
          title: 'Work Queue Clearing',
          description: 'Dedicated specialists resolve hold buckets and claim queues daily instead of letting balances age.',
        },
        {
          title: 'Athena Rules Engine Tuning',
          description: 'We configure payer-specific claim edits so fewer claims bounce back from clearinghouses.',
        },
        {
          title: 'Denial Follow-Up & Appeals',
          description: 'Root-cause denial tracking inside athenahealth keeps appeals fast and transparent.',
        },
        {
          title: 'Payment & ERA Reconciliation',
          description: 'Every ERA and patient payment is posted cleanly and audited against contracted fee schedules.',
        },
        {
          title: 'Clinical & Billing Alignment',
          description: 'We bridge documentation gaps between athenaClinicals notes and final CPT coding.',
        },
      ]}
      stepsTitle="Structured athenahealth onboarding"
      stepsSubtitle="Move from claim backlogs to predictable weekly collections in five structured phases."
      steps={[
        { step: 'STEP 01', title: 'Discovery & Revenue Assessment', description: 'Rapid review of athenahealth specialty mix, payer contracts, denial queues, and aged A/R.' },
        { step: 'STEP 02', title: 'Access & Baseline Audit', description: 'Validate user permissions, work queues, and payer setups across every provider.' },
        { step: 'STEP 03', title: 'Workflow & Rules Alignment', description: 'Tune athenahealth claim rules and close documentation-to-coding handoff gaps.' },
        { step: 'STEP 04', title: 'Coding Audit & Pilot Filing', description: 'Audit sample encounters and confirm clean clearinghouse routing before full rollout.' },
        { step: 'STEP 05', title: 'Ongoing KPI Optimization', description: 'Weekly reporting and denial trend reviews sustain higher net collections.' },
      ]}
      comparisonTitle="athenahealth built-in billing vs. TransMedex"
      comparisonSubtitle="Compare standard platform billing support against dedicated athenahealth specialists."
      comparisonColumns={['Feature', 'Standard Athena Setup', 'TransMedex']}
      comparisonRows={[
        { label: 'System integration', left: 'Generic platform configuration', right: 'Fully managed athenahealth-native workflows' },
        { label: 'Billing expertise', left: 'Shared generalist queues', right: 'Dedicated named athenahealth team' },
        { label: 'A/R follow-up', left: 'Automated standard reminders', right: 'Active appeals and payer follow-up' },
        { label: 'Cost structure', left: 'Higher platform RCM fees', right: 'Value-based percentage starting at 2.25%' },
        { label: 'Reporting visibility', left: 'Standard portal summaries', right: 'Custom weekly executive A/R scorecards' },
      ]}
      closingTitle="Free athenahealth revenue cycle audit"
      closingBody="Identify unbilled charges, hold-queue bottlenecks, and recoverable denials in your athenahealth workflow."
      closingPrimaryLabel="Book Free Review"
    />
  );
}
