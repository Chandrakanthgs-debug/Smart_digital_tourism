// Gallery and Media Section Component
document.addEventListener('DOMContentLoaded', () => {
    const gallerySection = document.getElementById('gallery-section');
    if (!gallerySection) return;

    // Create gallery styles
    const galleryStyle = document.createElement('style');
    galleryStyle.textContent = `
        .gallery-container {
            padding: 2rem;
            max-width: 1200px;
            margin: 0 auto;
        }
        
        .gallery-header {
            text-align: center;
            margin-bottom: 2rem;
        }
        
        .gallery-header h2 {
            font-size: 2.5rem;
            color: #2c3e50;
            margin-bottom: 0.5rem;
        }
        
        .gallery-header p {
            color: #7f8c8d;
            font-size: 1.1rem;
        }
        
        .gallery-filters {
            display: flex;
            justify-content: center;
            margin-bottom: 2rem;
            flex-wrap: wrap;
            gap: 0.5rem;
        }
        
        .filter-btn {
            background: #f8f9fa;
            border: none;
            padding: 0.5rem 1.5rem;
            border-radius: 25px;
            cursor: pointer;
            font-weight: 500;
            transition: all 0.3s ease;
        }
        
        .filter-btn:hover {
            background: #e9ecef;
        }
        
        .filter-btn.active {
            background: #3498db;
            color: white;
        }
        
        .gallery-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
            gap: 1.5rem;
            margin-bottom: 2rem;
        }
        
        .gallery-item {
            position: relative;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            cursor: pointer;
            height: 250px;
            transition: transform 0.3s ease;
        }
        
        .gallery-item:hover {
            transform: translateY(-5px);
        }
        
        .gallery-item img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
        
        .gallery-item-overlay {
            position: absolute;
            bottom: 0;
            left: 0;
            right: 0;
            background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
            padding: 1rem;
            color: white;
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        
        .gallery-item:hover .gallery-item-overlay {
            opacity: 1;
        }
        
        .gallery-item-title {
            font-weight: 600;
            margin-bottom: 0.25rem;
        }
        
        .gallery-item-location {
            font-size: 0.9rem;
            display: flex;
            align-items: center;
        }
        
        .gallery-item-location i {
            margin-right: 0.25rem;
            font-size: 0.8rem;
        }
        
        .gallery-modal {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0,0,0,0.9);
            z-index: 1000;
            align-items: center;
            justify-content: center;
        }
        
        .gallery-modal.active {
            display: flex;
        }
        
        .modal-content {
            position: relative;
            max-width: 80%;
            max-height: 80%;
        }
        
        .modal-image {
            max-width: 100%;
            max-height: 80vh;
            border-radius: 4px;
        }
        
        .modal-close {
            position: absolute;
            top: -40px;
            right: 0;
            color: white;
            font-size: 2rem;
            cursor: pointer;
        }
        
        .modal-nav {
            position: absolute;
            top: 50%;
            width: 100%;
            display: flex;
            justify-content: space-between;
            transform: translateY(-50%);
        }
        
        .modal-nav-btn {
            background: rgba(255,255,255,0.2);
            color: white;
            border: none;
            border-radius: 50%;
            width: 40px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: background 0.3s ease;
        }
        
        .modal-nav-btn:hover {
            background: rgba(255,255,255,0.4);
        }
        
        .modal-caption {
            position: absolute;
            bottom: -40px;
            left: 0;
            right: 0;
            color: white;
            text-align: center;
        }
        
        .load-more {
            display: block;
            margin: 0 auto;
            padding: 0.75rem 2rem;
            background: #3498db;
            color: white;
            border: none;
            border-radius: 4px;
            font-weight: 500;
            cursor: pointer;
            transition: background 0.3s ease;
        }
        
        .load-more:hover {
            background: #2980b9;
        }
        
        @media (max-width: 768px) {
            .gallery-grid {
                grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
            }
            
            .modal-content {
                max-width: 95%;
            }
        }
    `;
    document.head.appendChild(galleryStyle);

    // Create gallery HTML structure
    gallerySection.innerHTML = `
        <div class="gallery-container">
            <div class="gallery-header">
                <h2>Destination Gallery</h2>
                <p>Explore stunning photos from our top destinations around the world</p>
            </div>
            
            <div class="gallery-filters">
                <button class="filter-btn active" data-filter="all">All</button>
                <button class="filter-btn" data-filter="beaches">Beaches</button>
                <button class="filter-btn" data-filter="mountains">Mountains</button>
                <button class="filter-btn" data-filter="cities">Cities</button>
                <button class="filter-btn" data-filter="landmarks">Landmarks</button>
                <button class="filter-btn" data-filter="culture">Culture</button>
            </div>
            
            <div class="gallery-grid" id="gallery-grid"></div>
            
            <button class="load-more" id="load-more">Load More</button>
        </div>
        
        <div class="gallery-modal" id="gallery-modal">
            <div class="modal-content">
                <span class="modal-close" id="modal-close">&times;</span>
                <img src="" alt="Gallery image" class="modal-image" id="modal-image">
                <div class="modal-nav">
                    <button class="modal-nav-btn" id="prev-btn">
                        <i class="fas fa-chevron-left"></i>
                    </button>
                    <button class="modal-nav-btn" id="next-btn">
                        <i class="fas fa-chevron-right"></i>
                    </button>
                </div>
                <div class="modal-caption" id="modal-caption"></div>
            </div>
        </div>
    `;

    // Sample gallery data
    const galleryItems = [
        {
            id: 1,
            title: 'Eiffel Tower at Sunset',
            location: 'Paris, France',
            category: 'landmarks',
            image: createSVGPlaceholder('#FF9800', 'landmark'),
            description: 'The iconic Eiffel Tower glowing during a beautiful Parisian sunset'
        },
        {
            id: 2,
            title: 'Santorini White Houses',
            location: 'Santorini, Greece',
            category: 'cities',
            image: createSVGPlaceholder('#2196F3', 'city'),
            description: 'Classic white and blue architecture overlooking the Aegean Sea'
        },
        {
            id: 3,
            title: 'Bali Rice Terraces',
            location: 'Bali, Indonesia',
            category: 'culture',
            image: createSVGPlaceholder('#4CAF50', 'culture'),
            description: 'Lush green rice terraces showcasing traditional Balinese farming'
        },
        {
            id: 4,
            title: 'Maldives Crystal Waters',
            location: 'Maldives',
            category: 'beaches',
            image: createSVGPlaceholder('#03A9F4', 'beach'),
            description: 'Crystal clear turquoise waters and white sand beaches'
        },
        {
            id: 5,
            title: 'Swiss Alps Panorama',
            location: 'Switzerland',
            category: 'mountains',
            image: createSVGPlaceholder('#607D8B', 'mountain'),
            description: 'Breathtaking view of snow-capped Swiss Alps mountains'
        },
        {
            id: 6,
            title: 'Tokyo Skyline at Night',
            location: 'Tokyo, Japan',
            category: 'cities',
            image: createSVGPlaceholder('#9C27B0', 'city'),
            description: 'Vibrant Tokyo skyline illuminated with colorful lights at night'
        },
        {
            id: 7,
            title: 'Great Wall of China',
            location: 'Beijing, China',
            category: 'landmarks',
            image: createSVGPlaceholder('#795548', 'landmark'),
            description: 'Historic Great Wall of China stretching across mountain ridges'
        },
        {
            id: 8,
            title: 'Machu Picchu',
            location: 'Peru',
            category: 'landmarks',
            image: createSVGPlaceholder('#8BC34A', 'landmark'),
            description: 'Ancient Incan citadel set against a dramatic mountain backdrop'
        },
        {
            id: 9,
            title: 'Phi Phi Islands',
            location: 'Thailand',
            category: 'beaches',
            image: createSVGPlaceholder('#00BCD4', 'beach'),
            description: 'Stunning limestone cliffs rising from turquoise waters'
        }
    ];

    // Function to create SVG placeholder images
    function createSVGPlaceholder(color, icon) {
        const icons = {
            beach: '<path d="M8,16 L24,16 L16,8 Z" fill="white"/>',
            mountain: '<path d="M6,20 L26,20 L16,6 Z" fill="white"/>',
            city: '<rect x="10" y="8" width="4" height="12" fill="white"/><rect x="18" y="4" width="4" height="16" fill="white"/>',
            landmark: '<path d="M16,4 L8,20 L24,20 Z" fill="white"/>',
            culture: '<circle cx="16" cy="12" r="8" fill="white"/>'
        };
        
        return `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="300" height="200" style="background-color:${color};">${icons[icon] || ''}</svg>`;
    }

    // Render gallery items
    const galleryGrid = document.getElementById('gallery-grid');
    let currentFilter = 'all';
    let visibleItems = 6; // Initial number of visible items

    function renderGalleryItems() {
        galleryGrid.innerHTML = '';
        
        const filteredItems = currentFilter === 'all' 
            ? galleryItems 
            : galleryItems.filter(item => item.category === currentFilter);
        
        const itemsToShow = filteredItems.slice(0, visibleItems);
        
        itemsToShow.forEach(item => {
            const galleryItem = document.createElement('div');
            galleryItem.className = 'gallery-item';
            galleryItem.dataset.id = item.id;
            
            galleryItem.innerHTML = `
                <img src="${item.image}" alt="${item.title}">
                <div class="gallery-item-overlay">
                    <div class="gallery-item-title">${item.title}</div>
                    <div class="gallery-item-location">
                        <i class="fas fa-map-marker-alt"></i> ${item.location}
                    </div>
                </div>
            `;
            
            galleryGrid.appendChild(galleryItem);
        });
        
        // Show/hide load more button
        const loadMoreBtn = document.getElementById('load-more');
        if (filteredItems.length <= visibleItems) {
            loadMoreBtn.style.display = 'none';
        } else {
            loadMoreBtn.style.display = 'block';
        }
    }

    // Initialize gallery
    renderGalleryItems();

    // Filter functionality
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Update filter and re-render
            currentFilter = btn.dataset.filter;
            visibleItems = 6; // Reset visible items count
            renderGalleryItems();
        });
    });

    // Load more functionality
    const loadMoreBtn = document.getElementById('load-more');
    loadMoreBtn.addEventListener('click', () => {
        visibleItems += 3;
        renderGalleryItems();
    });

    // Modal functionality
    const modal = document.getElementById('gallery-modal');
    const modalImage = document.getElementById('modal-image');
    const modalCaption = document.getElementById('modal-caption');
    const modalClose = document.getElementById('modal-close');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    
    let currentImageIndex = 0;
    let currentImages = [];

    // Open modal when clicking on gallery item
    galleryGrid.addEventListener('click', (e) => {
        const galleryItem = e.target.closest('.gallery-item');
        if (!galleryItem) return;
        
        const itemId = parseInt(galleryItem.dataset.id);
        
        // Get current filtered images
        currentImages = currentFilter === 'all' 
            ? galleryItems 
            : galleryItems.filter(item => item.category === currentFilter);
        
        currentImageIndex = currentImages.findIndex(item => item.id === itemId);
        
        if (currentImageIndex !== -1) {
            updateModalContent();
            modal.classList.add('active');
        }
    });

    // Update modal content
    function updateModalContent() {
        const currentItem = currentImages[currentImageIndex];
        modalImage.src = currentItem.image;
        modalCaption.textContent = `${currentItem.title} - ${currentItem.description}`;
    }

    // Close modal
    modalClose.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    // Navigate through images
    prevBtn.addEventListener('click', () => {
        currentImageIndex = (currentImageIndex - 1 + currentImages.length) % currentImages.length;
        updateModalContent();
    });
    
    nextBtn.addEventListener('click', () => {
        currentImageIndex = (currentImageIndex + 1) % currentImages.length;
        updateModalContent();
    });

    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('active')) return;
        
        if (e.key === 'Escape') {
            modal.classList.remove('active');
        } else if (e.key === 'ArrowLeft') {
            prevBtn.click();
        } else if (e.key === 'ArrowRight') {
            nextBtn.click();
        }
    });
});