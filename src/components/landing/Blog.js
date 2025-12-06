import Link from 'next/link';
import { Calendar, ArrowRight } from 'lucide-react';

const posts = [
    { id: 1, title: 'How to Become a Web Developer in 2024', category: 'Development', date: 'Dec 01, 2023' },
    { id: 2, title: '10 Tips for Better UI Design', category: 'Design', date: 'Nov 28, 2023' },
    { id: 3, title: 'The Future of Artificial Intelligence', category: 'Technology', date: 'Nov 25, 2023' },
];

const Blog = () => {
    return (
        <section className="py-16 bg-gray-50">
            <div className="container">
                <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4 text-center md:text-left">
                    <div>
                        <span className="section-subtitle">Our Blog</span>
                        <h2 className="section-title">Most Popular Post</h2>
                    </div>
                    <Link href="/blog" className="btn btn-primary">
                        Read All Posts
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {posts.map((post) => (
                        <div key={post.id} className="bg-white rounded-xl overflow-hidden shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
                            <div className="relative h-52 bg-gray-200">
                                <div className="w-full h-full flex items-center justify-center text-gray-500 font-semibold">
                                    <span>{post.category}</span>
                                </div>
                                <span className="absolute top-4 left-4 bg-white text-primary px-2 py-1 rounded text-xs font-semibold shadow-sm">
                                    {post.category}
                                </span>
                            </div>
                            <div className="p-6">
                                <div className="flex items-center gap-1 text-sm text-gray-500 mb-2">
                                    <Calendar size={14} />
                                    <span>{post.date}</span>
                                </div>
                                <h3 className="text-xl font-bold mb-4 leading-snug hover:text-primary transition-colors">
                                    <Link href={`/blog/${post.id}`}>{post.title}</Link>
                                </h3>
                                <Link href={`/blog/${post.id}`} className="inline-flex items-center gap-1 font-semibold text-primary text-sm transition-all hover:gap-2">
                                    Read More <ArrowRight size={16} />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Blog;
