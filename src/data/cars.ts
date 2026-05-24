import { Car, Review } from '../types';

export const INITIAL_CARS: Car[] = [
  {
    id: 'suzuki-alto-2008',
    make: 'Suzuki',
    model: 'Alto VXR',
    year: 2008,
    price: '890,000 PKR',
    priceNum: 890000,
    mileage: '115,000 km',
    transmission: 'Manual',
    fuelType: 'Petrol & CNG',
    engine: '1000cc',
    image: 'https://res.cloudinary.com/dccon3vwq/image/upload/f_auto,q_auto/1000250746_wcwp0u',
    featured: true,
    color: 'Solid White',
    specs: ['Chilled A/C', 'CNG Cylinder Installed', 'Lifetime Token Tax Cleared', 'New Dunlop Tyres', 'Kenwood Sound System'],
    inspectionPassed: true
  },
  {
    id: 'suzuki-mehran-2018',
    make: 'Suzuki',
    model: 'Mehran VX Euro II',
    year: 2018,
    price: '1,250,000 PKR',
    priceNum: 1250000,
    mileage: '65,000 km',
    transmission: 'Manual',
    fuelType: 'Petrol',
    engine: '800cc',
    image: 'https://res.cloudinary.com/dccon3vwq/image/upload/f_auto,q_auto/1000250747_txwyux',
    featured: true,
    color: 'Solid White',
    specs: ['Euro II Engine', 'Manual Windows', 'Fabric Seats', 'A/C Equipped', 'Original Book & File'],
    inspectionPassed: true
  },
  {
    id: 'suzuki-khyber-1998',
    make: 'Suzuki',
    model: 'Khyber Limited Edition',
    year: 1998,
    price: '480,000 PKR',
    priceNum: 480000,
    mileage: '142,000 km',
    transmission: 'Manual',
    fuelType: 'Petrol',
    engine: '1000cc',
    image: 'https://res.cloudinary.com/dccon3vwq/image/upload/f_auto,q_auto/1000250748_p8zeln',
    featured: false,
    color: 'Silky Silver',
    specs: ['Cassette Player', 'Spare Wheel', 'Token Cleared', 'Lahore Registered'],
    inspectionPassed: true
  },
  {
    id: 'suzuki-cultus-2007',
    make: 'Suzuki',
    model: 'Cultus VXR (Carb)',
    year: 2007,
    price: '850,000 PKR',
    priceNum: 850000,
    mileage: '128,000 km',
    transmission: 'Manual',
    fuelType: 'Petrol & CNG',
    engine: '1000cc',
    image: 'https://res.cloudinary.com/dccon3vwq/image/upload/f_auto,q_auto/1000250749_ojvjwf',
    featured: true,
    color: 'Graphite Grey',
    specs: ['Working Air Conditioning', 'CNG Kit Active', 'Clean Engine Bay', 'Alloy Wheels', 'First Owner File'],
    inspectionPassed: true
  },
  {
    id: 'toyota-corolla-1996',
    make: 'Toyota',
    model: 'Corolla XE Indus',
    year: 1996,
    price: '1,150,000 PKR',
    priceNum: 1150000,
    mileage: '198,000 km',
    transmission: 'Manual',
    fuelType: 'Petrol',
    engine: '1300cc',
    image: 'https://res.cloudinary.com/dccon3vwq/image/upload/f_auto,q_auto/1000250750_rxc8uo',
    featured: true,
    color: 'Royal Maroon',
    specs: ['Indus Shape Classic', 'Power Steering', 'Power Windows', 'Android Screen Installed', 'Original Number Plates'],
    inspectionPassed: true
  },
  {
    id: 'hyundai-santro-2006',
    make: 'Hyundai',
    model: 'Santro Club',
    year: 2006,
    price: '720,000 PKR',
    priceNum: 720000,
    mileage: '135,000 km',
    transmission: 'Manual',
    fuelType: 'Petrol',
    engine: '1000cc',
    image: 'https://res.cloudinary.com/dccon3vwq/image/upload/f_auto,q_auto/1000250751_ldw1yf',
    featured: false,
    color: 'Metallic Silver',
    specs: ['Power Steering', 'Excellent Fuel Average', 'Very Clean Interior', 'A/C in working condition'],
    inspectionPassed: true
  },
  {
    id: 'suzuki-fx-1988',
    make: 'Suzuki',
    model: 'FX GA 800',
    year: 1988,
    price: '280,000 PKR',
    priceNum: 280000,
    mileage: '240,000 km',
    transmission: 'Manual',
    fuelType: 'Petrol & CNG',
    engine: '800cc',
    image: 'https://res.cloudinary.com/dccon3vwq/image/upload/f_auto,q_auto/1000250752_vptmew',
    featured: false,
    color: 'Bahama Yellow',
    specs: ['Affordable Maintenance', 'New battery installed', 'Original Book available', 'Low Tax rate'],
    inspectionPassed: true
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'review-1',
    name: 'M. Usman Sheikh',
    rating: 5,
    comment: 'Exceptional service! They handled the complete listing of my Toyota Corolla Indus XE and sold it within 4 days to a genuine customer. They also took care of all the complex price negotiations. Highly recommended!',
    date: '2026-04-12',
    verified: true
  },
  {
    id: 'review-2',
    name: 'Chaudhary Kamran',
    rating: 5,
    comment: 'Dilshad Motors is the gold standard of Lahore for budget cars. I purchased my Suzuki Cultus 2007 from them. Complete peace of mind, verified paperwork, and fair pricing. Abrar Ali and his team are very professional.',
    date: '2026-05-01',
    verified: true
  },
  {
    id: 'review-3',
    name: 'Zainab Bibi',
    rating: 5,
    comment: 'Very polite behavior and honest inspection report on the Suzuki Mehran. No hidden facts. Highly responsive on WhatsApp and helpful in the biometric transfer process.',
    date: '2026-05-18',
    verified: true
  },
  {
    id: 'review-4',
    name: 'Ahmad Raza',
    rating: 4,
    comment: 'Excellent experience selling my Suzuki FX with them. They only brought pre-screened buyers who understood budget cars, saving me time. Will definitely use their listing service again.',
    date: '2026-05-22',
    verified: true
  }
];
