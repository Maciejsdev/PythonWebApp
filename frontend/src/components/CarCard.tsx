import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useTranslation } from "react-i18next";
import { Link as RouteLink } from "react-router-dom";
import { Fuel, Calendar } from "lucide-react";
import type { Car } from "@/types/car";

export function CarCard({ car }: { car: Car }) {
  const { t } = useTranslation();

  return (
    <RouteLink to={`/cars/${car.id}`}>
      <Card>
        {car.images.length > 0 ? (
          <img
            className="rounded-b-none h-48 w-full rounded-lg object-cover"
            src={car.images[0].image}
            alt={`${car.brand} ${car.model}`}
          />
        ) : (
          <img
            className="rounded-b-none h-48 w-full rounded-lg object-cover"
            src="/placeholder.png"
            alt={t("common.noImage")}
          />
        )}
        <CardHeader>
          <CardTitle>
            <div className="flex justify-between items-center">
              <p className="text-lg font-semibold">
                {car.brand} {car.model}
              </p>
              <Badge
                className={
                  car.is_available
                    ? "bg-green-50 text-green-800"
                    : "bg-red-50 text-red-800"
                }
              >
                <span className="text-xl">•</span>{" "}
                {car.is_available ? t("car.available") : t("car.unavailable")}
              </Badge>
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
