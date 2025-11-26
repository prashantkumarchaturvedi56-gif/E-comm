
"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCart } from '@/hooks/use-cart';
import { useLanguage } from '@/hooks/use-language';
import { X, ShoppingCart } from 'lucide-react';
import { CardContent, CardFooter } from '../ui/card';
import { Separator } from '../ui/separator';
import { CouponForm } from './coupon-form';

export function CartView() {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, discountedTotal, discount, clearCart } = useCart();
  const { t } = useLanguage();

  if (cartItems.length === 0) {
    return (
      <CardContent className="flex flex-col items-center justify-center text-center py-20">
        <ShoppingCart className="h-16 w-16 text-muted-foreground mb-4" />
        <h3 className="text-xl font-semibold mb-2">{t('emptyCart')}</h3>
        <p className="text-muted-foreground mb-4">Looks like you haven't added anything to your cart yet.</p>
        <Button asChild>
          <Link href="/products">{t('continueShopping')}</Link>
        </Button>
      </CardContent>
    );
  }

  return (
    <>
    <CardContent>
      <div className="flow-root">
        <ul role="list" className="-my-6 divide-y divide-border">
          {cartItems.map((product) => (
            <li key={product.id + (product.selectedColor || '')} className="flex py-6">
              <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-border">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={96}
                  height={96}
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <div className="ml-4 flex flex-1 flex-col">
                <div>
                  <div className="flex justify-between text-base font-medium">
                    <h3>
                      <Link href={`/products/${product.id}`}>{product.name}</Link>
                    </h3>
                    <p className="ml-4">₹{(product.price * product.quantity).toLocaleString('en-IN')}</p>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {product.category}
                    {product.selectedColor && ` / ${product.selectedColor}`}
                  </p>
                </div>
                <div className="flex flex-1 items-end justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <Label htmlFor={`quantity-${product.id}`} className="sr-only">Quantity</Label>
                    <Input
                      id={`quantity-${product.id}-${product.selectedColor}`}
                      type="number"
                      min="1"
                      value={product.quantity}
                      onChange={(e) => updateQuantity(product.id, parseInt(e.target.value, 10), product.selectedColor)}
                      className="w-20"
                    />
                  </div>
                  <div className="flex">
                    <Button
                      type="button"
                      variant="ghost"
                      className="font-medium"
                      onClick={() => removeFromCart(product.id, product.selectedColor)}
                    >
                      <X className="h-4 w-4 mr-1"/> Remove
                    </Button>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </CardContent>
    <CardFooter className="flex-col items-stretch gap-4 p-6">
        <Separator />
        <CouponForm />
        <Separator />
        <div className="flex justify-between text-base">
            <p>Subtotal</p>
            <p>₹{cartTotal.toLocaleString('en-IN')}</p>
        </div>
        {discount > 0 && (
            <div className="flex justify-between text-base text-green-600">
                <p>Discount ({discount * 100}%)</p>
                <p>- ₹{(cartTotal * discount).toLocaleString('en-IN')}</p>
            </div>
        )}
        <div className="flex justify-between text-lg font-semibold">
            <p>{t('cartTotal')}</p>
            <p>₹{discountedTotal.toLocaleString('en-IN')}</p>
        </div>
        <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={clearCart}>Clear Cart</Button>
            <Button size="lg" asChild>
              <Link href="/checkout">{t('checkout')}</Link>
            </Button>
        </div>
    </CardFooter>
    </>
  );
}

// Dummy Label component for type correctness
const Label: React.FC<React.LabelHTMLAttributes<HTMLLabelElement>> = (props) => <label {...props} />;
