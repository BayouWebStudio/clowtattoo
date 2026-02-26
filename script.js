// Clow Tattoo - Interactive JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Navigation functionality
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    navToggle.addEventListener('click', function() {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Smooth scrolling for navigation links
    const scrollLinks = document.querySelectorAll('a[href^="#"]');
    scrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Navigation background on scroll
    const nav = document.getElementById('nav');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            nav.style.background = 'rgba(0, 0, 0, 0.98)';
            nav.style.borderBottomColor = 'rgba(212, 175, 55, 0.4)';
        } else {
            nav.style.background = 'rgba(0, 0, 0, 0.95)';
            nav.style.borderBottomColor = 'rgba(212, 175, 55, 0.2)';
        }
    });
    
    // Gallery items with sample geometric tattoo images
    const galleryItems = [
        {
            src: 'assets/images/geometric-1.jpg',
            category: 'geometric',
            alt: 'Tatuagem Geométrica Mandala'
        },
        {
            src: 'assets/images/geometric-2.jpg',
            category: 'geometric',
            alt: 'Padrão Geométrico Costas'
        },
        {
            src: 'assets/images/dotwork-1.jpg',
            category: 'dotwork',
            alt: 'Pontilhismo Braço'
        },
        {
            src: 'assets/images/dotwork-2.jpg',
            category: 'dotwork',
            alt: 'Dotwork Perna'
        },
        {
            src: 'assets/images/ornamental-1.jpg',
            category: 'ornamental',
            alt: 'Ornamental Vintage'
        },
        {
            src: 'assets/images/ornamental-2.jpg',
            category: 'ornamental',
            alt: 'Padrão Ornamental'
        },
        {
            src: 'assets/images/geometric-3.jpg',
            category: 'geometric',
            alt: 'Geometria Sagrada Braço'
        },
        {
            src: 'assets/images/dotwork-3.jpg',
            category: 'dotwork',
            alt: 'Pontilhismo Mandala'
        },
        {
            src: 'assets/images/geometric-4.jpg',
            category: 'geometric',
            alt: 'Triângulos Geométricos'
        },
        {
            src: 'assets/images/ornamental-3.jpg',
            category: 'ornamental',
            alt: 'Ornamento Floral'
        },
        {
            src: 'assets/images/dotwork-4.jpg',
            category: 'dotwork',
            alt: 'Dotwork Realismo'
        },
        {
            src: 'assets/images/geometric-5.jpg',
            category: 'geometric',
            alt: 'Padrão Hexagonal'
        }
    ];
    
    // Populate gallery
    const galleryGrid = document.getElementById('gallery-grid');
    
    function createGalleryItem(item) {
        return `
            <div class="gallery-item" data-category="${item.category}">
                <img src="${item.src}" alt="${item.alt}" loading="lazy" onerror="this.src='https://via.placeholder.com/400x400/212175/ffffff?text=Geometric+Tattoo'">
            </div>
        `;
    }
    
    function renderGallery(filter = 'all') {
        const filteredItems = filter === 'all' 
            ? galleryItems 
            : galleryItems.filter(item => item.category === filter);
        
        galleryGrid.innerHTML = filteredItems.map(createGalleryItem).join('');
        
        // Add click handlers for lightbox effect
        const items = galleryGrid.querySelectorAll('.gallery-item img');
        items.forEach(img => {
            img.addEventListener('click', function() {
                openLightbox(this.src, this.alt);
            });
        });
    }
    
    // Gallery filter functionality
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get filter value and render gallery
            const filter = this.getAttribute('data-filter');
            renderGallery(filter);
        });
    });
    
    // Initial gallery render
    renderGallery();
    
    // Simple lightbox functionality
    function openLightbox(src, alt) {
        // Create lightbox overlay
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox-overlay';
        lightbox.innerHTML = `
            <div class="lightbox-content">
                <button class="lightbox-close">&times;</button>
                <img src="${src}" alt="${alt}">
                <p class="lightbox-caption">${alt}</p>
            </div>
        `;
        
        // Add styles
        lightbox.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        
        const content = lightbox.querySelector('.lightbox-content');
        content.style.cssText = `
            position: relative;
            max-width: 90vw;
            max-height: 90vh;
            text-align: center;
        `;
        
        const img = lightbox.querySelector('img');
        img.style.cssText = `
            max-width: 100%;
            max-height: 80vh;
            object-fit: contain;
            border-radius: 10px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
        `;
        
        const caption = lightbox.querySelector('.lightbox-caption');
        caption.style.cssText = `
            color: var(--accent-gold);
            margin-top: 20px;
            font-size: 1.2rem;
            font-family: 'Orbitron', monospace;
        `;
        
        const closeBtn = lightbox.querySelector('.lightbox-close');
        closeBtn.style.cssText = `
            position: absolute;
            top: -50px;
            right: 0;
            background: none;
            border: none;
            color: var(--accent-gold);
            font-size: 3rem;
            cursor: pointer;
            z-index: 1;
        `;
        
        // Add to document
        document.body.appendChild(lightbox);
        
        // Trigger animation
        setTimeout(() => {
            lightbox.style.opacity = '1';
        }, 10);
        
        // Close handlers
        function closeLightbox() {
            lightbox.style.opacity = '0';
            setTimeout(() => {
                document.body.removeChild(lightbox);
            }, 300);
        }
        
        closeBtn.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
        
        // ESC key to close
        function handleKeyDown(e) {
            if (e.key === 'Escape') {
                closeLightbox();
                document.removeEventListener('keydown', handleKeyDown);
            }
        }
        document.addEventListener('keydown', handleKeyDown);
    }
    
    // Animate elements on scroll
    function animateOnScroll() {
        const elements = document.querySelectorAll('.style-card, .gallery-item, .contact-card');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    }
    
    // Initialize animation styles
    const animatedElements = document.querySelectorAll('.style-card, .gallery-item, .contact-card');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s ease';
    });
    
    // Scroll event listener
    window.addEventListener('scroll', animateOnScroll);
    // Initial check
    animateOnScroll();
    
    // Geometric background animation enhancement
    const geometricBg = document.getElementById('geometric-bg');
    let mouseX = 0;
    let mouseY = 0;
    
    document.addEventListener('mousemove', function(e) {
        mouseX = e.clientX / window.innerWidth;
        mouseY = e.clientY / window.innerHeight;
        
        const translateX = mouseX * 20 - 10;
        const translateY = mouseY * 20 - 10;
        
        geometricBg.style.transform = `translate(${translateX}px, ${translateY}px)`;
    });
    
    // Form validation for contact (if needed in future)
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    // WhatsApp button animation
    const whatsappBtn = document.querySelector('.whatsapp-btn');
    if (whatsappBtn) {
        // Add pulse effect
        setInterval(() => {
            whatsappBtn.style.animation = 'none';
            setTimeout(() => {
                whatsappBtn.style.animation = 'pulse 2s infinite';
            }, 10);
        }, 5000);
        
        // Add CSS for pulse animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes pulse {
                0% { transform: scale(1); }
                50% { transform: scale(1.05); }
                100% { transform: scale(1); }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Lazy loading images
    const images = document.querySelectorAll('img[loading="lazy"]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.classList.add('fade-in');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        imageObserver.observe(img);
    });
    
    // Add fade-in CSS
    const fadeStyle = document.createElement('style');
    fadeStyle.textContent = `
        img[loading="lazy"] {
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        img.fade-in {
            opacity: 1;
        }
    `;
    document.head.appendChild(fadeStyle);
    
    console.log('🔷 Clow Tattoo website initialized - Geometrias além da ótica!');
});