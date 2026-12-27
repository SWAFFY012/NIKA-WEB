"use client";

import { useState } from "react";
import { SERVICE_CATEGORIES, ServiceItem } from "@/data/salon";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { EditorialShowcase } from "@/components/EditorialShowcase";
import { PriceSection } from "@/components/PriceSection";
import { GallerySection } from "@/components/GallerySection";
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

  function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "auto" });
  }

  function handleSelectDirection(categoryId: string) {
    setActiveCategoryId(categoryId);
    const cat = SERVICE_CATEGORIES.find((c) => c.id === categoryId);
    if (cat?.items[0]) setSelectedService(cat.items[0]);
    scrollToSection("prices");
  }

  function handlePickService(categoryId: string, service: ServiceItem) {
    setActiveCategoryId(categoryId);
    setSelectedService(service);
    scrollToSection("booking");
  }

  return (
    <main>
      <Navbar onBookClick={() => scrollToSection("booking")} />
      <Hero onBookClick={() => scrollToSection("booking")} />
      <EditorialShowcase onSelectCategory={handleSelectDirection} />
      <PriceSection
        activeCategoryId={activeCategoryId}
        onCategoryChange={(id) => {
          setActiveCategoryId(id);
          const cat = SERVICE_CATEGORIES.find((c) => c.id === id);
          if (cat?.items[0]) setSelectedService(cat.items[0]);
        }}
        onPickService={handlePickService}
      />
      <GallerySection onSelectCategory={handleSelectDirection} />
      <ReviewsMarquee />
      <BookingSection
        selectedCategoryId={activeCategoryId}
        selectedService={selectedService}
        onSelectCategory={setActiveCategoryId}
        onSelectService={setSelectedService}
      />
      <ContactsFooter onBookClick={() => scrollToSection("booking")} />
    </main>
  );
}
