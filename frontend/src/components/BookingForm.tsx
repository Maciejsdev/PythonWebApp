import { useState, type SubmitEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Car } from "@/types/car";

export function BookingForm({ car }: { car: Car }) {
  const [message, setMessage] = useState("");

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    try {
      const response = await fetch("/api/bookings/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(formData), car: car.id }),
      });
      const data = await response.json();

      if (response.ok) {
        setMessage(`Zarezerwowano! Cena: ${data.total_price} ${car.currency}`);
      } else {
        setMessage(Object.values(data).flat().join(" "));
      }
    } catch {
      setMessage("Nie udało się wysłać rezerwacji.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <div className="grid gap-2">
        <Label htmlFor="customer_name">Imię i nazwisko:</Label>
        <Input type="text" id="customer_name" name="customer_name" required />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="customer_email">Email:</Label>
        <Input
          type="email"
          id="customer_email"
          name="customer_email"
          required
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="start_date">Data rozpoczęcia:</Label>
        <Input type="date" id="start_date" name="start_date" required />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="end_date">Data zakończenia:</Label>
        <Input type="date" id="end_date" name="end_date" required />
      </div>
      <Button type="submit">Zarezerwuj</Button>
      {message && <p>{message}</p>}
    </form>
  );
}
