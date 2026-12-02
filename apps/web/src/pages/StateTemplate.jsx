import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Button } from '@/components/ui/button';
import { statesDataMap } from '@/data/statesData.js';
import { STATE_LAYOUT_COMPONENTS } from '@/components/StateLayouts.jsx';

export default function StateTemplate() {
  const { slug } = useParams();
  const normalizedSlug = (slug || '').toLowerCase().trim();
  const state = statesDataMap[normalizedSlug];

  if (!state) {
    return (
      <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#0B1F2E]">
        <Header />
        <main className="flex-grow flex items-center justify-center px-4 py-20">
          <div className="max-w-xl w-full rounded-2xl border border-[#E2E5E0] bg-white p-8 sm:p-10 text-center shadow-sm">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0284C7]">
              All 50 US States
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold text-[#0B1F2E]">
              State directory not found
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#42525E] leading-relaxed">
              TransMedex provides medical billing and revenue cycle management across all 50 US states. Browse our full 50-state directory or schedule a consultation.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
              <Button asChild className="btn-primary-brand">
                <Link to="/states">
                  <ArrowLeft className="w-4 h-4" /> View All 50 States
                </Link>
              </Button>
              <Button asChild variant="outline" className="btn-secondary-brand">
                <Link to="/contact">
                  Contact Us <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const LayoutComponent = STATE_LAYOUT_COMPONENTS[state.layoutVariant] || STATE_LAYOUT_COMPONENTS['coastal-editorial'];
  return <LayoutComponent {...state} />;
}
