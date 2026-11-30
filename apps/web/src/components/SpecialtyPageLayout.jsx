import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, AlertCircle, ArrowRight, Phone, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

/**
 * Shared architectural layout for standalone medical specialty pages,
 * enforcing the 60-30-10 color hierarchy and clean editorial contrast.
 */
export default function SpecialtyPageLayout({
  breadcrumbLabel,
  title,
  subtitle,
  heroImage,
  challengesTitle,
  challengesIntro,
  challenges = [],
  solutionsTitle,
  solutionsIntro,
  solutions = [],
  proceduresTitle,
  proceduresSubtitle,
  procedures = [],
  ctaTitle,
  ctaSubtitle,
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#0B1F2E]">
      <Header />

      <main className="flex-grow">
        {/* Hero Section (30% Navy Anchor with editorial scrim) */}
        <section className="relative bg-[#0B1F2E] text-white py-16 lg:py-24 overflow-hidden">
          {heroImage && (
            <div
              className="absolute inset-0 bg-cover bg-center opacity-25"
              style={{ backgroundImage: `url('${heroImage}')` }}
              aria-hidden="true"
            />
          )}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0B1F2E] via-[#0B1F2E]/95 to-[#0B1F2E]/80"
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
              <Link to="/specialties" className="hover:text-white transition-colors">
                Specialties
              </Link>
              {breadcrumbLabel && (
                <>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                  <span className="text-white">{breadcrumbLabel}</span>
                </>
              )}
            </nav>

            <div className="max-w-3xl">
              <h1 className="font-display text-4xl md:text-5xl font-semibold leading-[1.1] text-white mb-6">
                {title}
              </h1>
              <p className="text-lg md:text-xl text-slate-200 leading-relaxed mb-8">
                {subtitle}
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button asChild className="btn-primary-brand h-12 px-7">
                  <Link to="/contact">
                    Schedule a Consultation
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
          </div>
        </section>

        {/* Challenges & Solutions Section (60% Off-white Canvas) */}
        <section className="py-16 lg:py-24 bg-[#FAF9F6]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              <div className="editorial-card p-8 lg:p-10">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F2E] mb-4">
                  {challengesTitle}
                </h2>
                <p className="text-[#42525E] leading-relaxed mb-8">
                  {challengesIntro}
                </p>
                <ul className="space-y-4">
                  {challenges.map((challenge, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 pb-3.5 border-b border-[#E2E5E0] last:border-b-0 last:pb-0"
                    >
                      <AlertCircle className="w-5 h-5 text-[#B45309] flex-shrink-0 mt-0.5" />
                      <span className="text-[#0B1F2E] font-medium leading-snug">
                        {challenge}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="editorial-card p-8 lg:p-10">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F2E] mb-4">
                  {solutionsTitle}
                </h2>
                <p className="text-[#42525E] leading-relaxed mb-8">
                  {solutionsIntro}
                </p>
                <ul className="space-y-4">
                  {solutions.map((solution, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 pb-3.5 border-b border-[#E2E5E0] last:border-b-0 last:pb-0"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#059669] flex-shrink-0 mt-0.5" />
                      <span className="text-[#0B1F2E] font-medium leading-snug">
                        {solution}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Optional Procedures Section (Warm Stone Band) */}
        {procedures.length > 0 && (
          <section className="py-16 lg:py-24 bg-[#F1F3EF] border-t border-[#E2E5E0]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl mb-12">
                <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#0B1F2E] mb-4">
                  {proceduresTitle}
                </h2>
                <p className="text-lg text-[#42525E] leading-relaxed">
                  {proceduresSubtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {procedures.map((procedure, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-xl p-5 border border-[#E2E5E0] flex items-center gap-3.5 hover:border-[#0284C7]/40 transition-colors"
                  >
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#0284C7] bg-[#0284C7]/10 px-2.5 py-1 rounded-md">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <p className="text-[#0B1F2E] font-medium">{procedure}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Closing CTA (30% Navy Anchor) */}
        <section className="py-16 lg:py-20 bg-[#0B1F2E] text-white border-t border-white/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-white mb-5">
              {ctaTitle}
            </h2>
            <p className="text-lg text-slate-300 mb-8 leading-relaxed max-w-2xl mx-auto">
              {ctaSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button asChild className="btn-primary-brand h-12 px-8">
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
                <a href="tel:+16097930400">Call +1 (609) 793-0400</a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
