document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Initialize AOS
    AOS.init({
        duration: 800,
        once: true,
        offset: 50,
        easing: 'ease-out-cubic'
    });

    // 2. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    const handleScroll = () => {
        if (window.scrollY > 20) {
            navbar.classList.add('shadow-sm', 'bg-white');
            navbar.classList.remove('py-3');
            navbar.classList.add('py-2');
        } else {
            navbar.classList.remove('shadow-sm', 'bg-white');
            navbar.classList.add('py-3');
            navbar.classList.remove('py-2');
        }
    };
    window.addEventListener('scroll', handleScroll);

    // 3. Close Mobile Menu on Click
    const navLinks = document.querySelectorAll('.nav-link');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navbarCollapse.classList.contains('show')) {
                new bootstrap.Collapse(navbarCollapse).hide();
            }
        });
    });

    // 4. Smooth Scrolling with Offset
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // 5. Animated Counters
    const counters = document.querySelectorAll('.counter');
    const speed = 200; // The lower the slower

    const startCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const inc = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 20);
                } else {
                    counter.innerText = target + (target > 100 ? '+' : ''); // Add + for large numbers
                }
            };
            updateCount();
        });
    };

    // Intersection Observer for Counters
    let counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startCounters();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.counter'); 
    if (statsSection) {
        counterObserver.observe(statsSection.closest('section')); 
    }

    // 6. Scroll-Driven Timeline Animation
    const journeySection = document.getElementById('journey');
    const scrollLine = document.getElementById('scrollLine');
    const timelineDots = document.querySelectorAll('.timeline-dot');

    const handleTimelineScroll = () => {
        if (!journeySection || !scrollLine) return;

        const sectionTop = journeySection.offsetTop;
        const sectionHeight = journeySection.offsetHeight;
        const scrollPosition = window.scrollY + window.innerHeight / 2; // Trigger point at mid-screen

        // Calculate progress as a percentage
        let progress = ((scrollPosition - sectionTop) / sectionHeight) * 100;
        
        // Clamp progress between 0 and 100
        progress = Math.max(0, Math.min(progress, 100));
        
        // Update line height
        scrollLine.style.height = `${progress}%`;

        // Update dots state based on progress
        // Assuming 4 items roughly evenly spaced: 0-25%, 25-50%, 50-75%, 75-100%
        // Adjust thresholds based on visual placement if needed
        timelineDots.forEach((dot, index) => {
            // Rough calculation: if progress passes the dot's relative position
            // (index + 1) * (100 / totalItems) - offset
            const threshold = ((index) / timelineDots.length) * 100; 
            
            if (progress > threshold) {
                dot.classList.remove('bg-white');
                dot.classList.add('bg-primary', 'text-white');
                dot.querySelector('i').classList.remove('text-primary');
                dot.querySelector('i').classList.add('text-white');
            } else {
                dot.classList.add('bg-white');
                dot.classList.remove('bg-primary', 'text-white');
                dot.querySelector('i').classList.add('text-primary');
                dot.querySelector('i').classList.remove('text-white');
            }
        });
    };

    window.addEventListener('scroll', handleTimelineScroll);


    // 7. Form Validation
    const form = document.getElementById('bookingForm');
    if (form) {
        form.addEventListener('submit', function (event) {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            } else {
                event.preventDefault(); // Prevent actual submission for demo
                alert('Thank you! Your appointment request has been sent.');
                form.reset();
                form.classList.remove('was-validated');
                return;
            }
            form.classList.add('was-validated');
        }, false);
    }
});
