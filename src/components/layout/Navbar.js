import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';
import Button from '../common/Button';

const Navbar = () => {
  return (
    <div className="flex flex-col w-full">
      {/* Top Bar */}
      <div className="w-full bg-[#6fabf3] text-primary-foreground hidden md:block">
        <div className="container mx-auto px-4 md:px-12 flex justify-between items-center h-10">
          {/* Left Side - Contact Info */}
          <div className="flex items-center gap-6 text-sm font-medium">
            <div className="flex items-center gap-2">
              <Phone size={14} />
              <span>(00) 100 784 582</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={14} />
              <span>test@gmail.com</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={14} />
              <span>Lorem Ipsum, US</span>
            </div>
          </div>

          {/* Right Side - Social Icons */}
          <div className="bg-[#1a1a1a] h-10 px-6 flex items-center gap-4 text-white">
            <Link href="#" className="hover:text-primary transition-colors"><Facebook size={14} /></Link>
            <Link href="#" className="hover:text-primary transition-colors"><Instagram size={14} /></Link>
            <Link href="#" className="hover:text-primary transition-colors"><Linkedin size={14} /></Link>
            <Link href="#" className="hover:text-primary transition-colors"><Twitter size={14} /></Link>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="h-24 flex items-center bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 md:px-12 flex items-center justify-between w-full">
          {/* Logo */}
          <div className="logo cursor-pointer">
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
            <Link href="/tutors" className="font-medium text-gray-700 hover:text-black transition-colors">Find Tutors</Link>
            <Link href="/business" className="font-medium text-gray-700 hover:text-black transition-colors">For Business</Link>
            <Link href="/become-tutor" className="font-medium text-gray-700 hover:text-black transition-colors">Become A Tutor</Link>
            <Link href="/progress" className="font-medium text-gray-700 hover:text-black transition-colors">Proven Progress</Link>
          </div>

          {/* Login Button */}
          <div className="hidden md:block">
            <Button href="/login" className="bg-[#78bdfd] text-[#191919] hover:bg-blue-400">
              LOGIN
            </Button>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
