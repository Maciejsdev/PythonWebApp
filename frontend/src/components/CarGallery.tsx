import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { CarImage } from "@/types/car";

export function CarGallery({
  images,
  alt,
}: {
  images: CarImage[];
  alt: string;
}) {
  const { t } = useTranslation();
  const [current, setCurrent] = useState(0);

  if (images.length === 0) {
    return (
      <img
        className="aspect-video w-full rounded-lg object-cover"
        src="/placeholder.png"
        alt={t("common.noImage")}
      />
    );
  }

  function showPrevious() {
    setCurrent((current - 1 + images.length) % images.length);
  }

  function showNext() {
    setCurrent((current + 1) % images.length);
  }

  return (
    <div className="grid gap-3">
      <div className="relative">
        <img
          className="aspect-video w-full rounded-lg object-cover"
          src={images[current].image}
          alt={t("gallery.imageAlt", {
            name: alt,
            current: current + 1,
            total: images.length,
          })}
        />

        {images.length > 1 && (
          <>
            <Button
              className="absolute top-1/2 left-2 -translate-y-1/2"
              variant="secondary"
              size="icon"
              aria-label={t("gallery.previous")}
              onClick={showPrevious}
            >
              <ChevronLeft />
            </Button>
            <Button
              className="absolute top-1/2 right-2 -translate-y-1/2"
              variant="secondary"
              size="icon"
              aria-label={t("gallery.next")}
              onClick={showNext}
            >
              <ChevronRight />
            </Button>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {images.map((image, index) => (
            <button
              key={image.id}
              type="button"
              aria-label={t("gallery.show", { number: index + 1 })}
              aria-current={index === current}
              onClick={() => setCurrent(index)}
              className={`cursor-pointer overflow-hidden rounded-md border-2 ${
                index === current ? "border-primary" : "border-transparent"
              }`}
            >
              <img
                className="h-16 w-24 object-cover"
                src={image.image}
                alt=""
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
