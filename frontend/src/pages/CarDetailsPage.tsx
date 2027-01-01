import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router-dom";
import { Calendar, Fuel } from "lucide-react";
import { AvailabilityBadge } from "@/components/AvailabilityBadge";
import { BookingForm } from "@/components/BookingForm";
import { CarGallery } from "@/components/CarGallery";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Car } from "@/types/car";

const CarDetailsPage = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const [car, setCar] = useState<Car | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);

  useEffect(() => {
    fetch(`/api/cars/${id}/`)
      .then((response) => {
        if (response.status === 404) {
          setError("car.notFound");
          return;
        }
        if (!response.ok) {
          throw new Error("Failed to fetch car");
        }
        return response.json().then((data: Car) => setCar(data));
      })
      .catch(() => setError("car.loadError"));
  }, [id]);

  return (
    <div className="mx-auto grid max-w-6xl gap-4 p-4">
      <Link to="/" className="text-sm hover:underline">
        ← {t("car.backToList")}
      </Link>

      {error ? (
        <p>{t(error)}</p>
      ) : !car ? (
        <p>{t("common.loading")}</p>
      ) : (
        <div className="grid gap-8 md:grid-cols-2">
          <CarGallery images={car.images} alt={`${car.brand} ${car.model}`} />

          <div className="grid content-start gap-6">
            <div className="flex items-center justify-between gap-4">
              <h1 className="text-3xl font-semibold">
                {car.brand} {car.model}
              </h1>
              <AvailabilityBadge isAvailable={car.is_available} />
            </div>

            <div className="flex items-center gap-4 text-muted-foreground">
              <p>
                <Fuel className="mr-1 inline size-5" />
                {t(`fuel.${car.fuel_type}`)}
              </p>
              <p>
                <Calendar className="mr-1 inline size-5" />
                {car.year}
              </p>
            </div>

            <p className="text-2xl font-semibold">
              {car.price_per_day.replace(".00", "")} {car.currency}{" "}
              <span className="text-base font-normal text-muted-foreground">
                {t("car.perDay")}
              </span>
            </p>

            <Button
              size="lg"
              disabled={!car.is_available}
              onClick={() => setBookingOpen(true)}
            >
              {t("booking.submit")}
            </Button>
          </div>

          <Dialog open={bookingOpen} onOpenChange={setBookingOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>
                  {t("booking.title", { name: `${car.brand} ${car.model}` })}
                </DialogTitle>
              </DialogHeader>
              <BookingForm car={car} />
            </DialogContent>
          </Dialog>
        </div>
      )}
    </div>
  );
};

export default CarDetailsPage;
