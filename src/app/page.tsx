"use client";

import { useEffect, useState } from "react";
import { SERVICE_CATEGORIES, ServiceItem } from "@/data/salon";
import { Preloader } from "@/components/Preloader";
import { Hero } from "@/components/Hero";
import { EditorialShowcase } from "@/components/EditorialShowcase";
import { CasesCarouselSection } from "@/components/CasesCarouselSection";
import { ReviewsMarquee } from "@/components/ReviewsMarquee";
import { BookingSection } from "@/components/BookingSection";
import { ContactsFooter } from "@/components/ContactsFooter";

export default function HomePage() {
  const [activeCategoryId, setActiveCategoryId] = useState<string>(
    SERVICE_CATEGORIES[0].id
  );
  const [selectedService, setSelectedService] = useState<ServiceItem>(
    SERVICE_CATEGORIES[0].items[0]
  );

  // Preselect category/service if navigated from a direction page (?category=...&service=...)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const catParam = params.get("category");
    const svcParam = params.get("service");
    if (!catParam) return;
    const foundCat = SERVICE_CATEGORIES.find((c) => c.id === catParam);
    if (foundCat) {
      setActiveCategoryId(foundCat.id);
      const foundSvc =
        foundCat.items.find((i) => i.id === svcParam) ?? foundCat.items[0];
      if (foundSvc) setSelectedService(foundSvc);
    }
  }, []);

  function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      <Preloader />
      <main>
        <Hero onBookClick={() => scrollToSection("booking")} />
        <EditorialShowcase />
        <CasesCarouselSection />
        <ReviewsMarquee />
        <BookingSection
          selectedCategoryId={activeCategoryId}
          selectedService={selectedService}
          onSelectCategory={setActiveCategoryId}
          onSelectService={setSelectedService}
        />
        <ContactsFooter onBookClick={() => scrollToSection("booking")} />
      </main>
    </>
  );
}
