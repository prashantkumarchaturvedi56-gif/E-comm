import { getGadgetRecommendations } from '@/ai/flows/ai-powered-recommendations';
import { products } from '@/lib/products';
import { ProductComparison } from '@/components/products/product-comparison';
import type { Product } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent } from '@/components/ui/card';

export async function ComparisonSection({ product }: { product: Product }) {
  let similarProduct: Product | undefined;
  try {
    const result = await getGadgetRecommendations({ productDescription: product.description });
    // Find the first recommended product that is not the current product
    const similarProductName = result.recommendations.find(name => name.toLowerCase() !== product.name.toLowerCase());
    
    if (similarProductName) {
      similarProduct = products.find(p => p.name.toLowerCase().includes(similarProductName.toLowerCase()));
    }
  } catch (error) {
    console.error("Failed to get comparison recommendation:", error);
  }

  // Fallback if AI fails or doesn't return a different product
  if (!similarProduct) {
    similarProduct = products.find(p => p.category === product.category && p.id !== product.id);
  }
  
  if (!similarProduct) return null;

  return <ProductComparison product1={product} product2={similarProduct} />;
}

export function ComparisonFallback() {
    return (
        <div className="mt-16 lg:mt-24">
            <h2 className="text-3xl font-bold font-headline mb-8">Compare Products</h2>
            <Card>
                <CardContent className="p-6">
                    <div className="flex flex-col gap-4">
                        <Skeleton className="h-8 w-1/3" />
                        <Skeleton className="h-40 w-full" />
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
