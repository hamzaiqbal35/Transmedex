import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ShieldCheck, ShieldAlert, Phone, ChevronRight } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Button } from '@/components/ui/button';

/**
 * Shared architectural layout for EMR platform pages, enforcing the 60-30-10 color palette,
 * crisp photography framing, and editorial typography without duplicated markup.
 */
export default function EMRPageLayout({
  breadcrumbLabel,
  title,
  subtitle,
  primaryCtaLabel,
  secondaryCtaLabel = 'View Medical Billing',
  secondaryCtaTo = '/services/medical-billing',
  heroHighlights = [],
  certificationsBar = true,
  pillars = [],
  overviewTitle,
  overviewParagraphs = [],
  overviewBullets = [],
  overviewSubcards = [],
  overviewPrimaryCta,
  overviewSecondaryCta,
  heroImage,
  heroImageAlt,
  heroImageCaption = 'Direct HL7 / FHIR & EDI 837/835 billing workflow integration',
  secondaryImage,
  secondaryImageAlt,
  secondaryImageCaption = 'Real-time payer rule validation and specialty coding',
  cardsSectionTitle,
  cards = [],
  stepsTitle,
  stepsSubtitle,
  steps = [],
  metrics = [],
  metricsTitle,
  comparisonTitle,
  comparisonSubtitle,
  comparisonColumns,
  comparisonRows = [],
  specialties = [],
  specialtiesTitle,
  specialtiesSubtitle,
  pricingCard,
  processStepsTitle,
  processStepsSubtitle,
  processSteps = [],
  closingTitle,
  closingBody,
  closingPrimaryLabel = 'Get Started',
}) {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0B1F2E]">
      <Header />

      <main>
        {/* Hero (30% Navy) */}
        <section className="relative bg-[#0B1F2E] text-white py-16 lg:py-24 overflow-hidden">
          {heroImage && (
            <div
              className="absolute inset-0 bg-cover bg-center opacity-15"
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
              <Link to="/emr" className="hover:text-white transition-colors">
                EHR Platforms
              </Link>
              {breadcrumbLabel && (
                <>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                  <span className="text-white">{breadcrumbLabel}</span>
                </>
              )}
            </nav>

            <div className="grid gap-10 lg:grid-cols-12 items-center">
              <div className="lg:col-span-8">
                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.08] text-white">
                  {title}
                </h1>
                <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-300">
                  {subtitle}
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button asChild className="btn-primary-brand h-12 px-7">
                    <Link to="/contact">
                      {primaryCtaLabel} <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="rounded-lg border border-white/25 bg-transparent px-7 h-12 text-sm sm:text-base font-semibold text-white hover:bg-white/10 hover:text-white"
                  >
                    <Link to={secondaryCtaTo}>{secondaryCtaLabel}</Link>
                  </Button>
                </div>
              </div>

              {heroHighlights.length > 0 && (
                <div className="lg:col-span-4 grid gap-3">
                  {heroHighlights.map((item, idx) => (
                    <div key={idx} className="dark-card p-5">
                      {item.label && <p className="font-mono text-xs text-[#38BDF8] font-semibold">{item.label}</p>}
                      <p className="mt-1 text-xl font-semibold text-white">{item.value}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Compliance Strip */}
        {certificationsBar && (
          <section className="bg-[#132B3D] text-white border-y border-white/10 py-5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid gap-4 sm:grid-cols-3 text-center">
                <div>
                  <p className="text-xs text-slate-300">Security Standard</p>
                  <p className="mt-0.5 text-sm sm:text-base font-semibold">ISO 27001 Certified</p>
                </div>
                <div>
                  <p className="text-xs text-slate-300">Compliance</p>
                  <p className="mt-0.5 text-sm sm:text-base font-semibold">HIPAA &amp; HITRUST Ready</p>
                </div>
                <div>
                  <p className="text-xs text-slate-300">Workflow Integration</p>
                  <p className="mt-0.5 text-sm sm:text-base font-semibold">Native Platform Billing</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 5 Pillars Strip */}
        {pillars.length > 0 && (
          <section className="py-12 bg-white border-b border-[#E2E5E0]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {pillars.map((item) => (
                  <div key={item.title} className="rounded-xl border border-[#E2E5E0] bg-[#FAF9F6] p-5">
                    <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0284C7]/10 text-[#0284C7]">
                      {item.icon}
                    </div>
                    <p className="font-semibold text-sm text-[#0B1F2E]">{item.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Platform Overview + Real Clinical Photography */}
        <section className="py-16 sm:py-20 bg-[#FAF9F6] border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F2E]">
                  {overviewTitle}
                </h2>
                {overviewParagraphs.map((p, idx) => (
                  <p key={idx} className="text-[#42525E] leading-relaxed text-base">
                    {p}
                  </p>
                ))}
                {overviewBullets.length > 0 && (
                  <ul className="space-y-2.5 pt-2">
                    {overviewBullets.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base text-[#0B1F2E]">
                        <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {overviewSubcards.length > 0 && (
                  <div className="grid gap-4 sm:grid-cols-2 pt-3">
                    {overviewSubcards.map((sub) => (
                      <div key={sub.title} className="rounded-xl border border-[#E2E5E0] bg-white p-5">
                        <h3 className="font-semibold text-[#0B1F2E] text-base">{sub.title}</h3>
                        <p className="mt-2 text-sm text-[#42525E]">{sub.text}</p>
                      </div>
                    ))}
                  </div>
                )}
                <div className="pt-3 flex flex-wrap gap-3">
                  <Button asChild className="btn-primary-brand h-11 px-6">
                    <Link to="/contact">
                      {overviewPrimaryCta || 'Book a Free Demo'} <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                  {overviewSecondaryCta && (
                    <Button asChild variant="outline" className="btn-secondary-brand h-11 px-6">
                      <Link to="/services/medical-billing">{overviewSecondaryCta}</Link>
                    </Button>
                  )}
                </div>
              </div>

              {heroImage && (
                <div className="lg:col-span-6">
                  <div className="overflow-hidden rounded-2xl border border-[#E2E5E0] bg-[#0B1F2E] shadow-[0_24px_48px_-20px_rgba(11,31,46,0.22)]">
                    <img
                      src={heroImage}
                      alt={heroImageAlt}
                      className="w-full h-[280px] sm:h-[360px] object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="px-5 py-3.5 bg-[#0B1F2E] text-white flex items-center justify-between gap-3 border-t border-white/10">
                      <div className="flex items-center gap-2 text-xs text-slate-200">
                        <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                        <span>{heroImageCaption}</span>
                      </div>
                      <span className="font-mono text-[11px] font-semibold text-[#38BDF8] shrink-0">
                        HIPAA Encrypted
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Struggles / Offerings Cards */}
        {cards.length > 0 && (
          <section className="py-16 sm:py-20 bg-white border-b border-[#E2E5E0]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {cardsSectionTitle && (
                <h2 className="font-display text-3xl font-semibold text-[#0B1F2E] mb-10 max-w-3xl">
                  {cardsSectionTitle}
                </h2>
              )}
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {cards.map((item) => (
                  <div key={item.title} className="editorial-card p-6">
                    <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0284C7]/10 text-[#0284C7]">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-[#0B1F2E]">{item.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#42525E]">{item.description || item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 5-Step Onboarding */}
        {steps.length > 0 && (
          <section className="py-16 sm:py-20 bg-[#F1F3EF] border-b border-[#E2E5E0]">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-10">
                <h2 className="font-display text-3xl font-semibold text-[#0B1F2E]">{stepsTitle}</h2>
                {stepsSubtitle && <p className="mt-3 text-[#42525E] leading-relaxed">{stepsSubtitle}</p>}
              </div>

              <div className="space-y-4">
                {steps.map((item) => (
                  <div key={item.step} className="rounded-xl border border-[#E2E5E0] bg-white p-6 flex flex-col sm:flex-row sm:items-start gap-4">
                    <span className="font-mono text-xs font-semibold text-white bg-[#0B1F2E] px-3 py-1.5 rounded shrink-0">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-[#0B1F2E]">{item.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#42525E]">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Pricing Card Section */}
        {pricingCard && (
          <section className="py-16 sm:py-20 bg-white border-b border-[#E2E5E0]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid gap-10 lg:grid-cols-12 items-center rounded-2xl border border-[#E2E5E0] bg-[#FAF9F6] p-7 sm:p-10">
                <div className={secondaryImage ? 'lg:col-span-6' : 'lg:col-span-12'}>
                  <h2 className="font-display text-3xl font-semibold text-[#0B1F2E]">{pricingCard.heading}</h2>
                  <p className="mt-3 text-[#42525E] leading-relaxed">{pricingCard.subtext}</p>

                  <div className="mt-6 rounded-xl bg-[#0B1F2E] p-7 text-white">
                    <p className="font-mono text-xs font-semibold text-[#38BDF8]">ALL-IN-ONE RCM</p>
                    <h3 className="mt-2 font-display text-3xl font-semibold text-white">{pricingCard.fee}</h3>
                    <p className="mt-2 text-sm text-slate-300">{pricingCard.description}</p>
                    <ul className="mt-5 space-y-2.5 text-sm text-slate-200">
                      {pricingCard.features.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#38BDF8] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <Button asChild className="mt-7 w-full btn-primary-brand h-11">
                      <Link to="/contact">Get Pricing Details</Link>
                    </Button>
                  </div>
                </div>

                {secondaryImage && (
                  <div className="lg:col-span-6 overflow-hidden rounded-xl border border-[#E2E5E0] bg-[#0B1F2E] shadow-sm">
                    <img
                      src={secondaryImage}
                      alt={secondaryImageAlt}
                      className="w-full h-[300px] sm:h-[380px] object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="px-5 py-3 bg-[#0B1F2E] text-xs text-slate-200 flex items-center justify-between border-t border-white/10">
                      <span>{secondaryImageCaption}</span>
                      <span className="font-mono text-[#10B981]">98.9% Clean Claims</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Dark Navy Metrics Band */}
        {metrics.length > 0 && (
          <section className="py-16 bg-[#0B1F2E] text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {metricsTitle && (
                <h2 className="font-display text-3xl font-semibold text-white mb-10 text-center">{metricsTitle}</h2>
              )}
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {metrics.map((metric) => (
                  <div key={metric.label} className="dark-card p-6 text-center">
                    <div className="font-display text-3xl sm:text-4xl font-semibold text-[#38BDF8] tabular-nums">{metric.value}</div>
                    <p className="mt-2 text-sm text-slate-300">{metric.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Comparison Table */}
        {comparisonRows.length > 0 && (
          <section className="py-16 sm:py-20 bg-white border-b border-[#E2E5E0]">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mb-8">
                <h2 className="font-display text-3xl font-semibold text-[#0B1F2E]">{comparisonTitle}</h2>
                {comparisonSubtitle && <p className="mt-3 text-[#42525E]">{comparisonSubtitle}</p>}
              </div>

              <div className="overflow-x-auto rounded-xl border border-[#E2E5E0]">
                <table className="min-w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#0B1F2E] text-white">
                      {comparisonColumns.map((col) => (
                        <th key={col} className="px-5 py-3.5 text-left font-semibold">{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E5E0]">
                    {comparisonRows.map((row) => (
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
        )}

        {/* Specialties Supported */}
        {specialties.length > 0 && (
          <section className="py-16 sm:py-20 bg-[#FAF9F6] border-b border-[#E2E5E0]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid gap-10 lg:grid-cols-12 items-center">
                <div className={secondaryImage && !pricingCard ? 'lg:col-span-7' : 'lg:col-span-12'}>
                  <h2 className="font-display text-3xl font-semibold text-[#0B1F2E]">{specialtiesTitle}</h2>
                  {specialtiesSubtitle && <p className="mt-3 text-[#42525E]">{specialtiesSubtitle}</p>}
                  <div className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                    {specialties.map((item) => (
                      <div key={item} className="rounded-xl border border-[#E2E5E0] bg-white px-4 py-3.5 text-sm font-semibold text-[#0B1F2E]">
                        {item}
                      </div>
                    ))}
                  </div>
                  <div className="mt-8">
                    <Button asChild className="btn-primary-brand">
                      <Link to="/specialties">View More Specialties <ArrowRight className="w-4 h-4" /></Link>
                    </Button>
                  </div>
                </div>

                {secondaryImage && !pricingCard && (
                  <div className="lg:col-span-5 overflow-hidden rounded-2xl border border-[#E2E5E0] bg-[#0B1F2E] shadow-sm">
                    <img
                      src={secondaryImage}
                      alt={secondaryImageAlt}
                      className="w-full h-[260px] sm:h-[300px] object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="px-5 py-3 bg-[#0B1F2E] text-xs text-slate-200 flex items-center justify-between border-t border-white/10">
                      <span>{secondaryImageCaption}</span>
                      <span className="font-mono text-[#38BDF8]">Specialty Coding</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Process Steps */}
        {processSteps.length > 0 && (
          <section className="py-16 bg-white border-b border-[#E2E5E0]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl mb-10">
                <h2 className="font-display text-3xl font-semibold text-[#0B1F2E]">{processStepsTitle}</h2>
                {processStepsSubtitle && <p className="mt-3 text-[#42525E]">{processStepsSubtitle}</p>}
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {processSteps.map((step, index) => (
                  <div key={step} className="rounded-xl border border-[#E2E5E0] bg-[#FAF9F6] p-5">
                    <span className="font-mono text-xs font-semibold text-[#0284C7] bg-[#0284C7]/10 px-2.5 py-1 rounded">
                      0{index + 1}
                    </span>
                    <h3 className="mt-3 text-base font-semibold text-[#0B1F2E]">{step}</h3>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Security & Closing CTA */}
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-[#E2E5E0] bg-[#FAF9F6] p-7 sm:p-10 grid gap-8 lg:grid-cols-12 items-center">
              <div className="lg:col-span-6">
                <h2 className="font-display text-3xl font-semibold text-[#0B1F2E]">
                  {closingTitle || 'Certifications behind every account'}
                </h2>
                <p className="mt-3 text-[#42525E] leading-relaxed">
                  {closingBody || 'TransMedex pairs ISO 27001 and HIPAA security controls with certified medical coding and daily A/R oversight.'}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button asChild className="btn-primary-brand h-11 px-6">
                    <Link to="/contact">{closingPrimaryLabel} <ArrowRight className="w-4 h-4" /></Link>
                  </Button>
                  <a
                    href="tel:+16097930400"
                    className="btn-secondary-brand h-11 px-5 tabular-nums"
                  >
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
      </main>

      <Footer />
    </div>
  );
}
