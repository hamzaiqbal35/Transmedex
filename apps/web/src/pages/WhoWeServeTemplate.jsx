import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle, ChevronDown, ChevronUp, Activity, ShieldCheck, TrendingUp,
  Stethoscope, Heart, Brain, Bone, Pill, Baby,
  BadgeCheck, Zap, ArrowRight, Phone, Clock, Award, Star, HeartHandshake
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

function WhoWeServeTemplate({
  heroTitle,
  heroSubtitle,
  heroFeatures,
  heroImage,
  mainContentTitle,
  mainContentHeading,
  mainContentText1,
  mainContentText2,
  mainContentBullets,
  ribbonTitle,
  ribbonSubtitle,
  ribbonItems,
  rcmTabs,
  pricingLeftHeading,
  pricingSubtitle,
  pricingText,
  pricingBullets,
  pricingCardTitle,
  pricingCardFee,
  pricingCardDescription,
  pricingCardFeatures,
  faqs,
}) {
  const [activeTab, setActiveTab] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const toggleFaq = (index) => setOpenFaqIndex(openFaqIndex === index ? null : index);

  const defaultStats = [
    { value: '$500M+', label: 'Value of claims processed' },
    { value: '24', label: 'Average A/R days' },
    { value: '48 Hrs', label: 'Turnaround time' },
    { value: '99%', label: 'Client retention' },
    { value: '2.7M', label: 'Claims processed' },
    { value: '98%', label: 'First-pass clean claims' },
    { value: '5–10%', label: 'Revenue lift baseline' },
    { value: '30%', label: 'Reduction in aged A/R' },
  ];

  const specialties = [
    { name: 'OB/GYN', icon: Baby },
    { name: 'Neurology', icon: Brain },
    { name: 'Orthopedics', icon: Bone },
    { name: 'Podiatry', icon: Stethoscope },
    { name: 'Cardiology', icon: Heart },
    { name: 'Nephrology', icon: Activity },
    { name: 'Psychiatry', icon: Brain },
    { name: 'Primary Care', icon: Stethoscope },
    { name: 'Endocrinology', icon: Activity },
    { name: 'Internal Medicine', icon: Stethoscope },
    { name: 'Pain Management', icon: Pill },
    { name: 'Infectious Disease', icon: ShieldCheck },
  ];

  const ehrs = ['eClinicalWorks', 'AdvancedMD', 'NextGen', 'athenahealth', 'CareCloud', 'Epic'];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#0B1F2E] overflow-x-clip">
      <Header />

      <main className="flex-grow">
        {/* Hero */}
        <section className="relative py-16 lg:py-24 bg-[#0B1F2E] text-white overflow-hidden">
          <div
            className="absolute inset-0 z-0 bg-cover bg-center opacity-25"
            style={{ backgroundImage: `url('${heroImage || 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1600&q=80'}')` }}
          />
          <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#0B1F2E] via-[#0B1F2E]/95 to-[#0B1F2E]/80" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 xl:gap-14 items-center">
              <div className="xl:col-span-7">
                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl xl:text-[3.25rem] font-semibold leading-[1.08] mb-5 text-white">
                  {heroTitle}
                </h1>

                <p className="text-base sm:text-lg text-slate-300 mb-7 max-w-xl leading-relaxed">
                  {heroSubtitle}
                </p>

                <ul className="space-y-3 mb-8">
                  {heroFeatures.slice(0, 4).map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-200 text-sm sm:text-[15px]">
                      <CheckCircle className="w-5 h-5 text-[#38BDF8] shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-white">{feature.title}:</strong> {feature.description}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2.5">
                  {[
                    { icon: ShieldCheck, label: 'ISO 27001 Certified' },
                    { icon: BadgeCheck, label: 'HIPAA Compliant' },
                    { icon: Award, label: 'AAPC Certified' },
                  ].map((b, i) => {
                    const Icon = b.icon;
                    return (
                      <div key={i} className="flex items-center gap-2 bg-[#132B3D] border border-white/15 rounded-lg px-3.5 py-2">
                        <Icon className="w-4 h-4 text-[#38BDF8]" />
                        <span className="text-xs sm:text-sm font-semibold">{b.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="xl:col-span-5">
                <div className="bg-[#132B3D] border border-white/15 rounded-2xl p-6 sm:p-8 shadow-xl">
                  <div className="flex items-center gap-3.5 mb-5">
                    <div className="w-11 h-11 rounded-lg bg-[#0284C7] flex items-center justify-center shrink-0">
                      <HeartHandshake className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-[#38BDF8] font-semibold">Free Consultation</p>
                      <h3 className="text-lg sm:text-xl font-semibold text-white">Request a Practice Audit</h3>
                    </div>
                  </div>

                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    Connect with our specialty billing team for a complimentary A/R review and transparent collections forecast.
                  </p>

                  <div className="grid grid-cols-2 gap-2.5 mb-6">
                    {[
                      { icon: Clock, label: '24-hr response' },
                      { icon: Zap, label: 'Fast onboarding' },
                      { icon: Star, label: '99% retention' },
                      { icon: TrendingUp, label: 'Revenue +10–30%' },
                    ].map((w, i) => {
                      const Icon = w.icon;
                      return (
                        <div key={i} className="flex items-center gap-2 bg-[#0B1F2E]/80 border border-white/10 rounded-lg px-3 py-2.5">
                          <Icon className="w-4 h-4 text-[#38BDF8] shrink-0" />
                          <span className="text-xs font-medium text-slate-200">{w.label}</span>
                        </div>
                      );
                    })}
                  </div>

                  <Button asChild size="lg" className="w-full btn-primary-brand h-12 mb-3">
                    <Link to="/contact">
                      Get a Free Consultation <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>

                  <a
                    href="tel:+16097930400"
                    className="flex items-center justify-center gap-2 w-full h-11 rounded-lg border border-white/25 text-white font-semibold text-sm hover:bg-white/10 transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#38BDF8]" />
                    Call +1 (609) 793-0400
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Pillars */}
        <section className="py-14 sm:py-16 bg-white border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {heroFeatures.map((feature, i) => (
                <div key={i} className="editorial-card p-7">
                  <div className="w-11 h-11 rounded-lg bg-[#0284C7]/10 text-[#0284C7] flex items-center justify-center mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-[#0B1F2E] mb-2">{feature.title}</h3>
                  <p className="text-[#42525E] text-sm leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Main Content + Sidebar */}
        <section className="py-16 sm:py-20 bg-[#FAF9F6] border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F2E]">{mainContentTitle}</h2>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 items-start">
              <div className="xl:col-span-7 space-y-5">
                <h3 className="text-2xl font-semibold text-[#0B1F2E]">{mainContentHeading}</h3>
                <p className="text-[#42525E] leading-relaxed">{mainContentText1}</p>
                <p className="text-[#42525E] leading-relaxed">{mainContentText2}</p>

                <ul className="space-y-3 pt-4">
                  {mainContentBullets.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
                      <span className="text-[#0B1F2E] text-sm sm:text-base">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="xl:col-span-5">
                <div className="bg-[#0B1F2E] rounded-2xl p-8 text-white">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-11 h-11 rounded-lg bg-[#0284C7] flex items-center justify-center">
                      <HeartHandshake className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-[#38BDF8] font-semibold">Schedule a Demo</p>
                      <h3 className="text-xl font-semibold text-white">Talk to an Expert</h3>
                    </div>
                  </div>

                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    Speak with a TransMedex specialist aligned with your practice size and specialty mix to pinpoint hidden revenue leaks.
                  </p>

                  <div className="space-y-2.5 mb-7 text-sm text-slate-200">
                    {['Free revenue cycle audit', 'Custom workflow review', 'Denial root-cause analysis', 'No-obligation proposal'].map((item, i) => (
                      <div key={i} className="flex items-center gap-2.5">
                        <CheckCircle className="w-4 h-4 text-[#38BDF8] shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  <Button asChild size="lg" className="w-full btn-primary-brand h-12 mb-3">
                    <Link to="/contact">Contact Us Now <ArrowRight className="w-4 h-4" /></Link>
                  </Button>

                  <a
                    href="tel:+16097930400"
                    className="flex items-center justify-center gap-2 w-full h-11 rounded-lg border border-white/25 text-white font-semibold text-sm hover:bg-white/10 transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#38BDF8]" />
                    +1 (609) 793-0400
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Specialties Grid */}
        <section className="py-16 sm:py-20 bg-white border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <h2 className="font-display text-3xl font-semibold text-[#0B1F2E] mb-3">
                Comprehensive billing across 40+ specialties
              </h2>
              <p className="text-[#42525E]">Dedicated coding pods aligned to your clinical procedures and payer contracts.</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
              {specialties.map((spec, i) => {
                const Icon = spec.icon;
                return (
                  <div key={i} className="flex items-center gap-3 bg-[#FAF9F6] p-4 rounded-xl border border-[#E2E5E0]">
                    <div className="w-9 h-9 rounded-lg bg-[#0284C7]/10 flex items-center justify-center text-[#0284C7] shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="font-semibold text-sm text-[#0B1F2E]">{spec.name}</span>
                  </div>
                );
              })}
            </div>

            <Button asChild className="btn-primary-brand">
              <Link to="/specialties">View All Specialties <ArrowRight className="w-4 h-4" /></Link>
            </Button>
          </div>
        </section>

        {/* Numbers */}
        <section className="py-16 bg-[#0B1F2E] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl font-semibold text-center text-white mb-12">Our Performance in Numbers</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {defaultStats.map((stat, i) => (
                <div key={i} className="dark-card p-6">
                  <div className="font-display text-3xl sm:text-4xl font-semibold text-[#38BDF8] mb-1.5 tabular-nums">{stat.value}</div>
                  <div className="text-xs sm:text-sm font-medium text-slate-300">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Ribbon / Value Cards */}
        <section className="py-16 sm:py-20 bg-[#F1F3EF] border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <h2 className="font-display text-3xl font-semibold text-[#0B1F2E] mb-3">{ribbonTitle}</h2>
              {ribbonSubtitle && <p className="text-[#42525E]">{ribbonSubtitle}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              {ribbonItems.map((item, i) => (
                <div key={i} className="editorial-card p-7">
                  {item.icon && (
                    <div className="w-11 h-11 rounded-lg bg-[#0284C7]/10 text-[#0284C7] flex items-center justify-center mb-4">
                      {item.icon}
                    </div>
                  )}
                  <h3 className="text-lg font-semibold text-[#0B1F2E] mb-2">{item.title}</h3>
                  <p className="text-sm text-[#42525E] leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>

            <Button asChild className="btn-primary-brand">
              <Link to="/contact">Request Pricing <ArrowRight className="w-4 h-4" /></Link>
            </Button>
          </div>
        </section>

        {/* RCM Tabs */}
        <section className="py-16 sm:py-20 bg-white border-b border-[#E2E5E0]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl font-semibold text-center text-[#0B1F2E] mb-12">
              Full Spectrum Revenue Cycle Management
            </h2>

            <div className="grid grid-cols-1 xl:grid-cols-4 border border-[#E2E5E0] rounded-2xl overflow-hidden bg-white">
              <div className="bg-[#FAF9F6] xl:border-r border-b xl:border-b-0 border-[#E2E5E0] flex xl:flex-col flex-row overflow-x-auto">
                {rcmTabs.map((tab, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveTab(i)}
                    className={`text-left px-5 py-4 text-sm font-semibold transition-colors border-b xl:border-b border-r xl:border-r-0 border-[#E2E5E0] last:border-b-0 whitespace-nowrap xl:whitespace-normal ${
                      activeTab === i
                        ? 'bg-[#0B1F2E] text-white'
                        : 'text-[#42525E] hover:bg-[#F1F3EF] hover:text-[#0B1F2E]'
                    }`}
                  >
                    {tab.tabName}
                  </button>
                ))}
              </div>

              <div className="xl:col-span-3 p-6 sm:p-10 bg-white">
                <h3 className="text-2xl font-semibold text-[#0B1F2E] mb-3">{rcmTabs[activeTab].title}</h3>
                <p className="text-[#42525E] leading-relaxed mb-6">{rcmTabs[activeTab].text}</p>
                <ul className="space-y-3">
                  {rcmTabs[activeTab].bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
                      <span className="text-[#0B1F2E] text-sm sm:text-base">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Highlight */}
        <section className="py-16 sm:py-20 bg-[#FAF9F6] border-b border-[#E2E5E0]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl font-semibold text-center text-[#0B1F2E] mb-12">
              Transparent Revenue Cycle Pricing
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
              <div>
                <h3 className="text-2xl font-semibold text-[#0B1F2E] mb-4">{pricingLeftHeading || pricingSubtitle}</h3>
                {pricingText && <p className="text-[#42525E] leading-relaxed mb-6">{pricingText}</p>}
                {pricingBullets && (
                  <ul className="space-y-3.5">
                    {pricingBullets.map((bullet, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
                        <span className="text-[#0B1F2E] text-sm sm:text-base">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="bg-[#0B1F2E] rounded-2xl p-8 text-white">
                <div className="border-b border-white/15 pb-6 mb-6 text-center">
                  <h4 className="text-lg font-semibold mb-2 text-white">{pricingCardTitle}</h4>
                  <div className="font-mono text-3xl sm:text-4xl font-semibold text-[#38BDF8] tabular-nums">{pricingCardFee}</div>
                </div>
                <p className="mb-6 text-slate-300 text-sm leading-relaxed text-center">{pricingCardDescription}</p>
                <ul className="space-y-3 mb-8">
                  {pricingCardFeatures.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-slate-200">
                      <CheckCircle className="w-4 h-4 text-[#38BDF8] shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild className="w-full btn-primary-brand h-12">
                  <Link to="/contact">Get Custom Quote <ArrowRight className="w-4 h-4" /></Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* EHR Grid */}
        <section className="py-16 bg-white border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-3xl font-semibold text-[#0B1F2E] mb-3">EHR Platforms We Work Inside</h2>
            <p className="text-[#42525E] mb-10 max-w-2xl mx-auto">
              Clean claim submission inside your existing EHR—no migration or workflow disruption.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
              {ehrs.map((ehr) => (
                <div key={ehr} className="editorial-card flex items-center justify-center h-20 px-4">
                  <span className="font-semibold text-lg text-[#0B1F2E]">{ehr}</span>
                </div>
              ))}
            </div>

            <Button asChild className="btn-primary-brand">
              <Link to="/emr">Explore All EHRs <ArrowRight className="w-4 h-4" /></Link>
            </Button>
          </div>
        </section>

        {/* FAQs */}
        {faqs && faqs.length > 0 && (
          <section className="py-16 sm:py-20 bg-[#FAF9F6] border-b border-[#E2E5E0]">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="font-display text-3xl font-semibold text-center text-[#0B1F2E] mb-10">Frequently Asked Questions</h2>
              <div className="space-y-3">
                {faqs.map((faq, i) => (
                  <div key={i} className="bg-white border border-[#E2E5E0] rounded-xl overflow-hidden">
                    <button
                      onClick={() => toggleFaq(i)}
                      className="w-full flex items-center justify-between p-5 text-left hover:bg-[#FAF9F6] transition-colors"
                    >
                      <span className="font-semibold text-[#0B1F2E] pr-8 text-[15px]">{faq.question}</span>
                      {openFaqIndex === i ? (
                        <ChevronUp className="w-5 h-5 text-[#0284C7] shrink-0" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-[#42525E] shrink-0" />
                      )}
                    </button>
                    {openFaqIndex === i && (
                      <div className="px-5 pb-5 text-sm sm:text-base text-[#42525E] border-t border-[#E2E5E0] pt-4 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Bottom CTA */}
        <section className="py-16 sm:py-20 bg-[#0B1F2E] text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white mb-4">
              Ready to maximize your practice revenue?
            </h2>
            <p className="text-slate-300 text-base sm:text-lg mb-8 max-w-2xl mx-auto">
              Join 500+ physicians who trust TransMedex to keep clean claim rates high and A/R cycles short.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button asChild size="lg" className="btn-primary-brand h-12 px-8">
                <Link to="/contact">Schedule a Free Consultation <ArrowRight className="w-4 h-4" /></Link>
              </Button>
              <a
                href="tel:+16097930400"
                className="flex items-center justify-center gap-2 h-12 px-8 rounded-lg border border-white/25 text-white font-semibold text-sm sm:text-base hover:bg-white/10 transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#38BDF8]" />
                +1 (609) 793-0400
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default WhoWeServeTemplate;
