export type Car = {
  id: number;
  brand: string;
  model: string;
  year: number;
  price_per_day: string;
  currency: string;
  is_available: boolean;
  images: CarImage[];
  fuel_type: string;
  fuel_type_display: string;
};

export type CarImage = {
  id: number;
  image: string;
};
