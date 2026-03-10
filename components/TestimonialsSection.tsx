import React from 'react';
import SectionWrapper from './SectionWrapper';
import { TESTIMONIALS } from '../constants';

const TestimonialsSection: React.FC = () => {
    return (
        <SectionWrapper
            id="testimonials"
            title="What Our Members Say"
            subtitle="Real stories from our Pulse community."
            bgClassName="bg-pulse-dark"
        >
            <div className="grid md:grid-cols-3 gap-8">
                {TESTIMONIALS.map((t) => (
                    <div
                        key={t.id}
                        className="bg-neutral-800/50 p-8 rounded-2xl border border-white/5 flex flex-col items-center text-center group hover:bg-neutral-800 transition-all duration-300"
                    >
                        <div className="mb-6 relative">
                            <div className="absolute inset-0 bg-pulse-red rounded-full blur-md opacity-20 group-hover:opacity-40 transition-opacity"></div>
                            <img
                                src={t.image}
                                alt={t.name}
                                className="w-20 h-20 rounded-full border-2 border-pulse-yellow relative z-10"
                            />
                        </div>
                        <p className="text-gray-300 italic mb-6 leading-relaxed">
                            "{t.quote}"
                        </p>
                        <div>
                            <h4 className="text-white font-bold text-lg">{t.name}</h4>
                            <p className="text-pulse-yellow text-sm font-medium">{t.role}</p>
                        </div>
                    </div>
                ))}
            </div>
        </SectionWrapper>
    );
};

export default TestimonialsSection;
