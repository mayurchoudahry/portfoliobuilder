'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const initGSAPAnimations = () => {
  if (typeof window === 'undefined') return;

  // Hero text reveal animation
  gsap.fromTo('.hero-title', 
    { 
      opacity: 0, 
      y: 100,
      scale: 0.8
    },
    { 
      opacity: 1, 
      y: 0,
      scale: 1,
      duration: 1.2,
      ease: 'power3.out',
      delay: 0.3
    }
  );

  // Stagger animation for form elements
  gsap.fromTo('.form-element', 
    { 
      opacity: 0, 
      x: -50 
    },
    { 
      opacity: 1, 
      x: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power2.out',
      delay: 0.5
    }
  );

  // Preview container animation
  gsap.fromTo('.preview-container', 
    { 
      opacity: 0, 
      x: 50,
      scale: 0.95
    },
    { 
      opacity: 1, 
      x: 0,
      scale: 1,
      duration: 1,
      ease: 'power2.out',
      delay: 0.8
    }
  );

  // Scroll-triggered animations
  gsap.utils.toArray('.scroll-reveal').forEach((element) => {
    gsap.fromTo(element, 
      { 
        opacity: 0, 
        y: 50 
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  });

  // Hover animations for interactive elements
  gsap.utils.toArray('.hover-lift').forEach((element) => {
    element.addEventListener('mouseenter', () => {
      gsap.to(element, {
        y: -10,
        scale: 1.05,
        duration: 0.3,
        ease: 'power2.out'
      });
    });

    element.addEventListener('mouseleave', () => {
      gsap.to(element, {
        y: 0,
        scale: 1,
        duration: 0.3,
        ease: 'power2.out'
      });
    });
  });

  // Floating animation for decorative elements
  gsap.utils.toArray('.float-animation').forEach((element) => {
    gsap.to(element, {
      y: -20,
      duration: 2,
      ease: 'power1.inOut',
      yoyo: true,
      repeat: -1
    });
  });
};

export const animateTemplateSwitch = () => {
  if (typeof window === 'undefined') return;

  const tl = gsap.timeline();
  
  tl.to('.preview-container', {
    opacity: 0,
    scale: 0.95,
    duration: 0.3,
    ease: 'power2.in'
  })
  .to('.preview-container', {
    opacity: 1,
    scale: 1,
    duration: 0.5,
    ease: 'power2.out'
  });

  return tl;
};

export const animateVideoUpload = (element) => {
  if (typeof window === 'undefined') return;

  gsap.fromTo(element, 
    { 
      opacity: 0, 
      scale: 0.8,
      y: 20
    },
    { 
      opacity: 1, 
      scale: 1,
      y: 0,
      duration: 0.6,
      ease: 'back.out(1.7)'
    }
  );
};
