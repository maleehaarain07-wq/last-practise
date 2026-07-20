document.addEventListener('DOMContentLoaded', () => {

    // --- AOS Animation Init ---
    AOS.init({
        once: true, // whether animation should happen only once - while scrolling down
        offset: 100, // offset (in px) from the original trigger point
        easing: 'ease-out-cubic',
    });

    // --- Hero Slider Logic ---
    const slides = document.querySelectorAll('.slideshow-img');
    let currentSlide = 0;
    const slideInterval = 4000;

    function nextSlide() {
        if(slides.length === 0) return;
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }

    if(slides.length > 0) {
        setInterval(nextSlide, slideInterval);
    }

    // --- Number Count Up Animation (Live Impact) ---
    const counters = document.querySelectorAll('.count-up');
    
    const animateCounters = (element) => {
        const updateCount = () => {
            const target = +element.getAttribute('data-target') || 0;
            let count = +element.innerText.replace(/,/g, '');
            if (isNaN(count)) count = 0;
            const inc = target / 50; // Speed divider
            
            if (count < target) {
                element.innerText = Math.ceil(count + inc).toLocaleString();
                setTimeout(updateCount, 30);
            } else {
                element.innerText = target.toLocaleString();
            }
        };
        updateCount();
    }

    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const countersInView = entry.target.querySelectorAll('.count-up');
                countersInView.forEach(counter => animateCounters(counter));
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    const sectionsWithCounters = document.querySelectorAll('.modern-hero, .stats-section');
    sectionsWithCounters.forEach(section => statsObserver.observe(section));

    // --- Theme Toggle ---
    const themeToggleBtn = document.getElementById('themeToggle');
    const body = document.body;
    const icon = themeToggleBtn.querySelector('i');
    
    // Check local storage for theme
    const currentTheme = localStorage.getItem('theme') || 'dark'; // Default to dark
    body.setAttribute('data-theme', currentTheme);
    updateThemeIcon(currentTheme);
    initParticles(currentTheme);

    themeToggleBtn.addEventListener('click', () => {
        const newTheme = body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
        
        // Re-init particles based on theme
        if(window.pJSDom && window.pJSDom.length > 0) {
            window.pJSDom[0].pJS.fn.vendors.destroypJS();
            window.pJSDom = [];
        }
        initParticles(newTheme);
    });

    function updateThemeIcon(theme) {
        if(theme === 'dark') {
            icon.className = 'fa-solid fa-sun';
            const p = document.getElementById('particles-js');
            if(p) p.style.opacity = '1';
        } else {
            icon.className = 'fa-solid fa-moon';
            const p = document.getElementById('particles-js');
            if(p) p.style.opacity = '0.1'; // Faint in light mode
        }
    }

    // --- Mobile Menu ---
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const closeMenuBtn = document.querySelector('.close-menu-btn');
    const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-links a');

    if(mobileMenuBtn && closeMenuBtn && mobileMenuOverlay) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuOverlay.classList.add('active');
        });

        closeMenuBtn.addEventListener('click', () => {
            mobileMenuOverlay.classList.remove('active');
        });

        mobileNavLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuOverlay.classList.remove('active');
            });
        });
    }

    // --- Header Scroll Effect ---
    const header = document.querySelector('.luxury-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.padding = '0';
            header.style.background = 'var(--bg-secondary)';
        } else {
            header.style.padding = '10px 0';
            header.style.background = 'var(--header-bg)';
        }
    });

    // --- Particle.js Glitter Effect ---
    function initParticles(theme) {
        // Only show intense glitter in dark mode
        const color = theme === 'dark' ? '#c9a26d' : '#b38b59'; // Gold color
        const number = theme === 'dark' ? 120 : 40;
        const speed = theme === 'dark' ? 5 : 2; // Fast in dark mode

        if(typeof particlesJS !== 'undefined') {
            particlesJS('particles-js', {
                "particles": {
                    "number": {
                        "value": number,
                        "density": {
                            "enable": true,
                            "value_area": 800
                        }
                    },
                    "color": {
                        "value": color
                    },
                    "shape": {
                        "type": "circle",
                    },
                    "opacity": {
                        "value": 0.8,
                        "random": true,
                        "anim": {
                            "enable": true,
                            "speed": 1,
                            "opacity_min": 0.1,
                            "sync": false
                        }
                    },
                    "size": {
                        "value": 3,
                        "random": true,
                        "anim": {
                            "enable": true,
                            "speed": 2,
                            "size_min": 0.1,
                            "sync": false
                        }
                    },
                    "line_linked": {
                        "enable": false // Glitter, no lines
                    },
                    "move": {
                        "enable": true,
                        "speed": speed,
                        "direction": "top", // Move upwards like rising sparks
                        "random": true,
                        "straight": false,
                        "out_mode": "out",
                        "bounce": false,
                    }
                },
                "interactivity": {
                    "detect_on": "canvas",
                    "events": {
                        "onhover": {
                            "enable": true,
                            "mode": "bubble"
                        },
                        "onclick": {
                            "enable": true,
                            "mode": "repulse"
                        },
                        "resize": true
                    },
                    "modes": {
                        "bubble": {
                            "distance": 250,
                            "size": 0,
                            "duration": 2,
                            "opacity": 0,
                            "speed": 3
                        },
                        "repulse": {
                            "distance": 400,
                            "duration": 0.4
                        }
                    }
                },
                "retina_detect": true
            });
        }
    }
});

// --- Modal Functions (Global Scope) ---
function openDonateModal() {
    document.getElementById('donateModal').classList.add('active');
}

function closeDonateModal() {
    document.getElementById('donateModal').classList.remove('active');
}

// Close modal when clicking outside the card
document.getElementById('donateModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeDonateModal();
    }
});

// --- Deep Research Content Data ---
const projectData = {
    flood: {
        title: "Emergency Flood & Disaster Relief",
        image: "pl.jpg",
        content: `
            <p><strong>The Reality on the Ground:</strong> When the catastrophic monsoon floods hit rural Sindh and Balochistan, entire villages were submerged. Families lost their mud houses, their livestock, and their entire livelihoods overnight.</p>
            <p><strong>Our Intervention:</strong> Bilqees Razia Laghari Welfare Trust deployed teams directly into the hardest-hit zones using small boats and life jackets (as seen in the photo). Our relief operations focus on:</p>
            <ul>
                <li><strong>Immediate Rescue:</strong> Evacuating vulnerable individuals, including the elderly and children, from heavily flooded areas.</li>
                <li><strong>Emergency Shelter & Food:</strong> Providing waterproof tents, mosquito nets, and cooked meals to those displaced on highways and high ground.</li>
                <li><strong>Medical Assistance:</strong> Setting up mobile clinics to prevent the outbreak of waterborne diseases like cholera, malaria, and dengue, which spike immediately after floods.</li>
            </ul>
            <p>Your support allows us to reach these remote areas where government aid often struggles to penetrate.</p>
        `
    },
    eye: {
        title: "Surgical Eye Camps in Rural Areas",
        image: "pk.jpg",
        content: `
            <p><strong>The Reality on the Ground:</strong> Thousands of elderly men and women in rural Pakistan suffer from preventable blindness, primarily due to cataracts. Due to extreme poverty and lack of local healthcare infrastructure, a simple 15-minute surgery is completely out of their reach.</p>
            <p><strong>Our Intervention:</strong> We bring world-class ophthalmic care directly to their doorstep.</p>
            <ul>
                <li><strong>State-of-the-art Equipment:</strong> We transport specialized surgical microscopes and sterilization equipment to rural medical camps.</li>
                <li><strong>Free Phacoemulsification Surgeries:</strong> Highly qualified, volunteer eye surgeons perform free, painless surgeries and implant intraocular lenses.</li>
                <li><strong>Post-Op Care:</strong> Patients are provided with dark glasses, eye drops, and a follow-up schedule to ensure perfect recovery.</li>
            </ul>
            <p>Seeing an elderly grandmother look at her grandchildren clearly for the first time in years is the true reward of this initiative.</p>
        `
    },
    ration: {
        title: "Ration & Food Distribution",
        image: "rashan.jpg",
        content: `
            <p><strong>The Reality on the Ground:</strong> Inflation and economic instability have severely impacted daily wage earners. Widows, orphans, and daily laborers often face the grim reality of not knowing where their next meal will come from.</p>
            <p><strong>Our Intervention:</strong> Our Ration Distribution Program is designed to provide food security with dignity.</p>
            <ul>
                <li><strong>Monthly Heavy Bags:</strong> We distribute comprehensive ration packs that include 20kg of premium flour, 5kg of rice, sugar, high-quality cooking oil, lentils, and tea.</li>
                <li><strong>Door-to-Door Delivery:</strong> To preserve the dignity of the families (especially widows who cannot stand in lines), our volunteers often deliver these heavy bags directly to their homes using local transport.</li>
                <li><strong>Ramadan & Eid Drives:</strong> Special distributions are carried out during holy months to ensure everyone can partake in the blessings without worry.</li>
            </ul>
        `
    },
    community: {
        title: "Community Support & Engagement",
        image: "po.jpg",
        content: `
            <p><strong>The Reality on the Ground:</strong> True welfare is not just about giving handouts; it's about listening, understanding, and solving deeply rooted community problems. Many rural communities feel ignored and disconnected from the modern world.</p>
            <p><strong>Our Intervention:</strong> We believe in sitting on the ground with the people. As seen in the photo, our representatives engage directly with locals.</p>
            <ul>
                <li><strong>Needs Assessment:</strong> We hold open community sessions (Jirgas/Kachehris) to hear directly from the locals about their most pressing issues—be it a broken hand pump, a collapsed school roof, or a medical emergency.</li>
                <li><strong>Empowerment:</strong> We guide communities on hygiene, women's health, and the importance of education, providing them the tools to uplift themselves.</li>
            </ul>
            <p>This grassroots connection ensures our projects are always exactly what the community needs, not just what we think they need.</p>
        `
    },
    navy: {
        title: "Collaborative Medical Camps (Pakistan Navy)",
        image: "sir.jpg",
        content: `
            <p><strong>The Reality on the Ground:</strong> Certain coastal and deeply remote rural areas are inaccessible to standard medical NGOs. These areas suffer from chronic malnutrition, skin diseases, and a lack of maternal care.</p>
            <p><strong>Our Intervention:</strong> To reach these difficult terrains, Bilqees Razia Laghari Welfare Trust proudly collaborates with institutions like the <strong>Pakistan Navy</strong>.</p>
            <ul>
                <li><strong>Massive Scale:</strong> These joint camps treat thousands of patients in a single day, a feat only possible with military-level logistics and our dedicated medical volunteers.</li>
                <li><strong>Comprehensive Diagnostics:</strong> We provide on-the-spot lab testing, ultrasound facilities, and free pharmacies stocked with essential medicines.</li>
                <li><strong>Specialist Care:</strong> General physicians, gynecologists, and pediatricians work side-by-side to provide holistic care to underserved families.</li>
            </ul>
            <p>This powerful collaboration multiplies our impact and ensures that no corner of the country is left without care.</p>
        `
    }
};

// --- Project Modal Functions ---
const projectModal = document.getElementById('projectModal');
const projectModalImg = document.getElementById('projectModalImg');
const projectModalTitle = document.getElementById('projectModalTitle');
const projectModalText = document.getElementById('projectModalText');

function openProjectModal(projectId) {
    const data = projectData[projectId];
    if (data) {
        projectModalImg.src = data.image;
        projectModalTitle.textContent = data.title;
        projectModalText.innerHTML = data.content;
        projectModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }
}

function closeProjectModal() {
    projectModal.classList.remove('active');
    document.body.style.overflow = 'auto'; // Restore scrolling
}

// Close modal when clicking outside the card
if (projectModal) {
    projectModal.addEventListener('click', (e) => {
        if (e.target === projectModal) {
            closeProjectModal();
        }
    });
}

// --- Custom Language Modal Logic (Static Fast Load) ---
const customLangBtn = document.getElementById('customLangBtn');
const langModal = document.getElementById('langModal');
const langSearch = document.getElementById('langSearch');
const langOptions = document.querySelectorAll('.lang-option');

if (customLangBtn && langModal) {
    customLangBtn.addEventListener('click', () => {
        langModal.classList.add('active');
        if(langSearch) {
            langSearch.value = '';
            langSearch.focus();
        }
        langOptions.forEach(btn => btn.style.display = 'block');
    });

    if(langSearch) {
        langSearch.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            langOptions.forEach(btn => {
                const text = btn.textContent.toLowerCase();
                if (text.includes(term)) {
                    btn.style.display = 'block';
                } else {
                    btn.style.display = 'none';
                }
            });
        });
    }

    langOptions.forEach(btn => {
        btn.addEventListener('click', () => {
            const langCode = btn.getAttribute('data-lang');
            const googleSelect = document.querySelector('.goog-te-combo');
            
            if (googleSelect) {
                // Set the value
                googleSelect.value = langCode;
                
                // Dispatch native events to force Google to recognize the change
                // This is 100% reliable even on local file:// links
                if (typeof Event === 'function') {
                    googleSelect.dispatchEvent(new Event('change', { bubbles: true }));
                } else {
                    const event = document.createEvent('HTMLEvents');
                    event.initEvent('change', true, false);
                    googleSelect.dispatchEvent(event);
                }
            } else {
                alert("Google Translate is still loading. Please wait a few seconds and try again.");
            }
            
            langModal.classList.remove('active');
        });
    });

    langModal.addEventListener('click', (e) => {
        if (e.target === langModal) {
            langModal.classList.remove('active');
        }
    });
}
