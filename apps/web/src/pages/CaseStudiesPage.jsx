import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ChevronRight, Phone, TrendingUp } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Button } from '@/components/ui/button';
import { caseStudies } from '@/data/caseStudiesData.js';

const FILTERS = ['All', 'Laboratory Billing', 'Nephrology', 'Pain Management', 'RCM Automation'];

export default function CaseStudiesPage() {
  const [selectedTag, setSelectedTag] = useState('All');

  const filtered = useMemo(() => {
    if (selectedTag === 'All') return caseStudies;
    return caseStudies.filter((c) => c.tag === selectedTag);
  }, [selectedTag]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#0B1F2E]">
      <Header />

      <main className="flex-grow">
        {/* Executive Navy Hero */}
        <section className="bg-[#0B1F2E] text-white py-14 lg:py-20 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-xs font-medium text-slate-300">
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-slate-300">Resources</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-white font-semibold">Case Studies</span>
            </nav>

            <div className="grid gap-8 lg:grid-cols-12 items-end">
              <div className="lg:col-span-8">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#132B3D] px-3.5 py-1 text-xs font-medium text-[#38BDF8] mb-4">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>Verified Client Revenue Outcomes</span>
                </span>
                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.08] text-white">
                  Proven revenue recovery across US medical practices.
                </h1>
                <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">
                  Explore how TransMedex billing pods clear aged A/R backlogs, eliminate specialty denials, and accelerate cash flow for labs, clinics, and multi-site groups.
                </p>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <Button asChild className="btn-primary-brand h-12 px-7">
                  <Link to="/contact">
                    Request Similar Results <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { val: '+16%', label: 'YoY laboratory revenue growth (Riceland)' },
                { val: '66%', label: 'Aged 60+ A/R backlog cut in 90 days (IKI)' },
                { val: '95 → <35', label: 'Days in A/R reduction (IPCC)' },
                { val: '88%', label: 'Reduction in claim denials (MD TruCare)' },
              ].map((stat) => (
                <div key={stat.label} className="dark-card p-5">
                  <div className="font-display text-2xl sm:text-3xl font-semibold text-[#38BDF8] tabular-nums">{stat.val}</div>
                  <p className="mt-1 text-xs text-slate-300">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Filter Bar + Case Study Cards */}
        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap gap-2 mb-10">
              {FILTERS.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                    selectedTag === tag
                      ? 'bg-[#0B1F2E] text-white'
                      : 'bg-white border border-[#E2E5E0] text-[#42525E] hover:border-[#0B1F2E] hover:text-[#0B1F2E]'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>

            <div className="space-y-10">
              {filtered.map((c, idx) => (
                <article
                  key={c.slug}
                  className="rounded-2xl border border-[#E2E5E0] bg-white overflow-hidden shadow-sm grid lg:grid-cols-12"
                >
                  <div className={`lg:col-span-5 relative bg-[#0B1F2E] min-h-[260px] ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <img
                      src={c.heroImage}
                      alt={c.heroTitle}
                      className="w-full h-full object-cover min-h-[260px] lg:max-h-[460px]"
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                    <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                      <span className="rounded-full bg-[#0B1F2E]/90 backdrop-blur px-3 py-1 text-xs font-semibold text-white">
                        {c.tag}
                      </span>
                      {c.metricBadge && (
                        <span className="rounded-full bg-[#10B981] px-3 py-1 text-xs font-semibold text-white">
                          {c.metricBadge}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className={`lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <div>
                      <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F2E] leading-tight">
                        {c.heroTitle}
                      </h2>
                      <p className="mt-3 text-[#42525E] leading-relaxed">{c.heroSubtitle}</p>

                      <div className="mt-6 grid gap-3 sm:grid-cols-3">
                        {c.details?.map((detail, dIdx) => {
                          const [label, ...rest] = detail.split(':');
                          return (
                            <div key={dIdx} className="rounded-xl border border-[#E2E5E0] bg-[#FAF9F6] p-4">
                              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0284C7]">
                                {label}
                              </p>
                              <p className="mt-1.5 text-xs sm:text-sm text-[#42525E] leading-relaxed">
                                {rest.join(':').trim()}
                              </p>
                            </div>
                          );
                        })}
                      </div>

                      <div className="mt-6 space-y-2">
                        {c.bullets?.slice(0, 3).map((b, bIdx) => (
                          <div key={bIdx} className="flex items-start gap-2.5 text-sm text-[#0B1F2E]">
                            <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                            <span>
                              {b.title && <strong>{b.title} </strong>}
                              <span className="text-[#42525E]">{b.text}</span>
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-7 pt-5 border-t border-[#E2E5E0] flex flex-wrap items-center justify-between gap-4">
                      <Button asChild className="btn-primary-brand h-10 px-5">
                        <Link to="/contact">
                          Schedule A/R Audit <ArrowRight className="w-4 h-4" />
                        </Link>
                      </Button>
                      <a href="tel:+16097930400" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F2E] hover:text-[#0284C7] tabular-nums">
                        <Phone className="w-4 h-4 text-[#0284C7]" /> +1 (609) 793-0400
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
