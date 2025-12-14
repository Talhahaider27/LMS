'use client';

import { Briefcase, BookOpen, Award, PenTool } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const categories = [
    { 
        icon: <BookOpen size={24} />, 
        name: 'Academic Support', 
        description: 'English, Maths, Science, Homework Skills',
        color: 'bg-blue-50 text-blue-500', 
        iconBg: 'bg-blue-100' 
    },
    { 
        icon: <Award size={24} />, 
        name: 'Life Skills & Personal Development', 
        description: 'Confidence, Communication, Goal Setting, Financial Literacy',
        color: 'bg-green-50 text-green-500', 
        iconBg: 'bg-green-100' 
    },
    { 
        icon: <PenTool size={24} />, 
        name: 'Wellbeing & Safeguarding', 
        description: 'Mental Health, Behaviour, Resilience, Safety',
        color: 'bg-purple-50 text-purple-500', 
        iconBg: 'bg-purple-100' 
    },
    { 
        icon: <Briefcase size={24} />, 
        name: 'Parent Support & SEND Education', 
        description: 'ADHD, Dyslexia, Routines, Behaviour at Home',
        color: 'bg-rose-50 text-rose-500', 
        iconBg: 'bg-rose-100' 
    },
];

const Categories = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Header animation
            gsap.from('.categories-badge', {
                scrollTrigger: {
                    trigger: '.categories-badge',
                    start: 'top 80%',
                    once: true,
                },
                opacity: 0,
                y: -30,
                duration: 0.8,
                ease: 'power3.out'
            });

            gsap.from('.categories-title', {
                scrollTrigger: {
                    trigger: '.categories-title',
                    start: 'top 80%',
                    once: true,
                },
                opacity: 0,
                y: 30,
                duration: 0.8,
                delay: 0.2,
                ease: 'power3.out'
            });

            // Category cards simple stagger animation
            gsap.fromTo('.category-card',
                {
                    opacity: 0,
                    y: 60,
                    scale: 0.8
                },
                {
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 75%',
                        once: true,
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
        <section ref={sectionRef} className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    
                     <span className="categories-badge inline-block py-2 px-6 rounded-md bg-[#E9E2FF] text-[#191919] text-xs font-bold tracking-wider mb-6 uppercase">
                            Explore Courses
                        </span>
                    <h2 className="categories-title text-4xl font-bold text-[#191919]">Explore Courses by Category</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                    {categories.map((cat, index) => (
                        <div
                            key={index}
                            className={`category-card ${cat.color} p-8 rounded-xl flex flex-col gap-4 transition-all duration-300 cursor-pointer hover:-translate-y-1 hover:shadow-md border border-transparent hover:border-current bg-opacity-50`}
                        >
                            <div className="flex items-center gap-4">
                                <div className={`w-16 h-16 rounded-full flex items-center justify-center ${cat.iconBg} bg-opacity-50 border-2 border-current border-opacity-20 flex-shrink-0`}>
                                    {cat.icon}
                                </div>
                                <h3 className="text-xl font-bold text-gray-800">{cat.name}</h3>
                            </div>
                            <p className="text-sm text-gray-600 leading-relaxed">{cat.description}</p>
                            <button className="mt-2 self-start px-6 py-2 bg-[#191919] text-white rounded-full hover:bg-gray-800 transition-colors font-semibold text-sm">
                                Explore
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Categories;
