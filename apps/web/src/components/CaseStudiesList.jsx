import React from 'react';
import { caseStudies } from '@/data/caseStudiesData.js';

function MetricsCard({ bullets }) {
  return (
    <div className="rounded-xl border border-[#E2E5E0] bg-[#FAF9F6] p-5">
      <h4 className="text-sm font-semibold text-[#0B1F2E] mb-3">Key Metrics</h4>
      <ul className="space-y-3 text-sm text-[#42525E]">
        {bullets.map((b, i) => (
          <li key={i} className="border-b border-[#E2E5E0] pb-2.5 last:border-b-0 last:pb-0">
            <strong className="block text-[#0B1F2E] font-semibold">{b.title}</strong>
            <span>{b.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Gallery({ images }) {
  return (
    <div className="mt-6 grid grid-cols-2 gap-3">
      {images.map((src, i) => (
        <img key={i} src={src} alt={`Case study visual ${i + 1}`} className="w-full h-28 object-cover rounded-lg border border-[#E2E5E0]" loading="lazy" decoding="async" />
      ))}
    </div>
  );
}

export default function CaseStudiesList() {
  return (
    <div className="space-y-12">
      {caseStudies.map((c) => (
        <article key={c.slug} className="rounded-xl overflow-hidden bg-white border border-[#E2E5E0] shadow-sm">
          <div className="w-full h-56 border-b border-[#E2E5E0] bg-[#F1F3EF]">
            <img src={c.heroImage} alt={c.heroTitle} className="w-full h-full object-cover" loading="lazy" decoding="async" />
          </div>

          <div className="grid gap-8 lg:grid-cols-3 p-6 sm:p-10">
            <div className="lg:col-span-2">
              <span className="inline-block text-xs font-semibold text-[#0284C7] bg-[#0284C7]/10 px-2.5 py-1 rounded-md">
                {c.tag}
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-semibold text-[#0B1F2E] leading-tight">{c.heroTitle}</h2>
              <p className="mt-3 text-[#42525E] leading-relaxed">{c.heroSubtitle}</p>

              <h3 className="mt-6 text-lg font-semibold text-[#0B1F2E]">{c.mainHeading}</h3>
              <p className="mt-2 text-[#42525E] whitespace-pre-line leading-relaxed">{c.mainBody}</p>

              {c.details && (
                <div className="mt-5 space-y-2.5 text-sm text-[#42525E]">
                  {c.details.map((d, i) => (
                    <p key={i}>{d}</p>
                  ))}
                </div>
              )}

              {c.gallery && <Gallery images={c.gallery} />}
            </div>

            <div className="lg:col-span-1">
              <MetricsCard bullets={c.bullets} />
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
