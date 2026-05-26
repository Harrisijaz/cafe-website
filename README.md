# Verdant Cup Cafe Website

A modern, responsive cafe business website built with React, TypeScript, Vite, Tailwind CSS, React Router, Framer Motion, and Lucide React icons.

The project includes a polished multi-page layout, animated sections, a responsive navigation system, a full menu page, a contact form with validation, and a customizable menu item feature saved in the browser with `localStorage`.

## Features

- Responsive Home, About, Menu, and Contact pages
- Sticky navigation bar with mobile hamburger menu
- Smooth page transitions with Framer Motion
- Scroll-based section animations
- Premium cafe visual style using brown, cream, and green tones
- Menu categories for Breakfast, Lunch, Drinks, and Desserts
- Custom menu item form with local browser persistence
- Contact form validation for name, email, and message
- Reusable components for cards, headings, layout, buttons, navbar, and footer
- Semantic HTML and accessible form labels/buttons
- Mobile, tablet, desktop, and large-screen responsive layouts

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router DOM
- Framer Motion
- Lucide React
- ESLint

## Project Structure

```text
src/
├── assets/
├── components/
│   ├── AnimatedSection.tsx
│   ├── ButtonLink.tsx
│   ├── Footer.tsx
│   ├── MenuCard.tsx
│   ├── Navbar.tsx
│   └── SectionHeading.tsx
├── data/
│   ├── menu.ts
│   └── site.ts
├── hooks/
│   ├── useCustomMenuItems.ts
│   └── usePageTitle.ts
├── layouts/
│   └── MainLayout.tsx
├── pages/
│   ├── About.tsx
│   ├── Contact.tsx
│   ├── Home.tsx
│   └── Menu.tsx
├── routes/
│   └── AppRoutes.tsx
├── styles/
├── utils/
│   └── validation.ts
├── App.tsx
├── index.css
└── main.tsx
```

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Run lint checks:

```bash
npm run lint
```

Preview the production build:

```bash
npm run preview
```

## Customizing Content

Main cafe details such as navigation, social links, phone number, email, and address are managed in:

```text
src/data/site.ts
```

Default menu items and categories are managed in:

```text
src/data/menu.ts
```

Users can also add custom menu items from the Menu page. These custom items are stored in the browser using `localStorage`, so they remain available after refresh on the same device/browser.

## Pages

- `Home`: Hero section, cafe introduction, feature highlights, and popular items
- `About`: Cafe story, mission, values, and image sections
- `Menu`: Categorized menu cards plus a custom menu item form
- `Contact`: Contact form, phone, email, address, and map placeholder

## Responsive Design

The layout is optimized for:

- Mobile phones
- Tablets
- Desktop screens
- Large displays

Responsive behavior includes flexible spacing, mobile-first buttons, adaptive grids, a hamburger menu for smaller screens, and constrained content width for large screens.

## Notes

Menu and hero images currently use remote Unsplash URLs as dummy production-style imagery. Replace them with local assets or CDN-hosted brand images for a real business deployment.
