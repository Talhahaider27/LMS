import Image from 'next/image';
import { Plus } from 'lucide-react';
import Button from '../common/Button';
import Link from 'next/link'; // Kept if needed for other links, though Button handles its own. 
// Actually Button imports Link. Hero doesn't use Link elsewhere except the button I'm replacing?
// No, I don't see other Links. I can remove it.

const Hero = () => {
    return (
        <section className="overflow-hidden relative">
            <div className="absolute inset-0 -z-10">
                <Image
                    src="/assets/images/heroSectionBackground.png"
                    alt="Hero Background"
                    fill
                    className="object-cover object-right"
                    quality={100}
                    priority
                />
            </div>
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[600px]">
                    {/* Left Content */}
                    <div className="z-10 py-12 lg:py-0 relative">
                        <span className="text-[#7AC2F9] font-semibold uppercase tracking-wider mb-4 block text-sm">
                            WELCOME TO LEARNING HUB
                        </span>
                        <h1 className="text-[42px] md:text-[48px] leading-[1.1] font-bold mb-6 text-[#191919]">
                            Achieving Your Dreams <br /> Through Education
                        </h1>
                        <p className="text-base text-gray-500 mb-8 max-w-lg leading-relaxed">
                            We work with schools, families, and young people to close the
                            opportunity gap through culturally competent mentoring,
                            inclusion support, teacher training, and family guidance.
                        </p>

                        <div className="flex items-center gap-4 relative">
                            <Button href="/courses">
                                Find Courses
                            </Button>

                            {/* Dotted Arrow Decoration */}
                            <div className="absolute left-[240px] top--20 hidden lg:block pointer-events-none">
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
                    <div className="relative h-full min-h-[500px] flex items-center justify-end lg:absolute lg:right-0 lg:top-0 lg:bottom-0 lg:w-1/2">
                        <div className="relative w-full h-full">
                            <Image
                                src="/assets/images/heroImg.png"
                                alt="Hero Image"
                                fill
                                className="object-cover object-center"
                                priority
                            />
                        </div>

                        {/* Floating Instructor Box */}
                        <div className="absolute bottom-20 left-[-70px] bg-white py-6 px-12 rounded-2xl shadow-[0px_0px_30px_rgba(0,0,0,0.12)] z-20 max-w-xs animate-fade-in-up">
                            <h3 className="text-2xl font-bold text-[#7AC2F9] mb-1">200+ <span className="text-[#191919] text-2xl font-semibold">Instructor</span></h3>
                            <div className="flex items-center mt-3">
                                <div className="flex -space-x-3 items-center">
                                    {[1, 2, 3, 4].map((i) => (
                                        <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-300 overflow-hidden relative">
                                            <Image
                                                src={`/assets/images/courseInstructorImg1.png`}
                                                alt={`Instructor ${i}`}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                    ))}
                                    <button className="w-10 h-10 rounded-full bg-[#191919] border-2 border-white text-white flex items-center justify-center hover:bg-[#7AC2F9] transition-colors relative z-10">
                                        <Plus size={16} />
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
