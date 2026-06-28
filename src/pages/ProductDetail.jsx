import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchProductById } from '../api/products';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
  const { id } = useParams();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setAdded(false);
    fetchProductById(id)
      .then((data) => active && setProduct(data))
      .catch(() => active && setError('Could not load this product.'))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [id]);

  function handleAdd() {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2">
          <div className="aspect-square animate-pulse rounded-2xl bg-surface" />
          <div className="space-y-4">
            <div className="h-3 w-24 animate-pulse rounded bg-surface" />
            <div className="h-8 w-3/4 animate-pulse rounded bg-surface" />
            <div className="h-6 w-1/4 animate-pulse rounded bg-surface" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-16 text-center sm:px-6">
        <p className="font-display text-xl text-ink">{error || 'Product not found.'}</p>
        <Link to="/shop" className="mt-4 inline-block text-sm font-medium text-vermilion-dark hover:underline">
          Back to shop
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <Link to="/shop" className="mb-6 inline-flex items-center gap-1 text-sm text-ink-soft hover:text-ink">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="19" y1="12" x2="5" y2="12" />
          <polyline points="12 19 5 12 12 5" />
        </svg>
        Back to shop
      </Link>

      <div className="grid gap-10 sm:grid-cols-2">
        <div className="flex aspect-square items-center justify-center rounded-2xl bg-surface p-12">
          <img src={product.image} alt={product.title} className="h-full w-full object-contain" />
        </div>

        <div className="flex flex-col">
          <span className="text-xs font-medium uppercase tracking-wide text-vermilion-dark">
            {product.category}
          </span>
          <h1 className="mt-3 font-display text-2xl font-semibold leading-snug text-ink sm:text-3xl">
            {product.title}
          </h1>

          <div className="mt-3 flex items-center gap-2 text-sm text-ink-soft">
            <span aria-hidden>★</span>
            <span>{product.rating?.rate ?? '—'}</span>
            <span>·</span>
            <span>{product.rating?.count ?? 0} reviews</span>
          </div>

          <p className="price-tag mt-6 text-3xl text-ink">${product.price.toFixed(2)}</p>

          <p className="mt-6 text-sm leading-relaxed text-ink-soft">{product.description}</p>

          <button
            onClick={handleAdd}
            className="mt-8 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-vermilion-dark"
          >
            {added ? 'Added to cart ✓' : 'Add to cart'}
          </button>
        </div>
      </div>
    </div>
  );
}
