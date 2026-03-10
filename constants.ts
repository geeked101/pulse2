import { NavLink, PricingPackage, ScheduleEntry } from './types';

export const APP_NAME = "The Pulse Fitness Gym";

export const NAVIGATION_LINKS: NavLink[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'schedule', label: 'Schedule' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'contact', label: 'Contact Us' },
];

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'starter',
    name: 'Starter Spark',
    price: '600',
    priceFrequency: '/day',
    features: ['Access to Cardio Zone', 'Locker Rooms', 'Basic Fitness Assessment'],
    isLimitedTime: false,
    ctaText: 'Get Started',
  },
  {
    id: 'summer-surge',
    name: 'Summer Surge',
    price: '4,500',
    priceFrequency: '/month',
    features: [
      'All Starter Spark Benefits',
      'Access to Weight Training Area',
      'Unlimited Group Fitness Classes',
      'Nutrition Quick Guide',
    ],
    isLimitedTime: true,
    validMonths: [4, 5, 6], // May, June, July
    highlight: true,
    ctaText: 'Join The Surge',
  },
  {
    id: 'pro-pulse',
    name: 'Pro Pulse',
    price: '6,500',
    priceFrequency: '/month',
    features: [
      'All Summer Surge Benefits (Year-round)',
      'Access to Functional Training Zone',
      'Sauna & Steam Room Access',
      '1x Monthly Guest Pass',
    ],
    isLimitedTime: false,
    highlight: false,
    ctaText: 'Go Pro',
  },
  {
    id: 'elite-energize',
    name: 'Elite Energize',
    price: '12,000',
    priceFrequency: '/month',
    features: [
      'All Pro Pulse Benefits',
      '2x Personal Training Sessions/Month',
      'Personalized Workout Plan',
      'Towel Service',
      'Smoothie Bar Discount',
    ],
    isLimitedTime: false,
    ctaText: 'Become Elite',
  },
  {
    id: 'power-pack-10',
    name: 'Power Pack 10',
    price: '5,000',
    priceFrequency: '/10 sessions',
    features: ['10 Gym Access Passes', 'Valid for 3 Months', 'Access to All Zones', 'No Commitment'],
    isLimitedTime: false,
    ctaText: 'Grab Pack',
  },
  {
    id: 'annual-champion',
    name: 'Annual Champion',
    price: '65,000',
    priceFrequency: '/year',
    features: ['Equivalent to Pro Pulse', '2 Months Free (vs. Monthly)', 'Priority Class Booking', 'Annual Fitness Review'],
    isLimitedTime: false,
    ctaText: 'Be a Champion',
  },
];


export const SCHEDULE_DATA: ScheduleEntry[] = [
  { day: 'Monday', time: '6:00 AM - 7:00 AM', className: 'Sunrise Cycle', instructor: 'Alex R.' },
  { day: 'Monday', time: '5:30 PM - 6:30 PM', className: 'Strength Circuit', instructor: 'Maria V.' },
  { day: 'Tuesday', time: '9:00 AM - 10:00 AM', className: 'Yoga Flow', instructor: 'Chloe S.' },
  { day: 'Tuesday', time: '6:00 PM - 7:00 PM', className: 'HIIT Blast', instructor: 'Mark P.' },
  { day: 'Wednesday', time: '7:00 AM - 8:00 AM', className: 'Core Fusion', instructor: 'Alex R.' },
  { day: 'Wednesday', time: '6:30 PM - 7:30 PM', className: 'Zumba Party', instructor: 'Sofia L.' },
  { day: 'Thursday', time: '9:00 AM - 10:00 AM', className: 'Pilates Sculpt', instructor: 'Chloe S.' },
  { day: 'Thursday', time: '6:00 PM - 7:00 PM', className: 'Boxing Fit', instructor: 'Mark P.' },
  { day: 'Friday', time: '6:00 AM - 7:00 AM', className: 'Full Body Burn', instructor: 'Maria V.' },
  { day: 'Friday', time: '5:00 PM - 6:00 PM', className: 'Flex & Stretch', instructor: 'Sofia L.' },
  { day: 'Saturday', time: '10:00 AM - 11:30 AM', className: 'Weekend Warrior Bootcamp', instructor: 'Team Pulse' },
  { day: 'Sunday', time: '11:00 AM - 12:00 PM', className: 'Restorative Yoga', instructor: 'Chloe S.' },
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
  address: "Kitisuru Mall",
  phone: "0702063163",
  email: "kjeff8244@gmail.com",
  hours: [
    "Monday - Friday: 5:00 AM - 10:00 PM",
    "Saturday: 7:00 AM - 8:00 PM",
    "Sunday: 8:00 AM - 6:00 PM"
  ]
};