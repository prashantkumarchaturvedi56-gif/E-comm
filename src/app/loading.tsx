'use client';

import React, { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { products } from '@/lib/products';
import { quotes } from '@/lib/quotes';
import { ProductCard } from '@/components/products/product-card';
import { Card, CardContent, CardFooter } from '@/components/ui/card';

type LoadingItem =
  | { type: 'quote'; data: { text: string; author: string } }
  | { type: 'product'; data: (typeof products)[0] };

export default function Loading() {
  const [loadingItem, setLoadingItem] = useState<LoadingItem | null>(null);

  useEffect(() => {
    // This effect runs only on the client, preventing hydration mismatches
    const randomChoice = Math.random();
    if (randomChoice < 0.5) {
      // Show a random quote
      const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
      setLoadingItem({ type: 'quote', data: randomQuote });
    } else {
      // Show a random product
      const randomProduct =
        products[Math.floor(Math.random() * products.length)];
      setLoadingItem({ type: 'product', data: randomProduct });
    }
  }, []);

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm">
      <div className="flex items-center text-lg font-semibold text-foreground mb-8">
        <Loader2 className="mr-4 h-6 w-6 animate-spin" />
        Loading...
      </div>

      <div className="w-full max-w-sm">
        {loadingItem?.type === 'quote' && (
          <Card className="animate-fade-in">
            <CardContent className="p-6">
              <blockquote className="text-center">
                <p className="text-lg italic">
                  &ldquo;{loadingItem.data.text}&rdquo;
                </p>
              </blockquote>
            </CardContent>
            <CardFooter className="p-6 pt-0 justify-end">
              <cite className="text-sm text-muted-foreground not-italic">
                &mdash; {loadingItem.data.author}
              </cite>
            </CardFooter>
          </Card>
        )}

        {loadingItem?.type === 'product' && (
          <div className="animate-fade-in">
             <p className="text-center text-lg font-semibold text-foreground mb-4">While you wait, check this out!</p>
             <ProductCard product={loadingItem.data} />
          </div>
        )}
      </div>
    </div>
  );
}
