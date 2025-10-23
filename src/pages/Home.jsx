import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>Ride the City in Comfort</h1>
        <p>
          Safe, reliable, and just a tap away — book your ride with QuickCab and
          reach anywhere, anytime.
        </p>
        <Link to="/book" className="cta-button">
          Book Now
        </Link>
      </div>
    </section>
  );
}
