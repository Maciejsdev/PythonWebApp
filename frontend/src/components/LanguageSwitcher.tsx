import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";

const LANGUAGES = ["pl", "en"];

export function LanguageSwitcher() {
  const { t, i18n } = useTranslation();

  return (
    <div
      role="group"
      aria-label={t("common.language")}
      className="flex justify-end gap-1 px-4 pt-4"
    >
      {LANGUAGES.map((language) => (
        <Button
          key={language}
          size="sm"
          variant={i18n.resolvedLanguage === language ? "default" : "outline"}
          aria-pressed={i18n.resolvedLanguage === language}
          onClick={() => i18n.changeLanguage(language)}
        >
          {language.toUpperCase()}
        </Button>
      ))}
    </div>
  );
}
