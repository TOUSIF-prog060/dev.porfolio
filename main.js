import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import LocomotiveScroll from 'locomotive-scroll';
import 'locomotive-scroll/dist/locomotive-scroll.css';

gsap.registerPlugin(ScrollTrigger);


window.addEventListener('load', () => {
    // Locomotive Scroll
    const locomotiveScroll = new LocomotiveScroll({
        el: document.querySelector('#smooth-wrapper'),
        smooth: true,
        multiplier: 1,
        class: 'is-revealed',
    });

    // Update ScrollTrigger on Locomotive Scroll update
    locomotiveScroll.on('scroll', ScrollTrigger.update);

    ScrollTrigger.scrollerProxy('#smooth-wrapper', {
        scrollTop(value) {
            return arguments.length
                ? locomotiveScroll.scrollTo(value, 0, 0)
                : locomotiveScroll.scroll.instance.scroll.y;
        },
        getBoundingClientRect() {
            return {
                top: 0,
                left: 0,
                width: window.innerWidth,
                height: window.innerHeight,
            };
        },
        pinType: document.querySelector('#smooth-wrapper').style.transform
            ? 'transform'
            : 'fixed',
    });

    // Preloader
    const preloaderTimeline = gsap.timeline();

    preloaderTimeline
        .to('.progress-bar', {
            width: '100%',
            duration: 2,
            ease: 'power2.out',
        })
        .to('.loader-text', {
            opacity: 0,
            y: -20,
            duration: 0.5,
        })
        .to('.preloader', {
            y: '-100%',
            duration: 1,
            ease: 'power4.inOut',
            onComplete: () => {
                locomotiveScroll.update();
                ScrollTrigger.refresh();
            }
        })
        .from('.hero-title', {
            y: 100,
            opacity: 0,
            duration: 1,
            ease: 'power3.out',
        }, '-=0.5')
        .from('.hero-subtitle', {
            y: 20,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out',
        }, '-=0.8')
        .from('.cta-button', {
            scale: 0,
            opacity: 0,
            duration: 0.5,
            ease: 'back.out(1.7)',
        }, '-=0.6');

    // Handle resize to update locomotive scroll
    const resizeObserver = new ResizeObserver(() => {
        locomotiveScroll.update();
        ScrollTrigger.refresh();
    });
    resizeObserver.observe(document.querySelector('#smooth-wrapper'));

    // Mobile Menu
    const menuToggle = document.getElementById('menu-toggle');
    const closeMenu = document.getElementById('close-menu');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-links a');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            mobileMenu.classList.add('active');
        });
    }

    if (closeMenu) {
        closeMenu.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });
    }

    mobileLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            mobileMenu.classList.remove('active');
            // Smooth scroll to section using Locomotive Scroll
            const targetId = link.getAttribute('href');
            const target = document.querySelector(targetId);
            if (target) {
                locomotiveScroll.scrollTo(target);
            }
        });
    });

    const desktopLinks = document.querySelectorAll('.nav-link');
    desktopLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            // Smooth scroll to section using Locomotive Scroll
            const targetId = link.getAttribute('href');
            const target = document.querySelector(targetId);
            if (target) {
                locomotiveScroll.scrollTo(target);
            }
        });
    });

    // Animations
    // About Section
    gsap.from('.about-image', {
        scrollTrigger: {
            trigger: '.about-section',
            scroller: '#smooth-wrapper',
            start: 'top 80%',
        },
        x: -100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
    });

    gsap.from('.about-text', {
        scrollTrigger: {
            trigger: '.about-section',
            scroller: '#smooth-wrapper',
            start: 'top 80%',
        },
        x: 100,
        opacity: 0,
        duration: 1,
        delay: 0.2,
        ease: 'power3.out',
    });

    // Projects Section
    gsap.from('.project-card', {
        scrollTrigger: {
            trigger: '.projects-section',
            scroller: '#smooth-wrapper',
            start: 'top 85%', // Trigger earlier
        },
        y: 50, // Reduce movement distance
        autoAlpha: 0, // Use autoAlpha for better visibility handling
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
    });

    // Contact Section
    gsap.from('.contact-content', {
        scrollTrigger: {
            trigger: '.contact-section',
            scroller: '#smooth-wrapper',
            start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
    });

    // Refresh ScrollTrigger
    ScrollTrigger.addEventListener('refresh', () => locomotiveScroll.update());
    ScrollTrigger.refresh();
});
