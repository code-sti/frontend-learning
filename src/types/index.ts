export type Vehicle = {
  id: number;
  model: string;
  specs: string;
  status: "In stock" | "Coming soon" | "Out of stock";
  transmission: string;
  seats: string;
  color: string;
  fuel: string;
  price: string;
  reserveAmount: string;
  imageUrl?: string;
  category?: string;
  doors?: string;
  features: {
    name: string;
    value: string;
  }[];
  techSpecs: {
    name: string;
    value: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
};

export type Filters = {
  model: string[];
  price: [number, number];
  seats: string[];
  doors: string[];
  category: string[];
};