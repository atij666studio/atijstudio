import CategoryPage, { categoryMetadata } from "@/components/CategoryPage";

export const metadata = categoryMetadata("daw");

export default function DawPage() {
  return <CategoryPage seriesKey="daw" />;
}
