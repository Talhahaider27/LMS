'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Newsletter = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Newsletter content animations
            gsap.from('.newsletter-title', {
                scrollTrigger: {
                    trigger: '.newsletter-title',
                    start: 'top 80%',
                },
                opacity: 0,
                x: -100,
                duration: 0.8,
                ease: 'power3.out'
            });

            gsap.from('.newsletter-description', {
                scrollTrigger: {
                    trigger: '.newsletter-description',
                    start: 'top 80%',
                },
                opacity: 0,
                x: -100,
                duration: 0.8,
                delay: 0.2,
                ease: 'power3.out'
            });

            gsap.from('.newsletter-form', {
                scrollTrigger: {
                    trigger: '.newsletter-form',
                    start: 'top 80%',
                },
                opacity: 0,
                x: 100,
                duration: 0.8,
                delay: 0.3,
                ease: 'power3.out'
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="relative py-16 text-white mt-16 overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 -z-10">
                <div className="relative w-full h-full">
                    <img
                        src="/assets/images/newsletter-bg.png"
                        alt="Newsletter Background"
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>
            
            <div className="container flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10">
                <div className="flex-1 text-center lg:text-left">
                    <h2 className="newsletter-title text-3xl font-bold mb-2">Join Our Newsletter</h2>
                    <p className="newsletter-description text-lg opacity-90 max-w-lg">
                        Subscribe to our newsletter to receive the latest news and updates about our courses and platform.
                    </p>
                </div>

                <form className="newsletter-form flex-1 flex bg-white p-1 rounded-lg max-w-lg w-full">
                    <input
                        type="email"
                        placeholder="Enter your email address"
                        className="flex-1 px-4 py-3 text-base outline-none text-gray-800 rounded-l-lg"
                        required
                    />
                    <button type="submit" className="bg-gray-900 text-white px-8 py-3 rounded-lg font-semibold transition-colors hover:bg-black">
                        Subscribe Now
                    </button>
                </form>
            </div>
        </section>
    );
};

export default Newsletter;
