// --- Theme Toggle Logic ---
const themeToggleBtn = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;
const moonIcon = document.getElementById('moon-icon');
const sunIcon = document.getElementById('sun-icon');

// Fetch saved theme or default to dark
const savedTheme = localStorage.getItem('theme') || 'dark';
htmlElement.setAttribute('data-theme', savedTheme);
updateIcons(savedTheme);

themeToggleBtn.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateIcons(newTheme);
});

function updateIcons(theme) {
    if (theme === 'dark') {
        moonIcon.classList.add('active');
        sunIcon.classList.remove('active');
    } else {
        sunIcon.classList.add('active');
        moonIcon.classList.remove('active');
    }
}

// --- Scroll Reveal Animations ---
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            // We do not unobserve here so the animation plays smoothly if they scroll back up
        }
    });
}, observerOptions);

const hiddenElements = document.querySelectorAll('.hidden');
hiddenElements.forEach((el) => observer.observe(el));

// --- Video Hover Playback Logic ---
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    const video = card.querySelector('.hover-video');
    
    if(video) {
        // Play video when mouse enters the card
        card.addEventListener('mouseenter', () => {
            // Promise catch prevents browser errors if autoplay is strictly blocked
            video.play().catch(error => {
                console.log("Video autoplay blocked by browser.");
            });
        });

        // Pause and reset video when mouse leaves
        card.addEventListener('mouseleave', () => {
            video.pause();
            // Reset to beginning so it restarts fresh next time
            video.currentTime = 0; 
        });
    }
});