import type { SiteConfig } from "@/types/navigation";

export const siteConfig: SiteConfig = {
  brand: {
    name: "THQ.Digital",
    logoSrc: "/images/thq-digital-logo.png",
    logoAlt: "THQ.Digital",
  },
  icons: {
    menuSrc: "/icons/menu.svg",
    closeSrc: "/icons/close.svg",
  },
  navigation: [
    { id: "platform", label: "Platform", href: "#platform" },
    { id: "how-it-works", label: "How it works", href: "#how-it-works" },
    { id: "pricing", label: "Pricing", href: "#pricing" },
    { id: "resources", label: "Resources", href: "#resources" },
    { id: "faqs", label: "FAQs", href: "#faqs" },
  ],
  headerCta: {
    label: "Contact Us",
    href: "#contact",
  },
  hero: {
    headingPrimary: "Enterprise AI Infrastructure",
    headingSecondary: "Governed. Sovereign. Yours.",
    subtitle:
      "Governance, enterprise context, and sovereign inference. One auditable control plane for regulated enterprises.",
    ctaLabel: "Request Architecture Brief",
    ctaIconSrc: "/icons/top-right-arrow.svg",
    leftHandSrc: "/images/left-hand.svg",
    rightHandSrc: "/images/right-hand.svg",
  },
  footer: {
    leftText: "AI execution. Enterprise control.",
    centerLineOne: "Governance, context, and sovereign inference.",
    centerLineTwo: "SaaS · Private VPC · On-premises · Hybrid",
    rightText: "[Explore the Platform]",
    rightHref: "#platform",
  },
};
