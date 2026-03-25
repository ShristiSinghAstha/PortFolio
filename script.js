document.addEventListener('DOMContentLoaded', () => {

    // 1. Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-link');

    mobileBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when a link is clicked
    navLinksItems.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = mobileBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // 2. Sticky Navbar & Style on Scroll
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Scroll Reveal Animations using Intersection Observer
    const revealElements = document.querySelectorAll('.fade-up, .fade-in');

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function (entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('is-revealed');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // 4. Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 5. Contact Form Submission Handling
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const btn = contactForm.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;

            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            btn.disabled = true;

            setTimeout(() => {
                btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
                contactForm.reset();

                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }

    // 6. Force Download for Resume
    const resumeBtns = document.querySelectorAll('.btn-resume, #downloadCvBtn');
    resumeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault(); // Stop default browser download to prevent duplicates
            
            const originalHtml = btn.innerHTML;
            const isNav = btn.closest('.navbar') !== null;
            
            if (!isNav) {
                btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Downloading...';
            }

            // Fallback for forcing download if needed
            const resumePath = 'assets/resume.png';
            fetch(resumePath)
                .then(response => {
                    if (!response.ok) throw new Error('File not found');
                    return response.blob();
                })
                .then(blob => {
                    const blobUrl = window.URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.style.display = 'none';
                    a.href = blobUrl;
                    a.download = 'Shristi_Singh_Astha_Resume.png';
                    document.body.appendChild(a);
                    a.click();
                    
                    if (!isNav) {
                        setTimeout(() => {
                            document.body.removeChild(a);
                            window.URL.revokeObjectURL(blobUrl);
                            btn.innerHTML = '<i class="fas fa-check"></i> Downloaded!';
                            setTimeout(() => { btn.innerHTML = originalHtml; }, 2000);
                        }, 100);
                    } else {
                        document.body.removeChild(a);
                        window.URL.revokeObjectURL(blobUrl);
                    }
                })
                .catch(() => {
                    // Simple fallback if fetch fails
                    const a = document.createElement('a');
                    a.href = resumePath;
                    a.download = 'Shristi_Singh_Astha_Resume.pdf';
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                    if (!isNav) btn.innerHTML = originalHtml;
                });
        });
    });

    // =========================================================================
    // 7. Dark / Light Theme Toggle
    // =========================================================================
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle ? themeToggle.querySelector('.theme-icon') : null;

    // Apply saved theme immediately on load (before paint to avoid flash)
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        if (themeIcon) themeIcon.textContent = '\u2600\uFE0F'; // sun
    } else {
        document.body.classList.remove('light-mode');
        if (themeIcon) themeIcon.textContent = '\uD83C\uDF19'; // moon
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const isLight = document.body.classList.toggle('light-mode');
            if (themeIcon) {
                themeIcon.textContent = isLight ? '\u2600\uFE0F' : '\uD83C\uDF19';
            }
            localStorage.setItem('portfolio-theme', isLight ? 'light' : 'dark');

            // Spin animation on click
            themeToggle.style.transition = 'transform 0.35s ease';
            themeToggle.style.transform = 'rotate(360deg) scale(1.2)';
            setTimeout(() => {
                themeToggle.style.transform = '';
            }, 350);
        });
    }

    // 8. Pause blob + particle animations when tab is inactive
    // =========================================================================
    const blobs = document.querySelectorAll('.blob');

    document.addEventListener('visibilitychange', () => {
        const state = document.hidden ? 'paused' : 'running';
        blobs.forEach(blob => {
            blob.style.animationPlayState = state;
        });
        // Particle canvas pause is handled inside particles.js via the same event
        window._particlesPaused = document.hidden;
    });

    // 9. Certificate Click Handling
    // =========================================================================
    
    // For Professional Training (Only button is clickable)
    document.querySelectorAll('.training-card .btn-view-cert').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent propagation just in case
            const card = btn.closest('.training-card');
            const fileUrl = card.getAttribute('data-pdf');
            if (fileUrl) {
                window.open(fileUrl, '_blank');
            }
        });
    });

    // For Certificates & Achievements (Entire card remains clickable if no button)
    document.querySelectorAll('.certificates-grid .certificate-card').forEach(card => {
        card.addEventListener('click', () => {
            const fileUrl = card.getAttribute('data-pdf');
            if (fileUrl) {
                window.open(fileUrl, '_blank');
            } else {
                alert('Certificate not available.');
            }
        });
    });

    if(closeBtn) {
        closeBtn.onclick = () => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        };
    }

    // Close on clicking outside the image
    window.addEventListener('click', (e) => {
        if (e.target == modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Close on Escape key
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
});
