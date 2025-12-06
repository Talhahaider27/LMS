const Newsletter = () => {
    return (
        <section className="py-16 bg-gradient-to-r from-cyan-300 to-blue-400 text-white mt-16">
            <div className="container flex flex-col lg:flex-row items-center justify-between gap-8">
                <div className="flex-1 text-center lg:text-left">
                    <h2 className="text-3xl font-bold mb-2">Join Our Newsletter</h2>
                    <p className="text-lg opacity-90 max-w-lg">
                        Subscribe to our newsletter to receive the latest news and updates about our courses and platform.
                    </p>
                </div>

                <form className="flex-1 flex bg-white p-1 rounded-lg max-w-lg w-full">
                    <input
                        type="email"
                        placeholder="Enter your email address"
                        className="flex-1 px-4 py-3 text-base outline-none text-gray-800 rounded-l-lg"
                        required
                    />
                    <button type="submit" className="bg-gray-900 text-white px-8 py-3 rounded-lg font-semibold transition-colors hover:bg-black">
                        Subscribe Now
                    </button>
                </form>
            </div>
        </section>
    );
};

export default Newsletter;
