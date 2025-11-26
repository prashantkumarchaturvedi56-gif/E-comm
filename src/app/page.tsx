import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MainLayout } from '@/components/layout/main-layout';
import { products } from '@/lib/products';
import { TrendingItem } from '@/components/3d/trending-item';
import { ArrowRight } from 'lucide-react';
import type { Product } from '@/lib/types';

export default function Home() {
  const trendingProducts = products.slice(0, 4);

  return (
    <MainLayout>
      <div className="flex flex-col">
        <section className="text-center py-20 lg:py-32">
          <h1 className="text-4xl md:text-6xl font-bold font-headline tracking-tighter mb-4">
            Discover What's Next in Tech
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-8">
            Explore our curated collection of the latest and greatest electronic gadgets.
          </p>
          <div className="flex justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/products">
                Shop Now <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="#trending">
                See Trending
              </Link>
            </Button>
          </div>
        </section>

        <section id="trending" className="py-16 lg:py-24 bg-secondary/50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-center mb-12">
              Trending Electronics
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {trendingProducts.map((product: Product) => (
                <TrendingItem key={product.id} product={product} />
              ))}
            </div>
             <div className="text-center mt-12">
              <Button asChild variant="link" className="text-lg">
                <Link href="/products">
                  View All Products <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}
