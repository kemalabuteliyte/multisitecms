export interface Env {
  SITE_CONFIG: KVNamespace;
  DB: D1Database;
  ASSETS: R2Bucket;
  ADMIN_PATH: string;
}

export interface Site {
  id: string;
  domain: string;
  name: string;
  description?: string;
  theme?: string;
  createdAt: string;
  updatedAt: string;
  settings: SiteSettings;
}

export interface SiteSettings {
  logoUrl?: string;
  faviconUrl?: string;
  primaryColor?: string;
  secondaryColor?: string;
  customCss?: string;
  customJs?: string;
}

export interface PageType {
  id: string;
  siteId: string;
  name: string;
  slug: string;
  fields: PageField[];
  templateId: string;
  createdAt: string;
  updatedAt: string;
}

export interface PageField {
  name: string;
  type: 'text' | 'textarea' | 'richtext' | 'image' | 'file' | 'select' | 'checkbox' | 'date' | 'number';
  label: string;
  required?: boolean;
  defaultValue?: any;
  options?: string[];
}

export interface Page {
  id: string;
  siteId: string;
  pageTypeId: string;
  slug: string;
  title: string;
  content: Record<string, any>;
  metaTitle?: string;
  metaDescription?: string;
  published: boolean;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Template {
  id: string;
  siteId: string;
  name: string;
  description?: string;
  content: string;
  type: 'page' | 'layout' | 'partial';
  createdAt: string;
  updatedAt: string;
}

export interface RenderedPage {
  html: string;
  headers: Record<string, string>;
  statusCode: number;
}
