import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Phone,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  Workflow,
} from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Button } from '@/components/ui/button';

function Breadcrumb({ label, dark = true }) {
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
      <Link to="/emr" className={dark ? 'hover:text-white transition-colors' : 'hover:text-[#0B1F2E] transition-colors'}>
        EHR Platforms
      </Link>
      <ChevronRight className="w-3.5 h-3.5 opacity-60" />
      <span className={dark ? 'text-white font-semibold' : 'text-[#0B1F2E] font-semibold'}>{label}</span>
    </nav>
  );
}

function FramedPhoto({ src, alt, caption, badge = 'HIPAA Encrypted', heightClass = 'h-[280px] sm:h-[350px]' }) {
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
          <span className="h-2 w-2 rounded-full bg-[#10B981] shrink-0" />
          <span className="truncate">{caption}</span>
        </div>
        <span className="font-mono text-[11px] font-semibold text-[#38BDF8] shrink-0">
          {badge}
        </span>
      </div>
    </div>
  );
}

function ComparisonSection({ title, subtitle, columns, rows, bgClass = 'bg-white' }) {
  return (
    <section className={`py-16 sm:py-20 ${bgClass} border-b border-[#E2E5E0]`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-8">
          <h2 className="font-display text-3xl font-semibold text-[#0B1F2E]">{title}</h2>
          {subtitle && <p className="mt-3 text-[#42525E]">{subtitle}</p>}
        </div>
        <div className="overflow-x-auto rounded-xl border border-[#E2E5E0] bg-white">
          <table className="min-w-full border-collapse text-sm">
            <thead>
              <tr className="bg-[#0B1F2E] text-white">
                {columns.map((col) => (
                  <th key={col} className="px-5 py-3.5 text-left font-semibold">{col}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E5E0]">
              {rows.map((row) => (
                <tr key={row.label} className="even:bg-[#FAF9F6]">
                  <td className="px-5 py-4 font-semibold text-[#0B1F2E]">{row.label}</td>
                  <td className="px-5 py-4 text-[#42525E]">{row.left}</td>
                  <td className="px-5 py-4 font-medium text-[#0B1F2E]">{row.right}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function ClosingSecuritySection({ closingTitle, closingBody, closingPrimaryLabel }) {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#E2E5E0] bg-[#FAF9F6] p-7 sm:p-10 grid gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl font-semibold text-[#0B1F2E]">{closingTitle}</h2>
            <p className="mt-3 text-[#42525E] leading-relaxed">{closingBody}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild className="btn-primary-brand h-11 px-6">
                <Link to="/contact">
                  {closingPrimaryLabel} <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <a href="tel:+16097930400" className="btn-secondary-brand h-11 px-5 tabular-nums">
                <Phone className="w-4 h-4 text-[#0284C7]" /> +1 (609) 793-0400
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[#E2E5E0] bg-white p-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-[#0284C7]/10 text-[#0284C7]">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <p className="mt-3 text-base font-semibold text-[#0B1F2E]">ISO 27001</p>
              <p className="mt-1 text-xs text-[#42525E]">Audited safeguards for protected health information.</p>
            </div>
            <div className="rounded-xl border border-[#E2E5E0] bg-white p-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-[#0284C7]/10 text-[#0284C7]">
                <ShieldAlert className="h-6 w-6" />
              </div>
              <p className="mt-3 text-base font-semibold text-[#0B1F2E]">Certified Coders</p>
              <p className="mt-1 text-xs text-[#42525E]">AAPC &amp; AHIMA specialists trained on payer edits.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * LAYOUT 1: split-enterprise — Split-screen dark hero with framed photo,
 * KPI ribbon, image-left overview, 3-col bento cards, horizontal steps.
 * ========================================================================== */
function SplitEnterpriseLayout(p) {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0B1F2E]">
      <Header />
      <main>
        <section className="bg-[#0B1F2E] text-white py-14 lg:py-20 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <Breadcrumb label={p.breadcrumbLabel} dark />
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#132B3D] px-3 py-1 text-xs font-medium text-slate-200 mb-4">
                <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                <span>{p.category} · {p.heroHighlights[0]?.value}</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.08] text-white">
                {p.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-300">
                {p.subtitle}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild className="btn-primary-brand h-12 px-7">
                  <Link to="/contact">
                    {p.primaryCtaLabel} <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="rounded-lg border border-white/25 bg-transparent px-7 h-12 text-sm sm:text-base font-semibold text-white hover:bg-white/10 hover:text-white"
                >
                  <Link to="/services/rcm">Explore Enterprise RCM</Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <FramedPhoto
                src={p.heroImage}
                alt={p.heroImageAlt}
                caption={p.heroImageCaption}
                badge="ISO 27001"
                heightClass="h-[260px] sm:h-[320px]"
              />
            </div>
          </div>
        </section>

        {/* KPI Ribbon */}
        <section className="bg-[#132B3D] text-white py-8 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {p.metrics.map((m) => (
              <div key={m.label} className="border-l-2 border-[#38BDF8] pl-4">
                <div className="font-display text-3xl font-semibold text-white tabular-nums">{m.value}</div>
                <p className="mt-1 text-xs sm:text-sm text-slate-300">{m.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Image-Left Overview */}
        <section className="py-16 sm:py-20 bg-[#FAF9F6] border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5">
              <FramedPhoto
                src={p.secondaryImage}
                alt={p.secondaryImageAlt}
                caption={p.secondaryImageCaption}
                badge="98.9%+ Clean"
                heightClass="h-[280px] sm:h-[340px]"
              />
            </div>
            <div className="lg:col-span-7 space-y-5">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F2E]">
                {p.overviewTitle}
              </h2>
              {p.overviewParagraphs.map((para, i) => (
                <p key={i} className="text-[#42525E] leading-relaxed text-base">{para}</p>
              ))}
              <div className="grid gap-4 sm:grid-cols-2 pt-2">
                {p.overviewSubcards.map((sub) => (
                  <div key={sub.title} className="rounded-xl border border-[#E2E5E0] bg-white p-5">
                    <h3 className="font-semibold text-[#0B1F2E]">{sub.title}</h3>
                    <p className="mt-1.5 text-sm text-[#42525E]">{sub.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Outcomes */}
        <section className="py-16 sm:py-20 bg-white border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl font-semibold text-[#0B1F2E] mb-10">{p.cardsSectionTitle}</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {p.cards.map((c, idx) => (
                <div key={c.title} className="editorial-card p-6">
                  <span className="font-mono text-xs font-semibold text-[#0284C7]">0{idx + 1}</span>
                  <h3 className="mt-2 text-lg font-semibold text-[#0B1F2E]">{c.title}</h3>
                  <p className="mt-2 text-sm text-[#42525E] leading-relaxed">{c.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Horizontal 5-Step Grid */}
        <section className="py-16 sm:py-20 bg-[#F1F3EF] border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <h2 className="font-display text-3xl font-semibold text-[#0B1F2E]">{p.stepsTitle}</h2>
              <p className="mt-3 text-[#42525E]">{p.stepsSubtitle}</p>
            </div>
            <div className="grid gap-4 md:grid-cols-5">
              {p.steps.map((s) => (
                <div key={s.step} className="rounded-xl border border-[#E2E5E0] bg-white p-5 flex flex-col">
                  <span className="font-mono text-[11px] font-semibold text-white bg-[#0B1F2E] px-2.5 py-1 rounded self-start">
                    {s.step}
                  </span>
                  <h3 className="mt-3 text-base font-semibold text-[#0B1F2E]">{s.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#42525E]">{s.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ComparisonSection
          title={p.comparisonTitle}
          subtitle={p.comparisonSubtitle}
          columns={p.comparisonColumns}
          rows={p.comparisonRows}
        />

        {/* Specialties Bar */}
        <section className="py-14 bg-[#FAF9F6] border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F2E]">{p.specialtiesTitle}</h2>
            <p className="mt-2 text-[#42525E]">{p.specialtiesSubtitle}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {p.specialties.map((sp) => (
                <div key={sp} className="rounded-xl border border-[#E2E5E0] bg-white px-4 py-3 text-sm font-semibold text-[#0B1F2E]">
                  {sp}
                </div>
              ))}
            </div>
          </div>
        </section>

        <ClosingSecuritySection {...p} />
      </main>
      <Footer />
    </div>
  );
}

/* ============================================================================
 * LAYOUT 2: editorial-clinical — Light paper hero with right photo & floating
 * stat badge, dark-navy specs+KPI band, numbered outcome cards.
 * ========================================================================== */
function EditorialClinicalLayout(p) {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0B1F2E]">
      <Header />
      <main>
        <section className="bg-[#FAF9F6] py-14 lg:py-20 border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <Breadcrumb label={p.breadcrumbLabel} dark={false} />
              <span className="inline-flex items-center gap-2 rounded-full bg-[#0284C7]/10 px-3 py-1 text-xs font-semibold text-[#0284C7] mb-4">
                {p.category} · {p.heroHighlights[0]?.value}
              </span>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.08] text-[#0B1F2E]">
                {p.title}
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#42525E]">{p.subtitle}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button asChild className="btn-primary-brand h-12 px-7">
                  <Link to="/contact">
                    {p.primaryCtaLabel} <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="btn-secondary-brand h-12 px-6">
                  <Link to="/services/medical-billing">View Medical Billing</Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <FramedPhoto
                src={p.heroImage}
                alt={p.heroImageAlt}
                caption={p.heroImageCaption}
                badge={p.metrics[0]?.value}
                heightClass="h-[300px] sm:h-[380px]"
              />
            </div>
          </div>
        </section>

        {/* Dark Navy Architecture & KPI Band */}
        <section className="bg-[#0B1F2E] text-white py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {p.architectureSpecs.map((spec) => (
                <div key={spec.label} className="dark-card p-5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">{spec.label}</p>
                  <p className="mt-1.5 text-base font-semibold text-white">{spec.value}</p>
                </div>
              ))}
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 pt-4 border-t border-white/10">
              {p.metrics.map((m) => (
                <div key={m.label}>
                  <div className="font-display text-3xl sm:text-4xl font-semibold text-[#10B981] tabular-nums">{m.value}</div>
                  <p className="mt-1 text-sm text-slate-300">{m.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Staggered 2-Col Outcome Cards */}
        <section className="py-16 sm:py-20 bg-white border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl font-semibold text-[#0B1F2E] mb-10">{p.cardsSectionTitle}</h2>
            <div className="grid gap-5 md:grid-cols-2">
              {p.cards.map((c, idx) => (
                <div key={c.title} className="rounded-xl border border-[#E2E5E0] bg-[#FAF9F6] p-6 flex items-start gap-4">
                  <div className="font-mono text-sm font-semibold text-white bg-[#0B1F2E] h-9 w-9 rounded-lg flex items-center justify-center shrink-0">
                    0{idx + 1}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#0B1F2E]">{c.title}</h3>
                    <p className="mt-1.5 text-sm text-[#42525E] leading-relaxed">{c.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Overview + Secondary Image */}
        <section className="py-16 sm:py-20 bg-[#FAF9F6] border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="font-display text-3xl font-semibold text-[#0B1F2E]">{p.overviewTitle}</h2>
              {p.overviewParagraphs.map((para, i) => (
                <p key={i} className="text-[#42525E] leading-relaxed">{para}</p>
              ))}
              <div className="space-y-3 pt-2">
                {p.overviewSubcards.map((sub) => (
                  <div key={sub.title} className="rounded-xl border border-[#E2E5E0] bg-white p-4 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-sm text-[#0B1F2E]">{sub.title}</h3>
                      <p className="mt-1 text-sm text-[#42525E]">{sub.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-6">
              <FramedPhoto
                src={p.secondaryImage}
                alt={p.secondaryImageAlt}
                caption={p.secondaryImageCaption}
                badge="Weekly Scorecards"
              />
            </div>
          </div>
        </section>

        {/* Onboarding + Specialties Split */}
        <section className="py-16 sm:py-20 bg-white border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-display text-3xl font-semibold text-[#0B1F2E]">{p.stepsTitle}</h2>
              <p className="text-[#42525E] mb-4">{p.stepsSubtitle}</p>
              {p.steps.map((s) => (
                <div key={s.step} className="rounded-xl border border-[#E2E5E0] bg-[#FAF9F6] p-5 flex items-start gap-4">
                  <span className="font-mono text-xs font-semibold text-[#0284C7] bg-[#0284C7]/10 px-2.5 py-1 rounded shrink-0">
                    {s.step}
                  </span>
                  <div>
                    <h3 className="font-semibold text-[#0B1F2E]">{s.title}</h3>
                    <p className="mt-1 text-sm text-[#42525E]">{s.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#E2E5E0] bg-[#FAF9F6] p-6 sm:p-8">
                <h2 className="font-display text-2xl font-semibold text-[#0B1F2E]">{p.specialtiesTitle}</h2>
                <p className="mt-2 text-sm text-[#42525E]">{p.specialtiesSubtitle}</p>
                <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {p.specialties.map((sp) => (
                    <div key={sp} className="rounded-lg border border-[#E2E5E0] bg-white px-3.5 py-2.5 text-sm font-medium text-[#0B1F2E]">
                      {sp}
                    </div>
                  ))}
                </div>
                <Button asChild className="mt-6 w-full btn-primary-brand">
                  <Link to="/specialties">Explore All Specialties <ArrowRight className="w-4 h-4" /></Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <ComparisonSection
          title={p.comparisonTitle}
          subtitle={p.comparisonSubtitle}
          columns={p.comparisonColumns}
          rows={p.comparisonRows}
          bgClass="bg-[#FAF9F6]"
        />
        <ClosingSecuritySection {...p} />
      </main>
      <Footer />
    </div>
  );
}

/* ============================================================================
 * LAYOUT 3: workflow-hub — Navy hero with live EDI Claim Lifecycle card,
 * narrative + hero photo band, warm-stone metrics, 3x2 outcome grid.
 * ========================================================================== */
function WorkflowHubLayout(p) {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0B1F2E]">
      <Header />
      <main>
        <section className="bg-[#0B1F2E] text-white py-14 lg:py-20 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <Breadcrumb label={p.breadcrumbLabel} dark />
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.08] text-white">
                {p.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-300">{p.subtitle}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild className="btn-primary-brand h-12 px-7">
                  <Link to="/contact">
                    {p.primaryCtaLabel} <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
                <a href="tel:+16097930400" className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-6 h-12 text-sm font-semibold text-white hover:bg-white/10 transition-colors tabular-nums">
                  <Phone className="w-4 h-4 text-[#38BDF8]" /> +1 (609) 793-0400
                </a>
              </div>
            </div>

            {/* Live Claim Lifecycle Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-[#132B3D] p-6 shadow-2xl">
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#38BDF8]">
                    <Workflow className="w-4 h-4" />
                    <span>{p.name.toUpperCase()} RCM PIPELINE</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#10B981]">
                    <span className="h-2 w-2 rounded-full bg-[#10B981]" /> LIVE SYNC
                  </span>
                </div>
                <div className="mt-4 space-y-3">
                  {p.architectureSpecs.map((spec, idx) => (
                    <div key={spec.label} className="flex items-center justify-between rounded-lg bg-[#0B1F2E]/70 px-4 py-3 border border-white/10">
                      <span className="font-mono text-xs text-slate-400">0{idx + 1} · {spec.label}</span>
                      <span className="text-sm font-semibold text-white">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Overview + Hero Photo */}
        <section className="py-16 sm:py-20 bg-white border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="font-display text-3xl font-semibold text-[#0B1F2E]">{p.overviewTitle}</h2>
              {p.overviewParagraphs.map((para, i) => (
                <p key={i} className="text-[#42525E] leading-relaxed">{para}</p>
              ))}
              <div className="grid gap-4 sm:grid-cols-2 pt-2">
                {p.overviewSubcards.map((sub) => (
                  <div key={sub.title} className="rounded-xl border border-[#E2E5E0] bg-[#FAF9F6] p-5">
                    <h3 className="font-semibold text-[#0B1F2E]">{sub.title}</h3>
                    <p className="mt-1.5 text-sm text-[#42525E]">{sub.text}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-6">
              <FramedPhoto
                src={p.heroImage}
                alt={p.heroImageAlt}
                caption={p.heroImageCaption}
              />
            </div>
          </div>
        </section>

        {/* Warm Stone Metrics Band */}
        <section className="py-14 bg-[#F1F3EF] border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {p.metrics.map((m) => (
              <div key={m.label} className="rounded-xl border border-[#E2E5E0] bg-white p-6">
                <div className="font-display text-3xl sm:text-4xl font-semibold text-[#0284C7] tabular-nums">{m.value}</div>
                <p className="mt-2 text-sm font-medium text-[#42525E]">{m.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3x2 Outcome Grid */}
        <section className="py-16 sm:py-20 bg-[#FAF9F6] border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl font-semibold text-[#0B1F2E] mb-10">{p.cardsSectionTitle}</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {p.cards.map((c) => (
                <div key={c.title} className="editorial-card p-6">
                  <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#10B981]/10 text-[#059669]">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#0B1F2E]">{c.title}</h3>
                  <p className="mt-2 text-sm text-[#42525E] leading-relaxed">{c.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Onboarding + Secondary Photo */}
        <section className="py-16 sm:py-20 bg-white border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5">
              <FramedPhoto
                src={p.secondaryImage}
                alt={p.secondaryImageAlt}
                caption={p.secondaryImageCaption}
                heightClass="h-[300px] sm:h-[380px]"
              />
            </div>
            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-display text-3xl font-semibold text-[#0B1F2E]">{p.stepsTitle}</h2>
              <p className="text-[#42525E]">{p.stepsSubtitle}</p>
              <div className="space-y-3 pt-2">
                {p.steps.map((s) => (
                  <div key={s.step} className="rounded-xl border border-[#E2E5E0] bg-[#FAF9F6] p-4 flex items-start gap-4">
                    <span className="font-mono text-xs font-semibold text-white bg-[#0B1F2E] px-2.5 py-1 rounded shrink-0">
                      {s.step}
                    </span>
                    <div>
                      <h3 className="font-semibold text-[#0B1F2E]">{s.title}</h3>
                      <p className="mt-1 text-sm text-[#42525E]">{s.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <ComparisonSection
          title={p.comparisonTitle}
          subtitle={p.comparisonSubtitle}
          columns={p.comparisonColumns}
          rows={p.comparisonRows}
          bgClass="bg-[#FAF9F6]"
        />
        <ClosingSecuritySection {...p} />
      </main>
      <Footer />
    </div>
  );
}

/* ============================================================================
 * LAYOUT 4: specialty-precision — Atmospheric photo hero with stat strip,
 * dark-navy 6-card capability grid, split specialties + onboarding.
 * ========================================================================== */
function SpecialtyPrecisionLayout(p) {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0B1F2E]">
      <Header />
      <main>
        <section className="relative bg-[#0B1F2E] text-white py-16 lg:py-24 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: `url('${p.heroImage}')` }}
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F2E] via-[#0B1F2E]/92 to-[#0B1F2E]/80" aria-hidden="true" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumb label={p.breadcrumbLabel} dark />
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-medium text-white mb-4">
                {p.category} · {p.heroHighlights[0]?.value}
              </span>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.08] text-white">
                {p.title}
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-200">{p.subtitle}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild className="btn-primary-brand h-12 px-7">
                  <Link to="/contact">
                    {p.primaryCtaLabel} <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="rounded-lg border border-white/25 bg-transparent px-7 h-12 text-sm font-semibold text-white hover:bg-white/10">
                  <Link to="/specialties">Supported Specialties</Link>
                </Button>
              </div>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {p.metrics.map((m) => (
                <div key={m.label} className="dark-card p-5">
                  <div className="font-display text-2xl sm:text-3xl font-semibold text-[#38BDF8] tabular-nums">{m.value}</div>
                  <p className="mt-1 text-xs text-slate-300">{m.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Overview + Secondary Photo */}
        <section className="py-16 sm:py-20 bg-[#FAF9F6] border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="font-display text-3xl font-semibold text-[#0B1F2E]">{p.overviewTitle}</h2>
              {p.overviewParagraphs.map((para, i) => (
                <p key={i} className="text-[#42525E] leading-relaxed">{para}</p>
              ))}
              <div className="grid gap-4 sm:grid-cols-2 pt-2">
                {p.overviewSubcards.map((sub) => (
                  <div key={sub.title} className="rounded-xl border border-[#E2E5E0] bg-white p-5">
                    <h3 className="font-semibold text-[#0B1F2E]">{sub.title}</h3>
                    <p className="mt-1.5 text-sm text-[#42525E]">{sub.text}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-6">
              <FramedPhoto
                src={p.secondaryImage}
                alt={p.secondaryImageAlt}
                caption={p.secondaryImageCaption}
              />
            </div>
          </div>
        </section>

        {/* Dark Navy 6-Card Capability Grid */}
        <section className="py-16 sm:py-20 bg-[#0B1F2E] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl font-semibold text-white mb-10">{p.cardsSectionTitle}</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {p.cards.map((c) => (
                <div key={c.title} className="dark-card p-6">
                  <CheckCircle2 className="w-5 h-5 text-[#38BDF8] mb-3" />
                  <h3 className="text-lg font-semibold text-white">{c.title}</h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">{c.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Specialties + Steps Split */}
        <section className="py-16 sm:py-20 bg-white border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#E2E5E0] bg-[#FAF9F6] p-6 sm:p-8">
                <h2 className="font-display text-2xl font-semibold text-[#0B1F2E]">{p.specialtiesTitle}</h2>
                <p className="mt-2 text-sm text-[#42525E]">{p.specialtiesSubtitle}</p>
                <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {p.specialties.map((sp) => (
                    <div key={sp} className="rounded-lg border border-[#E2E5E0] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#0B1F2E]">
                      {sp}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-display text-3xl font-semibold text-[#0B1F2E]">{p.stepsTitle}</h2>
              <p className="text-[#42525E]">{p.stepsSubtitle}</p>
              {p.steps.map((s) => (
                <div key={s.step} className="rounded-xl border border-[#E2E5E0] bg-[#FAF9F6] p-5 flex items-start gap-4">
                  <span className="font-mono text-xs font-semibold text-white bg-[#0B1F2E] px-2.5 py-1 rounded shrink-0">
                    {s.step}
                  </span>
                  <div>
                    <h3 className="font-semibold text-[#0B1F2E]">{s.title}</h3>
                    <p className="mt-1 text-sm text-[#42525E]">{s.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ComparisonSection
          title={p.comparisonTitle}
          subtitle={p.comparisonSubtitle}
          columns={p.comparisonColumns}
          rows={p.comparisonRows}
          bgClass="bg-[#FAF9F6]"
        />
        <ClosingSecuritySection {...p} />
      </main>
      <Footer />
    </div>
  );
}

/* ============================================================================
 * LAYOUT 5: open-architecture — Technical integration blueprint hero,
 * high-contrast white KPI strip, dual-photo narrative, 3-col outcomes.
 * ========================================================================== */
function OpenArchitectureLayout(p) {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0B1F2E]">
      <Header />
      <main>
        <section className="bg-[#0B1F2E] text-white py-14 lg:py-20 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <Breadcrumb label={p.breadcrumbLabel} dark />
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#132B3D] px-3 py-1 font-mono text-xs text-[#38BDF8] mb-4">
                <Terminal className="w-3.5 h-3.5" />
                <span>{p.category} · {p.heroHighlights[0]?.value}</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.08] text-white">
                {p.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-300">{p.subtitle}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild className="btn-primary-brand h-12 px-7">
                  <Link to="/contact">
                    {p.primaryCtaLabel} <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="rounded-lg border border-white/25 bg-transparent px-7 h-12 text-sm font-semibold text-white hover:bg-white/10">
                  <Link to="/services/clearinghouse">EDI Clearinghouse Sync</Link>
                </Button>
              </div>
            </div>

            {/* Integration Blueprint Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-[#071521] p-6 font-mono text-xs shadow-2xl">
                <div className="flex items-center justify-between pb-3 border-b border-white/10 text-slate-400">
                  <span>integration-spec.json</span>
                  <span className="text-[#10B981]">● VERIFIED</span>
                </div>
                <div className="mt-4 space-y-3">
                  {p.architectureSpecs.map((spec) => (
                    <div key={spec.label} className="flex justify-between gap-4 border-b border-white/5 pb-2">
                      <span className="text-slate-400">{spec.label}:</span>
                      <span className="text-[#38BDF8] text-right font-semibold">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* High-Contrast Metric Strip */}
        <section className="bg-white py-10 border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {p.metrics.map((m) => (
              <div key={m.label} className="text-center sm:text-left">
                <div className="font-display text-3xl font-semibold text-[#0B1F2E] tabular-nums">{m.value}</div>
                <p className="mt-1 text-sm text-[#42525E]">{m.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Hero Photo Left + Narrative Right */}
        <section className="py-16 sm:py-20 bg-[#FAF9F6] border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5">
              <FramedPhoto
                src={p.heroImage}
                alt={p.heroImageAlt}
                caption={p.heroImageCaption}
              />
            </div>
            <div className="lg:col-span-7 space-y-5">
              <h2 className="font-display text-3xl font-semibold text-[#0B1F2E]">{p.overviewTitle}</h2>
              {p.overviewParagraphs.map((para, i) => (
                <p key={i} className="text-[#42525E] leading-relaxed">{para}</p>
              ))}
              <div className="grid gap-4 sm:grid-cols-2 pt-2">
                {p.overviewSubcards.map((sub) => (
                  <div key={sub.title} className="rounded-xl border border-[#E2E5E0] bg-white p-5">
                    <h3 className="font-semibold text-[#0B1F2E]">{sub.title}</h3>
                    <p className="mt-1.5 text-sm text-[#42525E]">{sub.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3-Column Outcomes */}
        <section className="py-16 sm:py-20 bg-white border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl font-semibold text-[#0B1F2E] mb-10">{p.cardsSectionTitle}</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {p.cards.map((c) => (
                <div key={c.title} className="editorial-card p-6">
                  <CheckCircle2 className="w-5 h-5 text-[#0284C7] mb-3" />
                  <h3 className="text-lg font-semibold text-[#0B1F2E]">{c.title}</h3>
                  <p className="mt-2 text-sm text-[#42525E] leading-relaxed">{c.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Steps Left + Secondary Photo Right */}
        <section className="py-16 sm:py-20 bg-[#F1F3EF] border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-display text-3xl font-semibold text-[#0B1F2E]">{p.stepsTitle}</h2>
              <p className="text-[#42525E]">{p.stepsSubtitle}</p>
              {p.steps.map((s) => (
                <div key={s.step} className="rounded-xl border border-[#E2E5E0] bg-white p-4 flex items-start gap-4">
                  <span className="font-mono text-xs font-semibold text-white bg-[#0B1F2E] px-2.5 py-1 rounded shrink-0">
                    {s.step}
                  </span>
                  <div>
                    <h3 className="font-semibold text-[#0B1F2E]">{s.title}</h3>
                    <p className="mt-1 text-sm text-[#42525E]">{s.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="lg:col-span-5">
              <FramedPhoto
                src={p.secondaryImage}
                alt={p.secondaryImageAlt}
                caption={p.secondaryImageCaption}
                heightClass="h-[300px] sm:h-[380px]"
              />
            </div>
          </div>
        </section>

        <ComparisonSection
          title={p.comparisonTitle}
          subtitle={p.comparisonSubtitle}
          columns={p.comparisonColumns}
          rows={p.comparisonRows}
        />
        <ClosingSecuritySection {...p} />
      </main>
      <Footer />
    </div>
  );
}

export const LAYOUT_COMPONENTS = {
  'split-enterprise': SplitEnterpriseLayout,
  'editorial-clinical': EditorialClinicalLayout,
  'workflow-hub': WorkflowHubLayout,
  'specialty-precision': SpecialtyPrecisionLayout,
  'open-architecture': OpenArchitectureLayout,
};
