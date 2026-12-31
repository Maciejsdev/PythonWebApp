export type Car = {
  id: number;
  brand: string;
  model: string;
  year: number;
  price_per_day: string;
  currency: string;
  fuel_type: string;
  is_available: boolean;
  images: CarImage[];
};

export type CarImage = {
  id: number;
  image: string;
};
