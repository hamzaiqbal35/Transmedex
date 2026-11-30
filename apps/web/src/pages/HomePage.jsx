import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle,
  ShieldCheck,
  TrendingUp,
  Users,
  Search,
  Shield,
  Activity,
  ClipboardCheck,
  Heart,
  Brain,
  Bone,
  Beaker,
  Syringe,
  MonitorSmartphone,
  Zap,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

const services = [
  {
    title: 'Medical Billing Services',
    description: 'Complete patient billing operations covering check-in/out, charge capture, electronic claims, payment posting, and denials resolution.',
    icon: ClipboardCheck,
    path: '/services/medical-billing',
  },
  {
    title: 'Medical Coding',
    description: 'AAPC-certified clinical coders translate encounters into clean ICD-10 and CPT claims with double-layer audit accuracy.',
    icon: ShieldCheck,
    path: '/services/medical-coding',
  },
  {
    title: 'Healthcare RCM',
    description: 'End-to-end specialty revenue cycle management with dedicated account managers who work directly inside your existing EHR.',
    icon: TrendingUp,
    path: '/services/rcm',
  },
];

const trustStats = [
  { value: '98.9%', label: 'Clean claim ratio across active practices' },
  { value: '97.35%', label: 'First-submission payer pass rate' },
  { value: 'Up to 30%', label: 'Average net revenue lift within 90 days' },
];

const specialties = [
  { name: 'Laboratory Billing', icon: Beaker },
  { name: 'Urology', icon: Activity },
  { name: 'Cardiology', icon: Heart },
  { name: 'Behavioral Health', icon: Brain },
  { name: 'Urgent Care', icon: Syringe },
  { name: 'Orthopedics', icon: Bone },
];

const emrPlatforms = [
  { name: 'Epic', path: '/emr/epic' },
  { name: 'athenahealth', path: '/emr/athenahealth' },
  { name: 'AdvancedMD', path: '/emr/advancedmd' },
  { name: 'NextGen', path: '/emr/nextgen' },
  { name: 'CareCloud', path: '/emr/carecloud' },
  { name: 'eClinicalWorks', path: '/emr/eclinicalworks' },
];

const workflowSteps = [
  { step: '01', title: 'Faster claim submission', description: 'Digital-first claim scrubbing and electronic submission within 24 hours of encounter sign-off.', icon: Zap },
  { step: '02', title: 'Automated denial tracking', description: 'Every payer rejection is categorized immediately so specialists pursue high-value appeals without delay.', icon: Search },
  { step: '03', title: 'Secure patient billing', description: 'HIPAA-compliant and ISO 27001 certified workflows with encrypted clearinghouse transmission.', icon: Shield },
  { step: '04', title: 'Dedicated specialty teams', description: 'Coders and billers assigned strictly by specialty—from cardiology and urology to behavioral health.', icon: Users },
];

const challenges = [
  'Inadequate follow-up on unpaid claims and payer underpayments.',
  'Accounts receivable aging past 90 and 120+ days.',
  'Rising patient balances without transparent statement workflows.',
  'Limited visibility into claim status and monthly collections reporting.',
  'Declining net collections straining independent practice margins.',
];

const blogHighlights = [
  {
    date: '06/01/2026',
    badge: 'MEDICAL BILLING',
    title: 'Pediatric CPT Codes Guide: Well Visits, Vaccines, E/M & Modifiers',
    desc: 'Age-banded well visits, 90460 component counting, modifier 25 placement, and the 2026 counseling codes 90462 to 90465.',
    image: '/blog/pediatric-cpt-codes.webp',
    link: '/resources/blog/nj-prompt-pay-law',
  },
  {
    date: '06/01/2026',
    badge: 'SURGICAL CODING',
    title: 'General Surgery CPT Codes: The 2026 Cheat Sheet for Surgical Billing',
    desc: 'CPT 2026 additions for gastric and liver procedures plus updated CMS work RVU adjustments.',
    image: '/blog/general-surgery-cpt.webp',
    link: '/resources/blog/cpt-code-64612',
  },
  {
    date: '06/01/2026',
    badge: 'PULMONOLOGY',
    title: 'Pulmonology ICD-10 Codes: A Respiratory Coding Reference Guide',
    desc: 'Post-COPD exacerbation coding, hypoxia vs. hypoxemia rules, and respiratory failure specificity.',
    image: '/blog/pulmonology-icd10.webp',
    link: '/resources/blog/cpt-code-49083',
  },
  {
    date: '06/01/2026',
    badge: 'UROLOGY',
    title: 'Urology ICD-10 Codes: Complete Diagnosis Code Reference by Category',
    desc: 'Structured urology diagnosis code reference with documentation tips for clean submission.',
    image: '/blog/urology-icd10.webp',
    link: '/resources/blog/urology-billing-guide',
  },
  {
    date: '06/01/2026',
    badge: 'EHR GUIDE',
    title: 'AdvancedMD vs Epic: Practice Size, Cost, and Billing Comparison',
    desc: 'Compare practice size fit, pricing structures, billing modules, and EHR migration risk.',
    image: '/blog/ehr-comparison.webp',
    link: '/resources/blog/ophthalmology-billing-companies',
  },
  {
    date: '06/01/2026',
    badge: 'COMPLIANCE',
    title: 'Pulmonology CPT Codes 2026: Cheat Sheet with 70+ Codes',
    desc: 'Bronchoscopy, PFTs, sleep medicine, and pulmonary rehabilitation billing codes in one guide.',
    image: '/blog/pulmonology-cpt.webp',
    link: '/resources/blog/icd10-codes-asc',
  },
];

function useScrollReveal(threshold = 0.2) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, isVisible];
}

function useCounter(end, duration = 1600, isVisible = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    let animId;
    let startTimestamp = null;
    const endNum = parseInt(end.replace(/[^0-9]/g, ''), 10) || 0;
    let currentVal = 0;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const nextVal = Math.floor(easeProgress * endNum);
      if (nextVal !== currentVal) {
        currentVal = nextVal;
        setCount(nextVal);
      }
      if (progress < 1) animId = window.requestAnimationFrame(step);
    };
    animId = window.requestAnimationFrame(step);
    return () => {
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, [end, duration, isVisible]);

  return count;
}

function HomePage() {
  const [statsRef, statsVisible] = useScrollReveal(0.2);

  const stat1 = useCounter('500', 1600, statsVisible);
  const stat2 = useCounter('40', 1400, statsVisible);
  const stat3 = useCounter('150', 1600, statsVisible);
  const stat4 = useCounter('98', 1400, statsVisible);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0B1F2E] w-full">
      <Header />

      <main className="w-full">
        {/* ─── HERO SECTION (60% Ivory Canvas) ─── */}
        <section className="relative border-b border-[#E2E5E0] bg-[#FAF9F6] py-14 sm:py-20 lg:py-24 overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.38]"
            style={{
              backgroundImage: 'radial-gradient(#CBD5E1 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:gap-12 lg:grid-cols-12 items-center">
              <motion.div
                className="lg:col-span-6 space-y-6"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D4D8D1] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0B1F2E] shadow-2xs">
                  <span className="h-2 w-2 rounded-full bg-[#059669]" />
                  <span>ISO 27001 Audited · HIPAA Compliant · 50 US States</span>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl xl:text-[3.5rem] font-semibold tracking-[-0.025em] text-[#0B1F2E] leading-[1.07]">
                  Medical billing built for{' '}
                  <span className="italic text-[#0284C7]">clean claims</span>{' '}
                  and predictable cash flow.
                </h1>

                <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#42525E]">
                  TransMedex pairs AAPC-certified coders with dedicated account teams to run daily charge capture, electronic claim scrubbing, aged A/R recovery, and denial appeals inside your existing EHR.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 text-sm font-medium text-[#0B1F2E] pt-1">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle className="h-4 w-4 text-[#059669] shrink-0" />
                    <span>40+ Specialties Billed Daily</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle className="h-4 w-4 text-[#059669] shrink-0" />
                    <span>No EHR Migration Required</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle className="h-4 w-4 text-[#059669] shrink-0" />
                    <span>Up to 30% Net Revenue Lift</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle className="h-4 w-4 text-[#059669] shrink-0" />
                    <span>24-Hour Electronic Claim Filing</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <Button asChild className="btn-primary-brand h-12 px-7">
                    <Link to="/contact">
                      Request Free Practice Audit <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="btn-secondary-brand h-12 px-7">
                    <Link to="/services">Explore Billing Services</Link>
                  </Button>
                </div>

                <div className="pt-3 border-t border-[#E2E5E0] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#42525E]">
                  <span>
                    <strong className="font-mono text-[#0B1F2E]">500+</strong> Physicians Supported
                  </span>
                  <span>
                    <strong className="font-mono text-[#0B1F2E]">$500M+</strong> Claims Processed
                  </span>
                  <span>
                    <strong className="font-mono text-[#0B1F2E]">40+</strong> EHR Integrations
                  </span>
                </div>
              </motion.div>

              <motion.div
                className="lg:col-span-6"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="overflow-hidden rounded-2xl border border-[#0B1F2E]/15 bg-[#0B1F2E] shadow-[0_28px_60px_-24px_rgba(11,31,46,0.35)]">
                  <div className="relative h-[260px] sm:h-[320px] lg:h-[340px] w-full overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1400&q=85"
                      alt="Healthcare specialists reviewing clinical billing and electronic health records"
                      className="h-full w-full object-cover object-center"
                      fetchPriority="high"
                      loading="eager"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F2E] via-[#0B1F2E]/20 to-transparent" />
                    <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-3">
                      <div className="inline-flex items-center gap-2 rounded-lg bg-[#0B1F2E]/90 border border-white/15 px-3 py-1.5 text-xs font-medium text-white">
                        <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                        <span>Live Payer Edit Scrubbing &amp; A/R Tracking</span>
                      </div>
                      <span className="hidden sm:inline-block font-mono text-[11px] font-semibold text-[#38BDF8] bg-[#0B1F2E]/90 border border-white/15 px-2.5 py-1.5 rounded-lg">
                        EDI 837 / 835
                      </span>
                    </div>
                  </div>

                  {/* Operational Telemetry Footer (30% Navy Anchor) */}
                  <div className="p-5 sm:p-6 bg-[#0B1F2E] text-white space-y-5">
                    <div className="grid grid-cols-3 divide-x divide-white/10">
                      <div className="pr-3">
                        <div className="font-mono text-2xl sm:text-[1.75rem] font-semibold text-[#38BDF8] tabular-nums">
                          98.9%
                        </div>
                        <div className="text-xs text-slate-300 mt-1">First-Pass Clean Claims</div>
                      </div>
                      <div className="px-4">
                        <div className="font-mono text-2xl sm:text-[1.75rem] font-semibold text-white tabular-nums">
                          &lt; 24h
                        </div>
                        <div className="text-xs text-slate-300 mt-1">Claim Submission SLA</div>
                      </div>
                      <div className="pl-4">
                        <div className="font-mono text-2xl sm:text-[1.75rem] font-semibold text-[#10B981] tabular-nums">
                          &lt; 25d
                        </div>
                        <div className="text-xs text-slate-300 mt-1">Average Net A/R Days</div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                      <span className="font-medium text-slate-400">Direct EHR Workflows:</span>
                      <div className="flex flex-wrap gap-1.5 font-mono text-slate-200">
                        {['Epic', 'athenahealth', 'AdvancedMD', 'eCW'].map((p) => (
                          <span key={p} className="px-2 py-0.5 rounded bg-[#132B3D] border border-white/10">
                            {p}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ─── SPECIALTIES SECTION (White Surface) ─── */}
        <section className="bg-white py-16 sm:py-24 border-b border-[#E2E5E0]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F2E]">
                  Medical Specialties We Serve
                </h2>
                <p className="mt-3 text-base sm:text-lg leading-relaxed text-[#42525E]">
                  Specialty-trained coders fluent in payer rules, modifiers, and documentation standards across 75+ clinical disciplines.
                </p>
              </div>
              <Link
                to="/specialties"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0284C7] hover:text-[#0369A1] shrink-0"
              >
                View all specialties <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {specialties.map((s) => {
                const Icon = s.icon;
                return (
                  <Link
                    key={s.name}
                    to={`/specialties/${s.name.toLowerCase().replace(/\s+/g, '-')}`}
                    className="group editorial-card p-6 flex items-start gap-4"
                  >
                    <div className="h-11 w-11 rounded-lg bg-[#FAF9F6] border border-[#E2E5E0] flex items-center justify-center shrink-0 text-[#0284C7] group-hover:bg-[#0284C7] group-hover:text-white group-hover:border-[#0284C7] transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-base font-semibold text-[#0B1F2E] group-hover:text-[#0284C7] transition-colors">
                        {s.name}
                      </h3>
                      <p className="mt-1 text-sm text-[#42525E]">Dedicated specialty billing &amp; coding</p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[#42525E]/50 group-hover:text-[#0284C7] group-hover:translate-x-0.5 transition-all mt-1 shrink-0" />
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* ─── EMR PLATFORMS SECTION (Warm Stone Surface) ─── */}
        <section className="bg-[#F1F3EF] py-16 sm:py-20 border-b border-[#E2E5E0]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F2E]">
                  EMR Platforms We Support
                </h2>
                <p className="mt-3 text-base sm:text-lg leading-relaxed text-[#42525E]">
                  Our certified coders work directly inside your existing EHR—no software migration or clinical workflow disruption required.
                </p>
              </div>
              <Link to="/emr" className="btn-secondary-brand text-sm py-2.5 px-5 shrink-0">
                Explore All 33+ EHRs <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {emrPlatforms.map((emr) => (
                <Link
                  key={emr.name}
                  to={emr.path}
                  className="group editorial-card px-6 py-5 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3.5">
                    <MonitorSmartphone className="h-5 w-5 text-[#0284C7]" />
                    <div>
                      <div className="text-base font-semibold text-[#0B1F2E] group-hover:text-[#0284C7] transition-colors">
                        {emr.name}
                      </div>
                      <div className="text-xs text-[#42525E]">Native billing integration</div>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#42525E]/50 group-hover:text-[#0284C7] transition-colors" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ─── 30% STRUCTURAL NAVY PERFORMANCE BAND ─── */}
        <section ref={statsRef} className="bg-[#0B1F2E] py-16 sm:py-20 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
                Measured revenue performance across the United States
              </h2>
              <p className="mt-3 text-base sm:text-lg text-slate-300 leading-relaxed">
                Every practice receives daily claim scrubbing, real-time A/R tracking, and transparent monthly reporting.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { value: stat1, suffix: '+', label: 'Satisfied Providers' },
                { value: stat2, suffix: '+', label: 'Medical Specialties' },
                { value: stat3, suffix: '+', label: 'Billing & Coding Experts' },
                { value: stat4, suffix: '%', label: 'Clean Claim Rate' },
              ].map((stat, idx) => (
                <div key={idx} className="dark-card p-7">
                  <p className="font-display text-4xl sm:text-5xl font-semibold text-[#38BDF8] tabular-nums">
                    {stat.value}{stat.suffix}
                  </p>
                  <p className="mt-3 text-sm font-medium text-slate-300">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── CORE BILLING SERVICES (60% Ivory Canvas) ─── */}
        <section className="bg-[#FAF9F6] py-16 sm:py-24 border-b border-[#E2E5E0]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F2E]">
                Medical Billing Services We Provide
              </h2>
              <p className="mt-3 text-base sm:text-lg leading-relaxed text-[#42525E]">
                Structured revenue cycle operations from eligibility verification and ICD-10/CPT coding through denial appeals and financial reporting.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {services.map((service, idx) => {
                const Icon = service.icon;
                return (
                  <Link key={idx} to={service.path} className="group editorial-card p-7 flex flex-col">
                    <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#0284C7]/10 text-[#0284C7] group-hover:bg-[#0284C7] group-hover:text-white transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-xl font-semibold text-[#0B1F2E] group-hover:text-[#0284C7] transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#42525E] flex-grow">
                      {service.description}
                    </p>
                    <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7]">
                      Explore service <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* ─── 4-STEP CLAIM WORKFLOW (White Surface) ─── */}
        <section className="bg-white py-16 sm:py-24 border-b border-[#E2E5E0]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F2E]">
                How claims move from encounter to reimbursement
              </h2>
              <p className="mt-3 text-base sm:text-lg text-[#42525E]">
                Four tightly audited stages keep clean claim ratios high and days in A/R low.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {workflowSteps.map((item) => {
                const StepIcon = item.icon;
                return (
                  <div key={item.step} className="rounded-xl border border-[#E2E5E0] bg-[#FAF9F6] p-6 flex flex-col">
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-mono text-xs font-semibold text-[#0284C7] bg-[#0284C7]/10 px-2.5 py-1 rounded">
                        STEP {item.step}
                      </span>
                      <StepIcon className="h-5 w-5 text-[#0B1F2E]/70" />
                    </div>
                    <h3 className="text-lg font-semibold text-[#0B1F2E]">{item.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#42525E] flex-grow">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ─── CLAIMS ENGINE & KNOWLEDGE HUB (30% Navy Surface) ─── */}
        <section className="bg-[#0B1F2E] py-16 sm:py-24 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12 items-start">
              <div className="lg:col-span-5 space-y-6">
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white leading-tight">
                  Faster, uncut reimbursements for medical practices.
                </h2>
                <p className="text-slate-300 text-base leading-relaxed">
                  Managing claims in-house drains clinical time. Our billing teams validate coverage before the visit, scrub every encounter against payer edits, and follow up on every denied line item.
                </p>

                <div className="grid gap-4 sm:grid-cols-2 pt-2">
                  {[
                    { title: 'Encrypted Transmission', desc: 'HIPAA-compliant clearinghouse channels protect patient data.' },
                    { title: 'Underpayment Recovery', desc: 'Payer contracts audited against fee schedules on every ERA.' },
                    { title: 'Same-Day Filing', desc: 'Electronic claims filed within 24 hours of encounter sign-off.' },
                    { title: 'Targeted Appeals', desc: 'Root-cause denial tracking with rapid payer resubmission.' },
                  ].map((item, idx) => (
                    <div key={idx} className="dark-card p-5">
                      <p className="text-sm font-semibold text-white">{item.title}</p>
                      <p className="mt-2 text-xs leading-relaxed text-slate-300">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7 rounded-2xl bg-white p-4 sm:p-6 text-[#0B1F2E] border border-[#E2E5E0]">
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#E2E5E0]">
                  <h3 className="text-base font-semibold text-[#0B1F2E]">Latest Coding &amp; Billing Guides</h3>
                  <Link to="/resources/blog" className="text-xs font-semibold text-[#0284C7] hover:text-[#0369A1] inline-flex items-center gap-1">
                    All articles <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5">
                  {blogHighlights.map((card, idx) => (
                    <Link
                      key={idx}
                      to={card.link}
                      className="group flex flex-col justify-between rounded-xl border border-[#E2E5E0] bg-[#FAF9F6] p-3 hover:border-[#0284C7]/50 hover:bg-white transition-all duration-200 text-left"
                    >
                      <div>
                        <div className="flex items-center justify-between text-[11px] text-[#42525E] font-medium mb-2">
                          <span className="font-mono">{card.date}</span>
                          <span className="text-[#0284C7] font-semibold">Read</span>
                        </div>
                        <div className="relative mb-2.5 h-24 w-full overflow-hidden rounded-lg bg-[#F1F3EF]">
                          <img
                            src={card.image}
                            alt={card.title}
                            width="240"
                            height="120"
                            className="h-full w-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                        <span className="inline-block text-[10px] font-semibold text-[#0284C7] mb-1">
                          {card.badge}
                        </span>
                        <h4 className="text-xs font-semibold leading-snug text-[#0B1F2E] group-hover:text-[#0284C7] transition-colors line-clamp-2">
                          {card.title}
                        </h4>
                        <p className="mt-1.5 text-[11px] leading-relaxed text-[#42525E] line-clamp-2">
                          {card.desc}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── WHY CHOOSE TRANSMEDEX + TRUST STATS (Stone & Ivory) ─── */}
        <section className="bg-[#F1F3EF] py-16 sm:py-24 border-b border-[#E2E5E0]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="rounded-2xl bg-[#0B1F2E] p-8 sm:p-12 text-white">
              <div className="grid gap-10 lg:grid-cols-12 items-center">
                <div className="lg:col-span-5">
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
                    Why practices switch to TransMedex
                  </h2>
                  <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-300">
                    Specialty clinics and multi-provider groups trust us with their revenue cycle so physicians stay focused on patient care.
                  </p>
                  <Link to="/contact" className="mt-7 btn-primary-brand">
                    Schedule a Consultation <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                <div className="lg:col-span-7 space-y-4">
                  {[
                    {
                      title: 'Specialty-specific billing expertise',
                      desc: 'Dedicated teams for cardiology, nephrology, orthopedics, urology, behavioral health, and 70+ other specialties.',
                    },
                    {
                      title: '98.9% clean claim accuracy',
                      desc: 'Multi-layer charge review and payer edit scrubbing before submission, backed by proactive denial appeals.',
                    },
                    {
                      title: 'Transparent percentage pricing',
                      desc: 'Rates starting at 2.25% of monthly collections with zero setup fees or long-term lock-in contracts.',
                    },
                  ].map((item, idx) => (
                    <div key={idx} className="dark-card p-5 flex items-start gap-4">
                      <CheckCircle className="h-5 w-5 text-[#38BDF8] flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-white">{item.title}</p>
                        <p className="mt-1 text-sm text-slate-300 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {trustStats.map((stat, idx) => (
                <div key={idx} className="editorial-card p-8">
                  <p className="font-display text-3xl sm:text-4xl font-semibold text-[#0284C7] tabular-nums">{stat.value}</p>
                  <p className="mt-3 text-sm font-medium text-[#42525E]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── USA REVENUE MANAGEMENT + METRICS (White Surface) ─── */}
        <section className="bg-white py-16 sm:py-24 border-b border-[#E2E5E0]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7">
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F2E] leading-tight">
                  USA-based revenue cycle management built around your practice.
                </h2>
                <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#42525E]">
                  We help independent clinicians and multi-site institutions navigate payer complexity, ICD-10 rules, and patient collections without adding administrative headcount.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {['Patient Verification', 'Claim Scrubbing', 'Electronic Submission', 'Aged A/R Recovery'].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 rounded-xl border border-[#E2E5E0] bg-[#FAF9F6] px-5 py-4">
                      <CheckCircle className="h-5 w-5 text-[#059669] shrink-0" />
                      <span className="text-sm font-semibold text-[#0B1F2E]">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 grid gap-5">
                <div className="editorial-card p-7">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#42525E]">Provider Satisfaction</p>
                  <p className="mt-2 font-display text-5xl font-semibold text-[#0284C7] tabular-nums">92%</p>
                  <p className="mt-2 text-sm text-[#42525E]">Based on verified 4.8-star Google &amp; BBB client reviews.</p>
                  <Link className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0369A1]" to="/contact">
                    Request references <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                <div className="editorial-card p-7">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#42525E]">Certified Billing Team</p>
                  <p className="mt-2 font-display text-5xl font-semibold text-[#0B1F2E] tabular-nums">50+</p>
                  <p className="mt-2 text-sm text-[#42525E]">CMRS, RHIA, and CPB certified specialists dedicated by specialty.</p>
                  <Link className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0369A1]" to="/resources/company">
                    About TransMedex <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── DEDICATED ACCOUNTS + REAL OFFICE PHOTO (Ivory Canvas) ─── */}
        <section className="bg-[#FAF9F6] py-16 sm:py-24 border-b border-[#E2E5E0]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F2E]">
                  Dedicated account managers at the heart of your billing team.
                </h2>
                <p className="text-base sm:text-lg leading-relaxed text-[#42525E]">
                  From solo family practices to multi-specialty surgical groups, your assigned coding officer and claims examiner track every dollar from encounter to final reconciliation.
                </p>

                <div className="grid gap-3 pt-2">
                  <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-5">
                    <p className="font-semibold text-rose-800 text-sm sm:text-base">
                      Fragmented agencies leave up to half of credentialing and complex denials unresolved.
                    </p>
                  </div>
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-5">
                    <p className="font-semibold text-[#0B1F2E] text-sm sm:text-base">
                      TransMedex maintains a 97.35% first-submission pass rate with active denial recovery included.
                    </p>
                  </div>
                </div>

                <div className="pt-2">
                  <Button asChild className="btn-primary-brand h-12 px-7">
                    <Link to="/contact">
                      Claim Free Practice Audit <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-2xl border border-[#E2E5E0] bg-white shadow-sm">
                  <img
                    src="/clinic-reception.jpg"
                    alt="TransMedex client clinic reception area"
                    width="408"
                    height="602"
                    className="h-[320px] sm:h-[440px] lg:h-[480px] w-full object-cover block"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── CHALLENGES + FINAL CTA (Stone Surface with 30% Navy Panel) ─── */}
        <section className="bg-[#F1F3EF] py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl bg-[#0B1F2E] p-8 sm:p-12 text-white">
              <div className="grid gap-10 lg:grid-cols-12 items-center">
                <div className="lg:col-span-5">
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
                    Which billing bottlenecks are slowing your practice down?
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-slate-300">
                    Share your current A/R challenges and receive a complimentary billing audit with concrete collection benchmarks—plans starting at 2.25% of monthly collections.
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Button asChild className="btn-primary-brand">
                      <Link to="/contact">Book Free Audit <ArrowRight className="h-4 w-4" /></Link>
                    </Button>
                    <Button asChild variant="outline" className="rounded-lg border border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white px-6 py-3 h-auto">
                      <Link to="/pricing">View Pricing</Link>
                    </Button>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-3 dark-card p-6 sm:p-8">
                  {challenges.map((challenge, idx) => (
                    <div key={idx} className="flex items-start gap-3 py-1.5">
                      <CheckCircle className="h-5 w-5 text-[#38BDF8] shrink-0 mt-0.5" />
                      <p className="text-sm sm:text-base text-slate-200">{challenge}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default HomePage;
