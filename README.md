# Web3 Portfolio - Blockchain Architect

A stunning, modern Web3 portfolio landing page built with Next.js, Tailwind CSS, and Framer Motion. Features advanced animations, glassmorphic design, and comprehensive sections perfect for blockchain developers.

## ✨ Features

### Design & Aesthetics
- 🎨 **Modern Futuristic Design**: Deep black background with radial purple gradients
- ✨ **Mesh Gradient Text**: Eye-catching animated gradient text effects
- 🔮 **Glassmorphic UI**: Beautiful transparent cards with blur effects
- 💫 **Neon Glow Effects**: Interactive cyan and violet neon hover effects
- 🔤 **Terminal Font**: JetBrains Mono for authentic developer aesthetic
- 📱 **Fully Responsive**: Optimized for all device sizes

### Interactive Elements
- 🌌 **Particle Background**: Interactive blockchain node network visualization
- 🎭 **Scroll Animations**: Smooth scroll-reveal effects using Framer Motion
- ⚡ **Hover Effects**: Dynamic hover states with scale, glow, and rotation
- 🎪 **Animated Orbs**: Floating gradient orbs in the hero section
- 🎯 **Smooth Navigation**: Fixed navbar with scroll effects

### Portfolio Sections
- 🏠 **Hero Section**: Striking landing with mesh gradient text and CTAs
- 👤 **About Section**: Personal introduction with skill tags
- 🛠️ **Skills Section**: 12 Web3 technologies with animated progress bars
- 💼 **Services Section**: 6 service offerings with detailed features
- 🚀 **Projects Section**: Featured projects with glassmorphic cards
- 📊 **Experience Section**: Timeline view with blockchain theme
- 💬 **Testimonials**: Client reviews with rating stars
- 📧 **Contact Section**: Interactive contact form with info cards
- 🔗 **Social Links**: Animated social media buttons

### Web3 Specific Features
- ⛓️ **Blockchain Network Badges**: Support for 6+ blockchain networks
- 💰 **Stats Counter**: Projects, TVL, and user metrics
- 🔐 **Connect Wallet Button**: Prominent Web3 wallet integration CTA
- 📈 **Tech Stack Showcase**: Comprehensive Web3 technology display

## 🚀 Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Particles**: tsparticles
- **Icons**: Lucide React
- **Font**: JetBrains Mono
- **Language**: TypeScript

## Project Structure

```
├── app/
│   ├── globals.css       # Global styles with custom animations
│   ├── layout.tsx        # Root layout with font configuration
│   └── page.tsx          # Main page composition
├── components/
│   ├── Hero.tsx          # Hero section with mesh gradient
│   ├── Projects.tsx      # Projects grid with glassmorphic cards
│   ├── Stats.tsx         # Statistics section
│   ├── Contact.tsx       # Contact form
│   ├── Footer.tsx        # Footer component
│   └── ParticleBackground.tsx  # Particle network background
└── tailwind.config.ts    # Tailwind configuration with custom colors
```

## Customization

### Update Personal Information

Edit the following files with your details:

- `components/Hero.tsx` - Name, title, description, and social links
- `components/Projects.tsx` - Your projects
- `components/Contact.tsx` - Contact information
- `components/Stats.tsx` - Your achievements

### Color Scheme

Customize colors in `tailwind.config.ts`:

```typescript
colors: {
  'neon-cyan': '#00f2fe',
  'neon-violet': '#a855f7',
}
```

### Particle Configuration

Adjust particle settings in `components/ParticleBackground.tsx`.

## License

MIT License - feel free to use this for your own portfolio!

---

Built with ❤️ for the Web3 community
