# MultiSite CMS

A powerful multi-domain static website CMS built on Cloudflare Workers with static asset serving. Like WordPress but focused on static rendering instead of database reads.

## Features

- 🌐 **Multi-Domain Support** - Host unlimited sites on different domains from a single instance
- 📝 **Custom Page Types** - Define your own content structures with custom fields
- 🎨 **Template System** - Build custom templates using Handlebars
- ⚡ **Edge Rendering** - Blazing fast static page serving from Cloudflare's global network
- 🔧 **Admin Panel** - Easy-to-use interface for managing sites, pages, and templates
- 💾 **Cloudflare D1** - Lightweight SQLite database at the edge
- 🗂️ **Assets Binding** - Serve static assets directly from Workers

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Cloudflare Worker                     │
├─────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │   Admin API   │  │   Renderer   │  │ Static Pages │ │
│  └──────────────┘  └──────────────┘  └──────────────┘ │
├─────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │   D1 Database │  │  KV Storage  │  │  R2 Bucket   │ │
│  │  (Content)    │  │  (Config)    │  │  (Assets)    │ │
│  └──────────────┘  └──────────────┘  └──────────────┘ │
└─────────────────────────────────────────────────────────┘
```

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Create Cloudflare Resources

```bash
# Create D1 Database
wrangler d1 create multisitecms

# Create KV Namespace
wrangler kv:namespace create "SITE_CONFIG"
wrangler kv:namespace create "SITE_CONFIG" --preview

# Create R2 Bucket
wrangler r2 bucket create multisitecms-assets
```

### 3. Update wrangler.toml

Update the IDs in `wrangler.toml` with the values from the previous step:

```toml
[[kv_namespaces]]
binding = "SITE_CONFIG"
id = "your-kv-namespace-id"
preview_id = "your-preview-kv-namespace-id"

[[d1_databases]]
binding = "DB"
database_name = "multisitecms"
database_id = "your-database-id"
```

### 4. Initialize Database

```bash
wrangler d1 execute multisitecms --file=./schema.sql
```

### 5. Build Admin Panel

```bash
npm run admin:build
```

### 6. Deploy

```bash
npm run deploy
```

## Development

### Run Worker Locally

```bash
npm run dev
```

### Run Admin Panel in Dev Mode

```bash
npm run admin:dev
```

## Usage

### 1. Access Admin Panel

Navigate to `https://your-worker.workers.dev/admin` (or your custom domain + /admin)

### 2. Create a Site

1. Click "Add New Site"
2. Enter domain (e.g., `example.com`)
3. Enter site name and description
4. Click "Create Site"

### 3. Create a Template

1. Select your site from the list
2. Go to "Templates"
3. Click "Add New Template"
4. Enter template details and Handlebars HTML
5. See `examples/templates.md` for template examples

### 4. Create a Page Type

1. Go to "Page Types"
2. Click "Add New Page Type"
3. Define the content fields as JSON
4. Select a template
5. See `examples/templates.md` for field examples

### 5. Create Pages

1. Go to "Pages"
2. Click "Add New Page"
3. Select page type
4. Fill in content fields (as JSON)
5. Publish when ready

### 6. Configure DNS

Point your domain to your Cloudflare Worker:

1. In Cloudflare Dashboard, go to Workers & Pages
2. Add a custom domain to your worker
3. Update DNS records as instructed

## Template System

Templates use Handlebars syntax with the following context:

```javascript
{
  page: {
    title: "Page Title",
    slug: "page-slug",
    metaTitle: "SEO Title",
    metaDescription: "SEO Description",
    content: { /* Custom fields */ },
    publishedAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z"
  },
  site: {
    name: "Site Name",
    domain: "example.com",
    description: "Site Description",
    settings: { /* Custom settings */ }
  }
}
```

### Built-in Helpers

- `{{markdown text}}` - Render markdown to HTML
- `{{formatDate date 'short'}}` - Format dates
- `{{json obj}}` - Output JSON
- `{{eq a b}}` - Equality check
- `{{url path}}` - Generate URLs

## API Endpoints

### Sites
- `GET /api/admin/sites` - List all sites
- `POST /api/admin/sites` - Create site
- `PUT /api/admin/sites/:id` - Update site
- `DELETE /api/admin/sites/:id` - Delete site

### Pages
- `GET /api/admin/sites/:siteId/pages` - List pages
- `GET /api/admin/pages/:id` - Get page
- `POST /api/admin/sites/:siteId/pages` - Create page
- `PUT /api/admin/pages/:id` - Update page
- `DELETE /api/admin/pages/:id` - Delete page

### Templates
- `GET /api/admin/sites/:siteId/templates` - List templates
- `GET /api/admin/templates/:id` - Get template
- `POST /api/admin/sites/:siteId/templates` - Create template
- `PUT /api/admin/templates/:id` - Update template
- `DELETE /api/admin/templates/:id` - Delete template

### Page Types
- `GET /api/admin/sites/:siteId/page-types` - List page types
- `POST /api/admin/sites/:siteId/page-types` - Create page type
- `PUT /api/admin/page-types/:id` - Update page type
- `DELETE /api/admin/page-types/:id` - Delete page type

## Static Assets

Place static assets (CSS, JS, images) in the `public/` directory. They will be served via Cloudflare Workers Assets binding.

## Performance

- **Edge Caching** - Pages are cached at Cloudflare's edge for 1 hour
- **Static Assets** - Served directly from Workers Assets with optimal caching
- **Database** - SQLite at the edge with D1 for low-latency reads
- **Global CDN** - Deployed to 200+ Cloudflare locations worldwide

## Security

- Admin endpoints can be protected with Cloudflare Access
- CORS headers configured for API endpoints
- SQL injection protection via prepared statements
- XSS protection via template escaping

## License

MIT

## Contributing

Contributions welcome! Please open an issue or PR.
