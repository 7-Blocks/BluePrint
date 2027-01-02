export interface FooterLinkItem {
  label: string;
  href?: string;
  external?: boolean;
  comingSoon?: boolean;
}

export interface FooterColumn {
  title: string;
  links: FooterLinkItem[];
}

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/features" },
      { label: "How it works", href: "/#how-it-works" },
      { label: "Pricing", href: "/pricing" },
      {
        label: "Changelog",
        href: "https://github.com/7-Blocks/BluePrint/releases",
        external: true,
      },
    ],
  },
  {
    title: "Resources",
    links: [
      {
        label: "Documentation",
        href: "https://github.com/7-Blocks/BluePrint#readme",
        external: true,
      },
      { label: "Templates", comingSoon: true },
      { label: "Blog", comingSoon: true },
      { label: "Support", href: "/contact" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
      { label: "Cookies", href: "/cookies-policy" },
    ],
  },
];

export const FOOTER_SOCIAL_LINKS: ReadonlyArray<{ label: string; href: string }> = [
  { label: "GitHub", href: "https://github.com/7-Blocks" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/7blocks" },
];
