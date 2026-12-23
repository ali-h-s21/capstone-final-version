import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="booking-page">
      <h1>Page not found</h1>
      <p>This page isn’t on our menu yet.</p>
      <Link className="button button--secondary" to="/">Back to home</Link>
    </section>
  );
}
