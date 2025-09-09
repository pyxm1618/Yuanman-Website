// Main JavaScript Controller
class YuanmanTechWebsite {
    constructor() {
        this.isInitialized = false;
        this.mobileBreakpoint = 768;
        this.init();
    }
    
    init() {
        if (this.isInitialized) return;
        
        this.setupEventListeners();
        this.initializeComponents();
        this.handleResponsive();
        
        this.isInitialized = true;
        console.log('元漫科技官网初始化完成');
    }
    
    setupEventListeners() {
        // Mobile navigation toggle
        this.setupMobileNavigation();
        
        // Form submission
        this.setupFormHandling();
        
        // Resize handler
        window.addEventListener('resize', this.throttle(() => {
            this.handleResponsive();
        }, 250));
        
        // Keyboard navigation
        this.setupKeyboardNavigation();
    }
    
    setupMobileNavigation() {
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('nav-menu');
        
        if (hamburger && navMenu) {
            hamburger.addEventListener('click', () => {
                hamburger.classList.toggle('active');
                navMenu.classList.toggle('active');
                document.body.classList.toggle('nav-open');
            });
            
            // Close mobile menu when clicking on a link
            const navLinks = navMenu.querySelectorAll('.nav-link');
            navLinks.forEach(link => {
                link.addEventListener('click', () => {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                    document.body.classList.remove('nav-open');
                });
            });
            
            // Close mobile menu when clicking outside
            document.addEventListener('click', (e) => {
                if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                    document.body.classList.remove('nav-open');
                }
            });
        }
    }
    
    setupFormHandling() {
        const contactForm = document.getElementById('contact-form');
        
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleFormSubmission(contactForm);
            });
            
            // Real-time validation
            const formFields = contactForm.querySelectorAll('input, textarea, select');
            formFields.forEach(field => {
                field.addEventListener('blur', () => {
                    this.validateField(field);
                });
                
                field.addEventListener('input', () => {
                    this.clearFieldError(field);
                });
            });
        }
    }
    
    async handleFormSubmission(form) {
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        
        // Validate form
        if (!this.validateForm(form)) {
            this.showNotification('请填写所有必填字段', 'error');
            return;
        }
        
        // Show loading state
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = '发送中...';
        submitButton.disabled = true;
        
        try {
            // Simulate form submission (replace with actual endpoint)
            await this.simulateFormSubmission(data);
            
            // Show success message
            this.showNotification('消息发送成功！我们会尽快联系您。', 'success');
            form.reset();
            
        } catch (error) {
            console.error('表单提交错误:', error);
            this.showNotification('发送失败，请稍后重试。', 'error');
        } finally {
            // Restore button state
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }
    }
    
    simulateFormSubmission(data) {
        return new Promise((resolve, reject) => {
            // Simulate API call
            setTimeout(() => {
                if (Math.random() > 0.1) { // 90% success rate
                    resolve(data);
                } else {
                    reject(new Error('模拟提交失败'));
                }
            }, 2000);
        });
    }
    
    validateForm(form) {
        const requiredFields = form.querySelectorAll('[required]');
        let isValid = true;
        
        requiredFields.forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });
        
        return isValid;
    }
    
    validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let message = '';
        
        // Required field validation
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            message = '此字段为必填项';
        }
        
        // Email validation
        if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                message = '请输入有效的邮箱地址';
            }
        }
        
        // Display validation result
        if (!isValid) {
            this.showFieldError(field, message);
        } else {
            this.clearFieldError(field);
        }
        
        return isValid;
    }
    
    showFieldError(field, message) {
        const formGroup = field.closest('.form-group');
        let errorElement = formGroup.querySelector('.field-error');
        
        if (!errorElement) {
            errorElement = document.createElement('span');
            errorElement.className = 'field-error';
            errorElement.style.cssText = `
                color: var(--error-color);
                font-size: 0.875rem;
                margin-top: 0.5rem;
                display: block;
            `;
            formGroup.appendChild(errorElement);
        }
        
        errorElement.textContent = message;
        field.style.borderColor = 'var(--error-color)';
    }
    
    clearFieldError(field) {
        const formGroup = field.closest('.form-group');
        const errorElement = formGroup.querySelector('.field-error');
        
        if (errorElement) {
            errorElement.remove();
        }
        
        field.style.borderColor = '';
    }
    
    setupKeyboardNavigation() {
        // Enhanced keyboard navigation for accessibility
        document.addEventListener('keydown', (e) => {
            // Escape key closes mobile menu
            if (e.key === 'Escape') {
                const hamburger = document.getElementById('hamburger');
                const navMenu = document.getElementById('nav-menu');
                
                if (navMenu && navMenu.classList.contains('active')) {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                    document.body.classList.remove('nav-open');
                }
            }
            
            // Enter key activates buttons and links
            if (e.key === 'Enter') {
                const focusedElement = document.activeElement;
                if (focusedElement.classList.contains('btn-primary') || 
                    focusedElement.classList.contains('btn-secondary')) {
                    focusedElement.click();
                }
            }
        });
    }
    
    initializeComponents() {
        // Initialize lazy loading for images
        this.initializeLazyLoading();
        
        // Initialize performance monitoring
        this.initializePerformanceMonitoring();
        
        // Initialize accessibility features
        this.initializeAccessibility();
    }
    
    initializeLazyLoading() {
        if ('IntersectionObserver' in window) {
            const images = document.querySelectorAll('img[data-src]');
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        imageObserver.unobserve(img);
                    }
                });
            });
            
            images.forEach(img => imageObserver.observe(img));
        }
    }
    
    initializePerformanceMonitoring() {
        // Performance monitoring
        if ('performance' in window) {
            window.addEventListener('load', () => {
                const perfData = performance.timing;
                const loadTime = perfData.loadEventEnd - perfData.navigationStart;
                console.log(`页面加载时间: ${loadTime}ms`);
                
                // Send performance data to analytics (if needed)
                this.trackPerformance({
                    loadTime,
                    domContentLoaded: perfData.domContentLoadedEventEnd - perfData.navigationStart
                });
            });
        }
    }
    
    trackPerformance(data) {
        // Placeholder for analytics tracking
        console.log('Performance data:', data);
    }
    
    initializeAccessibility() {
        // Add skip link for keyboard users
        this.addSkipLink();
        
        // Enhance focus visibility
        this.enhanceFocusVisibility();
        
        // Add aria-labels where needed
        this.addAriaLabels();
    }
    
    addSkipLink() {
        const skipLink = document.createElement('a');
        skipLink.href = '#main-content';
        skipLink.textContent = '跳转到主内容';
        skipLink.className = 'skip-link';
        skipLink.style.cssText = `
            position: absolute;
            top: -40px;
            left: 6px;
            background: var(--primary-color);
            color: white;
            padding: 8px;
            text-decoration: none;
            border-radius: 4px;
            z-index: 10000;
            transition: top 0.3s;
        `;
        
        skipLink.addEventListener('focus', () => {
            skipLink.style.top = '6px';
        });
        
        skipLink.addEventListener('blur', () => {
            skipLink.style.top = '-40px';
        });
        
        document.body.insertBefore(skipLink, document.body.firstChild);
    }
    
    enhanceFocusVisibility() {
        const focusableElements = document.querySelectorAll(
            'a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
        );
        
        focusableElements.forEach(element => {
            element.addEventListener('focus', () => {
                element.style.outline = '2px solid var(--primary-color)';
                element.style.outlineOffset = '2px';
            });
            
            element.addEventListener('blur', () => {
                element.style.outline = '';
                element.style.outlineOffset = '';
            });
        });
    }
    
    addAriaLabels() {
        // Add aria-label to navigation
        const nav = document.querySelector('.navbar');
        if (nav && !nav.getAttribute('aria-label')) {
            nav.setAttribute('aria-label', '主导航');
        }
        
        // Add aria-label to social links (if any)
        const socialLinks = document.querySelectorAll('a[href*="weibo"], a[href*="wechat"]');
        socialLinks.forEach(link => {
            if (!link.getAttribute('aria-label')) {
                const platform = link.href.includes('weibo') ? '微博' : '微信';
                link.setAttribute('aria-label', `在${platform}上关注我们`);
            }
        });
    }
    
    handleResponsive() {
        const isMobile = window.innerWidth <= this.mobileBreakpoint;
        
        // Handle responsive changes
        if (isMobile) {
            this.enableMobileOptimizations();
        } else {
            this.enableDesktopOptimizations();
        }
    }
    
    enableMobileOptimizations() {
        // Reduce animation complexity on mobile
        document.body.classList.add('mobile-optimized');
        
        // Disable particle effects on mobile for performance
        const particleCanvas = document.getElementById('particle-canvas');
        if (particleCanvas) {
            particleCanvas.style.display = 'none';
        }
    }
    
    enableDesktopOptimizations() {
        document.body.classList.remove('mobile-optimized');
        
        // Re-enable particle effects on desktop
        const particleCanvas = document.getElementById('particle-canvas');
        if (particleCanvas) {
            particleCanvas.style.display = 'block';
        }
    }
    
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'error' ? 'var(--error-color)' : 
                        type === 'success' ? 'var(--success-color)' : 
                        'var(--primary-color)'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            z-index: 10000;
            opacity: 0;
            transform: translateX(100%);
            transition: all 0.3s ease;
            max-width: 300px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        `;
        
        notification.textContent = message;
        document.body.appendChild(notification);
        
        // Animate in
        requestAnimationFrame(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translateX(0)';
        });
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 5000);
        
        // Click to dismiss
        notification.addEventListener('click', () => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                notification.remove();
            }, 300);
        });
    }
    
    // Utility function for throttling
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
}

// Initialize website when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new YuanmanTechWebsite();
});

// Add global error handling
window.addEventListener('error', (e) => {
    console.error('全局错误:', e.error);
    // Could send error to analytics service here
});

// Add unhandled promise rejection handling
window.addEventListener('unhandledrejection', (e) => {
    console.error('未处理的Promise拒绝:', e.reason);
    e.preventDefault();
});

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = YuanmanTechWebsite;
}