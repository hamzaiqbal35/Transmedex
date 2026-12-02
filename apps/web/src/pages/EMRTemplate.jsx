import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import EMRPageLayout from '@/components/EMRPageLayout.jsx';
import { LAYOUT_COMPONENTS } from '@/components/EMRLayouts.jsx';
import { Button } from '@/components/ui/button';
import { emrPlatformsMap } from '@/data/emrPlatformsData.js';

export default function EMRTemplate() {
  const { slug } = useParams();
  const normalizedSlug = (slug || '').toLowerCase().trim();
  const platform = emrPlatformsMap[normalizedSlug];

  if (!platform) {
    return (
      <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#0B1F2E]">
        <Header />
        <main className="flex-grow flex items-center justify-center px-4 py-20">
          <div className="max-w-xl w-full rounded-2xl border border-[#E2E5E0] bg-white p-8 sm:p-10 text-center shadow-sm">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0284C7]">
              EHR Integration Directory
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold text-[#0B1F2E]">
              Platform not found
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#42525E] leading-relaxed">
              We support 33+ EHR and practice management platforms—including custom and on-premise deployments. Browse our supported platforms or speak with an onboarding engineer.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
              <Button asChild className="btn-primary-brand">
                <Link to="/emr">
                  <ArrowLeft className="w-4 h-4" /> All EHR Platforms
                </Link>
              </Button>
              <Button asChild variant="outline" className="btn-secondary-brand">
                <Link to="/contact">
                  Request Custom EHR Support <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const LayoutComponent = LAYOUT_COMPONENTS[platform.layoutVariant] || EMRPageLayout;
  return <LayoutComponent {...platform} />;
}
