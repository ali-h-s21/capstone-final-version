import { Link, useLocation } from "react-router-dom";
import { parseDate } from "../utils/bookingTimes";

export default function Confirmed() {
  const { state: booking } = useLocation();

  if (!booking) {
    return (
      <section className="confirmation">
        <h1>No reservation yet</h1>
        <p>Book a table and your details will show up here.</p>
        <Link className="button button--primary" to="/reservations">
          Reserve a table
        </Link>
      </section>
    );
  }

  const date = parseDate(booking.date).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
  const details = [
    ["Date", date],
    ["Time", booking.time],
    ["Guests", booking.guests],
    ["Occasion", booking.occasion],
    ["Address", "1234 Lemon Street, Chicago"],
  ];

  return (
    <section className="confirmation" aria-labelledby="confirmation-title">
      <span className="success-mark" aria-hidden="true">
        ✓
      </span>
      <h1 id="confirmation-title">Your table is booked</h1>
      <p>
        See you on {date} at {booking.time}.
      </p>
      <dl>
        {details.map(([term, value]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <p>
        Need to change it? Call <a href="tel:+1234567890">(123) 456-7890</a>.
      </p>
      <div className="confirmation__actions">
        <Link className="button button--secondary" to="/menu">
          Browse the menu
        </Link>
        <Link to="/">Back to home</Link>
      </div>
    </section>
  );
}
