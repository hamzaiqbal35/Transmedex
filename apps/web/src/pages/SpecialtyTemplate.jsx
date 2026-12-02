import React from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  FileCode2,
  Phone,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Button } from '@/components/ui/button';

const specialtyData = {
  'pain-management': {
    title: 'Pain Management',
    variant: 'procedure-blueprint',
    category: 'Interventional & Chronic Care',
    description: 'Precision billing for interventional pain clinics—fluoroscopic-guided injection coding, spinal cord stimulator trials, and chronic therapy prior authorizations.',
    image: 'https://images.unsplash.com/photo-1706353399656-210cca727a33?auto=format&fit=crop&w=1200&q=80',
    cptFocus: ['CPT 64483 / 64484 (Epidurals)', 'CPT 64490–64495 (Facet)', 'CPT 64633–64636 (RFA)', 'Modifier 50 / 59 / LT / RT'],
    metrics: [
      { value: '99.1%', label: 'Injection clean claim rate' },
      { value: '22 Days', label: 'Average A/R turnaround' },
      { value: '96%', label: 'Prior-auth approval rate' },
      { value: '34%', label: 'Denial reduction' },
    ],
    steps: [
      'Pre-visit LCD medical necessity & conservative-therapy documentation check',
      'Fluoroscopy & bilateral modifier (50 / LT / RT) validation',
      'Automated NCCI bundling & frequency-limit scrubbing',
      'Rapid peer-to-peer & clinical appeal defense for denied blocks',
    ],
    challenges: [
      'Strict Medicare & commercial LCD frequency limits on epidurals and RFA',
      'Bilateral vs. multi-level add-on modifier rejections (50, 59, XS)',
      'Missing conservative-therapy or imaging notes triggering CO-50 denials',
    ],
    solutions: [
      'Pre-procedure LCD checklist verified prior to scheduled injections',
      'Interventional pain coders fluent in spinal level & guidance rules',
      'Targeted appeal packets with procedure notes and fluoroscopy logs',
    ],
    procedures: ['Transforaminal Epidurals', 'Facet Joint Injections', 'Radiofrequency Ablation', 'Spinal Cord Stimulators', 'Sacroiliac Joint Blocks', 'Trigger Point Injections'],
    faqs: [
      { q: 'How do you prevent frequency-limit denials on pain injections?', a: 'We track prior injection dates per anatomical region against payer LCDs before scheduling and attach supporting conservative-care documentation.' },
      { q: 'Do you handle ASC and office-based interventional billing?', a: 'Yes — we manage both professional (CMS-1500) and ASC facility (UB-04/837I) claims including device and lead reconciliation.' },
    ],
  },
  'nephrology': {
    title: 'Nephrology',
    variant: 'clinical-split',
    category: 'Renal & Dialysis RCM',
    description: 'Specialized nephrology billing for monthly ESRD capitation (MCP), hospital dialysis rounding, CKD clinic visits, and transplant follow-up.',
    image: 'https://images.unsplash.com/photo-1584516150909-c43483ee7932?auto=format&fit=crop&w=1200&q=80',
    cptFocus: ['CPT 90951–90970 (MCP)', 'CPT 90935 / 90937 (Inpatient)', 'G0420 / G0421 (KDE)', 'Modifier 25 / Q5 / Q6'],
    metrics: [
      { value: '99.0%', label: 'MCP & dialysis clean claims' },
      { value: '23 Days', label: 'Average A/R cycle' },
      { value: '100%', label: 'Dialysis rounding capture' },
      { value: '32%', label: 'Aged 60+ A/R drop' },
    ],
    steps: [
      'Reconcile dialysis unit rounding logs with physician face-to-face counts',
      'Validate age-specific ESRD MCP tier codes (90951–90970)',
      'Separate inpatient acute dialysis from outpatient monthly capitation',
      'Coordinate Medicare ESRD secondary & commercial COB claims',
    ],
    challenges: [
      'Missed inpatient dialysis charges across multiple hospital rounding sites',
      'MCP visit-count documentation gaps (1 vs. 2–3 vs. 4+ visits)',
      'Medicare ESRD 30-month coordination-of-benefits (COB) rejections',
    ],
    solutions: [
      'Daily reconciliation of hospital & dialysis center rounding sheets',
      'Automated MCP tier auditing prior to end-of-month claim release',
      'Proactive commercial-to-Medicare ESRD coordination tracking',
    ],
    procedures: ['Monthly ESRD Capitation (MCP)', 'Inpatient Hemodialysis', 'Home Dialysis Training', 'CKD Stage 3–5 Management', 'Kidney Transplant Follow-Up', 'Kidney Disease Education'],
    faqs: [
      { q: 'Can you reconcile rounding across multiple dialysis centers?', a: 'Yes — we track every nephrologist and APP encounter across DaVita, Fresenius, and hospital units so zero rounding charges are dropped.' },
      { q: 'How do you handle home dialysis (PD / HHD) billing?', a: 'We code home dialysis training, monthly MCP (90963–90966), and supply coordination in full compliance with CMS ESRD rules.' },
    ],
  },
  'asc-billing': {
    title: 'ASC Billing',
    variant: 'revenue-matrix',
    category: 'Ambulatory Surgery Centers',
    description: 'High-yield Ambulatory Surgery Center (ASC) facility billing—carve-out implant recovery, multi-procedure discounting, and out-of-network arbitration.',
    image: 'https://images.unsplash.com/photo-1504813184591-01572f98c85f?auto=format&fit=crop&w=1200&q=80',
    cptFocus: ['Modifier SG / 50 / 51 / 59', 'HCPCS C-Codes & L-Codes', 'Rev Code 0490 / 0278', 'No Surprises Act IDR'],
    metrics: [
      { value: '98.8%', label: 'ASC facility clean claims' },
      { value: '24 Days', label: 'Facility A/R cycle' },
      { value: '100%', label: 'Implant invoice capture' },
      { value: '38%', label: 'Out-of-network recovery' },
    ],
    steps: [
      'Verify surgical prior auth and facility-specific payer benefits pre-op',
      'Reconcile OR operative notes, preference cards, and implant invoices',
      'Sequence CPTs for optimal multi-procedure payment & C-code pass-through',
      'Audit 835 remits against payer ASC grouper / fee schedules',
    ],
    challenges: [
      'Unbilled high-cost orthopedic, spine, and pain implants (Rev Code 0278)',
      'Improper CPT sequencing causing steep 50% multiple-procedure reductions',
      'Commercial payer underpayments vs. negotiated ASC grouper contracts',
    ],
    solutions: [
      'Case-by-case implant invoice matching prior to 837I/837P release',
      'ASC-certified coders sequencing highest-RVU/grouper procedures first',
      'Automated contract variance auditing & underpayment appeals',
    ],
    procedures: ['Orthopedic Arthroscopy', 'GI Endoscopy & Colonoscopy', 'Pain Management Procedures', 'Ophthalmology / Cataract', 'Urology Lithotripsy', 'ENT & Podiatric Surgery'],
    faqs: [
      { q: 'How do you ensure expensive surgical implants are reimbursed?', a: 'We match every OR implant log and vendor invoice to the case before billing, apply proper HCPCS/C-codes, and bill carve-outs per contract.' },
      { q: 'Do you manage both the ASC facility fee and surgeon pro-fee?', a: 'Yes — we can bill the ASC facility alone or coordinate both facility and physician billing cleanly.' },
    ],
  },
  'neurology': {
    title: 'Neurology',
    variant: 'episode-care',
    category: 'Neurodiagnostics & Clinical Care',
    description: 'Certified neurology billing for EEG/EMG/NCS studies, Botox therapeutic injections, infusion therapy, and complex consults.',
    image: 'https://images.unsplash.com/photo-1711409645921-ef3db0501f96?auto=format&fit=crop&w=1200&q=80',
    cptFocus: ['CPT 95816–95822 (EEG)', 'CPT 95907–95913 (NCS)', 'CPT 64615 / J0585 (Botox)', 'Modifier 26 / TC / 59'],
    metrics: [
      { value: '99.0%', label: 'Neurodiagnostic clean rate' },
      { value: '23 Days', label: 'Average A/R turnaround' },
      { value: '48 Hours', label: 'Study-to-claim SLA' },
      { value: '31%', label: 'Diagnostic denial drop' },
    ],
    steps: [
      'Validate nerve-count thresholds and needle EMG pairing rules',
      'Verify prior authorizations for long-term EEG, MRI, and biologics',
      'Audit J0585 Botox unit wastage (JW / JZ modifiers)',
      'Split professional (26) and technical (TC) components cleanly',
    ],
    challenges: [
      'NCS/EMG nerve-count edits and NCCI bundling rejections',
      'Botox & biologic drug wastage (JW/JZ) claim denials',
      'Prior-auth expirations on ambulatory video EEG monitoring',
    ],
    solutions: [
      'Neurology-certified coders auditing study reports before filing',
      'Automated JW/JZ drug-wastage unit verification on every J-code',
      'Dedicated pre-service authorization desk for high-cost diagnostics',
    ],
    procedures: ['Routine & Ambulatory EEG', 'EMG & Nerve Conduction Studies', 'Chronic Migraine Botox', 'MS & Neuropathy Infusions', 'Sleep & Stroke Follow-Up', 'Complex Neuro Consults'],
    faqs: [
      { q: 'How do you handle JW and JZ modifiers for Botox (J0585)?', a: 'We audit administered vs. discarded units on every procedure note and apply JW/JZ modifiers per CMS and commercial rules.' },
      { q: 'Can you bill split 26/TC neurodiagnostic studies?', a: 'Yes — we manage global, professional-only (26), and technical-only (TC) billing across hospital and clinic settings.' },
    ],
  },
  'oncology': {
    title: 'Oncology',
    variant: 'procedure-blueprint',
    category: 'Medical Oncology & Infusion',
    description: 'High-accuracy oncology & hematology billing—chemotherapy infusion hierarchy, buy-and-bill J-codes, oral oncolytics, and financial navigation.',
    image: 'https://images.unsplash.com/photo-1633219664572-473fd988a44f?auto=format&fit=crop&w=1200&q=80',
    cptFocus: ['CPT 96413–96417 (Chemo)', 'CPT 96365–96375 (Infusion)', 'HCPCS J-Codes + JW/JZ', 'Modifier 25 / 59 / XU'],
    metrics: [
      { value: '99.2%', label: 'Infusion clean claim rate' },
      { value: '21 Days', label: 'Drug & infusion A/R' },
      { value: '98%', label: 'Prior-auth clearance' },
      { value: '40%', label: 'High-dollar denial drop' },
    ],
    steps: [
      'Secure drug-specific prior authorizations and copay foundation alignment',
      'Sequence infusion hierarchy (chemo > therapeutic > hydration) by start/stop time',
      'Reconcile NDC numbers, 11-digit formatting, and JW/JZ wastage units',
      'Audit payer remits against ASP + % drug acquisition contracts',
    ],
    challenges: [
      'Complex infusion start/stop time hierarchy errors losing initial-hour fees',
      'High-dollar J-code denials for missing NDCs or invalid unit conversions',
      'Underpayments on expensive biologics and immunotherapies',
    ],
    solutions: [
      'Oncology infusion coders verifying every MAR start/stop timestamp',
      'NDC-to-HCPCS unit cross-check prior to 837 claim transmission',
      'Line-by-line ASP/AWP contract variance auditing on every remit',
    ],
    procedures: ['Chemotherapy Infusions', 'Immunotherapy & Biologics', 'Hydration & Supportive Care', 'Bone Marrow Biopsies', 'Oral Oncolytic Coordination', 'Hematology Consults'],
    faqs: [
      { q: 'How do you prevent infusion hierarchy errors?', a: 'Our oncology coders review Nursing MAR start and stop times to sequence chemotherapy, therapeutic, and hydration infusions in exact CMS hierarchy order.' },
      { q: 'Do you audit high-cost drug reimbursements?', a: 'Yes — every 835 remit is checked against your ASP/contracted fee schedule so drug underpayments are appealed immediately.' },
    ],
  },
  'gastroenterology': {
    title: 'Gastroenterology',
    variant: 'clinical-split',
    category: 'GI & Endoscopy Suites',
    description: 'Streamlined GI billing for screening vs. diagnostic colonoscopies, EGD procedures, pathology correlation, and ASC/office splits.',
    image: 'https://images.unsplash.com/photo-1758691461990-03b49d969495?auto=format&fit=crop&w=1200&q=80',
    cptFocus: ['CPT 45378–45385 (Colonoscopy)', 'CPT 43235–43239 (EGD)', 'Modifier 33 / PT / 59', 'ICD-10 Z12.11 + Findings'],
    metrics: [
      { value: '99.1%', label: 'Endoscopy clean claims' },
      { value: '22 Days', label: 'Average A/R days' },
      { value: '48 Hours', label: 'Path-to-claim SLA' },
      { value: '33%', label: 'Modifier denial drop' },
    ],
    steps: [
      'Hold final coding until pathology report confirms polyp/biopsy findings',
      'Apply preventive-to-diagnostic modifiers (33 commercial, PT Medicare) accurately',
      'Scrub multi-technique colonoscopy bundles (snare + cold forceps)',
      'Reconcile anesthesia, pathology, and GI facility/pro-fee claims',
    ],
    challenges: [
      'Patient-cost-share disputes when screening colonoscopies convert to polypectomy',
      'NCCI bundling denials when multiple biopsy/snare methods occur in one session',
      'Delayed claims waiting on external GI pathology results',
    ],
    solutions: [
      'Strict Modifier 33 and PT sequencing protecting preventive waiver rules',
      'Automated pathology-to-procedure tracking preventing unbilled holds',
      'GI-certified coders versed in anatomical site & technique modifiers',
    ],
    procedures: ['Screening & Diagnostic Colonoscopy', 'Upper GI Endoscopy (EGD)', 'ERCP & EUS', 'Capsule Endoscopy', 'Hemorrhoid Banding', 'Hepatology & IBD Care'],
    faqs: [
      { q: 'How do you code a screening colonoscopy when a polyp is removed?', a: 'We sequence the screening Z-code primary with the polyp diagnosis secondary and apply Modifier PT (Medicare) or 33 (commercial) per payer policy.' },
      { q: 'Do you bill for both GI physicians and GI endoscopy centers?', a: 'Yes — we handle office E/M, physician endoscopy fees, and ASC facility billing.' },
    ],
  },
  'podiatry': {
    title: 'Podiatry',
    variant: 'revenue-matrix',
    category: 'Podiatric & Wound Care',
    description: 'Accurate podiatry billing—routine foot care class findings, wound debridement, diabetic shoes/orthotics, and surgical modifiers.',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80',
    cptFocus: ['CPT 11720 / 11721 / 11055', 'Modifiers Q7 / Q8 / Q9', 'Modifiers T1–T9 / TA', 'CPT 11042–11047 (Wound)'],
    metrics: [
      { value: '98.9%', label: 'Podiatry clean claims' },
      { value: '23 Days', label: 'Average A/R cycle' },
      { value: '95%', label: 'Q-modifier audit pass' },
      { value: '31%', label: 'Aged A/R reduction' },
    ],
    steps: [
      'Audit systemic condition & class findings (Q7/Q8/Q9) on routine foot care',
      'Validate anatomical toe modifiers (TA, T1–T9) and LT/RT laterality',
      'Verify 60-day frequency intervals for Medicare routine foot care',
      'Track DMEPOS orthotic & diabetic shoe medical-necessity documentation',
    ],
    challenges: [
      'High Medicare audit scrutiny on routine foot care without Q-modifiers',
      'Missing toe-specific (T1–T9) or laterality modifiers causing instant rejects',
      'Wound care debridement depth and surface-area documentation gaps',
    ],
    solutions: [
      'Pre-bill Q7/Q8/Q9 & referring-MD date verification on every claim',
      'Podiatry-trained coders applying exact toe and bilateral modifiers',
      'Wound-care template audits ensuring square-centimeter and depth clarity',
    ],
    procedures: ['Routine Foot Care (Q7–Q9)', 'Surgical Nail Avulsion', 'Wound & Ulcer Debridement', 'Bunion & Hammertoe Surgery', 'Diabetic Footwear & Orthotics', 'Plantar Fasciitis Care'],
    faqs: [
      { q: 'How do you prevent Medicare denials on routine foot care?', a: 'We verify systemic condition diagnosis, Q7/Q8/Q9 class findings, attending physician last-seen dates, and the 61-day interval before filing.' },
      { q: 'Do you support DMEPOS billing for diabetic shoes and inserts?', a: 'Yes — we validate certifying physician statements and K-codes prior to claim submission.' },
    ],
  },
  'dental': {
    title: 'Dental',
    variant: 'episode-care',
    category: 'Medical-Dental Cross-Coding',
    description: 'Maximize reimbursements for oral surgery, sleep apnea appliances, TMJ, and medically necessary dental procedures billed to medical plans.',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80',
    cptFocus: ['CDT-to-CPT Cross-Coding', 'HCPCS E0486 (Sleep Apnea)', 'CPT 21110–21249 (Oral)', 'Medical Necessity Narratives'],
    metrics: [
      { value: '98.7%', label: 'Cross-coded clean claims' },
      { value: '25 Days', label: 'Medical payer turnaround' },
      { value: '92%', label: 'Pre-auth approval rate' },
      { value: '29%', label: 'Revenue lift vs dental-only' },
    ],
    steps: [
      'Verify medical insurance benefits & out-of-network exceptions pre-visit',
      'Translate CDT dental codes into compliant CPT/ICD-10 medical claims',
      'Compile clinical narratives, CBCT/panoramic imaging, and sleep studies',
      'Manage medical vs. dental coordination of benefits cleanly',
    ],
    challenges: [
      'Medical payers rejecting CDT codes submitted without CPT/ICD-10 cross-coding',
      'Missing sleep-study or trauma documentation for oral appliances and surgery',
      'Complex coordination of benefits between dental and medical carriers',
    ],
    solutions: [
      'Certified medical-dental cross-coding specialists',
      'Turnkey medical necessity narrative & prior-authorization packets',
      'End-to-end medical 837P filing and commercial payer follow-up',
    ],
    procedures: ['Oral & Maxillofacial Surgery', 'Sleep Apnea Oral Appliances', 'TMJ / TMD Therapy', 'Trauma & Cyst Excisions', 'Implant & Bone Graft Medical', 'IV Sedation & Anesthesia'],
    faqs: [
      { q: 'Which dental procedures can be billed to medical insurance?', a: 'Oral sleep apnea appliances (E0486), impacted wisdom teeth, trauma/pathology surgery, TMJ treatment, and medically necessary bone grafts or implants.' },
      { q: 'Do you handle medical pre-authorizations for dental practices?', a: 'Yes — we submit full clinical narratives and imaging to secure medical pre-determinations before treatment.' },
    ],
  },
  'pediatrics': {
    title: 'Pediatrics',
    variant: 'clinical-split',
    category: 'Pediatric & Adolescent Care',
    description: 'High-volume pediatric billing—well-child preventive bundles, VFC & commercial vaccine administration, developmental screenings, and acute care.',
    image: 'https://images.unsplash.com/photo-1632053002928-1919605ee6f7?auto=format&fit=crop&w=1200&q=80',
    cptFocus: ['CPT 99381–99394 (Well Child)', 'CPT 90460 / 90461 (Vaccines)', 'CPT 96110 / 96127 (Screens)', 'Modifier 25 / SL (VFC)'],
    metrics: [
      { value: '99.2%', label: 'Pediatric clean claims' },
      { value: '20 Days', label: 'Average A/R days' },
      { value: '100%', label: 'Vaccine component capture' },
      { value: '35%', label: 'Preventive revenue lift' },
    ],
    steps: [
      'Audit well-child visits for missed Modifier 25 sick-visit & screening codes',
      'Count exact antigen components for 90460/90461 counseling accuracy',
      'Separate VFC state-supplied (SL modifier) from commercial vaccine stock',
      'Verify newborn coverage within 30-day parental plan enrollment windows',
    ],
    challenges: [
      'Under-coded 90461 multi-component vaccine administration units',
      'Denied sick + well same-day visits missing Modifier 25 or distinct diagnoses',
      'Newborn claims rejecting prior to parent adding infant to insurance',
    ],
    solutions: [
      'Automated antigen-count checks on every immunization encounter',
      'Clear Modifier 25 & screening (96110/96127/99173) capture workflows',
      '30/60-day newborn eligibility tracking and automatic rebilling',
    ],
    procedures: ['Well-Child Preventive Exams', 'Immunization & VFC Billing', 'Developmental & Behavioral Screens', 'Newborn Hospital Rounding', 'Same-Day Sick + Well Visits', 'Pediatric Telehealth'],
    faqs: [
      { q: 'How do you maximize vaccine administration reimbursement?', a: 'We verify every multi-valent vaccine (like DTaP-IPV-Hib) so 90460 and each additional antigen component (90461) are billed accurately.' },
      { q: 'Do you handle Vaccines for Children (VFC) Medicaid rules?', a: 'Yes — we apply state-specific SL modifiers and zero-dollar/nominal-fee VFC billing rules cleanly.' },
    ],
  },
  'obgyn': {
    title: 'OB/GYN',
    variant: 'revenue-matrix',
    category: 'Obstetrics & Gynecology',
    description: 'Comprehensive OB/GYN revenue cycle management—global maternity bundles, split antepartum/delivery care, high-risk MFM, and GYN surgery.',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80',
    cptFocus: ['CPT 59400 / 59510 (Global OB)', 'CPT 59425 / 59426 (Antepartum)', 'Modifier 24 / 25 / 57 / 59', 'Ultrasound & LARC Coding'],
    metrics: [
      { value: '99.0%', label: 'OB/GYN clean claim rate' },
      { value: '23 Days', label: 'Average A/R days' },
      { value: '100%', label: 'LARC & non-global capture' },
      { value: '33%', label: 'Global-split recovery' },
    ],
    steps: [
      'Track global maternity start dates and mid-pregnancy insurance changes',
      'Separate non-global visits (ultrasounds, NSTs, acute complications) cleanly',
      'Verify LARC device (IUD/Nexplanon) buy-and-bill J-codes & placement',
      'Audit gynecologic surgical bundles and assistant-surgeon modifiers',
    ],
    challenges: [
      'Lost revenue when patients switch insurance mid-pregnancy during global OB',
      'Incorrectly bundled ultrasounds, NSTs, or acute visits into global maternity',
      'Underpaid LARC devices (J7298/J7307) and surgical hysterectomies',
    ],
    solutions: [
      'Proactive mid-pregnancy coverage monitoring & antepartum split coding',
      'OB/GYN coders separating billable non-global diagnostics from routine visits',
      'Device-acquisition and surgical modifier audits on every GYN case',
    ],
    procedures: ['Global Maternity Packages', 'High-Risk & Split OB Care', 'OB Ultrasounds & NSTs', 'LARC Insertion & Removal', 'Laparoscopic GYN Surgery', 'Annual Well-Woman Exams'],
    faqs: [
      { q: 'How do you handle a patient who changes insurance mid-pregnancy?', a: 'We unbundle the global package into itemized antepartum visits (59425/59426) for the first payer and delivery/postpartum codes for the active payer at delivery.' },
      { q: 'Are ultrasounds and non-stress tests included in global OB?', a: 'No — diagnostic OB ultrasounds, NSTs, and unrelated acute visits are separately billable when properly coded and documented.' },
    ],
  },
};

const fallbackSpecialty = (slug) => {
  const title = (slug || 'Specialty')
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
  return {
    title,
    variant: 'clinical-split',
    category: 'Specialty RCM',
    description: `Dedicated ${title} medical billing, certified CPT/ICD-10 coding, and proactive denial defense inside your existing EHR.`,
    image: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1200&q=80',
    cptFocus: ['Specialty CPT & HCPCS', 'ICD-10 Specificity', 'NCCI & Modifier Validation', '835 Variance Audits'],
    metrics: [
      { value: '98.9%', label: 'First-pass clean claims' },
      { value: '24 Days', label: 'Average A/R days' },
      { value: '48 Hours', label: 'Charge-to-claim SLA' },
      { value: '30%', label: 'Aged A/R reduction' },
    ],
    steps: [
      'Specialty charge capture & template discovery',
      'Certified CPT, ICD-10, and modifier validation',
      'Pre-submission payer rule & LCD scrubbing',
      'Daily denial triage and clinical appeal packets',
    ],
    challenges: [
      'Specialty modifier & NCCI bundling rejections',
      'Missing prior authorizations and medical-necessity documentation',
      'Aged 60/90+ day insurance balances draining cash flow',
    ],
    solutions: [
      `Dedicated AAPC-certified ${title} coders`,
      'Automated pre-bill scrubbing inside your EHR',
      'Aggressive 30/60/90+ day A/R follow-up and appeals',
    ],
    procedures: ['Consults & E/M Visits', 'Diagnostic Testing', 'Outpatient Procedures', 'Telehealth Services'],
    faqs: [
      { q: `Do you integrate with our EHR for ${title} billing?`, a: 'Yes — our specialists work directly inside 33+ EHR platforms with zero software migration.' },
    ],
  };
};

function SpecialtyBreadcrumb({ title, dark = true }) {
  return (
    <nav aria-label="Breadcrumb" className={`mb-5 flex items-center gap-1.5 text-xs font-medium ${dark ? 'text-slate-300' : 'text-[#42525E]'}`}>
      <Link to="/" className={dark ? 'hover:text-white' : 'hover:text-[#0B1F2E]'}>Home</Link>
      <ChevronRight className="w-3.5 h-3.5 opacity-60" />
      <Link to="/specialties" className={dark ? 'hover:text-white' : 'hover:text-[#0B1F2E]'}>Specialties</Link>
      <ChevronRight className="w-3.5 h-3.5 opacity-60" />
      <span className={dark ? 'text-white font-semibold' : 'text-[#0B1F2E] font-semibold'}>{title}</span>
    </nav>
  );
}

function SpecialtyCTA({ title }) {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#0B1F2E] text-white p-8 sm:p-12 grid gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs text-[#38BDF8] font-semibold uppercase tracking-wider">{title} Revenue Cycle Pod</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-white">Ready to protect every {title} dollar?</h2>
            <p className="mt-2 text-slate-300 max-w-2xl">Schedule a complimentary 10-day coding and A/R audit—zero setup fees and no EHR migration required.</p>
          </div>
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
            <Button asChild className="btn-primary-brand h-12 px-6 justify-center">
              <Link to="/contact">Request {title} Audit <ArrowRight className="w-4 h-4" /></Link>
            </Button>
            <Link to="/specialties" className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 px-6 h-12 text-sm font-semibold text-white hover:bg-white/10">
              <ArrowLeft className="w-4 h-4" /> All Specialties
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProcedureBlueprintLayout({ data }) {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0B1F2E]">
      <Header />
      <main>
        <section className="bg-[#0B1F2E] text-white py-14 lg:py-20 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <SpecialtyBreadcrumb title={data.title} dark />
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#132B3D] px-3 py-1 text-xs font-medium text-[#38BDF8] mb-4">
                <FileCode2 className="w-3.5 h-3.5" /> {data.category}
              </span>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.08] text-white">
                {data.title} Billing &amp; Coding Services
              </h1>
              <p className="mt-5 max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">{data.description}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild className="btn-primary-brand h-12 px-7">
                  <Link to="/contact">Get {data.title} Quote <ArrowRight className="w-4 h-4" /></Link>
                </Button>
                <a href="tel:+16097930400" className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-6 h-12 text-sm font-semibold text-white hover:bg-white/10 tabular-nums">
                  <Phone className="w-4 h-4 text-[#38BDF8]" /> +1 (609) 793-0400
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-[#132B3D] p-6 shadow-2xl space-y-3">
                <p className="font-mono text-xs font-semibold text-[#38BDF8] pb-3 border-b border-white/10">
                  CERTIFIED CODING &amp; MODIFIER FOCUS
                </p>
                {data.cptFocus.map((code) => (
                  <div key={code} className="rounded-lg bg-[#0B1F2E]/80 px-4 py-3 border border-white/10 font-mono text-xs sm:text-sm text-white">
                    {code}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-14 bg-white border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 overflow-hidden rounded-2xl border border-[#E2E5E0] shadow-sm">
              <img src={data.image} alt={data.title} className="w-full h-[300px] sm:h-[360px] object-cover" loading="eager" decoding="async" />
            </div>
            <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
              {data.metrics.map((m) => (
                <div key={m.label} className="rounded-xl border border-[#E2E5E0] bg-[#FAF9F6] p-6">
                  <div className="font-display text-3xl font-semibold text-[#0284C7] tabular-nums">{m.value}</div>
                  <p className="mt-1.5 text-sm text-[#42525E]">{m.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-[#FAF9F6] border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-[#E2E5E0] bg-white p-7 space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#0B1F2E]">Denial Risks We Eliminate</h2>
              {data.challenges.map((c) => (
                <div key={c} className="rounded-lg bg-[#FAF9F6] border border-[#E2E5E0] p-4 text-sm text-[#42525E]">{c}</div>
              ))}
            </div>
            <div className="rounded-2xl border border-[#E2E5E0] bg-white p-7 space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#0B1F2E]">TransMedex {data.title} Workflow</h2>
              {data.steps.map((s, i) => (
                <div key={s} className="flex items-start gap-3 text-sm text-[#0B1F2E]">
                  <span className="font-mono text-xs font-semibold text-white bg-[#0B1F2E] px-2 py-0.5 rounded shrink-0">0{i + 1}</span>
                  <span>{s}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <SpecialtyCTA title={data.title} />
      </main>
      <Footer />
    </div>
  );
}

function ClinicalSplitLayout({ data }) {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0B1F2E]">
      <Header />
      <main>
        <section className="bg-[#FAF9F6] py-14 lg:py-20 border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <SpecialtyBreadcrumb title={data.title} dark={false} />
              <span className="inline-flex items-center gap-2 rounded-full bg-[#0284C7]/10 px-3 py-1 text-xs font-semibold text-[#0284C7] mb-4">
                <Stethoscope className="w-3.5 h-3.5" /> {data.category}
              </span>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.08] text-[#0B1F2E]">
                {data.title} Medical Billing Services
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#42525E] leading-relaxed">{data.description}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button asChild className="btn-primary-brand h-12 px-7">
                  <Link to="/contact">Schedule {data.title} Audit <ArrowRight className="w-4 h-4" /></Link>
                </Button>
                <Button asChild variant="outline" className="btn-secondary-brand h-12 px-6">
                  <Link to="/pricing">View Pricing</Link>
                </Button>
              </div>
            </div>
            <div className="lg:col-span-6 overflow-hidden rounded-2xl border border-[#E2E5E0] bg-[#0B1F2E] shadow-xl">
              <img src={data.image} alt={data.title} className="w-full h-[300px] sm:h-[380px] object-cover" loading="eager" decoding="async" />
              <div className="px-5 py-3.5 bg-[#0B1F2E] text-white text-xs flex justify-between">
                <span>AAPC-Certified {data.title} Coders</span>
                <span className="font-mono text-[#10B981]">{data.metrics[0]?.value} Clean</span>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#0B1F2E] text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {data.metrics.map((m) => (
              <div key={m.label} className="dark-card p-5">
                <div className="font-display text-3xl font-semibold text-[#38BDF8] tabular-nums">{m.value}</div>
                <p className="mt-1 text-xs text-slate-300">{m.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-16 bg-white border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-display text-3xl font-semibold text-[#0B1F2E]">Procedures &amp; Services Covered</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {data.procedures.map((proc) => (
                  <div key={proc} className="rounded-xl border border-[#E2E5E0] bg-[#FAF9F6] px-4 py-3.5 text-sm font-semibold text-[#0B1F2E] flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" /> {proc}
                  </div>
                ))}
              </div>
              <div className="pt-4 space-y-3">
                <h3 className="font-display text-2xl font-semibold text-[#0B1F2E]">How Our {data.title} Pod Solves Denials</h3>
                {data.solutions.map((sol) => (
                  <div key={sol} className="rounded-xl border border-[#E2E5E0] bg-white p-4 text-sm text-[#42525E]">{sol}</div>
                ))}
              </div>
            </div>
            <aside className="lg:col-span-5 rounded-2xl border border-[#E2E5E0] bg-[#FAF9F6] p-7 h-fit space-y-5">
              <h3 className="font-display text-2xl font-semibold text-[#0B1F2E]">Specialty FAQs</h3>
              {data.faqs.map((f) => (
                <div key={f.q} className="rounded-xl border border-[#E2E5E0] bg-white p-4">
                  <p className="font-semibold text-sm text-[#0B1F2E]">{f.q}</p>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#42525E] leading-relaxed">{f.a}</p>
                </div>
              ))}
            </aside>
          </div>
        </section>

        <SpecialtyCTA title={data.title} />
      </main>
      <Footer />
    </div>
  );
}

function RevenueMatrixLayout({ data }) {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0B1F2E]">
      <Header />
      <main>
        <section className="relative bg-[#0B1F2E] text-white py-16 lg:py-24 overflow-hidden">
          <div className="absolute inset-0 bg-cover bg-center opacity-25" style={{ backgroundImage: `url('${data.image}')` }} aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F2E] via-[#0B1F2E]/92 to-[#0B1F2E]/75" aria-hidden="true" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SpecialtyBreadcrumb title={data.title} dark />
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-medium text-white mb-4">
                <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" /> {data.category}
              </span>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.08] text-white">
                {data.title} Revenue Cycle Management
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed">{data.description}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild className="btn-primary-brand h-12 px-7">
                  <Link to="/contact">Start {data.title} Audit <ArrowRight className="w-4 h-4" /></Link>
                </Button>
              </div>
            </div>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {data.metrics.map((m) => (
                <div key={m.label} className="dark-card p-5">
                  <div className="font-display text-3xl font-semibold text-[#38BDF8] tabular-nums">{m.value}</div>
                  <p className="mt-1 text-xs text-slate-300">{m.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-white border-b border-[#E2E5E0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-6 space-y-4">
              <h2 className="font-display text-3xl font-semibold text-[#0B1F2E]">Key CPT &amp; Modifier Controls</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {data.cptFocus.map((c) => (
                  <div key={c} className="rounded-xl border border-[#E2E5E0] bg-[#FAF9F6] p-4 font-mono text-xs font-semibold text-[#0B1F2E]">{c}</div>
                ))}
              </div>
              <h3 className="pt-4 font-display text-2xl font-semibold text-[#0B1F2E]">Common Payer Friction</h3>
              {data.challenges.map((ch) => (
                <div key={ch} className="rounded-xl border border-[#E2E5E0] bg-white p-4 text-sm text-[#42525E]">{ch}</div>
              ))}
            </div>
            <div className="lg:col-span-6 space-y-4">
              <h2 className="font-display text-3xl font-semibold text-[#0B1F2E]">4-Step {data.title} Execution</h2>
              {data.steps.map((st, idx) => (
                <div key={st} className="rounded-xl border border-[#E2E5E0] bg-[#FAF9F6] p-5 flex items-start gap-4">
                  <span className="font-mono text-xs font-semibold text-white bg-[#0284C7] px-2.5 py-1 rounded shrink-0">0{idx + 1}</span>
                  <p className="text-sm font-medium text-[#0B1F2E]">{st}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <SpecialtyCTA title={data.title} />
      </main>
      <Footer />
    </div>
  );
}

const SPECIALTY_LAYOUTS = {
  'procedure-blueprint': ProcedureBlueprintLayout,
  'clinical-split': ClinicalSplitLayout,
  'revenue-matrix': RevenueMatrixLayout,
  'episode-care': ClinicalSplitLayout,
};

export default function SpecialtyTemplate() {
  const { slug } = useParams();
  const normalized = (slug || '').toLowerCase().trim();
  const data = specialtyData[normalized] || fallbackSpecialty(normalized);
  const Layout = SPECIALTY_LAYOUTS[data.variant] || ClinicalSplitLayout;
  return <Layout data={data} />;
}
