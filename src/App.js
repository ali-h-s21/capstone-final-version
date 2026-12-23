import { useEffect, useReducer, useRef } from "react";
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import Header from "./components/layout/Header";
import Nav from "./components/layout/Nav";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Menu from "./pages/Menu";
import Reservations from "./pages/Reservations";
import OrderOnline from "./pages/OrderOnline";
import Login from "./pages/Login";
import Confirmed from "./pages/Confirmed";
import NotFound from "./pages/NotFound";
import { pageLinks } from "./data/navigation";
import { initializeTimes, updateTimes } from "./utils/bookingTimes";
import "./styles/index.css";

function Content() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const mainRef = useRef(null);
  const previousPath = useRef(pathname);
  const [availableTimes, dispatch] = useReducer(updateTimes, undefined, initializeTimes);

  // Announce page changes to keyboard and screen reader users.
  useEffect(() => {
    const page = pageLinks.find((link) => link.to === pathname);
    document.title = page ? `${page.label} | Little Lemon` : "Little Lemon";

    if (previousPath.current !== pathname) {
      previousPath.current = pathname;
      window.scrollTo(0, 0);
      mainRef.current.focus({ preventScroll: true });
    }
  }, [pathname]);

  function submitForm(booking) {
    const accepted = window.submitAPI(booking);
    if (accepted) navigate("/confirmed", { state: booking });
    return accepted;
  }

  return (
    <main id="content" className={pathname === "/" ? "home-main" : undefined} ref={mainRef} tabIndex={-1}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/menu" element={<Menu />} />
        <Route
          path="/reservations"
          element={<Reservations availableTimes={availableTimes} dispatch={dispatch} submitForm={submitForm} />}
        />
        <Route path="/order-online" element={<OrderOnline />} />
        <Route path="/login" element={<Login />} />
        <Route path="/confirmed" element={<Confirmed />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <a className="skip-link" href="#content">Skip to main content</a>
      <div className="site-top">
        <Header />
        <Nav />
      </div>
      <Content />
      <Footer />
    </BrowserRouter>
  );
}
