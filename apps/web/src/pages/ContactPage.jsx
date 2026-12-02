import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Check, FileText, Clock, HeartHandshake,
  FileCheck, CheckCircle, TrendingUp, Calculator,
  Handshake, ArrowRight, Phone, ChevronRight, MapPin, Mail
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast.js';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

function ContactPage() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    practiceName: '',
    numberOfPhysicians: '1',
    message: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formTimestamp] = useState(Date.now());

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSelectChange = (value) => {
    setFormData((prev) => ({ ...prev, numberOfPhysicians: value }));
  };

  const validate = () => {
    const errs = {};
    const { firstName, lastName, email, phone, practiceName, message } = formData;

    if (!firstName.trim() || firstName.trim().length < 2) errs.firstName = 'First name is required (min 2 chars).';
    if (!lastName.trim() || lastName.trim().length < 2) errs.lastName = 'Last name is required (min 2 chars).';

    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!email.trim() || !emailRe.test(email.trim())) errs.email = 'A valid email address is required.';

    const phoneRe = /^[\d\s()+\-.,]{7,20}$/;
    if (!phone.trim() || !phoneRe.test(phone.trim())) errs.phone = 'A valid phone number is required.';

    if (!practiceName.trim() || practiceName.trim().length < 2) errs.practiceName = 'Practice name is required (min 2 chars).';
    if (!message.trim() || message.trim().length < 10) errs.message = 'Message must be at least 10 characters.';

    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const errs = validate();
    setFieldErrors(errs);
    if (Object.keys(errs).length > 0) {
      toast({ title: 'Validation Error', description: 'Please fix the highlighted fields.', variant: 'destructive' });
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        ...formData,
        _form_ts: formTimestamp,
        _hp_website: '',
      };

      const res = await fetch('/hcgi/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        const errMsg = data.errors ? data.errors.join(' ') : (data.error || 'Something went wrong.');
        toast({ title: 'Submission Failed', description: errMsg, variant: 'destructive' });
        return;
      }

      setIsSuccess(true);
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        practiceName: '',
        numberOfPhysicians: '1',
        message: '',
      });
      setFieldErrors({});
    } catch {
      toast({
        title: 'Network Error',
        description: 'Could not reach our servers. Please try again or call us at +1 (609) 793-0400.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const stats = [
    { icon: FileText, value: '$500M+', label: 'Value of claims processed' },
    { icon: Handshake, value: '24', label: 'Average A/R days' },
    { icon: Clock, value: '48 hrs', label: 'Submission turnaround' },
    { icon: HeartHandshake, value: '99%', label: 'Client retention' },
    { icon: FileCheck, value: '2.7M', label: 'Claims processed' },
    { icon: CheckCircle, value: '98%', label: 'First-pass clean rate' },
    { icon: TrendingUp, value: '5–10%', label: 'Baseline collection lift' },
    { icon: Calculator, value: '30%', label: 'Reduction in aged A/R' },
  ];

  const bullets = [
    '98% clean claim submission rate backed by pre-filing payer edits',
    'Fast A/R recovery reducing aging cycles to under 24 days',
    'Accelerated commercial and Medicare reimbursements within 30 days',
    'Complimentary provider credentialing and payer enrollment support',
    'Up to 30% net revenue increase through disciplined denial appeals',
    'Consistent cash flow with dedicated account follow-up',
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#0B1F2E]">
      <Header />

      <main className="flex-grow">
        {/* Executive Navy Header */}
        <section className="bg-[#0B1F2E] text-white py-12 lg:py-16 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-8 lg:grid-cols-12 items-end">
            <div className="lg:col-span-8">
              <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs font-medium text-slate-300">
                <Link to="/" className="hover:text-white transition-colors">Home</Link>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-white font-semibold">Contact</span>
              </nav>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.08] text-white">
                Schedule your complimentary 10-day A/R audit.
              </h1>
              <p className="mt-4 max-w-2xl text-base text-slate-300 leading-relaxed">
                Speak directly with a senior revenue cycle specialist—get a custom rate proposal, denial root-cause review, and EHR onboarding timeline within one business day.
              </p>
            </div>
            <div className="lg:col-span-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <div className="dark-card p-4 flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <span className="text-xs text-slate-200">Offices in Dallas, TX &amp; Voorhees, NJ</span>
              </div>
              <div className="dark-card p-4 flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#10B981] shrink-0" />
                <a href="mailto:info@transmedex.org" className="text-xs font-semibold text-white hover:text-[#38BDF8]">info@transmedex.org</a>
              </div>
            </div>
          </div>
        </section>

        {/* Form & Value Prop Split */}
        <section className="py-16 lg:py-20 bg-[#FAF9F6] border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left Form */}
              <div className="lg:col-span-6 bg-white rounded-2xl border border-[#E2E5E0] shadow-sm p-7 sm:p-10">
                <div className="mb-7 pb-5 border-b border-[#E2E5E0]">
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F2E]">Contact TransMedex</h2>
                  <p className="text-sm text-[#42525E] mt-1.5">Request a complimentary billing audit or rate proposal.</p>
                </div>

                {isSuccess ? (
                  <div className="flex flex-col items-center justify-center text-center py-10 space-y-4">
                    <div className="w-14 h-14 bg-emerald-50 border border-emerald-200 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-7 h-7 text-[#059669]" />
                    </div>
                    <h3 className="text-2xl font-semibold text-[#0B1F2E]">Message Received</h3>
                    <p className="text-[#42525E] max-w-sm text-sm leading-relaxed">
                      Thank you for reaching out. A senior billing specialist will respond within one business day.
                    </p>
                    <Button
                      onClick={() => setIsSuccess(false)}
                      className="mt-4 btn-primary-brand"
                    >
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    <div style={{ position: 'absolute', left: '-9999px', opacity: 0, height: 0, overflow: 'hidden' }} aria-hidden="true">
                      <label htmlFor="_hp_website">Website</label>
                      <input type="text" id="_hp_website" name="_hp_website" tabIndex={-1} autoComplete="off" />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label htmlFor="firstName" className="text-[#0B1F2E] font-medium text-sm">
                          First Name <span className="text-red-600">*</span>
                        </Label>
                        <Input
                          id="firstName"
                          name="firstName"
                          autoComplete="given-name"
                          value={formData.firstName}
                          onChange={handleChange}
                          className={fieldErrors.firstName ? 'border-red-500' : 'border-[#D4D8D1]'}
                        />
                        {fieldErrors.firstName && <p className="text-red-600 text-xs">{fieldErrors.firstName}</p>}
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="lastName" className="text-[#0B1F2E] font-medium text-sm">
                          Last Name <span className="text-red-600">*</span>
                        </Label>
                        <Input
                          id="lastName"
                          name="lastName"
                          autoComplete="family-name"
                          value={formData.lastName}
                          onChange={handleChange}
                          className={fieldErrors.lastName ? 'border-red-500' : 'border-[#D4D8D1]'}
                        />
                        {fieldErrors.lastName && <p className="text-red-600 text-xs">{fieldErrors.lastName}</p>}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label htmlFor="email" className="text-[#0B1F2E] font-medium text-sm">
                          Email <span className="text-red-600">*</span>
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={formData.email}
                          onChange={handleChange}
                          className={fieldErrors.email ? 'border-red-500' : 'border-[#D4D8D1]'}
                        />
                        {fieldErrors.email && <p className="text-red-600 text-xs">{fieldErrors.email}</p>}
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="phone" className="text-[#0B1F2E] font-medium text-sm">
                          Phone <span className="text-red-600">*</span>
                        </Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          className={fieldErrors.phone ? 'border-red-500' : 'border-[#D4D8D1]'}
                        />
                        {fieldErrors.phone && <p className="text-red-600 text-xs">{fieldErrors.phone}</p>}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label htmlFor="practiceName" className="text-[#0B1F2E] font-medium text-sm">
                          Practice Name <span className="text-red-600">*</span>
                        </Label>
                        <Input
                          id="practiceName"
                          name="practiceName"
                          autoComplete="organization"
                          value={formData.practiceName}
                          onChange={handleChange}
                          className={fieldErrors.practiceName ? 'border-red-500' : 'border-[#D4D8D1]'}
                        />
                        {fieldErrors.practiceName && <p className="text-red-600 text-xs">{fieldErrors.practiceName}</p>}
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor="numberOfPhysicians" className="text-[#0B1F2E] font-medium text-sm">
                          Physicians <span className="text-red-600">*</span>
                        </Label>
                        <Select value={formData.numberOfPhysicians} onValueChange={handleSelectChange} name="numberOfPhysicians">
                          <SelectTrigger id="numberOfPhysicians" className="border-[#D4D8D1]">
                            <SelectValue placeholder="Select" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">1</SelectItem>
                            <SelectItem value="2-5">2-5</SelectItem>
                            <SelectItem value="6-10">6-10</SelectItem>
                            <SelectItem value="10+">10+</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="message" className="text-[#0B1F2E] font-medium text-sm">
                        Message <span className="text-red-600">*</span>
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        autoComplete="off"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        className={fieldErrors.message ? 'border-red-500' : 'border-[#D4D8D1]'}
                      />
                      {fieldErrors.message && <p className="text-red-600 text-xs">{fieldErrors.message}</p>}
                    </div>

                    <div className="pt-2">
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full btn-primary-brand h-12"
                      >
                        {isSubmitting ? 'Sending...' : 'Send Inquiry'}
                      </Button>
                    </div>
                  </form>
                )}
              </div>

              {/* Right Content */}
              <div className="lg:col-span-6 lg:pt-4">
                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0B1F2E] mb-5 leading-[1.1]">
                  Stop spending clinical hours battling billing delays.
                </h1>
                <p className="text-[#42525E] mb-8 text-base sm:text-lg leading-relaxed">
                  Reclaim staff hours and stabilize collections with specialty-aligned revenue cycle management inside your current EHR. Partnering with TransMedex delivers:
                </p>

                <ul className="space-y-4 mb-10">
                  {bullets.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-[#059669] mt-0.5 shrink-0" strokeWidth={2.5} />
                      <span className="text-[#0B1F2E] font-medium text-[15px]">{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="rounded-xl bg-[#0B1F2E] text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-slate-300">Direct Billing Desk</p>
                    <p className="font-mono text-lg font-semibold text-white mt-0.5 tabular-nums">+1 (609) 793-0400</p>
                  </div>
                  <a
                    href="tel:+16097930400"
                    className="btn-primary-brand py-2.5 px-5 text-sm shrink-0"
                  >
                    <Phone className="w-4 h-4" /> Call Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Band */}
        <section className="py-16 sm:py-20 bg-white border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl font-semibold text-center text-[#0B1F2E] mb-14">
              Our Performance in Numbers
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {stats.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <div key={i} className="flex flex-col items-center p-4 rounded-xl border border-[#E2E5E0] bg-[#FAF9F6]">
                    <Icon className="w-7 h-7 mb-3 text-[#0284C7]" strokeWidth={1.75} />
                    <div className="font-display text-3xl font-semibold text-[#0B1F2E] mb-1 tabular-nums">{stat.value}</div>
                    <div className="text-xs font-medium text-[#42525E] max-w-[160px]">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Analytics Showcase */}
        <section className="py-16 sm:py-20 bg-[#F1F3EF] border-b border-[#E2E5E0]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F2E] mb-4">
              Provider-focused reporting and revenue cycle visibility
            </h2>
            <p className="text-[#42525E] mb-10 max-w-2xl mx-auto">
              Monitor clean claim rates, payer turnaround, and aging buckets with zero guesswork.
            </p>
            <div className="rounded-2xl overflow-hidden border border-[#E2E5E0] shadow-sm bg-white">
              <img
                src="https://images.unsplash.com/photo-1686061594225-3e92c0cd51b0?auto=format&fit=crop&w=1200&q=80"
                alt="Practice financial analytics"
                className="w-full h-auto object-cover max-h-[500px]"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </section>

        {/* Outcomes & Efficiency */}
        <section className="py-16 sm:py-24 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F2E] mb-4">
                  Achieve stronger clinical and financial outcomes
                </h3>
                <p className="text-[#42525E] leading-relaxed mb-6">
                  Partner with TransMedex for streamlined billing operations, lower administrative friction, and complete visibility across encounters, claims, and patient balances.
                </p>
                <Button asChild className="btn-primary-brand">
                  <Link to="/specialties">
                    View Specialties <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
              <div className="rounded-2xl overflow-hidden border border-[#E2E5E0] h-[340px]">
                <img
                  src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1200"
                  alt="Physicians reviewing clinical records"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1 rounded-2xl overflow-hidden border border-[#E2E5E0] h-[340px]">
                <img
                  src="https://images.unsplash.com/photo-1579621970588-a35d0e7ab9b6?auto=format&fit=crop&q=80&w=1200"
                  alt="Practice financial growth"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="order-1 lg:order-2">
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F2E] mb-4">
                  Keep your revenue cycle predictable
                </h3>
                <p className="text-[#42525E] leading-relaxed mb-6">
                  Eliminate billing backlogs and avoid physician burnout with proactive claim scrubbing, fast denial appeals, and consistent patient communication.
                </p>
                <Button asChild className="btn-primary-brand">
                  <Link to="/services">
                    Explore Services <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default ContactPage;
