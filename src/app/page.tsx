import { MainLayout } from '@/components/layout/main-layout';
import { products } from '@/lib/products';
import { ProductCard } from '@/components/products/product-card';
import type { Product } from '@/lib/types';
import { PromoVideo } from '@/components/common/promo-video';
import { TrendingItem } from '@/components/3d/trending-item';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Home() {
  const trendingProducts = products.slice(0, 4);

  return (
    <MainLayout>
      <div className="w-full">
        <PromoVideo />
      </div>
      <div className="container mx-auto px-4 py-8">
        <section className="mb-16">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold font-headline">Trending Now</h2>
            <Button variant="outline" asChild>
              <Link href="/products">View All</Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingProducts.map((product: Product) => (
              <TrendingItem key={product.id} product={product} />
            ))}
          </div>
        </section>

        <header className="mb-8 text-center">
          <h1 className="text-4xl font-bold font-headline tracking-tight">
            Products On Sale
          </h1>
          <p className="text-muted-foreground mt-2">
            Browse our extensive collection of cutting-edge electronics.
          </p>
        </header>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product: Product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
