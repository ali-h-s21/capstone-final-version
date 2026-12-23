const testimonials = [
  {
    name: "Margaret Williams",
    role: "Neighborhood regular",
    image: "/icons_assets/margaret-williams.jpeg",
    review:
      "We came for a quick lunch and stayed two hours. The hummus and warm pita disappeared first.",
  },
  {
    name: "Ethan-Carter",
    role: "Local diner",
    image: "/icons_assets/ethan-carter.jpeg",
    review:
      "Our favorite date-night spot in Chicago. The bruschetta and lemon dessert are non-negotiable.",
  },
  {
    name: "Aisha Bennett",
    role: "Food writer",
    image: "/icons_assets/aisha-bennett.jpeg",
    review:
      "Simple dishes done properly. The lemon dessert is sharp, creamy and worth saving room for.",
  },
];
function Testimonials() {
  return (
    <section className="testimonials" aria-labelledby="testimonials-title">
      <div className="section__heading section__heading--centered">
        <div>
          <p className="heading-labale">From our guests</p>
          <h2 id="testimonials-title">A little love for Little Lemon</h2>
        </div>
      </div>
      <div className="card-grid card-grid--reviews">
        {testimonials.map((testimonial) => (
          <article className="review-card" key={testimonial.name}>
            <p
              className="review-card__stars"
              role="img"
              aria-label="5 out of 5 stars"
            >
              ★★★★★
            </p>
            <img
              className="review-card__image"
              src={testimonial.image}
              alt=""
              loading="lazy"
            />
            <p>{testimonial.review}</p>
            <strong>{testimonial.name}</strong>
            <span>{testimonial.role}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
