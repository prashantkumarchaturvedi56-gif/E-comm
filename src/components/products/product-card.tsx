
"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import type { Product } from '@/lib/types';
import { useCart } from '@/hooks/use-cart';
import { useLanguage } from '@/hooks/use-language';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Banknote } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { t } = useLanguage();
  const placeholder = PlaceHolderImages.find(p => p.imageUrl === product.image);
  const discountPercentage = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <Link href={`/products/${product.id}`} className="flex flex-col h-full">
        <CardHeader className="p-0 relative">
          <div className="aspect-square relative">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              data-ai-hint={placeholder?.imageHint}
            />
          </div>
          <Badge className="absolute top-2 right-2" variant="destructive">
            {discountPercentage}% OFF
          </Badge>
        </CardHeader>
        <CardContent className="p-4 flex-grow">
          <CardTitle className="text-lg leading-tight mb-2">{product.name}</CardTitle>
          <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
        </CardContent>
        <CardFooter className="p-4 pt-0 flex-col items-start mt-auto">
          <div className="flex items-baseline gap-2">
            <p className="text-lg font-semibold">₹{product.price.toLocaleString('en-IN')}</p>
            <p className="text-sm text-muted-foreground line-through">₹{product.originalPrice.toLocaleString('en-IN')}</p>
          </div>
           {product.bankOffer && (
            <div className="flex items-center gap-2 mt-2 text-xs text-green-600">
                <Banknote className="h-4 w-4" />
                <span>{product.bankOffer}</span>
            </div>
           )}
        </CardFooter>
      </Link>
      <div className="p-4 pt-0">
        <Button
            className="w-full"
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product, product.colors ? product.colors[0] : undefined);
            }}
          >
            {t('addToCart')}
          </Button>
      </div>
    </Card>
  );
}
