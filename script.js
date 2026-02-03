// ===================================
// CONFIGURATION
// Edit these values to customize behavior
// ===================================
const CONFIG = {
    // Scroll reveal animation threshold
    scrollRevealThreshold: 0.1,
    scrollRevealRootMargin: '0px 0px -100px 0px',
    
    // Progress bar animation threshold
    progressBarThreshold: 0.5,
    
    // Smooth scroll behavior
    smoothScrollBehavior: 'smooth',
    smoothScrollBlock: 'start'
};

// ===================================
// SMOOTH SCROLL NAVIGATION
// ===================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                target.scrollIntoView({
                    behavior: CONFIG.smoothScrollBehavior,
                    block: CONFIG.smoothScrollBlock
                });
            }
        });
    });
}

// ===================================
// SCROLL REVEAL ANIMATIONS
// Reveals elements when they enter viewport
// ===================================
function initScrollReveal() {
    const observerOptions = {
        threshold: CONFIG.scrollRevealThreshold,
        rootMargin: CONFIG.scrollRevealRootMargin
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, observerOptions);

    // Observe all elements with scroll-reveal class
    document.querySelectorAll('.scroll-reveal').forEach(el => {
        observer.observe(el);
    });
}

// ===================================
// PROGRESS BAR ANIMATIONS
// Animates progress bars when they come into view
// ===================================
function initProgressBars() {
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressFills = entry.target.querySelectorAll('.progress-fill');
                
                progressFills.forEach(fill => {
                    const targetWidth = fill.getAttribute('data-width');
                    
                    if (targetWidth) {
                        // Reset to 0
                        fill.style.width = '0%';
                        
                        // Animate to target width
                        setTimeout(() => {
                            fill.style.width = targetWidth + '%';
                        }, 100);
                    }
                });
            }
        });
    }, { threshold: CONFIG.progressBarThreshold });

    // Observe all cards with progress bars
    document.querySelectorAll('.stat-card, .project-card').forEach(card => {
        if (card.querySelector('.progress-fill')) {
            progressObserver.observe(card);
        }
    });
}

// ===================================
// IMAGE MODAL PREVIEW
// Opens modal when clicking on certificates/achievements
// ===================================
function openModal(itemId) {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    const caption = document.getElementById('modalCaption');
    
    // Find the clicked item
    const item = document.querySelector(`[onclick="openModal('${itemId}')"]`);
    if (!item) return;
    
    // Get the image source
    const img = item.querySelector('img');
    if (!img || !img.src || img.src.endsWith('/')) {
        alert('No image available for preview');
        return;
    }
    
    // Get the title
    const title = item.querySelector('.achievement-title, .certificate-title');
    const subtitle = item.querySelector('.achievement-subtitle, .certificate-subtitle');
    
    // Show modal
    modal.style.display = 'block';
    modalImg.src = img.src;
    caption.textContent = title ? `${title.textContent}${subtitle ? ' - ' + subtitle.textContent : ''}` : '';
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('imageModal');
    modal.style.display = 'none';
    
    // Restore body scroll
    document.body.style.overflow = 'auto';
}

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});

// ===================================
// CONTACT FORM HANDLING
// Handles form submission with Web3Forms
// ===================================
function initContactForm() {
    const form = document.getElementById('contactForm');
    
    if (!form) return;
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        // Show loading state
        submitBtn.innerHTML = '<span>Sending...</span>';
        submitBtn.disabled = true;
        
        // Get form data
        const formData = new FormData(this);
        
        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData
            });
            
            const data = await response.json();
            
            if (data.success) {
                // Show success message
                showFormSuccess(this);
            } else {
                // Show error
                alert('Error: ' + (data.message || 'Failed to send message. Please try again.'));
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }
        } catch (error) {
            console.error('Form submission error:', error);
            alert('Network error. Please check your internet connection and try again.');
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });
}

function showFormSuccess(form) {
    // Create success message
    const successMessage = document.createElement('div');
    successMessage.className = 'contact-form-container';
    successMessage.innerHTML = `
        <div style="text-align: center;">
            <div style="font-size: 4rem; color: var(--neon-cyan); margin-bottom: 1rem;">✓</div>
            <h3 style="font-size: 1.5rem; font-weight: bold; margin-bottom: 0.5rem;">Message Sent!</h3>
            <p style="color: #9ca3af;">Thank you for reaching out. I'll get back to you soon.</p>
        </div>
    `;
    
    // Fade out form
    form.style.opacity = '0';
    
    setTimeout(() => {
        form.style.display = 'none';
        form.parentElement.appendChild(successMessage);
        
        // Fade in success message
        successMessage.style.opacity = '0';
        setTimeout(() => {
            successMessage.style.transition = 'opacity 0.5s ease';
            successMessage.style.opacity = '1';
        }, 100);
    }, 300);
}

// ===================================
// PARALLAX EFFECT
// Adds parallax scrolling to hero image
// ===================================
function initParallax() {
    const heroImage = document.querySelector('.hero-image');
    
    if (!heroImage) return;
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        heroImage.style.transform = `translateY(${scrolled * 0.3}px)`;
    });
}

// ===================================
// FLOATING ANIMATION
// Adds random delays to floating elements
// ===================================
function initFloatingAnimations() {
    const floatingElements = document.querySelectorAll('.float');
    
    floatingElements.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.5}s`;
    });
}

// ===================================
// KONAMI CODE EASTER EGG
// Fun easter egg when user enters the konami code
// ===================================
function initKonamiCode() {
    let konamiCode = [];
    const konamiSequence = [
        'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
        'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
        'b', 'a'
    ];

    document.addEventListener('keydown', (e) => {
        konamiCode.push(e.key);
        
        // Keep only last 10 keys
        if (konamiCode.length > konamiSequence.length) {
            konamiCode.shift();
        }
        
        // Check if sequence matches
        if (JSON.stringify(konamiCode) === JSON.stringify(konamiSequence)) {
            triggerKonamiEffect();
            konamiCode = []; // Reset
        }
    });
}

function triggerKonamiEffect() {
    // Add rainbow animation style
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes rainbow {
            0% { filter: hue-rotate(0deg); }
            100% { filter: hue-rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
    
    // Apply animation
    document.body.style.animation = 'rainbow 2s linear';
    
    setTimeout(() => {
        document.body.style.animation = '';
        alert('🎮 You found the secret! Keep being awesome!');
        document.head.removeChild(style);
    }, 2000);
}

// ===================================
// MOBILE MENU TOGGLE (Optional)
// Add this if you want mobile menu functionality
// ===================================
function initMobileMenu() {
    const menuButton = document.querySelector('nav button');
    const navLinks = document.querySelector('nav .md\\:flex');
    
    if (!menuButton || !navLinks) return;
    
    menuButton.addEventListener('click', () => {
        navLinks.classList.toggle('hidden');
        navLinks.classList.toggle('flex');
        navLinks.classList.toggle('flex-col');
        navLinks.classList.toggle('absolute');
        navLinks.classList.toggle('top-full');
        navLinks.classList.toggle('left-0');
        navLinks.classList.toggle('right-0');
        navLinks.classList.toggle('bg-gray-900');
        navLinks.classList.toggle('p-4');
    });
}

// ===================================
// PROJECT BUTTONS
// Add click handlers to project buttons
// ===================================
function initProjectButtons() {
    document.querySelectorAll('.project-btn').forEach(button => {
        button.addEventListener('click', function() {
            // Get project title from the card
            const projectCard = this.closest('.project-card');
            const projectTitle = projectCard.querySelector('.project-title').textContent;
            
            // You can customize this action
            console.log(`View project: ${projectTitle}`);
            alert(`Opening project: ${projectTitle}`);
            
            // Or redirect to project page:
            // window.location.href = `/projects/${projectTitle.toLowerCase().replace(/\s+/g, '-')}`;
        });
    });
}

// ===================================
// NAVBAR SCROLL EFFECT (Optional)
// Makes navbar slightly transparent when at top
// ===================================
function initNavbarScrollEffect() {
    const navbar = document.getElementById('navbar');
    
    if (!navbar) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.05)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.05)';
        }
    });
}

// ===================================
// INITIALIZE ALL FEATURES
// This runs when the page loads
// ===================================
function init() {
    // Wait for DOM to be fully loaded
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initializeAll);
    } else {
        initializeAll();
    }
}

function initializeAll() {
    console.log('🚀 Initializing portfolio...');
    
    // Initialize all features
    initSmoothScroll();
    initScrollReveal();
    initProgressBars();
    initContactForm();
    initParallax();
    initFloatingAnimations();
    initKonamiCode();
    initMobileMenu();
    initProjectButtons();
    initNavbarScrollEffect();
    
    console.log('✅ Portfolio initialized successfully!');
}

// Start initialization
init();

// ===================================
// UTILITY FUNCTIONS
// Helper functions you can use
// ===================================

/**
 * Smooth scroll to a specific element
 * @param {string} selector - CSS selector for target element
 */
function scrollToElement(selector) {
    const element = document.querySelector(selector);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

/**
 * Get form data as object
 * @param {HTMLFormElement} form - The form element
 * @returns {Object} Form data as key-value pairs
 */
function getFormData(form) {
    const formData = new FormData(form);
    const data = {};
    
    for (let [key, value] of formData.entries()) {
        data[key] = value;
    }
    
    return data;
}

/**
 * Debounce function to limit function calls
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Export functions for use in console or other scripts
window.portfolioUtils = {
    scrollToElement,
    getFormData,
    debounce,
    CONFIG
};


document.querySelectorAll(".view-project").forEach(btn => {
  btn.addEventListener("click", () => {
    window.open(btn.dataset.link, "_blank");
  });
});
