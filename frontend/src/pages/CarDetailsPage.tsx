import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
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
  const { id } = useParams();
  const [car, setCar] = useState<Car | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);

  useEffect(() => {
    fetch(`/api/cars/${id}/`)
      .then((response) => {
        if (response.status === 404) {
          throw new Error("Nie ma takiego auta.");
        }
        if (!response.ok) {
          throw new Error("Nie udało się pobrać auta.");
        }
        return response.json();
      })
      .then((data: Car) => setCar(data))
      .catch((err) => setError(err.message));
  }, [id]);

  return (
    <div className="mx-auto grid max-w-6xl gap-4 p-4">
      <Link to="/" className="text-sm hover:underline">
        ← Wróć do listy
      </Link>

      {error ? (
        <p>{error}</p>
      ) : !car ? (
        <p>Ładowanie...</p>
      ) : (
        <div className="grid gap-8 md:grid-cols-2">
          <CarGallery images={car.images} alt={`${car.brand} ${car.model}`} />

          <div className="grid content-start gap-6">
            <h1 className="text-3xl font-semibold">
              {car.brand} {car.model}
            </h1>

            <div className="grid gap-2">
              <p>Rok: {car.year}</p>
              <p>Rodzaj paliwa: {car.fuel_type_display}</p>
              <p>Dostępność: {car.is_available ? "Tak" : "Nie"}</p>
              <p className="text-xl font-semibold">
                {car.price_per_day} {car.currency} / dzień
              </p>
            </div>

            <Button
              size="lg"
              disabled={!car.is_available}
              onClick={() => setBookingOpen(true)}
            >
              Zarezerwuj
            </Button>
          </div>

          <Dialog open={bookingOpen} onOpenChange={setBookingOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>
                  Rezerwacja: {car.brand} {car.model}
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
