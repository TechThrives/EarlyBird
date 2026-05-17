import { IconBolt, IconMail, IconUsers, IconBrandGithub, IconBrandX, IconChecklist } from "@tabler/icons-react";
import {
  IHero,
  IHeroBadge,
  IHeroSocialProof,
  IAboutFeature,
  IAbout,
  IFAQDetails,
  IFAQs,
  IFooter,
  IFooterSocialLink,
} from "@/types";

export const site = {
  siteName: "EarlyBird",
  siteUrl: "https://earlybird.app",
  logos: {
    light: "https://api.iconify.design/tabler:rocket.svg?color=%232e8b5f",
    dark: "https://api.iconify.design/tabler:rocket.svg?color=%232e8b5f",
  },
  metadata: {
    title: "EarlyBird — Modern Waitlist Template",
    description: "Launch your waitlist in minutes. Collect users, send emails with Resend, and grow before launch.",
  },
};

export const heroBadge: IHeroBadge = {
  icon: IconBolt,
  text: "Launch your waitlist today",
};

export const heroSocialProof: IHeroSocialProof = {
  images: Array.from(
    { length: 5 },
    (_, i) => `https://api.dicebear.com/9.x/notionists/svg?seed=${i + (Math.random() * 1000).toFixed(0)}`,
  ),
  text: "1,000+ users already joined waitlists built with EarlyBird",
};

export const heroDetails: IHero = {
  sectionId: "hero",
  badge: heroBadge,
  title: "Launch Your Waitlist Before You Launch Your Product",
  subtitle: "Collect early users, manage signups, and send automated emails with Resend integration.",
  socialProof: heroSocialProof,
  heroImage: "/images/hero_image.webp",
};

export const aboutFeatures: IAboutFeature[] = [
  { icon: IconUsers, label: "Collect Waitlist Users" },
  { icon: IconMail, label: "Resend Email Integration" },
  { icon: IconChecklist, label: "Multi-Step Onboarding" },
  { icon: IconBolt, label: "Fast Setup" },
];

export const aboutDetails: IAbout = {
  sectionId: "about",
  sectionLabel: "Built for modern product launches",
  description:
    "EarlyBird helps you launch a beautiful waitlist page, capture emails, send automated confirmations, and manage your audience before launch day.",
  features: aboutFeatures,
  videoSrc:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260329_050842_be71947f-f16e-4a14-810c-06e83d23ddb5.mp4",
};

export const faqs: IFAQs[] = [
  {
    question: "What is EarlyBird?",
    answer: "EarlyBird is a modern waitlist template for startups, SaaS products, and indie launches.",
  },
  {
    question: "Does it support Resend integration?",
    answer: "Yes. Connect Resend to automatically send confirmation and onboarding emails to users.",
  },
  {
    question: "Can I export my waitlist users?",
    answer: "Yes. You can export all collected users anytime from the dashboard.",
  },
  {
    question: "Can I customize the template?",
    answer: "Absolutely. Edit branding, colors, text, sections, and layout easily.",
  },
  {
    question: "Is it mobile responsive?",
    answer: "Yes. EarlyBird is fully responsive and optimized for all devices.",
  },
  {
    question: "How fast can I launch?",
    answer: "Most users can launch their waitlist within 10 minutes.",
  },
];

export const faqDetails: IFAQDetails = {
  sectionId: "faq",
  sectionLabel: "FAQ",
  faqs: faqs,
};

export const footerLinks: IFooterSocialLink[] = [
  { icon: IconBrandGithub, href: "#", label: "GitHub" },
  { icon: IconBrandX, href: "#", label: "Twitter" },
];

export const footerDetails: IFooter = {
  copyrightNotice: `© ${new Date().getFullYear()} EarlyBird. All rights reserved.`,
  socialLinks: footerLinks,
};
