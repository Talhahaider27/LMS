'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Twitter, Instagram, Linkedin, Send } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
    const footerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Footer columns stagger animation - simple and subtle
            gsap.from('.footer-column', {
                scrollTrigger: {
                    trigger: '.footer-column',
                    start: 'top 90%',
                    once: true
                },
                opacity: 0,
                y: 30,
                duration: 0.6,
                stagger: 0.15,
                ease: 'power2.out'
            });

            // Social icons animation - simple fade in
            gsap.from('.footer-social-icon', {
                scrollTrigger: {
                    trigger: '.footer-social-icon',
                    start: 'top 90%',
                    once: true
                },
                opacity: 0,
                y: 10,
                duration: 0.5,
                stagger: 0.08,
                ease: 'power2.out'
            });

            // Copyright fade in
            gsap.from('.footer-copyright', {
                scrollTrigger: {
                    trigger: '.footer-copyright',
                    start: 'top 95%',
                    once: true
                },
                opacity: 0,
                y: 10,
                duration: 0.6,
                ease: 'power2.out'
            });

            // Footer links hover animation
            const footerLinks = document.querySelectorAll('.footer-link');
            footerLinks.forEach(link => {
                link.addEventListener('mouseenter', () => {
                    gsap.to(link, {
                        x: 5,
                        duration: 0.3,
                        ease: 'power2.out'
                    });
                });

                link.addEventListener('mouseleave', () => {
                    gsap.to(link, {
                        x: 0,
                        duration: 0.3,
                        ease: 'power2.out'
                    });
                });
            });
        }, footerRef);

        return () => ctx.revert();
    }, []);

    return (
        <footer ref={footerRef} className="relative text-white pt-16 pb-8 overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 -z-10">
                <Image
                    src="/assets/images/footer-bg.png"
                    alt="Footer Background"
                    fill
                    className="object-cover"
                    quality={100}
                />
            </div>
            
            <div className="container flex flex-col gap-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div className="footer-column">
                        <div className="mb-4">
                            <Image
                                src="/assets/images/footer-logo.png"
                                alt="Footer Logo"
                                width={220}
                                height={80}
                                className="object-contain"
                            />
                        </div>
                        <p className="text-gray-300 mb-6 leading-relaxed">
                            Empowering learning through expert tutoring, courses, and parent support. Building confidence and lifelong skills.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="footer-social-icon text-gray-300 hover:text-primary transition-colors"><Facebook size={20} /></a>
                            <a href="#" className="footer-social-icon text-gray-300 hover:text-primary transition-colors"><Twitter size={20} /></a>
                            <a href="#" className="footer-social-icon text-gray-300 hover:text-primary transition-colors"><Instagram size={20} /></a>
                            <a href="#" className="footer-social-icon text-gray-300 hover:text-primary transition-colors"><Linkedin size={20} /></a>
                        </div>
                    </div>

                    <div className="footer-column">
                        <h4 className="text-lg mb-6">Quick Links</h4>
                        <ul className="flex flex-col gap-2">
                            <li><Link href="/about" className="footer-link text-gray-300 hover:text-primary transition-colors">About Skill Share</Link></li>
                            <li><Link href="/safeguarding" className="footer-link text-gray-300 hover:text-primary transition-colors">Safeguarding and Policies</Link></li>
                            <li><Link href="/faq" className="footer-link text-gray-300 hover:text-primary transition-colors">Frequently Asked Questions</Link></li>
                            <li><Link href="/contact" className="footer-link text-gray-300 hover:text-primary transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4 className="text-lg mb-6">Resources</h4>
                        <ul className="flex flex-col gap-2">
                            <li><Link href="/parent-hub" className="footer-link text-gray-300 hover:text-primary transition-colors">Parent Hub</Link></li>
                            <li><Link href="/courses" className="footer-link text-gray-300 hover:text-primary transition-colors">Courses</Link></li>
                            <li><Link href="/tutoring" className="footer-link text-gray-300 hover:text-primary transition-colors">1:1 Tutoring</Link></li>
                            <li><Link href="/articles" className="footer-link text-gray-300 hover:text-primary transition-colors">Articles & Guides</Link></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4 className="text-lg mb-6">Newsletter</h4>
                        <p className="text-gray-300 mb-4">Subscribe to get the latest updates and news.</p>
                        <form className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                required
                                className="flex-1 px-4 py-2 rounded-lg border border-gray-700 bg-gray-800 text-white focus:outline-none focus:border-primary"
                            />
                            <button type="submit" className="btn btn-primary">
                                <Send size={16} />
                            </button>
                        </form>
                    </div>
                </div>

                <div className="footer-copyright border-t border-gray-800 pt-6 text-center text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} Skill Share. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
