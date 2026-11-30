import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Linkedin, MapPin, Phone, Mail } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-[#0B1F2E] text-white pt-16 pb-8 border-t border-white/10 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-10 pb-12 border-b border-white/10">

          {/* Column 1: About & States */}
          <div className="space-y-8">
            <div>
              <Link to="/" className="inline-block bg-white rounded-lg px-3 py-1.5 mb-5">
                <img
                  src="/logo.png"
                  alt="TransMedex"
                  className="h-8 w-auto object-contain"
                  width="150"
                  height="36"
                  loading="lazy"
                  decoding="async"
                />
              </Link>
              <p className="text-slate-300 text-sm leading-relaxed">
                TransMedex is an end-to-end medical billing company delivering coding, claims management, and revenue cycle services across 40+ medical specialties.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white mb-3">Resources</h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li><Link to="/resources/blog" className="hover:text-[#38BDF8] transition-colors">Blog</Link></li>
                <li><Link to="/resources/case-studies" className="hover:text-[#38BDF8] transition-colors">Case Studies</Link></li>
                <li><Link to="/resources/infographics" className="hover:text-[#38BDF8] transition-colors">Infographics</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white mb-3">States We Serve</h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li><Link to="/states/texas" className="hover:text-[#38BDF8] transition-colors">Texas</Link></li>
                <li><Link to="/states/california" className="hover:text-[#38BDF8] transition-colors">California</Link></li>
                <li><Link to="/states" className="hover:text-[#38BDF8] transition-colors">View All States</Link></li>
              </ul>
            </div>
          </div>

          {/* Column 2: Solutions & Specialty Services */}
          <div className="space-y-8">
            <div>
              <h3 className="text-sm font-semibold text-white mb-4">Solutions</h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li><Link to="/services/rcm" className="hover:text-[#38BDF8] transition-colors">Revenue Cycle Management</Link></li>
                <li><Link to="/services/medical-billing" className="hover:text-[#38BDF8] transition-colors">Medical Billing Services</Link></li>
                <li><Link to="/services/eligibility-verification" className="hover:text-[#38BDF8] transition-colors">Patient Benefits &amp; Eligibility</Link></li>
                <li><Link to="/services/credentialing" className="hover:text-[#38BDF8] transition-colors">Credentialing Services</Link></li>
                <li><Link to="/services/medical-audit" className="hover:text-[#38BDF8] transition-colors">Medical Billing Audit</Link></li>
                <li><Link to="/services/specialty-ehr" className="hover:text-[#38BDF8] transition-colors">Specialty EHR</Link></li>
                <li><Link to="/specialties" className="hover:text-[#38BDF8] transition-colors">Specialty Medical Billing</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white mb-4">Advisory Services</h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li><Link to="/services/mips-consulting" className="hover:text-[#38BDF8] transition-colors">MIPS Consulting Services</Link></li>
                <li><Link to="/services/web-design" className="hover:text-[#38BDF8] transition-colors">Web Design &amp; Development</Link></li>
                <li><Link to="/services/software-dev" className="hover:text-[#38BDF8] transition-colors">Healthcare Software Development</Link></li>
              </ul>
            </div>
          </div>

          {/* Column 3: EHR Platforms */}
          <div className="space-y-8">
            <div>
              <h3 className="text-sm font-semibold text-white mb-4">EHR / EMR Platforms</h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li><Link to="/emr/eclinicalworks" className="hover:text-[#38BDF8] transition-colors">eClinicalWorks</Link></li>
                <li><Link to="/emr/advancedmd" className="hover:text-[#38BDF8] transition-colors">AdvancedMD</Link></li>
                <li><Link to="/emr/nextgen" className="hover:text-[#38BDF8] transition-colors">NextGen</Link></li>
                <li><Link to="/emr/athenahealth" className="hover:text-[#38BDF8] transition-colors">Athenahealth</Link></li>
                <li><Link to="/emr/carecloud" className="hover:text-[#38BDF8] transition-colors">CareCloud</Link></li>
                <li><Link to="/emr/epic" className="hover:text-[#38BDF8] transition-colors">Epic</Link></li>
                <li><Link to="/emr/cerner" className="hover:text-[#38BDF8] transition-colors">Cerner</Link></li>
                <li><Link to="/emr/kareo" className="hover:text-[#38BDF8] transition-colors">Kareo</Link></li>
                <li><Link to="/emr/amazing-charts" className="hover:text-[#38BDF8] transition-colors">Amazing Charts</Link></li>
                <li><Link to="/emr/practice-fusion" className="hover:text-[#38BDF8] transition-colors">Practice Fusion</Link></li>
              </ul>
            </div>
          </div>

          {/* Column 4: Contact & Locations */}
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-white mb-4">Contact</h3>
              <div className="space-y-4 text-sm text-slate-300">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#38BDF8] flex-shrink-0 mt-1" />
                  <a
                    href="https://maps.google.com/?q=1+Britton+Pl+Ste+6,+Voorhees+Township,+NJ+08043,+United+States"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors leading-relaxed"
                  >
                    1 Britton Pl Ste 6, Voorhees Township, NJ 08043, United States
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#38BDF8] flex-shrink-0" />
                  <a href="tel:+16097930400" className="hover:text-white transition-colors tabular-nums">
                    +1 (609) 793-0400
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#38BDF8] flex-shrink-0" />
                  <a href="mailto:info@transmedex.org" className="hover:text-white transition-colors">
                    info@transmedex.org
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-semibold px-4 py-2.5 transition-colors"
              >
                Schedule a Consultation
              </Link>
            </div>

            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://www.linkedin.com/company/transmedex/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TransMedex on LinkedIn"
                className="w-9 h-9 flex items-center justify-center rounded-lg bg-white/10 hover:bg-[#0284C7] transition-colors"
              >
                <Linkedin className="w-4 h-4 text-white" />
              </a>
              <a
                href="https://www.instagram.com/transmedex_official/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TransMedex on Instagram"
                className="w-9 h-9 flex items-center justify-center rounded-lg bg-white/10 hover:bg-[#0284C7] transition-colors"
              >
                <Instagram className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} TransMedex. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <Link to="/resources/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <span aria-hidden="true">·</span>
            <Link to="/resources/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
