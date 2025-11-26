
"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import type { Product } from '@/lib/types';
import Image from 'next/image';
import Link from 'next/link';

interface ProductComparisonProps {
  product1: Product;
  product2: Product;
}

export function ProductComparison({ product1, product2 }: ProductComparisonProps) {
  const allKeys = Array.from(new Set([
    ...Object.keys(product1.specifications), 
    ...Object.keys(product2.specifications)
  ]));

  return (
    <div className="mt-16 lg:mt-24">
      <h2 className="text-3xl font-bold font-headline mb-8">Side-by-Side Comparison</h2>
      <Card>
        <CardContent className="p-0 sm:p-6">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/30">
                <TableHead className="text-base font-semibold w-1/4">Feature</TableHead>
                <TableHead className="text-base font-semibold w-3/8 text-center">
                  <Link href={`/products/${product1.id}`} className="hover:underline">
                    {product1.name}
                  </Link>
                </TableHead>
                <TableHead className="text-base font-semibold w-3/8 text-center">
                   <Link href={`/products/${product2.id}`} className="hover:underline">
                    {product2.name}
                  </Link>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">Image</TableCell>
                <TableCell className="text-center">
                  <Link href={`/products/${product1.id}`}>
                    <Image src={product1.image} alt={product1.name} width={120} height={120} className="object-contain mx-auto rounded-md" />
                  </Link>
                </TableCell>
                <TableCell className="text-center">
                  <Link href={`/products/${product2.id}`}>
                    <Image src={product2.image} alt={product2.name} width={120} height={120} className="object-contain mx-auto rounded-md" />
                  </Link>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">TechSphereX Offer</TableCell>
                <TableCell className="text-center text-lg font-bold text-primary">₹{product1.price.toLocaleString('en-IN')}</TableCell>
                <TableCell className="text-center text-lg font-bold text-primary">₹{product2.price.toLocaleString('en-IN')}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Original Price</TableCell>
                <TableCell className="text-center text-muted-foreground line-through">₹{product1.originalPrice.toLocaleString('en-IN')}</TableCell>
                <TableCell className="text-center text-muted-foreground line-through">₹{product2.originalPrice.toLocaleString('en-IN')}</TableCell>
              </TableRow>
              {allKeys.map(key => (
                <TableRow key={key}>
                  <TableCell className="font-medium text-muted-foreground">{key}</TableCell>
                  <TableCell className="text-center">{product1.specifications[key] || 'N/A'}</TableCell>
                  <TableCell className="text-center">{product2.specifications[key] || 'N/A'}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
