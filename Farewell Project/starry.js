// Starry background script extracted from pages
function createSparkles() {
    const container = document.getElementById('bgSparkle');
    if (!container) {
        console.warn('bgSparkle container not found');
        return;
    }
    
    for (let i = 0; i < 80; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = `${Math.random() * 100}%`;
        sparkle.style.top = `${Math.random() * 100}%`;
        sparkle.style.animationDelay = `${Math.random() * 5}s`;
        sparkle.style.animationDuration = `${2 + Math.random() * 3}s`;
        container.appendChild(sparkle);
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    createSparkles();
});
