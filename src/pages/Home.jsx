import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchProducts } from '../api/products';
import ProductCard from '../components/ProductCard';
import ProductGridSkeleton from '../components/ProductGridSkeleton';

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    fetchProducts()
      .then((data) => {
        if (!active) return;
        // pick a handful for the featured row
        setFeatured(data.slice(0, 4));
      })
      .catch(() => active && setError('Could not load featured products.'))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <section className="border-b border-line bg-surface">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-xs font-medium uppercase tracking-widest text-vermilion-dark">
              New arrivals, every week
            </span>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
              Things worth
              <br />
              keeping.
            </h1>
            <p className="mt-4 max-w-md text-ink-soft">
              A small, considered selection of electronics, jewelry, and
              everyday wear — picked for how long they last, not how fast
              they ship.
            </p>
            <Link
              to="/shop"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-vermilion-dark"
            >
              Browse the shop
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>
          <div className="hidden lg:block">
            <div className="grid grid-cols-2 gap-4">
              {featured.slice(0, 2).map((p) => (
                <div key={p.id} className="aspect-square rounded-2xl bg-white p-6">
                  <img src={p.image} alt="" className="h-full w-full object-contain" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="font-display text-2xl font-semibold text-ink">Featured</h2>
          <Link to="/shop" className="text-sm font-medium text-vermilion-dark hover:underline">
            View all
          </Link>
        </div>

        {loading && <ProductGridSkeleton count={4} />}
        {error && <p className="text-ink-soft">{error}</p>}
        {!loading && !error && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
