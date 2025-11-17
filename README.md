# Veerendra Vishwakarma - Professional Portfolio

A modern, responsive single-page portfolio built with React and Next.js featuring 3D effects, smooth animations, and a professional dark theme.

## 🎨 Features

- **Hero Section**: Eye-catching introduction with animated text and profile image
- **About Section**: Personal introduction and focus areas
- **Skills Section**: Organized technology stack with hover effects
- **Projects Section**: Featured work with GitHub links
- **Contact Section**: Direct contact information and contact form
- **3D Effects**: Subtle depth effects and transformations for visual appeal
- **Responsive Design**: Fully responsive for desktop, tablet, and mobile
- **Smooth Animations**: Scroll-triggered animations and hover effects

## 📁 Project Structure

\`\`\`
portfolio/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page component
│   └── globals.css         # Global styles and theme
├── components/
│   ├── hero.tsx            # Hero section
│   ├── about.tsx           # About section
│   ├── skills.tsx          # Skills section
│   ├── projects.tsx        # Projects section
│   └── contact.tsx         # Contact section
├── assets/
│   └── images/
│       ├── headshot.jpg    # Your profile photo
│       ├── project1.png    # First project image
│       ├── project2.png    # Second project image
│       └── project3.png    # Third project image
└── public/                 # Static files
\`\`\`

## 🖼️ How to Add Your Images

The portfolio is designed to easily accept your custom images. Follow these steps:

### 1. **Add Your Headshot**
   - Replace or create: `/public/assets/images/headshot.jpg`
   - Recommended size: 500x500px or larger
   - Supported formats: JPG, PNG, WebP

### 2. **Add Project Images**
   - Add three project thumbnails:
     - `/public/assets/images/project1.png` (300x200px recommended)
     - `/public/assets/images/project2.png`
     - `/public/assets/images/project3.png`

### 3. **Update Project Information**
   - Edit `/components/projects.tsx` to update project titles, descriptions, and links
   - Each project links to your GitHub

### 4. **Customize Content**
   - Update personal information in each component
   - Edit skills, projects, and about section text
   - Update social media links (GitHub, LinkedIn, email)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone or download the project
2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

3. Create the images directory and add your images:
   \`\`\`bash
   mkdir -p public/assets/images
   \`\`\`

4. Add your headshot as `public/assets/images/headshot.jpg`

5. Add project images as shown above

### Running Locally

\`\`\`bash
npm run dev
\`\`\`

Visit `http://localhost:3000` to see your portfolio!

## 🎨 Customization

### Theme Colors
The portfolio uses a modern dark theme with cyan accents. To customize:

1. Edit `/app/globals.css`
2. Modify CSS variables in `:root` section:
   - `--background`: Dark background
   - `--accent`: Cyan accent color
   - `--foreground`: Light text
   - Other colors as needed

### Typography
- Fonts are using the default Geist font family
- To change, edit `app/layout.tsx` and `app/globals.css`

### Sections Content
Each section is a separate component in `/components/`:
- `hero.tsx` - Main introduction
- `about.tsx` - About me section
- `skills.tsx` - Skills and technologies
- `projects.tsx` - Project showcase
- `contact.tsx` - Contact information and form

## 📝 Contact Form

The contact form uses `mailto:` links. When users submit the form, it opens their default email client. To set up email notifications:

1. Update the email address in `/components/contact.tsx`:
   \`\`\`tsx
   href="mailto:your-email@example.com"
   \`\`\`

For production, consider integrating a backend service like:
- EmailJS
- Formspree
- SendGrid
- Your own backend API

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Click Deploy

Your portfolio will be live immediately!

### Deploy to Other Platforms

The portfolio is a standard Next.js app and can be deployed to:
- Netlify
- GitHub Pages
- AWS
- DigitalOcean
- Any Node.js hosting

## 📱 Browser Support

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🔧 Tech Stack

- **Framework**: Next.js 16
- **UI**: React 19
- **Styling**: Tailwind CSS v4
- **Fonts**: Geist (Google Fonts)
- **Animations**: CSS & Framer Motion concepts

## 📄 License

This portfolio template is open source and free to use and modify.

## 🤝 Support

If you need help with customization or have questions, feel free to reach out!

---

**Happy coding! Make it yours! 🚀**
