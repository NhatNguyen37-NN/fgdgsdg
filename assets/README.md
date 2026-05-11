# Portfolio Assets

This folder contains all the images and media for your portfolio website. The structure is designed to be simple and scalable.

## Folder Structure

```
assets/
├── images/           # General images (logos, backgrounds, etc.)
├── thumbnails/       # Small preview images
└── projects/         # Project-specific images
    ├── project-name/
    │   ├── cover.jpg     # Main project image (required)
    │   ├── image1.jpg    # Gallery image 1
    │   ├── image2.jpg    # Gallery image 2
    │   └── ...           # Add more images as needed
    └── another-project/
        └── ...
```

## How to Add New Projects

### 1. Create Project Folder
Create a new folder in `assets/projects/` with your project name:
```
assets/projects/your-project-name/
```

### 2. Add Images
Add your images to the project folder:
- `cover.jpg` - Main project image (required)
- `image1.jpg`, `image2.jpg`, etc. - Gallery images

### 3. Update projects.js
Add your project data to the `projects` array in `projects.js`:

```javascript
{
  id: "your-project-slug",
  title: "Your Project Title",
  category: "Category", // Branding, Editorial, Experimental, Event, Personal
  folder: "your-project-name",
  description: "Brief description of your project",
  year: "2024",
  cover: "./assets/projects/your-project-name/cover.jpg",
  gallery: [
    "./assets/projects/your-project-name/image1.jpg",
    "./assets/projects/your-project-name/image2.jpg"
  ],
  featured: false, // Set to true for featured projects
  orientation: "landscape" // portrait, landscape, or square
}
```

### 4. Automatic Integration
The website will automatically:
- Display your project in the correct category
- Create hover effects and animations
- Add images to the lightbox gallery
- Generate responsive layouts

## Image Guidelines

### File Formats
- Use JPG, PNG, or WebP for best performance
- Optimize images for web (under 500KB recommended)

### Naming Convention
- Use lowercase with hyphens: `my-project-name.jpg`
- Keep names descriptive but concise

### Image Sizes
- Cover images: 800x600px or similar aspect ratio
- Gallery images: Consistent sizing within projects
- Thumbnails: 300x200px or smaller

## Categories

- **Branding**: Logo design, brand identity, packaging
- **Editorial**: Books, magazines, publications
- **Experimental**: Posters, abstract work, experimental designs
- **Event**: Event graphics, campaigns, promotional materials
- **Personal**: Personal projects, photography, explorations

## Replacing Placeholder Images

All current images are SVG placeholders. Simply replace them with your actual images:

1. Keep the same filenames
2. Maintain similar dimensions
3. Use high-quality images
4. The website will automatically update

## Tips

- Test your images on different screen sizes
- Use consistent styling across similar projects
- Write compelling descriptions for better presentation
- Organize your files as you add more projects

## Troubleshooting

If images don't appear:
1. Check file paths in `projects.js`
2. Ensure images are in the correct folders
3. Verify filenames match exactly
4. Check browser console for errors

The system is designed to be foolproof - if an image is missing, it will show a placeholder automatically.