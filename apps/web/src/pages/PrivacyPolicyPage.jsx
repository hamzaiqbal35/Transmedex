import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ShieldCheck, Lock, Mail, Phone } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

const SECTIONS = [
  { id: 'overview', title: '1. Scope & Overview' },
  { id: 'hipaa-baa', title: '2. HIPAA & Protected Health Information' },
  { id: 'data-collected', title: '3. Information We Collect' },
  { id: 'how-we-use', title: '4. How We Use Information' },
  { id: 'security-controls', title: '5. Security & ISO 27001 Controls' },
  { id: 'analytics-cookies', title: '6. Cookies & Telemetry' },
  { id: 'sharing-disclosure', title: '7. Data Sharing & Subprocessors' },
  { id: 'retention-rights', title: '8. Retention & Your Privacy Rights' },
  { id: 'contact', title: '9. Privacy Officer Contact' },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#0B1F2E]">
      <Header />

      <main className="flex-grow">
        {/* Hero */}
        <section className="bg-[#0B1F2E] text-white py-14 lg:py-20 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="mb-5 flex items-center gap-1.5 text-xs font-medium text-slate-300"
            >
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-slate-300">Resources</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-white">Privacy Policy</span>
            </nav>

            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#132B3D] px-3.5 py-1 text-xs font-medium text-slate-200 mb-4">
                <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />
                <span>HIPAA, HITECH &amp; ISO 27001 Aligned</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.08] text-white">
                Privacy Policy
              </h1>
              <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
                How TransMedex LLC protects website visitor information, client practice records, and Protected Health Information (PHI) across our revenue cycle management operations.
              </p>
              <p className="mt-4 font-mono text-xs text-[#38BDF8]">
                Effective Date: December 2, 2026 &nbsp;·&nbsp; Last Reviewed: December 2026
              </p>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12 items-start">
              {/* Sticky Sidebar TOC */}
              <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
                <div className="rounded-2xl border border-[#E2E5E0] bg-white p-6 shadow-sm">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0284C7] mb-4">
                    On This Page
                  </p>
                  <nav aria-label="Privacy policy sections" className="space-y-2">
                    {SECTIONS.map((sec) => (
                      <a
                        key={sec.id}
                        href={`#${sec.id}`}
                        className="block rounded-lg px-3 py-2 text-sm font-medium text-[#42525E] hover:bg-[#FAF9F6] hover:text-[#0B1F2E] transition-colors"
                      >
                        {sec.title}
                      </a>
                    ))}
                  </nav>
                </div>

                <div className="rounded-2xl border border-[#E2E5E0] bg-[#0B1F2E] text-white p-6">
                  <div className="flex items-center gap-2 text-[#38BDF8] font-mono text-xs font-semibold">
                    <Lock className="w-4 h-4" />
                    <span>COMPLIANCE DESK</span>
                  </div>
                  <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                    Questions regarding our Business Associate Agreement (BAA), HIPAA safeguards, or data deletion requests?
                  </p>
                  <div className="mt-4 space-y-2 text-sm">
                    <a
                      href="mailto:info@transmedex.org"
                      className="flex items-center gap-2 text-white hover:text-[#38BDF8] transition-colors"
                    >
                      <Mail className="w-4 h-4 text-[#38BDF8]" />
                      info@transmedex.org
                    </a>
                    <a
                      href="tel:+16097930400"
                      className="flex items-center gap-2 text-white hover:text-[#38BDF8] transition-colors tabular-nums"
                    >
                      <Phone className="w-4 h-4 text-[#38BDF8]" />
                      +1 (609) 793-0400
                    </a>
                  </div>
                </div>
              </aside>

              {/* Main Legal Body */}
              <article className="lg:col-span-8 rounded-2xl border border-[#E2E5E0] bg-white p-7 sm:p-10 shadow-sm space-y-10">
                <section id="overview" className="scroll-mt-28 space-y-3">
                  <h2 className="font-display text-2xl font-semibold text-[#0B1F2E]">
                    1. Scope &amp; Overview
                  </h2>
                  <p className="text-[#42525E] leading-relaxed">
                    This Privacy Policy describes how <strong>TransMedex LLC</strong> (&ldquo;TransMedex,&rdquo; &ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) collects, uses, stores, and protects information when you visit our website (<span className="font-mono text-sm">transmedex.org</span> and associated subdomains), submit a billing audit or consultation request, or engage us for medical billing, coding, and revenue cycle management (RCM) services.
                  </p>
                  <p className="text-[#42525E] leading-relaxed">
                    Please do not submit Protected Health Information (PHI) through public website contact forms. Clinical and patient billing records are transmitted exclusively through encrypted EHR connections, VPN/VDI tunnels, or clearinghouse EDI channels governed by an executed Business Associate Agreement.
                  </p>
                </section>

                <section id="hipaa-baa" className="scroll-mt-28 space-y-3 border-t border-[#E2E5E0] pt-8">
                  <h2 className="font-display text-2xl font-semibold text-[#0B1F2E]">
                    2. HIPAA &amp; Protected Health Information (PHI)
                  </h2>
                  <p className="text-[#42525E] leading-relaxed">
                    When providing RCM, medical coding, eligibility verification, or A/R recovery services to Covered Entities, TransMedex acts as a <strong>Business Associate</strong> under the Health Insurance Portability and Accountability Act of 1996 (HIPAA) and the HITECH Act.
                  </p>
                  <ul className="list-disc pl-5 space-y-2 text-[#42525E] leading-relaxed">
                    <li>
                      <strong>BAA Precedence:</strong> All handling, access, use, and disclosure of electronic PHI (ePHI) is strictly governed by the executed Business Associate Agreement between TransMedex and each client practice or health system.
                    </li>
                    <li>
                      <strong>Minimum Necessary Standard:</strong> Access to client EHR/PM environments is restricted via role-based permissions to the minimum PHI required to perform coding, claim submission, payment posting, and denial appeals.
                    </li>
                    <li>
                      <strong>Zero Commercial Use of PHI:</strong> TransMedex never sells, rents, or uses PHI for marketing, advertising, or third-party AI model training.
                    </li>
                  </ul>
                </section>

                <section id="data-collected" className="scroll-mt-28 space-y-3 border-t border-[#E2E5E0] pt-8">
                  <h2 className="font-display text-2xl font-semibold text-[#0B1F2E]">
                    3. Information We Collect
                  </h2>
                  <p className="text-[#42525E] leading-relaxed">
                    We collect two distinct categories of business and technical information:
                  </p>
                  <ul className="list-disc pl-5 space-y-2 text-[#42525E] leading-relaxed">
                    <li>
                      <strong>Information You Provide Directly:</strong> Name, work email address, telephone number, practice or organization name, specialty, current EHR/PM platform, and inquiry notes submitted via our contact or free A/R audit forms.
                    </li>
                    <li>
                      <strong>Automatically Collected Technical Data:</strong> Browser type, device viewport, referring URL, approximate geographic region, page load performance metrics, and session navigation events used to maintain site reliability and security.
                    </li>
                  </ul>
                </section>

                <section id="how-we-use" className="scroll-mt-28 space-y-3 border-t border-[#E2E5E0] pt-8">
                  <h2 className="font-display text-2xl font-semibold text-[#0B1F2E]">
                    4. How We Use Information
                  </h2>
                  <p className="text-[#42525E] leading-relaxed">
                    Business contact and inquiry data is used solely to:
                  </p>
                  <ul className="list-disc pl-5 space-y-2 text-[#42525E] leading-relaxed">
                    <li>Respond to consultation, pricing, and complimentary billing audit requests.</li>
                    <li>Prepare service proposals, BAAs, and EHR onboarding checklists.</li>
                    <li>Maintain website security, prevent automated abuse, and monitor page performance.</li>
                    <li>Comply with applicable federal and state healthcare, tax, and audit obligations.</li>
                  </ul>
                </section>

                <section id="security-controls" className="scroll-mt-28 space-y-3 border-t border-[#E2E5E0] pt-8">
                  <h2 className="font-display text-2xl font-semibold text-[#0B1F2E]">
                    5. Security &amp; ISO 27001 Controls
                  </h2>
                  <p className="text-[#42525E] leading-relaxed">
                    TransMedex maintains an Information Security Management System (ISMS) aligned with <strong>ISO/IEC 27001</strong> and HIPAA Security Rule administrative, physical, and technical safeguards:
                  </p>
                  <ul className="list-disc pl-5 space-y-2 text-[#42525E] leading-relaxed">
                    <li><strong>Encryption:</strong> TLS 1.2/1.3 encryption in transit for all web and EDI traffic; AES-256 encryption at rest for authorized operational files.</li>
                    <li><strong>Access Governance:</strong> Multi-factor authentication (MFA), IP allowlisting, encrypted VPN/VDI sessions, and full user-level audit logging inside client EHR systems.</li>
                    <li><strong>Workforce Training:</strong> Mandatory annual HIPAA, HITECH, and fraud-waste-abuse (FWA) certification for every coder, biller, and account manager.</li>
                    <li><strong>Breach Notification:</strong> Documented incident response procedures with prompt notification to affected Covered Entities in accordance with HITECH timelines.</li>
                  </ul>
                </section>

                <section id="analytics-cookies" className="scroll-mt-28 space-y-3 border-t border-[#E2E5E0] pt-8">
                  <h2 className="font-display text-2xl font-semibold text-[#0B1F2E]">
                    6. Cookies &amp; Telemetry
                  </h2>
                  <p className="text-[#42525E] leading-relaxed">
                    Our website uses Google Analytics (measurement ID <span className="font-mono text-sm">G-8867X3YRQ5</span>) and Vercel Web Analytics / Speed Insights to measure aggregate traffic patterns, page load times, and Core Web Vitals. These tools do not receive PHI or sensitive clinical data. You may disable cookies in your browser settings or use standard browser opt-out extensions at any time.
                  </p>
                </section>

                <section id="sharing-disclosure" className="scroll-mt-28 space-y-3 border-t border-[#E2E5E0] pt-8">
                  <h2 className="font-display text-2xl font-semibold text-[#0B1F2E]">
                    7. Data Sharing &amp; Subprocessors
                  </h2>
                  <p className="text-[#42525E] leading-relaxed">
                    We do not sell personal information. We share business inquiry or operational data only with:
                  </p>
                  <ul className="list-disc pl-5 space-y-2 text-[#42525E] leading-relaxed">
                    <li>Authorized cloud infrastructure, hosting, and security providers bound by confidentiality and data-processing agreements.</li>
                    <li>Clearinghouses, payers, and EHR vendors strictly as directed by a Covered Entity client under an executed BAA.</li>
                    <li>Regulators or legal authorities when compelled by valid subpoena, court order, or statutory mandate.</li>
                  </ul>
                </section>

                <section id="retention-rights" className="scroll-mt-28 space-y-3 border-t border-[#E2E5E0] pt-8">
                  <h2 className="font-display text-2xl font-semibold text-[#0B1F2E]">
                    8. Retention &amp; Your Privacy Rights
                  </h2>
                  <p className="text-[#42525E] leading-relaxed">
                    We retain business inquiry records only as long as necessary to fulfill your request, maintain client relationships, or satisfy legal obligations. Depending on your jurisdiction (including California under the CCPA/CPRA and other applicable state privacy laws), you may request access to, correction of, or deletion of your business contact information by emailing{' '}
                    <a href="mailto:info@transmedex.org" className="text-[#0284C7] font-medium hover:underline">
                      info@transmedex.org
                    </a>.
                  </p>
                  <p className="text-[#42525E] leading-relaxed">
                    Patients seeking access to or amendment of medical or billing records should contact their healthcare provider directly, as the provider remains the Covered Entity and legal custodian of the medical record.
                  </p>
                </section>

                <section id="contact" className="scroll-mt-28 space-y-3 border-t border-[#E2E5E0] pt-8">
                  <h2 className="font-display text-2xl font-semibold text-[#0B1F2E]">
                    9. Privacy Officer Contact
                  </h2>
                  <p className="text-[#42525E] leading-relaxed">
                    To submit a privacy inquiry, report a security concern, or request a copy of our HIPAA compliance attestation, contact our Privacy &amp; Compliance Officer:
                  </p>
                  <div className="rounded-xl border border-[#E2E5E0] bg-[#FAF9F6] p-5 text-sm text-[#0B1F2E] space-y-1.5">
                    <p className="font-semibold">TransMedex LLC — Privacy &amp; Compliance Office</p>
                    <p>Email: <a href="mailto:info@transmedex.org" className="text-[#0284C7] hover:underline">info@transmedex.org</a></p>
                    <p>Phone: <a href="tel:+16097930400" className="text-[#0284C7] hover:underline tabular-nums">+1 (609) 793-0400</a></p>
                  </div>
                </section>
              </article>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
