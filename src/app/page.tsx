import { MainLayout } from '@/components/layout/main-layout';
import { products } from '@/lib/products';
import { ProductCard } from '@/components/products/product-card';
import type { Product } from '@/lib/types';
import { PromoVideo } from '@/components/common/promo-video';

export default function Home() {
  return (
    <MainLayout>
      <div className="w-full">
        <PromoVideo />
      </div>
      <div className="container mx-auto px-4 py-8">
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
