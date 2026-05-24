This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```


## 🧱 Core Framework
    Next.js 16.2.6	App Router, Server & Client Components, Turbopack dev bundler
    React 19	UI library
    TypeScript	Type safety throughout

## 🎨 Styling
    Tailwind CSS v4	Utility-first CSS — configured via @import "tailwindcss" in globals.css (no config file needed)
    PostCSS	CSS processing pipeline
    CSS Custom Properties	Design tokens for colors, fonts, gradients
    Google Fonts	Plus Jakarta Sans (headings) + Inter (body) via next/font
    
## ✨ Animation
    Framer Motion	Page entrances, scroll reveals, hover effects, carousels, count-up stats, FAQ accordion
    GSAP	Floating van idle animation in the Hero section
    
## 🖼️ Icons
    Lucide React	All UI icons (Phone, Mail, Truck, etc.)
    Inline SVG	Custom brand icons — Facebook, Instagram, Twitter/X (not in lucide)
    
## 🗂️ Project Structure
    App Router	/src/app/ — file-based routing
    Component architecture	/src/components/ — split into home/, layout/, ui/
    Client/Server split	Pages are Server Components; interactive sections use "use client"
    
## 🛠️ Tooling
    Node.js 22	Runtime (pinned via .nvmrc)
    npm	Package manager
    ESLint	Linting (eslint.config.mjs)
    nvm	Node version management
    
## 📦 Notable Packages
next 16.2.6
react 19
typescript
tailwindcss v4
framer-motion
gsap
lucide-react

## Make sure you're on Node 22
nvm use 22

# Install dependencies
npm install

# Start Dev Server
nvm use 22 && npm run dev

# Other Available Commands
# Production build
npm run build

# Start production server (after build)
npm run start

# Lint the codebase
npm run lint


NEXT_PUBLIC_GOOGLE_MAPS_API_KEY	Embed a real map on the Contact/Areas pages
RESEND_API_KEY or SENDGRID_API_KEY	Actually send the contact form emails
NEXT_PUBLIC_GA_ID	Google Analytics
NEXT_PUBLIC_PHONE	Centralise the business phone number
