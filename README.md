# Tanatap Coffee - React Landing Page

## Overview

A modern, responsive landing page for **Tanatap Coffee** built with React 19, TypeScript, Vite, and Framer Motion. Features smooth animations, CSS Modules for component styling, and a professional UI/UX design.

The goal of this project is to practice React fundamentals and modern web development practices including:

- Component Creation & Architecture
- TypeScript Type Safety
- CSS Modules for scoped styling
- Framer Motion for smooth animations
- Responsive Design with Tailwind CSS
- Props and Data Passing
- Event Handling

---

## Tech Stack

- **React** 19.2.4 - UI Framework
- **TypeScript** - Type safety
- **Vite** 8.0.3 - Build tool
- **Tailwind CSS** 4.2.2 - Utility-first CSS framework
- **CSS Modules** - Scoped component styling
- **Framer Motion** 12.38.0 - Animation library
- **React Router DOM** 7.13.2 - Routing
- **Google Fonts** - Custom typography (Cormorant Garamond, DM Sans)

---

## Installation

Clone the repository and install dependencies:

```bash
npm install
```

---

## Running the Project

### Development Server

```bash
npm run dev
```

Opens at `http://localhost:5174` with hot reload enabled.

### Production Build

```bash
npm run build
```

Generates optimized production build in `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

---

## Project Structure

```
src/
├── components/
│   ├── Navbar.tsx + Navbar.module.css
│   ├── Hero.tsx + Hero.module.css
│   ├── Features.tsx + Features.module.css
│   ├── FeaturesCard.tsx
│   ├── Product.tsx + Product.module.css
│   ├── About.tsx + About.module.css
│   ├── CTA.tsx + CTA.module.css
│   ├── Footer.tsx + Footer.module.css
│   └── Testimonial.tsx
│
├── constants/
│   └── animations.ts (11+ Framer Motion variants)
│
├── data/
│   └── data.tsx (Product data)
│
├── App.tsx
├── App.css (Global styles & CSS variables)
├── index.css (Tailwind imports)
├── main.tsx
└── index.html
```

---

## Key Features Implemented

### 1. **Component-Based Architecture**

- Modular, reusable components
- Each section separated into dedicated components
- Type-safe props with TypeScript interfaces

### 2. **Styling System**

- **Global Styles**: CSS variables for theming in `App.css`
- **CSS Modules**: Scoped styling per component
- **Tailwind CSS**: Utility classes for rapid development
- **Google Fonts**: Custom typography (Cormorant Garamond for headings, DM Sans for body)

### 3. **Animations**

- **Framer Motion**: Smooth entrance animations on scroll
- **Variants**: Reusable animation patterns (fade, slide, scale, stagger)
- **Viewport Triggers**: Animations trigger when section enters viewport
- **Interactive Effects**: Hover and tap animations on buttons

### 4. **Responsive Design**

- Mobile-first approach
- CSS media queries for responsive breakpoints
- Responsive navbar with mobile menu toggle
- Optimized for all screen sizes

### 5. **Data Management**

- Product data in `data/data.tsx`
- Dynamic component rendering with props
- Type-safe data structures with TypeScript

---

## Components Overview

### Navbar

- Responsive navigation with mobile hamburger menu
- Search and cart icon buttons
- Smooth transitions between desktop and mobile views

### Hero

- Large hero section with background image
- Overlay for text readability
- Call-to-action buttons (Shop Coffee, Our Story)

### Features

- Showcase 3 key features with icons
- Animated icons with hover effects
- Viewport-triggered stagger animation

### Product

- Dynamic product grid from data
- Product cards with hover effects
- IDR currency formatting
- "Add to Cart" button

### About

- Two-column layout with image and text
- Image slides in from left
- Content slides in from right
- Call-to-action link

### CTA (Call-to-Action)

- Email subscription form
- Form fields with smooth animations
- Input focus effects with glow
- Staggered form animations

### Footer

- Links and company information
- Responsive footer layout

---

## Animation System

All animations are powered by **Framer Motion** with reusable variants defined in `src/constants/animations.ts`:

- `containerVariants` - Stagger animation container
- `itemVariants` - Individual item fade-in and slide
- `slideInLeftVariants` - Slide in from left
- `slideInRightVariants` - Slide in from right
- `fadeInVariants` - Simple fade-in
- `scaleUpVariants` - Scale up entrance
- `heroContainerVariants` - Hero section stagger
- `cardHoverVariants` - Card hover effects
- `imageHoverVariants` - Image scale animation
- `buttonHoverVariants` - Button interactions
- `viewportSettings` - Scroll trigger configuration

---

## Styling Details

### CSS Variables (in App.css)

```css
--font-heading: "Cormorant Garamond", serif;
--font-body: "DM Sans", ui-sans-serif, system-ui, sans-serif;
--color-bg-primary: #f5f0e8;
--color-text-primary: #2c1810;
```

### Responsive Design

- Desktop: Full navigation and layouts
- Tablet/Mobile: Hamburger menu, stacked layouts
- Breakpoints: 640px (sm), 768px (md), 1024px (lg), 1280px (xl)

---

## Performance

- **Build Size**: ~367 KB (JS), ~19 KB (CSS)
- **Gzip Compressed**: ~117 KB (JS), ~4.5 KB (CSS)
- **Hot Module Replacement**: Instant updates during development
- **Optimized Images**: Uses Unsplash CDN for images

---

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

---

## Learning Outcomes

- ✅ React component structure and composition
- ✅ TypeScript for type-safe development
- ✅ CSS Modules for scoped styling
- ✅ Framer Motion for smooth animations
- ✅ Responsive design principles
- ✅ Data flow with props
- ✅ Event handling in React
- ✅ Build optimization with Vite

---

## Future Enhancements

- [ ] Add product cart functionality
- [ ] Implement shopping cart state management
- [ ] Add product detail pages
- [ ] Integrate backend API
- [ ] Add user authentication
- [ ] Implement payment gateway
- [ ] Add more animations and micro-interactions
- [ ] SEO optimization

---

## License

This project is for educational purposes.
