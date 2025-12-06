const Stats = () => {
    return (
        <section className="py-16 bg-gray-50">
            <div className="container">
                <div className="text-center mb-8">
                    <span className="section-subtitle">Our Community</span>
                    <h2 className="section-title">Creating A Community Of Life Long Learners</h2>
                    <p className="text-gray-500 max-w-2xl mx-auto">
                        Join our global community of learners and start your journey today.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-white p-8 rounded-xl text-center shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
                        <span className="block text-4xl font-extrabold text-primary mb-1">20k+</span>
                        <span className="text-base text-gray-600 font-medium">Active Students</span>
                    </div>
                    <div className="bg-white p-8 rounded-xl text-center shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
                        <span className="block text-4xl font-extrabold text-primary mb-1">10k+</span>
                        <span className="text-base text-gray-600 font-medium">Courses</span>
                    </div>
                    <div className="bg-white p-8 rounded-xl text-center shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
                        <span className="block text-4xl font-extrabold text-primary mb-1">150+</span>
                        <span className="text-base text-gray-600 font-medium">Instructors</span>
                    </div>
                    <div className="bg-white p-8 rounded-xl text-center shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
                        <span className="block text-4xl font-extrabold text-primary mb-1">100%</span>
                        <span className="text-base text-gray-600 font-medium">Satisfaction</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Stats;
