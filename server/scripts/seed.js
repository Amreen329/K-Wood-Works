import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import Project from '../models/Project.js';
import Category from '../models/Category.js';
import Testimonial from '../models/Testimonial.js';
import AdminUser from '../models/AdminUser.js';

dotenv.config();

const IMG = {
  kitchen: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&q=80',
  wardrobe: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80',
  dining: 'https://images.unsplash.com/photo-1617806119703-75447faba769?w=800&q=80',
  tv: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
  office: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
  door: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
  cot: 'https://images.unsplash.com/photo-1616594039964-40885a7acbde?w=800&q=80',
  pooja: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80',
  cupboard: 'https://images.unsplash.com/photo-1615529328331-f8917597711f?w=800&q=80',
  custom: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80',
  hero1: 'https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=1920&q=80',
  hero2: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1920&q=80',
  hero3: 'https://images.unsplash.com/photo-1617806119703-75447faba769?w=1920&q=80',
  workshop: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=800&q=80',
  before: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
  after: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80',
};

const categories = [
  { name: 'Cupboards', slug: 'cupboards', image: IMG.cupboard, order: 1 },
  { name: 'TV Units', slug: 'tv-units', image: IMG.tv, order: 2 },
  { name: 'Cots', slug: 'cots', image: IMG.cot, order: 3 },
  { name: 'Deewan Cots', slug: 'deewan-cots', image: IMG.cot, order: 4 },
  { name: 'Dining Tables', slug: 'dining-tables', image: IMG.dining, order: 5 },
  { name: 'Modular Kitchens', slug: 'modular-kitchens', image: IMG.kitchen, order: 6 },
  { name: 'Wardrobes', slug: 'wardrobes', image: IMG.wardrobe, order: 7 },
  { name: 'Wooden Doors', slug: 'wooden-doors', image: IMG.door, order: 8 },
  { name: 'Office Furniture', slug: 'office-furniture', image: IMG.office, order: 9 },
  { name: 'Ceiling Works', slug: 'ceiling-works', image: IMG.custom, order: 10 },
  { name: 'Pooja Units', slug: 'pooja-units', image: IMG.pooja, order: 11 },
  { name: 'Custom Furniture', slug: 'custom-furniture', image: IMG.custom, order: 12 },
];

const projects = [
  {
    title: 'Premium Teak Modular Kitchen',
    category: 'Modular Kitchens',
    description: 'A fully custom modular kitchen with soft-close drawers, granite countertop, and premium teak finish cabinetry designed for maximum storage and elegance.',
    images: [IMG.kitchen, IMG.wardrobe, IMG.dining],
    material: 'Teak Wood, Marine Plywood',
    finish: 'Matte Polyurethane',
    designStyle: 'Contemporary',
    customerRequirements: 'Maximum storage, easy maintenance, modern look',
    featured: true,
    beforeImage: IMG.before,
    afterImage: IMG.after,
    location: 'Hyderabad',
    completionYear: 2024,
  },
  {
    title: 'Walnut Walk-in Wardrobe',
    category: 'Wardrobes',
    description: 'Floor-to-ceiling walk-in wardrobe with LED lighting, mirror panels, and organized compartments for sarees, suits, and accessories.',
    images: [IMG.wardrobe, IMG.cupboard],
    material: 'Walnut Veneer, MDF',
    finish: 'Satin Lacquer',
    designStyle: 'Luxury Modern',
    featured: true,
    location: 'Secunderabad',
    completionYear: 2024,
  },
  {
    title: 'Designer TV Entertainment Unit',
    category: 'TV Units',
    description: 'Floating TV unit with concealed wiring, display shelves, and integrated ambient lighting for a minimalist living room.',
    images: [IMG.tv, IMG.custom],
    material: 'Engineered Wood, Glass',
    finish: 'High Gloss',
    designStyle: 'Minimalist',
    featured: true,
    location: 'Banjara Hills',
    completionYear: 2023,
  },
  {
    title: 'Solid Wood Dining Set',
    category: 'Dining Tables',
    description: 'Handcrafted 8-seater dining table with matching chairs, carved legs, and natural wood grain highlight.',
    images: [IMG.dining, IMG.custom],
    material: 'Solid Sheesham',
    finish: 'Natural Oil Polish',
    designStyle: 'Traditional',
    featured: true,
    location: 'Gachibowli',
    completionYear: 2023,
  },
  {
    title: 'Master Bedroom Cot with Storage',
    category: 'Cots',
    description: 'King-size cot with hydraulic storage, headboard shelving, and matching side tables.',
    images: [IMG.cot, IMG.wardrobe],
    material: 'Rubber Wood, Plywood',
    finish: 'Walnut Stain',
    designStyle: 'Modern Classic',
    featured: false,
    location: 'Madhapur',
    completionYear: 2024,
  },
  {
    title: 'Teak Pooja Mandir Unit',
    category: 'Pooja Units',
    description: 'Traditional pooja unit with carved pillars, drawer storage for pooja items, and brass accent details.',
    images: [IMG.pooja, IMG.door],
    material: 'Teak Wood',
    finish: 'Antique Gold Highlights',
    designStyle: 'Traditional Indian',
    featured: true,
    location: 'Kukatpally',
    completionYear: 2024,
  },
  {
    title: 'Executive Office Workstation',
    category: 'Office Furniture',
    description: 'Custom L-shaped desk with cable management, filing cabinets, and conference table for a corporate office.',
    images: [IMG.office, IMG.cupboard],
    material: 'Commercial Plywood, Laminate',
    finish: 'Matte Grey Laminate',
    designStyle: 'Corporate',
    featured: false,
    location: 'HITEC City',
    completionYear: 2023,
  },
  {
    title: 'Solid Teak Main Door',
    category: 'Wooden Doors',
    description: 'Security-grade main door with designer panel carving, brass fittings, and weather-resistant finish.',
    images: [IMG.door, IMG.custom],
    material: 'Solid Teak',
    finish: 'Exterior Grade PU',
    designStyle: 'Heritage',
    featured: false,
    location: 'Jubilee Hills',
    completionYear: 2024,
  },
  {
    title: 'Kitchen Storage Cupboards',
    category: 'Cupboards',
    description: 'Floor and wall-mounted storage cupboards with spice racks, pull-out trays, and soft-close hinges.',
    images: [IMG.cupboard, IMG.kitchen],
    material: 'BWP Plywood',
    finish: 'Laminate White & Wood',
    designStyle: 'Functional Modern',
    featured: false,
    location: 'LB Nagar',
    completionYear: 2023,
  },
  {
    title: 'Deewan Cot with Drawers',
    category: 'Deewan Cots',
    description: 'Space-saving deewan cot with deep storage drawers, ideal for guest rooms and compact spaces.',
    images: [IMG.cot, IMG.cupboard],
    material: 'Rubber Wood',
    finish: 'Natural Teak Stain',
    designStyle: 'Compact Living',
    featured: false,
    location: 'Ameerpet',
    completionYear: 2024,
  },
  {
    title: 'False Ceiling with Wood Paneling',
    category: 'Ceiling Works',
    description: 'Decorative wooden ceiling panels with cove lighting for living and dining areas.',
    images: [IMG.custom, IMG.dining],
    material: 'MDF, Veneer',
    finish: 'Matte Walnut',
    designStyle: 'Contemporary',
    featured: false,
    location: 'Financial District',
    completionYear: 2023,
  },
  {
    title: 'Bespoke Bookshelf Wall',
    category: 'Custom Furniture',
    description: 'Full-wall custom bookshelf with ladder access, display niches, and integrated study desk.',
    images: [IMG.custom, IMG.office],
    material: 'Oak Veneer',
    finish: 'Clear Lacquer',
    designStyle: 'Scandinavian',
    featured: true,
    location: 'Kondapur',
    completionYear: 2024,
  },
];

const testimonials = [
  {
    name: 'Rajesh Kumar',
    role: 'Homeowner',
    location: 'Hyderabad',
    rating: 5,
    text: 'Exceptional craftsmanship on our modular kitchen. Every detail was perfect and delivered on time. Highly recommend for premium woodwork.',
    featured: true,
  },
  {
    name: 'Priya Sharma',
    role: 'Interior Designer',
    location: 'Secunderabad',
    rating: 5,
    text: 'I collaborate with many carpenters — this team stands out for quality finishes and professional execution. My clients are always impressed.',
    featured: true,
  },
  {
    name: 'Ahmed Farooq',
    role: 'Business Owner',
    location: 'HITEC City',
    rating: 5,
    text: 'Our entire office furniture was custom-built. Sturdy, elegant, and exactly as designed. Will definitely work with them again.',
    featured: true,
  },
  {
    name: 'Lakshmi Devi',
    role: 'Customer',
    location: 'Kukatpally',
    rating: 5,
    text: 'The pooja unit they made for our home is beautiful. Traditional design with modern functionality. Very satisfied.',
    featured: true,
  },
];

async function seed() {
  await connectDB();
  console.log('Clearing existing data...');
  await Promise.all([
    Project.deleteMany({}),
    Category.deleteMany({}),
    Testimonial.deleteMany({}),
  ]);

  await Category.insertMany(categories);
  console.log('Categories seeded');

  for (const p of projects) {
    await Project.create(p);
  }
  console.log('Projects seeded');

  await Testimonial.insertMany(testimonials);
  console.log('Testimonials seeded');

  const adminEmail = process.env.ADMIN_EMAIL || 'admin@carpentry.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@12345';
  await AdminUser.deleteMany({ email: adminEmail });
  await AdminUser.create({
    name: 'Admin',
    email: adminEmail,
    password: adminPassword,
  });
  console.log(`Admin created: ${adminEmail}`);

  console.log('Seed complete!');
  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
