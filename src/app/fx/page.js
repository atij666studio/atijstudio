import CategoryPage, { categoryMetadata } from "@/components/CategoryPage";

export const metadata = categoryMetadata("fx");

export default function FxPage() {
  return <CategoryPage seriesKey="fx" />;
}
