import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { CarCard } from "@/components/CarCard";
import type { Car } from "@/types/car";

export function CarList() {
  const { t } = useTranslation();
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    fetch("/api/cars/")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch cars");
        }
        return response.json();
      })
      .then((data: Car[]) => setCars(data))
      .catch(() => setError("car.listLoadError"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="grid gap-4 p-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      {loading ? (
        <p>{t("common.loading")}</p>
      ) : error ? (
        <p>{t(error)}</p>
      ) : (
        cars.map((car) => <CarCard key={car.id} car={car} />)
      )}
    </div>
  );
}
