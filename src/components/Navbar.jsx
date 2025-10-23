import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <h1 className="logo">
        🚖 Quick<span>Cab</span>
      </h1>
      <ul className="nav-links">
        {["/", "/about", "/services", "/book", "/contact"].map((path) => {
          const nameMap = {
            "/": "Home",
            "/about": "About",
            "/services": "Services",
            "/book": "Book a Ride",
            "/contact": "Contact",
          };
          return (
            <li key={path}>
              <Link
                to={path}
                className={
                  location.pathname === path ? "active-link" : "nav-link"
                }
              >
                {nameMap[path]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
