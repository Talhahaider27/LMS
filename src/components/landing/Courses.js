'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Star, BookOpen, Clock, User } from 'lucide-react';
import Button from '../common/Button';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const courses = [
    {
        id: 1,
        title: 'Complete Web Design Course',
        category: 'Design',
        rating: 4.8,
        reviews: 120,
        lessons: 25,
        duration: '10h 30m',
        students: '20+',
        instructor: 'Jane Doe',
        price: '$49.99',
    },
    {
        id: 2,
        title: 'Full Stack Web Development',
        category: 'Development',
        rating: 4.9,
        reviews: 250,
        lessons: 40,
        duration: '20h 15m',
        students: '50+',
        instructor: 'John Smith',
        price: '$89.99',
    },
    {
        id: 3,
        title: 'Digital Marketing Masterclass',
        category: 'Marketing',
        rating: 4.7,
        reviews: 80,
        lessons: 15,
        duration: '8h 45m',
        students: '15+',
        instructor: 'Emily White',
        price: '$39.99',
    },
    {
        id: 4,
        title: 'Python for Data Science',
        category: 'Data Science',
        rating: 4.9,
        reviews: 180,
        lessons: 30,
        duration: '15h 00m',
        students: '30+',
        instructor: 'Michael Brown',
        price: '$69.99',
    },
    {
        id: 5,
        title: 'Python for Data Science',
        category: 'Data Science',
        rating: 4.9,
        reviews: 180,
        lessons: 30,
        duration: '15h 00m',
        students: '30+',
        instructor: 'Michael Brown',
        price: '$69.99',
    },
    {
        id: 6,
        title: 'Python for Data Science',
        category: 'Data Science',
        rating: 4.9,
        reviews: 180,
        lessons: 30,
        duration: '15h 00m',
        students: '30+',
        instructor: 'Michael Brown',
        price: '$69.99',
    },
];

const Courses = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Header animations
            gsap.from('.courses-badge', {
                scrollTrigger: {
                    trigger: '.courses-badge',
                    start: 'top 80%',
                    once: true,
                },
                opacity: 0,
                scale: 0.8,
                duration: 0.6,
                ease: 'back.out(1.7)'
            });

            gsap.from('.courses-title', {
                scrollTrigger: {
                    trigger: '.courses-title',
                    start: 'top 80%',
                    once: true,
                },
                opacity: 0,
                x: -50,
                duration: 0.8,
                delay: 0.2,
                ease: 'power3.out'
            });

            gsap.from('.courses-button', {
                scrollTrigger: {
                    trigger: '.courses-button',
                    start: 'top 80%',
                    once: true,
                },
                opacity: 0,
                x: 50,
                duration: 0.8,
                delay: 0.3,
                ease: 'power3.out'
            });

            // Course cards simple stagger animation
            gsap.fromTo('.course-card',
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
                    stagger: 0.2,
                    ease: 'power2.out'
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    // Helper to render stars based on rating
    const renderStars = (rating) => {
        return (
            <div className="flex">
                {[...Array(5)].map((_, i) => (
                    <Star
                        key={i}
                        size={14}
                        fill={i < Math.round(rating) ? "#FF5349" : "none"}
                        color={i < Math.round(rating) ? "#FF5349" : "#e5e7eb"}
                        className="mr-0.5"
                    />
                ))}
            </div>
        );
    };

    return (
        <section ref={sectionRef} className="py-28 relative overflow-hidden">
            <div className="absolute inset-0 -z-10">
                <Image
                    src="/assets/images/coursesSectionBackground.png"
                    alt="Courses Background"
                    fill
                    className="object-cover"
                    quality={100}
                />
            </div>

            <div className="container mx-auto px-4">
                {/* Header Section */}
                <div className="flex flex-col items-center text-center mb-12">
                    <div className="max-w-3xl">

                        <span className="courses-badge inline-block py-2 px-6 rounded-md bg-[#E9E2FF] text-[#191919] text-xs font-bold tracking-wider mb-6 uppercase">
                            1:1 Expert Tutoring
                        </span>
                        <h2 className="courses-title text-4xl md:text-5xl font-bold text-[#191919] leading-tight mb-6">
                            Expert Tutoring, Tailored to Every Learner
                        </h2>
                        <p className="text-lg text-gray-600 mb-8">
                            Personalised support from DBS-checked, youth-development-trained tutors.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button href="/tutors">Meet Our Tutors</Button>
                            <Button href="/book" className="bg-[#191919] text-white hover:bg-gray-800">Book a Session</Button>
                        </div>
                    </div>
                </div>

                {/* Courses Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {courses.map((course) => (
                        <div key={course.id} className="course-card relative bg-[#F8F9FA] rounded-2xl p-5 border border-dashed border-[#7AC2F9] hover:border-[#7AC2F9] transition-all duration-300 hover:shadow-xl group overflow-hidden flex flex-col">
                            {/* Top Section: Image & Category */}
                            <div className="relative h-60 w-full overflow-hidden rounded-xl">
                                <Image
                                    src="/assets/images/coursesImg1.png"
                                    alt={course.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <span className="absolute bottom-4 left-4 bg-[#7AC2F9] text-[#191919] px-4 py-1.5 rounded-md text-xs font-bold z-10">
                                    {course.category}
                                </span>
                            </div>

                            {/* Bottom Section: Content & Background Decoration */}
                            <div className="relative flex-1 flex flex-col justify-between mt-5">
                                {/* Decorative Background for Bottom Section */}
                                <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
                                    <Image
                                        src="/assets/images/cardBackgroundImg.png"
                                        alt="decoration"
                                        fill
                                        className="object-contain opacity-100"
                                    />
                                </div>

                                {/* Content Wrapper (Relative to sit above background) */}
                                <div className="relative z-10 w-full">
                                    <div className="flex justify-between items-center mb-3">
                                        <div className="flex items-center gap-2">
                                            {renderStars(course.rating)}
                                            <span className="text-xs text-gray-500 font-bold">({course.rating}k)</span>
                                        </div>
                                        <span className="text-[#7AC2F9] font-bold text-lg">{course.price}</span>
                                    </div>

                                    <h3 className="text-xl font-bold text-[#191919] mb-4 leading-snug">
                                        <Link href={`/courses/${course.id}`} className="hover:text-blue-500 transition-colors">
                                            {course.title}
                                        </Link>
                                    </h3>

                                    {/* Meta Info */}
                                    <div className="flex items-center justify-between bg-white rounded-lg p-3 mb-5 shadow-sm">
                                        <div className="flex items-center gap-1.5 text-gray-600 text-xs font-semibold">
                                            <BookOpen size={14} />
                                            <span>{course.lessons} Lesson</span>
                                        </div>
                                        <div className="flex items-center gap-1.5 text-gray-600 text-xs font-semibold">
                                            <Clock size={14} />
                                            <span>{course.duration}</span>
                                        </div>
                                        <div className="flex items-center gap-1.5 text-gray-600 text-xs font-semibold">
                                            <User size={14} />
                                            <span>{course.students} Students</span>
                                        </div>
                                    </div>

                                    {/* Footer */}
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-sm relative">
                                                <Image
                                                    src="/assets/images/courseInstructorImg1.png"
                                                    alt={course.instructor}
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>
                                            <span className="text-sm font-bold text-[#7AC2F9]">{course.instructor}</span>
                                        </div>
                                        <button className="px-6 py-2 bg-[#7AC2F9] text-[#191919] text-sm font-bold rounded-full hover:bg-blue-300 transition-colors flex items-center gap-2">
                                            Enroll
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M5 12h14M12 5l7 7-7 7" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Courses;
