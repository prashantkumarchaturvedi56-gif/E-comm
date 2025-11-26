import { MainLayout } from '@/components/layout/main-layout';
import { CartView } from '@/components/cart/cart-view';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { RecommendedProducts } from '@/components/products/recommended-products';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

function RecommendedProductsFallback() {
    return (
        <section>
            <h2 className="text-3xl font-bold font-headline mb-8">You Might Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {[...Array(4)].map((_, i) => (
                    <div key={i} className="flex flex-col gap-2">
                        <Skeleton className="h-48 w-full" />
                        <Skeleton className="h-6 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                    </div>
                ))}
            </div>
        </section>
    )
}

export default function CartPage() {
  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-3">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-3xl font-bold font-headline">Your Shopping Cart</CardTitle>
                    </CardHeader>
                    <CartView />
                </Card>
            </div>
            <div className="lg:col-span-3">
                <Suspense fallback={<RecommendedProductsFallback />}>
                    <RecommendedProducts />
                </Suspense>
            </div>
        </div>
      </div>
    </MainLayout>
  );
}