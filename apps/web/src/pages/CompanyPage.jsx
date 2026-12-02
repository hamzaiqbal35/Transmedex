import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CheckCircle,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Lock,
  MapPin,
  Phone,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

const POD_ROLES = [
  {
    role: '01 · Certified Specialty Coder',
    desc: 'AAPC/AHIMA-certified coder auditing CPT, ICD-10-CM, HCPCS, and NCCI modifier rules prior to claim release.',
  },
  {
    role: '02 · Pre-Bill Claim Scrubber',
    desc: 'Validates payer LCD/NCD medical necessity, rendering/facility NPIs, and clearinghouse 277CA edits daily.',
  },
  {
    role: '03 · A/R & Denial Specialist',
    desc: 'Works 30/60/90+ day aging buckets, files clinical appeal packets, and audits 835 contractual variances.',
  },
  {
    role: '04 · Dedicated Account Manager',
    desc: 'Leads weekly KPI standups, monthly CFO scorecards, and payer-mix optimization reviews.',
  },
];

const SERVICES = [
  'Patient Eligibility & Benefits Verification',
  'ICD-10, CPT & HCPCS Specialty Medical Coding',
  'Claim Creation, Scrubbing & Electronic 837 Filing',
  'Denial Root-Cause Analysis & Clinical Appeals',
  'Same-Day 835 ERA Posting & Variance Auditing',
  '30/60/90+ Day A/R Recovery & Patient Statements',
];

const FAQS = [
  {
    question: 'Is TransMedex HIPAA compliant and ISO 27001 certified?',
    answer: 'Yes. TransMedex enforces HIPAA/HITECH Business Associate safeguards and ISO 27001 information security controls, including encrypted VPN/VDI sessions, role-based EHR access, and mandatory annual workforce compliance training.',
  },
  {
    question: 'How quickly can my practice onboard with TransMedex?',
    answer: 'Most independent practices go live within 10 to 14 business days. We begin with a 10-day complimentary A/R and denial diagnostic before deploying your dedicated billing pod inside your existing EHR.',
  },
  {
    question: 'How does TransMedex price its medical billing services?',
    answer: 'Pricing is a transparent percentage of monthly net collections starting at 2.25% for enterprise volume, with zero setup fees and no long-term lock-in contracts.',
  },
  {
    question: 'Do we have to switch our EHR or Practice Management software?',
    answer: 'No. Our specialists work directly inside 33+ EHR and PM platforms—including Epic, athenahealth, AdvancedMD, eClinicalWorks, NextGen, CareCloud, Kareo, and OpenEMR—with zero clinical workflow disruption.',
  },
  {
    question: 'How does TransMedex maintain a 98.9% first-pass clean claim rate?',
    answer: 'Every encounter passes through specialty coder validation, automated NCCI/LCD scrubbing, and payer-specific rule checks before 837 batch transmission.',
  },
];

export default function CompanyPage() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#0B1F2E]">
      <Header />

      <main className="flex-grow">
        {/* Executive Split Hero */}
        <section className="bg-[#0B1F2E] text-white py-16 lg:py-24 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-xs font-medium text-slate-300">
                <Link to="/" className="hover:text-white transition-colors">Home</Link>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-slate-300">Resources</span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-white font-semibold">About TransMedex</span>
              </nav>

              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#132B3D] px-3.5 py-1 text-xs font-medium text-slate-200 mb-4">
                <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                <span>Founded 2020 · Dallas, TX &amp; Voorhees Township, NJ</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.08] text-white">
                Precision revenue cycle engineering for US healthcare.
              </h1>
              <p className="mt-5 max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">
                TransMedex pairs AAPC-certified specialty coders with dedicated EHR-native billing pods so independent practices and hospital groups capture every earned dollar across all 50 states.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild className="btn-primary-brand h-12 px-7">
                  <Link to="/contact">
                    Schedule Free A/R Audit <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
                <a
                  href="tel:+16097930400"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-6 h-12 text-sm font-semibold text-white hover:bg-white/10 transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8]" /> +1 (609) 793-0400
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#132B3D] shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1621831337128-35676ca30868?auto=format&fit=crop&w=1200&q=80"
                  alt="TransMedex modern corporate healthcare operations center"
                  className="w-full h-[260px] sm:h-[310px] object-cover"
                  loading="eager"
                  decoding="async"
                />
                <div className="grid grid-cols-3 divide-x divide-white/10 p-4 text-center bg-[#132B3D]">
                  <div>
                    <div className="font-mono text-xl font-semibold text-[#38BDF8] tabular-nums">98.9%</div>
                    <div className="text-[11px] text-slate-300 mt-0.5">Clean Claims</div>
                  </div>
                  <div>
                    <div className="font-mono text-xl font-semibold text-white tabular-nums">40+</div>
                    <div className="text-[11px] text-slate-300 mt-0.5">Specialties</div>
                  </div>
                  <div>
                    <div className="font-mono text-xl font-semibold text-[#10B981] tabular-nums">50 States</div>
                    <div className="text-[11px] text-slate-300 mt-0.5">US Coverage</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Who We Are & US Offices */}
        <section className="py-16 sm:py-20 bg-white border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0284C7]">
                Our Story &amp; Footprint
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F2E]">
                Built to eliminate silent revenue leakage inside clinical practices.
              </h2>
              <p className="text-[#42525E] leading-relaxed">
                Since 2020, TransMedex has served as a dedicated US medical billing and revenue cycle management partner for solo clinics, multi-specialty groups, ASCs, and diagnostic laboratories.
              </p>
              <p className="text-[#42525E] leading-relaxed">
                With operations anchored in <strong>Dallas, Texas</strong> and <strong>Voorhees Township, New Jersey</strong>, our teams combine regional payer fluency with standardized pre-bill scrubbing and transparent monthly reporting.
              </p>

              <div className="grid gap-4 sm:grid-cols-2 pt-2">
                <div className="rounded-xl border border-[#E2E5E0] bg-[#FAF9F6] p-5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#0B1F2E]">
                    <MapPin className="w-4 h-4 text-[#0284C7]" /> Dallas, Texas
                  </div>
                  <p className="mt-1.5 text-xs text-[#42525E]">Central US RCM Operations &amp; Enterprise Payer Contracting</p>
                </div>
                <div className="rounded-xl border border-[#E2E5E0] bg-[#FAF9F6] p-5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#0B1F2E]">
                    <MapPin className="w-4 h-4 text-[#0284C7]" /> Voorhees Township, NJ
                  </div>
                  <p className="mt-1.5 text-xs text-[#42525E]">Northeast Client Delivery, Compliance &amp; Appeals Hub</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#E2E5E0] bg-[#0B1F2E] shadow-sm">
                <img
                  src="/hero-image.webp"
                  alt="TransMedex clinical billing operations team"
                  className="w-full h-[320px] sm:h-[380px] object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="px-5 py-3.5 bg-[#0B1F2E] text-xs text-slate-200 flex items-center justify-between border-t border-white/10">
                  <span>Dedicated US Billing Pods · 40+ Clinical Specialties</span>
                  <span className="font-mono text-[#10B981]">ISO 27001 Audited</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Dedicated Pod Architecture */}
        <section className="py-16 sm:py-20 bg-[#FAF9F6] border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0284C7]">
                How We Operate
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0B1F2E]">
                Every client receives a 4-role dedicated billing pod.
              </h2>
              <p className="mt-3 text-[#42525E]">
                Instead of one overworked generalist handling coding, posting, and phone appeals, your account is backed by four specialized roles.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {POD_ROLES.map((item) => (
                <div key={item.role} className="rounded-xl border border-[#E2E5E0] bg-white p-6 flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-xs font-semibold text-[#0284C7]">{item.role}</span>
                    <p className="mt-3 text-sm text-[#42525E] leading-relaxed">{item.desc}</p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#E2E5E0] flex items-center gap-2 text-xs font-semibold text-[#0B1F2E]">
                    <Users className="w-4 h-4 text-[#10B981]" /> Assigned to Your Account
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Full-Cycle Capabilities + Measurable Outcomes */}
        <section className="py-16 sm:py-20 bg-white border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#E2E5E0] bg-[#0B1F2E] shadow-sm">
                <img
                  src="https://images.unsplash.com/photo-1631217873436-b0fa88e71f0a?auto=format&fit=crop&w=1200&q=80"
                  alt="Healthcare operations leader reviewing clinic metrics on tablet"
                  className="w-full h-[300px] sm:h-[360px] object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F2E]">
                End-to-end RCM inside your existing EHR
              </h2>
              <ul className="grid sm:grid-cols-2 gap-3">
                {SERVICES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 rounded-xl border border-[#E2E5E0] bg-[#FAF9F6] p-3.5 text-sm font-medium text-[#0B1F2E]">
                    <CheckCircle className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="grid grid-cols-3 gap-4 pt-2">
                <div className="rounded-xl bg-[#0B1F2E] text-white p-4">
                  <div className="font-display text-2xl font-semibold text-[#38BDF8] tabular-nums">25%</div>
                  <div className="text-xs text-slate-300 mt-1">Avg collection lift</div>
                </div>
                <div className="rounded-xl bg-[#0B1F2E] text-white p-4">
                  <div className="font-display text-2xl font-semibold text-white tabular-nums">14 Days</div>
                  <div className="text-xs text-slate-300 mt-1">Insurance turnaround</div>
                </div>
                <div className="rounded-xl bg-[#0B1F2E] text-white p-4">
                  <div className="font-display text-2xl font-semibold text-[#10B981] tabular-nums">28 Days</div>
                  <div className="text-xs text-slate-300 mt-1">Payer reimbursement</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Certifications Band */}
        <section className="py-14 bg-[#0B1F2E] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl font-semibold text-white">Security &amp; Compliance Certifications</h2>
              <p className="mt-2 text-slate-300 leading-relaxed">
                Audited safeguards protecting every patient chart, EDI 837/835 feed, and EHR login.
              </p>
            </div>
            <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
              <div className="dark-card p-5 flex items-center gap-4">
                <div className="h-11 w-11 rounded-lg bg-[#0284C7]/20 text-[#38BDF8] flex items-center justify-center shrink-0">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-semibold text-white">ISO 27001 Certified</div>
                  <div className="text-xs text-slate-300 mt-0.5">Information Security Management</div>
                </div>
              </div>
              <div className="dark-card p-5 flex items-center gap-4">
                <div className="h-11 w-11 rounded-lg bg-[#0284C7]/20 text-[#38BDF8] flex items-center justify-center shrink-0">
                  <Lock className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-semibold text-white">HIPAA &amp; HITECH Ready</div>
                  <div className="text-xs text-slate-300 mt-0.5">Encrypted BAA Operations</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-16 sm:py-20 bg-[#FAF9F6] border-b border-[#E2E5E0]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-center text-[#0B1F2E] mb-10">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {FAQS.map((faq, i) => (
                <div key={faq.question} className="bg-white border border-[#E2E5E0] rounded-xl overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between p-5 text-left hover:bg-[#FAF9F6] transition-colors"
                  >
                    <span className="font-semibold text-[#0B1F2E] pr-8 text-[15px]">{faq.question}</span>
                    {openFaq === i
                      ? <ChevronUp className="w-5 h-5 text-[#0284C7] flex-shrink-0" />
                      : <ChevronDown className="w-5 h-5 text-[#42525E] flex-shrink-0" />}
                  </button>
                  {openFaq === i && (
                    <div className="px-5 pb-5 text-sm sm:text-base text-[#42525E] leading-relaxed border-t border-[#E2E5E0] pt-4">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-16 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 rounded-2xl border border-[#E2E5E0] bg-[#0B1F2E] text-white p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs text-[#38BDF8] mb-2">
                <Building2 className="w-4 h-4" />
                <span>ZERO SETUP FEES · NO LONG-TERM LOCK-IN</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                Ready to see what your practice is leaving on the table?
              </h2>
            </div>
            <Button asChild className="btn-primary-brand h-12 px-7 shrink-0">
              <Link to="/contact">Contact Us <ArrowRight className="w-4 h-4" /></Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
