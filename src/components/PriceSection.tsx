"use client";

import { ArrowUpRight } from "lucide-react";
import { SERVICE_CATEGORIES, ServiceItem } from "@/data/salon";

export function PriceSection({
  activeCategoryId,
  onCategoryChange,
  onPickService,
}: {
  activeCategoryId: string;
  onCategoryChange: (id: string) => void;
  onPickService: (categoryId: string, service: ServiceItem) => void;
}) {
  const category =
    SERVICE_CATEGORIES.find((c) => c.id === activeCategoryId) ??
    SERVICE_CATEGORIES[0];
  return (
    <section className="sage" id="prices">
      <div className="shell price-grid">
        <div>
          <p className="eyebrow">Прайс-лист</p>
          <h2 className="display">Услуги и цены</h2>
          <div className="categories">
            {SERVICE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                aria-pressed={cat === category}
                onClick={() => onCategoryChange(cat.id)}
              >
                {cat.shortTitle}
              </button>
            ))}
          </div>
        </div>
        <div key={category.id} className="rates">
          <h3 className="font-display text-4xl">{category.title}</h3>
          <p className="mb-6 mt-2 text-sm opacity-80">
            Выберите услугу, чтобы перейти к записи
          </p>
          {category.items.map((item) => (
            <button
              key={item.id}
              onClick={() => onPickService(category.id, item)}
            >
              {item.name}
              <span>{item.priceLabel}</span>
              <ArrowUpRight size={17} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
