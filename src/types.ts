export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  price: string; // e.g. "6,800,000 PKR"
  priceNum: number; // For filtering
  mileage: string; // e.g. "45,000 km"
  transmission: 'Automatic' | 'Manual';
  fuelType: 'Petrol' | 'Hybrid' | 'Diesel' | 'Electric' | 'CNG' | 'Petrol & CNG';
  engine: string; // e.g. "1500cc"
  image: string; // Unsplash 4:3 image
  featured: boolean;
  color: string;
  specs: string[];
  inspectionPassed: boolean;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

export interface ContactInquiry {
  name: string;
  phone: string;
  email: string;
  message: string;
  carId?: string;
  offerPrice?: string;
}
