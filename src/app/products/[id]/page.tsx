import { MainLayout } from '@/components/layout/main-layout';
import { products } from '@/lib/products';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AddToCartButton } from '@/components/products/add-to-cart-button';
import { RecommendedProducts } from '@/components/products/recommended-products';
import { PlaceHolderImages } from '@/lib/placeholder-images';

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

        <div className="mt-16 lg:mt-24">
            <RecommendedProducts productDescription={product.description} />
        </div>
      </div>
    </MainLayout>
  );
}
