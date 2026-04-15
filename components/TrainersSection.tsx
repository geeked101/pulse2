
import React from 'react';
import SectionWrapper from './SectionWrapper';
import { CONTACT_INFO } from '../constants';

const TRAINERS = [
  {
    name: "Alex 'The Hulk' R.",
    role: "Senior Strength Coach",
    specialty: "Bodybuilding & Powerlifting",
    bio: "With 10+ years of experience, Alex specializes in mass gain and strength optimization.",
    image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=400&h=500"
  },
  {
    name: "Maria Velasquez",
    role: "HIIT & Cardio Specialist",
    specialty: "Fat Loss & Endurance",
    bio: "Maria's high-energy sessions are designed to push your limits and burn calories long after the workout.",
    image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=400&h=500"
  },
  {
    name: "Chloe Simmons",
    role: "Yoga & Pilates Instructor",
    specialty: "Flexibility & Mindfulness",
    bio: "Chloe focuses on the mind-body connection, helping members find balance and inner strength.",
    image: "https://images.unsplash.com/photo-1552196564-972b2013f967?auto=format&fit=crop&q=80&w=400&h=500"
  },
  {
    name: "Mark 'Shadow' P.",
    role: "Boxing & Combat Coach",
    specialty: "Self-Defense & Agility",
    bio: "Former professional boxer, Mark brings technical precision and grit to every combat class.",
    image: "https://images.unsplash.com/photo-1549476464-37392f71752a?auto=format&fit=crop&q=80&w=400&h=500"
  }
];

const TrainersSection: React.FC = () => {
  return (
    <SectionWrapper id="trainers" title="Meet Your Coaches" subtitle="Expert Guidance to Fuel Your Journey" bgClassName="bg-pulse-dark">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {TRAINERS.map((trainer, index) => (
          <div key={index} className="group relative overflow-hidden rounded-2xl bg-neutral-800 transition-all duration-500 hover:-translate-y-2">
            <div className="aspect-[4/5] overflow-hidden">
              <img 
                src={trainer.image} 
                alt={trainer.name} 
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
            <div className="absolute bottom-0 p-6 w-full transform transition-transform duration-500">
              <h3 className="text-xl font-bold text-pulse-yellow mb-1">{trainer.name}</h3>
              <p className="text-pulse-red font-semibold text-sm mb-2">{trainer.role}</p>
              <div className="h-0 overflow-hidden transition-all duration-500 group-hover:h-24">
                <p className="text-gray-300 text-sm mb-2 italic">"{trainer.specialty}"</p>
                <p className="text-gray-400 text-xs leading-relaxed">{trainer.bio}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-20 max-w-4xl mx-auto bg-neutral-900/50 rounded-3xl p-8 md:p-12 border border-white/5 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-pulse-yellow/5 rounded-full blur-3xl -mr-32 -mt-32 transition-colors group-hover:bg-pulse-red/5"></div>
        
        <div className="relative z-10 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h3 className="text-2xl md:text-3xl font-black text-white mb-4 italic uppercase tracking-tighter">Personalized Training</h3>
            <ul className="space-y-3">
              {[
                "One-on-one sessions",
                "Weekly check-ins & progress reports",
                "Custom nutrition & workout plans",
                "Professional fitness assessments"
              ].map(item => (
                <li key={item} className="flex items-center text-gray-400 text-sm">
                  <svg className="h-5 w-5 text-pulse-yellow mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="text-center md:text-right space-y-4">
            <p className="text-gray-400 text-sm leading-relaxed italic border-l-2 md:border-l-0 md:border-r-2 border-pulse-red pl-4 md:pl-0 md:pr-4">
              "Rates are discussed individually with your preferred trainer based on your specific goals and plan."
            </p>
            <a 
              href={`https://wa.me/254${CONTACT_INFO.phone.replace(/^0/, '').replace(/\s+/g, '')}?text=${encodeURIComponent("Hi! I would like to book a consultation at Pulse Fitness Gym.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-pulse-yellow hover:bg-white text-pulse-dark font-black py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-xl uppercase tracking-widest text-xs"
            >
              Book Consultation
            </a>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default TrainersSection;
