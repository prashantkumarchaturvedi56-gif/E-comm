import { getGadgetRecommendations } from '@/ai/flows/ai-powered-recommendations';
import { products } from '@/lib/products';
import { ProductCard } from './product-card';
import { useLanguage } from '@/hooks/use-language';

export async function RecommendedProducts({ productDescription }: { productDescription: string }) {
  let recommendations: string[] = [];
  try {
    const result = await getGadgetRecommendations({ productDescription });
    recommendations = result.recommendations;
  } catch (error) {
    console.error("Failed to get AI recommendations:", error);
    // Fallback to showing some other products
    recommendations = products.slice(4, 8).map(p => p.name);
  }

  // A simple way to find recommended products from our mock data
  const recommendedProducts = recommendations
    .map(name => products.find(p => p.name.toLowerCase().includes(name.toLowerCase())))
    .filter((p): p is NonNullable<typeof p> => p !== undefined)
    .slice(0, 4);

  if (recommendedProducts.length === 0) {
    return null;
  }

  return (
    <section>
      <h2 className="text-3xl font-bold font-headline mb-8">You Might Also Like</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {recommendedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
