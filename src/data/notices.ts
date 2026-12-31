import { PublicNotice } from '../types/notice';

/**
 * Reusable Notice Database (Demo Data)
 * All 10 notices below are labeled with `isDemoData: true` for demonstration purposes.
 */
export const PUBLIC_NOTICES: PublicNotice[] = [
  {
    id: 'demo-scholarship-2026-01',
    title: 'State Merit & Need-Based Undergraduate Scholarship',
    referenceCode: 'EDU-SCH-2026-101',
    department: 'Department of Higher Education',
    category: 'Scholarships',
    urgency: 'High',
    dates: { published: '2026-12-10', deadline: '2027-01-25' },
    affectedArea: 'Statewide Accredited Colleges & Universities',
    description:
      'Annual tuition assistance grant for full-time undergraduate students from low-to-moderate income households.',
    eligibility: [
      'Enrolled full-time in an accredited undergraduate program',
      'Minimum cumulative GPA of 3.0 or equivalent',
      'Household annual income below ₹2,50,000',
    ],
    documents: [
      'Official Academic Transcript',
      'Household Income Certificate or Tax Return',
      'College Enrollment Verification Letter',
      'Government-issued Photo ID',
    ],
    steps: [
      { id: 'sch-1', label: 'Gather academic transcript and income proof' },
      { id: 'sch-2', label: 'Create an account on the State Scholarship Portal' },
      { id: 'sch-3', label: 'Upload documents and submit before January 25, 2027' },
    ],
    fees: 'No application fee (₹0)',
    sourceUrl: 'https://scholarships.gov.in/',
    originalText:
      'NOTICE IS HEREBY GIVEN that pursuant to Higher Education Grant Statute § 12.4, eligible matriculated undergraduates may tender applications for need-based tuition indemnification prior to January 25, 2027.',
    summary:
      'College students with a 3.0+ GPA and household income under ₹2,50,000 can apply for free tuition assistance by January 25, 2027.',
    isDemoData: true,
    contactInfo: {
      phone: '(555) 210-4400',
      email: 'scholarships@plainora.gov',
      officeHours: 'Mon–Fri, 9:00 AM – 5:00 PM',
    },
  },
  {
    id: 'demo-jobs-2026-02',
    title: 'Municipal Civil Service & Administrative Assistant Recruitment',
    referenceCode: 'HR-JOB-2026-204',
    department: 'Municipal Human Resources Commission',
    category: 'Jobs',
    urgency: 'Medium',
    dates: { published: '2026-12-12', deadline: '2027-02-05' },
    affectedArea: 'City Hall & District Service Centers',
    description:
      'Open competitive examination and recruitment for 35 full-time Administrative Assistant I positions across city departments.',
    eligibility: [
      'High school diploma or GED equivalent',
      'At least 1 year of office, clerical, or customer service experience',
      'Eligible to work in the municipality',
    ],
    documents: [
      'Updated Resume / CV',
      'High School Diploma or College Transcript',
      'Two Professional References',
    ],
    steps: [
      { id: 'job-1', label: 'Prepare an updated resume highlighting office skills' },
      { id: 'job-2', label: 'Submit online civil service application form' },
      { id: 'job-3', label: 'Schedule your written exam slot before February 5, 2027' },
    ],
    fees: '₹100 exam processing fee (waived for SC/ST/PwD/women applicants)',
    sourceUrl: 'https://ssc.gov.in/',
    originalText:
      'Be advised that the Civil Service Commission shall commence accepting applications for Class II Administrative Assistants. Candidates must remit the prescribed examination fee prior to February 5, 2027.',
    summary:
      'The city is hiring 35 full-time Administrative Assistants. Apply online and book your exam by February 5, 2027 (₹100 fee, waivers available).',
    isDemoData: true,
    contactInfo: {
      phone: '(555) 210-4820',
      email: 'careers@plainora.gov',
      officeHours: 'Mon–Fri, 8:30 AM – 4:30 PM',
    },
  },
  {
    id: 'demo-healthcare-2026-03',
    title: 'Free Winter Immunization & Preventive Health Screening Clinics',
    referenceCode: 'HLT-CLN-2026-089',
    department: 'Department of Public Health',
    category: 'Healthcare',
    urgency: 'High',
    dates: { published: '2026-12-20', deadline: '2027-01-18' },
    affectedArea: 'All Community Health Centers',
    description:
      'Walk-in and appointment-based flu, RSV, and blood pressure screenings available at no cost to residents.',
    eligibility: [
      'All residents aged 6 months and older',
      'No health insurance required',
    ],
    documents: [
      'Photo ID (optional, for record-keeping)',
      'Previous Vaccination Card (if available)',
    ],
    steps: [
      { id: 'hlt-1', label: 'Find your nearest community health center location' },
      { id: 'hlt-2', label: 'Book a walk-in or morning appointment slot' },
      { id: 'hlt-3', label: 'Bring your previous vaccination card if you have one' },
    ],
    fees: 'Free (₹0) for all residents',
    sourceUrl: 'https://www.mohfw.gov.in/',
    originalText:
      'The Department of Public Health hereby notifies residents that prophylactic immunization services shall be administered without remuneration at designated municipal clinics through January 18, 2027.',
    summary:
      'Free flu shots and health screenings are open to all residents—no insurance needed—through January 18, 2027.',
    isDemoData: true,
    contactInfo: {
      phone: '(555) 210-5100',
      email: 'health@plainora.gov',
      officeHours: 'Mon–Sat, 8:00 AM – 6:00 PM',
    },
  },
  {
    id: 'demo-housing-2026-04',
    title: 'Affordable Rental Housing Lottery & Tenant Assistance',
    referenceCode: 'HSG-RNT-2026-312',
    department: 'Department of Housing & Urban Development',
    category: 'Housing',
    urgency: 'High',
    dates: { published: '2026-12-14', deadline: '2027-01-30' },
    affectedArea: 'Riverfront & Oakridge Mixed-Income Developments',
    description:
      'Applications are open for 120 newly constructed 1-, 2-, and 3-bedroom affordable rental apartments.',
    eligibility: [
      'Household income between 40% and 80% of Area Median Income',
      'Primary residence must be in the unit',
      '18 years of age or older',
    ],
    documents: [
      'Last 4 consecutive pay stubs or benefit award letters',
      'Most recent Federal Tax Return',
      'Government ID for all adult household members',
    ],
    steps: [
      { id: 'hsg-1', label: 'Check your household size against the income chart' },
      { id: 'hsg-2', label: 'Gather pay stubs and tax returns for all adults' },
      { id: 'hsg-3', label: 'Submit lottery entry before January 30, 2027' },
    ],
    fees: 'No application fee (₹0)',
    sourceUrl: 'https://pmaymis.gov.in/',
    originalText:
      'Pursuant to Municipal Housing Ordinance § 8.19, prospective lessees may submit lottery applications for income-restricted dwelling units prior to January 30, 2027.',
    summary:
      'Apply by January 30, 2027 for a lottery to rent 120 new affordable apartments in Riverfront and Oakridge. Free to apply.',
    isDemoData: true,
    contactInfo: {
      phone: '(555) 210-6200',
      email: 'housing@plainora.gov',
      officeHours: 'Mon–Fri, 9:00 AM – 5:00 PM',
    },
  },
  {
    id: 'demo-pension-2026-05',
    title: 'Annual Senior Pensioner Life Certificate & Direct Deposit Renewal',
    referenceCode: 'PEN-SNR-2026-055',
    department: 'Public Employees & Senior Pension Board',
    category: 'Pension',
    urgency: 'High',
    dates: { published: '2026-12-05', deadline: '2027-01-31' },
    affectedArea: 'All Registered Municipal & State Pensioners',
    description:
      'Annual verification required to continue uninterrupted monthly pension direct deposits for 2027.',
    eligibility: [
      'All retired municipal and state employees receiving monthly pension benefits',
      'Surviving spouses receiving survivor benefits',
    ],
    documents: [
      'Pensioner ID Card',
      'Signed Life Certificate Form (or digital biometric check)',
      'Updated Bank Routing/Account Number (only if changed)',
    ],
    steps: [
      { id: 'pen-1', label: 'Download Form LC-2027 or use the mobile verification app' },
      { id: 'pen-2', label: 'Confirm your bank direct deposit details are current' },
      { id: 'pen-3', label: 'Submit verification before January 31, 2027' },
    ],
    fees: 'Free (₹0)',
    sourceUrl: 'https://jeevanpramaan.gov.in/',
    originalText:
      'All annuitants and beneficiaries are hereby required to tender an annual Life Certificate prior to January 31, 2027, failing which monthly disbursements shall be temporarily suspended.',
    summary:
      'Retirees must submit their annual Life Certificate by January 31, 2027 so monthly pension payments continue without pause.',
    isDemoData: true,
    contactInfo: {
      phone: '(555) 210-7300',
      email: 'pensions@plainora.gov',
      officeHours: 'Mon–Fri, 8:00 AM – 4:00 PM',
    },
  },
  {
    id: 'demo-certificates-2026-06',
    title: 'Online Birth, Marriage & Vital Records Certificate Portal',
    referenceCode: 'REG-VIT-2026-019',
    department: 'Office of Vital Records & Civil Registry',
    category: 'Certificates',
    urgency: 'Low',
    dates: { published: '2026-12-01', deadline: '2027-12-31' },
    affectedArea: 'All County Residents',
    description:
      'Certified copies of birth, marriage, and death certificates can now be requested online with 5-day mail delivery.',
    eligibility: [
      'Person named on the record, parents, legal spouse, or legal representative',
    ],
    documents: [
      'Valid Government-issued Photo ID',
      'Proof of relationship (if requesting for a family member)',
    ],
    steps: [
      { id: 'crt-1', label: 'Select the certificate type (Birth, Marriage, or Death)' },
      { id: 'crt-2', label: 'Upload a clear photo of your government ID' },
      { id: 'crt-3', label: 'Pay the ₹50 certified copy fee and choose mail or pickup' },
    ],
    fees: '₹50 per certified copy',
    sourceUrl: 'https://crsorgi.gov.in/',
    originalText:
      'Notice is hereby given that certified vital statistics instruments may be requisitioned electronically upon remittance of the statutory ₹50 fee.',
    summary:
      'Order official birth or marriage certificates online for ₹50 per copy with 5-day mail delivery or local pickup.',
    isDemoData: true,
    contactInfo: {
      phone: '(555) 210-8100',
      email: 'vitalrecords@plainora.gov',
      officeHours: 'Mon–Fri, 8:30 AM – 4:30 PM',
    },
  },
  {
    id: 'demo-admissions-2026-07',
    title: 'Public Magnet High School & Pre-K Lottery Admissions',
    referenceCode: 'EDU-ADM-2026-410',
    department: 'Board of Public Education',
    category: 'Admissions',
    urgency: 'Medium',
    dates: { published: '2026-12-18', deadline: '2027-02-20' },
    affectedArea: 'Unified School District',
    description:
      'Unified enrollment window for Fall 2027 Pre-K seats and specialized STEM/Arts magnet high schools.',
    eligibility: [
      'Pre-K: Children turning 4 years old on or before September 1, 2027',
      'Magnet High School: Rising 9th-grade residents of the school district',
    ],
    documents: [
      'Child’s Birth Certificate',
      'Two Proofs of District Residency (utility bill, lease)',
      'Immunization Record',
    ],
    steps: [
      { id: 'adm-1', label: 'Rank up to 3 preferred schools in the Family Portal' },
      { id: 'adm-2', label: 'Upload birth certificate and two proofs of address' },
      { id: 'adm-3', label: 'Submit application before February 20, 2027' },
    ],
    fees: 'Free (₹0)',
    sourceUrl: 'https://www.education.gov.in/',
    originalText:
      'The Board of Education shall open the unified enrollment window for Pre-Kindergarten and Magnet Secondary placements prior to February 20, 2027.',
    summary:
      'Families can apply for Fall 2027 Pre-K and Magnet High School seats online by February 20, 2027. Free to apply.',
    isDemoData: true,
    contactInfo: {
      phone: '(555) 210-9000',
      email: 'admissions@plainora.gov',
      officeHours: 'Mon–Fri, 8:00 AM – 5:00 PM',
    },
  },
  {
    id: 'demo-welfare-2026-08',
    title: 'Winter Home Heating & Utility Bill Assistance Program',
    referenceCode: 'WLF-UTL-2026-077',
    department: 'Department of Social & Family Services',
    category: 'Welfare',
    urgency: 'High',
    dates: { published: '2026-12-22', deadline: '2027-02-28' },
    affectedArea: 'All Eligible Low-Income Households',
    description:
      'One-time seasonal credit of up to ₹3,000 applied directly to electric or gas heating bills.',
    eligibility: [
      'Household income at or below 150% of Federal Poverty Guidelines',
      'Utility account must be in the applicant’s name',
    ],
    documents: [
      'Most recent electric or gas utility bill',
      'Proof of household income for the past 30 days',
      'Photo ID for the primary applicant',
    ],
    steps: [
      { id: 'wlf-1', label: 'Grab your latest gas or electric bill' },
      { id: 'wlf-2', label: 'Complete the 5-minute online heating assistance form' },
      { id: 'wlf-3', label: 'Submit before February 28, 2027' },
    ],
    fees: 'Free (₹0)',
    sourceUrl: 'https://www.india.gov.in/',
    originalText:
      'Eligible households experiencing financial hardship may apply for seasonal energy indemnification credits prior to February 28, 2027.',
    summary:
      'Eligible households can get up to ₹3,000 toward winter utility bills. Apply online by February 28, 2027.',
    isDemoData: true,
    contactInfo: {
      phone: '(555) 210-3300',
      email: 'welfare@plainora.gov',
      officeHours: 'Mon–Fri, 8:30 AM – 5:00 PM',
    },
  },
  {
    id: 'demo-jobs-2026-09',
    title: 'Paid Summer Youth & Tech Apprenticeship Program',
    referenceCode: 'HR-YTH-2026-112',
    department: 'Department of Labor & Workforce Development',
    category: 'Jobs',
    urgency: 'Medium',
    dates: { published: '2026-12-24', deadline: '2027-03-10' },
    affectedArea: 'Citywide Participating Employers',
    description:
      '8-week paid summer internships (₹15,000/month) in IT support, civic data, and green infrastructure for youth aged 16–24.',
    eligibility: [
      'Residents aged 16 to 24',
      'Available 25–30 hours per week during July and August',
    ],
    documents: [
      'Proof of Age & Residency',
      'Work Permit (if under 18)',
      'Short Personal Statement (150 words)',
    ],
    steps: [
      { id: 'yth-1', label: 'Write a short 150-word interest statement' },
      { id: 'yth-2', label: 'Submit your online youth apprenticeship application' },
    ],
    fees: 'Free (₹0)',
    sourceUrl: 'https://www.ncs.gov.in/',
    originalText:
      'The Workforce Development Division invites applications from qualified youth for remunerated summer apprenticeships prior to March 10, 2027.',
    summary:
      'Residents aged 16–24 can apply for paid (₹15,000/month) 8-week summer tech and civic internships by March 10, 2027.',
    isDemoData: true,
    contactInfo: {
      phone: '(555) 210-4950',
      email: 'youthjobs@plainora.gov',
      officeHours: 'Mon–Fri, 9:00 AM – 5:00 PM',
    },
  },
  {
    id: 'demo-welfare-2026-10',
    title: 'Community Food & Nutrition Voucher Renewal',
    referenceCode: 'WLF-FOD-2026-130',
    department: 'Department of Social & Family Services',
    category: 'Welfare',
    urgency: 'Medium',
    dates: { published: '2026-12-26', deadline: '2027-02-10' },
    affectedArea: 'All Participating Farmers Markets & Grocers',
    description:
      'Annual renewal for fresh produce vouchers for families with young children and seniors aged 65+.',
    eligibility: [
      'Families with children under age 6, or seniors aged 65+',
      'Receiving SNAP, WIC, or Medicaid',
    ],
    documents: [
      'Current SNAP/WIC/Medicaid Card',
      'Photo ID',
    ],
    steps: [
      { id: 'fod-1', label: 'Verify your SNAP, WIC, or Medicaid card is active' },
      { id: 'fod-2', label: 'Renew online or at your local community center by Feb 10' },
    ],
    fees: 'Free (₹0)',
    sourceUrl: 'https://nfsa.gov.in/',
    originalText:
      'Beneficiaries of nutritional assistance programs are advised to renew their seasonal produce vouchers prior to February 10, 2027.',
    summary:
      'Families with young children and seniors 65+ on SNAP, WIC, or Medicaid can renew their free fresh-produce vouchers by February 10, 2027.',
    isDemoData: true,
    contactInfo: {
      phone: '(555) 210-3350',
      email: 'nutrition@plainora.gov',
      officeHours: 'Mon–Fri, 8:30 AM – 4:30 PM',
    },
  },
];
