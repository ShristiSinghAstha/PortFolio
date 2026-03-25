/**
 * particles.js – Lightweight canvas particle animation for portfolio background.
 * Particles drift slowly and connect with faint lines when nearby.
 * Respects page visibility to pause when tab is inactive.
 */
(function () {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animFrameId;
    let particles = [];
    const CONFIG = {
        count: 55,             // number of particles
        maxRadius: 2.2,        // max particle radius
        speed: 0.35,           // max drift speed
        lineDistance: 130,     // px distance to draw connecting lines
        lineOpacity: 0.12,     // max connecting line opacity
        particleOpacity: 0.55, // particle base opacity
    };

    /* ------------------------------------------------------------------ */
    /* Resize canvas to fill window                                         */
    /* ------------------------------------------------------------------ */
    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    /* ------------------------------------------------------------------ */
    /* Particle class                                                        */
    /* ------------------------------------------------------------------ */
    function Particle() {
        this.reset();
    }

    Particle.prototype.reset = function () {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.r = Math.random() * CONFIG.maxRadius + 0.6;
        this.vx = (Math.random() - 0.5) * CONFIG.speed;
        this.vy = (Math.random() - 0.5) * CONFIG.speed;
        // Pick from the accent palette
        const colors = ['#06b6d4', '#8b5cf6', '#ec4899', '#10b981'];
        this.color = colors[Math.floor(Math.random() * colors.length)];
    };

    Particle.prototype.update = function () {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce off edges
        if (this.x < 0 || this.x > canvas.width)  this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
    };

    Particle.prototype.draw = function () {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = CONFIG.particleOpacity;
        ctx.fill();
        ctx.globalAlpha = 1;
    };

    /* ------------------------------------------------------------------ */
    /* Build initial particles                                              */
    /* ------------------------------------------------------------------ */
    function init() {
        particles = [];
        for (let i = 0; i < CONFIG.count; i++) {
            particles.push(new Particle());
        }
    }

    /* ------------------------------------------------------------------ */
    /* Draw connecting lines between nearby particles                       */
    /* ------------------------------------------------------------------ */
    function drawLines() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < CONFIG.lineDistance) {
                    const opacity = (1 - dist / CONFIG.lineDistance) * CONFIG.lineOpacity;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    // Use averaged color (white-ish)
                    ctx.strokeStyle = `rgba(180, 180, 255, ${opacity})`;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            }
        }
    }

    /* ------------------------------------------------------------------ */
    /* Main animation loop                                                  */
    /* ------------------------------------------------------------------ */
    function animate() {
        if (window._particlesPaused) {
            animFrameId = requestAnimationFrame(animate);
            return;
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        drawLines();

        particles.forEach(p => {
            p.update();
            p.draw();
        });

        animFrameId = requestAnimationFrame(animate);
    }

    /* ------------------------------------------------------------------ */
    /* Start                                                                */
    /* ------------------------------------------------------------------ */
    init();
    animate();

    // Also respond to visibility change (belt-and-suspenders alongside script.js)
    document.addEventListener('visibilitychange', () => {
        window._particlesPaused = document.hidden;
    });
})();
