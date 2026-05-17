import { IconProps } from "@tabler/icons-react";

export interface IFAQs {
  question: string;
  answer: string;
}

export interface IFAQDetails {
  sectionId: string;
  sectionLabel: string;
  faqs: IFAQs[];
}

export interface IAboutFeature {
  icon: React.FC<IconProps>;
  label: string;
}

export interface IAbout {
  sectionId: string;
  sectionLabel: string;
  description: string;
  features: IAboutFeature[];
  videoSrc: string;
}

export interface IFooterSocialLink {
  icon: React.FC<IconProps>;
  href: string;
  label: string;
}

export interface IFooter {
  copyrightNotice: string;
  socialLinks: IFooterSocialLink[];
}

export interface IHeroBadge {
  icon: React.FC<IconProps>;
  text: string;
}

export interface IHeroSocialProof {
  images: string[];
  text: string;
}

export interface IHero {
  sectionId: string;
  badge: IHeroBadge;
  title: string;
  subtitle: string;
  socialProof: IHeroSocialProof;
  heroImage: string;
}
