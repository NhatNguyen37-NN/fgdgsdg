// Dynamic Project Generation and Image Management System

// Global variables for lightbox
let currentGallery = [];
let currentImageIndex = 0;

// Initialize projects when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeProjects();
    initializeLightbox();
    initializeProjectModal();
    initializeToolCards();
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
    card.dataset.projectId = project.id;
    card.dataset.section = sectionId;
    card.dataset.index = index;

    const orientation = project.orientation || 'landscape';
    card.className = `project-card project-card--${orientation}`;

    const accentImage = project.gallery && project.gallery.length > 1 ? project.gallery[1] : project.cover;
    const layout = determineProjectCardLayout(project, index, sectionId);
    card.style.setProperty('--span', layout.span);
    card.style.setProperty('--row-span', layout.rowSpan);

    card.innerHTML = `
        <div class="project-card-inner">
            <div class="project-card-hero">
                <img data-src="${project.cover}"
                     alt="${project.title}"
                     data-loaded="false"
                     loading="lazy"
                     onerror="handleImageError(this)">
            </div>
            <div class="project-card-accent">
                <img data-src="${accentImage}"
                     alt="${project.title} accent"
                     data-loaded="false"
                     loading="lazy"
                     onerror="handleImageError(this)">
            </div>
            <div class="project-card-meta">
                <span class="project-card-category">${project.category}</span>
                <h3 class="project-card-title">${project.title}</h3>
                <p class="project-card-desc">${project.description}</p>
                <span class="project-year">${project.year}</span>
            </div>
        </div>
    `;

    card.addEventListener('click', () => openProjectModal(project.id));
    addMouseFollowEffect(card);

    return card;
}

function determineProjectCardLayout(project, index, sectionId) {
    const base = project.orientation || 'landscape';
    let span = base === 'portrait' ? 4 : base === 'square' ? 5 : 6;
    let rowSpan = base === 'portrait' ? 3 : 2;

    if (project.featured || sectionId === 'featured-projects') {
        span = 12;
        rowSpan = 2;
    }

    const pattern = index % 5;
    if (pattern === 1) {
        span = Math.min(12, span + 2);
    } else if (pattern === 2) {
        span = Math.max(3, span - 1);
    } else if (pattern === 3 && base === 'portrait') {
        rowSpan = 4;
    }

    if (sectionId === 'personal-explorations' && base === 'portrait') {
        span = 4;
        rowSpan = 3;
    }

    return { span, rowSpan };
}

// Mouse follow effect for project cards
function addMouseFollowEffect(card) {
    const image = card.querySelector('.project-card-hero img');
    if (!image) return;

    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;

        const moveX = (x - 0.5) * 16;
        const moveY = (y - 0.5) * 16;

        image.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.08)`;
    });

    card.addEventListener('mouseleave', () => {
        image.style.transform = 'scale(1.08)';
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

function initializeProjectModal() {
    const modal = document.getElementById('project-modal');
    const overlay = document.getElementById('project-modal-overlay');
    const closeBtn = document.getElementById('project-modal-close');
    const prevBtn = document.getElementById('project-modal-prev');
    const nextBtn = document.getElementById('project-modal-next');

    if (!modal) return;

    [overlay, closeBtn].forEach(el => {
        if (el) el.addEventListener('click', closeProjectModal);
    });

    if (prevBtn) prevBtn.addEventListener('click', showPrevProject);
    if (nextBtn) nextBtn.addEventListener('click', showNextProject);

    document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('active')) return;

        switch (e.key) {
            case 'Escape':
                closeProjectModal();
                break;
            case 'ArrowLeft':
                showPrevProject();
                break;
            case 'ArrowRight':
                showNextProject();
                break;
        }
    });
}

let currentProjectIndex = 0;
let revealObserver;

function openProjectModal(projectId) {
    const index = projects.findIndex(item => item.id === projectId);
    if (index === -1) return;

    currentProjectIndex = index;
    renderProjectModal(projects[currentProjectIndex]);

    const modal = document.getElementById('project-modal');
    modal.classList.add('active');
    document.body.classList.add('modal-open');
}

function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    modal.classList.remove('active');
    document.body.classList.remove('modal-open');
}

function showPrevProject() {
    currentProjectIndex = (currentProjectIndex - 1 + projects.length) % projects.length;
    renderProjectModal(projects[currentProjectIndex]);
}

function showNextProject() {
    currentProjectIndex = (currentProjectIndex + 1) % projects.length;
    renderProjectModal(projects[currentProjectIndex]);
}

function renderProjectModal(project) {
    const cover = document.getElementById('project-modal-cover');
    const title = document.getElementById('project-modal-title');
    const category = document.getElementById('project-modal-category');
    const description = document.getElementById('project-modal-description');
    const year = document.getElementById('project-modal-year');
    const galleryContainer = document.getElementById('project-modal-gallery');

    if (!cover || !title || !category || !description || !year || !galleryContainer) return;

    cover.src = project.cover;
    cover.alt = project.title;
    cover.onclick = () => openLightbox(project, 0);

    title.textContent = project.title;
    category.textContent = project.category;
    description.textContent = project.description;
    year.textContent = project.year || '2024';

    galleryContainer.innerHTML = project.gallery.map((src, index) => {
        const layoutClass = getModalGalleryLayoutClass(index);
        return `
            <div class="project-modal-gallery-item project-modal-gallery-item--${layoutClass} reveal-on-scroll">
                <button type="button" class="gallery-thumb" data-index="${index + 1}">
                    <img src="${src}" alt="${project.title} image ${index + 1}">
                </button>
            </div>
        `;
    }).join('');

    galleryContainer.querySelectorAll('.gallery-thumb').forEach(button => {
        button.addEventListener('click', () => {
            const startIndex = Number(button.dataset.index) || 0;
            openLightbox(project, startIndex);
        });
    });

    if (revealObserver) {
        galleryContainer.querySelectorAll('.reveal-on-scroll').forEach(el => revealObserver.observe(el));
    }
}

function getModalGalleryLayoutClass(index) {
    const pattern = index % 5;
    switch (pattern) {
        case 0:
            return 'large';
        case 1:
            return 'tall';
        case 2:
            return 'wide';
        case 3:
            return 'medium';
        default:
            return 'classic';
    }
}

function initializeToolCards() {
    document.querySelectorAll('.tool-card').forEach(card => {
        card.addEventListener('mousemove', (event) => {
            const rect = card.getBoundingClientRect();
            const x = ((event.clientX - rect.left) / rect.width - 0.5) * 16;
            const y = ((event.clientY - rect.top) / rect.height - 0.5) * 16;
            card.style.setProperty('--tx', `${x}px`);
            card.style.setProperty('--ty', `${y}px`);
        });

        card.addEventListener('mouseleave', () => {
            card.style.setProperty('--tx', '0px');
            card.style.setProperty('--ty', '0px');
        });
    });
}

function initializeScrollReveal() {
    revealObserver = new IntersectionObserver((entries) => {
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

    document.querySelectorAll('.reveal-on-scroll, .project-card').forEach(card => {
        revealObserver.observe(card);
    });
}

function openLightbox(project, startIndex = 0) {
    currentGallery = [];

    currentGallery.push({
        src: project.cover,
        alt: `${project.title} - Cover`,
        caption: `${project.title} - Cover`
    });

    if (project.gallery && project.gallery.length > 0) {
        project.gallery.forEach((imageSrc, index) => {
            currentGallery.push({
                src: imageSrc,
                alt: `${project.title} - Image ${index + 1}`,
                caption: `${project.title} - Gallery ${index + 1}`
            });
        });
    }

    currentImageIndex = startIndex;
    updateLightboxImage();
    document.getElementById('lightbox').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    document.getElementById('lightbox').classList.remove('active');
    const projectModal = document.getElementById('project-modal');
    if (projectModal && projectModal.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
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
    const images = document.querySelectorAll('.project-card-hero img, .project-card-accent img');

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