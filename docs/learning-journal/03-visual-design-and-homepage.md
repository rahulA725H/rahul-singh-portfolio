# 03 — Visual Design and Homepage Implementation

## 1. Introduction

In this phase, I began transforming my Next.js starter application into a professional developer portfolio.

My objective was to establish a consistent visual identity, create the first version of the homepage, introduce my professional profile photograph, and organise the page into meaningful sections.

I chose a premium hybrid design that combines minimal visual presentation with a technical engineering identity.

My professional positioning is:

**Data Engineer | ML & AI Infrastructure | Software Engineer**

I also decided that the website should support both light and dark appearances, use teal as its accent colour, and provide a responsive experience across desktop and mobile devices.

## 2. Development Branch

I started this phase from the updated `main` branch.

I created a separate feature branch:

```bash
git switch -c feat/visual-design-foundation
```

This allows me to develop the visual design independently before merging the changes into the main branch.

I verified that the branch was created successfully and that the working tree was clean before starting implementation.

## 3. Establishing the Design System

I started by updating:

`src/app/globals.css`

Previously, the application used the default Next.js starter styling. I replaced that styling with a set of reusable CSS custom properties.

### 3.1 Light theme

The light theme uses:

| Token | Colour |
|---|---|
| Background | `#F4F7FA` |
| Surface | `#FFFFFF` |
| Primary text | `#17212B` |
| Secondary text | `#586777` |
| Accent | `#087E8B` |
| Border | `#DCE3EA` |

### 3.2 Dark theme

The dark theme uses:

| Token | Colour |
|---|---|
| Background | `#111821` |
| Surface | `#202C3A` |
| Primary text | `#F4F7FA` |
| Secondary text | `#AAB6C4` |
| Accent | `#55D6BE` |
| Border | `#344252` |

I implemented the themes using CSS custom properties.

The `:root` selector defines the default light appearance. The `:root.dark` selector provides explicit dark-theme values.

I also added a `prefers-color-scheme: dark` media query so the initial appearance can follow the visitor's operating-system preference when no explicit theme class is present.

At this stage, I established the CSS foundation for theme support. I have not yet implemented a manual theme-switching control.

### 3.3 Connecting the design system to Tailwind CSS

I used Tailwind CSS v4's `@theme inline` directive to connect my custom properties to Tailwind utility classes.

For example:

```css
@theme inline {
  --color-background: var(--background);
  --color-surface: var(--surface);
  --color-foreground: var(--foreground);
  --color-muted: var(--muted);
  --color-accent: var(--accent);
  --color-border: var(--border);

  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
}
```

This allows me to use consistent classes such as:

- `bg-background`
- `bg-surface`
- `text-foreground`
- `text-muted`
- `text-accent`
- `border-border`

The advantage is that I can change the underlying design tokens without rewriting the styling of every component.

## 4. Typography and Global Styling

The project already had Geist Sans and Geist Mono configured in `src/app/layout.tsx`.

I retained that configuration and connected the fonts to the global design system.

Geist Sans is used for normal interface text, while Geist Mono is available for technical labels and code-oriented elements.

I also added global document styling, including:

- Minimum document height.
- Smooth scrolling.
- Background and foreground colours from the design tokens.
- A consistent sans-serif font.
- Colour transition effects.

### Reduced-motion support

I added a `prefers-reduced-motion` media query.

This allows visitors who have requested reduced motion in their operating-system accessibility settings to experience fewer animations and transitions.

This is important because accessibility should be considered during implementation rather than added only at the end.

## 5. Adding My Professional Photograph

I wanted the homepage hero section to introduce me visually alongside my professional headline.

I copied my existing professional photograph from my Windows filesystem into the WSL project.

The source file was:

```text
C:\Rahul_Data_Warehouse\Media\my pic\Professional Office Portrait.png
```

I used the following commands in Ubuntu:

```bash
mkdir -p public/images
cp "/mnt/c/Rahul_Data_Warehouse/Media/my pic/Professional Office Portrait.png" public/images/profile.png
```

I verified the copied image:

```bash
file public/images/profile.png
```

The file was confirmed as:

```text
PNG image data, 874 x 874
```

The final image location is:

```text
public/images/profile.png
```

The image is stored in the `public` directory so it can be served using the path `/images/profile.png`.

## 6. Implementing the Homepage

I replaced the default Next.js starter homepage in:

`src/app/page.tsx`

The homepage is implemented as a React Server Component. I did not add a `"use client"` directive because the current page does not require browser-side component state or event-driven interactions.

I imported the Next.js image and link components:

```tsx
import Image from "next/image";
import Link from "next/link";
```

### 6.1 Navigation

I created a navigation array:

```tsx
const navigation = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];
```

The navigation is rendered using JavaScript's `map()` method.

Each item receives a React `key` using its label.

I use normal anchor elements for same-page section navigation and Next.js `Link` for navigation to the homepage route.

### 6.2 Hero section

The hero section introduces my professional direction and technical interests.

It contains:

- An engineering-focused introductory label.
- A primary heading.
- My professional headline.
- A short introduction.
- A link to the projects section.
- A link to the contact section.
- My professional photograph.

The main headline is:

**Building reliable data systems and intelligent infrastructure.**

My professional headline is:

**Data Engineer | ML & AI Infrastructure | Software Engineer**

I used a responsive CSS Grid layout to position the introduction and photograph.

On smaller screens, the layout changes to a single column.

### 6.3 Using Next.js Image

I used the Next.js Image component rather than a standard HTML image element.

```tsx
<Image
  src="/images/profile.png"
  alt="Professional portrait of Rahul Singh"
  width={874}
  height={874}
  sizes="(max-width: 768px) 280px, 360px"
  quality={85}
  preload
  className="h-full w-full object-cover"
/>
```

Important concepts I learned:

- `src` identifies the image location.
- `alt` provides an accessible text description.
- `width` and `height` provide the image's intrinsic dimensions.
- `sizes` helps the browser select an appropriate responsive image.
- `quality` controls image optimisation quality.
- `preload` tells Next.js to preload an image identified as an important loading resource.

I reviewed the installed Next.js documentation because Next.js 16 uses `preload` rather than the deprecated `priority` property.

### 6.4 About section

I added an About section with a short introduction to my developing expertise in data engineering, software engineering and machine-learning infrastructure.

### 6.5 Featured Projects section

I added a Featured Projects section to provide a dedicated location for showcasing technical projects.

At this stage, the section is a structural placeholder rather than a completed project catalogue.

### 6.6 Blog and Engineering Journal

I decided that my portfolio should include a hybrid technical blog and engineering journal.

The blog will have three main content categories:

1. Engineering Deep Dives — technical concepts, distributed systems, databases, data engineering and machine-learning infrastructure.
2. Project Experiments — implementation challenges, architecture decisions, performance testing and project lessons.
3. Engineering Journey — computer science learning, problem-solving and professional development.

I implemented the first visual preview of these categories on the homepage.

The section uses semantic HTML `<article>` elements to represent the three categories.

I also added the `blog` section identifier so the navigation can scroll to it.

The preview does not represent a complete publishing system. It is the initial homepage presentation of the blog concept.

### 6.7 Contact and footer

I added a Contact section for engineering opportunities and technical collaboration.

The footer displays a fixed copyright year:

```tsx
© 2026 Rahul Singh. All rights reserved.
```

I chose a fixed year because the homepage is intended to be statically prerendered.

## 7. Problems Encountered and Solutions

### 7.1 ESLint error: internal navigation

During the first lint check, ESLint reported:

```text
Do not use an <a> element to navigate to "/".
Use <Link /> from "next/link" instead.
```

The issue was caused by using a normal anchor element for navigation to the homepage.

I imported `Link` from `next/link` and replaced the homepage anchor with the Next.js Link component.

I retained normal anchor elements for same-page section navigation.

After the correction, the lint check passed.

### 7.2 Next.js prerendering error: current time

During the production build, Next.js reported:

```text
Next.js encountered the unstable value `new Date()`
while prerendering.
```

The original footer contained:

```tsx
{new Date().getFullYear()}
```

The current date can change between renders, and Next.js Cache Components detected this unstable value during prerendering.

I replaced it with a fixed copyright year:

```tsx
© 2026 Rahul Singh. All rights reserved.
```

This avoided introducing unnecessary dynamic rendering or client-side JavaScript for a simple footer value.

The production build then completed successfully.

## 8. Verification and Testing

I used the project's existing validation commands throughout implementation.

### ESLint

```bash
npm run lint
```

The lint checks completed without reported errors.

### Production build

```bash
npm run build
```

The final build completed successfully.

The output included:

```text
✓ Compiled successfully
✓ Running TypeScript
✓ Generating static pages
✓ Finalizing page optimization
```

The route summary showed:

```text
Route (app)
┌ ○ /
└ ○ /_not-found
```

The `○` symbol indicates that these routes were prerendered as static content.

### Git whitespace verification

```bash
git diff --check
```

The command returned no errors.

### Browser inspection

I started the development server:

```bash
npm run dev
```

I opened the local website at:

```text
http://localhost:3000
```

I checked that the profile photograph and homepage layout displayed correctly, that the page adapted to narrower screens, and that the Blog navigation moved to the Blog section.

## 9. Engineering Decisions

Several decisions in this phase were intentional.

**Reusable design tokens:** I used CSS custom properties instead of scattering colour values throughout the application.

**Server Components by default:** I kept the homepage as a Server Component because the current content does not require client-side state.

**Next.js Image:** I used the framework's image component to support image optimisation and responsive image delivery.

**Semantic HTML:** I used elements such as `header`, `nav`, `main`, `section`, `article` and `footer` to give the page meaningful structure.

**Static rendering:** I avoided unnecessary dynamic rendering for content that does not need it.

**Gradual implementation:** I built the homepage structure first instead of introducing a complete content management system before the visual foundation was ready.

## 10. What I Learned

During this phase, I improved my understanding of:

- CSS custom properties and reusable design tokens.
- Tailwind CSS v4 theme configuration.
- Responsive CSS Grid layouts.
- Next.js Image and Link components.
- React Server Components.
- Semantic HTML and accessible section structure.
- Reduced-motion accessibility preferences.
- Next.js static prerendering and Cache Components.
- ESLint rules and framework conventions.
- Git change inspection and incremental implementation.

I also learned that a successful TypeScript compilation does not automatically guarantee a successful production build. Framework-specific prerendering checks can reveal additional problems.

## 11. Reflection

This phase was my first step towards building the actual visual identity of my portfolio.

Instead of keeping the default Next.js starter page, I established a design foundation, introduced my professional identity and created the main homepage sections.

I also experienced and resolved two practical framework issues involving internal navigation and static prerendering.

The most important lesson was to implement carefully, understand the underlying behaviour, and verify changes before treating them as complete.

The homepage is now a working foundation for the next stages of the portfolio project.

---

**Chapter status:** Visual design foundation and first homepage implementation completed and verified.

**Development branch:** `feat/visual-design-foundation`