import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, Phone, Mail, FileText } from 'lucide-react';
import Button from '../components/ui/Button';

const BookAppointment = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        date: '',
        treatment: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form Submitted:', formData);
        alert('Thank you! Your appointment request has been received.');
    };

    return (
        <div className="pt-24 pb-16 bg-sky-50 min-h-screen">
            <div className="container-custom">
                <div className="text-center mb-12">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-serif font-bold text-slate-800 mb-4"
                    >
                        Book an Appointment
                    </motion.h1>
                    <p className="text-slate-600 max-w-2xl mx-auto">
                        Take the first step towards your transformation. Fill out the form below and we will contact you to confirm your slot.
                    </p>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden"
                >
                    <div className="bg-medical-blue p-6 text-white text-center">
                        <h2 className="text-xl font-bold">Appointment Request Form</h2>
                    </div>

                    <form onSubmit={handleSubmit} className="p-8 md:p-12 space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
                                    <User size={16} className="text-medical-blue" /> Full Name
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-medical-blue focus:border-transparent outline-none transition-all"
                                    placeholder="John Doe"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
                                    <Phone size={16} className="text-medical-blue" /> Phone Number
                                </label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-medical-blue focus:border-transparent outline-none transition-all"
                                    placeholder="+91 98765 43210"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
                                    <Mail size={16} className="text-medical-blue" /> Email Address
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-medical-blue focus:border-transparent outline-none transition-all"
                                    placeholder="john@example.com"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
                                    <Calendar size={16} className="text-medical-blue" /> Preferred Date
                                </label>
                                <input
                                    type="date"
                                    name="date"
                                    value={formData.date}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-medical-blue focus:border-transparent outline-none transition-all"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
                                <FileText size={16} className="text-medical-blue" /> Treatment Type
                            </label>
                            <select
                                name="treatment"
                                value={formData.treatment}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-medical-blue focus:border-transparent outline-none transition-all"
                            >
                                <option value="">Select a Treatment</option>
                                <option value="Skin Consultation">Skin Consultation</option>
                                <option value="Hair Consultation">Hair Consultation</option>
                                <option value="Hair Transplant">Hair Transplant</option>
                                <option value="Laser Treatment">Laser Treatment</option>
                                <option value="Salon Service">Salon Service</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
                                <FileText size={16} className="text-medical-blue" /> Message (Optional)
                            </label>
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                rows="4"
                                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-medical-blue focus:border-transparent outline-none transition-all"
                                placeholder="Tell us more about your concern..."
                            ></textarea>
                        </div>

                        <Button variant="primary" className="w-full py-4 text-lg mt-4">
                            Confirm Appointment Request
                        </Button>
                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default BookAppointment;
