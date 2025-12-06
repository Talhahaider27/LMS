'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Stats = () => {
    const sectionRef = useRef(null);
    const statsRef = useRef([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Header animations
            gsap.from('.stats-subtitle', {
                scrollTrigger: {
                    trigger: '.stats-subtitle',
                    start: 'top 80%',
                    once: true,
                },
                opacity: 0,
                y: -30,
                duration: 0.6,
                ease: 'power3.out'
            });

            gsap.from('.stats-title', {
                scrollTrigger: {
                    trigger: '.stats-title',
                    start: 'top 80%',
                    once: true,
                },
                opacity: 0,
                y: 30,
                duration: 0.8,
                delay: 0.2,
                ease: 'power3.out'
            });

            gsap.from('.stats-description', {
                scrollTrigger: {
                    trigger: '.stats-description',
                    start: 'top 80%',
                    once: true,
                },
                opacity: 0,
                y: 20,
                duration: 0.6,
                delay: 0.3,
                ease: 'power3.out'
            });

            // Stats cards simple animation with counter
            gsap.fromTo('.stat-card',
                {
                    opacity: 0,
                    y: 50,
                    scale: 0.8
                },
                {
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 75%',
                        once: true,
                        onEnter: () => {
                            // Counter animation for all cards
                            statsRef.current.forEach((statElement, index) => {
                                if (statElement) {
                                    const text = statElement.textContent;
                                    const isPercentage = text.includes('%');
                                    const hasK = text.includes('k');
                                    const number = parseInt(text.replace(/[^0-9]/g, ''));
                                    
                                    if (!isNaN(number)) {
                                        gsap.fromTo(statElement,
                                            { textContent: 0 },
                                            {
                                                textContent: number,
                                                duration: 2,
                                                delay: index * 0.15,
                                                ease: 'power2.out',
                                                snap: { textContent: 1 },
                                                onUpdate: function() {
                                                    const current = Math.ceil(this.targets()[0].textContent);
                                                    if (isPercentage) {
                                                        statElement.textContent = `${current}%`;
                                                    } else if (hasK) {
                                                        statElement.textContent = `${current}k+`;
                                                    } else {
                                                        statElement.textContent = `${current}+`;
                                                    }
                                                }
                                            }
                                        );
                                    }
                                }
                            });
                        }
                    },
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: 'power2.out'
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-16 bg-gray-50">
            <div className="container">
                <div className="text-center mb-8">
                    <span className="stats-subtitle section-subtitle">Our Community</span>
                    <h2 className="stats-title section-title">Creating A Community Of Life Long Learners</h2>
                    <p className="stats-description text-gray-500 max-w-2xl mx-auto">
                        Join our global community of learners and start your journey today.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="stat-card bg-white p-8 rounded-xl text-center shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
                        <span ref={(el) => (statsRef.current[0] = el)} className="block text-4xl font-extrabold text-primary mb-1">20k+</span>
                        <span className="text-base text-gray-600 font-medium">Active Students</span>
                    </div>
                    <div className="stat-card bg-white p-8 rounded-xl text-center shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
                        <span ref={(el) => (statsRef.current[1] = el)} className="block text-4xl font-extrabold text-primary mb-1">10k+</span>
                        <span className="text-base text-gray-600 font-medium">Courses</span>
                    </div>
                    <div className="stat-card bg-white p-8 rounded-xl text-center shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
                        <span ref={(el) => (statsRef.current[2] = el)} className="block text-4xl font-extrabold text-primary mb-1">150+</span>
                        <span className="text-base text-gray-600 font-medium">Instructors</span>
                    </div>
                    <div className="stat-card bg-white p-8 rounded-xl text-center shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
                        <span ref={(el) => (statsRef.current[3] = el)} className="block text-4xl font-extrabold text-primary mb-1">100%</span>
                        <span className="text-base text-gray-600 font-medium">Satisfaction</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Stats;
