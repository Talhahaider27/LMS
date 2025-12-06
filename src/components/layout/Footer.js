'use client';

import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin, Send } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
    const footerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Footer columns stagger animation
            gsap.from('.footer-column', {
                scrollTrigger: {
                    trigger: '.footer-column',
                    start: 'top 90%',
                },
                opacity: 0,
                y: 50,
                duration: 0.8,
                stagger: 0.2,
                ease: 'power3.out'
            });

            // Social icons animation
            gsap.from('.footer-social-icon', {
                scrollTrigger: {
                    trigger: '.footer-social-icon',
                    start: 'top 90%',
                },
                opacity: 0,
                scale: 0,
                rotation: 360,
                duration: 0.6,
                stagger: 0.1,
                ease: 'back.out(1.7)'
            });

            // Copyright fade in
            gsap.from('.footer-copyright', {
                scrollTrigger: {
                    trigger: '.footer-copyright',
                    start: 'top 95%',
                },
                opacity: 0,
                y: 20,
                duration: 0.8,
                ease: 'power3.out'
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
        <footer ref={footerRef} className="bg-gray-900 text-white pt-16 pb-8">
            <div className="container flex flex-col gap-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div className="footer-column">
                        <h3 className="text-2xl font-extrabold mb-4 text-white">LMS Platform</h3>
                        <p className="text-gray-300 mb-6 leading-relaxed">
                            Achieving Your Dreams Through Education. Join our community of lifelong learners.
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
                            <li><Link href="/about" className="footer-link text-gray-300 hover:text-primary transition-colors">About Us</Link></li>
                            <li><Link href="/courses" className="footer-link text-gray-300 hover:text-primary transition-colors">Courses</Link></li>
                            <li><Link href="/mentors" className="footer-link text-gray-300 hover:text-primary transition-colors">Mentors</Link></li>
                            <li><Link href="/contact" className="footer-link text-gray-300 hover:text-primary transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4 className="text-lg mb-6">Resources</h4>
                        <ul className="flex flex-col gap-2">
                            <li><Link href="/blog" className="footer-link text-gray-300 hover:text-primary transition-colors">Blog</Link></li>
                            <li><Link href="/faq" className="footer-link text-gray-300 hover:text-primary transition-colors">FAQ</Link></li>
                            <li><Link href="/support" className="footer-link text-gray-300 hover:text-primary transition-colors">Support</Link></li>
                            <li><Link href="/terms" className="footer-link text-gray-300 hover:text-primary transition-colors">Terms of Service</Link></li>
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
                    <p>&copy; {new Date().getFullYear()} LMS Platform. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
