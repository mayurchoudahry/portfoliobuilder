# Portfolio Builder Platform (MVP)

A modern, no-code portfolio builder that allows users to create stunning portfolios in minutes. Built with Next.js, Tailwind CSS, Framer Motion, and GSAP.

## 🚀 Features

- **No Authentication Required** - Users can start building immediately
- **Live Preview** - Real-time portfolio updates as you fill in data
- **Multiple Templates** - Choose from 3 professionally designed templates
- **Video Integration** - Upload short-form videos and embed YouTube content
- **Responsive Design** - Works perfectly on all devices
- **Smooth Animations** - Enhanced with Framer Motion and GSAP
- **Calendly Integration** - Built-in booking widget for client consultations

## 🛠️ Tech Stack

- **Framework:** Next.js 15 with App Router
- **Styling:** Tailwind CSS v4
- **UI Components:** shadcn/ui
- **Animations:** Framer Motion & GSAP
- **Icons:** Lucide React
- **Deployment:** Vercel (recommended)

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css
│   ├── layout.js
│   └── page.js
├── components/
│   ├── templates/
│   │   ├── Template1.js      # Minimal card layout
│   │   ├── Template2.js      # Grid with hover animations
│   │   └── Template3.js      # Bold typography focus
│   ├── CalendlyWidget.js
│   ├── Footer.js
│   ├── Navbar.js
│   ├── PlatformPage.js       # Main platform component
│   ├── PortfolioPreview.js   # Live preview renderer
│   ├── ProfileForm.js        # User details form
│   ├── TemplateSelector.js   # Template chooser
│   ├── VideoUpload.js        # Short-form video uploader
│   └── YouTubeEmbed.js       # YouTube integration
└── lib/
    ├── gsap-animations.js    # GSAP animation utilities
    └── utils.js              # Utility functions
```

## 🎨 Templates

### Template 1 - Minimal Card
- Clean, minimal design with card-based layout
- Perfect for professionals who prefer simplicity
- Features: Card Layout, Minimal Design, Clean Typography

### Template 2 - Grid Hover
- Interactive grid with smooth hover animations
- Great for showcasing multiple projects
- Features: Grid Layout, Hover Effects, Interactive Design

### Template 3 - Bold Typography
- Modern design with bold typography focus
- Ideal for creative professionals
- Features: Bold Typography, Modern Layout, Strong Visual Hierarchy

## 🚀 Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📝 Usage

1. **Fill Profile Information**
   - Enter your name and bio
   - Upload a profile photo
   - Select your tools and software
   - Add your experience

2. **Upload Content**
   - Upload short-form videos (TikTok, Instagram Reels, etc.)
   - Add metadata (software used, camera, etc.)
   - Embed YouTube videos for long-form content

3. **Choose Template**
   - Select from 3 available templates
   - See live preview updates instantly

4. **Book Consultations**
   - Integrated Calendly widget for client bookings
   - Customizable booking flow

## 🎯 Core Components

### PlatformPage
Main entry point with hero section and form layout.

### ProfileForm
Comprehensive form with:
- Name and bio fields
- Profile photo upload
- Multi-select tools/software dropdown
- Experience textarea

### VideoUpload
Drag-and-drop video uploader with:
- Multiple file support
- Video metadata collection
- Preview functionality

### TemplateSelector
Interactive template chooser with:
- Visual previews
- Feature highlights
- Smooth transitions

### PortfolioPreview
Live preview component that:
- Renders selected template
- Updates in real-time
- Scales to fit preview window

## 🎨 Animations

- **Framer Motion** for component transitions and interactions
- **GSAP** for advanced scroll animations and micro-interactions
- Smooth template switching animations
- Hover effects and loading states

## 🔧 Customization

### Adding New Templates
1. Create new template component in `src/components/templates/`
2. Add to template registry in `PortfolioPreview.js`
3. Update `TemplateSelector.js` with new option

### Calendly Integration
Update the `CalendlyWidget.js` component with your Calendly URL:
```javascript
const calendlyUrl = "https://calendly.com/your-username/consultation";
```

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Optimized for all screen sizes
- Touch-friendly interactions

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### Other Platforms
The app is compatible with any platform that supports Next.js:
- Netlify
- Railway
- AWS Amplify
- DigitalOcean App Platform

## 🔮 Future Enhancements

- User authentication and saved portfolios
- Custom domain support
- Advanced template customization
- Social media integrations
- Analytics dashboard
- Export to PDF functionality

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

Built with ❤️ using Next.js and modern web technologies.
