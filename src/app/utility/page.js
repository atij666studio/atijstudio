import CategoryPage, { categoryMetadata } from "@/components/CategoryPage";

export const metadata = categoryMetadata("tools");

export default function UtilityPage() {
  return <CategoryPage seriesKey="tools" />;
}
