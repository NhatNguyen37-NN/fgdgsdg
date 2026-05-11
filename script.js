// Dynamic Project Generation and Image Management System

// Global variables for lightbox
let currentGallery = [];
let currentImageIndex = 0;

// Initialize projects when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeProjects();
    initializeLightbox();
    initializeLazyLoading();
    initializeScrollReveal();
});

// Initialize all project sections
function initializeProjects() {
    // Map category IDs to category names for filtering
    const categoryMappings = {
        'featured-projects': 'featured',
        'experimental-posters': 'experimental',
        'editorial-designs': 'editorial',
        'event-campaigns': 'event',
        'personal-explorations': 'personal'
    };

    Object.keys(categoryMappings).forEach(sectionId => {
        const container = document.getElementById(`${sectionId}-grid`) ||
                         document.getElementById(`${sectionId}-masonry`) ||
                         document.getElementById(`${sectionId}-editorial`);

        if (container) {
            const categoryName = categoryMappings[sectionId];
            if (sectionId === 'featured-projects') {
                // For featured projects, get only featured items
                renderProjects(getFeaturedProjects(), container, sectionId);
            } else {
                // For other sections, filter by category
                renderProjects(getProjectsByCategory(categoryName), container, sectionId);
            }
        }
    });
}

// Render projects for a specific category
function renderProjects(projectsList, container, sectionId) {
    container.innerHTML = '';

    projectsList.forEach((project, index) => {
        const projectCard = createProjectCard(project, sectionId, index);
        container.appendChild(projectCard);
    });
}

// Create a project card element
function createProjectCard(project, sectionId, index) {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.dataset.projectId = project.id;
    card.dataset.section = sectionId;
    card.dataset.index = index;

    // Set aspect ratio based on project orientation
    const aspectRatio = project.orientation === 'portrait' ? '3/4' :
                       project.orientation === 'square' ? '1/1' : '4/3';
    card.style.setProperty('--aspect-ratio', aspectRatio);

    card.innerHTML = `
        <div class="project-image">
            <img data-src="${project.cover}"
                 alt="${project.title}"
                 data-loaded="false"
                 loading="lazy"
                 onerror="handleImageError(this)">
            <div class="project-overlay">
                <div class="project-info">
                    <span class="project-category">${project.category}</span>
                    <h3 class="project-title">${project.title}</h3>
                    <p class="project-desc">${project.description}</p>
                    <span class="project-year">${project.year}</span>
                </div>
            </div>
        </div>
    `;

    // Add click event for lightbox
    card.addEventListener('click', () => openLightbox(project, sectionId));

    // Add mouse follow effect
    addMouseFollowEffect(card);

    return card;
}
                       (project.gallery[0].orientation === 'portrait' ? '3/4' :
                        project.gallery[0].orientation === 'square' ? '1/1' : '4/3') : '4/3';
    card.style.setProperty('--aspect-ratio', aspectRatio);

    card.innerHTML = `
        <div class="project-image">
            <img data-src="${project.coverImage}"
                 alt="${project.title}"
                 data-loaded="false"
                 loading="lazy">
            <div class="project-overlay">
                <div class="project-info">
                    <span class="project-category">${project.category}</span>
                    <h3 class="project-title">${project.title}</h3>
                    <p class="project-desc">${project.description}</p>
                    <span class="project-year">${project.year}</span>
                </div>
            </div>
        </div>
    `;

    // Add click event for lightbox
    card.addEventListener('click', () => openLightbox(project, category));

    // Add mouse follow effect
    addMouseFollowEffect(card);

    return card;
}

// Mouse follow effect for project cards
function addMouseFollowEffect(card) {
    const image = card.querySelector('.project-image img');

    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;

        const moveX = (x - 0.5) * 20;
        const moveY = (y - 0.5) * 20;

        image.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.1)`;
    });

    card.addEventListener('mouseleave', () => {
        image.style.transform = 'scale(1.1)';
    });
}

// Lightbox functionality
function initializeLightbox() {
    const lightbox = document.getElementById('lightbox');
    const overlay = document.getElementById('lightbox-overlay');
    const closeBtn = document.getElementById('lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');

    // Close lightbox events
    [overlay, closeBtn].forEach(el => {
        el.addEventListener('click', closeLightbox);
    });

    // Navigation events
    prevBtn.addEventListener('click', showPrevImage);
    nextBtn.addEventListener('click', showNextImage);

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;

        switch(e.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowLeft':
                showPrevImage();
                break;
            case 'ArrowRight':
                showNextImage();
                break;
        }
    });
}

function openLightbox(project, sectionId) {
    // Create gallery from project images
    currentGallery = [];

    // Add cover image first
    currentGallery.push({
        src: project.cover,
        alt: project.title,
        caption: `${project.title} - Cover`
    });

    // Add gallery images
    if (project.gallery && project.gallery.length > 0) {
        project.gallery.forEach((imageSrc, index) => {
            currentGallery.push({
                src: imageSrc,
                alt: `${project.title} - Image ${index + 1}`,
                caption: `${project.title} - Gallery ${index + 1}`
            });
        });
    }

    currentImageIndex = 0;
    updateLightboxImage();
    document.getElementById('lightbox').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    document.getElementById('lightbox').classList.remove('active');
    document.body.style.overflow = '';
}

function showPrevImage() {
    currentImageIndex = (currentImageIndex - 1 + currentGallery.length) % currentGallery.length;
    updateLightboxImage();
}

function showNextImage() {
    currentImageIndex = (currentImageIndex + 1) % currentGallery.length;
    updateLightboxImage();
}

function updateLightboxImage() {
    const image = currentGallery[currentImageIndex];
    const lightboxImg = document.getElementById('lightbox-image');
    const title = document.getElementById('lightbox-title');
    const caption = document.getElementById('lightbox-caption');

    lightboxImg.src = image.src;
    lightboxImg.alt = image.alt;
    title.textContent = image.alt;
    caption.textContent = image.caption || '';

    // Update navigation buttons visibility
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');

    prevBtn.style.display = currentGallery.length > 1 ? 'flex' : 'none';
    nextBtn.style.display = currentGallery.length > 1 ? 'flex' : 'none';
}

// Lazy loading with blur effect
function initializeLazyLoading() {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                const src = img.dataset.src;

                if (src) {
                    // Create a temporary image for smooth loading
                    const tempImg = new Image();
                    tempImg.onload = () => {
                        img.src = src;
                        img.dataset.loaded = 'true';
                        img.style.opacity = '1';
                    };
                    tempImg.src = src;

                    imageObserver.unobserve(img);
                }
            }
        });
    }, {
        rootMargin: '50px'
    });

    // Observe all lazy images
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Scroll reveal animation
function initializeScrollReveal() {
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // Observe all project cards
    document.querySelectorAll('.project-card').forEach(card => {
        revealObserver.observe(card);
    });
}

// Progressive enhancement: Add loading states
function addLoadingStates() {
    const images = document.querySelectorAll('.project-image img');

    images.forEach(img => {
        img.addEventListener('load', function() {
            this.dataset.loaded = 'true';
        });

        img.addEventListener('error', function() {
            // Fallback for broken images
            this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjMTExIi8+Cjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iMC4zNWVtIiBmaWxsPSIjY2NjIiBmb250LXNpemU9IjE0Ij5JbWFnZSBOb3QgRm91bmQ8L3RleHQ+Cjwvc3ZnPg==';
        });
    });
}

// Utility function to add new projects dynamically
function addProject(category, projectData) {
    if (addProject && typeof addProject === 'function') {
        return addProject(projectData);
    }
    console.error('addProject function not available');
    return false;
}

// Utility function to update existing project
function updateProject(projectId, newData) {
    const projectIndex = projects.findIndex(p => p.id === projectId);
    if (projectIndex !== -1) {
        projects[projectIndex] = { ...projects[projectIndex], ...newData };
        // Re-initialize projects to reflect changes
        initializeProjects();
        return true;
    }
    return false;
}

// Handle image loading errors
function handleImageError(img) {
    // Create a placeholder SVG for missing images
    const placeholderSvg = `data:image/svg+xml;base64,${btoa(`
        <svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
            <rect width="100%" height="100%" fill="#111"/>
            <text x="50%" y="40%" font-family="Arial" font-size="16" fill="#666" text-anchor="middle">Image Not Found</text>
            <text x="50%" y="60%" font-family="Arial" font-size="12" fill="#999" text-anchor="middle">Check file path</text>
        </svg>
    `)}`;
    img.src = placeholderSvg;
    img.alt = 'Image not found';
}

// Export utility functions for external use
window.PortfolioUtils = {
    addProject,
    updateProject,
    getProjectsByCategory: (category) => getProjectsByCategory(category),
    getAllProjects: () => getAllProjects(),
    getProjectById: (id) => getProjectById(id)
};