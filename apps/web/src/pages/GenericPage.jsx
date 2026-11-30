import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import CaseStudiesList from '@/components/CaseStudiesList.jsx';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle } from 'lucide-react';

const formatTitle = (slug) =>
  slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

function GenericPage({ categoryOverride }) {
  const params = useParams();
  const category = categoryOverride || params.category || 'Page';
  const slug = params.slug || categoryOverride || 'overview';
  const pageTitle = formatTitle(slug);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#0B1F2E]">
      <Header />

      <main className="flex-grow py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#E2E5E0] bg-white p-7 sm:p-12 shadow-sm">
            <div className="mb-8 border-b border-[#E2E5E0] pb-6">
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0B1F2E]">
                {pageTitle}
              </h1>
              <p className="mt-4 max-w-3xl text-base sm:text-lg leading-relaxed text-[#42525E]">
                Discover how TransMedex supports {pageTitle.toLowerCase()} with certified medical billing, clean claims submission, and dedicated revenue cycle oversight.
              </p>
            </div>

            {slug === 'case-studies' ? (
              <div className="mt-6">
                <CaseStudiesList />
              </div>
            ) : (
              <div className="grid gap-8 lg:grid-cols-2">
                <div className="space-y-5 rounded-xl border border-[#E2E5E0] bg-[#FAF9F6] p-6 sm:p-7">
                  <h2 className="font-display text-2xl font-semibold text-[#0B1F2E]">What TransMedex delivers</h2>
                  <p className="text-[#42525E] leading-relaxed text-sm sm:text-base">
                    Our billing pods operate directly inside your existing EHR platform to eliminate coding bottlenecks, tighten A/R cycles, and prevent avoidable denials.
                  </p>
                  <ul className="space-y-3 text-sm sm:text-base text-[#0B1F2E]">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
                      <span>Clean claims and AAPC-certified specialty coding</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
                      <span>Faster reimbursement and transparent monthly reporting</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
                      <span>Dedicated account managers aligned to {category.replace('-', ' ')}</span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-5 rounded-xl border border-[#E2E5E0] bg-white p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-[#0B1F2E]">Speak with a specialist</h2>
                    <p className="mt-3 text-[#42525E] leading-relaxed text-sm sm:text-base">
                      Ready to evaluate your practice collections or schedule a complimentary A/R audit? Connect with our billing team today.
                    </p>
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row pt-4">
                    <Button asChild className="btn-primary-brand">
                      <Link to="/contact">
                        Contact Us <ArrowRight className="w-4 h-4" />
                      </Link>
                    </Button>
                    <Button asChild variant="outline" className="btn-secondary-brand">
                      <Link to="/services">Explore Our Services</Link>
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default GenericPage;
