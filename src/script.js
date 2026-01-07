// Profile data with multiple images
const profiles = [
    {
        name: "Debasish",
        age: 21,
        images: [
            "./documents/Debasish.jpeg",
            "./documents/Debasish2.jpeg", 
            "./documents/Debasish3.jpeg",
            "./documents/Debasish4.jpeg",
        ]
    }
];

let currentProfile = 0;
let currentImageIndex = 0;

// Get elements
const profileCard = document.getElementById('profileCard');
const profileImage = document.getElementById('profileImage');

// Create carousel indicators
function createCarouselIndicators(imageCount) {
    // Remove existing indicators
    const existingIndicators = document.querySelector('.carousel-indicators');
    if (existingIndicators) {
        existingIndicators.remove();
    }

    // Create new indicators container
    const indicatorsContainer = document.createElement('div');
    indicatorsContainer.className = 'carousel-indicators absolute top-4 left-0 right-0 flex justify-center gap-1 px-4 z-10';
    
    for (let i = 0; i < imageCount; i++) {
        const indicator = document.createElement('div');
        indicator.className = `flex-1 h-1 rounded-full transition-all ${i === 0 ? 'bg-white' : 'bg-white/40'}`;
        indicator.dataset.index = i;       
        indicatorsContainer.appendChild(indicator);
    }
    
    profileCard.insertBefore(indicatorsContainer, profileCard.firstChild);

    createNavigationButtons();

}



// Update carousel indicators
function updateIndicators(activeIndex) {
    const indicators = document.querySelectorAll('.carousel-indicators > div');
    indicators.forEach((indicator, index) => {
        if (index === activeIndex) {
            indicator.className = 'flex-1 h-1 rounded-full transition-all bg-white';
        } else {
            indicator.className = 'flex-1 h-1 rounded-full transition-all bg-white/40';
        }
    });
}

// Navigate to specific image
function goToImage(index) {
    const profile = profiles[currentProfile];
    if (index >= 0 && index < profile.images.length) {
        currentImageIndex = index;
        profileImage.src = profile.images[currentImageIndex];
        updateIndicators(currentImageIndex);
    }
}

// Next image
function nextImage() {
    const profile = profiles[currentProfile];
    if (currentImageIndex < profile.images.length - 1) {
        goToImage(currentImageIndex + 1);
    }
}

// Previous image
function prevImage() {
    if (currentImageIndex > 0) {
        goToImage(currentImageIndex - 1);
    }
}

// Initialize carousel
function initializeCarousel() {
    const profile = profiles[currentProfile];
    createCarouselIndicators(profile.images.length);
    profileImage.src = profile.images[0];
    currentImageIndex = 0;
}

// Add click zones for navigation
profileCard.addEventListener('click', (e) => {
    // Don't trigger if clicking on buttons
    if (e.target.closest('button')) return;
    
    const rect = profileCard.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const cardWidth = rect.width;
    
    // Left third = previous, right two-thirds = next
    if (clickX < cardWidth / 3) {
        prevImage();
    } else {
        nextImage();
    }
});

// Swipe support for touch devices
let touchStartX = 0;
let touchEndX = 0;

profileCard.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

profileCard.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swiped left - next image
            nextImage();
        } else {
            // Swiped right - previous image
            prevImage();
        }
    }
}

const matchesTab = document.getElementById("matchesTab");
const messageTab = document.getElementById("messageTab");
const matchesContent = document.getElementById("matchesContent");
const messageContent = document.getElementById("messageContent");
      
      matchesTab.addEventListener("click", () => {
      matchesContent.classList.remove("hidden");
      messageContent.classList.add("hidden");

      matchesTab.classList.add("text-white", "border-pink-500");
      matchesTab.classList.remove("text-gray-400");

      messageTab.classList.remove("text-white", "border-pink-500");
      messageTab.classList.add("text-gray-400");
    });

    messageTab.addEventListener("click", () => {
      messageContent.classList.remove("hidden");
      matchesContent.classList.add("hidden");

      messageTab.classList.add("text-white", "border-pink-500");
      messageTab.classList.remove("text-gray-400");

      matchesTab.classList.remove("text-white", "border-pink-500");
      matchesTab.classList.add("text-gray-400");
    });

// like button animation
const likeButtons = document.querySelectorAll('button');
const likeButton = Array.from(likeButtons).find(btn => {
    const svg = btn.querySelector('svg');
    return svg && svg.classList.contains('fill-green-400');
});

let isLiked = false;

if (likeButton) {
    const heartSvg = likeButton.querySelector('svg');
    
    likeButton.addEventListener('click', (e) => {
        e.stopPropagation();
        
        if (!isLiked) {
            // Like animation
            isLiked = true;
            
            // Change color immediately
            heartSvg.classList.remove('fill-green-400');
            heartSvg.classList.add('fill-red-500');
            
            // Create burst effect FIRST
            createTwitterBurst(likeButton);
            
            // Then animate the heart with Twitter's exact timing
            heartSvg.animate([
                { transform: 'scale(0)' },
                { transform: 'scale(1.3)', offset: 0.5 },
                { transform: 'scale(1)' }
            ], {
                duration: 400,
                easing: 'ease-out'
            });
            
            // Background circle pulse
            likeButton.animate([
                { 
                    backgroundColor: 'rgb(31, 41, 55)',
                    transform: 'scale(1)' 
                },
                { 
                    backgroundColor: 'rgba(239, 68, 68, 0.2)',
                    transform: 'scale(1.1)',
                    offset: 0.3
                },
                { 
                    backgroundColor: 'rgb(31, 41, 55)',
                    transform: 'scale(1)' 
                }
            ], {
                duration: 400,
                easing: 'ease-out'
            });
            
        } else {
            // Unlike animation (simple fade)
            isLiked = false;
            
            heartSvg.animate([
                { transform: 'scale(1)' },
                { transform: 'scale(0.8)', offset: 0.5 },
                { transform: 'scale(1)' }
            ], {
                duration: 200,
                easing: 'ease-in-out'
            });
            
            setTimeout(() => {
                heartSvg.classList.remove('fill-red-500');
                heartSvg.classList.add('fill-green-400');
            }, 100);
        }
    });
}

// Create exact Twitter burst effect
function createTwitterBurst(button) {
    const rect = button.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Twitter uses circles at specific angles
    const circles = [
        { angle: 0, color: '#E0245E', size: 4, distance: 35 },
        { angle: 45, color: '#E0245E', size: 3, distance: 30 },
        { angle: 90, color: '#794BC4', size: 4, distance: 35 },
        { angle: 135, color: '#794BC4', size: 3, distance: 30 },
        { angle: 180, color: '#17BF63', size: 4, distance: 35 },
        { angle: 225, color: '#17BF63', size: 3, distance: 30 },
        { angle: 270, color: '#1DA1F2', size: 4, distance: 35 },
        { angle: 315, color: '#1DA1F2', size: 3, distance: 30 }
    ];
    
    circles.forEach(circle => {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.width = circle.size + 'px';
        particle.style.height = circle.size + 'px';
        particle.style.borderRadius = '50%';
        particle.style.backgroundColor = circle.color;
        particle.style.left = centerX + 'px';
        particle.style.top = centerY + 'px';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';
        
        document.body.appendChild(particle);
        
        const angleRad = (circle.angle * Math.PI) / 180;
        const tx = Math.cos(angleRad) * circle.distance;
        const ty = Math.sin(angleRad) * circle.distance;
        
        // Twitter's exact animation timing
        particle.animate([
            { 
                transform: 'translate(-50%, -50%) translate(0, 0) scale(0)',
                opacity: 1
            },
            { 
                transform: `translate(-50%, -50%) translate(${tx * 0.6}px, ${ty * 0.6}px) scale(1)`,
                opacity: 1,
                offset: 0.3
            },
            { 
                transform: `translate(-50%, -50%) translate(${tx}px, ${ty}px) scale(1)`,
                opacity: 0
            }
        ], {
            duration: 400,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        }).onfinish = () => particle.remove();
    });
    
    // Inner ring effect
    const ring = document.createElement('div');
    ring.style.position = 'fixed';
    ring.style.width = '40px';
    ring.style.height = '40px';
    ring.style.borderRadius = '50%';
    ring.style.border = '2px solid rgba(224, 36, 94, 0.6)';
    ring.style.left = centerX + 'px';
    ring.style.top = centerY + 'px';
    ring.style.pointerEvents = 'none';
    ring.style.zIndex = '9999';
    ring.style.transform = 'translate(-50%, -50%)';
    
    document.body.appendChild(ring);
    
    ring.animate([
        { 
            transform: 'translate(-50%, -50%) scale(0.5)',
            opacity: 0.8
        },
        { 
            transform: 'translate(-50%, -50%) scale(1.2)',
            opacity: 0
        }
    ], {
        duration: 400,
        easing: 'ease-out'
    }).onfinish = () => ring.remove();
}



initializeCarousel();