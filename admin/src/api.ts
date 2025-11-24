const API_BASE = '/api/admin';

export interface Site {
  id: string;
  domain: string;
  name: string;
  description?: string;
  theme?: string;
  settings: any;
  createdAt: string;
  updatedAt: string;
}

export interface PageType {
  id: string;
  siteId: string;
  name: string;
  slug: string;
  fields: any[];
  templateId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Page {
  id: string;
  siteId: string;
  pageTypeId: string;
  slug: string;
  title: string;
  content: any;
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

// Sites
export const getSites = async (): Promise<Site[]> => {
  const response = await fetch(`${API_BASE}/sites`);
  return response.json();
};

export const createSite = async (data: Partial<Site>): Promise<Site> => {
  const response = await fetch(`${API_BASE}/sites`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return response.json();
};

export const updateSite = async (id: string, data: Partial<Site>): Promise<void> => {
  await fetch(`${API_BASE}/sites/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
};

export const deleteSite = async (id: string): Promise<void> => {
  await fetch(`${API_BASE}/sites/${id}`, { method: 'DELETE' });
};

// Page Types
export const getPageTypes = async (siteId: string): Promise<PageType[]> => {
  const response = await fetch(`${API_BASE}/sites/${siteId}/page-types`);
  return response.json();
};

export const createPageType = async (siteId: string, data: Partial<PageType>): Promise<PageType> => {
  const response = await fetch(`${API_BASE}/sites/${siteId}/page-types`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return response.json();
};

export const updatePageType = async (id: string, data: Partial<PageType>): Promise<void> => {
  await fetch(`${API_BASE}/page-types/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
};

export const deletePageType = async (id: string): Promise<void> => {
  await fetch(`${API_BASE}/page-types/${id}`, { method: 'DELETE' });
};

// Pages
export const getPages = async (siteId: string): Promise<Page[]> => {
  const response = await fetch(`${API_BASE}/sites/${siteId}/pages`);
  return response.json();
};

export const getPage = async (id: string): Promise<Page> => {
  const response = await fetch(`${API_BASE}/pages/${id}`);
  return response.json();
};

export const createPage = async (siteId: string, data: Partial<Page>): Promise<Page> => {
  const response = await fetch(`${API_BASE}/sites/${siteId}/pages`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return response.json();
};

export const updatePage = async (id: string, data: Partial<Page>): Promise<void> => {
  await fetch(`${API_BASE}/pages/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
};

export const deletePage = async (id: string): Promise<void> => {
  await fetch(`${API_BASE}/pages/${id}`, { method: 'DELETE' });
};

// Templates
export const getTemplates = async (siteId: string): Promise<Template[]> => {
  const response = await fetch(`${API_BASE}/sites/${siteId}/templates`);
  return response.json();
};

export const getTemplate = async (id: string): Promise<Template> => {
  const response = await fetch(`${API_BASE}/templates/${id}`);
  return response.json();
};

export const createTemplate = async (siteId: string, data: Partial<Template>): Promise<Template> => {
  const response = await fetch(`${API_BASE}/sites/${siteId}/templates`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return response.json();
};

export const updateTemplate = async (id: string, data: Partial<Template>): Promise<void> => {
  await fetch(`${API_BASE}/templates/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
};

export const deleteTemplate = async (id: string): Promise<void> => {
  await fetch(`${API_BASE}/templates/${id}`, { method: 'DELETE' });
};
