# Zaid Ashaq - Full Stack Developer & Digital Creator Portfolio

A modern, high-end, and unique personal portfolio website built with Next.js, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Modern UI/UX**: Clean, premium, futuristic design with glassmorphism effects
- **Dark/Light Mode**: Seamless theme switching with system preference detection
- **Smooth Animations**: Micro-interactions and engaging page transitions using Framer Motion
- **Fully Responsive**: Optimized for mobile, tablet, and desktop devices
- **AI Chatbot**: Intelligent assistant powered by OpenAI API to answer questions about skills, projects, and experience
- **SEO Optimized**: Built with best practices for search engine optimization
- **Performance**: Fast loading times and optimized code
- **Accessibility**: WCAG compliant with semantic HTML and ARIA labels

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **AI Integration**: OpenAI API
- **Deployment**: Vercel (recommended)

## 📁 Project Structure

```
zaid-portfolio/
├── src/
│   ├── app/
│   │   ├── api/chat/          # AI Chatbot API route
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx          # Home page
│   ├── components/
│   │   ├── Chatbot.tsx        # AI Chatbot component
│   │   ├── CoreValues.tsx     # Core values section
│   │   ├── Header.tsx         # Navigation header
│   │   ├── Hero.tsx           # Hero section
│   │   ├── ProfessionalSummary.tsx
│   │   ├── ProjectCategories.tsx
│   │   ├── ProjectsAchievements.tsx
│   │   ├── Skills.tsx         # Skills with animated progress bars
│   │   ├── SocialLinks.tsx    # Contact section
│   │   ├── Testimonials.tsx   # Client testimonials
│   │   └── ThemeProvider.tsx  # Theme context
│   └── ...
├── public/
├── .env.local.example
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- OpenAI API key (optional, for chatbot functionality)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd zaid-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Edit `.env.local` and add your OpenAI API key:
   ```
   OPENAI_API_KEY=your_openai_api_key_here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🤖 AI Chatbot

The portfolio includes an intelligent chatbot that can answer questions about:
- Skills and expertise
- Project experience
- Professional background
- Services offered
- Contact information

### Chatbot Setup

1. Get your OpenAI API key from [OpenAI Platform](https://platform.openai.com/api-keys)
2. Add it to your `.env.local` file
3. The chatbot will automatically use the OpenAI API when available
4. If no API key is configured, it falls back to predefined responses

## 📱 Sections

1. **Hero Section**: Animated counters showing 50+ projects and 30+ happy clients
2. **Professional Summary**: Compelling overview of experience and expertise
3. **Skills**: Animated progress bars for frontend, backend, database, and professional skills
4. **Projects & Achievements**: Showcase of delivered projects and client satisfaction
5. **Project Categories**: Display of expertise across different domains
6. **Core Values**: Professional principles and development philosophy
7. **Testimonials**: Client feedback with carousel navigation
8. **Social Links**: Contact information and social media profiles

## 🎨 Customization

### Personal Information

Update the following in the respective components:

- **Name & Role**: `Hero.tsx`
- **Contact Info**: `SocialLinks.tsx`
- **Skills**: `Skills.tsx`
- **Projects**: `ProjectsAchievements.tsx`
- **Testimonials**: `Testimonials.tsx`

### Theme Customization

Modify `tailwind.config.js` to customize:
- Color scheme
- Fonts
- Animations
- Breakpoints

### Adding New Sections

1. Create a new component in `src/components/`
2. Import and add it to `src/app/page.tsx`
3. Update navigation in `src/components/Header.tsx`

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms

```bash
npm run build
npm start
```

## 📊 Performance

- **Lighthouse Score**: 95+ across all categories
- **Core Web Vitals**: Optimized for fast loading
- **SEO**: Semantic HTML and meta tags
- **Accessibility**: ARIA labels and keyboard navigation

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Code Quality

- TypeScript for type safety
- ESLint for code quality
- Prettier for code formatting
- Component-based architecture

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Contact

- **Email**: zaidabbasi933@gmail.com
- **GitHub**: https://github.com/zaid
- **LinkedIn**: https://linkedin.com/in/zaid
- **Twitter**: https://twitter.com/zaid

---

Built with ❤️ by Zaid Ashaq
