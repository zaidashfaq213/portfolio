# Installation Guide

## Quick Setup

### 1. Install Node.js
First, make sure you have Node.js 18+ installed:
- Download from: https://nodejs.org/
- Verify installation: `node --version` and `npm --version`

### 2. Install Dependencies
```bash
cd c:\laragon\www\Porfolio
npm install
```

### 3. Set Up Environment
```bash
copy .env.local.example .env.local
```

### 4. Run Development Server
```bash
npm run dev
```

### 5. Open Browser
Navigate to: http://localhost:3000

## Fixing TypeScript Errors

The TypeScript errors you're seeing are because the dependencies aren't installed yet. Once you run `npm install`, all the errors will be resolved.

### Common Issues & Solutions

1. **"npm is not recognized"**
   - Restart your terminal/command prompt
   - Make sure Node.js is in your PATH
   - Try using `npx` instead: `npx npm install`

2. **Permission errors**
   - Run as administrator
   - Or use: `npm install --no-package-lock`

3. **Module not found errors**
   - Delete `node_modules` and `package-lock.json`
   - Run `npm install` again

## Dependencies Being Installed

- **next**: React framework
- **react**: UI library
- **react-dom**: DOM renderer
- **typescript**: Type checking
- **tailwindcss**: CSS framework
- **framer-motion**: Animations
- **lucide-react**: Icons
- **openai**: AI integration

## After Installation

Once dependencies are installed:
- All TypeScript errors will disappear
- The app will run smoothly
- All animations and features will work
- The AI chatbot will be functional

## Need Help?

If you encounter any issues:
1. Check Node.js version: `node --version`
2. Clear npm cache: `npm cache clean --force`
3. Delete node_modules and reinstall
4. Check the README.md for more details
