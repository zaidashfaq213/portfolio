# Profile Picture Setup Guide

## Adding Your Profile Picture

### Step 1: Prepare Your Image
- **Recommended size**: 400x400px (square)
- **Format**: JPG, PNG, or WebP
- **Style**: Professional headshot with good lighting
- **Background**: Clean, uncluttered background works best

### Step 2: Add Your Image
1. Place your profile picture in: `public/images/profile.jpg`
2. Or replace the placeholder in: `public/images/profile-placeholder.jpg`

### Step 3: Update the Hero Component
In `src/components/Hero.tsx`, find this section (around line 230):

```tsx
{/* Placeholder for profile picture */}
<div className="w-full h-full bg-gradient-to-br from-purple-600/20 to-pink-600/20 flex items-center justify-center backdrop-blur-sm">
  <div className="text-center">
    <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
      <span className="text-4xl font-bold text-white">ZA</span>
    </div>
    <p className="text-white/80 text-sm">Profile Picture</p>
    <p className="text-white/60 text-xs mt-1">Add your image here</p>
  </div>
</div>
```

Replace it with:

```tsx
{/* Your Profile Picture */}
<img 
  src="/images/profile.jpg" 
  alt="Zaid Ashaq - Full Stack Developer"
  className="w-full h-full object-cover"
/>
```

### Alternative: Dynamic Image Loading
For better performance, you can use Next.js Image component:

1. Add import at the top:
```tsx
import Image from 'next/image'
```

2. Replace the placeholder with:
```tsx
<Image
  src="/images/profile.jpg"
  alt="Zaid Ashaq - Full Stack Developer"
  fill
  className="object-cover"
  priority
/>
```

### Step 4: Test Your Changes
1. Run: `npm run dev`
2. Visit: http://localhost:3000
3. Your profile picture should appear in the circular frame

## Tips for Best Results

- **High Quality**: Use a high-resolution image for crisp display
- **Consistent Branding**: Match colors with your portfolio theme
- **Professional Look**: Business casual or professional attire
- **Good Lighting**: Natural light works best
- **Simple Background**: Solid colors or subtle patterns

## Need Help?

If you need assistance with image editing or positioning:
- Use tools like Canva, Photoshop, or GIMP
- Ensure the image is centered and properly cropped
- Test on different screen sizes for responsiveness
