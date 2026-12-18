import { getProducts } from "@/api/product";
import Allproducts from "./fetchproduct";

export default async function Page({
  searchParams,
}: {
  searchParams?: Promise<{ category?: string; deals?: string }>;
}) {
  const resolvedParams = searchParams ? await searchParams : {};
  const products = await getProducts();
  return (
    <Allproducts
      products={products}
      initialCategory={resolvedParams.category}
      initialDealsOnly={resolvedParams.deals === "true"}
    />
  );
}
