export interface Product {
  id: number;
  title: string;
  description: string;
  image: string;
}

export interface BlogPost {
  id: number;
  category: string;
  title: string;
  excerpt: string;
  image: string;
}

export interface NavItem {
  label: string;
  href: string;
}