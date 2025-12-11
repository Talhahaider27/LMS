'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';
import Button from '../common/Button';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const Navbar = () => {
  const topBarRef = useRef(null);
  const navRef = useRef(null);
  const logoRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Top bar slide down animation
      gsap.from(topBarRef.current, {
        y: -50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
      });

      // Main navbar slide down
      gsap.from(navRef.current, {
        y: -100,
        opacity: 0,
        duration: 1,
        delay: 0.3,
        ease: 'power3.out'
      });

      // Logo simple fade in animation
      gsap.from(logoRef.current, {
        opacity: 0,
        y: -20,
        duration: 0.8,
        delay: 0.5,
        ease: 'power2.out'
      });

      // Nav links stagger animation
      gsap.from('.nav-link', {
        opacity: 0,
        y: -20,
        duration: 0.6,
        delay: 0.7,
        stagger: 0.1,
        ease: 'power3.out'
      });

      // Login button animation
      gsap.from('.nav-login-btn', {
        opacity: 0,
        scale: 0,
        duration: 0.6,
        delay: 1.2,
        ease: 'back.out(1.7)'
      });

      // Contact info items stagger
      gsap.from('.contact-info-item', {
        opacity: 0,
        x: -30,
        duration: 0.6,
        delay: 0.4,
        stagger: 0.1,
        ease: 'power3.out'
      });

      // Social icons animation
      gsap.from('.social-icon', {
        opacity: 0,
        scale: 0,
        duration: 0.4,
        delay: 0.7,
        stagger: 0.08,
        ease: 'back.out(1.7)'
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="flex flex-col w-full">
      {/* Top Bar */}
      <div ref={topBarRef} className="w-full bg-[#78bdfd] text-white hidden md:block">
        <div className="container mx-auto px-4 md:px-12 flex justify-between items-center h-10">
          {/* Left Side - Contact Info */}
          <div className="flex items-center gap-6 text-sm font-medium">
            <div className="contact-info-item flex items-center gap-2">
              <Phone size={14} />
              <span>(00) 100 784 582</span>
            </div>
            <div className="contact-info-item flex items-center gap-2">
              <Mail size={14} />
              <span>test@gmail.com</span>
            </div>
            <div className="contact-info-item flex items-center gap-2">
              <MapPin size={14} />
              <span>Lorem Ipsum, US</span>
            </div>
          </div>

          {/* Right Side - Social Icons */}
          <div className="bg-[#1a1a1a] h-10 px-6 flex items-center gap-4 text-white">
            <Link href="#" className="social-icon hover:text-primary transition-colors"><Facebook size={14} /></Link>
            <Link href="#" className="social-icon hover:text-primary transition-colors"><Instagram size={14} /></Link>
            <Link href="#" className="social-icon hover:text-primary transition-colors"><Linkedin size={14} /></Link>
            <Link href="#" className="social-icon hover:text-primary transition-colors"><Twitter size={14} /></Link>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav ref={navRef} className="h-24 flex items-center bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 md:px-12 flex items-center justify-between w-full">
          {/* Logo */}
          <div ref={logoRef} className="logo cursor-pointer">
            <Link href="/">
              <Image
                src="/assets/images/mainLogo.png"
                alt="SkillSpace Logo"
                width={160}
                height={45}
                className="object-contain"
              />
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/tutors" className="nav-link font-medium text-gray-700 hover:text-black transition-colors">Find Tutors</Link>
            <Link href="/business" className="nav-link font-medium text-gray-700 hover:text-black transition-colors">For Business</Link>
            <Link href="/become-tutor" className="nav-link font-medium text-gray-700 hover:text-black transition-colors">Become A Tutor</Link>
            <Link href="/progress" className="nav-link font-medium text-gray-700 hover:text-black transition-colors">Proven Progress</Link>
          </div>

          {/* Login Button */}
          <div className="nav-login-btn hidden md:block">
            <Button href="/login" className="bg-[#78bdfd] text-[#191919] hover:bg-[#5fa3e8] font-semibold px-8 py-3 rounded-full shadow-md hover:shadow-lg transition-all">
              LOGIN
            </Button>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
