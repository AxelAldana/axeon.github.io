// ==========================================================================
// CONFIGURACIÓN DINÁMICA DE MARCA Y CONTROLES - AXEON
// ==========================================================================
const BRAND_CONFIG = {
    name: 'ΛX<span class="brand-e">≡</span>ON', 
    tagline: "Diseña el cambio",
    email: "contacto@axeon.design"
};

/**
 * Inicializa y unifica la metadata y los textos globales del ecosistema UI
 */
function initBrandConfiguration() {
    document.title = `${BRAND_CONFIG.name.replace(/<[^>]*>/g, '')} - ${BRAND_CONFIG.tagline}`;
    document.getElementById('ui-brand-name').innerHTML = BRAND_CONFIG.name;
    document.getElementById('ui-contact-email').innerText = BRAND_CONFIG.email;
    document.getElementById('ui-footer-year').innerText = new Date().getFullYear();
}

/**
 * Gestiona el sistema de preferencias y toggle del Modo Oscuro / Claro
 */
function initThemeEngine() {
    const themeBtn = document.getElementById('theme-switcher-btn');
    const htmlElement = document.documentElement;
    
    // Recupera la preferencia guardada o asume 'dark' como default corporativo
    const savedTheme = localStorage.getItem('axeon-theme') || 'dark';
    htmlElement.setAttribute('data-theme', savedTheme);
    updateToggleIcon(savedTheme, themeBtn);

    themeBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('axeon-theme', newTheme);
        updateToggleIcon(newTheme, themeBtn);
    });
}

function updateToggleIcon(theme, button) {
    const icon = button.querySelector('i');
    if (theme === 'dark') {
        icon.className = 'fa-solid fa-sun'; // Muestra sol para cambiar a claro
    } else {
        icon.className = 'fa-solid fa-moon'; // Muestra luna para cambiar a oscuro
    }
}

document.addEventListener('DOMContentLoaded', () => {
    initBrandConfiguration();
    initThemeEngine();

    // 1. Efecto Scroll en Navbar
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Animación Automática de las Barras de Atributos (Pilares)
    const scaleSection = document.getElementById('pilares');
    const bars = document.querySelectorAll('.scale-bar-fill');
    
    const observerOptions = { threshold: 0.15 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                bars.forEach(bar => {
                    bar.style.width = bar.getAttribute('data-width');
                });
            }
        });
    }, observerOptions);
    
    if (scaleSection) observer.observe(scaleSection);

    // 3. Menú Lateral Móvil (Hamburguesa)
    const toggleBtn = document.getElementById('nav-menu-toggle');
    const navMenu = document.getElementById('nav-links-target');
    
    if (toggleBtn && navMenu) {
        toggleBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = toggleBtn.querySelector('i');
            icon.className = navMenu.classList.contains('active') ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
        });
    }

    // Cierre del menú móvil al pulsar un enlace de sección
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            toggleBtn.querySelector('i').className = 'fa-solid fa-bars';
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // 4. Intercepción del Formulario de Requerimientos
    const form = document.getElementById('landing-contact-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const cleanName = BRAND_CONFIG.name.replace(/<[^>]*>/g, '');
        alert(`¡Requerimiento registrado con éxito! Un analista de sistemas de ${cleanName} se comunicará con su empresa.`);
        form.reset();
    });
});
