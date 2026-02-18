# Queensons Foods Web App

A modern, responsive web application for Queensons Foods, featuring a fresh seafood aesthetic, booking system with WhatsApp integration, and full responsiveness.

## Prerequisites

- Node.js installed on your machine.
- React Router DOM installed (`npm install react-router-dom` if missing).

## Fix for Missing Dependency Errors
If you see an error like `Failed to resolve import "react-router-dom"`, run:

```bash
npm install react-router-dom
```

or run the provided `fix_error.bat` script.

## Getting Started

1.  Open a terminal in this directory.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```
4.  Open the local URL provided (usually `http://localhost:5173`).

## Features

-   **Modern Design**: Aquatic theme with smooth animations and glassmorphism.
-   **Responsive**: Optimized for Mobile, Tablet, and Desktop.
-   **Routing**: Proper multi-page navigation using React Router.
-   **Booking System**: Form that generates a WhatsApp message with order details.
-   **Services**: Showcase of fresh and fried seafood options.
-   **Testimonials**: Customer reviews slider (grid).
-   **Contact**: Integrated Google Maps and social media links.
-   **Floating Action Button**: Quick WhatsApp chat access.

## Tech Stack

-   React
-   Vite
-   React Router DOM
-   Vanilla CSS (CSS Variables & Flexbox/Grid)
-   Lucide React (Icons)
-   Framer Motion (Animations)

## Deployment

To build for production:

```bash
npm run build
```

Then deploy the `dist` folder to any static host (Vercel, Netlify, etc.).
