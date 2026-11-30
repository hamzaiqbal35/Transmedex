import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ChevronDown, ChevronUp, ArrowRight, ShieldCheck, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

function CompanyPage() {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (i) => setOpenFaq(openFaq === i ? null : i);

  const services = [
    'Patient Eligibility & Benefits Verification',
    'ICD-10 and CPT Medical Coding',
    'Claim Creation, Scrubbing & Electronic Submission',
    'Denial Management & Appeals',
    'Payment Posting & Payer Reconciliation',
    'A/R Follow-Up & Collections Support',
  ];

  const technologyBullets = [
    'EHR and Practice Management Systems',
    'Automated Claim Scrubbing & Payer Rules',
    'Billing Dashboards and A/R Analytics Tools',
  ];

  const improvements = [
    { value: '25%', label: 'Average lift in overall collections' },
    { value: '14-day', label: 'Average turnaround for insurance processing' },
    { value: '28-day', label: 'Average turnaround for payer reimbursements' },
  ];

  const faqs = [
    {
      question: 'Is TransMedex HIPAA compliant?',
      answer: 'Yes, TransMedex is strictly HIPAA compliant and ISO 27001 certified. We enforce rigorous data security controls and ongoing staff compliance training to protect every patient record.',
    },
    {
      question: 'How can I get started with TransMedex medical billing services?',
      answer: 'Schedule a consultation with our billing specialists. We assess your current workflow, identify revenue gaps, and build a customized onboarding plan—most practices go live within 2 to 4 weeks.',
    },
    {
      question: 'How does TransMedex charge for medical billing services?',
      answer: 'TransMedex operates on a transparent percentage of monthly collections starting at 2.25%, with no setup fees and no long-term lock-in contracts.',
    },
    {
      question: 'Can TransMedex integrate with my existing EMR or practice management system?',
      answer: 'Yes. Our billers and coders work inside 40+ EHR and PM platforms including Epic, Cerner, athenahealth, AdvancedMD, NextGen, eClinicalWorks, and CareCloud—no software change required.',
    },
    {
      question: 'How does TransMedex ensure billing accuracy?',
      answer: 'We maintain a 98.9% first-pass clean claim rate through multi-stage claim scrubbing, AAPC/AHIMA-certified coders, and pre-submission internal audits.',
    },
    {
      question: 'What types of healthcare providers does TransMedex work with?',
      answer: 'We serve solo practitioners, independent clinics, multi-specialty group practices, outpatient surgical centers, and hospital systems across 40+ specialties nationwide.',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#0B1F2E]">
      <Header />

      <main className="flex-grow">
        {/* Hero */}
        <section className="bg-[#0B1F2E] py-16 lg:py-24 text-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold mb-5">
              About TransMedex
            </h1>
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Empowering healthcare providers across the United States with disciplined billing, coding accuracy, and clear financial reporting.
            </p>
          </div>
        </section>

        {/* What is TransMedex */}
        <section className="py-16 sm:py-24 bg-white border-b border-[#E2E5E0]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F2E] mb-6">
                  What is TransMedex?
                </h2>
                <p className="text-[#42525E] leading-relaxed mb-4">
                  TransMedex is a dedicated <strong className="text-[#0B1F2E]">medical billing company in the United States</strong>. Since 2020, we have partnered with medical practices nationwide to streamline claims workflows and strengthen financial performance.
                </p>
                <p className="text-[#42525E] leading-relaxed mb-4">
                  With certified billers and coders and offices in <strong className="text-[#0B1F2E]">Dallas, Texas and Voorhees Township, New Jersey</strong>, our teams support healthcare providers across more than <strong className="text-[#0B1F2E]">40 specialties</strong>.
                </p>
                <p className="text-[#42525E] leading-relaxed">
                  We reduce claim denials, accelerate payer reimbursements, and give practice leaders the financial clarity needed to focus on patient care.
                </p>
              </div>
              <div className="rounded-2xl overflow-hidden border border-[#E2E5E0] shadow-sm h-[340px] sm:h-[400px]">
                <img
                  src="/hero-image.webp"
                  alt="TransMedex United States office building"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Services Overview */}
        <section className="py-16 sm:py-24 bg-[#FAF9F6] border-b border-[#E2E5E0]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="order-2 lg:order-1 rounded-2xl overflow-hidden border border-[#E2E5E0] shadow-sm h-[340px] sm:h-[400px]">
                <img
                  src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1200"
                  alt="Healthcare billing services"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="order-1 lg:order-2">
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F2E] mb-4">
                  Full-cycle billing tailored to your clinic
                </h2>
                <p className="text-[#42525E] leading-relaxed mb-6">
                  TransMedex manages the complete billing lifecycle inside your existing EHR platform, covering:
                </p>
                <ul className="space-y-3 mb-6">
                  {services.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-[#059669] mt-0.5 flex-shrink-0" />
                      <span className="text-[#0B1F2E] font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-[#42525E] leading-relaxed">
                  We adapt directly to your clinical documentation habits so transition is smooth and transparent.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Technology & Metrics */}
        <section className="py-16 sm:py-24 bg-white border-b border-[#E2E5E0]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
              <div className="rounded-2xl overflow-hidden border border-[#E2E5E0] shadow-sm h-[340px] sm:h-[400px]">
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200"
                  alt="Revenue analytics dashboard"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F2E] mb-4">
                  Technology that strengthens coding accuracy
                </h2>
                <p className="text-[#42525E] leading-relaxed mb-6">
                  We combine specialist oversight with structured payer-rule verification across your billing stack:
                </p>
                <ul className="space-y-2.5 mb-8">
                  {technologyBullets.map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7] flex-shrink-0" />
                      <span className="text-[#0B1F2E] font-medium">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="bg-[#FAF9F6] rounded-xl p-6 border border-[#E2E5E0]">
                  <h3 className="text-base font-semibold text-[#0B1F2E] mb-4">Measurable Improvements</h3>
                  <div className="space-y-4">
                    {improvements.map((imp, i) => (
                      <div key={i} className="flex items-center gap-4">
                        <div className="font-mono text-2xl font-semibold text-[#0284C7] min-w-[90px] tabular-nums">{imp.value}</div>
                        <div className="text-[#42525E] text-sm">{imp.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Certifications (30% Navy) */}
        <section className="py-16 bg-[#0B1F2E] text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <h2 className="font-display text-3xl font-semibold text-white mb-3">Security &amp; Compliance Certifications</h2>
                <p className="text-slate-300 leading-relaxed">
                  Every billing pod adheres strictly to federal HIPAA safeguards and ISO 27001 information security controls.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="dark-card p-6 flex items-center gap-4">
                  <div className="h-12 w-12 rounded-lg bg-[#0284C7]/20 text-[#38BDF8] flex items-center justify-center shrink-0">
                    <ShieldCheck className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">ISO 27001 Certified</div>
                    <div className="text-xs text-slate-300 mt-0.5">Information Security Management</div>
                  </div>
                </div>
                <div className="dark-card p-6 flex items-center gap-4">
                  <div className="h-12 w-12 rounded-lg bg-[#0284C7]/20 text-[#38BDF8] flex items-center justify-center shrink-0">
                    <Lock className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">HIPAA Compliant</div>
                    <div className="text-xs text-slate-300 mt-0.5">Encrypted PHI Operations</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-16 sm:py-24 bg-[#FAF9F6] border-b border-[#E2E5E0]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-center text-[#0B1F2E] mb-10">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <div key={i} className="bg-white border border-[#E2E5E0] rounded-xl overflow-hidden">
                  <button
                    onClick={() => toggleFaq(i)}
                    className="w-full flex items-center justify-between p-5 text-left hover:bg-[#FAF9F6] transition-colors"
                  >
                    <span className="font-semibold text-[#0B1F2E] pr-8 text-[15px]">{faq.question}</span>
                    {openFaq === i
                      ? <ChevronUp className="w-5 h-5 text-[#0284C7] flex-shrink-0" />
                      : <ChevronDown className="w-5 h-5 text-[#42525E] flex-shrink-0" />
                    }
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

        {/* CTA Banner */}
        <section className="py-16 bg-[#0B1F2E] text-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white mb-2">
                Ready to improve collections and reduce denials?
              </h2>
              <p className="text-slate-300 text-sm">Talk to a billing expert today. No setup fees or long-term lock-ins.</p>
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

export default CompanyPage;
