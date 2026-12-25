export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  heading: string;
  links: FooterLink[];
}

export interface FooterProps {
  brandName: string;
  tagline: string;
  columns: FooterColumn[];
}
