import { Briefcase, Palette, Code, Layout, PenTool, Megaphone, Award, Monitor, Video } from 'lucide-react';

const categories = [
    { icon: <Briefcase size={24} />, name: 'Business Management', color: 'bg-blue-50 text-blue-500', iconBg: 'bg-blue-100' },
    { icon: <Palette size={24} />, name: 'Arts & Design', color: 'bg-pink-50 text-pink-500', iconBg: 'bg-pink-100' },
    { icon: <Code size={24} />, name: 'Personal Development', color: 'bg-green-50 text-green-500', iconBg: 'bg-green-100' },
    { icon: <Layout size={24} />, name: 'UI/UX Design', color: 'bg-yellow-50 text-yellow-500', iconBg: 'bg-yellow-100' },
    { icon: <PenTool size={24} />, name: 'Graphic Design', color: 'bg-purple-50 text-purple-500', iconBg: 'bg-purple-100' },
    { icon: <Megaphone size={24} />, name: 'Digital Marketing', color: 'bg-rose-50 text-rose-500', iconBg: 'bg-rose-100' },
    { icon: <Award size={24} />, name: 'Exclusive man', color: 'bg-indigo-50 text-indigo-500', iconBg: 'bg-indigo-100' },
    { icon: <Monitor size={24} />, name: 'Product Design', color: 'bg-orange-50 text-orange-500', iconBg: 'bg-orange-100' },
    { icon: <Video size={24} />, name: 'Video & Photography', color: 'bg-cyan-50 text-cyan-500', iconBg: 'bg-cyan-100' },
];

const Categories = () => {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    
                     <span className="inline-block py-2 px-6 rounded-md bg-[#E9E2FF] text-[#191919] text-xs font-bold tracking-wider mb-6 uppercase">
                            Categories
                        </span>
                    <h2 className="text-4xl font-bold text-[#191919]">Browse By Categories</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {categories.map((cat, index) => (
                        <div
                            key={index}
                            className={`${cat.color} p-6 rounded-xl flex items-center gap-6 transition-all duration-300 cursor-pointer hover:-translate-y-1 hover:shadow-md border border-transparent hover:border-current bg-opacity-50`}
                        >
                            <div className={`w-16 h-16 rounded-full flex items-center justify-center ${cat.iconBg} bg-opacity-50 border-2 border-current border-opacity-20`}>
                                {cat.icon}
                            </div>
                            <h3 className="text-lg font-bold text-gray-800">{cat.name}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Categories;
