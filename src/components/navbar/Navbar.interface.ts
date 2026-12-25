export interface NavLinkItem {
  label: string;
  href: string;
}

export interface NavbarProps {
  brandName: string;
  links: NavLinkItem[];
  secondaryAction: string;
  secondaryHref: string;
  primaryAction: string;
  primaryHref: string;
}
