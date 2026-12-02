import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { statesDataMap } from '@/data/statesData.js';

const flagshipStateImages = {
  'California': '/images/states/ca-hero.jpg',
  'Delaware': '/images/states/de-hero.jpg',
  'Florida': '/images/states/fl-hero.jpg',
  'Nevada': '/images/states/nv-hero.jpg',
  'New Jersey': '/images/states/nj-hero.jpg',
  'New York': '/images/states/ny-hero.jpg',
  'Pennsylvania': '/images/states/pa-hero.jpg',
  'Texas': '/images/states/tx-hero.jpg',
};

const specificStatesData = [
  { name: 'Texas', desc: "Boost your practice's revenue with expert medical billing services in Texas and achieve 99% accurate claim submissions." },
  { name: 'California', desc: 'Comprehensive medical billing services in California aligned with local payers and Medi-Cal compliance.' },
  { name: 'Florida', desc: 'Dedicated RCM services in Florida designed to accelerate commercial, Medicare, and PIP collections.' },
  { name: 'New York', desc: 'Reliable medical billing services in New York ensuring clean claim processing and state regulatory compliance.' },
  { name: 'New Jersey', desc: 'Optimize revenue cycle management in New Jersey with prompt-pay tracking and minimal denials.' },
  { name: 'Delaware', desc: 'Expert medical billing services in Delaware helping practices maintain 99% clean claim accuracy.' },
  { name: 'Pennsylvania', desc: 'Complete revenue cycle management in Pennsylvania reducing denials and administrative overhead.' },
  { name: 'Nevada', desc: 'Partner with TransMedex in Nevada for up to 30% improvement in net collections.' },
];

const allStatesList = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware', 'Florida', 'Georgia',
  'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland',
  'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey',
  'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina',
  'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming',
];

const statesData = allStatesList.map((stateName) => {
  const slug = stateName.toLowerCase().replace(/\s+/g, '-');
  const specificData = specificStatesData.find((s) => s.name === stateName);
  const stateEntry = statesDataMap[slug];
  return {
    name: stateName,
    path: `/states/${slug}`,
    desc: specificData
      ? specificData.desc
      : stateEntry?.tagline || `Optimize revenue cycle management with TransMedex medical billing services in ${stateName}.`,
    image: flagshipStateImages[stateName] || stateEntry?.heroImage || 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=600&q=80',
  };
});

export default function StatesMainPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0B1F2E]">
      <Header />

      {/* Hero */}
      <section className="bg-[#FAF9F6] py-14 sm:py-20 border-b border-[#E2E5E0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-12 items-center gap-10">
          <div className="md:col-span-7">
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#0B1F2E] leading-[1.1]">
              Medical billing services across all 50 US states.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#42525E] leading-relaxed max-w-xl">
              From local Medicaid rules and state prompt-pay laws to commercial payer negotiations, our billing teams stay current in every jurisdiction.
            </p>
          </div>
          <div className="md:col-span-5 overflow-hidden rounded-2xl border border-[#E2E5E0] bg-white shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1024&q=80"
              alt="United States coverage"
              className="w-full h-64 object-cover"
              loading="eager"
              decoding="async"
            />
          </div>
        </div>
      </section>

      <main className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F2E] mb-3">
              States Served by TransMedex
            </h2>
            <p className="text-[#42525E] text-base leading-relaxed">
              Select your state to explore local payer coverage, compliance support, and dedicated billing workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {statesData.map((state) => (
              <div
                key={state.name}
                onClick={() => navigate(state.path)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate(state.path);
                  }
                }}
                className="group editorial-card overflow-hidden flex flex-col cursor-pointer"
              >
                <div className="h-44 overflow-hidden bg-[#F1F3EF]">
                  <img
                    src={state.image}
                    alt={`${state.name} landmark`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-[#0B1F2E] group-hover:text-[#0284C7] transition-colors text-lg font-semibold mb-2">
                    {state.name}
                  </h3>
                  <p className="text-[#42525E] text-sm leading-relaxed mb-5 flex-grow">
                    {state.desc}
                  </p>
                  <span className="text-[#0284C7] font-semibold text-sm flex items-center gap-1.5">
                    Explore {state.name} billing <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
