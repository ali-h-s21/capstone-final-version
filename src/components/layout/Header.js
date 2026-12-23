import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="site-header">
      <Link to="/">
        <img src="/icons_assets/Logo.svg" alt="Little Lemon logo" />
      </Link>
    </header>
  );
}

export default Header;
