import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Scissors, Activity, Zap } from 'lucide-react';

const servicesData = [
    {
        id: 'skin',
        title: 'Skin Treatments',
        icon: Sparkles,
        desc: 'Rejuvenate your skin with our advanced clinical treatments.',
        items: ['Acne & Scar Treatment', 'Anti-Aging Solutions', 'Pigmentation Correction', 'Chemical Peels', 'Hydrafacial'],
        color: 'bg-blue-50 text-blue-600'
    },
    {
        id: 'hair',
        title: 'Hair Treatments',
        icon: Activity,
        desc: 'Comprehensive solutions for hair loss and scalp health.',
        items: ['PRP Therapy', 'GFC Treatment', 'Dandruff Control', 'Hair Fall Treatment', 'Scalp Micropigmentation'],
        color: 'bg-green-50 text-green-600'
    },
    {
        id: 'transplant',
        title: 'Hair Transplant',
        icon: Zap,
        desc: 'Permanent hair restoration with natural results.',
        items: ['FUE Transplant', 'DHI Technique', 'Beard Transplant', 'Eyebrow Restoration', 'Female Hair Transplant'],
        color: 'bg-purple-50 text-purple-600'
    },
    {
        id: 'salon',
        title: 'Salon Services',
        icon: Scissors,
        desc: 'Premium grooming and beauty services.',
        items: ['Hair Styling & Cutting', 'Hair Coloring', 'Bridal Makeup', 'Manicure & Pedicure', 'Facials & Cleanups'],
        color: 'bg-orange-50 text-orange-600'
    }
];

const Services = () => {
    return (
        <div className="pt-24 pb-16">
            <div className="container-custom">
                <div className="text-center mb-16">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-serif font-bold text-slate-800 mb-4"
                    >
                        Our Services
                    </motion.h1>
                    <p className="text-slate-600 max-w-2xl mx-auto">
                        We offer a comprehensive range of treatments tailored to your specific needs.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {servicesData.map((service, index) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-2xl shadow-md overflow-hidden border border-slate-100 hover:shadow-xl transition-shadow duration-300"
                        >
                            <div className="p-8">
                                <div className={`w-14 h-14 rounded-xl ${service.color} flex items-center justify-center mb-6`}>
                                    <service.icon size={28} />
                                </div>
                                <h2 className="text-2xl font-serif font-bold text-slate-800 mb-3">{service.title}</h2>
                                <p className="text-slate-600 mb-6">{service.desc}</p>

                                <ul className="space-y-3 mb-8">
                                    {service.items.map((item, i) => (
                                        <li key={i} className="flex items-center gap-2 text-slate-700 text-sm font-medium">
                                            <div className="w-1.5 h-1.5 rounded-full bg-secondary-DEFAULT"></div>
                                            {item}
                                        </li>
                                    ))}
                                </ul>

                                <Link
                                    to={`/services/${service.id}`}
                                    className="inline-flex items-center text-medical-blue font-bold tracking-wide hover:text-secondary-DEFAULT transition-colors"
                                >
                                    VIEW DETAILS <ArrowRight size={16} className="ml-2" />
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Services;
