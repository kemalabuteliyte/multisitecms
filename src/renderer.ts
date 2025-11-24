import Handlebars from 'handlebars';
import { marked } from 'marked';
import { Page, Template, Site, RenderedPage } from './types';

export class TemplateRenderer {
  private handlebars: typeof Handlebars;

  constructor() {
    this.handlebars = Handlebars.create();
    this.registerHelpers();
  }

  private registerHelpers() {
    // Markdown helper
    this.handlebars.registerHelper('markdown', (text: string) => {
      return new this.handlebars.SafeString(marked(text || ''));
    });

    // Date formatting helper
    this.handlebars.registerHelper('formatDate', (date: string, format?: string) => {
      const d = new Date(date);
      if (format === 'short') {
        return d.toLocaleDateString();
      }
      if (format === 'long') {
        return d.toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        });
      }
      return d.toISOString();
    });

    // JSON helper
    this.handlebars.registerHelper('json', (context: any) => {
      return JSON.stringify(context, null, 2);
    });

    // Conditional helpers
    this.handlebars.registerHelper('eq', (a: any, b: any) => a === b);
    this.handlebars.registerHelper('ne', (a: any, b: any) => a !== b);
    this.handlebars.registerHelper('gt', (a: number, b: number) => a > b);
    this.handlebars.registerHelper('lt', (a: number, b: number) => a < b);

    // URL helper
    this.handlebars.registerHelper('url', (path: string) => {
      return path.startsWith('/') ? path : `/${path}`;
    });
  }

  registerPartial(name: string, template: string) {
    this.handlebars.registerPartial(name, template);
  }

  async renderPage(
    page: Page,
    template: Template,
    site: Site,
    partials: Template[] = []
  ): Promise<RenderedPage> {
    try {
      // Register partials
      for (const partial of partials) {
        this.registerPartial(partial.name, partial.content);
      }

      // Compile template
      const compiledTemplate = this.handlebars.compile(template.content);

      // Prepare context
      const context = {
        page: {
          title: page.title,
          slug: page.slug,
          metaTitle: page.metaTitle || page.title,
          metaDescription: page.metaDescription || '',
          content: page.content,
          publishedAt: page.publishedAt,
          updatedAt: page.updatedAt,
        },
        site: {
          name: site.name,
          domain: site.domain,
          description: site.description,
          settings: site.settings,
        },
      };

      // Render
      const html = compiledTemplate(context);

      return {
        html,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'public, max-age=3600',
        },
        statusCode: 200,
      };
    } catch (error) {
      console.error('Template rendering error:', error);
      return {
        html: this.renderError('Template rendering failed', error instanceof Error ? error.message : 'Unknown error'),
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
        },
        statusCode: 500,
      };
    }
  }

  renderError(title: string, message: string): string {
    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>${title}</title>
          <style>
            body {
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
              max-width: 600px;
              margin: 100px auto;
              padding: 20px;
              text-align: center;
            }
            h1 { color: #e53e3e; }
            p { color: #4a5568; }
          </style>
        </head>
        <body>
          <h1>${title}</h1>
          <p>${message}</p>
        </body>
      </html>
    `;
  }

  render404(): RenderedPage {
    return {
      html: this.renderError('404 - Page Not Found', 'The page you are looking for does not exist.'),
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
      },
      statusCode: 404,
    };
  }

  renderSiteNotFound(): RenderedPage {
    return {
      html: this.renderError('Site Not Found', 'This domain is not configured in the system.'),
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
      },
      statusCode: 404,
    };
  }
}
