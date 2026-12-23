import { Link } from "react-router-dom";

const values = [
  {
    title: "Fresh ingredients",
    text: "Bright produce, fragrant herbs and good olive oil, seasoned simply so the food tastes like itself.",
  },
  {
    title: "Mediterranean cooking",
    text: "Familiar favorites like Greek salad, bruschetta and grilled sea bass, made in our own kitchen.",
  },
  {
    title: "A warm welcome",
    text: "Relaxed service for a quick dinner or a long lunch. Nobody will rush you out.",
  },
];

function About() {
  return (
    <div className="page-shell">
      <section className="about-hero" aria-labelledby="about-title">
        <div>
          <p className="heading-labale">Our story</p>
          <h1 id="about-title">About Little Lemon</h1>
          <p>
            Little Lemon is a family-owned Mediterranean restaurant in Chicago.
            We opened it as a place where friends, families and neighbors can
            slow down and eat together.
          </p>
          <p>
            Our dining room is relaxed and bright, and every plate is made to be
            enjoyed at an easy pace.
          </p>
        </div>
        <img
          src="/icons_assets/dining-room.jpg"
          alt="The bright dining room at Little Lemon"
        />
      </section>

      <section aria-labelledby="values-title">
        <h2 id="values-title">What we care about</h2>
        <ul className="about-values">
          {values.map(({ title, text }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="about-visit" aria-labelledby="visit-title">
        <div>
          <h2 id="visit-title">Come and see us</h2>
          <p>1234 Lemon Street, Chicago</p>
          <p>Tue–Thu 5–10 PM, Fri–Sun 12–11 PM</p>
        </div>
        <Link className="button button--primary" to="/reservations">
          Reserve a table
        </Link>
      </section>
    </div>
  );
}

export default About;
