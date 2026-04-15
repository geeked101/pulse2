import { NavLink, PricingPackage, ScheduleEntry } from './types';

export const APP_NAME = "The Pulse Fitness Gym";

export const NAVIGATION_LINKS: NavLink[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'trainers', label: 'Trainers' },
  { id: 'schedule', label: 'Schedule' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'contact', label: 'Contact Us' },
];

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'individual-daily',
    name: 'Individual Daily',
    price: '600',
    priceFrequency: '/day',
    features: ['Single Gym Access', 'Floor Trainer Guidance', 'Cardio & Weights'],
    isLimitedTime: false,
    ctaText: 'Visit Today',
  },
  {
    id: 'duo-daily',
    name: 'Duo Daily',
    price: '1,100',
    priceFrequency: '/day',
    features: ['Access for 2 People', 'Partner Workout', 'Floor Trainer Guidance'],
    isLimitedTime: false,
    ctaText: 'Train with a Friend',
  },
  {
    id: 'weekly',
    name: 'Weekly Pass',
    price: '2,000',
    priceFrequency: '/week',
    features: ['7 Consecutive Days Access', 'All Gym Zones', 'Floor Trainer Guidance'],
    isLimitedTime: false,
    ctaText: 'Get Weekly Pass',
  },
  {
    id: 'individual-monthly',
    name: 'Individual Monthly',
    price: '5,000',
    priceFrequency: '/month',
    features: ['Unlimited Access', 'Floor Trainer Guidance', 'Free Fitness Assessment', 'Locker Access'],
    isLimitedTime: false,
    highlight: true,
    ctaText: 'Go Individual',
  },
  {
    id: 'duo-monthly',
    name: 'Duo Monthly',
    price: '9,500',
    priceFrequency: '/month',
    features: ['Price for 2 People', 'Unlimited Access', 'Partner Training Support', 'Save 500/- Monthly'],
    isLimitedTime: false,
    ctaText: 'Join as Duo',
  },
  {
    id: 'three-months',
    name: '3 Months Power',
    price: '14,000',
    priceFrequency: '/3 months',
    features: ['Quarterly Commitment', 'Full Gym Access', 'Strength & HIIT focus'],
    isLimitedTime: false,
    ctaText: 'Commit to 3 Months',
  },
  {
    id: 'six-months',
    name: '6 Months Elite',
    price: '26,000',
    priceFrequency: '/6 months',
    features: ['Bi-Annual Membership', 'Personalized Workout Plan', 'Priority Support'],
    isLimitedTime: false,
    ctaText: 'Go Elite',
  },
  {
    id: 'annual-champion',
    name: '1 Year Champion',
    price: '48,000',
    priceFrequency: '/year',
    features: ['Best Value Package', 'Access 365 Days', 'Annual Fitness Evolution', 'Free Gym Merch'],
    isLimitedTime: false,
    ctaText: 'Become a Champion',
  },
];


export const SCHEDULE_DATA: ScheduleEntry[] = [
  // Monday
  { day: 'Monday', time: '6:00 AM - 7:00 AM', className: 'KATABOX', instructor: 'Pulse Team' },
  { day: 'Monday', time: '6:00 PM - 7:00 PM', className: 'AEROFLOOR', instructor: 'Pulse Team' },
  { day: 'Monday', time: 'WOD', className: 'Full Body Training', instructor: 'Daily Focus' },
  
  // Tuesday
  { day: 'Tuesday', time: '6:00 AM - 7:00 AM', className: 'SPIN', instructor: 'Pulse Team' },
  { day: 'Tuesday', time: '6:00 PM - 7:00 PM', className: 'CIRCUIT & TONING', instructor: 'Pulse Team' },
  { day: 'Tuesday', time: 'WOD', className: 'Upper Body Push', instructor: 'Daily Focus' },

  // Wednesday
  { day: 'Wednesday', time: '6:00 AM - 7:00 AM', className: 'TABATA', instructor: 'Pulse Team' },
  { day: 'Wednesday', time: '6:00 PM - 7:00 PM', className: 'AEROSTEP & TONING', instructor: 'Pulse Team' },
  { day: 'Wednesday', time: 'WOD', className: 'Lower Body (Legs)', instructor: 'Daily Focus' },

  // Thursday
  { day: 'Thursday', time: '6:00 AM - 7:00 AM', className: 'HIIT', instructor: 'Pulse Team' },
  { day: 'Thursday', time: '6:00 PM - 7:00 PM', className: 'SPIN', instructor: 'Pulse Team' },
  { day: 'Thursday', time: 'WOD', className: 'Upper Body Pull', instructor: 'Daily Focus' },

  // Friday
  { day: 'Friday', time: '6:00 AM - 7:00 AM', className: 'STRENGTH TRAINING', instructor: 'Pulse Team' },
  { day: 'Friday', time: '6:00 PM - 7:00 PM', className: 'KATABOX & FULL CORE', instructor: 'Pulse Team' },
  { day: 'Friday', time: 'WOD', className: 'Glutes Focus', instructor: 'Daily Focus' },

  // Saturday
  { day: 'Saturday', time: '10:00 AM - 12:00 PM', className: 'BOOTCAMP', instructor: 'Pulse Team' },
  { day: 'Saturday', time: 'WOD', className: 'Cardio/HIIT', instructor: 'Daily Focus' },

  // Sunday
  { day: 'Sunday', time: 'All Day', className: 'RECOVERY AND REST', instructor: 'Self Care' },
];

export const ABOUT_US_CONTENT = {
  title: "Welcome to Pulse Fitness Gym",
  subtitle: "Ignite Your Potential, Feel the Beat of Your Strength.",
  paragraphs: [
    "At Pulse Fitness Gym, we're more than just a place to work out; we're a vibrant community dedicated to empowering you on your fitness journey. Our state-of-the-art facility, energetic atmosphere, and expert trainers create the perfect environment for you to crush your goals and discover your inner strength.",
    "We believe fitness should be exhilarating and accessible. That's why we offer a diverse range of classes, top-tier equipment, and flexible membership options tailored to your lifestyle. Whether you're a seasoned athlete or just starting, Pulse Fitness is here to support, motivate, and inspire you every step of the way.",
    "Our core values are energy, community, and results. We infuse every class with passion, foster a welcoming and inclusive environment, and are committed to helping you achieve tangible, lasting fitness outcomes. Join us and feel the pulse of a healthier, stronger, and more confident you!"
  ],
  features: [
    { title: "Expert Trainers", description: "Certified professionals dedicated to your success.", icon: "T" },
    { title: "Modern Equipment", description: "Top-of-the-line machines and free weights.", icon: "E" },
    { title: "Dynamic Classes", description: "From HIIT to Yoga, something for everyone.", icon: "C" },
    { title: "Supportive Community", description: "Train with like-minded individuals.", icon: "S" }
  ]
};

export const TESTIMONIALS = [
  {
    id: 1,
    name: "John Doe",
    role: "Member since 2023",
    quote: "The energy here is infectious! The trainers actually care about your progress, and the equipment is top-tier.",
    image: "https://i.pravatar.cc/150?u=john"
  },
  {
    id: 2,
    name: "Sarah Kimani",
    role: "Yoga Enthusiast",
    quote: "The sunrise yoga classes are the best way to start my day. Pulse has become my second home.",
    image: "https://i.pravatar.cc/150?u=sarah"
  },
  {
    id: 3,
    name: "Michael Chen",
    role: "Weightlifter",
    quote: "Best gym in Kitisuru. The community is supportive and the facilities are always clean and well-maintained.",
    image: "https://i.pravatar.cc/150?u=mike"
  }
];

export const CONTACT_INFO = {
  address: "Kitisuru West Mall, along Kirawa Road, next to Kirawa road school",
  locationDetails: "1.9 km from Ngecha, Peponi and Red Hill Link Roads interchange",
  phone: "0117 619 114",
  email: "pulsefitnessgym25@gmail.com",
  socials: {
    instagram: "pulsefitnessgym25",
    tiktok: "pulsefitnessgym25"
  },
  hours: [
    "Monday - Friday: 5:30 AM - 9:00 PM",
    "Saturday/Holidays: 7:00 AM - 7:00 PM",
    "Sunday: Closed (Recovery & Rest)"
  ]
};