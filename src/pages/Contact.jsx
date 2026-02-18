import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import Button from '../components/ui/Button';

const Contact = () => {
    return (
        <div className="pt-24 pb-16">
            <div className="container-custom">
                <div className="text-center mb-16">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-serif font-bold text-slate-800 mb-4"
                    >
                        Contact Us
                    </motion.h1>
                    <p className="text-slate-600 max-w-2xl mx-auto">
                        We'd love to hear from you. Reach out to us for any queries or to book an appointment.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="space-y-8"
                    >
                        <div className="bg-sky-50 p-8 rounded-2xl border border-sky-100">
                            <h3 className="text-2xl font-serif font-bold text-medical-blue mb-6">Get in Touch</h3>
                            <ul className="space-y-6">
                                <li className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-secondary-DEFAULT shadow-sm shrink-0">
                                        <MapPin size={20} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-800 mb-1">Our Location</h4>
                                        <p className="text-slate-600">New government hospital, 520009, Kanuru,<br />Andhra Pradesh 520008</p>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-secondary-DEFAULT shadow-sm shrink-0">
                                        <Phone size={20} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-800 mb-1">Phone Number</h4>
                                        <p className="text-slate-600">9490370599</p>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-secondary-DEFAULT shadow-sm shrink-0">
                                        <Mail size={20} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-800 mb-1">Email Address</h4>
                                        <p className="text-slate-600">pullaakhila04@gmail.com</p>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-secondary-DEFAULT shadow-sm shrink-0">
                                        <Clock size={20} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-800 mb-1">Working Hours</h4>
                                        <p className="text-slate-600">Mon - Sat: 10:00 AM - 6:30 PM</p>
                                        <p className="text-slate-600">Sunday: Closed</p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100"
                    >
                        <h3 className="text-2xl font-serif font-bold text-slate-800 mb-6">Send us a Message</h3>
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                                    <input type="text" id="name" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-medical-blue focus:border-transparent outline-none transition-all" placeholder="John Doe" />
                                </div>
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">Phone Number</label>
                                    <input type="tel" id="phone" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-medical-blue focus:border-transparent outline-none transition-all" placeholder="+91 98765 43210" />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                                <input type="email" id="email" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-medical-blue focus:border-transparent outline-none transition-all" placeholder="john@example.com" />
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">Message</label>
                                <textarea id="message" rows="4" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-medical-blue focus:border-transparent outline-none transition-all" placeholder="How can we help you?"></textarea>
                            </div>
                            <Button variant="primary" className="w-full py-4 text-lg">
                                Send Message
                            </Button>
                        </form>
                    </motion.div>
                </div>

                {/* Map Integration Placeholder */}
                <div className="mt-16 rounded-2xl overflow-hidden shadow-md h-96 bg-slate-200 flex items-center justify-center">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3825.594772186984!2d80.69018447514515!3d16.495966984246835!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a35fb0049257e87%3A0x6333900983693444!2sGovernment%20General%20Hospital%20Kanuru!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Alpha Clinic Location"
                    ></iframe>
                </div>
            </div>
        </div>
    );
};

export default Contact;
