// Example: How to Add a New Project to Your Portfolio
// Copy this template and modify it for your own projects

// 1. Add your images to the appropriate folder:
// assets/projects/experimental-posters/your-project-name/

// 2. Add this object to the projectsData in projects.js:

{
  id: "your-project-slug",
  title: "Your Project Title",
  category: "Experimental",
  description: "A brief but compelling description of your project that captures its essence and impact.",
  year: "2024",
  coverImage: "assets/projects/experimental-posters/your-project-name/cover.jpg",
  gallery: [
    {
      src: "assets/projects/experimental-posters/your-project-name/image1.jpg",
      alt: "Description of first image",
      caption: "Optional caption for lightbox",
      orientation: "portrait" // or "landscape" or "square"
    },
    {
      src: "assets/projects/experimental-posters/your-project-name/image2.jpg",
      alt: "Description of second image",
      caption: "Another optional caption",
      orientation: "landscape"
    },
    // Add as many images as needed
  ],
  featured: false // Set to true for featured projects
}

// 3. That's it! The project will automatically appear in the portfolio
// with all animations, layouts, and interactions working perfectly.

// Tips:
// - Use descriptive file names for your images
// - Optimize images for web (under 500KB each recommended)
// - Choose orientation based on image dimensions
// - Write compelling descriptions that tell a story
// - Use the featured flag sparingly for your best work

// Available categories:
// - "featured-projects"
// - "experimental-posters"
// - "editorial-designs"
// - "event-campaigns"
// - "personal-explorations"

// Example of adding programmatically:
PortfolioUtils.addProject('experimental-posters', {
  id: "new-project",
  title: "New Project",
  category: "Experimental",
  description: "Description here...",
  year: "2024",
  coverImage: "path/to/cover.jpg",
  gallery: [
    { src: "path/to/image1.jpg", alt: "Alt text", orientation: "landscape" }
  ],
  featured: false
});