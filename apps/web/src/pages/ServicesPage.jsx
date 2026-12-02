import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle,
  ShieldCheck,
  TrendingUp,
  ClipboardCheck,
  Zap,
  BarChart3,
  RefreshCw,
  FileText,
  Lock,
  Search,
  Settings,
  Phone,
} from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

const mainServices = [
  {
    id: 'medical-billing',
    title: 'Medical Billing Services',
    description: 'Complete patient billing operations covering check-in/out, claims, payment posting, and denials for healthcare providers.',
    icon: ClipboardCheck,
    link: '/services/medical-billing',
    features: ['Patient registration', 'Charge capture', 'Claim submission', 'Payment posting'],
  },
  {
    id: 'medical-coding',
    title: 'Medical Coding',
    description: 'Certified clinical coders translate encounters into accurate ICD-10 and CPT codes with super-bill audit review.',
    icon: ShieldCheck,
    link: '/services/medical-coding',
    features: ['ICD-10 coding', 'CPT coding', 'Super-bill generation', 'Compliance review'],
  },
  {
    id: 'rcm',
    title: 'Revenue Cycle Management (RCM)',
    description: 'Specialty-specific revenue cycle management led by a dedicated medical biller assigned to your practice.',
    icon: TrendingUp,
    link: '/services/rcm',
    features: ['Full cycle management', 'Denial management', 'A/R recovery', 'Monthly reporting'],
  },
  {
    id: 'clearinghouse',
    title: 'Clearinghouse Services',
    description: 'Secure electronic claim submission and real-time validation ensuring HIPAA compliance and faster turnaround.',
    icon: Zap,
    link: '/services/clearinghouse',
    features: ['Electronic submission', 'Claim scrubbing', 'HIPAA compliance', '24/7 monitoring'],
  },
  {
    id: 'medical-audit',
    title: 'Medical Audit Services',
    description: 'Comprehensive billing and coding audits to surface compliance gaps and recover underpaid or missed revenue.',
    icon: BarChart3,
    link: '/services/medical-audit',
    features: ['Chart audits', 'Compliance review', 'Risk assessment', 'Actionable findings'],
  },
  {
    id: 'denial-management',
    title: 'Denial Management',
    description: 'Root-cause analysis of claim rejections with structured payer appeals to maximize net reimbursement.',
    icon: RefreshCw,
    link: '/services/medical-audit',
    features: ['Denial analysis', 'Appeals management', 'Resubmission', 'Underpayment recovery'],
  },
  {
    id: 'laboratory-billing',
    title: 'Laboratory Billing Services',
    description: 'High-volume diagnostic, toxicology, molecular, and pathology billing with clean CPT/ICD-10 panel mapping.',
    icon: Search,
    link: '/services/laboratory-billing',
    features: ['Molecular & PCR', 'Pathology & Tox', 'CLIA compliance', 'Payer appeals'],
  },
];

const additionalServices = [
  {
    title: 'MIPS Consulting',
    description: 'Structured Merit-based Incentive Payment System (MIPS) quality reporting and scoring guidance.',
    icon: Settings,
    link: '/services/mips-consulting',
  },
  {
    title: 'Eligibility Verification',
    description: 'Real-time benefits verification before the visit to eliminate coverage-related rejections.',
    icon: Search,
    link: '/services/eligibility-verification',
  },
  {
    title: 'Patient Billing',
    description: 'Clear patient statement generation, portal billing, and transparent balance resolution.',
    icon: FileText,
    link: '/services/medical-billing',
  },
  {
    title: 'Compliance Support',
    description: 'Ongoing internal audits aligned with HIPAA, ISO 27001, and federal payer rules.',
    icon: Lock,
    link: '/services/medical-audit',
  },
];

const benefits = [
  { title: 'Increased Revenue', description: 'Up to 30% average revenue lift through cleaner submissions and active A/R follow-up.' },
  { title: 'Reduced Denials', description: 'Clean claim rates above 98.9% backed by pre-submission payer edit scrubbing.' },
  { title: 'Time Savings', description: 'Physicians and front-desk staff stay focused on patients while we handle billing.' },
  { title: 'Certified Compliance', description: 'HIPAA, ISO 27001, and AAPC-certified teams protecting every patient record.' },
  { title: 'Dedicated Support', description: 'Direct access to your assigned account manager and specialty billing pod.' },
  { title: 'Specialty Depth', description: 'Tailored workflows across 75+ clinical specialties and 40+ EHR platforms.' },
];

const processSteps = [
  { step: '01', title: 'Initial Consultation', description: 'We review your specialty mix, payer contracts, and current A/R bottlenecks.' },
  { step: '02', title: 'Customized Plan', description: 'We map a tailored billing workflow inside your existing EHR platform.' },
  { step: '03', title: 'Implementation', description: 'Smooth credentialing, rule setup, and onboarding with zero clinical downtime.' },
  { step: '04', title: 'Monitoring & Reporting', description: 'Daily claim scrubbing, active denial appeals, and transparent monthly KPI reviews.' },
];

function ServicesPage() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0B1F2E]">
      <Header />

      <main>
        {/* Executive Split Hero */}
        <section className="bg-[#0B1F2E] text-white py-14 lg:py-20 border-b border-white/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#132B3D] px-3.5 py-1 text-xs font-medium text-slate-200 mb-4">
                <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                <span>End-to-End Revenue Cycle Management · 40+ Specialties</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-[1.08]">
                Complete healthcare billing solutions for your practice.
              </h1>
              <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-300">
                From upfront eligibility verification and certified coding to clearinghouse scrubbing and A/R recovery, TransMedex helps practices collect faster with fewer denials.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/contact" className="btn-primary-brand h-12 px-7">
                  Schedule a Consultation <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/pricing" className="inline-flex items-center justify-center rounded-lg border border-white/25 px-7 h-12 text-sm sm:text-base font-semibold text-white hover:bg-white/10 transition-colors">
                  View Pricing Plans
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#132B3D] shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1666214280250-41f16ba24a26?auto=format&fit=crop&w=1200&q=80"
                  alt="Medical billing specialist working across dual clinical monitors"
                  className="w-full h-[250px] sm:h-[300px] object-cover"
                  loading="eager"
                  decoding="async"
                />
                <div className="grid grid-cols-3 divide-x divide-white/10 p-4 text-center bg-[#132B3D]">
                  <div>
                    <div className="font-mono text-xl font-semibold text-[#38BDF8] tabular-nums">98.9%</div>
                    <div className="text-[11px] text-slate-300 mt-0.5">Clean Claims</div>
                  </div>
                  <div>
                    <div className="font-mono text-xl font-semibold text-white tabular-nums">24 Days</div>
                    <div className="text-[11px] text-slate-300 mt-0.5">Avg A/R Cycle</div>
                  </div>
                  <div>
                    <div className="font-mono text-xl font-semibold text-[#10B981] tabular-nums">48 Hours</div>
                    <div className="text-[11px] text-slate-300 mt-0.5">Claim SLA</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Services */}
        <section className="bg-white py-16 sm:py-24 border-b border-[#E2E5E0]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F2E]">Core Services</h2>
              <p className="mt-3 text-base sm:text-lg text-[#42525E]">
                Focused billing, coding, and revenue cycle operations engineered for healthcare providers.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {mainServices.map((service) => {
                const IconComponent = service.icon;
                return (
                  <Link key={service.id} to={service.link} className="group editorial-card p-7 flex flex-col">
                    <div className="mb-5 h-11 w-11 rounded-lg bg-[#0284C7]/10 text-[#0284C7] flex items-center justify-center group-hover:bg-[#0284C7] group-hover:text-white transition-colors">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <h3 className="text-xl font-semibold text-[#0B1F2E] group-hover:text-[#0284C7] transition-colors mb-2.5">
                      {service.title}
                    </h3>
                    <p className="text-[#42525E] text-sm leading-relaxed mb-5 flex-grow">{service.description}</p>
                    <div className="grid grid-cols-2 gap-2 mb-6 pt-4 border-t border-[#E2E5E0]">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-[#42525E]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#0284C7] shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center gap-1.5 text-[#0284C7] font-semibold text-sm">
                      Learn more <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Additional Services */}
        <section className="bg-[#F1F3EF] py-16 sm:py-24 border-b border-[#E2E5E0]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F2E]">Additional Services</h2>
              <p className="mt-3 text-base sm:text-lg text-[#42525E]">
                Targeted support modules that integrate cleanly into your existing billing operations.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {additionalServices.map((service, idx) => {
                const IconComponent = service.icon;
                return (
                  <Link key={idx} to={service.link} className="group editorial-card p-6 flex flex-col">
                    <div className="mb-4 h-10 w-10 rounded-lg bg-[#FAF9F6] border border-[#E2E5E0] text-[#0284C7] flex items-center justify-center group-hover:bg-[#0284C7] group-hover:text-white transition-colors">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-[#0B1F2E] group-hover:text-[#0284C7] transition-colors mb-2">
                      {service.title}
                    </h3>
                    <p className="text-[#42525E] text-sm leading-relaxed">{service.description}</p>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="bg-white py-16 sm:py-24 border-b border-[#E2E5E0]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F2E]">Why Choose TransMedex</h2>
              <p className="mt-3 text-base sm:text-lg text-[#42525E]">
                Measurable revenue improvements backed by certified coding and disciplined follow-up.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {benefits.map((benefit, idx) => (
                <div key={idx} className="rounded-xl border border-[#E2E5E0] bg-[#FAF9F6] p-7">
                  <div className="flex items-start gap-3.5">
                    <CheckCircle className="h-5 w-5 text-[#059669] mt-0.5 shrink-0" />
                    <div>
                      <h3 className="text-lg font-semibold text-[#0B1F2E] mb-1.5">{benefit.title}</h3>
                      <p className="text-[#42525E] text-sm leading-relaxed">{benefit.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="bg-[#FAF9F6] py-16 sm:py-24 border-b border-[#E2E5E0]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F2E]">Our Onboarding Process</h2>
              <p className="mt-3 text-base sm:text-lg text-[#42525E]">
                A structured four-step transition designed to protect cash flow from day one.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((step) => (
                <div key={step.step} className="editorial-card p-6">
                  <span className="inline-block font-mono text-xs font-semibold text-[#0284C7] bg-[#0284C7]/10 px-2.5 py-1 rounded mb-4">
                    STEP {step.step}
                  </span>
                  <h3 className="text-lg font-semibold text-[#0B1F2E] mb-2">{step.title}</h3>
                  <p className="text-[#42525E] text-sm leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA (30% Structural Navy) */}
        <section className="bg-[#0B1F2E] py-16 sm:py-20 text-white">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white mb-4">
              Ready to streamline your revenue cycle?
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-slate-300 mb-8">
              Speak with our billing specialists for a complimentary practice audit and custom collection forecast.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/contact" className="btn-primary-brand">
                Contact Us <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="tel:+16097930400"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-transparent text-white font-semibold px-6 py-3 text-sm sm:text-base hover:bg-white/10 transition-colors tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#38BDF8]" />
                +1 (609) 793-0400
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default ServicesPage;
