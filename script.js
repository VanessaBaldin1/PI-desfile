
        /* ============================================
           PRELOADER
           ============================================ */
        window.addEventListener('load', function() {
            setTimeout(function() {
                document.getElementById('preloader').classList.add('hidden');
            }, 800);
        });

        /* ============================================
           CUSTOM CURSOR
           ============================================ */
        (function() {
            var dot = document.getElementById('cDot');
            var ring = document.getElementById('cRing');
            var tx = -100, ty = -100, dx = -100, dy = -100, rx = -100, ry = -100;

            document.addEventListener('mousemove', function(e) {
                tx = e.clientX; ty = e.clientY;
            });

            function loop() {
                dx += (tx - dx) * 0.25;
                dy += (ty - dy) * 0.25;
                rx += (tx - rx) * 0.08;
                ry += (ty - ry) * 0.08;
                dot.style.left = dx + 'px';
                dot.style.top = dy + 'px';
                ring.style.left = rx + 'px';
                ring.style.top = ry + 'px';
                requestAnimationFrame(loop);
            }
            loop();

            var hoverEls = document.querySelectorAll('a, button, .gal, .mural-card, .video-frame, .video-mini, .play-circle, .stat-card');
            hoverEls.forEach(function(el) {
                el.addEventListener('mouseenter', function() { ring.classList.add('hover'); });
                el.addEventListener('mouseleave', function() { ring.classList.remove('hover'); });
            });
        })();

        /* ============================================
           NAVBAR + MOBILE MENU
           ============================================ */
        (function() {
            var nav = document.getElementById('nav');
            var toggle = document.getElementById('menuToggle');
            var menu = document.getElementById('mobileMenu');
            var mlinks = menu.querySelectorAll('a');

            var ticking = false;
            window.addEventListener('scroll', function() {
                if (!ticking) {
                    requestAnimationFrame(function() {
                        nav.classList.toggle('is-scroll', window.scrollY > 50);
                        ticking = false;
                    });
                    ticking = true;
                }
            }, { passive: true });

            toggle.addEventListener('click', function() {
                this.classList.toggle('active');
                menu.classList.toggle('open');
                document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
            });

            mlinks.forEach(function(a) {
                a.addEventListener('click', function() {
                    toggle.classList.remove('active');
                    menu.classList.remove('open');
                    document.body.style.overflow = '';
                });
            });
        })();

        /* ============================================
           SCROLL REVEAL
           ============================================ */
        (function() {
            var els = document.querySelectorAll('.rv');
            var obs = new IntersectionObserver(function(entries) {
                entries.forEach(function(e) {
                    if (e.isIntersecting) {
                        e.target.classList.add('show');
                        obs.unobserve(e.target);
                    }
                });
            }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });

            els.forEach(function(el) { obs.observe(el); });
        })();

        /* ============================================
           COUNTER ANIMATION
           ============================================ */
        (function() {
            var nums = document.querySelectorAll('.stat-num[data-count]');
            var obs = new IntersectionObserver(function(entries) {
                entries.forEach(function(e) {
                    if (e.isIntersecting) {
                        var el = e.target;
                        var target = parseInt(el.getAttribute('data-count'));
                        var duration = 2000;
                        var start = performance.now();

                        function animate(now) {
                            var elapsed = now - start;
                            var p = Math.min(elapsed / duration, 1);
                            var eased = 1 - Math.pow(1 - p, 4);
                            el.textContent = Math.floor(eased * target);
                            if (p < 1) requestAnimationFrame(animate);
                            else el.textContent = target;
                        }
                        requestAnimationFrame(animate);
                        obs.unobserve(el);
                    }
                });
            }, { threshold: 0.5 });

            nums.forEach(function(el) { obs.observe(el); });
        })();

        /* ============================================
           LIGHTBOX
           ============================================ */
        function openLightbox(el) {
            var img = el.querySelector('img');
            var caption = el.getAttribute('data-caption') || '';
            var lb = document.getElementById('lb');
            document.getElementById('lbImg').src = img.src;
            document.getElementById('lbCaption').textContent = caption;
            lb.classList.add('open');
            document.body.style.overflow = 'hidden';
        }

        document.querySelectorAll('.gal').forEach(function(g) {
            g.addEventListener('click', function() { openLightbox(this); });
        });

        document.querySelector('.lb-close').addEventListener('click', closeLb);
        document.getElementById('lb').addEventListener('click', function(e) {
            if (e.target === this) closeLb();
        });
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') closeLb();
        });

        function closeLb() {
            document.getElementById('lb').classList.remove('open');
            document.body.style.overflow = '';
        }

        /* ============================================
           PARALLAX
           ============================================ */
        (function() {
            var ticking = false;
            window.addEventListener('scroll', function() {
                if (!ticking) {
                    requestAnimationFrame(function() {
                        var y = window.scrollY;
                        document.querySelectorAll('.hero-glow').forEach(function(o, i) {
                            o.style.transform = 'translateY(' + (y * (i === 0 ? 0.12 : -0.08)) + 'px)';
                        });
                        ticking = false;
                    });
                    ticking = true;
                }
            }, { passive: true });
        })();

        /* ============================================
           3D TILT — MURAL CARDS
           ============================================ */
        (function() {
            document.querySelectorAll('.mural-card').forEach(function(card) {
                card.addEventListener('mousemove', function(e) {
                    var r = card.getBoundingClientRect();
                    var x = (e.clientX - r.left - r.width / 2) / (r.width / 2) * 3;
                    var y = (e.clientY - r.top - r.height / 2) / (r.height / 2) * -3;
                    card.style.transform = 'perspective(600px) rotateX(' + y + 'deg) rotateY(' + x + 'deg) translateY(-6px)';
                });
                card.addEventListener('mouseleave', function() {
                    card.style.transform = '';
                    card.style.transition = 'transform 0.5s cubic-bezier(0.16,1,0.3,1)';
                });
                card.addEventListener('mouseenter', function() {
                    card.style.transition = 'none';
                });
            });
        })();


        // teste cards mural



        /* ============================================
           SMOOTH SCROLL
           ============================================ */
        document.querySelectorAll('a[href^="#"]').forEach(function(a) {
            a.addEventListener('click', function(e) {
                var id = this.getAttribute('href');
                if (id === '#') return;
                var target = document.querySelector(id);
                if (target) {
                    e.preventDefault();
                    var off = document.getElementById('nav').offsetHeight + 20;
                    window.scrollTo({
                        top: target.getBoundingClientRect().top + window.scrollY - off,
                        behavior: 'smooth'
                    });
                }
            });
        });
   