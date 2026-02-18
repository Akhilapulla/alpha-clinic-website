import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const About = () => {
    return (
        <div className="pt-24 pb-16">
            <div className="container-custom">
                {/* Header */}
                <div className="text-center mb-16">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-serif font-bold text-slate-800 mb-4"
                    >
                        About Our Clinic
                    </motion.h1>
                    <div className="w-24 h-1 bg-medical-blue mx-auto rounded-full"></div>
                </div>

                {/* Content Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <h2 className="text-3xl font-serif font-bold text-slate-800 mb-6">Excellence in Everything We Do</h2>
                        <p className="text-slate-600 mb-6 leading-relaxed">
                            Established in 2020, our clinic has quickly become a trusted name in dermatology and hair restoration. We believe that everyone deserves to feel confident in their own skin. Our team of board-certified dermatologists and experienced technicians is dedicated to providing personalized care using the latest technology.
                        </p>
                        <p className="text-slate-600 mb-8 leading-relaxed">
                            We combine medical science with aesthetic artistry to deliver natural-looking results. Whether you are seeking treatment for a skin condition, looking to restore your hair, or simply want to pamper yourself, we are here to guide you on your journey.
                        </p>

                        <div className="space-y-4">
                            {[
                                "State-of-the-art FDA approved technology",
                                "Team of experienced specialists",
                                "Patient-centric approach",
                                "Safe and hygienic environment"
                            ].map((item, index) => (
                                <div key={index} className="flex items-center gap-3">
                                    <CheckCircle className="text-secondary-DEFAULT shrink-0" size={20} />
                                    <span className="text-slate-700 font-medium">{item}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className="relative"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop"
                            alt="Clinic Interior"
                            className="rounded-2xl shadow-xl w-full"
                        />
                        <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg border border-slate-100 hidden md:block">
                            <div className="text-4xl font-bold text-medical-blue mb-1">5+</div>
                            <div className="text-slate-600 text-sm font-medium">Years of Experience</div>
                        </div>
                    </motion.div>
                </div>

                {/* Mission & Vision */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <motion.div
                        whileHover={{ y: -5 }}
                        className="bg-sky-50 p-8 rounded-2xl border border-sky-100"
                    >
                        <h3 className="text-2xl font-serif font-bold text-medical-blue mb-4">Our Mission</h3>
                        <p className="text-slate-600 leading-relaxed">
                            To provide accessible, high-quality dermatological and hair care solutions that empower our patients to look and feel their best, fostering confidence and well-being through expert medical practice and compassionate care.
                        </p>
                    </motion.div>
                    <motion.div
                        whileHover={{ y: -5 }}
                        className="bg-amber-50 p-8 rounded-2xl border border-amber-100"
                    >
                        <h3 className="text-2xl font-serif font-bold text-secondary-dark mb-4">Our Vision</h3>
                        <p className="text-slate-600 leading-relaxed">
                            To be the leading center of excellence for aesthetic and clinical dermatology in the region, recognized for our commitment to innovation, patient safety, and outstanding results.
                        </p>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default About;
