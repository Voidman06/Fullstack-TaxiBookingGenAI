import { useState } from "react";
import "./BookRide.css";

export default function BookRide() {
  const [data, setData] = useState({
    name: "",
    phone: "",
    pickup: "",
    dropoff: "",
    service: "City Ride",
  });
  const [status, setStatus] = useState({ error: "", success: false });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, phone, pickup, dropoff } = data;
    const phoneRegex = /^[0-9]{10}$/;

    if (!name || !phone || !pickup || !dropoff) {
      setStatus({ error: "Please fill in all fields.", success: false });
      return;
    }
    if (!phoneRegex.test(phone)) {
      setStatus({ error: "Invalid phone number.", success: false });
      return;
    }

    setStatus({ error: "", success: true });
    setData({
      name: "",
      phone: "",
      pickup: "",
      dropoff: "",
      service: "City Ride",
    });
  };

  return (
    <section className="book-ride">
      <h1>Book Your Ride</h1>
      <form className="ride-form" onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Full Name"
          value={data.name}
          onChange={handleChange}
        />
        <input
          name="phone"
          placeholder="Phone Number"
          value={data.phone}
          onChange={handleChange}
        />
        <input
          name="pickup"
          placeholder="Pickup Location"
          value={data.pickup}
          onChange={handleChange}
        />
        <input
          name="dropoff"
          placeholder="Drop-off Location"
          value={data.dropoff}
          onChange={handleChange}
        />
        <select name="service" value={data.service} onChange={handleChange}>
          <option>City Ride</option>
          <option>Airport Transfer</option>
          <option>Luxury Ride</option>
          <option>Long Distance</option>
        </select>
        <button type="submit" className="submit-btn">
          Confirm Booking
        </button>
      </form>
      {status.error && <p className="error">{status.error}</p>}
      {status.success && (
        <p className="success">Your ride has been booked 🚕</p>
      )}
    </section>
  );
}
