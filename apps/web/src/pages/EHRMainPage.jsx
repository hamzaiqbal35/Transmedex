import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Button } from '@/components/ui/button';
import {
  ShieldCheck, FileSearch, Cpu, Users, Award,
  MonitorCheck, DollarSign, ClipboardList, Key,
  Settings, Rocket, TrendingUp, ArrowRight, Search, CheckCircle2, Phone
} from 'lucide-react';

const featuredPlatforms = [
  {
    code: 'EP',
    name: 'Epic',
    category: 'Enterprise & Hospital',
    path: '/emr/epic',
    summary: 'Resolute workqueue optimization, charge capture alignment, and complex hospital-based appeals.',
  },
  {
    code: 'AT',
    name: 'athenahealth',
    category: 'Cloud Ambulatory',
    path: '/emr/athenahealth',
    summary: 'Hold-bucket resolution, payer rules engine tuning inside athenaCollector, and weekly scorecards.',
  },
  {
    code: 'AD',
    name: 'AdvancedMD',
    category: 'Practice Management',
    path: '/emr/advancedmd',
    summary: 'ClaimInspector edit tuning, daily charge reconciliation, and structured patient A/R recovery.',
  },
  {
    code: 'IC',
    name: 'ICANotes',
    category: 'Behavioral Health',
    path: '/emr/icanotes',
    summary: 'Session-time therapy coding, telehealth modifiers, and mental health parity appeal defense.',
  },
  {
    code: 'NG',
    name: 'NextGen',
    category: 'Specialty EHR & PM',
    path: '/emr/nextgen',
    summary: 'Template-to-CPT validation, automated ERA reconciliation, and multi-specialty filing.',
  },
  {
    code: 'CC',
    name: 'CareCloud',
    category: 'Multi-Specialty Cloud',
    path: '/emr/carecloud',
    summary: 'Bi-directional CareCloud Charts & Central billing pods with transparent collection metrics.',
  },
];

const emrPlatforms = [
  { name: 'Epic', path: '/emr/epic', category: 'Enterprise' },
  { name: 'athenahealth', path: '/emr/athenahealth', category: 'Ambulatory' },
  { name: 'AdvancedMD', path: '/emr/advancedmd', category: 'Practice Mgmt' },
  { name: 'ICANotes', path: '/emr/icanotes', category: 'Behavioral Health' },
  { name: 'NextGen', path: '/emr/nextgen', category: 'Specialty EHR' },
  { name: 'CareCloud', path: '/emr/carecloud', category: 'Ambulatory' },
  { name: 'eClinicalWorks', path: '/emr/eclinicalworks', category: 'Ambulatory' },
  { name: 'Cerner', path: '/emr/cerner', category: 'Enterprise' },
  { name: 'ORACLE Cerner', path: '/emr/oracle-cerner', category: 'Enterprise' },
  { name: 'MEDITECH', path: '/emr/meditech', category: 'Enterprise' },
  { name: 'Allscripts', path: '/emr/allscripts', category: 'Ambulatory' },
  { name: 'Altera', path: '/emr/altera', category: 'Enterprise' },
  { name: 'Kareo', path: '/emr/kareo', category: 'Practice Mgmt' },
  { name: 'Office Ally', path: '/emr/office-ally', category: 'Practice Mgmt' },
  { name: 'CollaborateMD', path: '/emr/collaboratemd', category: 'Practice Mgmt' },
  { name: 'prognoCIS', path: '/emr/prognocis', category: 'Specialty EHR' },
  { name: 'Greenway Health', path: '/emr/greenway', category: 'Ambulatory' },
  { name: 'GE Healthcare', path: '/emr/ge-healthcare', category: 'Enterprise' },
  { name: 'Practice Fusion', path: '/emr/practicefusion', category: 'Ambulatory' },
  { name: 'Amazing Charts', path: '/emr/amazingcharts', category: 'Ambulatory' },
  { name: 'eMDs', path: '/emr/emds', category: 'Specialty EHR' },
  { name: 'Evident', path: '/emr/evident', category: 'Enterprise' },
  { name: 'MEDHOST', path: '/emr/medhost', category: 'Enterprise' },
  { name: 'NueMD', path: '/emr/nuemd', category: 'Practice Mgmt' },
  { name: 'OpenEMR', path: '/emr/openemr', category: 'Open Source' },
  { name: 'OpenMRS', path: '/emr/openmrs', category: 'Open Source' },
  { name: 'Mecisoft Clinical', path: '/emr/mecisoft', category: 'Specialty EHR' },
  { name: 'Medgen', path: '/emr/medgen', category: 'Specialty EHR' },
  { name: 'Mitochon', path: '/emr/mitochon', category: 'Specialty EHR' },
  { name: 'NextGen Healthcare', path: '/emr/nextgen-healthcare', category: 'Enterprise' },
  { name: 'FreeMED', path: '/emr/freemed', category: 'Open Source' },
  { name: 'WebChart', path: '/emr/webchart', category: 'Ambulatory' },
  { name: 'ZipChart EHR', path: '/emr/zipchart', category: 'Specialty EHR' },
];

const categories = ['All', 'Enterprise', 'Ambulatory', 'Practice Mgmt', 'Specialty EHR', 'Behavioral Health'];

export default function EHRMainPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredPlatforms = useMemo(() => {
    return emrPlatforms.filter((p) => {
      const matchesCat =
        selectedCategory === 'All' ||
        p.category === selectedCategory ||
        (selectedCategory === 'Specialty EHR' && p.category === 'Open Source');
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.trim().toLowerCase());
      return matchesCat && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0B1F2E]">
      <Header />

      <main>
        {/* Executive Hero (30% Navy Anchor + Real Clinical IT Photo) */}
        <section className="bg-[#0B1F2E] text-white py-16 lg:py-24 border-b border-white/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#132B3D] px-3.5 py-1.5 text-xs font-medium text-slate-200">
                  <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                  <span>Zero Software Migration · Encrypted VPN &amp; Role-Based Access</span>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-[1.08] text-white">
                  EHR platforms we support directly inside your workflow.
                </h1>

                <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                  Keep your existing clinical charting intact. TransMedex embeds AAPC-certified billers and coders directly into 33+ electronic health record and practice management platforms to eliminate rejections and shrink A/R days.
                </p>

                <div className="flex flex-wrap gap-3 pt-1">
                  <Button asChild className="btn-primary-brand h-12 px-7">
                    <Link to="/contact">
                      Start EHR Onboarding <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                  <a
                    href="tel:+16097930400"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 px-6 h-12 text-sm sm:text-base font-semibold text-white hover:bg-white/10 transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#38BDF8]" />
                    +1 (609) 793-0400
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#132B3D] shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1200&q=80"
                    alt="Clinicians managing electronic health record systems"
                    className="w-full h-[250px] sm:h-[290px] object-cover"
                    loading="eager"
                    decoding="async"
                  />
                  <div className="grid grid-cols-3 divide-x divide-white/10 p-4 text-center bg-[#132B3D]">
                    <div>
                      <div className="font-mono text-xl font-semibold text-[#38BDF8] tabular-nums">33+</div>
                      <div className="text-[11px] text-slate-300 mt-0.5">EHR Systems</div>
                    </div>
                    <div>
                      <div className="font-mono text-xl font-semibold text-white tabular-nums">14 Days</div>
                      <div className="text-[11px] text-slate-300 mt-0.5">Full Go-Live</div>
                    </div>
                    <div>
                      <div className="font-mono text-xl font-semibold text-[#10B981] tabular-nums">98.9%</div>
                      <div className="text-[11px] text-slate-300 mt-0.5">Clean Claim Rate</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Deep-Integration EHR Cards */}
        <section className="py-16 sm:py-20 bg-white border-b border-[#E2E5E0]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F2E]">
                Deep-Integration Flagship Platforms
              </h2>
              <p className="mt-3 text-[#42525E] text-base leading-relaxed">
                Dedicated billing pods trained on hold-queue rules, EDI clearinghouse bridges, and specialty edits for leading US systems.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredPlatforms.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="editorial-card p-6 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-[#0B1F2E] text-white font-mono text-sm font-semibold flex items-center justify-center group-hover:bg-[#0284C7] transition-colors">
                          {item.code}
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-[#0B1F2E] group-hover:text-[#0284C7] transition-colors">
                            {item.name}
                          </h3>
                          <span className="text-xs font-medium text-[#42525E]">{item.category}</span>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#42525E]/50 group-hover:text-[#0284C7] group-hover:translate-x-0.5 transition-all" />
                    </div>
                    <p className="text-sm text-[#42525E] leading-relaxed">{item.summary}</p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#E2E5E0] flex items-center justify-between text-xs font-semibold text-[#0284C7]">
                    <span>View {item.name} Workflow</span>
                    <span>ISO 27001 Sync</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Searchable Full Directory */}
        <section className="py-16 sm:py-20 bg-[#FAF9F6] border-b border-[#E2E5E0]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
              <div>
                <h2 className="font-display text-3xl font-semibold text-[#0B1F2E]">
                  All Supported EHR &amp; PM Platforms
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#42525E]">
                  Filter by platform architecture or search by software name below.
                </p>
              </div>

              <div className="relative w-full lg:w-72">
                <Search className="w-4 h-4 text-[#42525E] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search EHR platforms..."
                  aria-label="Search EHR platforms"
                  className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-[#D4D8D1] bg-white text-[#0B1F2E] focus:outline-none focus:border-[#0284C7]"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-8">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors border ${
                    selectedCategory === cat
                      ? 'bg-[#0B1F2E] text-white border-[#0B1F2E]'
                      : 'bg-white text-[#42525E] border-[#E2E5E0] hover:border-[#0284C7] hover:text-[#0B1F2E]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
              {filteredPlatforms.map((platform) => (
                <Link
                  key={platform.path}
                  to={platform.path}
                  className="editorial-card px-4 py-3.5 flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-9 h-9 rounded-lg bg-[#F1F3EF] border border-[#E2E5E0] text-[#0B1F2E] font-mono text-xs font-semibold flex items-center justify-center shrink-0 group-hover:bg-[#0284C7] group-hover:text-white group-hover:border-[#0284C7] transition-colors">
                      {platform.name.replace(/[^A-Za-z]/g, '').slice(0, 2).toUpperCase()}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#0B1F2E] group-hover:text-[#0284C7] transition-colors truncate">
                        {platform.name}
                      </div>
                      <div className="text-[11px] text-[#42525E]">{platform.category}</div>
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#42525E]/40 group-hover:text-[#0284C7] shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* In-House vs Outsourced Comparison (30% Navy) */}
        <section className="py-16 sm:py-20 bg-[#0B1F2E] text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-10">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold mb-3">
                In-house billing vs. outsourced EHR specialists
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Practices reduce operational overhead by up to 30% compared to managing in-house billing staff alone.
              </p>
            </div>

            <div className="w-full overflow-x-auto rounded-xl border border-white/15">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-[#132B3D]">
                    <th className="border-b border-white/15 p-4 font-semibold w-1/3">Factor</th>
                    <th className="border-b border-white/15 p-4 font-semibold w-1/3">In-House Billing</th>
                    <th className="border-b border-white/15 p-4 font-semibold w-1/3 bg-[#0284C7] text-white">TransMedex EHR Billing</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  <tr>
                    <td className="p-4 font-medium">Annual Cost Per Biller</td>
                    <td className="p-4 text-slate-300">$42,000 – $58,000 salary + benefits</td>
                    <td className="p-4 bg-[#0284C7]/20 text-white font-medium">Starting at 2.25% of collections, zero payroll overhead</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium">Clean Claim Rate</td>
                    <td className="p-4 text-slate-300">75–85% industry average (MGMA)</td>
                    <td className="p-4 bg-[#0284C7]/20 text-white font-medium">98.9% first-pass acceptance rate</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium">A/R Days</td>
                    <td className="p-4 text-slate-300">45 to 60+ days average</td>
                    <td className="p-4 bg-[#0284C7]/20 text-white font-medium">Under 25 days with active A/R follow-up</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium">Technology &amp; Scrubbing</td>
                    <td className="p-4 text-slate-300">Limited to default EHR billing edits</td>
                    <td className="p-4 bg-[#0284C7]/20 text-white font-medium">Multi-layer payer edit rules &amp; automated verification</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium">Specialty Coding Depth</td>
                    <td className="p-4 text-slate-300">Generalist billers across all codes</td>
                    <td className="p-4 bg-[#0284C7]/20 text-white font-medium">AAPC-certified coders assigned by specialty</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-10 text-center">
              <Button asChild className="btn-primary-brand h-12 px-8">
                <Link to="/contact">Get Free EHR Billing Quote <ArrowRight className="w-4 h-4" /></Link>
              </Button>
            </div>
          </div>
        </section>

        {/* What Is Included & Onboarding */}
        <section className="py-16 sm:py-20 bg-white border-b border-[#E2E5E0]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
            <div>
              <div className="max-w-3xl mx-auto text-center mb-10">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F2E] mb-3">
                  What is included in TransMedex EHR billing support
                </h2>
                <p className="text-[#42525E] text-sm sm:text-base leading-relaxed">
                  Every stage from pre-visit verification to final payment reconciliation runs natively inside your existing EHR.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { icon: ShieldCheck, title: 'Patient Eligibility Verification', text: 'Insurance coverage, copays, and deductibles are verified before every appointment to prevent front-end rejections.' },
                  { icon: FileSearch, title: 'Prior Authorization Management', text: 'Payer and CPT-specific authorization tracking across Aetna, UnitedHealthcare, commercial, and Medicaid plans.' },
                  { icon: Cpu, title: 'Certified Medical Coding', text: 'AAPC-certified coders validate CCI edits and LCD medical necessity rules prior to claim submission.' },
                  { icon: Users, title: 'Dedicated Account Team', text: 'Work with a named account manager, assigned billers, and specialty coders who know your payer mix.' },
                  { icon: Award, title: 'Specialty-Certified Coders', text: 'Cardiology claims go to cardiology coders; behavioral health encounters go to behavioral health specialists.' },
                  { icon: DollarSign, title: 'Transparent Pricing', text: 'No onboarding fees or hidden charges for credentialing or aged A/R recovery—starting at 2.25%.' },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i} className="rounded-xl border border-[#E2E5E0] bg-[#FAF9F6] p-6">
                      <div className="h-10 w-10 bg-[#0284C7]/10 rounded-lg flex items-center justify-center mb-4 text-[#0284C7]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="text-lg font-semibold text-[#0B1F2E] mb-2">{item.title}</h3>
                      <p className="text-[#42525E] leading-relaxed text-sm">{item.text}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl bg-[#F1F3EF] border border-[#E2E5E0] p-6 sm:p-10">
              <div className="max-w-3xl mx-auto text-center mb-10">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F2E] mb-3">
                  Five-step EHR onboarding in 14 days
                </h2>
                <p className="text-[#42525E] text-sm sm:text-base">
                  No data migration. Your EHR remains intact while our billing pod steps in cleanly.
                </p>
              </div>

              <div className="max-w-4xl mx-auto space-y-3.5">
                {[
                  { step: '01', title: 'Onboarding & Discovery', icon: ClipboardList, text: 'Your account manager conducts a full billing audit reviewing specialty mix, payer contracts, denial patterns, and A/R aging.' },
                  { step: '02', title: 'System Access & Credentialing', icon: Key, text: 'Billers receive HIPAA-compliant encrypted credentials directly inside your existing EHR platform.' },
                  { step: '03', title: 'Workflow Customization', icon: Settings, text: 'We configure custom SOPs mapped to your EHR rules, payer mix, and specialty modifiers.' },
                  { step: '04', title: 'Go-Live', icon: Rocket, text: 'Daily charge capture, eligibility checks, internal scrubbing, and electronic clearinghouse transmission begin on day one.' },
                  { step: '05', title: 'Ongoing Optimization', icon: TrendingUp, text: 'Monthly KPI reviews track clean claim rates, denial patterns, and A/R days against MGMA benchmarks.' },
                ].map((item) => (
                  <div key={item.step} className="rounded-xl border border-[#E2E5E0] bg-white p-5 flex flex-col sm:flex-row items-start gap-4">
                    <span className="font-mono text-xs font-semibold text-white bg-[#0B1F2E] px-3 py-1.5 rounded shrink-0">
                      STEP {item.step}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-[#0B1F2E] mb-1">{item.title}</h3>
                      <p className="text-[#42525E] text-sm leading-relaxed">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
