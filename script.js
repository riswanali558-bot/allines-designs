document.addEventListener("DOMContentLoaded", () => {
    
    // Target animation engine components
    const animatedElements = document.querySelectorAll('.pop-up, .pop-down');

    // High precision scroll parameters
    const animationOptions = {
        threshold: 0.12, 
        rootMargin: "0px 0px -30px 0px" 
    };

    const revealOnScrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Engage hardware accelerated styling transitions
                entry.target.classList.add('show');
                
                // Release element resource targeting post-render
                observer.unobserve(entry.target);
            }
        });
    }, animationOptions);

    // Initial deployment of animation cycles
    animatedElements.forEach(element => {
        revealOnScrollObserver.observe(element);
    });
});