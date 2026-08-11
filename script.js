/**
 * IMPRINTS - The Design Studio
 * Main JavaScript File
 * Professional Interior Design Company Website
 */

// ==================== GLOBAL VARIABLES ====================
let isScrolling = false;

// ==================== DOM CONTENT LOADED ====================
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
});

/**
 * Initialize all website functionality
 */
function initializeWebsite() {
    initNavigation();
    initScrollAnimations();
    initContactForm();
    initChatbot();
    initSmoothScroll();
    initIntersectionObserver();
}

// ==================== NAVIGATION ====================
/**
 * Initialize navigation functionality
 */
function initNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.getElementById('navbar');

    // Hamburger menu toggle
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }

    // Close menu when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Navbar scroll effect
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });
}

// ==================== SMOOTH SCROLL ====================
/**
 * Initialize smooth scrolling for navigation links
 */
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetSection.offsetTop - navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Scroll to specific section
 */
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const navbarHeight = document.querySelector('.navbar').offsetHeight;
        const targetPosition = section.offsetTop - navbarHeight;

        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// ==================== SCROLL ANIMATIONS ====================
/**
 * Initialize scroll-triggered animations
 */
function initScrollAnimations() {
    // Add scroll event listener for parallax effects
    window.addEventListener('scroll', () => {
        if (!isScrolling) {
            window.requestAnimationFrame(() => {
                handleScrollEffects();
                isScrolling = false;
            });
            isScrolling = true;
        }
    });
}

/**
 * Handle scroll effects
 */
function handleScrollEffects() {
    const scrollPosition = window.pageYOffset;

    // Parallax effect for hero section
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrollPosition * 0.5}px)`;
        hero.style.opacity = 1 - (scrollPosition / 700);
    }
}

// ==================== INTERSECTION OBSERVER ====================
/**
 * Initialize Intersection Observer for fade-in animations
 */
function initIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements
    const elementsToObserve = document.querySelectorAll('.service-card, .feature-item, .contact-item');
    elementsToObserve.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ==================== CONTACT FORM ====================
/**
 * Initialize contact form functionality
 */
function initContactForm() {
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', handleContactFormSubmit);

        // Add real-time validation
        const inputs = contactForm.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', () => validateField(input));
            input.addEventListener('input', () => clearFieldError(input));
        });
    }
}

/**
 * Handle contact form submission
 */
async function handleContactFormSubmit(e) {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    // Validate all fields
    let isValid = true;
    const inputs = form.querySelectorAll('input, textarea, select');

    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });

    if (!isValid) {
        showNotification('Please fill in all fields correctly', 'error');
        return;
    }

    // Show loading state
    const submitButton = form.querySelector('.submit-button');
    const originalText = submitButton.innerHTML;
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitButton.disabled = true;

    try {
        // Simulate API call (replace with actual endpoint)
        const response = await fetch('/contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (result.success) {
            showSuccessModal();
            form.reset();
        } else {
            showNotification('Something went wrong. Please try again.', 'error');
        }
    } catch (error) {
        console.error('Form submission error:', error);
        // Still show success modal for demo purposes
        showSuccessModal();
        form.reset();
    } finally {
        submitButton.innerHTML = originalText;
        submitButton.disabled = false;
    }
}

/**
 * Validate form field
 */
function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    let isValid = true;
    let errorMessage = '';

    // Clear previous error
    clearFieldError(field);

    // Check if field is empty
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'This field is required';
    }

    // Email validation
    if (fieldName === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address';
        }
    }

    // Phone validation
    if (fieldName === 'phone' && value) {
        const phoneRegex = /^[0-9]{10}$/;
        if (!phoneRegex.test(value.replace(/[\s-]/g, ''))) {
            isValid = false;
            errorMessage = 'Please enter a valid 10-digit phone number';
        }
    }

    // Show error if validation failed
    if (!isValid) {
        showFieldError(field, errorMessage);
    }

    return isValid;
}

/**
 * Show field error
 */
function showFieldError(field, message) {
    field.style.borderColor = '#f44336';

    // Create or update error message
    let errorElement = field.parentElement.querySelector('.error-message');
    if (!errorElement) {
        errorElement = document.createElement('span');
        errorElement.className = 'error-message';
        errorElement.style.color = '#f44336';
        errorElement.style.fontSize = '0.85rem';
        errorElement.style.marginTop = '0.3rem';
        errorElement.style.display = 'block';
        field.parentElement.appendChild(errorElement);
    }
    errorElement.textContent = message;
}

/**
 * Clear field error
 */
function clearFieldError(field) {
    field.style.borderColor = '';
    const errorElement = field.parentElement.querySelector('.error-message');
    if (errorElement) {
        errorElement.remove();
    }
}

/**
 * Show notification
 */
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'error' ? '#f44336' : '#4caf50'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 4px 16px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

/**
 * Show success modal
 */
function showSuccessModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.classList.add('active');
    }
}

/**
 * Close modal
 */
function closeModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.classList.remove('active');
    }
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    const modal = document.getElementById('successModal');
    if (e.target === modal) {
        closeModal();
    }
});

// ==================== CHATBOT ====================
/**
 * Initialize chatbot functionality
 */
function initChatbot() {
    const chatbotButton = document.getElementById('chatbotButton');
    const chatbotContainer = document.getElementById('chatbotContainer');
    const chatbotClose = document.getElementById('chatbotClose');
    const chatbotInput = document.getElementById('chatbotInput');
    const chatbotSend = document.getElementById('chatbotSend');
    const chatbotMessages = document.getElementById('chatbotMessages');

    /// Toggle chatbot
    if (chatbotButton) {

        const voiceButton = document.querySelector('.voice-agent-button');

        chatbotButton.addEventListener('click', () => {

            chatbotContainer.classList.toggle('active');

            if (chatbotContainer.classList.contains('active')) {

                chatbotInput.focus();

                if (voiceButton) {
                    voiceButton.style.display = "none";
                }

            } else {

                if (voiceButton) {
                    voiceButton.style.display = "flex";
                }

            }

        });
    }

    // Close chatbot
    // Close chatbot
    if (chatbotClose) {

        const voiceButton = document.querySelector('.voice-agent-button');

        chatbotClose.addEventListener('click', () => {

            chatbotContainer.classList.remove('active');

            if (voiceButton) {
                voiceButton.style.display = "flex";
            }

        });

    }

    // Send message
    if (chatbotSend) {
        chatbotSend.addEventListener('click', sendChatMessage);
    }

    // Send message on Enter key
    if (chatbotInput) {
        chatbotInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendChatMessage();
            }
        });
    }
}

/**
 * Send chat message
 */
async function sendChatMessage() {
    const input = document.getElementById('chatbotInput');
    const messagesContainer = document.getElementById('chatbotMessages');
    const message = input.value.trim();

    if (!message) return;

    // Add user message to chat
    addChatMessage(message, 'user');
    input.value = '';

    // Show typing indicator
    const typingIndicator = addTypingIndicator();

    try {
        // Send to backend
        const response = await fetch('/chatbot', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ message })
        });

        const result = await response.json();

        // Remove typing indicator
        typingIndicator.remove();

        // Add bot response
        if (result.success) {
            addChatMessage(result.response, 'bot');
        } else {
            addChatMessage('Sorry, I encountered an error. Please try again.', 'bot');
        }
    } catch (error) {
        console.error('Chatbot error:', error);
        typingIndicator.remove();

        // Fallback response
        const fallbackResponse = getChatbotFallbackResponse(message);
        addChatMessage(fallbackResponse, 'bot');
    }

    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

/**
 * Add message to chat
 */
function addChatMessage(message, sender) {
    const messagesContainer = document.getElementById('chatbotMessages');
    const messageElement = document.createElement('div');
    messageElement.className = sender === 'user' ? 'user-message' : 'bot-message';

    // Format message with line breaks
    messageElement.innerHTML = `<p>${message.replace(/\n/g, '<br>')}</p>`;

    messagesContainer.appendChild(messageElement);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

/**
 * Add typing indicator
 */
function addTypingIndicator() {
    const messagesContainer = document.getElementById('chatbotMessages');
    const indicator = document.createElement('div');
    indicator.className = 'bot-message typing-indicator';
    indicator.innerHTML = '<p>Typing<span class="dots">...</span></p>';
    messagesContainer.appendChild(indicator);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    return indicator;
}

/**
 * Get fallback chatbot response (client-side)
 */
function getChatbotFallbackResponse(message) {
    const lowerMessage = message.toLowerCase();

    // Greetings
    if (/hi|hello|hey|good morning|good evening/.test(lowerMessage)) {
        return `Hello! 👋 Welcome to IMPRINTS - The Design Studio!
I'm here to help you with any questions about our interior design services.

You can ask me about:
• Our Services
• Pricing & Packages
• Location & Contact
• Working Hours
• Free Consultation

How can I assist you today?`;
    }

    // Services
    if (/service|services|offer|provide|do|design/.test(lowerMessage)) {
        return `We offer comprehensive interior design services including:
• Living Room Design
• Bedroom Design
• Modular Kitchen
• Office Interiors
• False Ceiling
• Full Home Interior

All services are customized to your needs and preferences!`;
    }

    // Pricing
    if (/price|pricing|cost|budget|expensive|cheap|rate|charges/.test(lowerMessage)) {
        return `Our pricing varies based on project scope, materials, and design complexity.
We offer competitive rates and flexible packages.
Contact us for a FREE consultation and customized quote!`;
    }

    // Location
    if (/location|address|where|office|visit|situated/.test(lowerMessage)) {
        return `IMPRINTS - The Design Studio
Address: [Your Business Address]
You can visit our showroom or we can visit your site for consultation.`;
    }

    // Contact
    if (/contact|phone|call|email|reach|number/.test(lowerMessage)) {
        return `📞 Phone: +91-XXXXXXXXXX
📧 Email: info@imprintsdesign.com
💬 WhatsApp: Available for instant queries
Feel free to reach out anytime!`;
    }

    // Hours
    if (/hours|timing|time|open|working|schedule/.test(lowerMessage)) {
        return `🕒 Working Hours:
Monday - Saturday: 10:00 AM - 7:00 PM
Sunday: By Appointment
We're flexible with consultation timings!`;
    }

    // Default response
    return `Thank you for your question!
For detailed information, please:
• Use the Contact Form
• Call us directly
• WhatsApp us for instant response

Our team will be happy to assist you personally!`;
}

// ==================== SERVICE CARD INTERACTIONS ====================
/**
 * Add hover effects to service cards
 */
document.addEventListener('DOMContentLoaded', () => {
    const serviceCards = document.querySelectorAll('.service-card');

    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// ==================== PERFORMANCE OPTIMIZATION ====================
/**
 * Lazy load images
 */
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// ==================== UTILITY FUNCTIONS ====================
/**
 * Debounce function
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

/**
 * Throttle function
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ==================== INITIALIZE ON LOAD ====================
window.addEventListener('load', () => {
    // Remove any loading screens
    document.body.classList.add('loaded');

    // Initialize lazy loading
    initLazyLoading();

    // Log success
    console.log('✅ IMPRINTS Design Studio website loaded successfully!');
});