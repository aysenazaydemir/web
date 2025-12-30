/* --- Data Loading --- */
document.addEventListener('DOMContentLoaded', () => {
    loadProjects();
    initTheme();
    initMobileMenu();
});

/* --- Projects Renderer --- */
function loadProjects() {
    const container = document.getElementById('projects-container');
    if (!container || typeof projectsData === 'undefined') return;

    container.innerHTML = projectsData.map(project => `
        <article class="project-card">
            <div class="project-img">
                ${project.image ? `<img src="${project.image}" alt="${project.title}">` : '<i class="ph ph-code"></i>'}
            </div>
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-desc">${project.description}</p>
                <div class="tags">
                    ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
                <a href="#" class="btn btn-outline" style="width:100%">İncele</a>
            </div>
        </article>
    `).join('');
}

/* --- Theme Manager --- */
function initTheme() {
    const themeBtn = document.getElementById('theme-toggle-btn');
    const closeThemeBtn = document.getElementById('close-theme-btn');
    const modal = document.getElementById('theme-modal');
    const themeOptions = document.querySelectorAll('[data-set-theme]');
    const colorPicker = document.getElementById('accent-color-picker');

    // Open/Close Modal
    themeBtn.addEventListener('click', () => modal.classList.add('active'));
    closeThemeBtn.addEventListener('click', () => modal.classList.remove('active'));

    // Close on outside click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('active');
    });

    // Set Theme
    themeOptions.forEach(btn => {
        btn.addEventListener('click', () => {
            const theme = btn.dataset.setTheme;
            setTheme(theme);
            localStorage.setItem('selectedTheme', theme);
        });
    });

    // Custom Color
    colorPicker.addEventListener('input', (e) => {
        document.documentElement.style.setProperty('--primary-color', e.target.value);
        localStorage.setItem('customColor', e.target.value);
    });

    // Load saved settings
    const savedTheme = localStorage.getItem('selectedTheme');
    const savedColor = localStorage.getItem('customColor');

    if (savedTheme) setTheme(savedTheme);
    if (savedColor) {
        document.documentElement.style.setProperty('--primary-color', savedColor);
        colorPicker.value = savedColor;
    }
}

function setTheme(themeName) {
    document.body.setAttribute('data-theme', themeName);
    // Reset custom color if switching specific themes might look bad, 
    // but here we keep user preference as override.
}

/* --- Mobile Menu --- */
function initMobileMenu() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = navLinks.classList.contains('active') ? 'ph-x' : 'ph-list';
            menuBtn.querySelector('i').className = `ph ${icon}`;
        });
    }

    // Close menu when link clicked
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuBtn.querySelector('i').className = 'ph ph-list';
        });
    });
}
