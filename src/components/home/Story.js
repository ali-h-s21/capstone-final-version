import { Link } from "react-router-dom";

const highlights = [
  { title: "Fresh food", text: "We cook each dish after you order it." },
  { title: "Good for groups", text: "Many of our dishes are easy to share." },
  { title: "Opening hours", text: "Tue–Thu 5–10 PM, Fri–Sun 12–11 PM." },
];

function Story() {
  return (
    <section className="story" aria-labelledby="story-title">
      <img className="story__image" src="/icons_assets/dining-room.jpg" alt="The bright dining room at Little Lemon" loading="lazy" />
      <div className="story__content">
        <h2 id="story-title">Visit us for lunch or dinner</h2>
        <p>Little Lemon is a family-owned Mediterranean restaurant in Chicago. Join us for a weeknight meal, a weekend lunch or a celebration.</p>
        <ul className="story__highlights">
          {highlights.map(({ title, text }) => (
            <li key={title}>
              <strong>{title}</strong>
              <span>{text}</span>
            </li>
          ))}
        </ul>
        <Link className="button button--primary" to="/reservations">Book your table</Link>
      </div>
    </section>
  );
}

export default Story;
