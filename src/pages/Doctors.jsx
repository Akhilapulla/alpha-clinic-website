import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Twitter, Mail } from 'lucide-react';

const doctors = [
    {
        name: "Dr. Chandra Sekhar",
        specialty: "Hair & Cosmotology",
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2070&auto=format&fit=crop",
        bio: "Expert in Hair Transplantation and Cosmotology with years of experience."
    },
    {
        name: "Dr. Deepthi",
        specialty: "Dermatologist",
        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=2070&auto=format&fit=crop",
        bio: "Specialist in dermatology and skin care treatments."
    }
];

const Doctors = () => {
    return (
        <div className="pt-24 pb-16">
            <div className="container-custom">
                <div className="text-center mb-16">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-serif font-bold text-slate-800 mb-4"
                    >
                        Meet Our Experts
                    </motion.h1>
                    <p className="text-slate-600 max-w-2xl mx-auto">
                        Our team of board-certified specialists is dedicated to providing you with the highest standard of care.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {doctors.map((doctor, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-100 hover:shadow-xl transition-all duration-300 group"
                        >
                            <div className="h-80 overflow-hidden relative">
                                <img
                                    src={doctor.image}
                                    alt={doctor.name}
                                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                                    <div className="flex gap-4">
                                        <a href="#" className="p-2 bg-white rounded-full text-medical-blue hover:bg-secondary-DEFAULT hover:text-white transition-colors">
                                            <Linkedin size={20} />
                                        </a>
                                        <a href="#" className="p-2 bg-white rounded-full text-medical-blue hover:bg-secondary-DEFAULT hover:text-white transition-colors">
                                            <Twitter size={20} />
                                        </a>
                                        <a href="#" className="p-2 bg-white rounded-full text-medical-blue hover:bg-secondary-DEFAULT hover:text-white transition-colors">
                                            <Mail size={20} />
                                        </a>
                                    </div>
                                </div>
                            </div>
                            <div className="p-6 text-center">
                                <h3 className="text-xl font-serif font-bold text-slate-800 mb-1">{doctor.name}</h3>
                                <p className="text-secondary-DEFAULT font-medium text-sm mb-4 uppercase tracking-wide">{doctor.specialty}</p>
                                <p className="text-slate-600 text-sm leading-relaxed">{doctor.bio}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Doctors;
