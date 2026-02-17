
import { NavItem, ServiceCard, WhyReason, FAQ, ApproachBenefit, ComplianceBenefit } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Why It Matters', href: '#why-matter' },
  { label: 'Services', href: '#services' },
  { label: 'Our Approach', href: '#approach' },
  { label: 'Compliance', href: '#compliance' },
];

export const WHY_REASONS: WhyReason[] = [
  {
    title: 'Patient Information Protection',
    description: 'They ensure complete protection of patient information through robust HIPAA adherence and secure data workflows.',
    icon: 'security'
  },
  {
    title: 'Mitigation of Legal Risks',
    description: 'Legal risks can be mitigated, and operational efficiency can be boosted with the help of effective solutions imposed by expert consultants.',
    icon: 'gavel'
  },
  {
    title: 'Audit Readiness',
    description: 'Complex protocols of compliance, audit, and workflow streamlining are made easy with expert healthcare consultants who identify and bridge gaps.',
    icon: 'fact_check'
  }
];

export const SERVICES: ServiceCard[] = [
  {
    title: 'Coding & OASIS Review',
    description: 'Proper PDGM compliance and ICD-10-CM coding for home health organizations.',
    icon: 'description'
  },
  {
    title: 'Prior Authorizations',
    description: 'Approvals are efficiently managed so that unnecessary delays in patient care can be controlled, or for, best, completely prevented.',
    icon: 'assignment_turned_in'
  },
  {
    title: 'Clinical Review',
    description: 'In-depth chart reviews can be accessed for the verification of accuracy in clinical documentation and compliance.',
    icon: 'rate_review'
  },
  {
    title: 'Data Entry',
    description: 'Safe and precise data handling of the EMR systems is another promising benefit of Gravita Healthcare Compliance Services along with its deeper industry knowledge.',
    icon: 'database'
  }
];

export const APPROACH_BENEFITS: ApproachBenefit[] = [
  {
    title: 'Proactive & Tailored Approach',
    description: 'We believe in a proactive, tailored, and organized approach, implementing accurate measures in assessments and gap identification.',
    icon: 'verified_user'
  },
  {
    title: 'Monitoring & Risk Management',
    description: 'Our focus is on monitoring, risk management, and audits for the maintenance of high quality standards and reduced legal exposure.',
    icon: 'trending_up'
  }
];

export const COMPLIANCE_BENEFITS: ComplianceBenefit[] = [
  {
    id: '01',
    title: 'Risk Reduction',
    description: 'Financial and legal risks are reduced with better patient safety through Gravita’s regulatory compliance methods.',
    colorClass: 'hover:bg-clay',
    accentClass: 'text-clay'
  },
  {
    id: '02',
    title: 'Efficiency',
    description: 'Healthcare agencies benefit from proper compliance and associated benefits such as enhanced reimbursement processes and streamlined workflow.',
    colorClass: 'hover:bg-moss',
    accentClass: 'text-moss'
  },
  {
    id: '03',
    title: 'Patient Trust',
    description: 'Patient safety, trust, and operational efficiency help create a safe environment for patients in Health Regulatory Compliance.',
    colorClass: 'hover:bg-earth-green',
    accentClass: 'text-earth-green'
  },
  {
    id: '04',
    title: 'Scalability',
    description: 'Healthcare providers can focus on quality patient care while ensuring their company meets all regulatory standards.',
    colorClass: 'hover:bg-clay',
    accentClass: 'text-clay'
  }
];

export const FAQS: FAQ[] = [
  {
    question: 'What are healthcare compliance solutions?',
    answer: 'Healthcare compliance solutions are frameworks, processes, and tools encouraging healthcare companies to understand and follow the most complex regulations, laws, and ethical standards.'
  },
  {
    question: 'Why is regulatory compliance important in healthcare?',
    answer: 'It is crucial for adhering to legal and federal laws, preserving patient information with safety, minimizing penalties, and maintaining accreditation.'
  },
  {
    question: 'Who needs healthcare compliance solutions?',
    answer: 'Organizations that are involved with the handling of patient data and delivering clinical services should adhere to compliance solutions demanding proper Medical Regulatory Compliance.'
  },
  {
    question: 'How do compliance solutions support organizations?',
    answer: 'Through policy implementation, audits, staff training, risk assessments, and related support to make sure that compliance is relevant and adheres to even stringent laws.'
  },
  {
    question: 'What challenges do organizations face with compliance?',
    answer: 'Common challenges may include complex regulations, documentation issues, penalties, and data privacy risks. Professional consultants help find the most feasible solution.'
  }
];

export const IMAGES = {
  HERO: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDhq4knMkXQjN2FyDJ8xQMUCOcpB76iVv6g8AYzMISgkiaIty2LyYsy19U-MwLNZFvsMm8bSonFtwiYVBKQkA3noaEOOyKECK0KRZFJmuS9DqlL6HebVoB5A5eSYLgir617qprieTJcKoJyDtLSeVm4fndSg3z93UyzOFw6i44pzQiXUOYfTusFHgtOdr50kTs01t-havC1iMvazt2plFv1KyCd9Zg2puNZp8UdfXCaFDol9ipN1KF4fN0EdB2C_RtOtfNlzTUDuLzg',
  AVATAR1: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDhq4knMkXQjN2FyDJ8xQMUCOcpB76iVv6g8AYzMISgkiaIty2LyYsy19U-MwLNZFvsMm8bSonFtwiYVBKQkA3noaEOOyKECK0KRZFJmuS9DqlL6HebVoB5A5eSYLgir617qprieTJcKoJyDtLSeVm4fndSg3z93UyzOFw6i44pzQiXUOYfTusFHgtOdr50kTs01t-havC1iMvazt2plFv1KyCd9Zg2puNZp8UdfXCaFDol9ipN1KF4fN0EdB2C_RtOtfNlzTUDuLzg',
  AVATAR2: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBnIe8oNajlFOLYNKU_GQmfCDIvWB59U0Kz_-a5-Ov4jmnXi3UnWDeQ44nYwdhqQ8pC7cuoPykOqN1SB5cZJmFI1IQU0H0GOVHZ0nLqdbJpUhjqWL0iG9a0ITNfrYY1CAt_VFqLhN9A1fe_m_pNCXXQHoY-FeeQoAHjjXhUEEDIAk0AFFryQA4kfNBum1iXScklyvjolpsW1S2KWvHZXU6821901Cwbi689sFiyzKWxs5YxXwNG3-fwfO1CmjevDFSwg1ZuosiVpJ-7',
  APPROACH: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAIsJdVCjojDNwjcaG3guGtHbFM2EqbWw9aQcBNcsIEutTNkUzrJUhENoRjXGexQDHdOjqejfjQ0PRpiE1BgirIFQwafszzatMdxe2lnBwX21vhcfw9s4TIr4j7fbttor_SEG8JjIRzq67JKavbpetuv-SItoCJPHcUEEDh9tWHYvZnpxYwtG5ZzZNhaJT-mSTEDpRp8-P94YiqYUVcwXPXY9NXn2RTGHJH8u3YRMZ_1ICMpCE0eYTU1tsfJanjj2WWj6NqLIm11jHi',
};

export const HERO_DATA = {
  smallText: "Expert Healthcare Compliance Services",
  headline: "Healthcare with integrity.",
  description: "Gravitaoasis Review helps with skilled services that are aimed at the protection of patient data, optimization of clinical documentation, and improvement of operational efficiency.",
  cta: "Consult Our Experts",
  inputPlaceholder: "Enter your email", // Note: The new design has a button, not an input. But keeping fields consistent if needed. Actually new design has just a button.
  stats: [
    { value: "500+", label: "Businesses Scaled" },
    { value: "95%", label: "Growth Rate" },
    { value: "15+", label: "Certified Experts" },
    { value: "100%", label: "Client Satisfaction" }
  ]
};

export const MARQUEE_LOGOS = [
  { name: "HealthGuard", url: "https://placehold.co/200x80/2f413b/F5F2ED?text=HealthGuard&font=playfair" },
  { name: "MediSafe", url: "https://placehold.co/200x80/2f413b/F5F2ED?text=MediSafe&font=playfair" },
  { name: "CarePlus", url: "https://placehold.co/200x80/2f413b/F5F2ED?text=CarePlus&font=playfair" },
  { name: "BioLife", url: "https://placehold.co/200x80/2f413b/F5F2ED?text=BioLife&font=playfair" },
  { name: "OasisPro", url: "https://placehold.co/200x80/2f413b/F5F2ED?text=OasisPro&font=playfair" },
  { name: "Compyla", url: "https://placehold.co/200x80/2f413b/F5F2ED?text=Compyla&font=playfair" },
  { name: "ReguWell", url: "https://placehold.co/200x80/2f413b/F5F2ED?text=ReguWell&font=playfair" },
  { name: "DataSecure", url: "https://placehold.co/200x80/2f413b/F5F2ED?text=DataSecure&font=playfair" }
];
