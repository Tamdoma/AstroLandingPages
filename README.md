# AstroLandingPages - Landing Page Framework Template

A reusable Astro framework template for ultra-fast development and deployment of high-performance, single-page landing pages with integrated form submission to GoHighLevel.

## Features

- **Lightning Fast Performance**: Statically generated pages by default for maximum speed and SEO
- **Secure Form Handling**: Server-side API routes protect sensitive webhook URLs
- **Modern Styling**: SCSS support with pre-configured variables, mixins, and responsive utilities
- **Component-Based Architecture**: Reusable components for rapid development
- **Vercel-Ready**: Pre-configured for seamless deployment to Vercel
- **GoHighLevel Integration**: Built-in secure webhook submission for lead capture

## Quick Start

### 1. Clone the Template

```bash
git clone https://github.com/yourusername/AstroLandingPages.git my-landing-page
cd my-landing-page
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Copy the example environment file and add your GoHighLevel webhook URL:

```bash
cp .env.example .env
```

Edit `.env` and add your webhook URL:
```
GOHIGHLEVEL_WEBHOOK_URL="https://webhook.gohighlevel.com/webhook/your-actual-key-here"
```

### 4. Start Development Server

```bash
npm run dev
```

Your site will be available at `http://localhost:4321`

## Project Structure

```
src/
├── components/
│   ├── raw/              # Staging area for raw HTML/CSS snippets
│   ├── HeadSetup.astro   # Reusable component for <head> content
│   └── Form.astro        # Contact form component
├── pages/
│   ├── api/
│   │   └── submit-form.ts # Serverless function for form submission
│   ├── index.astro         # Main landing page
│   └── thank-you.astro     # Post-submission thank you page
└── styles/
    ├── abstracts/
    │   ├── _variables.scss # Color, spacing, typography variables
    │   └── _mixins.scss    # Responsive breakpoints, utilities
    ├── base/
    │   ├── _reset.scss     # Modern CSS reset
    │   └── _typography.scss # Base typography styles
    └── global.scss         # Main SCSS file importing all partials
```

## Component Development Workflow

### Step 1: Add Raw Components
Place raw HTML/CSS snippets from your designer or component libraries into `src/components/raw/` for reference.

### Step 2: Create Astro Components
Convert raw components to `.astro` files in `src/components/`:

```astro
---
// Component props
export interface Props {
  title: string;
  description?: string;
}

const { title, description } = Astro.props;
---

<section class="hero">
  <h1>{title}</h1>
  {description && <p>{description}</p>}
</section>

<style lang="scss">
  @import '../styles/abstracts/variables';
  @import '../styles/abstracts/mixins';
  
  .hero {
    padding: $spacing-xl;
    // Component-specific styles
  }
</style>
```

### Step 3: Use Components in Pages
Import and use components with props:

```astro
---
import Hero from '../components/Hero.astro';
---

<Hero 
  title="Welcome to Our Service" 
  description="Transform your business today"
/>
```

## Styling System

### Variables
Pre-configured SCSS variables in `src/styles/abstracts/_variables.scss`:
- Colors: `$primary-color`, `$secondary-color`, etc.
- Spacing: `$spacing-xs` through `$spacing-xxl`
- Typography: Font sizes, weights, and line heights
- Breakpoints: Mobile-first responsive design

### Mixins
Utility mixins in `src/styles/abstracts/_mixins.scss`:
- `@include breakpoint-up(md)` - Responsive breakpoints
- `@include container` - Responsive container
- `@include button-base` - Button styling foundation
- `@include flex-center` - Flexbox utilities

## Form Submission

The form component submits to a secure server-side API endpoint that forwards data to GoHighLevel:

1. Form data is sent to `/api/submit-form`
2. The API route reads the webhook URL from environment variables (never exposed to client)
3. Data is validated server-side
4. Successful submissions redirect to `/thank-you`

### Customizing Form Fields

Edit `src/components/Form.astro` to add or modify fields:

```astro
<div class="form-field">
  <label for="company">Company</label>
  <input type="text" id="company" name="company" />
</div>
```

Then update the API endpoint `src/pages/api/submit-form.ts` to include the new field:

```typescript
const data = {
  firstName: formData.get('firstName'),
  lastName: formData.get('lastName'),
  email: formData.get('email'),
  phone: formData.get('phone'),
  company: formData.get('company'), // New field
};
```

## Deployment to Vercel

### 1. Push to GitHub

```bash
git add .
git commit -m "Initial landing page setup"
git push origin main
```

### 2. Import to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Configure environment variables:
   - Add `GOHIGHLEVEL_WEBHOOK_URL` with your webhook URL

### 3. Deploy

Click "Deploy" and your landing page will be live in minutes!

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GOHIGHLEVEL_WEBHOOK_URL` | GoHighLevel webhook endpoint for form submissions | Yes |

**Security Note**: Never commit `.env` files with actual values. Always use `.env.example` as a template.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run astro` - Run Astro CLI commands

## Performance Optimization

This template is optimized for Core Web Vitals:

- **Static Generation**: Pages are pre-built at compile time
- **Minimal JavaScript**: Only essential scripts are loaded
- **Optimized Assets**: Images and styles are optimized automatically
- **Fast Form Submission**: Server-side processing ensures quick response

## Customization Tips

### Changing Colors
Edit `src/styles/abstracts/_variables.scss`:
```scss
$primary-color: #your-color;
$secondary-color: #your-color;
```

### Modifying Breakpoints
Adjust responsive breakpoints in `_variables.scss`:
```scss
$breakpoint-md: 768px;
$breakpoint-lg: 1024px;
```

### Adding New Pages
Create new `.astro` files in `src/pages/`:
```astro
---
import HeadSetup from '../components/HeadSetup.astro';
export const prerender = true; // Enable static generation
---

<html lang="en">
  <head>
    <HeadSetup title="New Page" description="Page description" />
  </head>
  <body>
    <!-- Your content -->
  </body>
</html>
```

## Troubleshooting

### Form Not Submitting
- Check that `GOHIGHLEVEL_WEBHOOK_URL` is set in your `.env` file
- Verify the webhook URL is correct and active in GoHighLevel
- Check browser console and server logs for errors

### Styles Not Loading
- Ensure SCSS files are properly imported in `global.scss`
- Check that components import required variables/mixins

### Build Errors
- Run `npm install` to ensure all dependencies are installed
- Check that Node.js version is 18.x or higher
- Clear the `.astro` cache: `rm -rf .astro`

## Contributing

Feel free to submit issues and pull requests to improve this template!

## License

MIT License - feel free to use this template for any project.

## Support

For questions or support, please open an issue in the GitHub repository.

---

Built with ❤️ using [Astro](https://astro.build)