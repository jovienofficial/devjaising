// Initialize Lenis Smooth Scroll
const lenis = new Lenis({
    duration: 1.5,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// Hero Sequence Animation
const canvas = document.getElementById('sequence-canvas');
const context = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const frameCount = 52;
const currentFrame = (index) => `./images/sequence/ezgif-frame-${(index + 1).toString().padStart(3, '0')}.jpg`;

const images = [];
const sequence = {
    frame: 0
};

// Preload Images
let loadedImagesCount = 0;
const preloadImages = () => {
    return new Promise((resolve) => {
        for (let i = 0; i < frameCount; i++) {
            const img = new Image();
            img.src = currentFrame(i);
            img.onload = () => {
                loadedImagesCount++;
                if (loadedImagesCount === frameCount) {
                    resolve();
                }
            };
            images.push(img);
        }
    });
};

const render = () => {
    const img = images[sequence.frame];
    if (!img) return;

    // Maintain aspect ratio and cover canvas
    const canvasRatio = canvas.width / canvas.height;
    const imgRatio = img.width / img.height;

    let drawWidth, drawHeight, offsetX, offsetY;

    if (canvasRatio > imgRatio) {
        drawWidth = canvas.width;
        drawHeight = canvas.width / imgRatio;
        offsetX = 0;
        offsetY = (canvas.height - drawHeight) / 2;
    } else {
        drawWidth = canvas.height * imgRatio;
        drawHeight = canvas.height;
        offsetX = (canvas.width - drawWidth) / 2;
        offsetY = 0;
    }

    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
};

// Start initialization
preloadImages().then(() => {
    // Printing Press Loader Animation
    const loaderTl = gsap.timeline();

    loaderTl.to('.letter', {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.2,
        stagger: 0.1,
        ease: 'power4.in'
    })
        .to('.loader-sub', {
            opacity: 1,
            duration: 1
        })
        .to('#loader', {
            yPercent: -100,
            duration: 1.5,
            ease: 'expo.inOut',
            delay: 0.5,
            onComplete: () => {
                document.getElementById('loader').style.display = 'none';
            }
        });

    // Hero Text Entry
    const heroTl = gsap.timeline({ delay: 2 }); // Wait for loader

    heroTl.from('.masthead', {
        width: 0,
        opacity: 0,
        duration: 1.5,
        ease: 'power4.inOut'
    })
        .from('.hero-title', {
            opacity: 0,
            y: 40,
            duration: 1.2,
            ease: 'power4.out'
        }, "-=0.5")
        .from('.volume-info, .hero-subtitle', {
            opacity: 0,
            duration: 0.8
        }, "-=0.3")
        .from('.scroll-indicator', {
            opacity: 0,
            y: 20
        });

    // Sequence Animation
    gsap.to(sequence, {
        frame: frameCount - 1,
        snap: 'frame',
        ease: 'none',
        scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1,
        },
        onUpdate: render,
    });

    // Hero Content Fade Out
    gsap.to('.hero-content', {
        opacity: 0,
        y: -100,
        scrollTrigger: {
            trigger: '#hero',
            start: '60% top',
            end: '80% top',
            scrub: true,
        }
    });

    // Initial render
    render();
});

// Coffee Stain Animations (Parallax)
gsap.to('.stain-1', {
    y: 200,
    x: 50,
    scrollTrigger: {
        trigger: 'body',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 2
    }
});

gsap.to('.stain-2', {
    y: -150,
    x: -30,
    scrollTrigger: {
        trigger: 'body',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.5
    }
});

// Resize Handling
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    render();
});

// Reveal Animations for Sections
gsap.utils.toArray('.section').forEach((section) => {
    // Lead Editorial Reveal
    if (section.classList.contains('about-editorial')) {
        gsap.from('.editorial-wrapper > *', {
            opacity: 0,
            y: 50,
            duration: 1.2,
            stagger: 0.2,
            scrollTrigger: {
                trigger: section,
                start: 'top 80%',
            }
        });
    } else {
        // Newspaper Column Parallax & Reveal
        const textCol = section.querySelector('.text-col');
        const imgCol = section.querySelector('.img-col');

        if (textCol) {
            gsap.from(textCol.children, {
                opacity: 0,
                x: -30,
                duration: 1,
                stagger: 0.2,
                scrollTrigger: {
                    trigger: section,
                    start: 'top 75%',
                }
            });

            // Subtle Parallax
            gsap.to(textCol, {
                y: -50,
                scrollTrigger: {
                    trigger: section,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true
                }
            });
        }

        if (imgCol) {
            gsap.from(imgCol, {
                opacity: 0,
                x: 30,
                duration: 1.2,
                scrollTrigger: {
                    trigger: section,
                    start: 'top 70%',
                }
            });

            // Opposite Parallax
            gsap.to(imgCol, {
                y: 50,
                scrollTrigger: {
                    trigger: section,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true
                }
            });
        }
    }
});
