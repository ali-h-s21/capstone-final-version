import { formatPrice, menuSections } from "../data/menu";

function MenuItem({ item }) {
  return (
    <article className="menu-list-item">
      <div className="menu-card__title">
        <h3>{item.name}</h3>
        <span>{formatPrice(item.price)}</span>
      </div>
      <p>{item.description}</p>
    </article>
  );
}

function Menu() {
  return (
    <div className="page-shell">
      <section className="page-intro" aria-labelledby="menu-title">
        <p className="heading-labale">From our kitchen</p>
        <h1 id="menu-title">Our Menu</h1>
        <p>
          Bright Mediterranean flavors, prepared with care for the whole table.
        </p>
      </section>

      <nav className="menu-jump" aria-label="Menu categories">
        {menuSections.map((section) => (
          <a key={section.id} href={`#${section.id}`}>
            {section.title}
          </a>
        ))}
      </nav>

      <div className="menu-sections">
        {menuSections.map((section) => (
          <section
            className="menu-section"
            id={section.id}
            key={section.title}
            aria-labelledby={`${section.id}-title`}
          >
            <h2 id={`${section.id}-title`}>{section.title}</h2>
            <div className="menu-list">
              {section.items.map((item) => (
                <MenuItem item={item} key={item.name} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

export default Menu;
