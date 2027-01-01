import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useTranslation } from "react-i18next";
import { Link as RouteLink } from "react-router-dom";
import type { Car } from "@/types/car";

export function CarCard({ car }: { car: Car }) {
  const { t } = useTranslation();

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
            {t("car.pricePerDay", {
              price: car.price_per_day,
              currency: car.currency,
            })}
          </p>
          <p>{t("car.fuelType", { fuel: t(`fuel.${car.fuel_type}`) })}</p>
          <p>
            {t("car.availability", {
              value: car.is_available ? t("common.yes") : t("common.no"),
            })}
          </p>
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
              alt={t("common.noImage")}
            />
          )}
        </CardContent>
      </Card>
    </RouteLink>
  );
}
