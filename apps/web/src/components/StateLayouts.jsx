import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  Landmark,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Button } from '@/components/ui/button';

function StateBreadcrumb({ name, dark = true }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={`mb-5 flex items-center gap-1.5 text-xs font-medium ${
        dark ? 'text-slate-300' : 'text-[#42525E]'
      }`}
    >
      <Link to="/" className={dark ? 'hover:text-white transition-colors' : 'hover:text-[#0B1F2E] transition-colors'}>
        Home
      </Link>
      <ChevronRight className="w-3.5 h-3.5 opacity-60" />
      <Link to="/states" className={dark ? 'hover:text-white transition-colors' : 'hover:text-[#0B1F2E] transition-colors'}>
        States
      </Link>
      <ChevronRight className="w-3.5 h-3.5 opacity-60" />
      <span className={dark ? 'text-white font-semibold' : 'text-[#0B1F2E] font-semibold'}>{name}</span>
    </nav>
  );
}

function LandmarkPhoto({ src, alt, caption, badge, heightClass = 'h-[280px] sm:h-[340px]' }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#E2E5E0] bg-[#0B1F2E] shadow-[0_24px_48px_-20px_rgba(11,31,46,0.22)]">
      <img
        src={src}
        alt={alt}
        className={`w-full ${heightClass} object-cover`}
        loading="eager"
        decoding="async"
      />
      <div className="px-5 py-3.5 bg-[#0B1F2E] text-white flex items-center justify-between gap-3 border-t border-white/10">
        <div className="flex items-center gap-2 text-xs text-slate-200 truncate">
          <MapPin className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
          <span className="truncate">{caption}</span>
        </div>
        <span className="font-mono text-[11px] font-semibold text-[#10B981] shrink-0">
          {badge}
        </span>
      </div>
    </div>
  );
}

function StateClosingCTA({ name }) {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#E2E5E0] bg-[#0B1F2E] text-white p-8 sm:p-12 grid gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#38BDF8]">
              {name} Revenue Cycle Audit
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-white">
              Ready to raise clean-claim collections in {name}?
            </h2>
            <p className="mt-3 text-slate-300 leading-relaxed max-w-2xl">
              Request a complimentary 10-day A/R and denial diagnostic for your {name} practice—no software migration, ISO 27001 &amp; HIPAA compliant.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
            <Button asChild className="btn-primary-brand h-12 px-6 justify-center">
              <Link to="/contact">
                Schedule {name} Audit <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <a
              href="tel:+16097930400"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 px-6 h-12 text-sm font-semibold text-white hover:bg-white/10 transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#38BDF8]" /> +1 (609) 793-0400
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

const DELIVERABLES = [
  { title: '98.9%+ Clean Claim Scrubbing', desc: 'Pre-submission NCCI, LCD/NCD, and commercial modifier validation before batch release.' },
  { title: '48-Hour Charge-to-Claim SLA', desc: 'Daily encounter reconciliation so signed clinical notes never sit unbilled.' },
  { title: 'Same-Day 835 ERA Posting', desc: 'Automated remit reconciliation with contractual underpayment flagging.' },
  { title: 'Aggressive Denial & A/R Recovery', desc: 'Dedicated 30/60/90+ day follow-up and clinical appeal packets.' },
];

/* ============================================================================
 * 1. coastal-editorial — Light paper hero with large framed state landmark
 * photo right, dark navy MAC & Medicaid intelligence band, 2x2 deliverables.
 * ========================================================================== */
function CoastalEditorialState(s) {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0B1F2E]">
      <Header />
      <main>
        <section className="bg-[#FAF9F6] py-14 lg:py-20 border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <StateBreadcrumb name={s.name} dark={false} />
              <span className="inline-flex items-center gap-2 rounded-full bg-[#0284C7]/10 px-3 py-1 text-xs font-semibold text-[#0284C7] mb-4">
                {s.region} · {s.macJurisdiction}
              </span>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.08] text-[#0B1F2E]">
                Medical Billing Services in {s.name}
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#42525E] leading-relaxed">{s.tagline}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button asChild className="btn-primary-brand h-12 px-7">
                  <Link to="/contact">
                    Request {s.abbr} Billing Audit <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="btn-secondary-brand h-12 px-6">
                  <Link to="/pricing">View Pricing</Link>
                </Button>
              </div>
            </div>
            <div className="lg:col-span-6">
              <LandmarkPhoto
                src={s.heroImage}
                alt={s.heroImageAlt}
                caption={`${s.name} Healthcare Operations`}
                badge={s.medicaidProgram}
                heightClass="h-[300px] sm:h-[380px]"
              />
            </div>
          </div>
        </section>

        {/* Dark Navy Regional Payer & KPI Band */}
        <section className="bg-[#0B1F2E] text-white py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="grid gap-6 lg:grid-cols-12 items-center">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs text-[#38BDF8] uppercase tracking-wider">Payer &amp; Regulatory Footprint</p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-white">
                  Built for {s.name} commercial &amp; Medicaid plans
                </h2>
              </div>
              <div className="lg:col-span-7 grid gap-3 sm:grid-cols-2">
                {s.topPayers.map((payer) => (
                  <div key={payer} className="dark-card px-4 py-3.5 flex items-center gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-[#10B981] shrink-0" />
                    <span className="text-sm font-medium text-white">{payer}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 pt-6 border-t border-white/10">
              {s.metrics.map((m) => (
                <div key={m.label}>
                  <div className="font-display text-3xl sm:text-4xl font-semibold text-[#38BDF8] tabular-nums">{m.value}</div>
                  <p className="mt-1 text-sm text-slate-300">{m.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Challenges + Clinical Photo */}
        <section className="py-16 sm:py-20 bg-white border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-display text-3xl font-semibold text-[#0B1F2E]">
                Solving {s.name} billing &amp; denial bottlenecks
              </h2>
              {s.challenges.map((ch, idx) => (
                <div key={ch.title} className="rounded-xl border border-[#E2E5E0] bg-[#FAF9F6] p-5 flex items-start gap-4">
                  <span className="font-mono text-xs font-semibold text-white bg-[#0B1F2E] px-2.5 py-1 rounded shrink-0">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-[#0B1F2E]">{ch.title}</h3>
                    <p className="mt-1 text-sm text-[#42525E] leading-relaxed">{ch.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="lg:col-span-5">
              <LandmarkPhoto
                src={s.secondaryImage}
                alt={s.secondaryImageAlt}
                caption={`AAPC-certified ${s.name} billing pod`}
                badge="ISO 27001"
              />
            </div>
          </div>
        </section>

        {/* Metro Hubs + Deliverables */}
        <section className="py-16 bg-[#FAF9F6] border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 rounded-2xl border border-[#E2E5E0] bg-white p-6 sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-[#0B1F2E]">{s.name} Metro Hubs Served</h2>
              <p className="mt-2 text-sm text-[#42525E]">Supporting independent practices, FQHCs, and hospitals statewide.</p>
              <div className="mt-5 grid grid-cols-2 gap-2.5">
                {s.cities.map((c) => (
                  <div key={c} className="rounded-lg border border-[#E2E5E0] bg-[#FAF9F6] px-3.5 py-2.5 text-sm font-semibold text-[#0B1F2E] flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#0284C7] shrink-0" /> {c}
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
              {DELIVERABLES.map((d) => (
                <div key={d.title} className="rounded-xl border border-[#E2E5E0] bg-white p-5">
                  <CheckCircle2 className="w-5 h-5 text-[#10B981] mb-2.5" />
                  <h3 className="font-semibold text-[#0B1F2E]">{d.title}</h3>
                  <p className="mt-1.5 text-sm text-[#42525E] leading-relaxed">{d.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <StateClosingCTA name={s.name} />
      </main>
      <Footer />
    </div>
  );
}

/* ============================================================================
 * 2. metro-split — Deep navy split hero with framed landmark photo right,
 * white KPI strip, clinical photo left + state challenges right.
 * ========================================================================== */
function MetroSplitState(s) {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0B1F2E]">
      <Header />
      <main>
        <section className="bg-[#0B1F2E] text-white py-14 lg:py-20 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <StateBreadcrumb name={s.name} dark />
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#132B3D] px-3 py-1 text-xs font-medium text-slate-200 mb-4">
                <Landmark className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>{s.macJurisdiction} · {s.medicaidProgram}</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.08] text-white">
                {s.name} Medical Billing &amp; RCM Specialists
              </h1>
              <p className="mt-5 max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">{s.tagline}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild className="btn-primary-brand h-12 px-7">
                  <Link to="/contact">
                    Start {s.name} Onboarding <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
                <a href="tel:+16097930400" className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-6 h-12 text-sm font-semibold text-white hover:bg-white/10 transition-colors tabular-nums">
                  <Phone className="w-4 h-4 text-[#38BDF8]" /> +1 (609) 793-0400
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <LandmarkPhoto
                src={s.heroImage}
                alt={s.heroImageAlt}
                caption={`${s.cities[0]} & Statewide ${s.abbr} Coverage`}
                badge="98.9%+ Clean"
              />
            </div>
          </div>
        </section>

        {/* White KPI Strip */}
        <section className="bg-white py-10 border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {s.metrics.map((m) => (
              <div key={m.label} className="border-l-2 border-[#0284C7] pl-4">
                <div className="font-display text-3xl font-semibold text-[#0B1F2E] tabular-nums">{m.value}</div>
                <p className="mt-1 text-sm text-[#42525E]">{m.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Clinical Photo Left + State Challenges Right */}
        <section className="py-16 sm:py-20 bg-[#FAF9F6] border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5">
              <LandmarkPhoto
                src={s.secondaryImage}
                alt={s.secondaryImageAlt}
                caption={`${s.name} Certified Coding & Appeals`}
                badge="HIPAA Encrypted"
              />
            </div>
            <div className="lg:col-span-7 space-y-5">
              <h2 className="font-display text-3xl font-semibold text-[#0B1F2E]">
                Payer precision across {s.name}
              </h2>
              <div className="grid gap-4">
                {s.challenges.map((ch) => (
                  <div key={ch.title} className="rounded-xl border border-[#E2E5E0] bg-white p-5">
                    <h3 className="font-semibold text-[#0B1F2E]">{ch.title}</h3>
                    <p className="mt-1.5 text-sm text-[#42525E] leading-relaxed">{ch.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Payers & Cities */}
        <section className="py-16 bg-white border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-[#E2E5E0] bg-[#FAF9F6] p-7">
              <h2 className="font-display text-2xl font-semibold text-[#0B1F2E] mb-4">Key {s.name} Payers Supported</h2>
              <div className="space-y-2.5">
                {s.topPayers.map((p) => (
                  <div key={p} className="rounded-lg border border-[#E2E5E0] bg-white px-4 py-3 text-sm font-semibold text-[#0B1F2E] flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0" /> {p}
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-[#E2E5E0] bg-[#FAF9F6] p-7">
              <h2 className="font-display text-2xl font-semibold text-[#0B1F2E] mb-4">{s.name} Cities &amp; Regions</h2>
              <div className="grid grid-cols-2 gap-2.5">
                {s.cities.map((c) => (
                  <div key={c} className="rounded-lg border border-[#E2E5E0] bg-white px-4 py-3 text-sm font-semibold text-[#0B1F2E]">
                    {c}, {s.abbr}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <StateClosingCTA name={s.name} />
      </main>
      <Footer />
    </div>
  );
}

/* ============================================================================
 * 3. regional-hub — Full-bleed atmospheric landmark hero with translucent
 * navy overlay + 4 inline KPIs, 3-col challenges, split photo + payer card.
 * ========================================================================== */
function RegionalHubState(s) {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0B1F2E]">
      <Header />
      <main>
        <section className="relative bg-[#0B1F2E] text-white py-16 lg:py-24 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-25"
            style={{ backgroundImage: `url('${s.heroImage}')` }}
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F2E] via-[#0B1F2E]/90 to-[#0B1F2E]/75" aria-hidden="true" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <StateBreadcrumb name={s.name} dark />
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-medium text-white mb-4">
                {s.region} · {s.macJurisdiction}
              </span>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.08] text-white">
                Revenue Cycle Management in {s.name}
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed">{s.tagline}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild className="btn-primary-brand h-12 px-7">
                  <Link to="/contact">Get {s.name} Proposal <ArrowRight className="w-4 h-4" /></Link>
                </Button>
                <Button asChild variant="outline" className="rounded-lg border border-white/25 bg-transparent px-7 h-12 text-sm font-semibold text-white hover:bg-white/10">
                  <Link to="/emr">33+ Supported EHRs</Link>
                </Button>
              </div>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {s.metrics.map((m) => (
                <div key={m.label} className="dark-card p-5">
                  <div className="font-display text-3xl font-semibold text-[#38BDF8] tabular-nums">{m.value}</div>
                  <p className="mt-1 text-xs text-slate-300">{m.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3-Column Challenges */}
        <section className="py-16 sm:py-20 bg-white border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl font-semibold text-[#0B1F2E] mb-10">
              {s.name} Payer &amp; Regulatory Priorities
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              {s.challenges.map((ch) => (
                <div key={ch.title} className="editorial-card p-6">
                  <Sparkles className="w-5 h-5 text-[#0284C7] mb-3" />
                  <h3 className="text-lg font-semibold text-[#0B1F2E]">{ch.title}</h3>
                  <p className="mt-2 text-sm text-[#42525E] leading-relaxed">{ch.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Split Payer Intelligence + Photo */}
        <section className="py-16 sm:py-20 bg-[#FAF9F6] border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <h2 className="font-display text-3xl font-semibold text-[#0B1F2E]">
                  Statewide {s.name} coverage
                </h2>
                <p className="mt-2 text-[#42525E]">
                  Direct clearinghouse and portal expertise across {s.medicaidProgram} and top {s.name} commercial carriers.
                </p>
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {s.topPayers.map((p) => (
                  <div key={p} className="rounded-xl border border-[#E2E5E0] bg-white px-4 py-3 text-sm font-semibold text-[#0B1F2E]">
                    {p}
                  </div>
                ))}
              </div>
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0284C7] mb-2.5">
                  Major Service Areas
                </p>
                <div className="flex flex-wrap gap-2">
                  {s.cities.map((c) => (
                    <span key={c} className="rounded-full border border-[#E2E5E0] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0B1F2E]">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="lg:col-span-6">
              <LandmarkPhoto
                src={s.secondaryImage}
                alt={s.secondaryImageAlt}
                caption={`${s.name} Specialty Coding & A/R Pod`}
                badge="48h Turnaround"
              />
            </div>
          </div>
        </section>

        <StateClosingCTA name={s.name} />
      </main>
      <Footer />
    </div>
  );
}

/* ============================================================================
 * 4. regulatory-blueprint — Navy hero with live State Compliance Spec Card
 * (MAC, Medicaid, Top Payers), landmark photo + deliverables band.
 * ========================================================================== */
function RegulatoryBlueprintState(s) {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0B1F2E]">
      <Header />
      <main>
        <section className="bg-[#0B1F2E] text-white py-14 lg:py-20 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <StateBreadcrumb name={s.name} dark />
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.08] text-white">
                Certified Medical Billing in {s.name}
              </h1>
              <p className="mt-5 max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">{s.tagline}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild className="btn-primary-brand h-12 px-7">
                  <Link to="/contact">Request {s.abbr} Consultation <ArrowRight className="w-4 h-4" /></Link>
                </Button>
                <Button asChild variant="outline" className="rounded-lg border border-white/25 bg-transparent px-7 h-12 text-sm font-semibold text-white hover:bg-white/10">
                  <Link to="/services/medical-billing">Medical Billing Scope</Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-[#132B3D] p-6 shadow-2xl space-y-3">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <span className="font-mono text-xs text-[#38BDF8] font-semibold">{s.name.toUpperCase()} PAYER PROFILE</span>
                  <span className="font-mono text-[11px] text-[#10B981]">ACTIVE POD</span>
                </div>
                <div className="rounded-lg bg-[#0B1F2E]/80 p-3.5 border border-white/10">
                  <p className="font-mono text-[11px] text-slate-400">Medicare MAC Jurisdiction</p>
                  <p className="mt-0.5 text-sm font-semibold text-white">{s.macJurisdiction}</p>
                </div>
                <div className="rounded-lg bg-[#0B1F2E]/80 p-3.5 border border-white/10">
                  <p className="font-mono text-[11px] text-slate-400">State Medicaid Program</p>
                  <p className="mt-0.5 text-sm font-semibold text-white">{s.medicaidProgram}</p>
                </div>
                <div className="rounded-lg bg-[#0B1F2E]/80 p-3.5 border border-white/10">
                  <p className="font-mono text-[11px] text-slate-400">Primary Regional Payers</p>
                  <p className="mt-0.5 text-sm font-semibold text-white">{s.topPayers.slice(0, 3).join(' · ')}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Landmark Photo Left + Deliverables Right */}
        <section className="py-16 sm:py-20 bg-white border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <LandmarkPhoto
                src={s.heroImage}
                alt={s.heroImageAlt}
                caption={`${s.name} Statewide RCM Coverage`}
                badge={s.region}
                heightClass="h-[300px] sm:h-[360px]"
              />
            </div>
            <div className="lg:col-span-6 grid gap-4 sm:grid-cols-2">
              {DELIVERABLES.map((d) => (
                <div key={d.title} className="rounded-xl border border-[#E2E5E0] bg-[#FAF9F6] p-5">
                  <CheckCircle2 className="w-5 h-5 text-[#0284C7] mb-2" />
                  <h3 className="font-semibold text-[#0B1F2E] text-base">{d.title}</h3>
                  <p className="mt-1.5 text-sm text-[#42525E] leading-relaxed">{d.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Warm Stone Metrics + Challenges */}
        <section className="py-16 bg-[#F1F3EF] border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {s.metrics.map((m) => (
                <div key={m.label} className="rounded-xl border border-[#E2E5E0] bg-white p-6">
                  <div className="font-display text-3xl font-semibold text-[#0284C7] tabular-nums">{m.value}</div>
                  <p className="mt-1.5 text-sm text-[#42525E]">{m.label}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {s.challenges.map((ch) => (
                <div key={ch.title} className="rounded-xl border border-[#E2E5E0] bg-white p-6">
                  <h3 className="font-semibold text-lg text-[#0B1F2E]">{ch.title}</h3>
                  <p className="mt-2 text-sm text-[#42525E] leading-relaxed">{ch.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <StateClosingCTA name={s.name} />
      </main>
      <Footer />
    </div>
  );
}

/* ============================================================================
 * 5. rural-network — Clean light hero with dual-badge header, dark-navy
 * challenges grid, clinical + landmark photo showcase, specialties & cities.
 * ========================================================================== */
function RuralNetworkState(s) {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0B1F2E]">
      <Header />
      <main>
        <section className="bg-white py-14 lg:py-20 border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <StateBreadcrumb name={s.name} dark={false} />
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="rounded-full bg-[#0B1F2E] text-white px-3 py-1 text-xs font-semibold">
                  {s.macJurisdiction}
                </span>
                <span className="rounded-full bg-[#10B981]/10 text-[#059669] px-3 py-1 text-xs font-semibold">
                  {s.medicaidProgram}
                </span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.08] text-[#0B1F2E]">
                {s.name} Practice &amp; Hospital Billing
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#42525E] leading-relaxed">{s.tagline}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button asChild className="btn-primary-brand h-12 px-7">
                  <Link to="/contact">Book {s.name} Audit <ArrowRight className="w-4 h-4" /></Link>
                </Button>
                <a href="tel:+16097930400" className="btn-secondary-brand h-12 px-5 tabular-nums">
                  <Phone className="w-4 h-4 text-[#0284C7]" /> +1 (609) 793-0400
                </a>
              </div>
            </div>
            <div className="lg:col-span-6">
              <LandmarkPhoto
                src={s.heroImage}
                alt={s.heroImageAlt}
                caption={`${s.name} Regional Healthcare Network`}
                badge="All 50 States"
                heightClass="h-[300px] sm:h-[360px]"
              />
            </div>
          </div>
        </section>

        {/* Dark Navy Challenges Grid */}
        <section className="bg-[#0B1F2E] text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <h2 className="font-display text-3xl font-semibold text-white">
                Built for {s.name} payer &amp; clinic realities
              </h2>
              <p className="mt-2 text-slate-300">
                Dedicated billing pods fluent in {s.name} commercial contracts, rural health rules, and Medicaid MCOs.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {s.challenges.map((ch) => (
                <div key={ch.title} className="dark-card p-6">
                  <Building2 className="w-5 h-5 text-[#38BDF8] mb-3" />
                  <h3 className="text-lg font-semibold text-white">{ch.title}</h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">{ch.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Clinical Photo + Metrics & Cities */}
        <section className="py-16 sm:py-20 bg-[#FAF9F6] border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5">
              <LandmarkPhoto
                src={s.secondaryImage}
                alt={s.secondaryImageAlt}
                caption={`Dedicated ${s.abbr} RCM Team`}
                badge="98.9%+ Clean"
              />
            </div>
            <div className="lg:col-span-7 space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                {s.metrics.map((m) => (
                  <div key={m.label} className="rounded-xl border border-[#E2E5E0] bg-white p-5">
                    <div className="font-display text-3xl font-semibold text-[#0284C7] tabular-nums">{m.value}</div>
                    <p className="mt-1 text-sm text-[#42525E]">{m.label}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-xl border border-[#E2E5E0] bg-white p-6">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0284C7] mb-3">
                  {s.name} Metro &amp; Regional Service Areas
                </p>
                <div className="flex flex-wrap gap-2">
                  {s.cities.map((c) => (
                    <span key={c} className="rounded-lg border border-[#E2E5E0] bg-[#FAF9F6] px-3 py-1.5 text-sm font-semibold text-[#0B1F2E]">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <StateClosingCTA name={s.name} />
      </main>
      <Footer />
    </div>
  );
}

export const STATE_LAYOUT_COMPONENTS = {
  'coastal-editorial': CoastalEditorialState,
  'metro-split': MetroSplitState,
  'regional-hub': RegionalHubState,
  'regulatory-blueprint': RegulatoryBlueprintState,
  'rural-network': RuralNetworkState,
};
