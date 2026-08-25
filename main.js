// ========== PRELOADER ==========
document.addEventListener('DOMContentLoaded', function() {
    const preloader = document.getElementById('preloader');
    const progressBar = document.getElementById('progress-bar');
    const percentText = document.getElementById('loader-percent');
    const mainContent = document.getElementById('main-content');
    
    if (!preloader || !progressBar || !mainContent) return;
    
    let progress = 0;
    const interval = setInterval(function() {
        progress += Math.random() * 6 + 2;
        
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            
            percentText.textContent = '100%';
            
            setTimeout(function() {
                preloader.style.opacity = '0';
                preloader.style.visibility = 'hidden';
                preloader.style.pointerEvents = 'none';
                mainContent.style.display = 'block';
                document.body.style.overflow = 'auto';
                
                // Initialize everything
                initThreeBackground();
                initCursor();
                initScrollAnimations();
                initWorkVideos();
                initStatsCounter();
                initNavbar();
                initFormSubmit();
                initSkillBars();
                initTypedText();
                initMagneticButtons();
                initTiltCards();
                initParticleExplosion();
            }, 500);
        }
        
        progressBar.style.width = progress + '%';
        percentText.textContent = Math.floor(progress) + '%';
    }, 120);
});

// ========== 3D BACKGROUND ==========
function initThreeBackground() {
    const container = document.getElementById('three-container');
    if (!container) return;
    
    // Check if Three.js is loaded
    if (typeof THREE === 'undefined') {
        container.style.display = 'none';
        return;
    }
    
    try {
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: true
        });
        
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        container.appendChild(renderer.domElement);
        
        // Create floating shapes
        const shapes = [];
        const geometries = [
            new THREE.BoxGeometry(0.5, 0.5, 0.5),
            new THREE.OctahedronGeometry(0.4),
            new THREE.TorusGeometry(0.3, 0.1, 8, 8),
            new THREE.IcosahedronGeometry(0.4)
        ];
        
        const colors = [0x00d4ff, 0x7b2ffc, 0xff0066, 0x00ff88];
        
        for (let i = 0; i < 30; i++) {
            const geo = geometries[Math.floor(Math.random() * geometries.length)];
            const material = new THREE.MeshBasicMaterial({
                color: colors[Math.floor(Math.random() * colors.length)],
                wireframe: true,
                transparent: true,
                opacity: 0.1 + Math.random() * 0.15
            });
            
            const mesh = new THREE.Mesh(geo, material);
            mesh.position.set(
                (Math.random() - 0.5) * 20,
                (Math.random() - 0.5) * 20,
                (Math.random() - 0.5) * 20 - 5
            );
            mesh.rotation.set(
                Math.random() * Math.PI * 2,
                Math.random() * Math.PI * 2,
                Math.random() * Math.PI * 2
            );
            mesh.userData = {
                rotSpeed: {
                    x: (Math.random() - 0.5) * 0.01,
                    y: (Math.random() - 0.5) * 0.01,
                    z: (Math.random() - 0.5) * 0.01
                },
                floatSpeed: 0.001 + Math.random() * 0.002,
                floatOffset: Math.random() * Math.PI * 2,
                initialY: mesh.position.y
            };
            scene.add(mesh);
            shapes.push(mesh);
        }
        
        camera.position.z = 8;
        
        let mouseX = 0;
        let mouseY = 0;
        
        document.addEventListener('mousemove', function(e) {
            mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
            mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
        });
        
        let time = 0;
        
        function animate() {
            requestAnimationFrame(animate);
            time += 0.01;
            
            shapes.forEach(function(mesh) {
                mesh.rotation.x += mesh.userData.rotSpeed.x;
                mesh.rotation.y += mesh.userData.rotSpeed.y;
                mesh.rotation.z += mesh.userData.rotSpeed.z;
                
                mesh.position.y = mesh.userData.initialY + 
                    Math.sin(time * mesh.userData.floatSpeed + mesh.userData.floatOffset) * 0.5;
            });
            
            // Mouse follow
            camera.position.x += (mouseX * 1.5 - camera.position.x) * 0.02;
            camera.position.y += (-mouseY * 1.5 - camera.position.y) * 0.02;
            camera.lookAt(0, 0, -2);
            
            renderer.render(scene, camera);
        }
        
        animate();
        
        window.addEventListener('resize', function() {
            const width = window.innerWidth;
            const height = window.innerHeight;
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
            renderer.setSize(width, height);
        });
    } catch (e) {
        console.warn('Three.js error:', e);
        container.style.display = 'none';
    }
}

// ========== CURSOR WITH TRAIL ==========
function initCursor() {
    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    const trail = document.querySelector('.cursor-trail');
    
    if (!dot || !ring) return;
    
    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;
    let trailPositions = [];
    
    document.addEventListener('mousemove', function(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
        dot.style.left = mouseX + 'px';
        dot.style.top = mouseY + 'px';
        
        // Trail
        trailPositions.push({ x: mouseX, y: mouseY });
        if (trailPositions.length > 20) {
            trailPositions.shift();
        }
    });
    
    function animateRing() {
        ringX += (mouseX - ringX) * 0.08;
        ringY += (mouseY - ringY) * 0.08;
        ring.style.left = ringX + 'px';
        ring.style.top = ringY + 'px';
        requestAnimationFrame(animateRing);
    }
    animateRing();
    
    // Trail animation
    function animateTrail() {
        if (trail && trailPositions.length > 1) {
            const last = trailPositions[trailPositions.length - 1];
            trail.style.left = last.x + 'px';
            trail.style.top = last.y + 'px';
            trail.style.width = '4px';
            trail.style.height = '4px';
            trail.style.opacity = '0.15';
        }
        requestAnimationFrame(animateTrail);
    }
    animateTrail();
    
    document.addEventListener('mousedown', function() {
        ring.classList.add('active');
        dot.style.width = '10px';
        dot.style.height = '10px';
        setTimeout(function() { 
            ring.classList.remove('active');
            dot.style.width = '6px';
            dot.style.height = '6px';
        }, 300);
    });
    
    const interactives = document.querySelectorAll('a, button, .work-card, .skill-card');
    interactives.forEach(function(el) {
        el.addEventListener('mouseenter', function() {
            ring.style.width = '60px';
            ring.style.height = '60px';
            ring.style.borderColor = 'rgba(0, 212, 255, 0.5)';
            ring.style.background = 'rgba(0, 212, 255, 0.03)';
        });
        el.addEventListener('mouseleave', function() {
            ring.style.width = '35px';
            ring.style.height = '35px';
            ring.style.borderColor = 'rgba(0, 212, 255, 0.15)';
            ring.style.background = 'transparent';
        });
    });
}

// ========== TYPED TEXT ==========
function initTypedText() {
    const typedElement = document.getElementById('typed-text');
    if (!typedElement) return;
    
    const phrases = [
        'Cinematic Reality Architect',
        'VFX & Motion Designer',
        'Storyteller & Editor',
        'Visual Effects Artist'
    ];
    
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let speed = 80;
    
    function type() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            typedElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            speed = 40;
        } else {
            typedElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            speed = 80;
        }
        
        if (!isDeleting && charIndex === currentPhrase.length) {
            isDeleting = true;
            speed = 1500;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            speed = 500;
        }
        
        setTimeout(type, speed);
    }
    
    setTimeout(type, 1000);
}

// ========== MAGNETIC BUTTONS ==========
function initMagneticButtons() {
    const buttons = document.querySelectorAll('.magnetic');
    
    buttons.forEach(function(btn) {
        btn.addEventListener('mousemove', function(e) {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            const distance = Math.sqrt(x * x + y * y);
            const maxDistance = 150;
            
            if (distance < maxDistance) {
                const strength = (1 - distance / maxDistance) * 15;
                btn.style.transform = 'translate(' + (x / 10) + 'px, ' + (y / 10) + 'px) scale(1.05)';
            } else {
                btn.style.transform = 'translate(0, 0) scale(1)';
            }
        });
        
        btn.addEventListener('mouseleave', function() {
            btn.style.transform = 'translate(0, 0) scale(1)';
        });
    });
}

// ========== TILT CARDS ==========
function initTiltCards() {
    const cards = document.querySelectorAll('.tilt-card');
    
    cards.forEach(function(card) {
        card.addEventListener('mousemove', function(e) {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            const tiltX = y * 10;
            const tiltY = -x * 10;
            card.style.transform = 'perspective(1000px) rotateX(' + tiltX + 'deg) rotateY(' + tiltY + 'deg) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
        });
    });
}

// ========== PARTICLE EXPLOSION ON CLICK ==========
function initParticleExplosion() {
    document.addEventListener('click', function(e) {
        const x = e.clientX;
        const y = e.clientY;
        
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: fixed;
                width: 4px;
                height: 4px;
                background: ${['#00d4ff', '#7b2ffc', '#ff0066', '#00ff88'][Math.floor(Math.random() * 4)]};
                border-radius: 50%;
                pointer-events: none;
                z-index: 9996;
                left: ${x}px;
                top: ${y}px;
                opacity: 0.6;
            `;
            document.body.appendChild(particle);
            
            const angle = Math.random() * Math.PI * 2;
            const speed = 50 + Math.random() * 100;
            const dx = Math.cos(angle) * speed;
            const dy = Math.sin(angle) * speed;
            
            let posX = x;
            let posY = y;
            let opacity = 0.6;
            
            function animateParticle() {
                posX += dx * 0.02;
                posY += dy * 0.02;
                opacity -= 0.015;
                particle.style.left = posX + 'px';
                particle.style.top = posY + 'px';
                particle.style.opacity = opacity;
                particle.style.transform = 'scale(' + (opacity * 2) + ')';
                
                if (opacity > 0) {
                    requestAnimationFrame(animateParticle);
                } else {
                    particle.remove();
                }
            }
            
            animateParticle();
        }
    });
}

// ========== SCROLL ANIMATIONS ==========
function initScrollAnimations() {
    const sections = document.querySelectorAll('.section');
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });
    
    sections.forEach(function(section) {
        observer.observe(section);
    });
}

// ========== WORK VIDEOS - FIXED ==========
function initWorkVideos() {
    const videoContainers = document.querySelectorAll('.work-card-thumb');
    
    videoContainers.forEach(function(container) {
        const video = container.querySelector('video');
        const card = container.closest('.work-card');
        const overlay = container.querySelector('.work-card-overlay');
        const playBtn = container.querySelector('.play-btn');
        
        if (!video || !card) return;
        
        // Load video metadata
        video.load();
        
        // Click on video or overlay toggles play
        function togglePlay(e) {
            e.stopPropagation();
            if (video.paused) {
                video.play().catch(function(err) {
                    console.log('Play error:', err);
                });
                if (playBtn) {
                    playBtn.innerHTML = '<span>⏸</span>';
                }
                if (overlay) {
                    overlay.style.opacity = '0.3';
                }
            } else {
                video.pause();
                if (playBtn) {
                    playBtn.innerHTML = '<span>▶</span>';
                }
                if (overlay) {
                    overlay.style.opacity = '1';
                }
            }
        }
        
        // Click on video toggles
        video.addEventListener('click', togglePlay);
        
        // Click on overlay toggles
        if (overlay) {
            overlay.addEventListener('click', togglePlay);
        }
        
        // Click on play button toggles
        if (playBtn) {
            playBtn.addEventListener('click', togglePlay);
        }
        
        // Hover to show overlay
        card.addEventListener('mouseenter', function() {
            if (video.paused && overlay) {
                overlay.style.opacity = '1';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            if (video.paused && overlay) {
                overlay.style.opacity = '0';
            }
        });
        
        // When video plays, hide overlay
        video.addEventListener('play', function() {
            if (overlay) {
                overlay.style.opacity = '0.3';
            }
            if (playBtn) {
                playBtn.innerHTML = '<span>⏸</span>';
            }
        });
        
        // When video pauses, show overlay
        video.addEventListener('pause', function() {
            if (overlay) {
                overlay.style.opacity = '1';
            }
            if (playBtn) {
                playBtn.innerHTML = '<span>▶</span>';
            }
        });
        
        // When video ends, reset
        video.addEventListener('ended', function() {
            video.currentTime = 0;
            if (overlay) {
                overlay.style.opacity = '1';
            }
            if (playBtn) {
                playBtn.innerHTML = '<span>▶</span>';
            }
        });
    });
}
// ========== STATS COUNTER ==========
function initStatsCounter() {
    const stats = document.querySelectorAll('.hero-stat');
    
    stats.forEach(function(stat) {
        const numberElement = stat.querySelector('.stat-number-hero');
        const target = parseInt(stat.dataset.count);
        if (!numberElement) return;
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    let current = 0;
                    const increment = target / 40;
                    
                    const timer = setInterval(function() {
                        current += increment;
                        if (current >= target) {
                            numberElement.textContent = target + '+';
                            clearInterval(timer);
                        } else {
                            numberElement.textContent = Math.floor(current);
                        }
                    }, 30);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(stat);
    });
}

// ========== NAVBAR ==========
function initNavbar() {
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Mobile hamburger
    const hamburger = document.querySelector('.nav-hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function() {
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '70px';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.padding = '20px';
                navLinks.style.background = 'rgba(5,5,8,0.95)';
                navLinks.style.backdropFilter = 'blur(20px)';
                navLinks.style.borderRadius = '16px';
                navLinks.style.gap = '15px';
            }
        });
    }
}

// ========== SKILL BARS ==========
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-bar div');
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                const width = entry.target.style.width;
                entry.target.style.width = '0%';
                setTimeout(function() {
                    entry.target.style.width = width;
                }, 200);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    skillBars.forEach(function(bar) { observer.observe(bar); });
}

// ========== FORM SUBMIT ==========
function initFormSubmit() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const btn = form.querySelector('.btn-primary');
        const originalHTML = btn.innerHTML;
        
        btn.innerHTML = '<span>✓ Sent Successfully!</span><svg viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg>';
        btn.style.background = 'linear-gradient(135deg, #00d4ff, #7b2ffc)';
        btn.style.boxShadow = '0 20px 60px rgba(0, 212, 255, 0.3)';
        
        setTimeout(function() {
            btn.innerHTML = originalHTML;
            btn.style.background = '';
            btn.style.boxShadow = '';
            form.reset();
        }, 3000);
    });
}