import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, Clock } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-medical-blue text-white pt-16 pb-8">
            <div className="container-custom">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand & About */}
                    <div>
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-medical-blue font-serif font-bold text-xl">
                                C
                            </div>
                            <div>
                                <span className="text-lg font-serif font-bold text-white block leading-tight">
                                    Alpha Hair Transplantation Cosmetics and laser Clinic
                                </span>
                            </div>
                        </div>
                        <p className="text-slate-200 text-sm leading-relaxed mb-6">
                            Providing world-class dermatology and hair treatments with advanced technology and expert care. Your beauty and confidence are our priority.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary-DEFAULT transition-colors">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary-DEFAULT transition-colors">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary-DEFAULT transition-colors">
                                <Twitter size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-serif font-semibold mb-6 text-secondary-light">Quick Links</h3>
                        <ul className="space-y-3">
                            <li>
                                <Link to="/" className="text-slate-200 hover:text-secondary-DEFAULT transition-colors">Home</Link>
                            </li>
                            <li>
                                <Link to="/about" className="text-slate-200 hover:text-secondary-DEFAULT transition-colors">About Us</Link>
                            </li>
                            <li>
                                <Link to="/services" className="text-slate-200 hover:text-secondary-DEFAULT transition-colors">Our Services</Link>
                            </li>
                            <li>
                                <Link to="/gallery" className="text-slate-200 hover:text-secondary-DEFAULT transition-colors">Gallery</Link>
                            </li>
                            <li>
                                <Link to="/doctors" className="text-slate-200 hover:text-secondary-DEFAULT transition-colors">Our Doctors</Link>
                            </li>
                            <li>
                                <Link to="/contact" className="text-slate-200 hover:text-secondary-DEFAULT transition-colors">Contact Us</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-lg font-serif font-semibold mb-6 text-secondary-light">Our Services</h3>
                        <ul className="space-y-3">
                            <li>
                                <Link to="/services/skin" className="text-slate-200 hover:text-secondary-DEFAULT transition-colors">Skin Treatments</Link>
                            </li>
                            <li>
                                <Link to="/services/hair" className="text-slate-200 hover:text-secondary-DEFAULT transition-colors">Hair Treatments</Link>
                            </li>
                            <li>
                                <Link to="/services/transplant" className="text-slate-200 hover:text-secondary-DEFAULT transition-colors">Hair Transplant</Link>
                            </li>
                            <li>
                                <Link to="/services/salon" className="text-slate-200 hover:text-secondary-DEFAULT transition-colors">Salon Services</Link>
                            </li>
                            <li>
                                <Link to="/services/laser" className="text-slate-200 hover:text-secondary-DEFAULT transition-colors">Laser Treatments</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-lg font-serif font-semibold mb-6 text-secondary-light">Contact Info</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin className="text-secondary-DEFAULT shrink-0 mt-1" size={18} />
                                <span className="text-slate-200 text-sm">
                                    New government hospital, 520009, Kanuru, Andhra Pradesh 520008
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="text-secondary-DEFAULT shrink-0" size={18} />
                                <a href="tel:9490370599" className="text-slate-200 text-sm hover:text-secondary-DEFAULT">
                                    9490370599
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="text-secondary-DEFAULT shrink-0" size={18} />
                                <a href="mailto:pullaakhila04@gmail.com" className="text-slate-200 text-sm hover:text-secondary-DEFAULT">
                                    pullaakhila04@gmail.com
                                </a>
                            </li>
                            <li className="flex items-start gap-3">
                                <Clock className="text-secondary-DEFAULT shrink-0 mt-1" size={18} />
                                <span className="text-slate-200 text-sm">
                                    Mon - Sat: 10:00 AM - 6:30 PM<br />
                                    Sun: Closed
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-secondary-light text-sm">
                        © {new Date().getFullYear()} Alpha Hair Transplantation Cosmetics and laser Clinic. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        <Link to="/privacy" className="text-secondary-light/60 text-sm hover:text-secondary-light">Privacy Policy</Link>
                        <Link to="/terms" className="text-secondary-light/60 text-sm hover:text-secondary-light">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
