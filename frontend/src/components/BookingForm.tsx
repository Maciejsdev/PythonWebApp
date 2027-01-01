import { useState, type SubmitEvent } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Car } from "@/types/car";

export function BookingForm({ car }: { car: Car }) {
  const { t, i18n } = useTranslation();
  const [message, setMessage] = useState("");

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    try {
      const response = await fetch("/api/bookings/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept-Language": i18n.resolvedLanguage ?? "pl",
        },
        body: JSON.stringify({ ...Object.fromEntries(formData), car: car.id }),
      });
      const data = await response.json();

      if (response.ok) {
        setMessage(
          t("booking.success", {
            price: data.total_price,
            currency: car.currency,
          }),
        );
      } else {
        setMessage(Object.values(data).flat().join(" "));
      }
    } catch {
      setMessage(t("booking.sendError"));
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <div className="grid gap-2">
        <Label htmlFor="customer_name">{t("booking.name")}</Label>
        <Input type="text" id="customer_name" name="customer_name" required />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="customer_email">{t("booking.email")}</Label>
        <Input
          type="email"
          id="customer_email"
          name="customer_email"
          required
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="start_date">{t("booking.startDate")}</Label>
        <Input type="date" id="start_date" name="start_date" required />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="end_date">{t("booking.endDate")}</Label>
        <Input type="date" id="end_date" name="end_date" required />
      </div>
      <Button type="submit">{t("booking.submit")}</Button>
      {message && <p>{message}</p>}
    </form>
  );
}
