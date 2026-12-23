import { Link } from "react-router-dom";
import { allDishes, formatPrice } from "../../data/menu";

const specials = allDishes.filter((dish) => dish.special);

function Specials() {
  return (
    <section className="section" aria-labelledby="specials-title">
      <div className="section__heading">
        <div>
          <p className="heading-labale">Made with care</p>
          <h2 id="specials-title">This week's specials</h2>
        </div>
        <Link className="button button--secondary" to="/menu">
          See the full menu
        </Link>
      </div>

      <div className="card-grid">
        {specials.map((dish) => (
          <article className="menu-card" key={dish.name}>
            <img src={dish.image} alt="" loading="lazy" />
            <div className="menu-card__body">
              <h3>{dish.name}</h3>
              <p>{dish.description}</p>
              <div className="menu-card__footer">
                <span>{formatPrice(dish.price)}</span>
                <Link
                  className="button button--secondary"
                  to="/order-online"
                  aria-label={`Order ${dish.name}`}
                >
                  Order
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Specials;
