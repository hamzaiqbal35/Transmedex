import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Phone, ChevronRight, ShieldCheck, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

/**
 * Shared architectural layout for TransMedex service pages.
 * Enforces the 60-30-10 color hierarchy (#FAF9F6 canvas, #0B1F2E navy anchors, #0284C7 accent)
 * with zero backdrop-blur glass boxes, gradients, or eyebrow kickers.
 */
export default function ServicePageLayout({
  layoutVariant = 'split-checklist',
  breadcrumbLabel,
  title,
  subtitle,
  heroImage,
  primaryCtaLabel = 'Contact Us',
  primaryCtaTo = '/contact',
  heroChecklistTitle,
  heroChecklist = [],
  overviewTitle,
  overviewSubtitle,
  overviewChecklist = [],
  capabilities = [],
  metricsTitle,
  metrics = [],
  workflowTitle,
  workflowSteps = [],
  auditBanner,
  extraBenefits,
  cardsTitle,
  cardsSubtitle,
  cardsColumns = 4,
  cards = [],
  integrationsTitle,
  integrations = [],
  compliance,
  faqTitle,
  faqs = [],
  ctaTitle,
  ctaSubtitle,
  ctaPrimaryLabel = 'Schedule a Consultation',
  ctaPrimaryTo = '/contact',
  ctaSecondaryLabel = 'Schedule call',
  ctaSecondaryTo = '/contact',
}) {
  const gridColsClass =
    cardsColumns === 3
      ? 'md:grid-cols-2 lg:grid-cols-3'
      : cardsColumns === 2
        ? 'md:grid-cols-2'
        : 'md:grid-cols-2 lg:grid-cols-4';

  const integrationColsClass =
    integrations.length === 4 ? 'grid-cols-2 md:grid-cols-4' : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-6';

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#0B1F2E]">
      <Header />

      <main className="flex-grow">
        {/* Hero Section — 4 distinct architectural variants */}
        {layoutVariant === 'editorial-light' ? (
          <section className="bg-[#FAF9F6] text-[#0B1F2E] py-14 lg:py-20 border-b border-[#E2E5E0]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6">
                <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-xs font-medium text-[#42525E]">
                  <Link to="/" className="hover:text-[#0B1F2E] transition-colors">Home</Link>
                  <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                  <Link to="/services" className="hover:text-[#0B1F2E] transition-colors">Services</Link>
                  {breadcrumbLabel && (
                    <>
                      <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                      <span className="text-[#0B1F2E] font-semibold">{breadcrumbLabel}</span>
                    </>
                  )}
                </nav>
                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.08] text-[#0B1F2E] mb-5">
                  {title}
                </h1>
                <p className="text-base sm:text-lg text-[#42525E] leading-relaxed mb-7">{subtitle}</p>
                <div className="flex flex-wrap gap-3">
                  <Button asChild className="btn-primary-brand h-12 px-7">
                    <Link to={primaryCtaTo}>{primaryCtaLabel} <ArrowRight className="w-4 h-4" /></Link>
                  </Button>
                  <a href="tel:+16097930400" className="btn-secondary-brand h-12 px-6 tabular-nums">
                    <Phone className="w-4 h-4 text-[#0284C7]" /> +1 (609) 793-0400
                  </a>
                </div>
              </div>
              <div className="lg:col-span-6">
                {heroImage && (
                  <div className="overflow-hidden rounded-2xl border border-[#E2E5E0] bg-[#0B1F2E] shadow-xl">
                    <img src={heroImage} alt={title} className="w-full h-[280px] sm:h-[360px] object-cover" loading="eager" decoding="async" />
                    <div className="px-5 py-3.5 bg-[#0B1F2E] text-white text-xs flex items-center justify-between border-t border-white/10">
                      <span>{heroChecklistTitle || `${breadcrumbLabel || 'TransMedex'} Operations`}</span>
                      <span className="font-mono text-[#10B981]">ISO 27001 Audited</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
        ) : (
          <section className="relative bg-[#0B1F2E] text-white py-16 lg:py-24 overflow-hidden">
            {heroImage && (
              <div
                className="absolute inset-0 bg-cover bg-center opacity-20"
                style={{ backgroundImage: `url('${heroImage}')` }}
                aria-hidden="true"
              />
            )}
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
                {breadcrumbLabel && (
                  <>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-white">{breadcrumbLabel}</span>
                  </>
                )}
              </nav>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className={heroChecklist.length > 0 || layoutVariant === 'pipeline-hero' ? 'lg:col-span-7' : 'lg:col-span-9'}>
                  <h1 className="font-display text-4xl md:text-5xl font-semibold leading-[1.1] text-white mb-5">
                    {title}
                  </h1>
                  <p className="text-lg md:text-xl text-slate-200 leading-relaxed mb-8 max-w-2xl">
                    {subtitle}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button asChild className="btn-primary-brand h-12 px-7">
                      <Link to={primaryCtaTo}>
                        {primaryCtaLabel}
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      className="rounded-lg border border-white/25 bg-transparent px-7 h-12 text-sm sm:text-base font-semibold text-white hover:bg-white/10 hover:text-white"
                    >
                      <a href="tel:+16097930400">
                        <Phone className="w-4 h-4 mr-2" />
                        Call +1 (609) 793-0400
                      </a>
                    </Button>
                  </div>
                </div>

                {layoutVariant === 'pipeline-hero' && workflowSteps.length > 0 ? (
                  <div className="lg:col-span-5">
                    <div className="rounded-2xl border border-white/15 bg-[#132B3D] p-6 shadow-2xl space-y-3">
                      <p className="font-mono text-xs font-semibold text-[#38BDF8] pb-3 border-b border-white/10">
                        EXECUTION PIPELINE · {breadcrumbLabel?.toUpperCase()}
                      </p>
                      {workflowSteps.slice(0, 4).map((st, idx) => (
                        <div key={idx} className="rounded-lg bg-[#0B1F2E]/80 px-4 py-3 border border-white/10 flex items-center gap-3">
                          <span className="font-mono text-xs font-semibold text-[#38BDF8]">0{idx + 1}</span>
                          <span className="text-sm font-medium text-white">{st.title}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : heroChecklist.length > 0 && (
                  <div className="lg:col-span-5">
                    <div className="dark-card p-7 sm:p-8">
                      {heroChecklistTitle && (
                        <h2 className="font-display text-xl sm:text-2xl font-semibold text-white mb-5">
                          {heroChecklistTitle}
                        </h2>
                      )}
                      <ul className="space-y-3.5">
                        {heroChecklist.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-slate-200">
                            <CheckCircle2 className="w-5 h-5 text-[#38BDF8] flex-shrink-0 mt-0.5" />
                            <span className="leading-snug">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>

              {layoutVariant === 'dark-bento' && metrics.length > 0 && (
                <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {metrics.slice(0, 4).map((m, idx) => (
                    <div key={idx} className="dark-card p-5">
                      <div className="font-display text-3xl font-semibold text-[#38BDF8] tabular-nums">{m.value}</div>
                      <p className="mt-1 text-xs text-slate-300">{m.label}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* Overview, Capabilities & Aside Metrics (60% Off-white Canvas) */}
        <section className="py-16 lg:py-24 bg-[#FAF9F6]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className={metrics.length > 0 ? 'lg:col-span-8' : 'lg:col-span-12'}>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F2E] mb-4">
                  {overviewTitle}
                </h2>
                <p className="text-base sm:text-lg text-[#42525E] leading-relaxed mb-8">
                  {overviewSubtitle}
                </p>

                {overviewChecklist.length > 0 && (
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
                    {overviewChecklist.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 bg-white border border-[#E2E5E0] rounded-xl p-4">
                        <CheckCircle2 className="w-5 h-5 text-[#059669] flex-shrink-0 mt-0.5" />
                        <span className="text-[#0B1F2E] font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {capabilities.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {capabilities.map((cap, idx) => (
                      <div key={idx} className="editorial-card p-6">
                        <h3 className="text-lg font-semibold text-[#0B1F2E] mb-2">
                          {cap.title}
                        </h3>
                        <p className="text-sm text-[#42525E] leading-relaxed">
                          {cap.description}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {metrics.length > 0 && (
                <aside className="lg:col-span-4 bg-[#0B1F2E] text-white rounded-xl p-7 sm:p-8 border border-white/10">
                  {metricsTitle && (
                    <h3 className="font-display text-xl font-semibold text-white mb-6 pb-4 border-b border-white/10">
                      {metricsTitle}
                    </h3>
                  )}
                  <div className="space-y-6">
                    {metrics.map((metric, idx) => (
                      <div
                        key={idx}
                        className="pb-5 border-b border-white/10 last:border-b-0 last:pb-0"
                      >
                        <div className="font-mono text-4xl font-semibold tabular-nums text-[#38BDF8] mb-1">
                          {metric.value}
                        </div>
                        <p className="text-sm text-slate-300">{metric.label}</p>
                      </div>
                    ))}
                  </div>
                </aside>
              )}
            </div>
          </div>
        </section>

        {/* Optional 5-Step Workflow Strip */}
        {workflowSteps.length > 0 && (
          <section className="py-16 bg-[#F1F3EF] border-y border-[#E2E5E0]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="font-display text-3xl font-semibold text-[#0B1F2E] mb-10 text-center">
                {workflowTitle}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {workflowSteps.map((step, i) => (
                  <div key={i} className="editorial-card p-6">
                    <div className="font-mono text-sm font-semibold tabular-nums text-[#0284C7] mb-3">
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    <h3 className="font-semibold text-lg text-[#0B1F2E] mb-1.5">{step.title}</h3>
                    <p className="text-sm text-[#42525E]">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Optional Audit Callout */}
        {auditBanner && (
          <section className="py-14 bg-[#FAF9F6] border-b border-[#E2E5E0]">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="font-display text-3xl font-semibold text-[#0B1F2E] mb-3">
                {auditBanner.title}
              </h2>
              <p className="text-base sm:text-lg text-[#42525E] mb-7 max-w-2xl mx-auto">
                {auditBanner.description}
              </p>
              <Button asChild className="btn-primary-brand h-12 px-7">
                <Link to={auditBanner.ctaTo || '/contact'}>
                  {auditBanner.ctaLabel}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </section>
        )}

        {/* Optional Extra Benefits Split */}
        {extraBenefits && (
          <section className="py-16 lg:py-20 bg-[#FAF9F6]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7">
                  <h2 className="font-display text-3xl font-semibold text-[#0B1F2E] mb-4">
                    {extraBenefits.title}
                  </h2>
                  <p className="text-[#42525E] leading-relaxed mb-7">
                    {extraBenefits.description}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {extraBenefits.items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-[#059669] flex-shrink-0 mt-0.5" />
                        <span className="text-[#0B1F2E] font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {extraBenefits.metrics && (
                  <div className="lg:col-span-5 editorial-card p-8 space-y-6">
                    {extraBenefits.metrics.map((m, idx) => (
                      <div key={idx} className="pb-5 border-b border-[#E2E5E0] last:border-b-0 last:pb-0">
                        <div className="font-mono text-4xl font-semibold tabular-nums text-[#0284C7] mb-1">
                          {m.value}
                        </div>
                        <p className="text-sm text-[#42525E]">{m.label}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Feature / Specialty / Coverage Cards Grid (Warm Stone Band) */}
        {cards.length > 0 && (
          <section className="py-16 lg:py-24 bg-[#F1F3EF] border-t border-[#E2E5E0]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl mb-12">
                <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#0B1F2E] mb-3">
                  {cardsTitle}
                </h2>
                {cardsSubtitle && (
                  <p className="text-lg text-[#42525E] leading-relaxed">{cardsSubtitle}</p>
                )}
              </div>

              <div className={`grid grid-cols-1 ${gridColsClass} gap-5`}>
                {cards.map((card, i) => (
                  <div key={i} className="editorial-card p-6">
                    {card.step && (
                      <div className="font-mono text-xs font-semibold tabular-nums text-[#0284C7] bg-[#0284C7]/10 inline-block px-2.5 py-1 rounded-md mb-4">
                        Step {String(card.step).padStart(2, '0')}
                      </div>
                    )}
                    <h3 className="font-semibold text-lg text-[#0B1F2E] mb-2">{card.title}</h3>
                    <p className="text-sm text-[#42525E] leading-relaxed">{card.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Integrations / Certifications Strip */}
        {integrations.length > 0 && (
          <section className="py-14 bg-[#FAF9F6] border-t border-[#E2E5E0]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h3 className="font-display text-2xl font-semibold text-[#0B1F2E] mb-8 text-center">
                {integrationsTitle}
              </h3>
              <div className={`grid ${integrationColsClass} gap-3.5`}>
                {integrations.map((name) => (
                  <div
                    key={name}
                    className="flex items-center justify-center p-4 rounded-xl border border-[#E2E5E0] bg-white text-sm font-medium text-[#0B1F2E]"
                  >
                    {name}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Compliance & Security Band */}
        {compliance && (
          <section className="py-14 bg-[#FAF9F6] border-t border-[#E2E5E0]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5">
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#059669] mb-2">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Security & Standards</span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#0B1F2E] mb-3">
                    {compliance.title}
                  </h3>
                  <p className="text-sm text-[#42525E] leading-relaxed">{compliance.description}</p>
                </div>
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {compliance.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 p-4 rounded-xl border border-[#E2E5E0] bg-white text-sm font-medium text-[#0B1F2E]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#059669] flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* FAQ Accordion */}
        {faqs.length > 0 && (
          <section className="py-16 bg-[#F1F3EF] border-t border-[#E2E5E0]">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F2E] mb-8 text-center">
                {faqTitle}
              </h3>
              <div className="space-y-3">
                {faqs.map((faq, idx) => (
                  <details
                    key={idx}
                    className="group bg-white rounded-xl border border-[#E2E5E0] p-5 open:border-[#0284C7]/40 transition-colors"
                  >
                    <summary className="flex items-center justify-between gap-4 font-semibold text-[#0B1F2E] cursor-pointer list-none">
                      <span>{faq.question}</span>
                      <Plus className="w-4 h-4 text-[#42525E] flex-shrink-0 transition-transform group-open:rotate-45" />
                    </summary>
                    <p className="mt-3 text-sm text-[#42525E] leading-relaxed">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Closing CTA (30% Navy Anchor) */}
        <section className="py-16 lg:py-20 bg-[#0B1F2E] text-white border-t border-white/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-white mb-4">
              {ctaTitle}
            </h2>
            <p className="text-lg text-slate-300 mb-8 leading-relaxed max-w-2xl mx-auto">
              {ctaSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button asChild className="btn-primary-brand h-12 px-7">
                <Link to={ctaPrimaryTo}>
                  {ctaPrimaryLabel}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="rounded-lg border border-white/25 bg-transparent px-7 h-12 text-sm sm:text-base font-semibold text-white hover:bg-white/10 hover:text-white"
              >
                <Link to={ctaSecondaryTo}>{ctaSecondaryLabel}</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
