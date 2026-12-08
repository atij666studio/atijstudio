import CategoryPage, { categoryMetadata } from "@/components/CategoryPage";

export const metadata = categoryMetadata("instruments");

export default function InstrumentsPage() {
  return <CategoryPage seriesKey="instruments" />;
}
