# Getting Started with MultiSite CMS

This guide will walk you through setting up your first multi-domain static website.

## Prerequisites

- Node.js 18+ installed
- A Cloudflare account (free tier works)
- Wrangler CLI configured with your Cloudflare account

## Quick Start

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Set Up Cloudflare Resources

#### Create D1 Database

```bash
wrangler d1 create multisitecms
```

You'll get output like:
```
✅ Successfully created DB 'multisitecms' in region ENAM
Created your database using D1's new storage backend.

[[d1_databases]]
binding = "DB"
database_name = "multisitecms"
database_id = "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
```

Copy the `database_id` value.

#### Create KV Namespaces

```bash
# Production namespace
wrangler kv:namespace create "SITE_CONFIG"

# Preview namespace for development
wrangler kv:namespace create "SITE_CONFIG" --preview
```

You'll get output with IDs - copy both the `id` and `preview_id`.

#### Create R2 Bucket

```bash
wrangler r2 bucket create multisitecms-assets
```

### Step 3: Update Configuration

Edit `wrangler.toml` and replace the placeholder IDs:

```toml
[[kv_namespaces]]
binding = "SITE_CONFIG"
id = "your-production-kv-id-here"
preview_id = "your-preview-kv-id-here"

[[d1_databases]]
binding = "DB"
database_name = "multisitecms"
database_id = "your-database-id-here"
```

### Step 4: Initialize Database

```bash
npm run db:init-local
```

This creates the necessary tables in your local D1 database.

### Step 5: Build the Admin Panel

```bash
npm run build:admin
```

This builds the React admin panel and places it in `public/admin/`.

### Step 6: Start Development Server

```bash
npm run dev
```

The worker will start on `http://localhost:8787`

### Step 7: Access Admin Panel

Open your browser to: `http://localhost:8787/admin`

## Creating Your First Site

### 1. Create a Site

1. Click "Add New Site"
2. Enter domain: `localhost:8787` (for development)
3. Enter name: "My First Site"
4. Enter description: "My awesome website"
5. Click "Create Site"

### 2. Create a Template

1. Click "Manage" on your site
2. Go to "Templates"
3. Click "Add New Template"
4. Fill in:
   - **Name**: `basic-page`
   - **Type**: `page`
   - **Description**: `Basic page template`
   - **Template Content**: Copy from `examples/templates.md` (Basic Page Template)
5. Click "Create Template"

### 3. Create a Page Type

1. Go to "Page Types"
2. Click "Add New Page Type"
3. Fill in:
   - **Name**: `Basic Page`
   - **Slug**: `basic-page`
   - **Template**: Select `basic-page`
   - **Fields**:
   ```json
   [
     {
       "name": "body",
       "type": "richtext",
       "label": "Content",
       "required": true
     }
   ]
   ```
4. Click "Create Page Type"

### 4. Create a Home Page

1. Go to "Pages"
2. Click "Add New Page"
3. Fill in:
   - **Page Type**: `Basic Page`
   - **Slug**: `home`
   - **Title**: `Welcome to My Site`
   - **Content**:
   ```json
   {
     "body": "# Hello World\n\nThis is my first page on MultiSite CMS!"
   }
   ```
   - **Meta Title**: `Welcome to My Site`
   - **Meta Description**: `My awesome website built with MultiSite CMS`
   - Check **Published**
4. Click "Create Page"

### 5. View Your Page

Open `http://localhost:8787/` in your browser. You should see your homepage!

## Deploying to Production

### 1. Initialize Production Database

```bash
npm run db:init
```

### 2. Deploy Worker

```bash
npm run deploy
```

### 3. Add Custom Domain

1. Go to Cloudflare Dashboard → Workers & Pages
2. Select your worker
3. Go to Settings → Domains & Routes
4. Click "Add Custom Domain"
5. Enter your domain (e.g., `example.com`)
6. Follow DNS configuration instructions

### 4. Update Site Configuration

In the admin panel, update your site's domain from `localhost:8787` to your actual domain (e.g., `example.com`).

## Adding Multiple Sites

To add another site on a different domain:

1. Add another custom domain to your worker
2. Create a new site in the admin panel with that domain
3. Create templates, page types, and pages for that site
4. Each site operates independently with its own content and templates

## Next Steps

- Explore more template examples in `examples/templates.md`
- Create different page types (Blog Posts, Landing Pages, etc.)
- Customize your templates with Handlebars
- Add custom CSS and JavaScript
- Upload images to R2 bucket for use in your pages

## Troubleshooting

### "Site Not Found" Error

Make sure:
- The domain in your site configuration matches the URL you're visiting
- For local development, use the exact format shown in dev server (usually `localhost:8787`)
- The site record exists in your database

### "Template Not Found" Error

- Ensure you've created a template
- Check that your page type references a valid template ID
- Verify the template was saved successfully

### Database Errors

If you get database errors, try re-initializing:
```bash
npm run db:init-local
```

### Admin Panel Not Loading

- Ensure you've run `npm run build:admin`
- Check that files exist in `public/admin/`
- Clear browser cache and reload

## Support

For issues and questions:
- Check the main [README.md](README.md)
- Review template examples in [examples/templates.md](examples/templates.md)
- Open an issue on GitHub

Happy building! 🚀
