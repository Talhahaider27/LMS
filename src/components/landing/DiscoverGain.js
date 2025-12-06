'use client';

import Image from 'next/image';
import Button from '../common/Button';
import { ArrowRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const DiscoverGain = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Badge animation
            gsap.from('.discover-badge', {
                scrollTrigger: {
                    trigger: '.discover-badge',
                    start: 'top 80%',
                    once: true
                },
                opacity: 0,
                y: -30,
                duration: 0.6,
                ease: 'power3.out'
            });

            // Title animation
            gsap.from('.discover-title', {
                scrollTrigger: {
                    trigger: '.discover-title',
                    start: 'top 80%',
                    once: true
                },
                opacity: 0,
                y: 50,
                duration: 0.8,
                delay: 0.2,
                ease: 'power3.out'
            });

            // Cards animation
            gsap.fromTo('.discover-card', 
                {
                    opacity: 0,
                    y: 80,
                    scale: 0.9
                },
                {
                    scrollTrigger: {
                        trigger: '.discover-card',
                        start: 'top 80%',
                        once: true
                    },
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.8,
                    stagger: 0.2,
                    ease: 'power3.out'
                }
            );

            // Decorative elements animation
            gsap.from('.discover-decoration', {
                scrollTrigger: {
                    trigger: '.discover-decoration',
                    start: 'top 80%',
                    once: true
                },
                opacity: 0,
                scale: 0,
                rotation: 360,
                duration: 1,
                stagger: 0.15,
                ease: 'power3.out'
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="relative py-20 overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 -z-10">
                <Image
                    src="/assets/images/discover-gain-bg.png"
                    alt="Background"
                    fill
                    className="object-cover"
                    quality={100}
                />
            </div>
            
            <div className="container mx-auto px-4 relative z-10">
                {/* Header */}
                <div className="text-center mb-12">
                    <span className="discover-badge inline-block py-2 px-5 rounded-md bg-[#E9E2FF] text-[#191919] text-xs font-bold tracking-wider mb-4 uppercase">
                        CHOOSE YOUR CAREER
                    </span>
                    <h2 className="discover-title text-4xl md:text-5xl font-bold text-[#191919]">
                        Discover Your Gain
                    </h2>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                    {/* Blue Card */}
                    <div className="discover-card relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group min-h-[320px]">
                        <div className="absolute inset-0 bg-gradient-to-br from-[#78bdfd] to-[#5fa3e8]"></div>
                        <div className="relative h-full flex">
                            {/* Left Content */}
                            <div className="w-1/2 p-8 md:p-10 text-white flex flex-col justify-between z-10">
                                <div>
                                    <p className="text-base mb-3 font-medium">Start From Today</p>
                                    <h3 className="text-xl md:text-2xl font-bold leading-tight">
                                        Join Our Training Courses &<br />Build Your Skill.
                                    </h3>
                                </div>
                                <div className="mt-6">
                                    <Button 
                                        href="/courses" 
                                        className="bg-[#191919] text-white hover:bg-gray-800"
                                        icon={<ArrowRight size={16} className="text-[#191919]" />}
                                    >
                                        Join Now
                                    </Button>
                                </div>
                            </div>
                            {/* Right Image */}
                            <div className="w-1/2 relative">
                                <Image
                                    src="/assets/images/discover-card-1.png"
                                    alt="Training Course"
                                    fill
                                    className="object-contain object-bottom"
                                    priority
                                />
                            </div>
                        </div>
                    </div>

                    {/* Yellow Card */}
                    <div className="discover-card relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group">
                        <div className="absolute inset-0 bg-gradient-to-br from-[#FCD34D] to-[#FBBF24]"></div>
                        <div className="relative grid grid-cols-2 min-h-[320px]">
                            {/* Left Content */}
                            <div className="p-8 md:p-10 text-white flex flex-col justify-between z-10">
                                <div>
                                    <p className="text-base mb-3 font-medium">Start From Today</p>
                                    <h3 className="text-xl md:text-2xl font-bold leading-tight">
                                        Join Our Training Courses &<br />Build Your Skill.
                                    </h3>
                                </div>
                                <div className="mt-6">
                                    <Button href="/courses" className="bg-[#78bdfd] text-[#191919] hover:bg-[#5fa3e8]">
                                        Join Now
                                    </Button>
                                </div>
                            </div>
                            {/* Right Image */}
                            <div className="relative">
                                <Image
                                    src="/assets/images/discover-card-2.png"
                                    alt="Training Course"
                                    fill
                                    className="object-contain object-bottom"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DiscoverGain;
