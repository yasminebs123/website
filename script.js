document.addEventListener('DOMContentLoaded', function() {
    const filterOptions = document.querySelector(".filter-options");
    const leftArrow = document.querySelector(".arrow.left");
    const rightArrow = document.querySelector(".arrow.right");
    let animationPaused = false;
    let manualScroll = false;
    
    // Clone content for seamless animation
    const originalContent = filterOptions.innerHTML;
    filterOptions.innerHTML += originalContent;
    
    // Pause animation on hover
    filterOptions.addEventListener('mouseenter', () => {
        if (!manualScroll) {
            filterOptions.style.animationPlayState = 'paused';
            animationPaused = true;
        }
    });
    
    // Resume animation when not hovering
    filterOptions.addEventListener('mouseleave', () => {
        if (!manualScroll && animationPaused) {
            filterOptions.style.animationPlayState = 'running';
            animationPaused = false;
        }
    });
    
    // Left arrow functionality
    leftArrow.addEventListener("click", () => {
        manualScroll = true;
        filterOptions.style.animationPlayState = "paused";
        animationPaused = true;
        
        // Scroll manually
        const scrollAmount = 200;
        const currentScroll = parseInt(filterOptions.style.transform?.split('translateX(')[1]?.split('%)')[0]) || 0;
        const newScroll = Math.min(0, currentScroll + 10);
        
        filterOptions.style.transform = `translateX(${newScroll}%)`;
        
        // Resume animation after 3 seconds
        setTimeout(() => {
            manualScroll = false;
            animationPaused = false;
            filterOptions.style.animationPlayState = "running";
            filterOptions.style.transform = 'none';
        }, 3000);
    });
    
    // Right arrow functionality
    rightArrow.addEventListener("click", () => {
        manualScroll = true;
        filterOptions.style.animationPlayState = "paused";
        animationPaused = true;
        
        // Scroll manually
        const scrollAmount = 200;
        const currentScroll = parseInt(filterOptions.style.transform?.split('translateX(')[1]?.split('%)')[0]) || 0;
        const newScroll = Math.max(-100, currentScroll - 10);
        
        filterOptions.style.transform = `translateX(${newScroll}%)`;
        
        // Resume animation after 3 seconds
        setTimeout(() => {
            manualScroll = false;
            animationPaused = false;
            filterOptions.style.animationPlayState = "running";
            filterOptions.style.transform = 'none';
        }, 3000);
    });
    
    // Reset animation when it ends to create seamless loop
    filterOptions.addEventListener('animationiteration', () => {
        // This ensures the animation continues smoothly without jumps
        if (!manualScroll) {
            filterOptions.style.transform = 'none';
        }
    });
    
    // Filter buttons functionality
    document.querySelectorAll('.filter-btn').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // Remove active class from all buttons
                document.querySelectorAll('.filter-btn').forEach(btn => {
                    btn.classList.remove('active');
                });
                
                // Add active class to clicked button
                this.classList.add('active');
                
                // Scroll to target element
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });
});

 // Simple animation on scroll
 document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.animate-text, .animate-image');
    
    // Initially hide elements
    animatedElements.forEach(el => {
        el.style.opacity = '0';
    });
    
    // Trigger animations with slight delay
    setTimeout(() => {
        animatedElements.forEach(el => {
            el.style.opacity = '1';
        });
    }, 100);
});