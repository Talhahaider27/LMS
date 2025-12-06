import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const instructors = [
    { id: 1, name: 'John Doe', role: 'Web Developer' },
    { id: 2, name: 'Jane Smith', role: 'UI/UX Designer' },
    { id: 3, name: 'Mike Johnson', role: 'Data Scientist' },
    { id: 4, name: 'Sarah Williams', role: 'Digital Marketer' },
];

const Instructors = () => {
    return (
        <section className="py-16 bg-white">
            <div className="container">
                <div className="text-center mb-8">
                    <span className="section-subtitle">Mentors</span>
                    <h2 className="section-title">Meet Our Expert Instructors</h2>
                    <p className="text-gray-500 max-w-2xl mx-auto">
                        Learn from the best in the industry. Our instructors are experts in their fields.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {instructors.map((instructor) => (
                        <div key={instructor.id} className="bg-white rounded-xl overflow-hidden shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg text-center">
                            <div className="relative h-64 bg-gray-200 overflow-hidden group">
                                <div className="w-full h-full flex items-center justify-center text-gray-500 font-semibold">
                                    <span>{instructor.name}</span>
                                </div>
                                <div className="absolute -bottom-12 left-0 w-full bg-white/90 p-4 flex justify-center gap-4 transition-all duration-300 group-hover:bottom-0">
                                    <a href="#" className="text-gray-600 hover:text-primary transition-colors"><Facebook size={18} /></a>
                                    <a href="#" className="text-gray-600 hover:text-primary transition-colors"><Twitter size={18} /></a>
                                    <a href="#" className="text-gray-600 hover:text-primary transition-colors"><Instagram size={18} /></a>
                                    <a href="#" className="text-gray-600 hover:text-primary transition-colors"><Linkedin size={18} /></a>
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-lg font-bold mb-1 text-gray-900">{instructor.name}</h3>
                                <span className="text-sm text-primary font-medium">{instructor.role}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Instructors;
