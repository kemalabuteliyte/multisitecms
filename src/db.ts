import { Env, Site, PageType, Page, Template } from './types';

export class Database {
  constructor(private db: D1Database) {}

  // Sites
  async getSiteByDomain(domain: string): Promise<Site | null> {
    const result = await this.db
      .prepare('SELECT * FROM sites WHERE domain = ?')
      .bind(domain)
      .first();

    if (!result) return null;

    return {
      id: result.id as string,
      domain: result.domain as string,
      name: result.name as string,
      description: result.description as string | undefined,
      theme: result.theme as string | undefined,
      settings: JSON.parse(result.settings as string),
      createdAt: result.created_at as string,
      updatedAt: result.updated_at as string,
    };
  }

  async getAllSites(): Promise<Site[]> {
    const result = await this.db
      .prepare('SELECT * FROM sites ORDER BY created_at DESC')
      .all();

    return result.results.map(row => ({
      id: row.id as string,
      domain: row.domain as string,
      name: row.name as string,
      description: row.description as string | undefined,
      theme: row.theme as string | undefined,
      settings: JSON.parse(row.settings as string),
      createdAt: row.created_at as string,
      updatedAt: row.updated_at as string,
    }));
  }

  async createSite(site: Omit<Site, 'createdAt' | 'updatedAt'>): Promise<Site> {
    const now = new Date().toISOString();
    await this.db
      .prepare(
        'INSERT INTO sites (id, domain, name, description, theme, settings, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
      )
      .bind(
        site.id,
        site.domain,
        site.name,
        site.description || null,
        site.theme || null,
        JSON.stringify(site.settings),
        now,
        now
      )
      .run();

    return { ...site, createdAt: now, updatedAt: now };
  }

  async updateSite(id: string, updates: Partial<Site>): Promise<void> {
    const now = new Date().toISOString();
    const fields: string[] = [];
    const values: any[] = [];

    if (updates.domain !== undefined) {
      fields.push('domain = ?');
      values.push(updates.domain);
    }
    if (updates.name !== undefined) {
      fields.push('name = ?');
      values.push(updates.name);
    }
    if (updates.description !== undefined) {
      fields.push('description = ?');
      values.push(updates.description);
    }
    if (updates.theme !== undefined) {
      fields.push('theme = ?');
      values.push(updates.theme);
    }
    if (updates.settings !== undefined) {
      fields.push('settings = ?');
      values.push(JSON.stringify(updates.settings));
    }

    fields.push('updated_at = ?');
    values.push(now);
    values.push(id);

    await this.db
      .prepare(`UPDATE sites SET ${fields.join(', ')} WHERE id = ?`)
      .bind(...values)
      .run();
  }

  async deleteSite(id: string): Promise<void> {
    await this.db.prepare('DELETE FROM sites WHERE id = ?').bind(id).run();
  }

  // Page Types
  async getPageTypesBySite(siteId: string): Promise<PageType[]> {
    const result = await this.db
      .prepare('SELECT * FROM page_types WHERE site_id = ?')
      .bind(siteId)
      .all();

    return result.results.map(row => ({
      id: row.id as string,
      siteId: row.site_id as string,
      name: row.name as string,
      slug: row.slug as string,
      fields: JSON.parse(row.fields as string),
      templateId: row.template_id as string,
      createdAt: row.created_at as string,
      updatedAt: row.updated_at as string,
    }));
  }

  async getPageType(id: string): Promise<PageType | null> {
    const result = await this.db
      .prepare('SELECT * FROM page_types WHERE id = ?')
      .bind(id)
      .first();

    if (!result) return null;

    return {
      id: result.id as string,
      siteId: result.site_id as string,
      name: result.name as string,
      slug: result.slug as string,
      fields: JSON.parse(result.fields as string),
      templateId: result.template_id as string,
      createdAt: result.created_at as string,
      updatedAt: result.updated_at as string,
    };
  }

  async createPageType(pageType: Omit<PageType, 'createdAt' | 'updatedAt'>): Promise<PageType> {
    const now = new Date().toISOString();
    await this.db
      .prepare(
        'INSERT INTO page_types (id, site_id, name, slug, fields, template_id, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
      )
      .bind(
        pageType.id,
        pageType.siteId,
        pageType.name,
        pageType.slug,
        JSON.stringify(pageType.fields),
        pageType.templateId,
        now,
        now
      )
      .run();

    return { ...pageType, createdAt: now, updatedAt: now };
  }

  async updatePageType(id: string, updates: Partial<PageType>): Promise<void> {
    const now = new Date().toISOString();
    const fields: string[] = [];
    const values: any[] = [];

    if (updates.name !== undefined) {
      fields.push('name = ?');
      values.push(updates.name);
    }
    if (updates.slug !== undefined) {
      fields.push('slug = ?');
      values.push(updates.slug);
    }
    if (updates.fields !== undefined) {
      fields.push('fields = ?');
      values.push(JSON.stringify(updates.fields));
    }
    if (updates.templateId !== undefined) {
      fields.push('template_id = ?');
      values.push(updates.templateId);
    }

    fields.push('updated_at = ?');
    values.push(now);
    values.push(id);

    await this.db
      .prepare(`UPDATE page_types SET ${fields.join(', ')} WHERE id = ?`)
      .bind(...values)
      .run();
  }

  async deletePageType(id: string): Promise<void> {
    await this.db.prepare('DELETE FROM page_types WHERE id = ?').bind(id).run();
  }

  // Pages
  async getPagesBySite(siteId: string, publishedOnly = false): Promise<Page[]> {
    const query = publishedOnly
      ? 'SELECT * FROM pages WHERE site_id = ? AND published = 1 ORDER BY created_at DESC'
      : 'SELECT * FROM pages WHERE site_id = ? ORDER BY created_at DESC';

    const result = await this.db.prepare(query).bind(siteId).all();

    return result.results.map(row => ({
      id: row.id as string,
      siteId: row.site_id as string,
      pageTypeId: row.page_type_id as string,
      slug: row.slug as string,
      title: row.title as string,
      content: JSON.parse(row.content as string),
      metaTitle: row.meta_title as string | undefined,
      metaDescription: row.meta_description as string | undefined,
      published: Boolean(row.published),
      publishedAt: row.published_at as string | undefined,
      createdAt: row.created_at as string,
      updatedAt: row.updated_at as string,
    }));
  }

  async getPageBySlug(siteId: string, slug: string): Promise<Page | null> {
    const result = await this.db
      .prepare('SELECT * FROM pages WHERE site_id = ? AND slug = ?')
      .bind(siteId, slug)
      .first();

    if (!result) return null;

    return {
      id: result.id as string,
      siteId: result.site_id as string,
      pageTypeId: result.page_type_id as string,
      slug: result.slug as string,
      title: result.title as string,
      content: JSON.parse(result.content as string),
      metaTitle: result.meta_title as string | undefined,
      metaDescription: result.meta_description as string | undefined,
      published: Boolean(result.published),
      publishedAt: result.published_at as string | undefined,
      createdAt: result.created_at as string,
      updatedAt: result.updated_at as string,
    };
  }

  async getPage(id: string): Promise<Page | null> {
    const result = await this.db
      .prepare('SELECT * FROM pages WHERE id = ?')
      .bind(id)
      .first();

    if (!result) return null;

    return {
      id: result.id as string,
      siteId: result.site_id as string,
      pageTypeId: result.page_type_id as string,
      slug: result.slug as string,
      title: result.title as string,
      content: JSON.parse(result.content as string),
      metaTitle: result.meta_title as string | undefined,
      metaDescription: result.meta_description as string | undefined,
      published: Boolean(result.published),
      publishedAt: result.published_at as string | undefined,
      createdAt: result.created_at as string,
      updatedAt: result.updated_at as string,
    };
  }

  async createPage(page: Omit<Page, 'createdAt' | 'updatedAt'>): Promise<Page> {
    const now = new Date().toISOString();
    await this.db
      .prepare(
        'INSERT INTO pages (id, site_id, page_type_id, slug, title, content, meta_title, meta_description, published, published_at, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
      )
      .bind(
        page.id,
        page.siteId,
        page.pageTypeId,
        page.slug,
        page.title,
        JSON.stringify(page.content),
        page.metaTitle || null,
        page.metaDescription || null,
        page.published ? 1 : 0,
        page.publishedAt || null,
        now,
        now
      )
      .run();

    return { ...page, createdAt: now, updatedAt: now };
  }

  async updatePage(id: string, updates: Partial<Page>): Promise<void> {
    const now = new Date().toISOString();
    const fields: string[] = [];
    const values: any[] = [];

    if (updates.slug !== undefined) {
      fields.push('slug = ?');
      values.push(updates.slug);
    }
    if (updates.title !== undefined) {
      fields.push('title = ?');
      values.push(updates.title);
    }
    if (updates.content !== undefined) {
      fields.push('content = ?');
      values.push(JSON.stringify(updates.content));
    }
    if (updates.metaTitle !== undefined) {
      fields.push('meta_title = ?');
      values.push(updates.metaTitle);
    }
    if (updates.metaDescription !== undefined) {
      fields.push('meta_description = ?');
      values.push(updates.metaDescription);
    }
    if (updates.published !== undefined) {
      fields.push('published = ?');
      values.push(updates.published ? 1 : 0);
      if (updates.published) {
        fields.push('published_at = ?');
        values.push(now);
      }
    }

    fields.push('updated_at = ?');
    values.push(now);
    values.push(id);

    await this.db
      .prepare(`UPDATE pages SET ${fields.join(', ')} WHERE id = ?`)
      .bind(...values)
      .run();
  }

  async deletePage(id: string): Promise<void> {
    await this.db.prepare('DELETE FROM pages WHERE id = ?').bind(id).run();
  }

  // Templates
  async getTemplatesBySite(siteId: string): Promise<Template[]> {
    const result = await this.db
      .prepare('SELECT * FROM templates WHERE site_id = ?')
      .bind(siteId)
      .all();

    return result.results.map(row => ({
      id: row.id as string,
      siteId: row.site_id as string,
      name: row.name as string,
      description: row.description as string | undefined,
      content: row.content as string,
      type: row.type as 'page' | 'layout' | 'partial',
      createdAt: row.created_at as string,
      updatedAt: row.updated_at as string,
    }));
  }

  async getTemplate(id: string): Promise<Template | null> {
    const result = await this.db
      .prepare('SELECT * FROM templates WHERE id = ?')
      .bind(id)
      .first();

    if (!result) return null;

    return {
      id: result.id as string,
      siteId: result.site_id as string,
      name: result.name as string,
      description: result.description as string | undefined,
      content: result.content as string,
      type: result.type as 'page' | 'layout' | 'partial',
      createdAt: result.created_at as string,
      updatedAt: result.updated_at as string,
    };
  }

  async createTemplate(template: Omit<Template, 'createdAt' | 'updatedAt'>): Promise<Template> {
    const now = new Date().toISOString();
    await this.db
      .prepare(
        'INSERT INTO templates (id, site_id, name, description, content, type, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
      )
      .bind(
        template.id,
        template.siteId,
        template.name,
        template.description || null,
        template.content,
        template.type,
        now,
        now
      )
      .run();

    return { ...template, createdAt: now, updatedAt: now };
  }

  async updateTemplate(id: string, updates: Partial<Template>): Promise<void> {
    const now = new Date().toISOString();
    const fields: string[] = [];
    const values: any[] = [];

    if (updates.name !== undefined) {
      fields.push('name = ?');
      values.push(updates.name);
    }
    if (updates.description !== undefined) {
      fields.push('description = ?');
      values.push(updates.description);
    }
    if (updates.content !== undefined) {
      fields.push('content = ?');
      values.push(updates.content);
    }
    if (updates.type !== undefined) {
      fields.push('type = ?');
      values.push(updates.type);
    }

    fields.push('updated_at = ?');
    values.push(now);
    values.push(id);

    await this.db
      .prepare(`UPDATE templates SET ${fields.join(', ')} WHERE id = ?`)
      .bind(...values)
      .run();
  }

  async deleteTemplate(id: string): Promise<void> {
    await this.db.prepare('DELETE FROM templates WHERE id = ?').bind(id).run();
  }
}
