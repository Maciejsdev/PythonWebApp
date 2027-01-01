import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AvailabilityBadge } from "@/components/AvailabilityBadge";
import { useTranslation } from "react-i18next";
import { Link as RouteLink } from "react-router-dom";
import { Fuel, Calendar } from "lucide-react";
import type { Car } from "@/types/car";

export function CarCard({ car }: { car: Car }) {
  const { t } = useTranslation();

  return (
    <RouteLink to={`/cars/${car.id}`}>
      <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 pt-0">
        <div className="overflow-hidden">
          {car.images.length > 0 ? (
            <img
              className="h-48 w-full object-cover group-hover/card:scale-105 transition-transform duration-300"
              src={car.images[0].image}
              alt={`${car.brand} ${car.model}`}
            />
          ) : (
            <img
              className="h-48 w-full object-cover group-hover/card:scale-105 transition-transform duration-300"
              src="/placeholder.png"
              alt={t("common.noImage")}
            />
          )}
        </div>
        <CardHeader>
          <CardTitle>
            <div className="flex justify-between items-center">
              <p className="text-lg font-semibold">
                {car.brand} {car.model}
              </p>
              <AvailabilityBadge isAvailable={car.is_available} />
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center mb-2 text-muted-foreground">
            <p className="text-sm mr-4">
              <Fuel className="inline mr-1 size-4" />
              {t(`fuel.${car.fuel_type}`)}
            </p>
            <p className="text-sm">
              <Calendar className="inline mr-1 size-4" />
              {car.year}
            </p>
          </div>
          <p className="text-lg font-semibold">
            {car.price_per_day.replace(".00", "")} {car.currency}{" "}
            <span className="text-sm font-normal text-muted-foreground">
              {t("car.perDay")}
            </span>
          </p>
        </CardContent>
      </Card>
    </RouteLink>
  );
}
