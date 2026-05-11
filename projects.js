// Portfolio Projects Data
// All images are loaded from the /assets/projects/ folder structure
// To add new projects: create a folder in /assets/projects/ and add this data

const projects = [
  // Featured Projects
  {
    id: "luxury-brand",
    title: "Luxury Brand Identity",
    category: "Branding",
    folder: "luxury-brand",
    description: "Complete visual identity for a high-end fashion label, featuring elegant typography and sophisticated color palettes.",
    year: "2024",
    cover: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=600&fit=crop"
    ],
    featured: true,
    orientation: "landscape"
  },
  {
    id: "magazine",
    title: "Magazine Layout",
    category: "Editorial",
    folder: "magazine",
    description: "Art direction for contemporary lifestyle publication with innovative grid systems and visual storytelling.",
    year: "2024",
    cover: "https://images.unsplash.com/photo-1542744094-3a31f272c490?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1542744094-3a31f272c490?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=600&fit=crop"
    ],
    featured: true,
    orientation: "portrait"
  },

  // Experimental Posters
  {
    id: "ocean",
    title: "Ocean Poster",
    category: "Experimental",
    folder: "ocean",
    description: "Minimalist poster design exploring ocean themes with abstract forms and deep blue palettes.",
    year: "2024",
    cover: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=600&h=800&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&h=600&fit=crop"
    ],
    featured: false,
    orientation: "portrait"
  },
  {
    id: "abstract-poster",
    title: "Abstract Series",
    category: "Experimental",
    folder: "abstract-poster",
    description: "Experimental poster designs exploring abstract forms and bold color combinations.",
    year: "2024",
    cover: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600&h=800&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1578321272176-b7bbc0679853?w=600&h=600&fit=crop"
    ],
    featured: false,
    orientation: "portrait"
  },
  {
    id: "typography-experiment",
    title: "Typography Experiment",
    category: "Experimental",
    folder: "typography-experiment",
    description: "Pushing the boundaries of letterforms and typographic expression through experimental design.",
    year: "2024",
    cover: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=600&h=800&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop"
    ],
    featured: false,
    orientation: "portrait"
  },

  // Editorial Designs
  {
    id: "book-cover",
    title: "Book Cover Design",
    category: "Editorial",
    folder: "book-cover",
    description: "Literary design for contemporary fiction with elegant typography and atmospheric imagery.",
    year: "2024",
    cover: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=600&fit=crop",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=600&fit=crop"
    ],
    featured: false,
    orientation: "portrait"
  },
  {
    id: "annual-report",
    title: "Annual Report Design",
    category: "Editorial",
    folder: "annual-report",
    description: "Comprehensive annual report with data visualization and narrative design.",
    year: "2024",
    cover: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&h=600&fit=crop"
    ],
    featured: false,
    orientation: "landscape"
  },
  {
    id: "magazine-spread",
    title: "Magazine Spread",
    category: "Editorial",
    folder: "magazine-spread",
    description: "Artistic magazine layout exploring visual storytelling and editorial design principles.",
    year: "2024",
    cover: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1542744094-3a31f272c490?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop"
    ],
    featured: false,
    orientation: "landscape"
  },

  // Event / Campaign Works
  {
    id: "cultural-festival",
    title: "Cultural Festival Campaign",
    category: "Event",
    folder: "cultural-festival",
    description: "Complete visual campaign for international cultural festival including posters, banners, and digital assets.",
    year: "2024",
    cover: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=600&fit=crop"
    ],
    featured: false,
    orientation: "landscape"
  },
  {
    id: "product-launch",
    title: "Product Launch Campaign",
    category: "Event",
    folder: "product-launch",
    description: "Dynamic campaign materials for tech product launch with motion graphics integration.",
    year: "2024",
    cover: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=600&fit=crop"
    ],
    featured: false,
    orientation: "landscape"
  },
  {
    id: "exhibition-identity",
    title: "Exhibition Identity",
    category: "Event",
    folder: "exhibition-identity",
    description: "Complete visual identity for contemporary art exhibition with immersive design elements.",
    year: "2024",
    cover: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1578321272176-b7bbc0679853?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&h=600&fit=crop"
    ],
    featured: false,
    orientation: "landscape"
  },

  // Personal Visual Explorations
  {
    id: "urban-landscapes",
    title: "Urban Landscapes",
    category: "Personal",
    folder: "urban-landscapes",
    description: "Personal photographic exploration of cityscapes and architectural forms through a creative lens.",
    year: "2024",
    cover: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=600&h=800&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1558655146-d09347e92766?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&h=600&fit=crop"
    ],
    featured: false,
    orientation: "portrait"
  },
  {
    id: "nature-studies",
    title: "Nature Studies",
    category: "Personal",
    folder: "nature-studies",
    description: "Intimate studies of natural forms and organic patterns through minimalist photography.",
    year: "2024",
    cover: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&h=800&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800&h=600&fit=crop"
    ],
    featured: false,
    orientation: "portrait"
  },
  {
    id: "portrait-series",
    title: "Portrait Series",
    category: "Personal",
    folder: "portrait-series",
    description: "Exploration of human expression and emotion through contemporary portraiture.",
    year: "2024",
    cover: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop",
      "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&h=600&fit=crop"
    ],
    featured: false,
    orientation: "portrait"
  },
  {
    id: "architectural-studies",
    title: "Architectural Studies",
    category: "Personal",
    folder: "architectural-studies",
    description: "Geometric explorations of modern architecture and urban form through minimalist composition.",
    year: "2024",
    cover: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=600&fit=crop"
    ],
    featured: false,
    orientation: "landscape"
  },
  {
    id: "sample-project",
    title: "Sample Project",
    category: "Personal",
    folder: "sample-project",
    description: "This is a sample project to demonstrate the asset system. Replace with your own work.",
    year: "2024",
    cover: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1578321272176-b7bbc0679853?w=800&h=600&fit=crop"
    ],
    featured: false,
    orientation: "landscape"
  }
];

module.exports = { projects };

// Utility functions for project management
function getFeaturedProjects() {
  return projects.filter(project => project.featured);
}

function getProjectsByCategory(category) {
  return projects.filter(project => project.category.toLowerCase() === category.toLowerCase());
}

function getAllProjects() {
  return projects;
}

function getProjectById(id) {
  return projects.find(project => project.id === id);
}

// Make functions globally available for script.js (only in browser environment)
if (typeof window !== 'undefined') {
  window.getFeaturedProjects = getFeaturedProjects;
  window.getProjectsByCategory = getProjectsByCategory;
  window.getAllProjects = getAllProjects;
  window.getProjectById = getProjectById;
}

if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
  module.exports = { projects };
}