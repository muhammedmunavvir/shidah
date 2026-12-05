import { fetchsingleproduct } from "@/api/product";
import Productdetails from "./productdeatils";

export default async function ProductPage({ 
  params 
}: { 
  params: Promise<{ productid: string }> 
}) {
  const { productid } = await params;  // Key: await first
  const product = await fetchsingleproduct(productid);

  if (!product) return <div>Product not found</div>;

  return <Productdetails product={product} />;
} 