import { ProductCard } from '@/entities/product/ui/ProductCard';
import { AddToCartButton } from '@/features/add-to-cart/AddToCartButton';
import { ToggleFavoriteButton } from '@/features/toggle-favorite/ToggleFavoriteButton';

export function ProductGrid({ title, products }) {
  if (products.length === 0) {
    return null;
  }

  return (
    <section className="mb-6">
      <h2 className="my-6 text-3xl font-medium">{title}</h2>
      <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            favoriteAction={<ToggleFavoriteButton />}
            cartAction={<AddToCartButton />}
          />
        ))}
      </div>
    </section>
  );
}