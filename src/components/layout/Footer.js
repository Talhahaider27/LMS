import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin, Send } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white pt-16 pb-8">
            <div className="container flex flex-col gap-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div>
                        <h3 className="text-2xl font-extrabold mb-4 text-white">LMS Platform</h3>
                        <p className="text-gray-300 mb-6 leading-relaxed">
                            Achieving Your Dreams Through Education. Join our community of lifelong learners.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="text-gray-300 hover:text-primary transition-colors"><Facebook size={20} /></a>
                            <a href="#" className="text-gray-300 hover:text-primary transition-colors"><Twitter size={20} /></a>
                            <a href="#" className="text-gray-300 hover:text-primary transition-colors"><Instagram size={20} /></a>
                            <a href="#" className="text-gray-300 hover:text-primary transition-colors"><Linkedin size={20} /></a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-lg mb-6">Quick Links</h4>
                        <ul className="flex flex-col gap-2">
                            <li><Link href="/about" className="text-gray-300 hover:text-primary transition-colors">About Us</Link></li>
                            <li><Link href="/courses" className="text-gray-300 hover:text-primary transition-colors">Courses</Link></li>
                            <li><Link href="/mentors" className="text-gray-300 hover:text-primary transition-colors">Mentors</Link></li>
                            <li><Link href="/contact" className="text-gray-300 hover:text-primary transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg mb-6">Resources</h4>
                        <ul className="flex flex-col gap-2">
                            <li><Link href="/blog" className="text-gray-300 hover:text-primary transition-colors">Blog</Link></li>
                            <li><Link href="/faq" className="text-gray-300 hover:text-primary transition-colors">FAQ</Link></li>
                            <li><Link href="/support" className="text-gray-300 hover:text-primary transition-colors">Support</Link></li>
                            <li><Link href="/terms" className="text-gray-300 hover:text-primary transition-colors">Terms of Service</Link></li>
                        </ul>
                    </div>

                    <div>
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

                <div className="border-t border-gray-800 pt-6 text-center text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} LMS Platform. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
