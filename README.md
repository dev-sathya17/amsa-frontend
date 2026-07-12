# AMSA Website

Applied Mechanics and Biomedical Engineering Student Association website. Built with Astro and Tailwind CSS.

## Project Structure

This project follows a strict separation of concerns, separating content from design.

- `/config` - Centralized site configuration (social links, contact details, SEO settings)
- `/docs` - Documentation guides for design, maintenance, and deployment
- `/public` - Publicly accessible static assets
- `/src`
  - `/assets` - Design system static resources
  - `/components` - Reusable Astro UI components
  - `/data` - Centralized content in JSON/Markdown
  - `/layouts` - Webpage structure templates
  - `/pages` - Routing and page components
  - `/styles` - Global design tokens and theme styles
  - `/utils` - Utility JS helper functions
