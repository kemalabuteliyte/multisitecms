# Example Templates

## Basic Page Template

```handlebars
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{page.metaTitle}}</title>
    <meta name="description" content="{{page.metaDescription}}">
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
            line-height: 1.6;
        }
        header {
            border-bottom: 2px solid #eee;
            padding-bottom: 20px;
            margin-bottom: 40px;
        }
        h1 { color: #333; }
        .content { margin: 40px 0; }
        footer {
            border-top: 2px solid #eee;
            padding-top: 20px;
            margin-top: 40px;
            text-align: center;
            color: #666;
        }
    </style>
</head>
<body>
    <header>
        <h1>{{site.name}}</h1>
        <p>{{site.description}}</p>
    </header>

    <main>
        <h2>{{page.title}}</h2>
        <div class="content">
            {{{markdown page.content.body}}}
        </div>
    </main>

    <footer>
        <p>&copy; {{formatDate page.updatedAt 'short'}} {{site.name}}</p>
    </footer>
</body>
</html>
```

## Blog Post Template

```handlebars
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{page.metaTitle}}</title>
    <meta name="description" content="{{page.metaDescription}}">
    <style>
        body {
            font-family: Georgia, serif;
            max-width: 700px;
            margin: 0 auto;
            padding: 20px;
            line-height: 1.8;
        }
        .meta {
            color: #666;
            font-size: 0.9em;
            margin-bottom: 30px;
        }
        .post-content {
            font-size: 1.1em;
        }
        .post-content img {
            max-width: 100%;
            height: auto;
        }
    </style>
</head>
<body>
    <article>
        <header>
            <h1>{{page.content.heading}}</h1>
            <div class="meta">
                {{#if page.content.author}}
                By {{page.content.author}} •
                {{/if}}
                Published {{formatDate page.publishedAt 'long'}}
            </div>
        </header>

        {{#if page.content.featuredImage}}
        <img src="{{page.content.featuredImage}}" alt="{{page.title}}">
        {{/if}}

        <div class="post-content">
            {{{markdown page.content.body}}}
        </div>
    </article>

    <footer>
        <a href="/">&larr; Back to home</a>
    </footer>
</body>
</html>
```

## Landing Page Template

```handlebars
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{page.metaTitle}}</title>
    <meta name="description" content="{{page.metaDescription}}">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }
        .hero {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 100px 20px;
            text-align: center;
        }
        .hero h1 {
            font-size: 3em;
            margin-bottom: 20px;
        }
        .hero p {
            font-size: 1.5em;
            margin-bottom: 30px;
        }
        .cta {
            display: inline-block;
            background: white;
            color: #667eea;
            padding: 15px 40px;
            text-decoration: none;
            border-radius: 30px;
            font-weight: bold;
        }
        .features {
            max-width: 1200px;
            margin: 80px auto;
            padding: 0 20px;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 40px;
        }
        .feature {
            text-align: center;
        }
        .feature h3 {
            margin: 20px 0;
        }
    </style>
</head>
<body>
    <section class="hero">
        <h1>{{page.content.headline}}</h1>
        <p>{{page.content.subheadline}}</p>
        {{#if page.content.ctaText}}
        <a href="{{page.content.ctaUrl}}" class="cta">{{page.content.ctaText}}</a>
        {{/if}}
    </section>

    {{#if page.content.features}}
    <section class="features">
        {{#each page.content.features}}
        <div class="feature">
            <h3>{{this.title}}</h3>
            <p>{{this.description}}</p>
        </div>
        {{/each}}
    </section>
    {{/if}}
</body>
</html>
```

## Example Page Type Fields

### Blog Post Fields
```json
[
  {
    "name": "heading",
    "type": "text",
    "label": "Heading",
    "required": true
  },
  {
    "name": "author",
    "type": "text",
    "label": "Author",
    "required": false
  },
  {
    "name": "featuredImage",
    "type": "text",
    "label": "Featured Image URL",
    "required": false
  },
  {
    "name": "body",
    "type": "richtext",
    "label": "Post Content",
    "required": true
  }
]
```

### Landing Page Fields
```json
[
  {
    "name": "headline",
    "type": "text",
    "label": "Headline",
    "required": true
  },
  {
    "name": "subheadline",
    "type": "text",
    "label": "Subheadline",
    "required": true
  },
  {
    "name": "ctaText",
    "type": "text",
    "label": "CTA Button Text",
    "required": false
  },
  {
    "name": "ctaUrl",
    "type": "text",
    "label": "CTA URL",
    "required": false
  }
]
```
