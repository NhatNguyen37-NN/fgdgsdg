# Premium Portfolio Website

A modern, luxury portfolio website inspired by high-end Behance editorial portfolios and minimalist art-direction websites.

## Features

- **Ultra Clean Design**: Black and white aesthetic with subtle grayscale accents
- **Typography-Focused Layout**: Large, elegant typography with strong hierarchy
- **Smooth Animations**: Cinematic motion design with fade-up reveals and parallax effects
- **Interactive Elements**: Custom cursor, magnetic hover effects, and smooth transitions
- **Dynamic Image Management**: Fully customizable project galleries with multiple image support
- **Responsive Design**: Fully responsive across all devices
- **Performance Optimized**: Fast loading with optimized images and smooth scrolling

## Project Structure

### Asset Management System

The portfolio uses a local asset system for complete control over images:

```
assets/
├── images/           # General images (logos, backgrounds)
├── thumbnails/       # Small preview images
├── projects/         # Project-specific images
│   ├── project-name/
│   │   ├── cover.jpg     # Main project image
│   │   ├── image1.jpg    # Gallery images
│   │   └── image2.jpg
│   └── ...
└── README.md         # Asset management guide
```

### Adding New Projects

1. **Create project folder**: `assets/projects/your-project-name/`
2. **Add images**: `cover.jpg`, `image1.jpg`, `image2.jpg`, etc.
3. **Update projects.js**: Add project data to the `projects` array
4. **Automatic integration**: Website updates instantly

### Project Data Structure

```javascript
{
  id: "project-slug",
  title: "Project Title",
  category: "Category",
  folder: "project-folder-name",
  description: "Project description",
  year: "2024",
  cover: "./assets/projects/project-folder/cover.jpg",
  gallery: [
    "./assets/projects/project-folder/image1.jpg",
    "./assets/projects/project-folder/image2.jpg"
  ],
  featured: false,
  orientation: "landscape"
}
```

## Project Categories

- **Featured Projects**: Main showcase pieces
- **Experimental Posters**: Avant-garde design work
- **Editorial Designs**: Books, magazines, publications
- **Event / Campaign Works**: Branding for events and campaigns
- **Personal Visual Explorations**: Personal creative projects

## Image Features

- **Multiple Images per Project**: Support for cover + gallery images
- **Adaptive Layouts**: Automatic layout based on image orientation
- **Lazy Loading**: Progressive image loading with blur-up effect
- **Lightbox Gallery**: Fullscreen viewing with navigation
- **Hover Effects**: Smooth scaling, glow effects, and mouse-follow interactions
- **Masonry Layouts**: Pinterest-style grids for varied content
- **Responsive Scaling**: Maintains quality across all devices

## Sections

- **Hero**: Large animated typography with creative statement
- **Featured Projects**: Grid layout with large cinematic cards
- **Experimental Posters**: Masonry layout for creative freedom
- **Editorial Designs**: Editorial-style grid with balanced proportions
- **Event/Campaign Works**: Campaign-focused grid layout
- **Personal Explorations**: Masonry layout for personal work
- **About**: Personal description with portrait image
- **Contact**: Contact information and form

## Technologies Used

- HTML5
- CSS3 (with custom properties and animations)
- Vanilla JavaScript (no frameworks)
- Google Fonts (Playfair Display & Inter)

## Getting Started

1. Clone the repository
2. Open `index.html` in your browser or serve with a local server
3. For development, use a local server to avoid CORS issues with images

## Customization

### Adding Projects
- Edit `projects.js` to add new project data
- Place images in appropriate `assets/projects/` subfolders
- Images are automatically integrated with all effects and layouts

### Styling
- Modify `styles.css` for visual changes
- Adjust animations and effects in the CSS
- Update color schemes and typography

### Functionality
- Enhance `script.js` for additional interactions
- Add new animation effects or layout types
- Extend the lightbox or gallery functionality

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Performance Notes

- Images are loaded from Unsplash for demo purposes
- In production, optimize and host images locally
- Consider lazy loading for additional performance gains
- The system supports progressive JPEG/WebP for optimal loading

## API Reference

### PortfolioUtils (available globally)

```javascript
// Add a new project
PortfolioUtils.addProject('category-name', projectData);

// Update existing project
PortfolioUtils.updateProject('category-name', 'project-id', newData);

// Get projects by category
const projects = PortfolioUtils.getProjectsByCategory('category-name');

// Get all projects
const allProjects = PortfolioUtils.getAllProjects();
```

This portfolio system is designed to grow with your work - simply add images and update the data file to expand your online presence.# Premium Portfolio Website

A modern, luxury portfolio website inspired by high-end Behance editorial portfolios and minimalist art-direction websites.

## Features

- **Ultra Clean Design**: Black and white aesthetic with subtle grayscale tones
- **Typography-Focused Layout**: Large, elegant typography with strong hierarchy
- **Smooth Animations**: Cinematic motion design with fade-up reveals and parallax effects
- **Interactive Elements**: Custom cursor, magnetic hover effects, and smooth transitions
- **Responsive Design**: Fully responsive across all devices
- **Performance Optimized**: Fast loading with optimized images and smooth scrolling

## Sections

- **Hero**: Large animated typography with creative statement
- **Projects**: Showcase grid with hover animations and project details
- **About**: Personal description with portrait image
- **Contact**: Contact information and form

## Technologies Used

- HTML5
- CSS3 (with custom properties and animations)
- Vanilla JavaScript
- Google Fonts (Playfair Display & Inter)

## Getting Started

1. Clone the repository
2. Open `index.html` in your browser or serve with a local server
3. For development, use a local server to avoid CORS issues with images

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Customization

- Update content in `index.html`
- Modify styles in `styles.css`
- Adjust animations in `script.js`
- Replace placeholder images with your own work

## Performance Notes

- Images are loaded from Unsplash for demo purposes
- In production, optimize and host images locally
- Consider lazy loading for additional performance gains