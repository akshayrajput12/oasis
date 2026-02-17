
export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceCard {
  title: string;
  description: string;
  icon: string;
}

export interface WhyReason {
  title: string;
  description: string;
  icon: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface ApproachBenefit {
  title: string;
  description: string;
  icon: string;
}

export interface ComplianceBenefit {
  id: string;
  title: string;
  description: string;
  colorClass: string;
  accentClass: string;
}
