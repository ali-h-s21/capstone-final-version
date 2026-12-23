import { useState } from "react";
import { NavLink } from "react-router-dom";
import { pageLinks } from "../../data/navigation";

function Nav() {
  const [isOpen, setIsOpen] = useState(false);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <nav className="site-nav" aria-label="Primary navigation"
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) {
          closeMenu();
          event.currentTarget.querySelector("button").focus();
        }
      }}
    >
      <button
        className="site-nav__toggle"
        type="button"
        aria-label={isOpen ? "Close navigation" : "Open navigation"}
        aria-controls="primary-navigation-links"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        <span aria-hidden="true">☰</span>
      </button>
      <ul
        id="primary-navigation-links"
        className={isOpen ? "site-nav__links site-nav__links--open" : "site-nav__links"}
      >
        {pageLinks.map((link) => (
          <li key={link.to}>
            <NavLink to={link.to} onClick={closeMenu}>{link.label}</NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Nav;
