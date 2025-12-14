'use client';

import Image from 'next/image';
import { Users, BookOpen, GraduationCap, TrendingUp } from 'lucide-react';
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

            // Feature cards animation
            gsap.fromTo('.feature-card',
                {
                    opacity: 0,
                    y: 30
                },
                {
                    scrollTrigger: {
                        trigger: '.feature-card',
                        start: 'top 85%',
                        once: true,
                    },
                    opacity: 1,
                    y: 0,
                    duration: 0.6,
                    stagger: 0.1,
                    ease: 'power2.out'
                }
            );

            // Right image animation
            gsap.from('.stats-image', {
                scrollTrigger: {
                    trigger: '.stats-image',
                    start: 'top 80%',
                    once: true,
                },
                opacity: 0,
                x: 30,
                duration: 0.8,
                ease: 'power2.out'
            });

            // Testimonial cards animation
            gsap.fromTo('.testimonial-card',
                {
                    opacity: 0,
                    y: 40
                },
                {
                    scrollTrigger: {
                        trigger: '.testimonial-card',
                        start: 'top 85%',
                        once: true,
                    },
                    opacity: 1,
                    y: 0,
                    duration: 0.7,
                    stagger: 0.15,
                    ease: 'power2.out'
                }
            );

            // Testimonial header animation
            gsap.from('.testimonial-header', {
                scrollTrigger: {
                    trigger: '.testimonial-header',
                    start: 'top 85%',
                    once: true,
                },
                opacity: 0,
                y: 20,
                duration: 0.6,
                ease: 'power2.out'
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-12 md:py-16 lg:py-20 bg-white overflow-hidden">
            <div className="container mx-auto px-4 md:px-6 lg:px-4">
                {/* Top Section with Image and Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center mb-12 md:mb-16 lg:mb-20">
                    {/* Left Content */}
                    <div>
                        <span className="stats-subtitle inline-block py-2 px-5 rounded-md bg-[#E9E2FF] text-[#191919] text-xs font-bold tracking-wider mb-4 uppercase">
                           WHY CHOOSE US
                        </span>
                        <h2 className="stats-title text-4xl md:text-5xl font-black text-[#191919] mb-6 leading-tight">
                            Creating A Community Of Life Long Learners.
                        </h2>
                        <p className="stats-description text-gray-600 mb-8 leading-relaxed">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.
                        </p>

                        {/* Feature Cards Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="feature-card bg-[#E9E2FF] p-6 rounded-xl">
                                <h4 className="font-bold text-[#191919] mb-2 text-sm">World ClassHome Trainers</h4>
                                <p className="text-sm text-gray-600">
                                    Ut enim ad minim veniam<br />quis nostrud ullamco Engel
                                </p>
                            </div>
                            <div className="feature-card bg-[#E9E2FF] p-6 rounded-xl">
                                <h4 className="font-bold text-[#191919] mb-2 text-sm">Easy Learning</h4>
                                <p className="text-sm text-gray-600">
                                    Ut enim ad minim veniam<br />quis nostrud ullamco Engel
                                </p>
                            </div>
                            <div className="feature-card bg-[#E9E2FF] p-6 rounded-xl">
                                <h4 className="font-bold text-[#191919] mb-2 text-sm">Flexible</h4>
                                <p className="text-sm text-gray-600">
                                    Ut enim ad minim veniam<br />quis nostrud ullamco Engel
                                </p>
                            </div>
                            <div className="feature-card bg-[#E9E2FF] p-6 rounded-xl">
                                <h4 className="font-bold text-[#191919] mb-2 text-sm">Affordable Price</h4>
                                <p className="text-sm text-gray-600">
                                    Ut enim ad minim veniam<br />quis nostrud ullamco Engel
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right Image */}
                    <div className="relative stats-image">
                        <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden">
                            <Image
                                src="/assets/images/stat-right.png"
                                alt="Community Learning"
                                fill
                                className="object-cover"
                            />
                            
                         </div>
                       
                       
                    </div>
                </div>

                {/* Stats Bar */}
                <div className="relative py-8 md:py-12 lg:py-16 rounded-[60px] md:rounded-[100px] lg:rounded-[150px] overflow-hidden">
                    {/* Background Image */}
                    <Image
                        src="/assets/images/stats-bg.png"
                        alt="Stats Background"
                        fill
                        className="object-cover"
                    />
                    
                    <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 px-4 md:px-8 lg:px-16">
                        <div className="stat-card flex items-center gap-3 md:gap-4">
                            <div className="w-12 h-12 md:w-16 md:h-16 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                                <Users size={24} className="md:size-7 text-[#191919]" />
                            </div>
                            <div className="text-left">
                                <span ref={(el) => (statsRef.current[0] = el)} className="block text-2xl md:text-3xl lg:text-4xl font-black text-[#191919]">3K+</span>
                                <span className="text-xs md:text-sm font-medium text-[#191919]">Successfully Trained</span>
                            </div>
                        </div>
                        <div className="stat-card flex items-center gap-3 md:gap-4">
                            <div className="w-12 h-12 md:w-16 md:h-16 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                                <BookOpen size={24} className="md:size-7 text-[#191919]" />
                            </div>
                            <div className="text-left">
                                <span ref={(el) => (statsRef.current[1] = el)} className="block text-2xl md:text-3xl lg:text-4xl font-black text-[#191919]">15K+</span>
                                <span className="text-xs md:text-sm font-medium text-[#191919]">Classes Completed</span>
                            </div>
                        </div>
                        <div className="stat-card flex items-center gap-3 md:gap-4">
                            <div className="w-12 h-12 md:w-16 md:h-16 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                                <GraduationCap size={24} className="md:size-7 text-[#191919]" />
                            </div>
                            <div className="text-left">
                                <span ref={(el) => (statsRef.current[2] = el)} className="block text-2xl md:text-3xl lg:text-4xl font-black text-[#191919]">97K+</span>
                                <span className="text-xs md:text-sm font-medium text-[#191919]">Satisfaction Rate</span>
                            </div>
                        </div>
                        <div className="stat-card flex items-center gap-3 md:gap-4">
                            <div className="w-12 h-12 md:w-16 md:h-16 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                                <TrendingUp size={24} className="md:size-7 text-[#191919]" />
                            </div>
                            <div className="text-left">
                                <span ref={(el) => (statsRef.current[3] = el)} className="block text-2xl md:text-3xl lg:text-4xl font-black text-[#191919]">102K+</span>
                                <span className="text-xs md:text-sm font-medium text-[#191919]">Students Community</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Testimonial Section */}
                <div className="mt-12 md:mt-16 lg:mt-20">
                    <div className="testimonial-header text-center mb-8 md:mb-12">
                        <span className="inline-block py-2 px-5 rounded-md bg-[#E9E2FF] text-[#191919] text-xs font-bold tracking-wider mb-4 uppercase">
                            TESTIMONIAL
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#191919] leading-tight">
                            What Our Learners Have to Say
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                        {[
                            { name: 'Sarah Mitchell', role: 'Parent', rating: 5, quote: 'Skill Share has been amazing for our family. The tutors are professional and caring, and my son\'s confidence has grown so much. The SEND resources have been invaluable.' },
                            { name: 'James, Year 10', role: 'Student', rating: 5, quote: 'My tutor helped me understand maths in a way that finally made sense. I went from struggling to actually enjoying it! The study tips have really helped me stay organised.' },
                            { name: 'Emma Thompson', role: 'Parent', rating: 5, quote: 'The parent hub is a lifesaver! I found practical advice on managing my daughter\'s anxiety and homework routines. It\'s great having expert support when you need it.' },
                            { name: 'David Chen', role: 'Parent of Child with Dyslexia', rating: 5, quote: 'Finally, a platform that understands SEND needs. The tutors are trained and patient, and the resources help me support my child at home. Highly recommend!' },
                            { name: 'Leah, Year 9', role: 'Student', rating: 5, quote: 'I love that I can learn at my own pace. The wellbeing courses have helped me manage stress during exams, and my tutor is always encouraging and understanding.' }
                        ].map((person, index) => (
                            <div key={index} className="testimonial-card bg-white/80 backdrop-blur-sm p-6 md:p-8 border-[1px] border-black rounded-2xl md:rounded-3xl relative">
                                {/* Large quote mark */}
                                <div className="absolute top-3 left-3 md:top-4 md:left-4 text-4xl md:text-6xl text-gray-200 font-serif leading-none">"</div>
                                
                                {/* Star rating */}
                                <div className="flex gap-1 mb-4 relative z-10 pt-6 md:pt-8">
                                    {[...Array(person.rating)].map((_, i) => (
                                        <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                                            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                                        </svg>
                                    ))}
                                </div>

                                <p className="text-sm md:text-base text-gray-700 mb-6 md:mb-8 leading-relaxed relative z-10">
                                    "{person.quote}"
                                </p>
                                
                                <div>
                                    <h4 className="font-bold text-[#191919] text-base md:text-lg">{person.name}</h4>
                                    <p className="text-xs md:text-sm text-blue-400">{person.role}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Stats;
