import { fetchsingleproduct } from "@/api/product";
import Productdetails from "./productdeatils";
import { notFound } from "next/navigation";

<<<<<<< HEAD
export default async function ProductPage({
  params,
}: {
  params: Promise<{ productid: string }>;
}) {
  const { productid } = await params; 
  if (!productid) {
    notFound();
  }
=======
export default async function ProductPage({ 
  params 
}: { 
  params: Promise<{ productid: string }> 
}) {
  const { productid } = await params;  // Key: await first
  const product = await fetchsingleproduct(productid);
>>>>>>> dev

  const product = await fetchsingleproduct(productid);

<<<<<<< HEAD
  if (!product) {
    notFound();
  }

  return <Productdetails product={product} />;
}
=======
  return <Productdetails product={product} />;
} 
>>>>>>> dev
