import { getGadgetRecommendations } from '@/ai/flows/ai-powered-recommendations';
import { products } from '@/lib/products';
import { ProductCard } from './product-card';

export async function RecommendedProducts({ productDescription }: { productDescription?: string }) {
  let recommendations: string[] = [];
  try {
    const result = await getGadgetRecommendations({ 
        productDescription: productDescription || "general electronics" 
    });
    recommendations = result.recommendations;
  } catch (error) {
    console.error("Failed to get AI recommendations:", error);
    // Fallback to showing some other products
    recommendations = products.sort(() => 0.5 - Math.random()).slice(0, 4).map(p => p.name);
  }

  // A simple way to find recommended products from our mock data
  const recommendedProducts = recommendations
    .map(name => products.find(p => p.name.toLowerCase().includes(name.toLowerCase())))
    .filter((p): p is NonNullable<typeof p> => p !== undefined)
    .slice(0, 4);

  if (recommendedProducts.length === 0) {
     // If no recommendations are found, return a fallback set of products
     const fallbackProducts = products.sort(() => 0.5 - Math.random()).slice(0, 4);
     return (
        <section>
          <h2 className="text-3xl font-bold font-headline mb-8">You Might Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {fallbackProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      );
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