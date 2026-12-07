import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/features/product/ProductDetail";
import {
  getProductBySlug,
  getProducts,
} from "@/lib/supabase/queries/products";
import { getReviewByProductSlug } from "@/lib/supabase/queries/reviews";

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product" };
  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [product, allProducts, matchedReview] = await Promise.all([
    getProductBySlug(slug),
    getProducts(),
    getReviewByProductSlug(slug),
  ]);

  if (!product) notFound();

  const relatedProducts = allProducts
    .filter((p) => p.slug !== product.slug)
    .sort(
      (a, b) =>
        Number(b.category === product.category) -
        Number(a.category === product.category)
    )
    .slice(0, 4);

  return (
    <ProductDetail
      product={product}
      relatedProducts={relatedProducts}
      matchedReview={matchedReview}
    />
  );
}
