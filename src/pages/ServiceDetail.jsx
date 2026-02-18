import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import Button from '../components/ui/Button';

const serviceDetails = {
    skin: {
        title: 'Skin Treatments',
        description: 'Our advanced skin treatments are designed to address a variety of concerns, from acne and scars to pigmentation and aging. We use safe, proven methods to help you achieve clear, radiant skin.',
        image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=2070&auto=format&fit=crop',
        treatments: [
            { name: 'Acne & Scar Treatment', desc: 'Customized plans combining peels, lasers, and medication to clear acne and reduce scarring.' },
            { name: 'Anti-Aging Solutions', desc: 'Botox, fillers, and thread lifts to restore youthful volume and smooth wrinkles.' },
            { name: 'Pigmentation Correction', desc: 'Targeted treatments for melasma, sun spots, and uneven skin tone.' },
            { name: 'Chemical Peels', desc: 'Exfoliating treatments to renew skin texture and improve clarity.' },
            { name: 'Hydrafacial', desc: 'Deep cleansing and hydration for an instant glow.' }
        ]
    },
    hair: {
        title: 'Hair Treatments',
        description: 'We offer comprehensive solutions for hair loss, thinning, and scalp conditions. Our treatments stimulate growth and improve hair health.',
        image: 'https://images.unsplash.com/photo-1580618672502-d2edcca98c71?q=80&w=2070&auto=format&fit=crop',
        treatments: [
            { name: 'PRP Therapy', desc: 'Platelet-Rich Plasma therapy to stimulate hair follicles and promote growth.' },
            { name: 'GFC Treatment', desc: 'Growth Factor Concentrate therapy for advanced hair restoration.' },
            { name: 'Dandruff Control', desc: 'Medical-grade treatments to eliminate dandruff and soothe the scalp.' },
            { name: 'Hair Fall Treatment', desc: 'Holistic approach addressing root causes of hair loss.' },
            { name: 'Scalp Micropigmentation', desc: 'Non-invasive cosmetic procedure to create the appearance of fuller hair.' }
        ]
    },
    transplant: {
        title: 'Hair Transplant',
        description: 'Restore your hairline and confidence with our advanced hair transplant techniques. We ensure natural-looking results with minimal downtime.',
        image: 'https://images.unsplash.com/photo-1606265752435-08e7ff26b001?q=80&w=2070&auto=format&fit=crop',
        treatments: [
            { name: 'FUE Transplant', desc: 'Follicular Unit Extraction for scarless, natural results.' },
            { name: 'DHI Technique', desc: 'Direct Hair Implantation for higher density and faster recovery.' },
            { name: 'Beard Transplant', desc: 'Restoring density and shape to facial hair.' },
            { name: 'Eyebrow Restoration', desc: 'Permanent solution for thinning eyebrows.' },
            { name: 'Female Hair Transplant', desc: 'Specialized techniques for women hair restoration.' }
        ]
    },
    salon: {
        title: 'Salon Services',
        description: 'Pamper yourself with our premium salon services. From haircuts to facials, our expert stylists and estheticians are here to serve you.',
        image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1974&auto=format&fit=crop',
        treatments: [
            { name: 'Hair Styling & Cutting', desc: 'Expert cuts and styling for men and women.' },
            { name: 'Hair Coloring', desc: 'Premium color services using safe, high-quality products.' },
            { name: 'Bridal Makeup', desc: 'Complete bridal packages for your special day.' },
            { name: 'Manicure & Pedicure', desc: 'Relaxing hand and foot care services.' },
            { name: 'Facials & Cleanups', desc: 'Rejuvenating facials for all skin types.' }
        ]
    }
};

const ServiceDetail = () => {
    const { category } = useParams();
    const service = serviceDetails[category];

    if (!service) {
        return <div className="pt-32 text-center">Service not found</div>;
    }

    return (
        <div className="pt-24 pb-16">
            <div className="container-custom">
                <Link to="/services" className="inline-flex items-center text-slate-500 hover:text-medical-blue mb-8 transition-colors">
                    <ArrowLeft size={20} className="mr-2" /> Back to Services
                </Link>

                {/* Hero */}
                <div className="relative rounded-3xl overflow-hidden h-[300px] md:h-[400px] mb-12">
                    <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                        <div className="p-8 md:p-12">
                            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">{service.title}</h1>
                            <p className="text-slate-200 max-w-2xl text-lg">{service.description}</p>
                        </div>
                    </div>
                </div>

                {/* Treatments Grid */}
                <h2 className="text-2xl font-serif font-bold text-slate-800 mb-8">Available Treatments</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                    {service.treatments.map((item, index) => (
                        <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:border-medical-blue transition-colors group">
                            <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-medical-blue transition-colors">{item.name}</h3>
                            <p className="text-slate-600">{item.desc}</p>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="bg-sky-50 rounded-2xl p-8 md:p-12 text-center">
                    <h2 className="text-2xl md:text-3xl font-serif font-bold text-medical-blue mb-4">Interested in these services?</h2>
                    <p className="text-slate-600 mb-8 max-w-xl mx-auto">
                        Schedule a consultation with our experts to discuss the best treatment plan for you.
                    </p>
                    <Link to="/book-appointment">
                        <Button variant="primary" className="px-8 py-3">
                            Book Appointment Now
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ServiceDetail;
