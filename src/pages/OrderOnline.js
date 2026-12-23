import { useEffect, useRef, useState } from "react";
import { allDishes, formatPrice } from "../data/menu";

const DELIVERY_FEE = 3.99;

export default function OrderOnline() {
  const [quantities, setQuantities] = useState({});
  const [isReceiptOpen, setIsReceiptOpen] = useState(true);

  const [lastAdded, setLastAdded] = useState(null);
  const [placedTotal, setPlacedTotal] = useState(null);
  const successRef = useRef(null);

  // The "added" message clears itself after a moment.
  useEffect(() => {
    if (!lastAdded) return undefined;
    const timer = setTimeout(() => setLastAdded(null), 2000);
    return () => clearTimeout(timer);
  }, [lastAdded]);

  useEffect(() => {
    if (placedTotal !== null) successRef.current.focus();
  }, [placedTotal]);

  const lines = allDishes.filter((dish) => quantities[dish.name]);
  const count = lines.reduce((sum, dish) => sum + quantities[dish.name], 0);
  const subtotal = lines.reduce(
    (sum, dish) => sum + dish.price * quantities[dish.name],
    0,
  );
  const total = count ? subtotal + DELIVERY_FEE : 0;

  const changeQuantity = (name, step) =>
    setQuantities((current) => ({
      ...current,
      [name]: Math.max(0, (current[name] || 0) + step),
    }));

  function addDish(name) {
    changeQuantity(name, 1);
    setPlacedTotal(null);
    setLastAdded({ name });
  }

  function confirmOrder() {
    setPlacedTotal(total);
    setQuantities({});
    setLastAdded(null);
  }

  return (
    <div className="page-shell">
      <section className="page-intro" aria-labelledby="order-title">
        <p className="heading-labale">Bring Little Lemon home</p>
        <h1 id="order-title">Order Online</h1>
        <p>Choose your favorites. This is a demo, so no payment is taken.</p>
      </section>

      {placedTotal !== null && (
        <div
          className="order-success"
          ref={successRef}
          tabIndex={-1}
          role="status"
        >
          <span className="success-mark" aria-hidden="true">
            ✓
          </span>
          <div>
            <h2>Order placed</h2>
            <p>
              Thank you. Your total was {formatPrice(placedTotal)}. This is a
              demo, so nothing was charged.
            </p>
          </div>
        </div>
      )}

      <section className="receipt" aria-labelledby="receipt-title">
        <div className="receipt__header">
          <h2 id="receipt-title">Your order</h2>
          <p role="status">
            Items: {count}, total {formatPrice(total)}
          </p>
          <button
            className="button button--secondary"
            type="button"
            aria-expanded={isReceiptOpen}
            aria-controls="receipt-details"
            onClick={() => setIsReceiptOpen((open) => !open)}
          >
            {isReceiptOpen ? "Hide receipt" : "Show receipt"}
          </button>
        </div>

        <div
          className="receipt__details"
          id="receipt-details"
          hidden={!isReceiptOpen}
        >
          {count === 0 ? (
            <p>Add a dish to start your order.</p>
          ) : (
            <>
              <ul>
                {lines.map(({ name, price }) => (
                  <li key={name}>
                    <span>{name}</span>
                    <span className="quantity">
                      <button
                        type="button"
                        aria-label={`Remove one ${name}`}
                        onClick={() => changeQuantity(name, -1)}
                      >
                        −
                      </button>
                      {quantities[name]}
                      <button
                        type="button"
                        aria-label={`Add one ${name}`}
                        onClick={() => changeQuantity(name, 1)}
                      >
                        +
                      </button>
                    </span>
                    <span>{formatPrice(price * quantities[name])}</span>
                  </li>
                ))}
              </ul>
              <p>
                <span>Subtotal</span> <span>{formatPrice(subtotal)}</span>
              </p>
              <p>
                <span>Delivery fee</span>{" "}
                <span>{formatPrice(DELIVERY_FEE)}</span>
              </p>
              <p className="receipt__total">
                <span>Total</span> <span>{formatPrice(total)}</span>
              </p>
              <button
                className="button button--primary"
                type="button"
                onClick={confirmOrder}
              >
                Confirm order
              </button>
            </>
          )}
        </div>
      </section>

      <section className="order-grid" aria-label="Available dishes">
        {allDishes.map((dish) => (
          <article className="order-card" key={dish.name}>
            <div className="menu-card__title">
              <h2>{dish.name}</h2>
              <span>{formatPrice(dish.price)}</span>
            </div>
            <p>{dish.description}</p>
            <button
              className="button button--primary"
              type="button"
              aria-label={`Add ${dish.name}`}
              onClick={() => addDish(dish.name)}
            >
              {lastAdded?.name === dish.name ? "Added ✓" : "Add to order"}
            </button>
          </article>
        ))}
      </section>

      <p className={lastAdded ? "toast toast--visible" : "toast"} role="status">
        {lastAdded && `${lastAdded.name} added to your order`}
      </p>
    </div>
  );
}
