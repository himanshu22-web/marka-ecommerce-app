import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addItem } = useCart();

  function handleAdd(e) {
    e.preventDefault();
    addItem(product);
  }

  return (
    <Link
      to={`/product/${product.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-shadow hover:shadow-md"
    >
      <div className="flex aspect-square items-center justify-center bg-surface p-6">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <span className="text-xs uppercase tracking-wide text-ink-soft">
          {product.category}
        </span>
        <h3 className="clamp-2 text-sm font-medium text-ink">{product.title}</h3>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="price-tag text-lg text-ink">${product.price.toFixed(2)}</span>
          <button
            onClick={handleAdd}
            className="rounded-full bg-ink px-3 py-1.5 text-xs font-medium text-paper transition-colors hover:bg-vermilion-dark"
          >
            Add to cart
          </button>
        </div>
      </div>
    </Link>
  );
}
