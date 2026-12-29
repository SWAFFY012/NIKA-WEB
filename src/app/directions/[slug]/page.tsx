import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SERVICE_CATEGORIES } from "@/data/salon";
import { DirectionPageTemplate } from "@/components/DirectionPageTemplate";

export function generateStaticParams() {
  return SERVICE_CATEGORIES.map((cat) => ({
    slug: cat.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = SERVICE_CATEGORIES.find((c) => c.id === slug);
  if (!category) {
    return { title: "Направление не найдено — Салон красоты «Ника»" };
  }
  return {
    title: `${category.title} — услуги и цены | Салон красоты «Ника»`,
    description: `${category.title} в студии красоты «Ника» у м. Пионерская. ${category.subtitle}. Онлайн-запись без предоплаты.`,
  };
}

export default async function DirectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = SERVICE_CATEGORIES.find((c) => c.id === slug);
  if (!category) {
    notFound();
  }
  return <DirectionPageTemplate category={category} />;
}
