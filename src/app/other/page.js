import CategoryPage, { categoryMetadata } from "@/components/CategoryPage";

export const metadata = categoryMetadata("other");

export default function OtherPage() {
  return <CategoryPage seriesKey="other" />;
}
