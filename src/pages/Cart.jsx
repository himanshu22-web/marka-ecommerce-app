import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { items, removeItem, updateQuantity, subtotal, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
        <p className="font-display text-2xl text-ink">Your cart is empty</p>
        <p className="mt-2 text-sm text-ink-soft">
          Looks like you haven&apos;t added anything yet.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper hover:bg-vermilion-dark"
        >
          Browse the shop
        </Link>
      </div>
    );
  }

  const shipping = subtotal > 50 ? 0 : 5.99;
  const total = subtotal + shipping;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="font-display text-3xl font-semibold text-ink">Your Cart</h1>
        <button
          onClick={clearCart}
          className="text-sm text-ink-soft hover:text-vermilion-dark"
        >
          Clear cart
        </button>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
        <ul className="divide-y divide-line border-y border-line">
          {items.map((item) => (
            <li key={item.id} className="flex gap-4 py-5">
              <Link
                to={`/product/${item.id}`}
                className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-surface p-2"
              >
                <img src={item.image} alt={item.title} className="h-full w-full object-contain" />
              </Link>

              <div className="flex flex-1 flex-col">
                <Link
                  to={`/product/${item.id}`}
                  className="clamp-2 text-sm font-medium text-ink hover:text-vermilion-dark"
                >
                  {item.title}
                </Link>
                <span className="mt-1 text-xs uppercase tracking-wide text-ink-soft">
                  {item.category}
                </span>

                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center gap-2 rounded-full border border-line">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="px-2.5 py-1 text-ink-soft hover:text-ink"
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="w-6 text-center text-sm">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="px-2.5 py-1 text-ink-soft hover:text-ink"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="price-tag text-sm text-ink">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-xs text-ink-soft hover:text-vermilion-dark"
                      aria-label={`Remove ${item.title}`}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="h-fit rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-display text-lg font-semibold text-ink">Order summary</h2>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between text-ink-soft">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-ink-soft">
              <span>Shipping</span>
              <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
            </div>
            {shipping > 0 && (
              <p className="text-xs text-ink-soft">
                Free shipping on orders over $50.
              </p>
            )}
          </div>
          <div className="mt-4 flex justify-between border-t border-line pt-4 font-medium text-ink">
            <span>Total</span>
            <span className="price-tag">${total.toFixed(2)}</span>
          </div>
          <button className="mt-6 w-full rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-vermilion-dark">
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
