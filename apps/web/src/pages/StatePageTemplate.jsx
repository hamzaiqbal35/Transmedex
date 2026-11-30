import React from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle, AlertCircle, ShieldCheck, Users, FileText,
  CheckSquare, Activity, Shield, TrendingUp, ArrowRight,
  Phone, Clock, Award, Star, Zap, HeartHandshake
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

function StatePageTemplate({ stateName, cities, challenges, heroImage, locationType = 'Cities' }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#0B1F2E] overflow-x-clip">
      <Header />

      <main className="flex-grow">
        {/* Hero */}
        <section className="relative py-16 lg:py-24 bg-[#0B1F2E] text-white overflow-hidden">
          <div
            className="absolute inset-0 z-0 bg-cover bg-center opacity-25"
            style={{ backgroundImage: `url('${heroImage || 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1600&q=80'}')` }}
          />
          <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#0B1F2E] via-[#0B1F2E]/95 to-[#0B1F2E]/80" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 xl:gap-14 items-center">
              <div className="xl:col-span-7">
                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl xl:text-[3.25rem] font-semibold leading-[1.08] mb-5 text-white">
                  Expert Medical Billing Services in{' '}
                  <span className="text-[#38BDF8]">{stateName}</span>
                </h1>

                <p className="text-base sm:text-lg text-slate-300 mb-7 max-w-xl leading-relaxed">
                  TransMedex's AAPC-certified coders maximize revenue cycle performance across all specialties in {stateName}—maintaining full compliance with state payer regulations and balance-billing rules.
                </p>

                <ul className="space-y-3 mb-8">
                  {[
                    `Compliant with ${stateName} balance-billing & No Surprises Act rules`,
                    'Multi-layer claim scrubbing with 98.9% clean claim accuracy',
                    'Claims filed to Medicare, Medicaid & commercial payers',
                    'Specialty-specific coding across 40+ clinical disciplines',
                    'Provider credentialing & commercial payer contracting support',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-200 text-sm sm:text-[15px]">
                      <CheckCircle className="w-5 h-5 text-[#38BDF8] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2.5">
                  {[
                    { icon: <ShieldCheck className="w-4 h-4 text-[#38BDF8]" />, label: 'ISO 27001 Certified' },
                    { icon: <Shield className="w-4 h-4 text-[#38BDF8]" />, label: 'HIPAA Compliant' },
                    { icon: <Award className="w-4 h-4 text-[#38BDF8]" />, label: 'AAPC Certified' },
                  ].map((b, i) => (
                    <div key={i} className="flex items-center gap-2 bg-[#132B3D] border border-white/15 rounded-lg px-3.5 py-2">
                      {b.icon}
                      <span className="text-xs sm:text-sm font-semibold">{b.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right CTA Card */}
              <div className="xl:col-span-5">
                <div className="bg-[#132B3D] border border-white/15 rounded-2xl p-6 sm:p-8 shadow-xl">
                  <div className="flex items-center gap-3.5 mb-5">
                    <div className="w-11 h-11 rounded-lg bg-[#0284C7] flex items-center justify-center shrink-0">
                      <HeartHandshake className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-[#38BDF8] font-semibold">Free Practice Audit</p>
                      <h3 className="text-lg sm:text-xl font-semibold text-white">Start Your {stateName} Consultation</h3>
                    </div>
                  </div>

                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    Connect with our billing specialists serving <strong className="text-white">{stateName}</strong> for a complimentary A/R review and rate quote.
                  </p>

                  <div className="grid grid-cols-2 gap-2.5 mb-6">
                    {[
                      { icon: <Clock className="w-4 h-4" />, label: 'Response in 24 hrs' },
                      { icon: <Zap className="w-4 h-4" />, label: '48-hr onboarding' },
                      { icon: <Star className="w-4 h-4" />, label: '99% retention' },
                      { icon: <TrendingUp className="w-4 h-4" />, label: 'Revenue +10–30%' },
                    ].map((w, i) => (
                      <div key={i} className="flex items-center gap-2 bg-[#0B1F2E]/80 border border-white/10 rounded-lg px-3 py-2.5">
                        <span className="text-[#38BDF8] shrink-0">{w.icon}</span>
                        <span className="text-xs font-medium text-slate-200">{w.label}</span>
                      </div>
                    ))}
                  </div>

                  <Button asChild size="lg" className="w-full btn-primary-brand h-12 mb-3">
                    <Link to="/contact">
                      Get a Free Consultation <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>

                  <a
                    href="tel:+16097930400"
                    className="flex items-center justify-center gap-2 w-full h-11 rounded-lg border border-white/25 text-white font-semibold text-sm hover:bg-white/10 transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#38BDF8]" />
                    Call +1 (609) 793-0400
                  </a>

                  <p className="text-center text-xs text-slate-400 mt-4">No credit card required · 100% confidential</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Key Metrics Strip */}
        <section className="bg-white border-b border-[#E2E5E0] py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 text-center">
              {[
                { icon: Users, label: '500+ Physicians', sub: 'Active Nationwide' },
                { icon: Activity, label: '40+ Specialties', sub: 'Dedicated Coding' },
                { icon: CheckSquare, label: '150+ Specialists', sub: 'AAPC Certified' },
                { icon: FileText, label: 'End-to-End', sub: 'RCM Solutions' },
                { icon: TrendingUp, label: '98.9% Clean', sub: 'First-Pass Rate' },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className={`flex flex-col items-center ${i === 4 ? 'col-span-2 sm:col-span-1' : ''}`}>
                    <div className="w-10 h-10 rounded-lg bg-[#0284C7]/10 text-[#0284C7] flex items-center justify-center mb-2.5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <p className="font-semibold text-sm text-[#0B1F2E]">{item.label}</p>
                    <p className="text-xs text-[#42525E]">{item.sub}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Success in Numbers */}
        <section className="py-14 sm:py-16 bg-[#FAF9F6] border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-3xl font-semibold mb-10 text-[#0B1F2E]">Measured RCM Performance</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { val: '$500M+', label: 'Value of claims processed' },
                { val: '24', label: 'Average A/R days' },
                { val: '48 Hrs', label: 'Claim submission turnaround' },
                { val: '99%', label: 'Client retention' },
                { val: '2.7M', label: 'Claims processed' },
                { val: '98%', label: 'First-pass clean claims' },
                { val: '5–10%', label: 'Revenue lift baseline' },
                { val: '30%', label: 'Reduction in aged A/R' },
              ].map((s, i) => (
                <div key={i} className="bg-white rounded-xl border border-[#E2E5E0] p-5">
                  <p className="font-display text-3xl font-semibold text-[#0284C7] mb-1 tabular-nums">{s.val}</p>
                  <p className="text-xs sm:text-sm font-medium text-[#42525E]">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why TransMedex in State */}
        <section className="py-16 sm:py-20 bg-white border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F2E] mb-3">
                Why TransMedex fits {stateName} medical practices
              </h2>
              <p className="text-[#42525E] text-base leading-relaxed">
                Every state carries distinct Medicaid rules, payer fee schedules, and regulatory expectations. Our teams operate fluently inside {stateName}'s reimbursement landscape.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: ShieldCheck,
                  title: `${stateName}-Specific Compliance`,
                  desc: `We monitor ${stateName} Medicaid, commercial payer bulletins, and statutory prompt-pay requirements to keep claims clean.`,
                },
                {
                  icon: Zap,
                  title: 'Multi-Layer Claim Scrubbing',
                  desc: 'Every encounter is verified against payer edits before submission, sustaining a 98.9% clean claim acceptance rate.',
                },
                {
                  icon: Clock,
                  title: '48-Hour Turnaround',
                  desc: 'Charge capture through electronic filing completes within 48 hours—shortening A/R days and stabilizing cash flow.',
                },
                {
                  icon: Users,
                  title: 'Dedicated Billing Pod',
                  desc: `Work with a named account manager and specialty team familiar with your ${stateName} payer contracts.`,
                },
                {
                  icon: TrendingUp,
                  title: 'Denial Management & Appeals',
                  desc: 'Root-cause denial analytics and structured payer appeals recover underpaid and rejected revenue.',
                },
                {
                  icon: Award,
                  title: 'AAPC-Certified Coders',
                  desc: 'Certified ICD-10, CPT, and HCPCS coding specialists assigned strictly by clinical specialty.',
                },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="editorial-card p-6">
                    <div className="w-11 h-11 rounded-lg bg-[#0284C7]/10 text-[#0284C7] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-[#0B1F2E] mb-2">{item.title}</h3>
                    <p className="text-[#42525E] text-sm leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Challenges Section */}
        <section className="py-16 sm:py-20 bg-[#F1F3EF] border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <h2 className="font-display text-3xl font-semibold text-[#0B1F2E] mb-3">
                Common medical billing challenges in {stateName}
              </h2>
              <p className="text-[#42525E] text-base">
                Operational bottlenecks and regional payer complexity routinely erode net collections for practices across {stateName}.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {challenges.map((c, i) => (
                <div key={i} className="editorial-card p-6 sm:p-7">
                  <div className="w-10 h-10 rounded-lg bg-[#0B1F2E]/5 text-[#0284C7] flex items-center justify-center mb-4">
                    {i % 4 === 0 && <AlertCircle className="w-5 h-5" />}
                    {i % 4 === 1 && <FileText className="w-5 h-5" />}
                    {i % 4 === 2 && <Shield className="w-5 h-5" />}
                    {i % 4 === 3 && <Activity className="w-5 h-5" />}
                  </div>
                  <h3 className="text-lg font-semibold text-[#0B1F2E] mb-2">{c.title}</h3>
                  <p className="text-[#42525E] text-sm sm:text-base leading-relaxed">{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How TransMedex Helps (30% Navy) */}
        <section className="py-16 sm:py-20 bg-[#0B1F2E] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 items-end mb-12">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight">
                How TransMedex streamlines billing for {stateName} providers
              </h2>
              <p className="text-slate-300 text-base leading-relaxed">
                Structured end-to-end workflows resolve eligibility gaps, coding errors, and slow payer follow-up across your entire clinic.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: ShieldCheck, title: 'Prior Authorization Management', desc: 'Secures payer approvals ahead of scheduled procedures and diagnostic services.' },
                { icon: FileText, title: 'Accurate Medical Coding', desc: 'Assigns compliant ICD-10, CPT, and HCPCS codes verified by specialty coders.' },
                { icon: CheckCircle, title: 'Charge Entry & Validation', desc: 'Reconciles daily encounters and validates every claim before clearinghouse filing.' },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="dark-card p-6 sm:p-7">
                    <div className="w-11 h-11 rounded-lg bg-[#0284C7]/20 text-[#38BDF8] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                    <p className="text-slate-300 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Cities / Counties */}
        <section className="py-16 sm:py-20 bg-white border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <h2 className="font-display text-3xl font-semibold text-[#0B1F2E] mb-3">
                {locationType} served across {stateName}
              </h2>
              <p className="text-[#42525E] text-base">
                Supporting independent clinics, specialty groups, and hospital systems across urban and rural regions of {stateName}.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-8">
              {cities.map((city, i) => (
                <div key={i} className="editorial-card overflow-hidden group">
                  <div className="relative overflow-hidden h-44 bg-[#F1F3EF]">
                    <img
                      src={city.image}
                      alt={`${city.name}, ${stateName}`}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F2E]/80 to-transparent" />
                    <h3 className="absolute bottom-3.5 left-4 font-semibold text-base text-white">
                      {city.name}, {stateName}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/contact" className="font-semibold text-[#0284C7] hover:text-[#0369A1] inline-flex items-center gap-1.5 text-sm">
              Check coverage for your {stateName} location <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-16 sm:py-20 bg-[#0B1F2E] text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white mb-4">
              Ready to strengthen collections in {stateName}?
            </h2>
            <p className="text-slate-300 text-base sm:text-lg mb-8 max-w-2xl mx-auto">
              Partner with TransMedex for clean claim submission, active A/R recovery, and transparent monthly reporting.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button asChild size="lg" className="btn-primary-brand h-12 px-8">
                <Link to="/contact">
                  Schedule a Free Consultation <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <a
                href="tel:+16097930400"
                className="flex items-center justify-center gap-2 h-12 px-8 rounded-lg border border-white/25 text-white font-semibold text-sm sm:text-base hover:bg-white/10 transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#38BDF8]" />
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

export default StatePageTemplate;
