export interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface FooterColumn {
  heading: string;
  links: FooterLink[];
}

export interface FooterProps {
  brandName: string;
  tagline: string;
  githubUrl: string;
  columns: FooterColumn[];
}
