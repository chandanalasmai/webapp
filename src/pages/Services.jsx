import React, { useEffect, useState } from "react";

export default function Services() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    setServices(["Fast Delivery", "Online Booking", "24/7 Support"]);
  }, []);

  return (
    <div className="page">
      <h1>Our Services</h1>
      <ul>
        {services.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}