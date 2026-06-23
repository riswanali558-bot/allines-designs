document.addEventListener("DOMContentLoaded", () => {
    
    // Select all targeted directional reveal framework components
    const animatedElements = document.querySelectorAll('.pop-up, .pop-down');

    // Threshold setups for accurate viewport positioning intersections
    const animationOptions = {
        threshold: 0.12, 
        rootMargin: "0px 0px -30px 0px" 
    };

    const revealOnScrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Apply 'show' class to initiate smooth hardware-accelerated CSS steps
                entry.target.classList.add('show');
                
                // Unobserve target elements immediately after deployment to optimize resources
                observer.unobserve(entry.target);
            }
        });
    }, animationOptions);

    // Deploy core observer execution loop array
    animatedElements.forEach(element => {
        revealOnScrollObserver.observe(element);
    });
});