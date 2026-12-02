import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, FileText, ShieldCheck, Mail, Phone } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

const SECTIONS = [
  { id: 'acceptance', title: '1. Acceptance of Terms' },
  { id: 'scope', title: '2. Scope of RCM Services' },
  { id: 'baa-precedence', title: '3. HIPAA & BAA Precedence' },
  { id: 'client-obligations', title: '4. Client Responsibilities' },
  { id: 'coding-compliance', title: '5. Coding & Regulatory Compliance' },
  { id: 'fees-billing', title: '6. Fees, Invoicing & Payment' },
  { id: 'sla-standards', title: '7. Service Level Standards' },
  { id: 'confidentiality-ip', title: '8. Confidentiality & Intellectual Property' },
  { id: 'liability', title: '9. Limitation of Liability' },
  { id: 'termination', title: '10. Term, Termination & Transition' },
  { id: 'governing-law', title: '11. Governing Law & Contact' },
];

export default function TermsOfServicePage() {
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
              <span className="text-white">Terms &amp; Conditions</span>
            </nav>

            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#132B3D] px-3.5 py-1 text-xs font-medium text-slate-200 mb-4">
                <FileText className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Service Terms &amp; Operational Standards</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.08] text-white">
                Terms &amp; Conditions of Service
              </h1>
              <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
                Governing website access, complimentary billing audit engagements, and baseline operational terms for TransMedex LLC revenue cycle management clients.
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
                    Sections
                  </p>
                  <nav aria-label="Terms sections" className="space-y-1.5">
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
                  <div className="flex items-center gap-2 text-[#10B981] font-mono text-xs font-semibold">
                    <ShieldCheck className="w-4 h-4" />
                    <span>CONTRACT &amp; BAA DESK</span>
                  </div>
                  <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                    Need a custom Master Services Agreement (MSA) or executed HIPAA BAA for your health system or group practice?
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

              {/* Main Terms Body */}
              <article className="lg:col-span-8 rounded-2xl border border-[#E2E5E0] bg-white p-7 sm:p-10 shadow-sm space-y-10">
                <section id="acceptance" className="scroll-mt-28 space-y-3">
                  <h2 className="font-display text-2xl font-semibold text-[#0B1F2E]">
                    1. Acceptance of Terms
                  </h2>
                  <p className="text-[#42525E] leading-relaxed">
                    By accessing this website or engaging <strong>TransMedex LLC</strong> (&ldquo;TransMedex&rdquo;) for revenue cycle management, medical billing, coding, credentialing, or consulting services, you agree to be bound by these Terms &amp; Conditions of Service. Where you execute a written Master Services Agreement (MSA) or Statement of Work (SOW) with TransMedex, the specific commercial terms of that signed agreement govern in the event of any conflict.
                  </p>
                </section>

                <section id="scope" className="scroll-mt-28 space-y-3 border-t border-[#E2E5E0] pt-8">
                  <h2 className="font-display text-2xl font-semibold text-[#0B1F2E]">
                    2. Scope of RCM Services
                  </h2>
                  <p className="text-[#42525E] leading-relaxed">
                    TransMedex delivers outsourced healthcare revenue cycle operations directly inside client-designated EHR and Practice Management platforms, which may include:
                  </p>
                  <ul className="list-disc pl-5 space-y-2 text-[#42525E] leading-relaxed">
                    <li>Charge entry, pre-submission claim scrubbing, and electronic 837I/837P filing.</li>
                    <li>AAPC/AHIMA-certified CPT, ICD-10-CM/PCS, and HCPCS coding and modifier validation.</li>
                    <li>Electronic Remittance Advice (835 ERA) posting and contractual variance auditing.</li>
                    <li>Insurance A/R follow-up, denial root-cause triage, and clinical appeal preparation.</li>
                    <li>Patient eligibility verification, MIPS quality reporting support, and payer credentialing.</li>
                  </ul>
                </section>

                <section id="baa-precedence" className="scroll-mt-28 space-y-3 border-t border-[#E2E5E0] pt-8">
                  <h2 className="font-display text-2xl font-semibold text-[#0B1F2E]">
                    3. HIPAA &amp; Business Associate Agreement (BAA) Precedence
                  </h2>
                  <p className="text-[#42525E] leading-relaxed">
                    Prior to accessing any Protected Health Information (PHI), TransMedex and the Client shall execute a mutually binding HIPAA Business Associate Agreement. With respect to the privacy, security, breach notification, and permitted uses of PHI, the executed BAA supersedes any conflicting provision in these Terms.
                  </p>
                </section>

                <section id="client-obligations" className="scroll-mt-28 space-y-3 border-t border-[#E2E5E0] pt-8">
                  <h2 className="font-display text-2xl font-semibold text-[#0B1F2E]">
                    4. Client Responsibilities
                  </h2>
                  <p className="text-[#42525E] leading-relaxed">
                    Timely reimbursement requires accurate clinical documentation and system access. Client agrees to:
                  </p>
                  <ul className="list-disc pl-5 space-y-2 text-[#42525E] leading-relaxed">
                    <li>Provide complete, legible, and signed clinical encounter notes, operative reports, and supporting medical-necessity documentation.</li>
                    <li>Provision dedicated, role-based EHR/PM and clearinghouse credentials for assigned TransMedex specialists and maintain active software licensing.</li>
                    <li>Notify TransMedex promptly of provider additions, NPI/tax-ID changes, payer contract updates, or correspondence received directly from payers or regulators.</li>
                  </ul>
                </section>

                <section id="coding-compliance" className="scroll-mt-28 space-y-3 border-t border-[#E2E5E0] pt-8">
                  <h2 className="font-display text-2xl font-semibold text-[#0B1F2E]">
                    5. Coding &amp; Regulatory Compliance
                  </h2>
                  <p className="text-[#42525E] leading-relaxed">
                    TransMedex performs all coding and claim submission in accordance with AMA CPT guidelines, ICD-10-CM Official Guidelines, CMS National/Local Coverage Determinations (NCD/LCD), and the Federal False Claims Act. TransMedex will not alter, upcode, unbundle, or submit claims unsupported by clinical documentation. Where documentation is ambiguous or incomplete, TransMedex will issue a compliant provider query prior to billing.
                  </p>
                </section>

                <section id="fees-billing" className="scroll-mt-28 space-y-3 border-t border-[#E2E5E0] pt-8">
                  <h2 className="font-display text-2xl font-semibold text-[#0B1F2E]">
                    6. Fees, Invoicing &amp; Payment Terms
                  </h2>
                  <p className="text-[#42525E] leading-relaxed">
                    Service fees are structured per the executed SOW (percentage of net collections, per-claim, or dedicated FTE pod pricing). Invoices are issued monthly with itemized collection reconciliation reports and are due within thirty (30) days of invoice date unless otherwise agreed in writing. Undisputed balances past due may incur statutory late fees or suspension of non-essential reporting after written notice.
                  </p>
                </section>

                <section id="sla-standards" className="scroll-mt-28 space-y-3 border-t border-[#E2E5E0] pt-8">
                  <h2 className="font-display text-2xl font-semibold text-[#0B1F2E]">
                    7. Operational Service Level Standards
                  </h2>
                  <p className="text-[#42525E] leading-relaxed">
                    Subject to timely receipt of signed clinical documentation from Client, TransMedex targets:
                  </p>
                  <ul className="list-disc pl-5 space-y-2 text-[#42525E] leading-relaxed">
                    <li><strong>Charge-to-Claim Turnaround:</strong> Clean claims scrubbed and transmitted within 24–48 business hours of encounter lock.</li>
                    <li><strong>ERA Payment Posting:</strong> Electronic remittances reconciled within 1–2 business days of receipt.</li>
                    <li><strong>Denial &amp; Rejection Triage:</strong> Clearinghouse rejections corrected within 24 business hours; payer denials queued for appeal or follow-up according to timely-filing priority.</li>
                  </ul>
                </section>

                <section id="confidentiality-ip" className="scroll-mt-28 space-y-3 border-t border-[#E2E5E0] pt-8">
                  <h2 className="font-display text-2xl font-semibold text-[#0B1F2E]">
                    8. Confidentiality &amp; Intellectual Property
                  </h2>
                  <p className="text-[#42525E] leading-relaxed">
                    Each party shall keep confidential all non-public business, pricing, fee schedule, and operational information disclosed by the other party. Client retains sole ownership of all patient records, EHR data, and financial receivables. TransMedex retains ownership of its proprietary audit methodologies, KPI templates, scrubbing checklists, and website content.
                  </p>
                </section>

                <section id="liability" className="scroll-mt-28 space-y-3 border-t border-[#E2E5E0] pt-8">
                  <h2 className="font-display text-2xl font-semibold text-[#0B1F2E]">
                    9. Limitation of Liability &amp; Disclaimer
                  </h2>
                  <p className="text-[#42525E] leading-relaxed">
                    Because reimbursement depends on payer policies, patient benefit coverage, and clinical documentation provided by Client, TransMedex does not guarantee specific payer payment outcomes. To the maximum extent permitted by law, neither party shall be liable for indirect, incidental, special, or consequential damages, and TransMedex’s aggregate liability under any claim arising out of these Terms shall not exceed the service fees paid by Client in the three (3) months preceding the event giving rise to liability (excluding obligations arising from willful misconduct or breach of the BAA).
                  </p>
                </section>

                <section id="termination" className="scroll-mt-28 space-y-3 border-t border-[#E2E5E0] pt-8">
                  <h2 className="font-display text-2xl font-semibold text-[#0B1F2E]">
                    10. Term, Termination &amp; Data Transition
                  </h2>
                  <p className="text-[#42525E] leading-relaxed">
                    Either party may terminate an ongoing engagement in accordance with the notice period specified in the MSA (typically 30 to 60 days written notice). Upon termination, TransMedex will cooperate in good faith to transition active A/R workqueues, denial logs, and status reports back to Client or Client’s successor vendor, and will securely return or destroy PHI in accordance with the BAA.
                  </p>
                </section>

                <section id="governing-law" className="scroll-mt-28 space-y-3 border-t border-[#E2E5E0] pt-8">
                  <h2 className="font-display text-2xl font-semibold text-[#0B1F2E]">
                    11. Governing Law &amp; Contact
                  </h2>
                  <p className="text-[#42525E] leading-relaxed">
                    These Terms are governed by the laws of the State of New Jersey, United States, without regard to conflict-of-law principles. For questions regarding these Terms or to request a formal MSA/BAA package, contact:
                  </p>
                  <div className="rounded-xl border border-[#E2E5E0] bg-[#FAF9F6] p-5 text-sm text-[#0B1F2E] space-y-1.5">
                    <p className="font-semibold">TransMedex LLC — Legal &amp; Client Operations</p>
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
