import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Button } from '@/components/ui/button';

const specialties = [
  {
    name: 'Urology',
    description: 'Patient-friendly procedural billing, cystoscopy modifiers, and device tracking.',
    image: '/urology-specialty.webp',
    link: '/specialties/urology',
  },
  {
    name: 'Cardiology',
    description: 'High-value cardiovascular claims with cath lab and diagnostic component expertise.',
    image: '/cardiology-specialty.webp',
    link: '/specialties/cardiology',
  },
  {
    name: 'Orthopedics',
    description: 'Surgical, global-period, and rehab billing that keeps episodes aligned.',
    image: '/orthopedics-specialty.webp',
    link: '/specialties/orthopedics',
  },
  {
    name: 'Behavioral Health',
    description: 'Telehealth, session-timed therapy, and mental health parity claim accuracy.',
    image: '/behavioral-health-specialty.webp',
    link: '/specialties/behavioral-health',
  },
  {
    name: 'Laboratory Billing',
    description: 'Panel, molecular diagnostic, and reference specimen billing optimized for every lab.',
    image: '/laboratory-billing-specialty.webp',
    link: '/specialties/laboratory-billing',
  },
  {
    name: 'Urgent Care',
    description: 'Fast, accurate coding and high-volume encounter submission for urgent care clinics.',
    image: 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?auto=compress&cs=tinysrgb&w=900',
    link: '/specialties/urgent-care',
  },
];

const features = [
  {
    title: 'Clear specialty workflows',
    description: 'We map each clinical specialty to its distinct CPT rules, payer edits, and modifier expectations.',
    image: '/specialty-workflows.webp',
  },
  {
    title: 'Visual claim intelligence',
    description: 'Structured A/R aging and denial reporting make claim bottlenecks straightforward to act on.',
    image: 'https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    title: 'Revenue optimization',
    description: 'Clean claim submission and persistent appeals accelerate cash flow across every payer.',
    image: 'https://images.pexels.com/photos/187041/pexels-photo-187041.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
];

export default function SpecialtiesPage() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0B1F2E]">
      <Header />

      <main>
        {/* Hero */}
        <section className="bg-[#FAF9F6] border-b border-[#E2E5E0] py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7">
                <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#0B1F2E] leading-[1.08]">
                  Specialty medical billing built for clinical complexity.
                </h1>
                <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#42525E]">
                  Generic billing teams miss specialty-specific modifiers and payer rules. TransMedex assigns certified coders dedicated exclusively to your clinical discipline.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Button asChild className="btn-primary-brand h-12 px-7">
                    <Link to="/contact">Get Free Quote <ArrowRight className="h-4 w-4" /></Link>
                  </Button>
                  <Button variant="outline" asChild className="btn-secondary-brand h-12 px-7">
                    <Link to="/pricing">Request Pricing</Link>
                  </Button>
                </div>
              </div>
              <div className="lg:col-span-5 overflow-hidden rounded-2xl border border-[#E2E5E0] bg-white shadow-sm">
                <img
                  src="https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?auto=format&fit=crop&w=1200&q=80"
                  alt="Medical specialties consultation"
                  className="h-[280px] sm:h-[340px] w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Specialties Grid */}
        <section className="bg-white py-16 sm:py-24 border-b border-[#E2E5E0]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between mb-12">
              <div className="max-w-xl">
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F2E]">
                  More than 40 specialties covered daily.
                </h2>
              </div>
              <p className="max-w-lg text-[#42525E] text-sm sm:text-base">
                Explore dedicated workflows, modifier compliance, and payer strategies tailored to your specialty.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {specialties.map((item) => (
                <Link
                  key={item.name}
                  to={item.link}
                  className="group editorial-card overflow-hidden flex flex-col"
                >
                  <div className="relative h-56 overflow-hidden bg-[#F1F3EF]">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F2E]/85 via-[#0B1F2E]/25 to-transparent" />
                    <div className="absolute bottom-4 left-5 text-white">
                      <h3 className="text-xl font-semibold">{item.name}</h3>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-grow justify-between">
                    <p className="text-sm leading-relaxed text-[#42525E]">{item.description}</p>
                    <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7]">
                      View specialty <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Dark Navy Feature Pillars */}
        <section className="bg-[#0B1F2E] py-16 sm:py-24 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
                How specialty pods protect practice revenue
              </h2>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {features.map((feature) => (
                <div key={feature.title} className="dark-card overflow-hidden flex flex-col">
                  <div className="h-48 overflow-hidden bg-[#132B3D]">
                    <img
                      src={feature.image}
                      alt={feature.title}
                      className="h-full w-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="p-6 flex-grow">
                    <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                    <p className="mt-3 text-slate-300 text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Extended Specialty Directory */}
        <section className="bg-[#FAF9F6] py-16 border-b border-[#E2E5E0]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0284C7]">
                Full Specialty Directory
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#0B1F2E]">
                Explore dedicated specialty billing pods
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {[
                { name: 'Pain Management', tag: 'Interventional', link: '/specialties/pain-management' },
                { name: 'Nephrology', tag: 'ESRD / Dialysis', link: '/specialties/nephrology' },
                { name: 'ASC Billing', tag: 'Surgery Centers', link: '/specialties/asc-billing' },
                { name: 'Neurology', tag: 'EEG / EMG / Botox', link: '/specialties/neurology' },
                { name: 'Oncology', tag: 'Infusion / J-Codes', link: '/specialties/oncology' },
                { name: 'Gastroenterology', tag: 'Endoscopy / GI', link: '/specialties/gastroenterology' },
                { name: 'Podiatry', tag: 'Wound & Q-Modifiers', link: '/specialties/podiatry' },
                { name: 'Dental Cross-Coding', tag: 'Oral & Sleep', link: '/specialties/dental' },
                { name: 'Pediatrics', tag: 'VFC & Well-Child', link: '/specialties/pediatrics' },
                { name: 'OB/GYN', tag: 'Global OB & LARC', link: '/specialties/obgyn' },
                { name: 'ABA Therapy', tag: 'Autism Services', link: '/specialties/aba-therapy' },
                { name: 'PME / Occupational', tag: 'Employer Health', link: '/specialties/pme' },
              ].map((sp) => (
                <Link
                  key={sp.link}
                  to={sp.link}
                  className="group rounded-xl border border-[#E2E5E0] bg-white p-5 hover:border-[#0284C7] transition-colors flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="font-semibold text-[#0B1F2E] group-hover:text-[#0284C7] transition-colors">{sp.name}</p>
                    <p className="text-xs text-[#42525E] mt-0.5">{sp.tag}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#0284C7] group-hover:translate-x-0.5 transition-all shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom Summary */}
        <section className="bg-[#FAF9F6] py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl bg-white border border-[#E2E5E0] p-8 sm:p-12 grid gap-10 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="font-display text-3xl font-semibold text-[#0B1F2E]">
                  Specialty billing that builds payer and provider confidence.
                </h2>
                <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#42525E]">
                  Every specialty pod combines domain-trained coders, payer-edit scrubbing, and dedicated account reporting.
                </p>
                <ul className="mt-7 space-y-3.5 text-[#0B1F2E]">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-[#059669] mt-0.5 shrink-0" />
                    <span className="text-sm sm:text-base">Tailored CPT, HCPCS, and ICD-10 coding for every clinical service.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-[#059669] mt-0.5 shrink-0" />
                    <span className="text-sm sm:text-base">Clear weekly A/R communication and revenue-focused denial appeals.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-[#059669] mt-0.5 shrink-0" />
                    <span className="text-sm sm:text-base">Direct integration inside your existing EHR without workflow disruption.</span>
                  </li>
                </ul>
              </div>
              <div className="overflow-hidden rounded-xl border border-[#E2E5E0]">
                <img
                  src="https://images.unsplash.com/photo-1550831107-1553da8c8464?auto=format&fit=crop&w=1200&q=80"
                  alt="Medical specialists team"
                  className="h-[320px] sm:h-[380px] w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
