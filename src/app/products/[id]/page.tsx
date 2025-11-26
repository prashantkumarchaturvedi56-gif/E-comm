import { MainLayout } from '@/components/layout/main-layout';
import { products } from '@/lib/products';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AddToCartButton } from '@/components/products/add-to-cart-button';
import { RecommendedProducts } from '@/components/products/recommended-products';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { getGadgetRecommendations } from '@/ai/flows/ai-powered-recommendations';
import { ProductComparison } from '@/components/products/product-comparison';
import type { Product } from '@/lib/types';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

async function ComparisonSection({ product }: { product: Product }) {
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

function ComparisonFallback() {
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

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    notFound();
  }

  const placeholder = PlaceHolderImages.find(p => p.imageUrl === product.image);

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <div>
            <Card className="overflow-hidden">
              <div className="aspect-square relative w-full">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                  data-ai-hint={placeholder?.imageHint}
                />
              </div>
            </Card>
          </div>

          <div className="flex flex-col gap-6">
            <h1 className="text-3xl md:text-4xl font-bold font-headline">{product.name}</h1>
            <p className="text-lg text-muted-foreground">{product.description}</p>
            <p className="text-4xl font-bold">₹{product.price.toLocaleString('en-IN')}</p>
            <AddToCartButton product={product} />

            <Card>
              <CardHeader>
                <CardTitle>Specifications</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <li key={key} className="flex justify-between">
                      <span className="font-medium text-muted-foreground">{key}:</span>
                      <span className="text-right">{value}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        <Suspense fallback={<ComparisonFallback />}>
            <ComparisonSection product={product} />
        </Suspense>

        <div className="mt-16 lg:mt-24">
            <RecommendedProducts productDescription={product.description} />
        </div>
      </div>
    </MainLayout>
  );
}
