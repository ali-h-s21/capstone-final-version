import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__content">
        <p className="heading-labale">Lemon, olive oil and open flame</p>
        <h1 id="hero-title">Little Lemon</h1>
        <p className="hero__location">Chicago</p>
        <p className="hero__lead">
          Charred vegetables, fresh herbs and plenty of lemon, cooked to order
          and made for sharing. Pull up a chair and stay a while.
        </p>
        <Link className="button button--primary" to="/reservations">
          Reserve a table
        </Link>
      </div>
      <img
        className="hero__image"
        src="/icons_assets/hero.jpg"
        alt="A table filled with colorful Mediterranean dishes"
      />
    </section>
  );
}

export default Hero;
