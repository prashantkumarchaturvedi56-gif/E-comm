
'use client';
import { MainLayout } from '@/components/layout/main-layout';
import { products } from '@/lib/products';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AddToCartButton } from '@/components/products/add-to-cart-button';
import { RecommendedProducts } from '@/components/products/recommended-products';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Product } from '@/lib/types';
import { Suspense, useState, useMemo, use } from 'react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useLanguage } from '@/hooks/use-language';
import { ShieldCheck, CalendarClock, Globe, Banknote, BadgePercent } from 'lucide-react';
import { ProductReviews } from '@/components/products/product-reviews';
import { ComparisonSection } from '@/components/products/comparison-section';
import { ComparisonFallback } from '@/components/products/comparison-section';
import { Badge } from '@/components/ui/badge';

function ProductPageContent({ params }: { params: { id: string } }) {
  const { id } = params;
  const { t } = useLanguage();
  const product = useMemo(() => products.find((p) => p.id === id), [id]);
  const [selectedColor, setSelectedColor] = useState<string | undefined>(product?.colors?.[0]);

  if (!product) {
    notFound();
  }

  const placeholder = PlaceHolderImages.find(p => p.imageUrl === product.image);
  const discountPercentage = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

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
                 <Badge className="absolute top-2 right-2 text-lg" variant="destructive">
                    <BadgePercent className="mr-2 h-5 w-5" />
                    {discountPercentage}% OFF
                 </Badge>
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
            
            <div className="flex items-baseline gap-4">
                <p className="text-4xl font-bold text-primary">₹{product.price.toLocaleString('en-IN')}</p>
                <p className="text-2xl text-muted-foreground line-through">₹{product.originalPrice.toLocaleString('en-IN')}</p>
            </div>

            {product.bankOffer && (
                <Card className="bg-green-50 border border-green-200 dark:bg-green-900/20 dark:border-green-800">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3 text-green-800 dark:text-green-300">
                            <Banknote className="h-6 w-6" />
                            <p className="font-semibold">{product.bankOffer}</p>
                        </div>
                    </CardContent>
                </Card>
            )}

            <AddToCartButton product={{...product, selectedColor: selectedColor}} />

            <Card>
              <CardContent className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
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

    