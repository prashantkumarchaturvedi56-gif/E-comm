'use client';

import { MainLayout } from "@/components/layout/main-layout";
import { ProductGrid } from "@/components/products/product-grid";
import { products } from "@/lib/products";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Search } from "lucide-react";
import React, { useState, useMemo } from 'react';
import type { Product } from '@/lib/types';
import { useSearchParams } from 'next/navigation';

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const page = Number(searchParams.get('page') || '1');
  const itemsPerPage = 8;

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });

  const categories = useMemo(() => [...new Set(products.map((p) => p.category))], []);

  const handleCategoryChange = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        searchQuery.trim() === '' ||
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategories.length === 0 ||
        selectedCategories.includes(product.category);

      const minPrice = priceRange.min !== '' ? parseFloat(priceRange.min) : 0;
      const maxPrice = priceRange.max !== '' ? parseFloat(priceRange.max) : Infinity;
      const matchesPrice = product.price >= minPrice && product.price <= maxPrice;

      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [searchQuery, selectedCategories, priceRange]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategories([]);
    setPriceRange({ min: '', max: '' });
  };

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-4xl font-bold font-headline tracking-tight">
            Our Products
          </h1>
          <p className="text-muted-foreground mt-2">
            Browse our extensive collection of cutting-edge electronics.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <aside className="md:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Filters</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search in products..." 
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>

                <Accordion type="multiple" defaultValue={["category", "price"]} className="w-full">
                  <AccordionItem value="category">
                    <AccordionTrigger className="text-base font-semibold">Category</AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-2 pt-2">
                        {categories.map((category) => (
                          <div key={category} className="flex items-center space-x-2">
                            <Checkbox 
                              id={category.toLowerCase()} 
                              checked={selectedCategories.includes(category)}
                              onCheckedChange={() => handleCategoryChange(category)}
                            />
                            <Label htmlFor={category.toLowerCase()} className="font-normal">
                              {category}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="price">
                    <AccordionTrigger className="text-base font-semibold">Price Range</AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-2 pt-2">
                        <div className="flex items-center gap-2">
                            <Input 
                              type="number" 
                              placeholder="Min" 
                              value={priceRange.min} 
                              onChange={(e) => setPriceRange(prev => ({ ...prev, min: e.target.value }))}
                            />
                            <span>-</span>
                            <Input 
                              type="number" 
                              placeholder="Max" 
                              value={priceRange.max}
                              onChange={(e) => setPriceRange(prev => ({ ...prev, max: e.target.value }))}
                            />
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
                <Button className="w-full" variant="outline" onClick={resetFilters}>Clear Filters</Button>
              </CardContent>
            </Card>
          </aside>

          <div className="md:col-span-3">
            {filteredProducts.length > 0 ? (
                <ProductGrid
                products={filteredProducts}
                page={page}
                itemsPerPage={itemsPerPage}
                />
            ) : (
                <div className="text-center py-16">
                    <p className="text-lg font-semibold">No products found</p>
                    <p className="text-muted-foreground mt-2">Try adjusting your filters.</p>
                </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}