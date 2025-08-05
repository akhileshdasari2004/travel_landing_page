# 🏔️ Travel Landing Page - Hilink Adventure Platform

A modern, responsive travel landing page built with Next.js and Tailwind CSS, featuring beautiful animations, interactive UI elements, and a stunning purple/indigo design theme.

![Travel Landing Page](https://img.shields.io/badge/Next.js-13.5.4-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-18-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38B2AC?style=for-the-badge&logo=tailwind-css)

## ✨ Features

- **🎨 Modern Design**: Beautiful purple/indigo gradient theme with glass morphism effects
- **📱 Fully Responsive**: Optimized for all devices from mobile to desktop
- **🎭 Interactive Animations**: Smooth hover effects, floating elements, and gesture-based interactions
- **⚡ Performance Optimized**: Built with Next.js for optimal loading speeds
- **🎯 User Experience**: Intuitive navigation and engaging visual elements
- **🌍 Adventure Focused**: Perfect for travel, tourism, and adventure platforms

## 🚀 Live Demo

Visit the live demo: [Travel Landing Page](https://travel-landing-page.vercel.app)

## 🛠️ Tech Stack

- **Framework**: Next.js 13.5.4
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: CSS Keyframes & Transitions
- **Icons**: Custom SVG Icons
- **Deployment**: Vercel (Recommended)

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/akhileshdasari2004/travel_landing_page.git
   cd travel_landing_page
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to view the application.

## 🏗️ Project Structure

```
travel_landing_page/
├── app/
│   ├── globals.css          # Global styles and animations
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Home page component
├── components/
│   ├── Button.tsx           # Reusable button component
│   ├── Camp.tsx             # Camp destinations section
│   ├── Features.tsx         # Features showcase section
│   ├── Footer.tsx           # Footer component
│   ├── GetApp.tsx           # App download section
│   ├── Guide.tsx            # Navigation guide section
│   ├── Hero.tsx             # Hero section
│   └── Navbar.tsx           # Navigation bar
├── constants/
│   └── index.ts             # App constants and data
├── public/
│   ├── *.svg                # SVG icons and assets
│   ├── *.png                # Image assets
│   └── *.jpg                # Background images
├── tailwind.config.ts       # Tailwind CSS configuration
├── next.config.js           # Next.js configuration
└── package.json             # Project dependencies
```

## 🎨 Design System

### Color Palette
- **Primary**: Purple/Indigo gradients (`#8B5CF6` to `#6D28D9`)
- **Secondary**: Blue gradients (`#0EA5E9` to `#0369A1`)
- **Accent**: Pink gradients (`#EC4899` to `#BE185D`)
- **Neutral**: Modern grays (`#F8FAFC` to `#0F172A`)

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 400, 500, 600, 700, 800, 900
- **Responsive**: Scales from mobile to desktop

### Animations
- **Hover Effects**: Scale, rotate, glow, and tilt
- **Continuous**: Float, pulse, bounce, rotate
- **Entrance**: Slide in, fade in, zoom in
- **Interactive**: Ripple, shake, wiggle

## 📱 Responsive Breakpoints

- **Mobile**: 320px - 639px
- **Small**: 640px - 767px
- **Medium**: 768px - 1023px
- **Large**: 1024px - 1279px
- **Extra Large**: 1280px - 1535px
- **2XL**: 1536px+

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms
The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 🔧 Customization

### Changing Colors
Update the color palette in `tailwind.config.ts`:
```typescript
colors: {
  primary: {
    50: '#8B5CF6',
    100: '#7C3AED',
    // ... more shades
  }
}
```

### Adding New Sections
1. Create a new component in `components/`
2. Import and add to `app/page.tsx`
3. Style with Tailwind CSS classes

### Modifying Animations
Update animation classes in `app/globals.css`:
```css
.image-hover:hover {
  @apply scale-105 rotate-1 shadow-glow-lg;
}
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Akhilesh Dasari**
- GitHub: [@akhileshdasari2004](https://github.com/akhileshdasari2004)
- LinkedIn: [Akhilesh Dasari](https://linkedin.com/in/akhileshdasari)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

If you have any questions or need support, please open an issue on GitHub or contact me directly.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Inter Font](https://fonts.google.com/specimen/Inter) - Beautiful typography
- [Vercel](https://vercel.com/) - Deployment platform

---

⭐ **Star this repository if you found it helpful!**
# travel_landing_page
