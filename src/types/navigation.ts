export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SiteConfig {
  brand: {
    name: string;
    logoSrc: string;
    logoAlt: string;
  };
  icons: {
    menuSrc: string;
    closeSrc: string;
  };
  navigation: NavItem[];
  headerCta: {
    label: string;
    href: string;
  };
  hero: {
    headingPrimary: string;
    headingSecondary: string;
    subtitle: string;
    ctaLabel: string;
    ctaIconSrc: string;
    leftHandSrc: string;
    rightHandSrc: string;
  };
  footer: {
    leftText: string;
    centerLineOne: string;
    centerLineTwo: string;
    rightText: string;
    rightHref: string;
  };
}
