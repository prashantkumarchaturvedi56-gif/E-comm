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

export default function ProductsPage({
  searchParams,
}: {
  searchParams?: { [key: string]: string | string[] | undefined };
}) {
  const page = Number(searchParams?.page || "1");
  const itemsPerPage = 8;

  const categories = [...new Set(products.map((p) => p.category))];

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
                  <Input placeholder="Search in products..." className="pl-10"/>
                </div>

                <Accordion type="multiple" defaultValue={["category"]} className="w-full">
                  <AccordionItem value="category">
                    <AccordionTrigger className="text-base font-semibold">Category</AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-2 pt-2">
                        {categories.map((category) => (
                          <div key={category} className="flex items-center space-x-2">
                            <Checkbox id={category.toLowerCase()} />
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
                            <Input type="number" placeholder="Min"/>
                            <span>-</span>
                            <Input type="number" placeholder="Max"/>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
                <Button className="w-full">Apply Filters</Button>
              </CardContent>
            </Card>
          </aside>

          <div className="md:col-span-3">
            <ProductGrid
              products={products}
              page={page}
              itemsPerPage={itemsPerPage}
            />
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
