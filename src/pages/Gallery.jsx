import React from 'react';
import { motion } from 'framer-motion';

const galleryItems = [
    {
        category: 'Hair Transplant',
        before: 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?q=80&w=2080&auto=format&fit=crop', // Placeholder
        after: 'https://images.unsplash.com/photo-1620331313123-6cc375619cdf?q=80&w=2080&auto=format&fit=crop', // Placeholder
        title: 'FUE Transplant Result'
    },
    {
        category: 'Acne Treatment',
        before: 'https://images.unsplash.com/photo-1549488352-873b22312068?q=80&w=2074&auto=format&fit=crop', // Placeholder
        after: 'https://images.unsplash.com/photo-1512413915633-b5043f4041ea?q=80&w=2020&auto=format&fit=crop', // Placeholder
        title: 'Severe Acne Clearance'
    },
    {
        category: 'Anti-Aging',
        before: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?q=80&w=1974&auto=format&fit=crop', // Placeholder
        after: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1974&auto=format&fit=crop', // Placeholder
        title: 'Botox & Fillers'
    },
    {
        category: 'Pigmentation',
        before: 'https://images.unsplash.com/photo-1552699616-d867c26d75d3?q=80&w=2070&auto=format&fit=crop', // Placeholder
        after: 'https://images.unsplash.com/photo-1513224502586-d922bb7a875a?q=80&w=2036&auto=format&fit=crop', // Placeholder
        title: 'Laser Toning'
    }
];

const Gallery = () => {
    return (
        <div className="pt-24 pb-16">
            <div className="container-custom">
                <div className="text-center mb-16">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-serif font-bold text-slate-800 mb-4"
                    >
                        Before & After Gallery
                    </motion.h1>
                    <p className="text-slate-600 max-w-2xl mx-auto">
                        See the transformative results we've achieved for our patients.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {galleryItems.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-2xl shadow-lg overflow-hidden border border-slate-100"
                        >
                            <div className="grid grid-cols-2 h-64 md:h-72">
                                <div className="relative border-r border-white">
                                    <img src={item.before} alt="Before" className="w-full h-full object-cover" />
                                    <div className="absolute bottom-2 left-2 bg-black/60 text-white text-xs px-2 py-1 rounded">Before</div>
                                </div>
                                <div className="relative">
                                    <img src={item.after} alt="After" className="w-full h-full object-cover" />
                                    <div className="absolute bottom-2 left-2 bg-medical-blue/80 text-white text-xs px-2 py-1 rounded">After</div>
                                </div>
                            </div>
                            <div className="p-6 text-center">
                                <h3 className="text-lg font-bold text-slate-800 mb-1">{item.title}</h3>
                                <p className="text-secondary-DEFAULT font-medium text-sm">{item.category}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Gallery;
