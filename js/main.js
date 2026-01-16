/**
 * ============================================
 * PORTFOLIO - SCRIPT PRINCIPAL
 * ============================================
 * Fonctionnalités :
 * - Menu mobile responsive
 * - Animations au scroll (fade-in)
 * - Validation du formulaire de contact
 * - Scroll smooth pour les liens d'ancrage
 * - Navbar qui change au scroll
 * ============================================
 */

// ============================================
// VARIABLES GLOBALES
// ============================================
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contactForm');
const fadeElements = document.querySelectorAll('.fade-in');

// ============================================
// NAVBAR - SCROLL EFFECT
// ============================================
/**
 * Ajoute une classe 'scrolled' à la navbar quand on scroll
 * pour changer son apparence
 */
function handleNavbarScroll() {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

// Écouteur d'événement pour le scroll
window.addEventListener('scroll', handleNavbarScroll);

// ============================================
// MENU MOBILE - TOGGLE
// ============================================
/**
 * Ouvre/ferme le menu mobile
 */
function toggleMobileMenu() {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
    
    // Empêche le scroll du body quand le menu est ouvert
    if (navMenu.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}

// Écouteur pour le bouton toggle
navToggle.addEventListener('click', toggleMobileMenu);

// Ferme le menu quand on clique sur un lien
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu.classList.contains('active')) {
            toggleMobileMenu();
        }
    });
});

// Ferme le menu si on clique en dehors
document.addEventListener('click', (e) => {
    const isClickInsideNav = navbar.contains(e.target);
    if (!isClickInsideNav && navMenu.classList.contains('active')) {
        toggleMobileMenu();
    }
});

// ============================================
// SCROLL SMOOTH POUR LES LIENS D'ANCRAGE
// ============================================
/**
 * Gère le scroll smooth pour tous les liens d'ancrage
 */
function initSmoothScroll() {
    // Sélectionne tous les liens qui commencent par #
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            // Ignore les liens vides ou juste "#"
            if (href === '#' || href === '') {
                return;
            }
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                
                // Calcule la position avec offset pour la navbar
                const navbarHeight = navbar.offsetHeight;
                const targetPosition = target.offsetTop - navbarHeight;
                
                // Scroll smooth
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Initialise le scroll smooth
initSmoothScroll();

// ============================================
// ANIMATIONS AU SCROLL (FADE-IN)
// ============================================
/**
 * Vérifie si un élément est visible dans le viewport
 * @param {HTMLElement} element - L'élément à vérifier
 * @returns {boolean} - True si l'élément est visible
 */
function isElementInViewport(element) {
    const rect = element.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
    
    return (
        rect.top >= 0 &&
        rect.top <= windowHeight * 0.8 // Déclenche l'animation quand l'élément est à 80% du viewport
    );
}

/**
 * Ajoute la classe 'visible' aux éléments qui sont dans le viewport
 */
function handleScrollAnimation() {
    fadeElements.forEach(element => {
        if (isElementInViewport(element) && !element.classList.contains('visible')) {
            element.classList.add('visible');
        }
    });
}

// Vérifie les animations au chargement de la page
window.addEventListener('load', handleScrollAnimation);

// Vérifie les animations pendant le scroll
window.addEventListener('scroll', handleScrollAnimation);

// Vérifie aussi au resize de la fenêtre
window.addEventListener('resize', handleScrollAnimation);

// ============================================
// VALIDATION DU FORMULAIRE DE CONTACT
// ============================================
/**
 * Valide le format d'un email
 * @param {string} email - L'email à valider
 * @returns {boolean} - True si l'email est valide
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Affiche un message d'erreur pour un champ
 * @param {string} fieldId - L'ID du champ
 * @param {string} message - Le message d'erreur
 */
function showError(fieldId, message) {
    const errorElement = document.getElementById(fieldId + 'Error');
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
    
    // Ajoute une classe d'erreur au champ
    const field = document.getElementById(fieldId);
    if (field) {
        field.style.borderColor = 'var(--color-error)';
    }
}

/**
 * Efface le message d'erreur d'un champ
 * @param {string} fieldId - L'ID du champ
 */
function clearError(fieldId) {
    const errorElement = document.getElementById(fieldId + 'Error');
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }
    
    // Retire la classe d'erreur du champ
    const field = document.getElementById(fieldId);
    if (field) {
        field.style.borderColor = '';
    }
}

/**
 * Valide un champ du formulaire
 * @param {string} fieldId - L'ID du champ
 * @param {string} value - La valeur du champ
 * @returns {boolean} - True si le champ est valide
 */
function validateField(fieldId, value) {
    let isValid = true;
    
    switch (fieldId) {
        case 'name':
            if (value.trim().length < 2) {
                showError(fieldId, 'Le nom doit contenir au moins 2 caractères');
                isValid = false;
            } else {
                clearError(fieldId);
            }
            break;
            
        case 'email':
            if (!value.trim()) {
                showError(fieldId, 'L\'email est requis');
                isValid = false;
            } else if (!isValidEmail(value)) {
                showError(fieldId, 'Veuillez entrer un email valide');
                isValid = false;
            } else {
                clearError(fieldId);
            }
            break;
            
        case 'message':
            if (value.trim().length < 10) {
                showError(fieldId, 'Le message doit contenir au moins 10 caractères');
                isValid = false;
            } else {
                clearError(fieldId);
            }
            break;
    }
    
    return isValid;
}

/**
 * Valide tout le formulaire
 * @returns {boolean} - True si le formulaire est valide
 */
function validateForm() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    let isFormValid = true;
    
    // Valide chaque champ
    if (!validateField('name', name)) {
        isFormValid = false;
    }
    
    if (!validateField('email', email)) {
        isFormValid = false;
    }
    
    if (!validateField('message', message)) {
        isFormValid = false;
    }
    
    return isFormValid;
}

/**
 * Réinitialise le formulaire
 */
function resetForm() {
    contactForm.reset();
    const errorMessages = document.querySelectorAll('.error-message');
    errorMessages.forEach(error => {
        error.textContent = '';
        error.style.display = 'none';
    });
    
    const fields = contactForm.querySelectorAll('input, textarea');
    fields.forEach(field => {
        field.style.borderColor = '';
    });
}

/**
 * Affiche le message de succès
 */
function showSuccessMessage() {
    const successElement = document.getElementById('formSuccess');
    if (successElement) {
        successElement.style.display = 'block';
        
        // Cache le message après 5 secondes
        setTimeout(() => {
            successElement.style.display = 'none';
        }, 5000);
    }
}

// Validation en temps réel pour chaque champ
const formFields = ['name', 'email', 'message'];
formFields.forEach(fieldId => {
    const field = document.getElementById(fieldId);
    if (field) {
        // Validation au blur (quand on quitte le champ)
        field.addEventListener('blur', () => {
            validateField(fieldId, field.value);
        });
        
        // Efface l'erreur quand on commence à taper
        field.addEventListener('input', () => {
            if (field.style.borderColor === 'var(--color-error)' || field.style.borderColor === 'rgb(239, 68, 68)') {
                clearError(fieldId);
            }
        });
    }
});

// Gestion de la soumission du formulaire
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Valide le formulaire
        if (validateForm()) {
            // Ici, vous pouvez ajouter le code pour envoyer le formulaire
            // Par exemple, avec fetch() vers un endpoint API
            
            // Simulation d'envoi (à remplacer par votre logique)
            console.log('Formulaire valide, envoi...');
            
            // Affiche le message de succès
            showSuccessMessage();
            
            // Réinitialise le formulaire après un court délai
            setTimeout(() => {
                resetForm();
            }, 2000);
            
            // Exemple d'envoi avec fetch (décommentez et adaptez selon vos besoins) :
            /*
            const formData = new FormData(contactForm);
            
            fetch('/api/contact', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    showSuccessMessage();
                    resetForm();
                } else {
                    alert('Une erreur est survenue. Veuillez réessayer.');
                }
            })
            .catch(error => {
                console.error('Erreur:', error);
                alert('Une erreur est survenue. Veuillez réessayer.');
            });
            */
        } else {
            // Scroll vers le premier champ en erreur
            const firstError = contactForm.querySelector('[style*="border-color"]');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                firstError.focus();
            }
        }
    });
}

// ============================================
// INITIALISATION AU CHARGEMENT
// ============================================
/**
 * Initialise toutes les fonctionnalités au chargement de la page
 */
function init() {
    // Vérifie l'état initial de la navbar
    handleNavbarScroll();
    
    // Vérifie les animations pour les éléments déjà visibles
    handleScrollAnimation();
    
    console.log('Portfolio initialisé avec succès !');
}

// Initialise quand le DOM est prêt
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
