import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link as RouteLink } from "react-router-dom";
import type { Car } from "@/types/car";

export function CarCard({ car }: { car: Car }) {
  return (
    <RouteLink to={`/cars/${car.id}`}>
      <Card>
        <CardHeader>
          <CardTitle>
            {car.brand} {car.model} - ({car.year})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            Cena za dzień: {car.price_per_day} {car.currency}
          </p>
          <p>Rodzaj paliwa: {car.fuel_type_display}</p>
          <p>Dostępność: {car.is_available ? "Tak" : "Nie"}</p>
          {car.images.length > 0 ? (
            <img
              className="mt-4 h-48 w-full rounded-lg object-cover"
              src={car.images[0].image}
              alt={`${car.brand} ${car.model}`}
            />
          ) : (
            <img
              className="mt-4 h-48 w-full rounded-lg object-cover"
              src="/placeholder.png"
              alt="no-image"
            />
          )}
        </CardContent>
      </Card>
    </RouteLink>
  );
}
