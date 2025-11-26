import { ProductCard } from './product-card';
import { CustomPagination } from './pagination';
import type { Product } from '@/lib/types';

interface ProductGridProps {
  products: Product[];
  page: number;
  itemsPerPage: number;
}

export function ProductGrid({ products, page, itemsPerPage }: ProductGridProps) {
  const totalPages = Math.ceil(products.length / itemsPerPage);
  const paginatedProducts = products.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {paginatedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <div className="mt-8">
        <CustomPagination currentPage={page} totalPages={totalPages} />
      </div>
    </div>
  );
}
