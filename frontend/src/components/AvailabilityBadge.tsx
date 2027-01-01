import { useTranslation } from "react-i18next";
import { Badge } from "@/components/ui/badge";

export function AvailabilityBadge({ isAvailable }: { isAvailable: boolean }) {
  const { t } = useTranslation();

  return (
    <Badge
      className={
        isAvailable ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"
      }
    >
      <span className="text-xl">•</span>{" "}
      {isAvailable ? t("car.available") : t("car.unavailable")}
    </Badge>
  );
}
