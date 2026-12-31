import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Car } from "@/types/car";

export function CarCard({ car }: { car: Car }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {car.brand} {car.model}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p>Rok: {car.year}</p>
        <p>
          Cena za dzień: {car.price_per_day} {car.currency}
        </p>
        <p>Rodzaj paliwa: {car.fuel_type}</p>
        <p>Dostępność: {car.is_available ? "Tak" : "Nie"}</p>
        {car.images.length > 0 && (
          <img src={car.images[0].image} alt={`${car.brand} ${car.model}`} />
        )}
      </CardContent>
    </Card>
  );
}
