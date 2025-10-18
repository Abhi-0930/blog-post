# MicroBlog MVP

A modern, scalable blog platform built with Next.js, featuring AI-powered content generation and user authentication.

## 🚀 Features

- **📝 Blog Posts**: Create, read, and manage blog posts
- **🤖 AI Summaries**: Automatically generate post summaries using Google's Genkit AI
- **👤 User Authentication**: Secure login and registration with Firebase
- **💬 Comments**: Interactive commenting system
- **📱 Responsive Design**: Beautiful UI that works on all devices
- **🎨 Modern UI**: Built with Radix UI and Tailwind CSS

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 18, TypeScript
- **Styling**: Tailwind CSS, Radix UI components
- **Authentication**: Firebase Auth
- **AI**: Google Genkit for content generation
- **Database**: Firebase (configurable)
- **State Management**: React Query + Context API

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd blog-post
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   # Firebase Configuration
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   
   # Google AI (for Genkit)
   GOOGLE_GENAI_API_KEY=your_google_ai_api_key
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Start the AI server** (in a separate terminal)
   ```bash
   npm run genkit:dev
   ```

## 🎯 Usage

### Development
- **Main app**: `http://localhost:9002`
- **AI server**: Runs on default Genkit port
- **Hot reload**: Enabled for both frontend and AI flows

### Key Commands
```bash
npm run dev          # Start Next.js development server
npm run genkit:dev   # Start AI development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run typecheck    # Run TypeScript checks
```

## 📁 Project Structure

```
src/
├── ai/                    # AI flows and Genkit configuration
│   ├── flows/             # AI-powered features
│   └── genkit.ts          # Genkit setup
├── app/                   # Next.js App Router pages
│   ├── login/             # Authentication pages
│   ├── posts/             # Blog post pages
│   └── layout.tsx         # Root layout
├── components/            # Reusable UI components
│   ├── auth/              # Authentication components
│   ├── blog/              # Blog-specific components
│   ├── layout/            # Layout components
│   └── ui/                # Base UI components
├── contexts/              # React contexts
├── hooks/                 # Custom React hooks
├── lib/                   # Utilities and configurations
└── types/                 # TypeScript type definitions
```

## 🔧 Configuration

### Firebase Setup
1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com)
2. Enable Authentication and Firestore
3. Copy your config values to `.env.local`

### Google AI Setup
1. Get an API key from [Google AI Studio](https://aistudio.google.com)
2. Add it to your `.env.local` file

## 🚀 Deployment

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy to your preferred platform**
   - Vercel (recommended for Next.js)
   - Netlify
   - AWS
   - Any Node.js hosting service

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/your-repo/issues) page
2. Create a new issue with detailed information
3. Include steps to reproduce any bugs

## 🎉 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [Radix UI](https://www.radix-ui.com/)
- AI powered by [Google Genkit](https://firebase.google.com/docs/genkit)
- Styled with [Tailwind CSS](https://tailwindcss.com/)

---

**Happy Blogging! 📝✨**