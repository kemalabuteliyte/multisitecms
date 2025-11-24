import { Hono } from 'hono';
import { Env, Page } from './types';
import { Database } from './db';
import { TemplateRenderer } from './renderer';

const app = new Hono<{ Bindings: Env }>();

// Helper to generate IDs
function generateId(): string {
  return crypto.randomUUID();
}

// Admin API Routes
const adminApi = new Hono<{ Bindings: Env }>();

// Sites API
adminApi.get('/sites', async (c) => {
  const db = new Database(c.env.DB);
  const sites = await db.getAllSites();
  return c.json(sites);
});

adminApi.post('/sites', async (c) => {
  const db = new Database(c.env.DB);
  const body = await c.req.json();

  const site = await db.createSite({
    id: generateId(),
    domain: body.domain,
    name: body.name,
    description: body.description,
    theme: body.theme,
    settings: body.settings || {},
  });

  return c.json(site, 201);
});

adminApi.put('/sites/:id', async (c) => {
  const db = new Database(c.env.DB);
  const id = c.req.param('id');
  const body = await c.req.json();

  await db.updateSite(id, body);
  return c.json({ success: true });
});

adminApi.delete('/sites/:id', async (c) => {
  const db = new Database(c.env.DB);
  const id = c.req.param('id');

  await db.deleteSite(id);
  return c.json({ success: true });
});

// Page Types API
adminApi.get('/sites/:siteId/page-types', async (c) => {
  const db = new Database(c.env.DB);
  const siteId = c.req.param('siteId');

  const pageTypes = await db.getPageTypesBySite(siteId);
  return c.json(pageTypes);
});

adminApi.post('/sites/:siteId/page-types', async (c) => {
  const db = new Database(c.env.DB);
  const siteId = c.req.param('siteId');
  const body = await c.req.json();

  const pageType = await db.createPageType({
    id: generateId(),
    siteId,
    name: body.name,
    slug: body.slug,
    fields: body.fields,
    templateId: body.templateId,
  });

  return c.json(pageType, 201);
});

adminApi.put('/page-types/:id', async (c) => {
  const db = new Database(c.env.DB);
  const id = c.req.param('id');
  const body = await c.req.json();

  await db.updatePageType(id, body);
  return c.json({ success: true });
});

adminApi.delete('/page-types/:id', async (c) => {
  const db = new Database(c.env.DB);
  const id = c.req.param('id');

  await db.deletePageType(id);
  return c.json({ success: true });
});

// Pages API
adminApi.get('/sites/:siteId/pages', async (c) => {
  const db = new Database(c.env.DB);
  const siteId = c.req.param('siteId');

  const pages = await db.getPagesBySite(siteId);
  return c.json(pages);
});

adminApi.get('/pages/:id', async (c) => {
  const db = new Database(c.env.DB);
  const id = c.req.param('id');

  const page = await db.getPage(id);
  if (!page) {
    return c.json({ error: 'Page not found' }, 404);
  }

  return c.json(page);
});

adminApi.post('/sites/:siteId/pages', async (c) => {
  const db = new Database(c.env.DB);
  const siteId = c.req.param('siteId');
  const body = await c.req.json();

  const page = await db.createPage({
    id: generateId(),
    siteId,
    pageTypeId: body.pageTypeId,
    slug: body.slug,
    title: body.title,
    content: body.content,
    metaTitle: body.metaTitle,
    metaDescription: body.metaDescription,
    published: body.published || false,
    publishedAt: body.published ? new Date().toISOString() : undefined,
  });

  return c.json(page, 201);
});

adminApi.put('/pages/:id', async (c) => {
  const db = new Database(c.env.DB);
  const id = c.req.param('id');
  const body = await c.req.json();

  await db.updatePage(id, body);
  return c.json({ success: true });
});

adminApi.delete('/pages/:id', async (c) => {
  const db = new Database(c.env.DB);
  const id = c.req.param('id');

  await db.deletePage(id);
  return c.json({ success: true });
});

// Templates API
adminApi.get('/sites/:siteId/templates', async (c) => {
  const db = new Database(c.env.DB);
  const siteId = c.req.param('siteId');

  const templates = await db.getTemplatesBySite(siteId);
  return c.json(templates);
});

adminApi.get('/templates/:id', async (c) => {
  const db = new Database(c.env.DB);
  const id = c.req.param('id');

  const template = await db.getTemplate(id);
  if (!template) {
    return c.json({ error: 'Template not found' }, 404);
  }

  return c.json(template);
});

adminApi.post('/sites/:siteId/templates', async (c) => {
  const db = new Database(c.env.DB);
  const siteId = c.req.param('siteId');
  const body = await c.req.json();

  const template = await db.createTemplate({
    id: generateId(),
    siteId,
    name: body.name,
    description: body.description,
    content: body.content,
    type: body.type || 'page',
  });

  return c.json(template, 201);
});

adminApi.put('/templates/:id', async (c) => {
  const db = new Database(c.env.DB);
  const id = c.req.param('id');
  const body = await c.req.json();

  await db.updateTemplate(id, body);
  return c.json({ success: true });
});

adminApi.delete('/templates/:id', async (c) => {
  const db = new Database(c.env.DB);
  const id = c.req.param('id');

  await db.deleteTemplate(id);
  return c.json({ success: true });
});

// Mount admin API
app.route('/api/admin', adminApi);

// Serve admin panel static files
app.get('/admin/*', async (c) => {
  // In production, this would serve the built admin panel from Workers Assets
  // For now, return a placeholder
  return c.html(`
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>MultiSite CMS - Admin</title>
      </head>
      <body>
        <div id="root"></div>
        <script type="module" src="/admin/main.js"></script>
      </body>
    </html>
  `);
});

// Main site rendering
app.get('/*', async (c) => {
  const url = new URL(c.req.url);
  const hostname = url.hostname;
  const path = url.pathname;

  // Get site by domain
  const db = new Database(c.env.DB);
  const site = await db.getSiteByDomain(hostname);

  if (!site) {
    const renderer = new TemplateRenderer();
    const result = renderer.renderSiteNotFound();
    return c.html(result.html, result.statusCode, result.headers);
  }

  // Determine page slug
  const slug = path === '/' ? 'home' : path.slice(1).replace(/\/$/, '');

  // Get page
  const page = await db.getPageBySlug(site.id, slug);

  if (!page || !page.published) {
    const renderer = new TemplateRenderer();
    const result = renderer.render404();
    return c.html(result.html, result.statusCode, result.headers);
  }

  // Get page type and template
  const pageType = await db.getPageType(page.pageTypeId);
  if (!pageType) {
    const renderer = new TemplateRenderer();
    const result = renderer.renderError('Configuration Error', 'Page type not found');
    return c.html(result.html, 500, result.headers);
  }

  const template = await db.getTemplate(pageType.templateId);
  if (!template) {
    const renderer = new TemplateRenderer();
    const result = renderer.renderError('Configuration Error', 'Template not found');
    return c.html(result.html, 500, result.headers);
  }

  // Get partials
  const allTemplates = await db.getTemplatesBySite(site.id);
  const partials = allTemplates.filter(t => t.type === 'partial');

  // Render page
  const renderer = new TemplateRenderer();
  const result = await renderer.renderPage(page, template, site, partials);

  return c.html(result.html, result.statusCode, result.headers);
});

export default app;
