'use client';

import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/use-cart';
import { useLanguage } from '@/hooks/use-language';
import type { Product } from '@/lib/types';
import { ShoppingCart } from 'lucide-react';

export function AddToCartButton({ product, selectedColor }: { product: Product, selectedColor?: string }) {
  const { addToCart } = useCart();
  const { t } = useLanguage();

  return (
    <Button size="lg" onClick={() => addToCart(product, selectedColor)}>
      <ShoppingCart className="mr-2 h-5 w-5" /> {t('addToCart')}
    </Button>
  );
}
