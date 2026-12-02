import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight, Phone, Calculator, ChevronRight } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Button } from '@/components/ui/button';

function PricingPage() {
  const [monthlyCollections, setMonthlyCollections] = useState(85000);

  const estimate = useMemo(() => {
    let tier = 'TransMedex Classic';
    let rate = 0.0399;
    if (monthlyCollections >= 500000) {
      tier = 'TransMedex Enterprise';
      rate = 0.0225;
    } else if (monthlyCollections >= 100000) {
      tier = 'TransMedex Ultimate';
      rate = 0.0249;
    } else if (monthlyCollections >= 50000) {
      tier = 'TransMedex Pro';
      rate = 0.0299;
    }
    const monthlyFee = Math.round(monthlyCollections * rate);
    const projectedLift = Math.round(monthlyCollections * 0.15);
    return { tier, rateLabel: `${(rate * 100).toFixed(2)}%`, monthlyFee, projectedLift };
  }, [monthlyCollections]);
  const plans = [
    { name: 'TransMedex Enterprise', fee: '2.25% / mo', collections: '$500,000+', isPopular: false },
    { name: 'TransMedex Ultimate', fee: '2.49% / mo', collections: '$100,000 – $5,000,000', isPopular: false },
    { name: 'TransMedex Pro', fee: '2.99% / mo', collections: '$50,000 – $100,000', isPopular: true },
    { name: 'TransMedex Classic', fee: '3.99% / mo', collections: 'Up to $50,000', isPopular: false },
  ];

  const addOnFeatures = [
    {
      title: 'Paper Statements',
      subtitle: 'Printed & Mailed',
      description: 'Our team manages all patient billing—printing, packaging, mailing, and tracking statements on schedule.',
    },
    {
      title: 'Provider Credentialing',
      subtitle: 'Payer Enrollment',
      description: 'From NPI to CAQH to commercial and Medicaid payer enrollment, we keep every provider credential current.',
    },
    {
      title: 'Paper Claim Submission',
      subtitle: 'Same-Day Dispatch',
      description: 'End-to-end revenue cycle management covering eligibility verification, paper/electronic filing, and remittance.',
    },
    {
      title: 'Data Migration',
      subtitle: 'Completed in One Week',
      description: 'Switching to TransMedex? Charts, ledgers, and historical claim records migrate securely without downtime.',
    },
    {
      title: 'Certified Medical Coding',
      subtitle: 'ICD-10 & CPT',
      description: 'Certified specialty coders convert clinical documentation into clean, audit-ready claims.',
    },
    {
      title: 'Electronic Prescribing',
      subtitle: 'eRx Integration',
      description: 'Fast-track medication workflows directly inside your existing clinical process.',
    },
    {
      title: 'Prior Authorization & VOB',
      subtitle: 'Pre-Visit Verification',
      description: 'Coverage is verified and prior authorizations secured ahead of service dates to prevent rejections.',
    },
    {
      title: 'RX Manager',
      subtitle: 'Unified Medication View',
      description: 'Track prescriptions, refills, and patient medication history cleanly in one structured view.',
    },
  ];

  const sections = [
    {
      title: 'Core Services',
      features: [
        { name: 'Medical Billing', values: ['Yes', 'Yes', 'Yes', 'Yes'] },
        { name: 'Claim Resolution', values: ['Yes', 'Yes', 'Yes', 'Yes'] },
        { name: 'Revenue Cycle Management', values: ['Yes', 'Yes', 'Yes', 'Yes'] },
        { name: 'Medical Billing Software', values: ['Yes', 'Yes', 'Yes', 'Yes'] },
      ],
    },
    {
      title: 'Medical Billing',
      features: [
        { name: 'Full-Service Medical Billing', values: [true, true, true, true] },
        { name: 'UVN Fee Waiver', values: [true, true, true, true] },
        { name: 'Technical Support', values: [true, true, true, true] },
      ],
    },
    {
      title: 'Claim Resolution',
      features: [
        { name: 'Electronic Claim Submission', values: [true, true, true, true] },
        { name: 'Claim Follow-up', values: [true, true, true, true] },
        { name: 'Denial Management', values: [true, true, true, true] },
        { name: 'Rejection Handling', values: [true, true, true, true] },
        { name: 'Appeals Management', values: [true, true, true, true] },
      ],
    },
    {
      title: 'Revenue Cycle Management',
      features: [
        { name: 'Dedicated Account Manager', values: [true, true, true, true] },
        { name: 'Weekly RCM Meetings', values: [true, true, true, true] },
        { name: 'Performance Reports', values: [true, true, true, true] },
        { name: 'Real-Time Analytics', values: [true, true, true, true] },
      ],
    },
    {
      title: 'Software Tools',
      features: [
        { name: 'EMR Software', values: [true, true, true, true] },
        { name: 'Practice Management Software', values: [true, true, true, true] },
        { name: 'Clearinghouse Software', values: [true, true, true, true] },
      ],
    },
    {
      title: 'Automation Built-In',
      features: [
        { name: 'Real-Time Eligibility Checks', values: [true, true, true, true] },
        { name: 'Automated Insurance Verification', values: [true, true, true, true] },
        { name: 'Document Management', values: [true, true, true, true] },
        { name: 'Lab and Pharmacy Integrations', values: [true, true, true, true] },
      ],
    },
    {
      title: 'Patient Engagement Suite',
      features: [
        { name: 'Patient Help Desk', values: [true, true, true, true] },
        { name: 'Patient Portal', values: [true, true, true, true] },
        { name: 'Tele-Health Support', values: [true, true, true, true] },
        { name: 'Electronic Statements', values: [true, true, true, true] },
        { name: 'Automated Appointment Re-Scheduler', values: [true, true, true, true] },
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#0B1F2E]">
      <Header />

      <main className="flex-grow">
        {/* Executive Navy Hero + Interactive ROI Estimator */}
        <section className="bg-[#0B1F2E] text-white py-14 lg:py-20 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-xs font-medium text-slate-300">
                <Link to="/" className="hover:text-white transition-colors">Home</Link>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-white font-semibold">Pricing</span>
              </nav>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#132B3D] px-3.5 py-1 text-xs font-medium text-slate-200 mb-4">
                <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                <span>Zero Setup Fees · No Long-Term Lock-In</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.08] text-white">
                Transparent pricing that scales with your practice.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
                Pay a straightforward percentage of monthly net collections—we only earn more when your practice collects more.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button asChild className="btn-primary-brand h-12 px-7">
                  <Link to="/contact">
                    Request Custom Quote <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
                <a href="tel:+16097930400" className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-6 h-12 text-sm font-semibold text-white hover:bg-white/10 transition-colors tabular-nums">
                  <Phone className="w-4 h-4 text-[#38BDF8]" /> +1 (609) 793-0400
                </a>
              </div>
            </div>

            {/* Interactive Estimator Card */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-white/15 bg-[#132B3D] p-6 sm:p-8 shadow-2xl">
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div className="flex items-center gap-2 font-mono text-xs text-[#38BDF8] font-semibold">
                    <Calculator className="w-4 h-4" />
                    <span>COLLECTION &amp; FEE ESTIMATOR</span>
                  </div>
                  <span className="rounded-full bg-[#0284C7]/20 px-3 py-0.5 text-xs font-semibold text-[#38BDF8]">
                    {estimate.tier}
                  </span>
                </div>

                <div className="mt-6">
                  <div className="flex items-baseline justify-between mb-2">
                    <label htmlFor="collections-slider" className="text-sm text-slate-300">
                      Estimated Monthly Collections
                    </label>
                    <span className="font-display text-2xl font-semibold text-white tabular-nums">
                      ${monthlyCollections.toLocaleString()}
                    </span>
                  </div>
                  <input
                    id="collections-slider"
                    type="range"
                    min={20000}
                    max={650000}
                    step={5000}
                    value={monthlyCollections}
                    onChange={(e) => setMonthlyCollections(Number(e.target.value))}
                    className="w-full accent-[#38BDF8] cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1 tabular-nums">
                    <span>$20k</span>
                    <span>$100k</span>
                    <span>$350k</span>
                    <span>$650k+</span>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-3 pt-5 border-t border-white/10">
                  <div className="rounded-xl bg-[#0B1F2E]/80 p-3.5 border border-white/10">
                    <p className="text-[11px] text-slate-400">Tier Rate</p>
                    <p className="mt-1 font-mono text-lg font-semibold text-[#38BDF8] tabular-nums">{estimate.rateLabel}</p>
                  </div>
                  <div className="rounded-xl bg-[#0B1F2E]/80 p-3.5 border border-white/10">
                    <p className="text-[11px] text-slate-400">Est. Monthly Fee</p>
                    <p className="mt-1 font-mono text-lg font-semibold text-white tabular-nums">${estimate.monthlyFee.toLocaleString()}</p>
                  </div>
                  <div className="rounded-xl bg-[#0B1F2E]/80 p-3.5 border border-white/10">
                    <p className="text-[11px] text-slate-400">Est. +15% Lift</p>
                    <p className="mt-1 font-mono text-lg font-semibold text-[#10B981] tabular-nums">+${estimate.projectedLift.toLocaleString()}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Plan Comparison Matrix */}
        <section className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8 border-b border-[#E2E5E0]">
          <div className="mx-auto max-w-6xl w-full">
            {/* Mobile View */}
            <div className="block lg:hidden space-y-6">
              {plans.map((plan, pIdx) => (
                <div
                  key={pIdx}
                  className={`bg-white rounded-xl border p-6 relative ${
                    plan.isPopular ? 'border-[#0284C7] ring-1 ring-[#0284C7] shadow-md' : 'border-[#E2E5E0]'
                  }`}
                >
                  {plan.isPopular && (
                    <span className="inline-block bg-[#0284C7] text-white text-xs font-semibold px-3 py-1 rounded-md mb-3">
                      Most Popular
                    </span>
                  )}
                  <div className="border-b border-[#E2E5E0] pb-5 mb-5">
                    <h3 className="text-lg font-semibold text-[#0B1F2E]">{plan.name}</h3>
                    <p className="font-mono text-2xl font-semibold text-[#0284C7] mt-2 tabular-nums">{plan.fee}</p>
                    <p className="text-xs text-[#42525E] mt-2">Monthly Collections: <strong className="text-[#0B1F2E]">{plan.collections}</strong></p>
                  </div>

                  <div className="space-y-5">
                    {sections.map((section, sIdx) => (
                      <div key={sIdx}>
                        <h4 className="font-semibold text-[#0B1F2E] mb-2.5 bg-[#F1F3EF] px-3 py-1.5 rounded-md text-xs uppercase tracking-wider">
                          {section.title}
                        </h4>
                        <ul className="space-y-2.5 px-1">
                          {section.features.map((feature, fIdx) => {
                            const val = feature.values[pIdx];
                            const included = val === true || val === 'Yes';
                            return (
                              <li key={fIdx} className="flex items-start gap-2.5 text-sm text-[#42525E]">
                                {included ? (
                                  <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" strokeWidth={2.5} />
                                ) : (
                                  <span className="w-4 text-center text-slate-300 shrink-0">—</span>
                                )}
                                <span className={included ? 'text-[#0B1F2E]' : 'text-slate-400'}>{feature.name}</span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Comparison Matrix */}
            <div className="hidden lg:block bg-white rounded-2xl border border-[#E2E5E0] shadow-sm overflow-hidden">
              <div className="p-8 xl:p-10">
                <div className="grid grid-cols-5 gap-4 pb-6 border-b border-[#E2E5E0]">
                  <div className="col-span-1 pr-4 flex items-center">
                    <div className="bg-[#FAF9F6] rounded-xl border border-[#E2E5E0] p-4 w-full">
                      <p className="text-xs text-[#42525E] font-medium leading-relaxed">
                        Plans scale automatically based on monthly practice collections volume.
                      </p>
                    </div>
                  </div>

                  {plans.map((plan, idx) => (
                    <div
                      key={idx}
                      className={`col-span-1 text-center flex flex-col items-center justify-end p-5 rounded-xl relative ${
                        plan.isPopular ? 'bg-[#0B1F2E] text-white shadow-md' : 'bg-[#FAF9F6] border border-[#E2E5E0]'
                      }`}
                    >
                      {plan.isPopular && (
                        <span className="mb-2 bg-[#0284C7] text-white text-[11px] font-semibold px-2.5 py-0.5 rounded">
                          Most Popular
                        </span>
                      )}
                      <h3 className={`text-sm font-semibold ${plan.isPopular ? 'text-white' : 'text-[#0B1F2E]'}`}>
                        {plan.name}
                      </h3>
                      <p className={`font-mono text-xl font-semibold mt-2 tabular-nums ${plan.isPopular ? 'text-[#38BDF8]' : 'text-[#0284C7]'}`}>
                        {plan.fee}
                      </p>
                      <div className={`mt-4 pt-3 border-t w-full ${plan.isPopular ? 'border-white/15' : 'border-[#E2E5E0]'}`}>
                        <p className={`text-[11px] uppercase tracking-wider ${plan.isPopular ? 'text-slate-300' : 'text-[#42525E]'}`}>
                          Collections
                        </p>
                        <p className={`text-xs font-semibold mt-1 tabular-nums ${plan.isPopular ? 'text-white' : 'text-[#0B1F2E]'}`}>
                          {plan.collections}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 space-y-8">
                  {sections.map((section, sIdx) => (
                    <div key={sIdx}>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[#0B1F2E] mb-3 px-4 bg-[#F1F3EF] py-2 rounded-lg">
                        {section.title}
                      </h4>
                      <div className="divide-y divide-[#E2E5E0]/60">
                        {section.features.map((feature, fIdx) => (
                          <div key={fIdx} className="grid grid-cols-5 items-center px-4 py-3 hover:bg-[#FAF9F6] transition-colors">
                            <div className="col-span-1 text-sm font-medium text-[#0B1F2E]">{feature.name}</div>
                            {feature.values.map((val, vIdx) => (
                              <div key={vIdx} className="col-span-1 text-center flex justify-center">
                                {typeof val === 'string' ? (
                                  <span className="text-sm font-semibold text-[#0B1F2E]">{val}</span>
                                ) : val ? (
                                  <Check className={`w-5 h-5 ${vIdx === 2 ? 'text-[#0284C7]' : 'text-[#059669]'}`} strokeWidth={2.5} />
                                ) : (
                                  <span className="text-slate-300">—</span>
                                )}
                              </div>
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Add-On Features (30% Navy) */}
        <section className="bg-[#0B1F2E] py-16 sm:py-24 px-4 text-white">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-2xl mb-12">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white mb-4">
                Modular add-ons built for clinical workflows
              </h2>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                Add only the operational modules your clinic needs—from credentialing and paper statements to prior authorizations.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {addOnFeatures.map((feature, idx) => (
                <div key={idx} className="dark-card p-6">
                  <h3 className="text-white font-semibold text-base mb-1">{feature.title}</h3>
                  <p className="text-[#38BDF8] text-xs font-medium mb-3">{feature.subtitle}</p>
                  <p className="text-slate-300 text-sm leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonial */}
        <section className="py-16 sm:py-24 px-4 bg-white border-b border-[#E2E5E0]">
          <div className="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-5">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F2E] leading-tight">
                Why healthcare providers stay with TransMedex
              </h2>
            </div>
            <div className="md:col-span-7 bg-[#FAF9F6] p-7 sm:p-9 rounded-2xl border border-[#E2E5E0]">
              <p className="text-[#0B1F2E] text-base sm:text-lg leading-relaxed mb-6">
                "TransMedex truly transformed our billing operations. Their coding and follow-up team cut claim denials significantly, accelerated cash flow, and gave our physicians back hours every week."
              </p>
              <div className="border-t border-[#E2E5E0] pt-4">
                <h4 className="font-semibold text-[#0B1F2E] text-base">Dr. Sarah Mitchell</h4>
                <p className="text-sm text-[#42525E] mt-0.5">Family Medicine Physician</p>
              </div>
            </div>
          </div>
        </section>

        {/* Custom Plan Consultation CTA */}
        <section className="py-16 sm:py-24 px-4 bg-[#FAF9F6] text-center">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F2E] mb-4">
              Request a custom quote for your practice
            </h2>
            <p className="text-[#42525E] text-base sm:text-lg mb-8 leading-relaxed">
              Share your monthly claim volume and EHR platform for a tailored rate proposal and complimentary A/R audit.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button asChild className="btn-primary-brand h-12 px-8">
                <Link to="/contact">
                  Request Custom Quote <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <a
                href="tel:+16097930400"
                className="btn-secondary-brand h-12 px-8 tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#0284C7]" />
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

export default PricingPage;
