
'use client';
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
import { Suspense, useState, useMemo, use } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useLanguage } from '@/hooks/use-language';
import { ShieldCheck, CalendarClock, Globe, Package } from 'lucide-react';
import { ProductReviews } from '@/components/products/product-reviews';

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

function ProductPageContent({ params }: { params: { id: string } }) {
  const { id } = params;
  const { t } = useLanguage();
  const product = useMemo(() => products.find((p) => p.id === id), [id]);
  const [selectedColor, setSelectedColor] = useState<string | undefined>(product?.colors?.[0]);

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
            
            {product.colors && product.colors.length > 0 && (
              <div>
                <Label className="text-lg font-semibold">{t('color')}: {selectedColor}</Label>
                <RadioGroup 
                  defaultValue={selectedColor} 
                  onValueChange={setSelectedColor}
                  className="flex gap-2 mt-2"
                >
                  {product.colors.map(color => (
                    <RadioGroupItem 
                      key={color} 
                      value={color} 
                      id={`color-${color}`}
                      className="h-8 w-8 border-2"
                      style={{ backgroundColor: color.split(' ')[0].toLowerCase() }}
                      aria-label={color}
                    />
                  ))}
                </RadioGroup>
              </div>
            )}
            
            <p className="text-4xl font-bold">₹{product.price.toLocaleString('en-IN')}</p>
            <AddToCartButton product={{...product, selectedColor: selectedColor}} />

            <Card>
              <CardContent className="p-6 grid grid-cols-2 gap-4">
                  {product.warranty && <div className="flex items-start gap-3">
                      <CalendarClock className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                      <div>
                          <p className="font-semibold">Warranty</p>
                          <p className="text-sm text-muted-foreground">{product.warranty}</p>
                      </div>
                  </div>}
                   {product.guarantee && <div className="flex items-start gap-3">
                      <ShieldCheck className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                      <div>
                          <p className="font-semibold">Guarantee</p>
                          <p className="text-sm text-muted-foreground">{product.guarantee}</p>
                      </div>
                  </div>}
                   {product.origin && <div className="flex items-start gap-3">
                      <Globe className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                      <div>
                          <p className="font-semibold">Origin</p>
                          <p className="text-sm text-muted-foreground">{product.origin}</p>
                      </div>
                  </div>}
              </CardContent>
            </Card>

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

        <ProductReviews reviews={product.reviews} />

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


export default function ProductDetailPage({ params }: { params: { id: string } | Promise<{ id: string }> }) {
  const resolvedParams = use(Promise.resolve(params));
  return <ProductPageContent params={resolvedParams} />;
}
