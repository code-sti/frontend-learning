import { Vehicle } from '@/types';

const vehicles: Vehicle[] = [
  {
    id: 1,
    model: 'Navara Double Cab',
    specs: '2.0L 4x2 PS Automatic 2WD',
    status: 'In stock',
    transmission: 'Automatic',
    seats: '5 Seats',
    color: 'Gun Metallic',
    fuel: 'Petrol',
    price: 'CHF1,178,100',
    reserveAmount: 'CHF 70,000',
    imageUrl: '/images/Juke Acenta Premium.png',
    category: 'SUV',
    doors: '5 Doors',
    features: [
      { name: 'Advanced Safety Features', value: 'Lane departure, blind spot, collision alert' },
      { name: 'Infotainment System', value: '8-inch touchscreen, Bluetooth, USB' },
    ],
    techSpecs: [
      { name: 'Engine', value: '2.0L 4-cylinder' },
      { name: 'Transmission', value: 'Automatic' },
    ],
    faqs: [
      { question: 'Fuel efficiency?', answer: '30 mpg city / 40 mpg highway' },
      { question: 'Sunroof?', answer: 'Yes, panoramic sunroof' },
    ],
  },
  {
    id: 2,
    model: 'Navara Double Cab Pro',
    specs: '2.5L 4x4 PS Manual',
    status: 'In stock',
    transmission: 'Manual',
    seats: '5 Seats',
    color: 'White Pearl',
    fuel: 'Diesel',
    price: 'CHF1,250,000',
    reserveAmount: 'CHF 75,000',
    imageUrl: '/images/Juke Acenta Premium.png',
    category: 'SUV',
    doors: '5 Doors',
    features: [
      { name: 'Towing Package', value: 'Factory-fitted towing hitch & suspension upgrade' },
      { name: 'Off-road Assist', value: 'Hill descent control and locking rear diff' },
    ],
    techSpecs: [
      { name: 'Engine', value: '2.5L Diesel' },
      { name: 'Transmission', value: '6-Speed Manual' },
    ],
    faqs: [
      { question: '4WD included?', answer: 'Yes, selectable 4WD' },
      { question: 'Navigation?', answer: 'Yes, built-in GPS navigation system' },
    ],
  },
  {
    id: 3,
    model: 'X-Trail',
    specs: '2.5L 4x4 PS Manual',
    status: 'In stock',
    transmission: 'Manual',
    seats: '5-7 Seats',
    color: 'Pearl White',
    fuel: 'Diesel',
    price: 'CHF1,450,000',
    reserveAmount: 'CHF 95,000',
    imageUrl: '/images/Juke Acenta Premium.png',
    category: 'SUV',
    doors: '5 Doors',
    features: [
      { name: 'Family Comfort', value: '7 seats with split-folding rear bench' },
      { name: 'All-Terrain Mode', value: 'Selectable terrain response system' },
    ],
    techSpecs: [
      { name: 'Engine', value: '2.5L Turbo Diesel' },
      { name: 'Transmission', value: '6-Speed Manual' },
    ],
    faqs: [
      { question: 'Seats?', answer: '5–7 depending on configuration' },
      { question: 'Safety rating?', answer: '5-star Euro NCAP' },
    ],
  },
  {
    id: 4,
    model: 'Patrol',
    specs: '4.0L V6 4x4 AT',
    status: 'In stock',
    transmission: 'Automatic',
    seats: '7 Seats',
    color: 'Black Obsidian',
    fuel: 'Petrol',
    price: 'CHF1,850,000',
    reserveAmount: 'CHF 120,000',
    imageUrl: '/images/Juke Acenta Premium.png',
    category: 'SUV',
    doors: '5 Doors',
    features: [
      { name: 'Luxury Interior', value: 'Leather seats, ambient lighting, premium audio' },
      { name: 'Advanced 4x4', value: 'Terrain control + hydraulic body motion control' },
    ],
    techSpecs: [
      { name: 'Engine', value: '4.0L V6 Petrol' },
      { name: 'Transmission', value: '7-Speed Automatic' },
    ],
    faqs: [
      { question: 'Luxury package?', answer: 'Yes, standard on this trim' },
      { question: 'Horsepower?', answer: '275 HP' },
    ],
  },
];

export const getAllVehicles = async (): Promise<Vehicle[]> => {
  return vehicles;
};

export const getVehicleById = async (id: number): Promise<Vehicle | null> => {
  return vehicles.find((v) => v.id === id) || null;
};
