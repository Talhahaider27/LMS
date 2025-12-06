import Image from 'next/image';
import Button from '../common/Button';

const Features = () => {
    return (
        <section className="py-20 bg-white overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Left Side - Image Grid */}
                    <div className="relative">
                        <div className="relative w-full aspect-square max-w-[500px] mx-auto lg:mx-0">
                            {/* Main Image (Top Left) */}
                            <div className="absolute top-0 left-0 w-[50%] h-[50.5%] rounded-md overflow-hidden shadow-lg z-10">
                                <Image
                                    src="/assets/images/aboutSectionImg2.png"
                                    alt="Student learning"
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            {/* Secondary Image (Top Right) */}
                            <div className="absolute top-12 right-0 w-[45%] h-[41%] rounded-md overflow-hidden shadow-md z-0">
                                <Image
                                    src="/assets/images/aboutSectionImg3.png"
                                    alt="Campus building"
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            {/* Decorative Dots Grid (Top Right) */}
                            <div className="absolute top-4 right-[-20px] -z-10">
                                <svg width="100" height="100" viewBox="0 0 100 100" fill="none">
                                    <pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                                        <circle cx="2" cy="2" r="2" className="text-blue-200" fill="currentColor" />
                                    </pattern>
                                    <rect width="100" height="100" fill="url(#dots)" />
                                </svg>
                            </div>

                            {/* Bottom Image (Bottom Center) */}
                            <div className="absolute bottom-0 left-1/2 transform w-[85%] h-[45%] rounded-md -translate-x-1/4 overflow-hidden shadow-lg z-20">
                                <Image
                                    src="/assets/images/aboutSectionImg1.png"
                                    alt="Group of students"
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            {/* Experience Badge (Center) */}
                            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30">
                                <div className="w-32 h-32 md:w-40 md:h-40 bg-blue-400 rounded-full flex flex-col items-center justify-center text-center text-black shadow-xl border-[4px] border-gray-900">
                                    <span className="text-3xl md:text-4xl font-bold leading-none">8+</span>
                                    <span className="text-sm md:text-base font-medium leading-tight mt-1">Years Of <br /> Experiences</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Content */}
                    <div>
                        <span className="inline-block py-2 px-6 rounded-md bg-[#E9E2FF] text-[#191919] text-xs font-bold tracking-wider mb-6 uppercase">
                            Our About Us
                        </span>
                        <h2 className="text-4xl md:text-[42px] font-bold text-gray-900 mb-6 leading-tight">
                            Learn & Grow Your <span className="relative inline-block">
                                Skills
                                <svg className="absolute w-full h-3 -bottom-1 left-0 text-blue-300 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                                    <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="none" />
                                </svg>
                            </span> <br /> From Anywhere
                        </h2>
                        <p className="text-gray-500 mb-8 leading-relaxed text-lg">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                            <div>
                                <h4 className="font-bold text-gray-900 mb-2 uppercase text-sm tracking-wide">Flexible Classes</h4>
                                <p className="text-sm text-gray-500 leading-relaxed">
                                    Suspendisse ultrices gravida dictum fusce placerat ultricies integer quis auctor elit sed vulputate mi sit.
                                </p>
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900 mb-2 uppercase text-sm tracking-wide">Flexible Classes</h4>
                                <p className="text-sm text-gray-500 leading-relaxed">
                                    Suspendisse ultrices gravida dictum fusce placerat ultricies integer quis auctor elit sed vulputate mi sit.
                                </p>
                            </div>
                        </div>

                        <Button href="/about">
                            Load More
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Features;
