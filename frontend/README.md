# FoodHub - Modern Food Ordering Platform

A stunning, modern, and highly animated food ordering web application built with React, Tailwind CSS, and Framer Motion (motion/react).

## Features

### 🎨 Design Highlights
- **Vibrant Gradients**: Purple, pink, orange, and teal color scheme
- **Glassmorphism Effects**: Backdrop blur and translucent cards
- **Smooth Animations**: Powered by Motion (Framer Motion)
- **Responsive Design**: Desktop-first, mobile-friendly layout
- **Micro-interactions**: Hover, click, and scroll animations

### 📄 Pages

1. **Login Page** - Animated login with floating food icons and glowing buttons
2. **Register Page** - User registration with profile image upload and password strength indicator
3. **Home Page** - Restaurant listings with search, filters, and animated cards
4. **Menu Page** - Restaurant menu with category tabs and cart management
5. **Profile Page** - User profile with order history and expandable order details
6. **Cart Page** - Shopping cart with quantity controls and order summary
7. **Order Summary Page** - Checkout with address, payment method selection, and progress indicator
8. **Thank You Page** - Celebratory success animation with confetti effect

## Tech Stack

- **React** (JavaScript)
- **Tailwind CSS v4**
- **Motion** (Framer Motion) for animations
- **Lucide React** for icons
- **Unsplash** for food imagery

## Project Structure

```
/src
  /app
    /components
      - Header.jsx
      - Footer.jsx
    /pages
      - LoginPage.jsx
      - RegisterPage.jsx
      - HomePage.jsx
      - MenuPage.jsx
      - ProfilePage.jsx
      - CartPage.jsx
      - OrderSummaryPage.jsx
      - ThankYouPage.jsx
    - App.tsx
  /styles
    - index.css
    - tailwind.css
    - theme.css
    - fonts.css
```

## Usage

The application uses a simple page navigation system with state management. Navigate between pages using the `onNavigate` function passed to each page component.

### Navigation Flow
```
Login → Register → Home → Menu → Cart → Order Summary → Thank You
                    ↓
                 Profile
```

## Animation Features

- **Page Transitions**: Smooth entrance and exit animations
- **Card Animations**: Hover lift effects with glow
- **Form Animations**: Floating labels and input focus effects
- **Loading States**: Pulsing and rotating animations
- **Success Celebrations**: Confetti and checkmark animations
- **Micro-interactions**: Button hover, tap, and scale effects

## Color Palette

- Primary: Purple (#a855f7) to Pink (#ec4899)
- Secondary: Orange (#f97316) to Yellow (#eab308)
- Accent: Teal (#14b8a6)
- Success: Green (#22c55e)
- Background: Soft gradient overlays with white/10 opacity

## Browser Support

Modern browsers with ES6+ support and CSS backdrop-filter compatibility.
