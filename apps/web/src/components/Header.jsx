import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu, ChevronDown, Phone, Mail,
  FileText, FlaskConical, ClipboardCheck, Code2, BarChart2, RefreshCcw, ShieldCheck,
  Brain, Bone, Hospital, Activity, Pill, Beaker, Baby, Smile, HeartPulse, Heart, UserRound,
  MonitorSmartphone,
  MapPin, Globe, Users, Building2, Briefcase, Building,
  BookOpen, FileBarChart,
  ChevronRight, ArrowRight, Shield
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetHeader } from '@/components/ui/sheet';

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const closeTimerRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpenMenu(null);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1280) setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const services = [
    { name: 'Medical Billing Services', path: '/services/medical-billing', description: 'Reduce denials and accelerate net collections', icon: FileText },
    { name: 'Laboratory Billing', path: '/services/laboratory-billing', description: 'CAP/CLIA reference and clinical lab workflows', icon: FlaskConical },
    { name: 'Medical Billing Audit', path: '/services/medical-audit', description: 'Pinpoint coding gaps and recover missed revenue', icon: ClipboardCheck },
    { name: 'Medical Billing & Coding', path: '/services/medical-billing-coding', description: 'AAPC-certified CPT and ICD-10 claim filing', icon: Code2 },
    { name: 'MIPS Consulting', path: '/services/mips-consulting', description: 'Quality Payment Program reporting and compliance', icon: BarChart2 },
    { name: 'Revenue Cycle Management', path: '/services/rcm', description: 'End-to-end A/R, coding, and payer follow-up', icon: RefreshCcw },
    { name: 'Eligibility Verification', path: '/services/eligibility-verification', description: 'Real-time patient benefits and prior authorizations', icon: ShieldCheck },
  ];

  const specialties = [
    { name: 'Pain Management', path: '/specialties/pain-management', icon: Pill },
    { name: 'Orthopedics', path: '/specialties/orthopedics', icon: Bone },
    { name: 'Nephrology', path: '/specialties/nephrology', icon: Activity },
    { name: 'ASC Billing', path: '/specialties/asc', icon: Hospital },
    { name: 'Neurology', path: '/specialties/neurology', icon: Brain },
    { name: 'Oncology', path: '/specialties/oncology', icon: Activity },
    { name: 'Gastroenterology', path: '/specialties/gastroenterology', icon: Beaker },
    { name: 'Podiatry', path: '/specialties/podiatry', icon: UserRound },
    { name: 'Dental', path: '/specialties/dental', icon: Smile },
    { name: 'Pediatrics', path: '/specialties/pediatrics', icon: Baby },
    { name: 'Cardiology', path: '/specialties/cardiology', icon: Heart },
    { name: 'OBGYN', path: '/specialties/obgyn', icon: HeartPulse },
  ];

  const emrs = [
    { name: 'Epic', category: 'Hospital & Enterprise', path: '/emr/epic' },
    { name: 'athenahealth', category: 'Cloud Ambulatory', path: '/emr/athenahealth' },
    { name: 'AdvancedMD', category: 'Practice Management', path: '/emr/advancedmd' },
    { name: 'ICANotes', category: 'Behavioral Health', path: '/emr/icanotes' },
    { name: 'NextGen', category: 'Specialty EHR & PM', path: '/emr/nextgen' },
    { name: 'CareCloud', category: 'Multi-Specialty Cloud', path: '/emr/carecloud' },
  ];

  const states = [
    { code: 'TX', name: 'Texas', path: '/states/texas' },
    { code: 'CA', name: 'California', path: '/states/california' },
    { code: 'FL', name: 'Florida', path: '/states/florida' },
    { code: 'NY', name: 'New York', path: '/states/new-york' },
    { code: 'NJ', name: 'New Jersey', path: '/states/new-jersey' },
    { code: 'DE', name: 'Delaware', path: '/states/delaware' },
    { code: 'PA', name: 'Pennsylvania', path: '/states/pennsylvania' },
    { code: 'NV', name: 'Nevada', path: '/states/nevada' },
  ];

  const whoWeServe = [
    { name: 'Medical Group Practices', path: '/who-we-serve/medical-group-practices', icon: Users },
    { name: 'Outsource Billing Services', path: '/who-we-serve/outsource-billing-services', icon: Briefcase },
    { name: 'Small Practices', path: '/who-we-serve/medical-billing-small-practices', icon: Building },
    { name: 'Hospitals & Health Systems', path: '/who-we-serve/hospitals-health-systems', icon: Building2 },
    { name: 'Independent Practices', path: '/who-we-serve/independent-practices', icon: UserRound },
  ];

  const resources = [
    { name: 'Company Overview', path: '/resources/company', icon: Globe },
    { name: 'Billing & Coding Blog', path: '/resources/blog', icon: BookOpen },
    { name: 'Client Case Studies', path: '/resources/case-studies', icon: FileBarChart },
  ];

  const isActive = (path) => {
    if (path === '/emr') return location.pathname === '/emr' || location.pathname.startsWith('/emr/');
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  const handleEnter = (id) => {
    clearTimeout(closeTimerRef.current);
    setOpenMenu(id);
  };

  const handleLeave = () => {
    closeTimerRef.current = setTimeout(() => setOpenMenu(null), 130);
  };

  const NavItemTrigger = ({ id, label, to, activeMatch, children, panelClass = 'w-[280px] left-0' }) => {
    const isOpenNow = openMenu === id;
    const active = activeMatch ? activeMatch() : isActive(to);

    return (
      <div
        className="relative"
        onMouseEnter={() => handleEnter(id)}
        onMouseLeave={handleLeave}
      >
        <Link
          to={to}
          aria-expanded={isOpenNow}
          onFocus={() => handleEnter(id)}
          className={`relative flex items-center gap-1.5 text-[13.5px] font-semibold h-[68px] px-3 transition-colors duration-150 ${
            active || isOpenNow
              ? 'text-[#0284C7]'
              : 'text-[#0B1F2E]/85 hover:text-[#0B1F2E]'
          }`}
        >
          <span>{label}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform duration-200 ${
              isOpenNow ? 'rotate-180 text-[#0284C7]' : 'text-[#42525E]/60'
            }`}
          />
          <span
            className={`absolute bottom-0 left-3 right-3 h-[2px] rounded-full transition-opacity duration-150 bg-[#0284C7] ${
              active ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </Link>

        <div
          className={`absolute top-full pt-1.5 z-50 transition-all duration-150 origin-top ${panelClass} ${
            isOpenNow
              ? 'opacity-100 scale-100 pointer-events-auto translate-y-0 visible'
              : 'opacity-0 scale-[0.98] pointer-events-none -translate-y-1 invisible'
          }`}
        >
          <div className="bg-white border border-[#E2E5E0] shadow-[0_24px_48px_-12px_rgba(11,31,46,0.16)] rounded-xl overflow-hidden">
            {children}
          </div>
        </div>
      </div>
    );
  };

  const MobileNavGroup = ({ label, items }) => {
    const [open, setOpen] = useState(false);
    const hasActiveChild = items.some((item) => isActive(item.path));

    return (
      <div className="flex flex-col border-b border-[#E2E5E0]/60 last:border-b-0">
        <button
          onClick={() => setOpen(!open)}
          className={`flex items-center justify-between px-3 py-3 text-[15px] font-semibold w-full text-left transition-colors ${
            open || hasActiveChild ? 'text-[#0284C7]' : 'text-[#0B1F2E]'
          }`}
        >
          <span>{label}</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-200 ${
              open ? 'rotate-180 text-[#0284C7]' : 'text-[#42525E]'
            }`}
          />
        </button>
        <div className={`overflow-hidden transition-all duration-200 ${open ? 'max-h-[540px] opacity-100 pb-2' : 'max-h-0 opacity-0'}`}>
          <div className="flex flex-col gap-0.5 pl-4 pr-2">
            {items.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`py-2 px-2.5 rounded-md text-[14px] transition-colors ${
                  isActive(item.path)
                    ? 'bg-[#0284C7]/10 text-[#0284C7] font-semibold'
                    : 'text-[#42525E] hover:text-[#0B1F2E] hover:bg-[#F1F3EF]'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 w-full">
      {/* Slim 30% Navy Operational Utility Bar */}
      <div className="hidden lg:block bg-[#0B1F2E] text-slate-300 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between text-xs">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-white font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
              ISO 27001 &amp; HIPAA Audited RCM
            </span>
            <span className="text-white/20" aria-hidden="true">|</span>
            <span className="inline-flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-[#38BDF8]" />
              98.9% First-Pass Clean Claims · All 50 US States
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href="mailto:info@transmedex.org"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#38BDF8]" />
              info@transmedex.org
            </a>
            <span className="text-white/20" aria-hidden="true">|</span>
            <a
              href="tel:+16097930400"
              className="inline-flex items-center gap-1.5 font-mono font-medium text-white hover:text-[#38BDF8] transition-colors tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#38BDF8]" />
              +1 (609) 793-0400
            </a>
          </div>
        </div>
      </div>

      {/* Primary Crisp White / Ivory Navigation */}
      <div
        className={`w-full border-b transition-all duration-200 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-[#E2E5E0] shadow-[0_4px_20px_-6px_rgba(11,31,46,0.08)]'
            : 'bg-white border-[#E2E5E0]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[68px] gap-4">
            <Link to="/" className="flex items-center flex-shrink-0 group focus:outline-none">
              <img
                src="/logo.png"
                alt="TransMedex Logo"
                width="180"
                height="44"
                className="h-9 w-auto object-contain transition-opacity duration-150 group-hover:opacity-85"
                decoding="async"
              />
            </Link>

            <nav className="hidden xl:flex items-center justify-center flex-1">
              <NavItemTrigger
                id="services"
                label="Services"
                to="/services"
                panelClass="w-[760px] -left-[120px]"
              >
                <div className="grid grid-cols-12">
                  <div className="col-span-8 p-4 grid grid-cols-2 gap-1.5">
                    {services.map((s) => {
                      const Icon = s.icon;
                      return (
                        <Link
                          key={s.path}
                          to={s.path}
                          className="group flex items-start gap-3 p-2.5 rounded-lg hover:bg-[#FAF9F6] border border-transparent hover:border-[#E2E5E0] transition-all"
                        >
                          <div className="w-8 h-8 rounded-md bg-[#F1F3EF] flex items-center justify-center flex-shrink-0 text-[#0284C7] group-hover:bg-[#0284C7] group-hover:text-white transition-colors mt-0.5">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-[13px] font-semibold text-[#0B1F2E] group-hover:text-[#0284C7] transition-colors leading-tight">
                              {s.name}
                            </div>
                            <div className="text-[12px] text-[#42525E] leading-snug mt-0.5">{s.description}</div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                  <div className="col-span-4 bg-[#0B1F2E] text-white p-5 flex flex-col justify-between">
                    <div>
                      <span className="font-mono text-[11px] font-semibold text-[#38BDF8]">PRACTICE AUDIT</span>
                      <p className="font-display text-lg font-semibold mt-2 leading-snug">
                        Recover hidden revenue in 30 claims.
                      </p>
                      <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                        Complimentary underpayment and denial-pattern audit by AAPC-certified specialists.
                      </p>
                    </div>
                    <Link
                      to="/contact"
                      className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-semibold px-3.5 py-2.5 transition-colors"
                    >
                      Request Free Audit <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </NavItemTrigger>

              <NavItemTrigger
                id="specialties"
                label="Specialties"
                to="/specialties"
                panelClass="w-[540px] -left-[100px]"
              >
                <div className="p-4 grid grid-cols-3 gap-1">
                  {specialties.map((sp) => {
                    const Icon = sp.icon;
                    return (
                      <Link
                        key={sp.path}
                        to={sp.path}
                        className="group flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-[#F1F3EF] transition-colors"
                      >
                        <Icon className="w-4 h-4 text-[#0284C7] shrink-0" />
                        <span className="text-[13px] font-medium text-[#0B1F2E] group-hover:text-[#0284C7] transition-colors truncate">
                          {sp.name}
                        </span>
                      </Link>
                    );
                  })}
                </div>
                <div className="px-4 py-3 bg-[#FAF9F6] border-t border-[#E2E5E0] flex items-center justify-between">
                  <span className="text-xs text-[#42525E]">75+ specialties billed across outpatient &amp; hospital settings</span>
                  <Link to="/specialties" className="text-xs font-semibold text-[#0284C7] hover:text-[#0369A1] inline-flex items-center gap-1">
                    View Directory <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </NavItemTrigger>

              <NavItemTrigger
                id="emr"
                label="EHR"
                to="/emr"
                panelClass="w-[400px] -left-8"
              >
                <div className="p-3 grid grid-cols-2 gap-1">
                  {emrs.map((e) => (
                    <Link
                      key={e.path}
                      to={e.path}
                      className="group flex items-center gap-2.5 p-2.5 rounded-lg hover:bg-[#F1F3EF] transition-colors"
                    >
                      <div className="w-8 h-8 rounded-md bg-[#0B1F2E] text-white font-mono text-[11px] font-semibold flex items-center justify-center shrink-0 group-hover:bg-[#0284C7] transition-colors">
                        {e.name.slice(0, 2).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <div className="text-[13px] font-semibold text-[#0B1F2E] group-hover:text-[#0284C7] transition-colors leading-tight">
                          {e.name}
                        </div>
                        <div className="text-[11px] text-[#42525E] truncate">{e.category}</div>
                      </div>
                    </Link>
                  ))}
                </div>
                <div className="px-4 py-2.5 bg-[#FAF9F6] border-t border-[#E2E5E0] flex items-center justify-between">
                  <span className="text-xs text-[#42525E]">33+ EHR systems supported</span>
                  <Link to="/emr" className="text-xs font-semibold text-[#0284C7] hover:text-[#0369A1] inline-flex items-center gap-1">
                    All Platforms <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </NavItemTrigger>

              <NavItemTrigger
                id="states"
                label="States"
                to="/states"
                panelClass="w-[340px] -left-6"
              >
                <div className="p-3 grid grid-cols-2 gap-1">
                  {states.map((s) => (
                    <Link
                      key={s.path}
                      to={s.path}
                      className="group flex items-center gap-2.5 px-2.5 py-2 rounded-lg hover:bg-[#F1F3EF] transition-colors"
                    >
                      <span className="font-mono text-[11px] font-semibold text-[#0284C7] bg-[#0284C7]/10 px-1.5 py-0.5 rounded">
                        {s.code}
                      </span>
                      <span className="text-[13px] font-medium text-[#0B1F2E] group-hover:text-[#0284C7] transition-colors">
                        {s.name}
                      </span>
                    </Link>
                  ))}
                </div>
                <div className="px-4 py-2.5 bg-[#FAF9F6] border-t border-[#E2E5E0] flex items-center justify-between">
                  <span className="text-xs text-[#42525E]">All 50 US states covered</span>
                  <Link to="/states" className="text-xs font-semibold text-[#0284C7] hover:text-[#0369A1] inline-flex items-center gap-1">
                    State Index <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </NavItemTrigger>

              <NavItemTrigger
                id="clients"
                label="Our Clients"
                to="/who-we-serve/medical-group-practices"
                activeMatch={() => location.pathname.startsWith('/who-we-serve')}
                panelClass="w-[280px] -left-4"
              >
                <div className="p-2 flex flex-col gap-0.5">
                  {whoWeServe.map((w) => {
                    const Icon = w.icon;
                    return (
                      <Link
                        key={w.path}
                        to={w.path}
                        className="group flex items-center gap-2.5 px-3 py-2.5 rounded-lg hover:bg-[#F1F3EF] transition-colors"
                      >
                        <Icon className="w-4 h-4 text-[#42525E] group-hover:text-[#0284C7] transition-colors shrink-0" />
                        <span className="text-[13px] font-medium text-[#0B1F2E] group-hover:text-[#0284C7] transition-colors">
                          {w.name}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </NavItemTrigger>

              <NavItemTrigger
                id="resources"
                label="Resources"
                to="/resources/company"
                activeMatch={() => location.pathname.startsWith('/resources')}
                panelClass="w-[240px] -left-4"
              >
                <div className="p-2 flex flex-col gap-0.5">
                  {resources.map((r) => {
                    const Icon = r.icon;
                    return (
                      <Link
                        key={r.path}
                        to={r.path}
                        className="group flex items-center gap-2.5 px-3 py-2.5 rounded-lg hover:bg-[#F1F3EF] transition-colors"
                      >
                        <Icon className="w-4 h-4 text-[#42525E] group-hover:text-[#0284C7] transition-colors shrink-0" />
                        <span className="text-[13px] font-medium text-[#0B1F2E] group-hover:text-[#0284C7] transition-colors">
                          {r.name}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </NavItemTrigger>

              <Link
                to="/pricing"
                className={`relative flex items-center text-[13.5px] font-semibold h-[68px] px-3 transition-colors duration-150 ${
                  isActive('/pricing') ? 'text-[#0284C7]' : 'text-[#0B1F2E]/85 hover:text-[#0B1F2E]'
                }`}
              >
                <span>Pricing</span>
                <span
                  className={`absolute bottom-0 left-3 right-3 h-[2px] rounded-full transition-opacity duration-150 bg-[#0284C7] ${
                    isActive('/pricing') ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </Link>
            </nav>

            <div className="hidden xl:flex items-center gap-2.5 flex-shrink-0">
              <Button
                asChild
                variant="outline"
                className="rounded-lg border-[#D4D8D1] bg-[#FAF9F6] hover:bg-[#F1F3EF] text-[#0B1F2E] font-semibold px-4 h-10 text-[13.5px]"
              >
                <Link to="/services/medical-audit">Free Audit</Link>
              </Button>
              <Button
                asChild
                className="rounded-lg bg-[#0B1F2E] hover:bg-[#0284C7] text-white font-semibold px-5 h-10 text-[13.5px] shadow-sm transition-colors"
              >
                <Link to="/contact">
                  Contact Us <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </Link>
              </Button>
            </div>

            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild className="xl:hidden">
                <Button variant="ghost" size="icon" aria-label="Open menu" className="hover:bg-[#F1F3EF] text-[#0B1F2E] rounded-lg">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[380px] overflow-y-auto bg-[#FAF9F6] border-l border-[#E2E5E0] p-0">
                <div className="p-6">
                  <SheetHeader className="mb-5 text-left border-b border-[#E2E5E0] pb-4">
                    <SheetTitle>
                      <Link to="/" onClick={() => setIsOpen(false)}>
                        <img src="/logo.png" alt="TransMedex" width="180" height="44" className="h-8 w-auto" decoding="async" />
                      </Link>
                    </SheetTitle>
                  </SheetHeader>
                  <nav className="flex flex-col">
                    <Link
                      to="/"
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center justify-between px-3 py-3 text-[15px] font-semibold border-b border-[#E2E5E0]/60 ${
                        location.pathname === '/' ? 'text-[#0284C7]' : 'text-[#0B1F2E]'
                      }`}
                    >
                      <span>Home</span>
                      <ChevronRight className="w-4 h-4 text-[#42525E]" />
                    </Link>

                    <MobileNavGroup label="Services" items={services} />
                    <MobileNavGroup label="Specialties" items={specialties} />
                    <MobileNavGroup label="EHR Platforms" items={emrs} />
                    <MobileNavGroup label="States We Serve" items={states} />
                    <MobileNavGroup label="Our Clients" items={whoWeServe} />
                    <MobileNavGroup label="Resources" items={resources} />

                    <Link
                      to="/pricing"
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center justify-between px-3 py-3 text-[15px] font-semibold border-b border-[#E2E5E0]/60 ${
                        isActive('/pricing') ? 'text-[#0284C7]' : 'text-[#0B1F2E]'
                      }`}
                    >
                      <span>Pricing</span>
                      <ChevronRight className="w-4 h-4 text-[#42525E]" />
                    </Link>

                    <div className="mt-6 pt-2 flex flex-col gap-2.5">
                      <a
                        href="tel:+16097930400"
                        className="flex items-center justify-center gap-2 text-[#0B1F2E] font-mono font-semibold text-sm bg-white border border-[#E2E5E0] py-3 rounded-lg hover:bg-[#F1F3EF] transition-colors tabular-nums"
                      >
                        <Phone className="w-4 h-4 text-[#0284C7]" />
                        +1 (609) 793-0400
                      </a>
                      <Button asChild className="w-full h-11 rounded-lg bg-[#0B1F2E] hover:bg-[#0284C7] text-white font-semibold">
                        <Link to="/contact" onClick={() => setIsOpen(false)}>Request Free Audit</Link>
                      </Button>
                    </div>
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
    <div aria-hidden="true" className="h-[69px] lg:h-[106px] w-full shrink-0" />
    </>
  );
}

export default Header;
