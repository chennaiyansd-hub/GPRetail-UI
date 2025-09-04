# GpRetail Textile Billing Solution - Development Guidelines

## Core Architecture

This project is built using:
- **React 19** with JSX (Pure JavaScript - No TypeScript)
- **Vite 7** for build tooling and development server
- **React Router DOM 7** for client-side routing
- **Material UI 7** as the sole UI library
- **Roboto font** from Google Fonts
- **Material UI Icons** for all iconography
- **Inline CSS only** via Material UI's `sx` prop system

## Development Rules

### 1. JavaScript & React Guidelines

- **Pure JavaScript Only**: No TypeScript files allowed (.js and .jsx only)
- **React 19 Features**: Use the latest React 19 APIs and patterns
- **JSX Runtime**: Automatic JSX runtime is configured (no need to import React in components)
- **Components**: Create functional components with hooks
- **File Extensions**: Use `.jsx` for React components, `.js` for utilities

### 2. Styling Guidelines

- **Material UI Only**: No external CSS libraries (Bootstrap, Tailwind, etc.)
- **Inline Styles Only**: Use Material UI's `sx` prop for all styling
- **No CSS Modules**: No external stylesheets or CSS modules
- **Theme Usage**: Leverage Material UI's theme system for consistency
- **Roboto Font**: Use Roboto font weights (300, 400, 500, 600, 700)

### 3. UI Component Guidelines

- **Material UI Components**: Reference only official Material UI Component Library
- **Icons**: Use `@mui/icons-material` for all icons
- **Responsive Design**: Use Material UI's breakpoint system
- **Accessibility**: Follow Material UI's accessibility guidelines
- **Theme Colors**: Use the established color palette (#42a5f5 primary, etc.)

### 4. Animation Guidelines

**Allowed Animation Libraries:**
- **Three.js**: For 3D or complex interactive animations
- **Framer Motion**: For UI motion design and Figma-based animations  
- **Lottie React**: For Figma-exported Lottie animations
- **Material UI Transitions**: Use built-in MUI transition components

**Prohibited:** Any other animation libraries

### 5. Routing Guidelines

- **React Router DOM**: Use for all navigation and routing
- **Nested Routes**: Implement proper nested routing for sub-modules
- **Route Protection**: Implement authentication guards if needed
- **Navigation State**: Manage navigation state properly with React Router

### 6. Performance Guidelines

- **Code Splitting**: Use React.lazy() for route-based code splitting
- **Memoization**: Use React.memo, useMemo, and useCallback appropriately
- **Bundle Optimization**: Leverage Vite's chunk splitting configuration
- **Font Loading**: Preload critical fonts, use font-display: swap

### 7. File Structure Guidelines

```
src/
├── components/           # React components organized by module
├── hooks/               # Custom React hooks
├── utils/               # Utility functions
├── constants/           # Application constants
├── assets/              # Static assets (images, icons)
└── styles/              # Global CSS (minimal, MUI theme only)
```

## Design System Guidelines

### Typography
- **Base Font**: Roboto family
- **Font Sizes**: Use Material UI's typography variants
- **Font Weights**: 300 (light), 400 (regular), 500 (medium), 600 (semi-bold), 700 (bold)
- **Line Height**: Follow Material UI defaults for readability

### Colors
- **Primary**: #42a5f5 (Soft blue)
- **Secondary**: #90caf9 (Light blue)
- **Background**: #f8f9fa (Light gray)
- **Text Primary**: #2c2c2c (Dark gray)
- **Text Secondary**: #666666 (Medium gray)
- **Error**: #f44336, **Warning**: #ff9800, **Success**: #4caf50

### Spacing
- **Base Unit**: 8px (Material UI default)
- **Padding**: Use Material UI spacing scale (1-12)
- **Margins**: Consistent with padding scale
- **Gaps**: Use flexbox gap property with MUI spacing

### Component Guidelines

#### Buttons
- **Primary**: For main actions (blue filled)
- **Secondary**: For alternative actions (outlined)
- **Text**: For tertiary actions (text only)
- **Size**: small (32px), medium (40px), large (48px)
- **Border Radius**: 8px consistent

#### Forms
- **Input Height**: 40px minimum
- **Label Size**: 0.875rem
- **Helper Text**: 0.75rem
- **Validation**: Show errors with helper text
- **Required Fields**: Use asterisk (*) notation

#### Tables
- **Header**: #f8f9fa background, 600 font weight
- **Row Height**: 56px minimum
- **Cell Padding**: 12px horizontal, 16px vertical
- **Hover**: rgba(66, 165, 245, 0.04) background
- **Borders**: #e0e0e0 color

#### Navigation
- **Sidebar Width**: 280px expanded, 64px collapsed
- **Menu Items**: 48px height, 8px border radius
- **Active State**: #42a5f5 background, white text
- **Hover State**: #f5f5f5 background

### Responsive Design
- **Mobile**: < 768px (temporary drawer)
- **Tablet**: 768px - 1024px (permanent collapsed sidebar)
- **Desktop**: > 1024px (hover-to-expand sidebar)
- **Breakpoints**: Use Material UI's breakpoint system

## Code Quality Standards

### ESLint Rules
- Follow React 19 best practices
- Enforce JSX accessibility rules
- Require keys for list items
- Warn on unused variables and imports
- Enforce consistent code style

### Performance Standards
- **Bundle Size**: Keep chunks under 1MB
- **First Load**: Target under 3 seconds
- **Lazy Loading**: Implement for non-critical routes
- **Image Optimization**: Use appropriate formats and sizes

### Accessibility Standards
- **ARIA Labels**: Provide for interactive elements
- **Keyboard Navigation**: Support full keyboard access
- **Color Contrast**: Meet WCAG 2.1 AA standards
- **Focus Management**: Proper focus indicators and management
- **Screen Readers**: Test with screen reader compatibility

## Development Workflow

### Local Development
```bash
npm run dev          # Start development server on port 3000
npm run build        # Build for production
npm run preview      # Preview production build on port 4173
npm run lint         # Run ESLint checks
```

### Build Optimization
- **Development**: Fast refresh, source maps, unminified
- **Production**: Minified, tree-shaken, chunked
- **Preview**: Production build locally served

### Version Control
- **Commits**: Use conventional commit messages
- **Branches**: Feature branches from main
- **Pull Requests**: Required for code review
- **Tags**: Semantic versioning for releases

This project maintains the exact same design and user experience while following modern React 19 and Material UI 7 best practices with pure JavaScript implementation.