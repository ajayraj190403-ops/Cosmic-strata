// Register GSAP Plugins
gsap.registerPlugin(ScrollTrigger);

// 1. Lenis Smooth Scroll Initialization
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smooth: true
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// 2. ScrollTrigger Global Text/Card Reveals
gsap.utils.toArray('.gs-reveal').forEach(function(elem) {
    gsap.fromTo(elem, 
        { y: 50, opacity: 0 }, 
        {
            y: 0, 
            opacity: 1, 
            duration: 1, 
            ease: "power3.out",
            scrollTrigger: {
                trigger: elem,
                start: "top 85%", // Reveal when element is 85% down viewport
                toggleActions: "play none none reverse"
            }
        }
    );
});

// 3. Dynamic Canvas Particle Background Engine
const canvas = document.getElementById('ambient-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let currentColor = '#00f3ff'; // Default start color

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
        this.opacity = Math.random() * 0.5 + 0.1;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = currentColor;
        ctx.globalAlpha = this.opacity;
        ctx.fill();
    }
}

function initParticles() {
    particles = [];
    for (let i = 0; i < 100; i++) {
        particles.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animateParticles);
}
initParticles();
animateParticles();

// Change Particle Color based on active section
gsap.utils.toArray('.chapter-section').forEach(section => {
    ScrollTrigger.create({
        trigger: section,
        start: "top center",
        end: "bottom center",
        onEnter: () => currentColor = section.getAttribute('data-color'),
        onEnterBack: () => currentColor = section.getAttribute('data-color')
    });
});

// 4. Chapter 1: Ionizing Strike Interaction
const btnIonize = document.getElementById('btn-ionize');
const electron = document.getElementById('electron');
const beam = document.getElementById('radiation-beam');
const ionStatus = document.getElementById('ion-status');
let isIonized = false;

// CSS base electron orbit animation setup
gsap.set(electron, { transformOrigin: "0px 64px" }); // orbit radius roughly
const orbitAnim = gsap.to(electron, { rotation: 360, duration: 4, repeat: -1, ease: "linear" });

btnIonize.addEventListener('click', () => {
    if(isIonized) return;
    isIonized = true;
    
    // Animate beam
    gsap.fromTo(beam, 
        { opacity: 1, x: 0 },
        { x: 200, duration: 0.2, ease: "power1.in", onComplete: () => {
            beam.style.opacity = 0;
            
            // Strike effect
            orbitAnim.kill();
            gsap.to(electron, {
                x: "+=300", 
                y: "-=200", 
                opacity: 0, 
                duration: 0.5, 
                ease: "power2.out",
                backgroundColor: "#ff5500"
            });
            
            ionStatus.innerText = "STATUS: IONIZED (UNSTABLE)";
            ionStatus.classList.replace('text-green-500', 'text-red-500');
            btnIonize.innerText = "ATOM DESTABILIZED";
            btnIonize.style.opacity = 0.5;
            btnIonize.style.cursor = "not-allowed";
        }}
    );
});

// 5. Chapter 2: Fission vs Fusion Bars
ScrollTrigger.create({
    trigger: "#ch2",
    start: "top 60%",
    onEnter: () => {
        gsap.to("#bar-fission", { width: "10%", duration: 2, ease: "power4.out" });
        gsap.to("#bar-fusion", { width: "100%", duration: 2, ease: "power4.out", delay: 0.2 });
    }
});

// 6. Chapter 3: Antimatter Annihilation Interaction
const btnAnnihilate = document.getElementById('btn-annihilate');
const matter = document.getElementById('matter-particle');
const antimatter = document.getElementById('antimatter-particle');
const flash = document.getElementById('annihilation-flash');
let isAnnihilated = false;

btnAnnihilate.addEventListener('click', () => {
    if(isAnnihilated) return;
    isAnnihilated = true;
    btnAnnihilate.style.opacity = 0;

    // Bring particles together
    gsap.to([matter, antimatter], {
        x: (index) => index === 0 ? 60 : -60, // Move to center
        duration: 1,
        ease: "power2.in",
        onComplete: () => {
            // Hide particles
            gsap.set([matter, antimatter], { opacity: 0 });
            
            // Trigger Flash
            gsap.fromTo(flash, 
                { opacity: 1, backgroundColor: "#ffffff" },
                { opacity: 0, duration: 2, ease: "power2.out" }
            );

            // Change Text
            setTimeout(() => {
                btnAnnihilate.innerText = "100% MASS CONVERTED";
                btnAnnihilate.style.pointerEvents = "none";
                gsap.to(btnAnnihilate, { opacity: 1, duration: 1 });
            }, 1000);
        }
    });
});

// 7. Chapter 5: Dark Matter / Energy Parallax effect
gsap.to("#dm-side", {
    backgroundPosition: "50px 50px",
    ease: "none",
    scrollTrigger: { trigger: "#ch5", start: "top bottom", end: "bottom top", scrub: 1 }
});
gsap.to("#de-side", {
    backgroundSize: "200%",
    ease: "none",
    scrollTrigger: { trigger: "#ch5", start: "top bottom", end: "bottom top", scrub: 1 }
});
