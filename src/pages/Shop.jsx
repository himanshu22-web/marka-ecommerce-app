import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchProducts, fetchCategories } from '../api/products';
import ProductCard from '../components/ProductCard';
import ProductGridSkeleton from '../components/ProductGridSkeleton';

const SORT_OPTIONS = [
  { value: 'default', label: 'Featured' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'name-asc', label: 'Name: A to Z' },
];

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get('q') || '';
  const activeCategory = searchParams.get('category') || 'all';
  const sortBy = searchParams.get('sort') || 'default';

  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([fetchProducts(), fetchCategories()])
      .then(([productData, categoryData]) => {
        if (!active) return;
        setProducts(productData);
        setCategories(categoryData);
        setError(null);
      })
      .catch(() => active && setError('Could not load products. Please try again.'))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  function updateParam(key, value) {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all' || value === 'default') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next);
  }

  const filtered = useMemo(() => {
    let result = [...products];

    if (activeCategory !== 'all') {
      result = result.filter((p) => p.category === activeCategory);
    }

    if (query.trim()) {
      const q = query.trim().toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      default:
        break;
    }

    return result;
  }, [products, activeCategory, query, sortBy]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-semibold text-ink">Shop</h1>
        {query && (
          <p className="mt-1 text-sm text-ink-soft">
            Showing results for <span className="font-medium text-ink">&ldquo;{query}&rdquo;</span>
          </p>
        )}
      </div>

      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Filters sidebar */}
        <aside className="lg:w-56 shrink-0">
          <div className="space-y-6 lg:sticky lg:top-24">
            <div>
              <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-ink-soft">
                Category
              </h2>
              <div className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
                <button
                  onClick={() => updateParam('category', 'all')}
                  className={`rounded-full px-3 py-1.5 text-left text-sm lg:rounded-md ${
                    activeCategory === 'all'
                      ? 'bg-ink text-paper'
                      : 'bg-surface text-ink-soft hover:text-ink'
                  }`}
                >
                  All products
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => updateParam('category', cat)}
                    className={`rounded-full px-3 py-1.5 text-left text-sm capitalize lg:rounded-md ${
                      activeCategory === cat
                        ? 'bg-ink text-paper'
                        : 'bg-surface text-ink-soft hover:text-ink'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-ink-soft">
                Sort by
              </h2>
              <select
                value={sortBy}
                onChange={(e) => updateParam('sort', e.target.value)}
                className="w-full rounded-md border border-line bg-white px-3 py-2 text-sm text-ink focus:border-vermilion focus:outline-none"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </aside>

        {/* Product grid */}
        <div className="flex-1">
          {loading && <ProductGridSkeleton count={8} />}

          {error && (
            <div className="rounded-2xl border border-line bg-surface p-8 text-center text-ink-soft">
              {error}
            </div>
          )}

          {!loading && !error && filtered.length === 0 && (
            <div className="rounded-2xl border border-line bg-surface p-12 text-center">
              <p className="font-display text-xl text-ink">No products found</p>
              <p className="mt-2 text-sm text-ink-soft">
                Try a different search term or category.
              </p>
            </div>
          )}

          {!loading && !error && filtered.length > 0 && (
            <>
              <p className="mb-4 text-sm text-ink-soft">{filtered.length} products</p>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
