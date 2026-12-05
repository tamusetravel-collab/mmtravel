import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useLang } from "@/i18n/LanguageProvider";
import { Seo } from "@/components/Seo";

const NotFound = () => {
  const location = useLocation();
  const { t } = useLang();

  useEffect(() => {
    console.error("404:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center pt-28 pb-24">
      <Seo
        title={t({ en: "Page not found | MM Travel Georgia", ka: "გვერდი ვერ მოიძებნა | MM Travel Georgia" })}
        description={t({ en: "This page does not exist.", ka: "ეს გვერდი არ არსებობს." })}
        path={location.pathname}
        locale="en_US"
        noindex
      />
      <div className="text-center container-luxe">
        <p className="eyebrow mb-4">404</p>
        <h1 className="font-serif text-4xl md:text-5xl text-ivory mb-4">
          {t({ en: "Page not found", ka: "გვერდი ვერ მოიძებნა" })}
        </h1>
        <p className="text-muted-foreground mb-8">
          {t({ en: "This trail doesn't exist - let's get you back on track.", ka: "ასეთი ბილიკი არ არსებობს - დაბრუნდი სწორ გზაზე." })}
        </p>
        <Link to="/" className="btn-gold">
          {t({ en: "Return to Home", ka: "მთავარზე დაბრუნება" })}
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
