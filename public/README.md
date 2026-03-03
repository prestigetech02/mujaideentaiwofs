# Public Assets Folder

Place your static assets here (images, fonts, etc.).

## Adding Your Photo

1. Place your professional photo in this folder
2. Name it: `taiwo-photo.jpg` (or `.png`, `.webp`, etc.)
3. Update `src/components/Hero.jsx` to use the image:
   - Replace the placeholder div with:
   ```jsx
   <img 
     src="/taiwo-photo.jpg" 
     alt="Taiwo - WordPress Expert & Full-Stack Developer"
     className="w-full h-auto rounded-lg object-cover"
   />
   ```

Files in this folder are served from the root URL (e.g., `/taiwo-photo.jpg`).



