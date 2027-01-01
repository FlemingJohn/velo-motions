export interface NavLinkItem {
  label: string;
  href: string;
  badge?: string;
}

export interface NavbarProps {
  brandName: string;
  links: NavLinkItem[];
  githubUrl: string;
  primaryAction: string;
  primaryHref: string;
}
