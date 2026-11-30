import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, ChevronRight, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

function MedicalBillingCodingPage() {
  const codingCapabilities = [
    {
      title: 'CPT & ICD-10 Accuracy',
      description: 'Certified coders validate every procedure and diagnosis code before claim submission.',
    },
    {
      title: 'Claim Scrub & Edit Review',
      description: 'Automated and manual checks prevent rejections and payer denials.',
    },
    {
      title: 'Clinical Documentation Support',
      description: 'Improve charting quality to support medical necessity and coding decisions.',
    },
    {
      title: 'Payer Rule Compliance',
      description: 'Stay aligned with payer-specific coding guidelines and policy updates.',
    },
  ];

  const metrics = [
    { label: 'Coding accuracy', value: '99.2%' },
    { label: 'Denial reduction', value: '28%' },
    { label: 'Faster claim cycle', value: '2 days' },
    { label: 'Provider support', value: '24/7' },
  ];

  const workflowSteps = [
    { step: '01', title: 'Review documentation', detail: 'Validate clinical notes before coding.' },
    { step: '02', title: 'Assign codes', detail: 'Apply CPT, ICD, and HCPCS for each encounter.' },
    { step: '03', title: 'Scrub claims', detail: 'Detect and correct issues before submission.' },
    { step: '04', title: 'Submit & monitor', detail: 'Monitor claims and update providers as needed.' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#0B1F2E]">
      <Header />

      <main className="flex-grow">
        {/* Hero (30% Navy Anchor) */}
        <section className="relative bg-[#0B1F2E] text-white py-16 lg:py-24 overflow-hidden">
          <div
            className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-20"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0B1F2E] via-[#0B1F2E]/95 to-[#0B1F2E]/85"
            aria-hidden="true"
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex items-center gap-1.5 text-xs font-medium text-slate-300"
            >
              <Link to="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <Link to="/services" className="hover:text-white transition-colors">
                Services
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-white">Medical Billing &amp; Coding</span>
            </nav>

            <div className="max-w-3xl">
              <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-[1.1] text-white mb-6">
                Accurate coding, clean claims, and faster reimbursements
              </h1>
              <p className="text-lg sm:text-xl leading-relaxed text-slate-200 mb-8">
                Our certified coders and billing specialists work together to ensure claims are coded correctly and submitted with the documentation payers demand.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button asChild className="btn-primary-brand h-12 px-7">
                  <Link to="/contact">
                    Contact Us
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="rounded-lg border border-white/25 bg-transparent px-7 h-12 text-sm sm:text-base font-semibold text-white hover:bg-white/10 hover:text-white"
                >
                  <Link to="/services">Explore our services</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Capabilities & Metrics Split (60% Off-white Canvas) */}
        <section className="py-16 lg:py-24 bg-[#FAF9F6]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-12 items-start">
              <div className="lg:col-span-8 space-y-8">
                <div className="editorial-card p-8 lg:p-10">
                  <h2 className="font-display text-3xl font-semibold text-[#0B1F2E] mb-4">
                    Complete medical billing and coding support
                  </h2>
                  <p className="text-[#42525E] leading-relaxed mb-8">
                    From CPT and ICD-10 coding to claim submission, our team closes the gap between clinical documentation and payer requirements with precision and speed.
                  </p>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {codingCapabilities.map((item) => (
                      <div key={item.title} className="rounded-xl border border-[#E2E5E0] bg-[#FAF9F6] p-5">
                        <h3 className="font-semibold text-[#0B1F2E] mb-2">{item.title}</h3>
                        <p className="text-sm text-[#42525E] leading-relaxed">{item.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-[#0B1F2E] rounded-xl p-8 lg:p-10 text-white">
                  <div className="grid gap-6 grid-cols-2 sm:grid-cols-4">
                    {metrics.map((metric) => (
                      <div key={metric.label}>
                        <p className="font-mono text-3xl sm:text-4xl font-semibold tabular-nums text-[#38BDF8]">
                          {metric.value}
                        </p>
                        <p className="mt-2 text-sm text-slate-300">{metric.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <aside className="lg:col-span-4 editorial-card p-8 space-y-6">
                <div className="inline-flex items-center gap-2.5 text-[#059669] bg-[#059669]/10 px-3.5 py-2 rounded-lg">
                  <CheckCircle2 className="h-5 w-5" />
                  <span className="font-semibold text-sm">Clinical coding excellence</span>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-[#0B1F2E] mb-3">
                    Billing &amp; coding workflows engineered for healthcare practices
                  </h3>
                  <p className="text-sm text-[#42525E] leading-relaxed">
                    Our team supports physician practices, clinics, and specialty providers with the documentation guidance and payer-ready claims they need to get paid fast.
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-[#E2E5E0]">
                  {[
                    { title: 'Documentation alignment', detail: 'Capture the right clinical details to support each code.' },
                    { title: 'CPT/ICD audits', detail: 'Regular audits to reduce risk and optimize coding accuracy.' },
                    { title: 'Claims compliance', detail: 'Adhere to payer requirements for each specialty and service line.' },
                  ].map((item) => (
                    <div key={item.title} className="space-y-1">
                      <h4 className="font-semibold text-sm text-[#0B1F2E]">{item.title}</h4>
                      <p className="text-sm text-[#42525E]">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Process Overview (Warm Stone Band) */}
        <section className="py-16 lg:py-24 bg-[#F1F3EF] border-y border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12 items-start">
              <div className="lg:col-span-7 space-y-6">
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F2E]">
                  A coding and billing workflow that closes the loop
                </h2>
                <p className="text-[#42525E] leading-relaxed">
                  We combine expert coding, payer-specific edits, and clean claim submission with practice-level documentation support, so your team can reduce denials and increase net collections.
                </p>

                <div className="grid gap-4 sm:grid-cols-2">
                  {workflowSteps.map((item) => (
                    <div key={item.step} className="editorial-card p-6">
                      <div className="font-mono text-xs font-semibold tabular-nums text-[#0284C7] bg-[#0284C7]/10 inline-block px-2.5 py-1 rounded-md mb-3">
                        Step {item.step}
                      </div>
                      <h3 className="font-semibold text-[#0B1F2E] mb-1.5">{item.title}</h3>
                      <p className="text-sm text-[#42525E]">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 editorial-card p-8 lg:p-10">
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F2E] mb-3">
                  Fast coding audits for cleaner claims
                </h3>
                <p className="text-sm text-[#42525E] leading-relaxed mb-6">
                  Request a detailed review of your current coding accuracy and let our experts identify the highest-impact improvements to reduce denials and boost revenue.
                </p>

                <ul className="space-y-3.5 mb-8">
                  {[
                    'AAPC & AHIMA certified coders',
                    'ICD-10, CPT, and HCPCS mastery',
                    'Regular documentation reviews',
                    'Specialty-specific coding rules applied',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm font-medium text-[#0B1F2E]">
                      <CheckCircle2 className="w-5 h-5 text-[#059669] flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button asChild className="btn-primary-brand h-11 px-6">
                    <Link to="/contact">
                      Request coding review
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="btn-secondary-brand h-11 px-6">
                    <a href="tel:+16097930400">
                      <Phone className="w-4 h-4 mr-2" />
                      Call now
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="py-16 bg-[#0B1F2E] text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-white mb-4">
              Ready for cleaner coding and fewer denials?
            </h2>
            <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
              Connect with our AAPC-certified coding team for a tailored review of your documentation and claim workflows.
            </p>
            <Button asChild className="btn-primary-brand h-12 px-8">
              <Link to="/contact">
                Schedule a Consultation
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default MedicalBillingCodingPage;
