import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, Calendar, User } from 'lucide-react';

const blogPosts = [
    {
        id: 1,
        title: 'Top 5 Tips for Glowing Skin this Summer',
        excerpt: 'Protect your skin from the sun and keep it hydrated with these essential tips from our dermatologists.',
        date: 'May 15, 2026',
        author: 'Dr. Emily Roberts',
        image: 'https://images.unsplash.com/photo-1552699616-a2b1605e5482?q=80&w=2070&auto=format&fit=crop'
    },
    {
        id: 2,
        title: 'Understanding Hair Loss: Causes and Treatments',
        excerpt: 'Learn about the different types of hair loss and the most effective treatments available today.',
        date: 'April 28, 2026',
        author: 'Dr. Michael Chen',
        image: 'https://images.unsplash.com/photo-1632053001855-90d235c5c163?q=80&w=2070&auto=format&fit=crop'
    },
    {
        id: 3,
        title: 'The Benefits of Chemical Peels for Acne Scars',
        excerpt: 'Discover how chemical peels can help reduce the appearance of acne scars and improve skin texture.',
        date: 'April 10, 2026',
        author: 'Dr. Sarah Johnson',
        image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1974&auto=format&fit=crop'
    }
];

const faqs = [
    {
        question: 'How do I book an appointment?',
        answer: 'You can book an appointment through our website using the "Book Appointment" form, or by calling us at +91 98765 43210.'
    },
    {
        question: 'What types of hair transplants do you perform?',
        answer: 'We specialize in both FUE (Follicular Unit Extraction) and DHI (Direct Hair Implantation) techniques to ensure natural-looking results.'
    },
    {
        question: 'Are the skin treatments safe?',
        answer: 'Yes, all our treatments are performed by board-certified dermatologists using FDA-approved technology and strict safety protocols.'
    },
    {
        question: 'Do you offer consultations?',
        answer: 'Yes, we offer initial consultations to assess your concerns and recommend the best treatment plan for you.'
    }
];

const Blog = () => {
    const [openFaq, setOpenFaq] = useState(null);

    const toggleFaq = (index) => {
        setOpenFaq(openFaq === index ? null : index);
    };

    return (
        <div className="pt-24 pb-16">
            <div className="container-custom">
                {/* Blog Header */}
                <div className="text-center mb-16">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-serif font-bold text-slate-800 mb-4"
                    >
                        Blog & Insights
                    </motion.h1>
                    <p className="text-slate-600 max-w-2xl mx-auto">
                        Stay updated with the latest trends and expert advice in skincare and hair health.
                    </p>
                </div>

                {/* Blog Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
                    {blogPosts.map((post, index) => (
                        <motion.div
                            key={post.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-2xl shadow-lg overflow-hidden border border-slate-100 hover:shadow-xl transition-all duration-300"
                        >
                            <div className="h-48 overflow-hidden">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                                />
                            </div>
                            <div className="p-6">
                                <div className="flex items-center gap-4 text-xs text-secondary-DEFAULT font-medium mb-3">
                                    <span className="flex items-center gap-1"><Calendar size={14} /> {post.date}</span>
                                    <span className="flex items-center gap-1"><User size={14} /> {post.author}</span>
                                </div>
                                <h3 className="text-xl font-serif font-bold text-slate-800 mb-3">{post.title}</h3>
                                <p className="text-slate-600 text-sm mb-4 line-clamp-3">{post.excerpt}</p>
                                <a href="#" className="text-medical-blue font-medium hover:text-secondary-DEFAULT text-sm">Read More →</a>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* FAQ Section */}
                <div className="max-w-3xl mx-auto">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-serif font-bold text-slate-800 mb-4">Frequently Asked Questions</h2>
                    </div>

                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <div key={index} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                                <button
                                    onClick={() => toggleFaq(index)}
                                    className="w-full px-6 py-4 text-left flex justify-between items-center focus:outline-none"
                                >
                                    <span className="font-bold text-slate-800">{faq.question}</span>
                                    {openFaq === index ? <ChevronUp className="text-medical-blue" /> : <ChevronDown className="text-slate-400" />}
                                </button>
                                <AnimatePresence>
                                    {openFaq === index && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <div className="px-6 pb-6 text-slate-600 text-sm leading-relaxed border-t border-slate-50 pt-4">
                                                {faq.answer}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Blog;
