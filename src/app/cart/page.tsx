import { MainLayout } from '@/components/layout/main-layout';
import { CartView } from '@/components/cart/cart-view';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';

export default function CartPage() {
  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8">
        <Card>
            <CardHeader>
                <CardTitle className="text-3xl font-bold font-headline">Your Shopping Cart</CardTitle>
            </CardHeader>
            <CartView />
        </Card>
      </div>
    </MainLayout>
  );
}
