'use client';

import Image from 'next/image';
import { Plus } from 'lucide-react';
import Button from '../common/Button';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
    const heroRef = useRef(null);
    const contentRef = useRef(null);
    const imageRef = useRef(null);
    const floatingBoxRef = useRef(null);
    const arrowRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Hero content animation
            gsap.from('.hero-badge', {
                opacity: 0,
                y: -30,
                duration: 0.8,
                ease: 'power3.out'
            });

            gsap.from('.hero-title', {
                opacity: 0,
                y: 50,
                duration: 1,
                delay: 0.2,
                ease: 'power3.out'
            });

            gsap.from('.hero-description', {
                opacity: 0,
                y: 30,
                duration: 1,
                delay: 0.4,
                ease: 'power3.out'
            });

            gsap.from('.hero-button', {
                opacity: 0,
                scale: 0.8,
                duration: 0.8,
                delay: 0.6,
                ease: 'back.out(1.7)'
            });

            // Arrow animation
            if (arrowRef.current) {
                gsap.from(arrowRef.current, {
                    opacity: 0,
                    x: -50,
                    duration: 1,
                    delay: 0.8,
                    ease: 'power2.out'
                });
            }

            // Hero image animation
            if (imageRef.current) {
                gsap.from(imageRef.current, {
                    opacity: 0,
                    x: 100,
                    duration: 1.2,
                    delay: 0.3,
                    ease: 'power3.out'
                });
            }

            // Floating instructor box animation
            if (floatingBoxRef.current) {
                gsap.from(floatingBoxRef.current, {
                    opacity: 0,
                    y: 50,
                    duration: 1,
                    delay: 1,
                    ease: 'power3.out'
                });

                // Continuous subtle floating animation
                gsap.to(floatingBoxRef.current, {
                    y: -5,
                    duration: 3,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut'
                });
            }

            // Instructor avatars stagger animation
            gsap.from('.instructor-avatar', {
                opacity: 0,
                scale: 0,
                duration: 0.5,
                delay: 1.2,
                stagger: 0.1,
                ease: 'back.out(1.7)'
            });
        }, heroRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={heroRef} className="overflow-hidden relative">
            <div className="absolute inset-0 -z-10">
                <Image
                    src="/assets/images/heroSectionBackground.png"
                    alt="Hero Background"
                    fill
                    className="object-cover object-center md:object-right"
                    quality={100}
                    priority
                />
            </div>
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center min-h-[500px] md:min-h-[600px]">
                    {/* Left Content */}
                    <div ref={contentRef} className="z-10 py-12 lg:py-0 relative">
                        <span className="hero-badge text-[#7AC2F9] font-semibold uppercase tracking-wider mb-4 block text-sm">
                            WELCOME TO LEARNING HUB
                        </span>
                        <h1 className="hero-title text-[42px] md:text-[52px] lg:text-[58px] leading-[1.1] font-bold mb-6 text-[#191919]">
                            Achieving Your Dreams <br /> Through Education
                        </h1>
                        <p className="hero-description text-base text-gray-600 mb-8 max-w-lg leading-relaxed">
                            We work with schools, families, and young people to close the
                            opportunity gap through culturally competent mentoring,
                            inclusion support, teacher training, and family guidance.
                        </p>

                        <div className="flex items-center gap-4 relative">
                            <div className="hero-button">
                                <Button href="/courses" className="bg-[#78bdfd] text-[#191919] hover:bg-[#5fa3e8] font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all">
                                    Find Courses
                                </Button>
                            </div>

                            {/* Dotted Arrow Decoration */}
                            <div ref={arrowRef} className="absolute left-[240px] top--20 hidden lg:block pointer-events-none">
                                <Image
                                    src="/assets/images/heroArrowImg.png"
                                    alt="arrow"
                                    width={250}
                                    height={50}
                                    className="transform translate-y-2"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Right Image Section */}
                    <div className="relative h-full min-h-[500px] flex items-center justify-end lg:absolute lg:right-0 lg:top-0 lg:bottom-0 lg:w-[45%]">
                        <div ref={imageRef} className="relative w-[85%] h-full ml-auto">
                            <Image
                                src="/assets/images/heroImg.png"
                                alt="Hero Image"
                                fill
                                className="object-contain object-center"
                                priority
                            />
                        </div>

                        {/* Floating Instructor Box */}
                        <div ref={floatingBoxRef} className="hidden lg:block absolute bottom-20 left-[-70px] bg-white py-4 px-6 md:py-6 md:px-12 rounded-2xl shadow-[0px_0px_30px_rgba(0,0,0,0.12)] z-20 max-w-xs">
                            <h3 className="text-xl md:text-2xl font-bold text-[#7AC2F9] mb-1">200+ <span className="text-[#191919] text-xl md:text-2xl font-semibold">Instructor</span></h3>
                            <div className="flex items-center mt-3">
                                <div className="flex -space-x-3 items-center">
                                    {[1, 2, 3, 4].map((i) => (
                                        <div key={i} className="instructor-avatar w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-white bg-gray-300 overflow-hidden relative">
                                            <Image
                                                src={`/assets/images/courseInstructorImg1.png`}
                                                alt={`Instructor ${i}`}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                    ))}
                                    <button className="instructor-avatar w-8 h-8 md:w-10 md:h-10 rounded-full bg-[#191919] border-2 border-white text-white flex items-center justify-center hover:bg-[#7AC2F9] transition-colors relative z-10">
                                        <Plus size={14} className="md:size-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
