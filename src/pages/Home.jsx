import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/ui/Button';
import { ArrowRight, Star, Shield, Clock, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <div className="overflow-hidden">
            {/* Hero Section */}
            <section className="relative h-screen min-h-[600px] flex items-center bg-sky-50">
                <div className="absolute inset-0 z-0">
                    {/* Background Image Placeholder */}
                    <div className="w-full h-full bg-gradient-to-r from-white via-white/80 to-transparent absolute z-10"></div>
                    <img
                        src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2068&auto=format&fit=crop"
                        alt="Clinic Background"
                        className="w-full h-full object-cover object-right"
                    />
                </div>

                <div className="container-custom relative z-20">
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={containerVariants}
                        className="max-w-2xl"
                    >
                        <motion.span variants={itemVariants} className="text-secondary-DEFAULT font-bold tracking-wider uppercase mb-2 block">
                            Advanced Dermatology & Hair Care
                        </motion.span>
                        <motion.h2 variants={itemVariants} className="text-2xl md:text-3xl font-serif font-bold text-medical-blue mb-4">
                            Alpha Hair Transplantation Cosmetics and laser Clinic
                        </motion.h2>
                        <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-slate-800 leading-tight mb-6">
                            Reveal Your True <span className="text-medical-blue">Radiance</span>
                        </motion.h1>
                        <motion.p variants={itemVariants} className="text-lg text-slate-600 mb-8 leading-relaxed">
                            Experience world-class skin and hair treatments tailored to your unique needs. Our expert team uses state-of-the-art technology to help you look and feel your best.
                        </motion.p>
                        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
                            <Link to="/book-appointment">
                                <Button variant="primary" className="w-full sm:w-auto">
                                    Book Appointment
                                </Button>
                            </Link>
                            <Link to="/services">
                                <Button variant="outline" className="w-full sm:w-auto">
                                    Explore Services
                                </Button>
                            </Link>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Services Overview */}
            <section className="py-20 bg-white">
                <div className="container-custom">
                    <div className="text-center mb-16 max-w-3xl mx-auto">
                        <span className="text-secondary-DEFAULT font-bold tracking-wider uppercase mb-2 block">Our Expertise</span>
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-800 mb-4">Comprehensive Care for Skin & Hair</h2>
                        <p className="text-slate-600">We offer a wide range of advanced treatments designed to deliver exceptional results.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            {
                                title: 'Skin Treatments',
                                desc: 'Advanced solutions for acne, pigmentation, aging, and clearer skin.',
                                image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop',
                                link: '/services/skin'
                            },
                            {
                                title: 'Hair Treatments',
                                desc: 'Effective therapies for hair loss, dandruff, and scalp health.',
                                image: 'https://images.unsplash.com/photo-1562963570-9de961184a4b?q=80&w=1974&auto=format&fit=crop',
                                link: '/services/hair'
                            },
                            {
                                title: 'Hair Transplant',
                                desc: 'Natural-looking hair restoration using FUE and DHI techniques.',
                                image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=2025&auto=format&fit=crop',
                                link: '/services/transplant'
                            },
                            {
                                title: 'Salon Services',
                                desc: 'Professional styling, coloring, and grooming services.',
                                image: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=2069&auto=format&fit=crop',
                                link: '/services/salon'
                            }
                        ].map((service, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ y: -10 }}
                                className="bg-white rounded-xl shadow-lg overflow-hidden group border border-slate-100"
                            >
                                <div className="h-48 overflow-hidden">
                                    <img
                                        src={service.image}
                                        alt={service.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-serif font-bold text-slate-800 mb-3">{service.title}</h3>
                                    <p className="text-slate-600 mb-4 text-sm line-clamp-2">{service.desc}</p>
                                    <Link to={service.link} className="inline-flex items-center text-medical-blue font-medium hover:text-secondary-DEFAULT transition-colors">
                                        Learn More <ArrowRight size={16} className="ml-1" />
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-20 bg-sky-50">
                <div className="container-custom">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="relative">
                            <div className="absolute -top-4 -left-4 w-24 h-24 bg-secondary-light rounded-full opacity-50 z-0"></div>
                            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-medical-blue rounded-full opacity-10 z-0"></div>
                            <img
                                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2080&auto=format&fit=crop"
                                alt="Doctor with patient"
                                className="rounded-2xl shadow-xl relative z-10 w-full"
                            />
                        </div>

                        <div>
                            <span className="text-secondary-DEFAULT font-bold tracking-wider uppercase mb-2 block">Why Choose Us</span>
                            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-800 mb-6">Expert Care You Can Trust</h2>
                            <p className="text-slate-600 mb-8 leading-relaxed">
                                We combine medical expertise with artistic precision to deliver results that look natural and beautiful. Our patient-centric approach ensures you receive the highest standard of care in a comfortable environment.
                            </p>

                            <div className="space-y-6">
                                {[
                                    { icon: Award, title: 'Certified Experts', desc: 'Board-certified dermatologists and hair specialists.' },
                                    { icon: Shield, title: 'Safe & Hygienic', desc: 'Strict sterilization protocols and safety measures.' },
                                    { icon: Star, title: 'Advanced Technology', desc: 'Latest FDA-approved equipment for best results.' },
                                    { icon: Clock, title: 'Patient Focused', desc: 'Personalized treatment plans and dedicated aftercare.' },
                                ].map((feature, index) => (
                                    <div key={index} className="flex gap-4">
                                        <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-medical-blue shadow-sm shrink-0">
                                            <feature.icon size={24} />
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-bold text-slate-800 mb-1">{feature.title}</h4>
                                            <p className="text-slate-600 text-sm">{feature.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-medical-blue relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12"></div>
                <div className="container-custom relative z-10 text-center">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">Ready to Transform Your Look?</h2>
                    <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
                        Book your consultation today and take the first step towards confidence. Our experts are here to guide you.
                    </p>
                    <Link to="/book-appointment">
                        <Button variant="secondary" className="px-8 py-4 text-lg">
                            Book Appointment Now
                        </Button>
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
