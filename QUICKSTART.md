# MultiSite CMS - Quick Start

Get up and running in 5 minutes!

## Commands

```bash
# 1. Install
npm install

# 2. Create Cloudflare resources
wrangler d1 create multisitecms
wrangler kv:namespace create "SITE_CONFIG"
wrangler kv:namespace create "SITE_CONFIG" --preview
wrangler r2 bucket create multisitecms-assets

# 3. Update wrangler.toml with the IDs from step 2

# 4. Initialize database
npm run db:init-local

# 5. Build admin panel
npm run build:admin

# 6. Start dev server
npm run dev

# 7. Open admin panel
# Visit: http://localhost:8787/admin
```

## First Site Setup (in Admin Panel)

1. **Create Site**: domain=`localhost:8787`, name="My Site"
2. **Create Template**: Use example from `examples/templates.md`
3. **Create Page Type**: Link to your template, add fields
4. **Create Page**: slug=`home`, add content, publish
5. **View**: Visit `http://localhost:8787/`

## Deploy to Production

```bash
# Initialize prod database
npm run db:init

# Deploy
npm run deploy

# Add custom domain in Cloudflare Dashboard
# Update site domain in admin panel
```

## Learn More

- Full guide: [GETTING_STARTED.md](GETTING_STARTED.md)
- Template examples: [examples/templates.md](examples/templates.md)
- Documentation: [README.md](README.md)
