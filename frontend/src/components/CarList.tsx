import { useEffect, useState } from "react";
import { CarCard } from "@/components/CarCard";
import type { Car } from "@/types/car";

export function CarList() {
  const [cars, setCars] = useState<Car[]>([]);

  useEffect(() => {
    fetch("/api/cars/")
      .then((response) => response.json())
      .then((data: Car[]) => setCars(data));
  }, []);

  return (
    <div className="grid gap-4 p-4 md:grid-cols-3">
      {cars.map((car) => (
        <CarCard key={car.id} car={car} />
      ))}
    </div>
  );
}
