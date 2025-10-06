// Mobile Menu Functionality
const mobileMenuBtn = document.createElement('button');
mobileMenuBtn.className = 'mobile-menu-btn';
mobileMenuBtn.innerHTML = '☰';
document.querySelector('.nav-group').insertBefore(mobileMenuBtn, document.querySelector('.nav-group').firstChild);

const nav = document.querySelector('.main-nav ul');
let isMenuOpen = false;

mobileMenuBtn.addEventListener('click', () => {
    isMenuOpen = !isMenuOpen;
    nav.style.display = isMenuOpen ? 'flex' : 'none';
    nav.style.flexDirection = 'column';
    mobileMenuBtn.innerHTML = isMenuOpen ? '✕' : '☰';
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Close mobile menu if open
            if (isMenuOpen) {
                isMenuOpen = false;
                nav.style.display = 'none';
                mobileMenuBtn.innerHTML = '☰';
            }
        }
    });
});

// Animate Stats on Scroll
const stats = document.querySelectorAll('.stat-value');
const animateStats = () => {
    stats.forEach(stat => {
        const value = parseFloat(stat.textContent);
        if (!stat.dataset.animated && isElementInViewport(stat)) {
            animateValue(stat, 0, value, 1500);
            stat.dataset.animated = true;
        }
    });
};

// Progress Bar Animation
const progressBars = document.querySelectorAll('.progress');
const animateProgress = () => {
    progressBars.forEach(bar => {
        if (!bar.dataset.animated && isElementInViewport(bar)) {
            const width = bar.style.width;
            bar.style.width = '0';
            setTimeout(() => {
                bar.style.width = width;
            }, 100);
            bar.dataset.animated = true;
        }
    });
};

// Utility Functions
function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

function animateValue(obj, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        
        if (obj.classList.contains('stat-value') && obj.textContent.includes('/')) {
            const [_, total] = obj.textContent.split('/');
            obj.textContent = `${value}/${total}`;
        } else if (obj.textContent.includes('%')) {
            obj.textContent = `${value}%`;
        } else {
            obj.textContent = `${value}k/10k`;
        }
        
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Search Functionality
const searchInput = document.querySelector('.search-bar input');
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const cards = document.querySelectorAll('.card');
        
        cards.forEach(card => {
            const text = card.textContent.toLowerCase();
            if (text.includes(searchTerm)) {
                card.style.opacity = '1';
                card.style.transform = 'scale(1)';
            } else {
                card.style.opacity = '0.5';
                card.style.transform = 'scale(0.95)';
            }
        });
    });
}

// Add hover effects to service status
const serviceItems = document.querySelectorAll('.service-item');
serviceItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        item.style.transform = 'translateX(10px)';
    });
    item.addEventListener('mouseleave', () => {
        item.style.transform = 'translateX(0)';
    });
});

// Initialize animations on scroll
window.addEventListener('scroll', () => {
    animateStats();
    animateProgress();
});

// Initial animation call
animateStats();
animateProgress();

// Add loading animation to cards
document.querySelectorAll('.card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
});

// Animate cards on load
window.addEventListener('load', () => {
    document.querySelectorAll('.card').forEach((card, index) => {
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
});

// Auth Modal Functionality
const authModal = document.getElementById('authModal');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const getStartedBtn = document.getElementById('getStartedBtn');
const closeModalBtn = document.querySelector('.close-modal');
const showSignupLink = document.getElementById('showSignup');
const showLoginLink = document.getElementById('showLogin');
const togglePasswordBtns = document.querySelectorAll('.toggle-password');

// Show modal
getStartedBtn.addEventListener('click', () => {
    authModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    setTimeout(() => {
        authModal.querySelector('.modal-content').style.opacity = '1';
        authModal.querySelector('.modal-content').style.transform = 'translateY(0)';
    }, 10);
});

// Close modal
const closeModal = () => {
    authModal.querySelector('.modal-content').style.opacity = '0';
    authModal.querySelector('.modal-content').style.transform = 'translateY(20px)';
    setTimeout(() => {
        authModal.classList.remove('active');
        document.body.style.overflow = '';
    }, 300);
};

closeModalBtn.addEventListener('click', closeModal);

// Close modal when clicking outside
authModal.addEventListener('click', (e) => {
    if (e.target === authModal) {
        closeModal();
    }
});

// Switch between login and signup forms
showSignupLink.addEventListener('click', (e) => {
    e.preventDefault();
    loginForm.style.display = 'none';
    signupForm.style.display = 'block';
});

showLoginLink.addEventListener('click', (e) => {
    e.preventDefault();
    signupForm.style.display = 'none';
    loginForm.style.display = 'block';
});

// Toggle password visibility
togglePasswordBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const input = btn.previousElementSibling;
        const type = input.getAttribute('type');
        input.setAttribute('type', type === 'password' ? 'text' : 'password');
        btn.textContent = type === 'password' ? '👁️‍🗨️' : '👁️';
    });
});

// Form submission handling
document.querySelectorAll('.auth-form form').forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        
        // Here you would typically send the data to your backend
        console.log('Form submitted:', data);
        
        // Show success message
        const successMessage = document.createElement('div');
        successMessage.className = 'success-message';
        successMessage.textContent = form.id === 'loginForm' 
            ? 'Login successful!' 
            : 'Account created successfully!';
        
        form.appendChild(successMessage);
        
        // Close modal after delay
        setTimeout(() => {
            closeModal();
            // Remove success message after modal closes
            setTimeout(() => successMessage.remove(), 300);
        }, 1500);
    });
});

// Social auth buttons
document.querySelectorAll('.social-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        // Here you would typically handle OAuth authentication
        console.log('Social auth clicked:', btn.textContent.trim());
    });
}); 

// Promo interactions
const promoVideo = document.getElementById('promoVideo');
const watchNow = document.getElementById('watchNow');
const tryDemo = document.getElementById('tryDemo');

if (promoVideo && watchNow) {
    watchNow.addEventListener('click', () => {
        if (promoVideo.paused) {
            promoVideo.play();
            watchNow.style.opacity = '0';
            watchNow.style.pointerEvents = 'none';
        } else {
            promoVideo.pause();
            watchNow.style.opacity = '1';
            watchNow.style.pointerEvents = 'auto';
        }
    });

    promoVideo.addEventListener('ended', () => {
        watchNow.style.opacity = '1';
        watchNow.style.pointerEvents = 'auto';
    });
}

// Promo Try Demo: navigate if dashboard not on page
if (tryDemo) {
    tryDemo.addEventListener('click', () => {
        const target = document.getElementById('dashboard');
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
            target.style.boxShadow = '0 0 0 3px rgba(0,255,136,0.3) inset';
            setTimeout(() => target.style.boxShadow = '', 1500);
        } else {
            window.location.href = 'dashboard.html';
        }
    });
} 