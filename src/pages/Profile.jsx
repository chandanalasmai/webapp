import React, { useState, useCallback } from "react";

export default function Profile() {
  const [likes, setLikes] = useState(0);
  const [loggedIn, setLoggedIn] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subscription: "",
    coupons: "",
    payment: "",
    food: "",
  });

  const [submittedData, setSubmittedData] = useState(null);

  const handleLike = useCallback(() => {
    setLikes((prev) => prev + 1);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    setSubmittedData(formData);
    alert("Profile details submitted successfully!");
  };

  const handleLogin = () => {
    setLoggedIn(true);
    alert("Logged in successfully!");
  };

  const handleLogout = () => {
    setLoggedIn(false);
    setSubmittedData(null);
    alert("Logged out successfully!");
  };

  return (
    <div className="page">
      <h1>User Profile</h1>

      {!loggedIn ? (
        <button className="auth-btn" onClick={handleLogin}>
          Login
        </button>
      ) : (
        <>
          <button className="auth-btn logout" onClick={handleLogout}>
            Logout
          </button>

          <div className="profile-form">
            <input
              type="text"
              name="name"
              placeholder="Enter Name"
              value={formData.name}
              onChange={handleChange}
            />

            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              value={formData.email}
              onChange={handleChange}
            />

            <select
              name="subscription"
              value={formData.subscription}
              onChange={handleChange}
            >
              <option value="">Select Subscription</option>
              <option value="Basic">Basic</option>
              <option value="Premium">Premium</option>
              <option value="Gold">Gold</option>
            </select>

            <select
              name="coupons"
              value={formData.coupons}
              onChange={handleChange}
            >
              <option value="">Select Coupon</option>
              <option value="FOOD10">FOOD10</option>
              <option value="FOOD50">FOOD50</option>
              <option value="SAVE20">SAVE20</option>
            </select>

            <select
              name="payment"
              value={formData.payment}
              onChange={handleChange}
            >
              <option value="">Select Payment Mode</option>
              <option value="UPI">UPI</option>
              <option value="Card">Card</option>
              <option value="Cash on Delivery">Cash on Delivery</option>
            </select>

            <input
              type="text"
              name="food"
              placeholder="Favorite Food"
              value={formData.food}
              onChange={handleChange}
            />

            <button onClick={handleSubmit}>Submit</button>
          </div>

          {submittedData && (
            <div className="profile-card">
              <h2>{submittedData.name}</h2>
              <p><strong>Email:</strong> {submittedData.email}</p>
              <p><strong>Subscription:</strong> {submittedData.subscription}</p>
              <p><strong>Coupon:</strong> {submittedData.coupons}</p>
              <p><strong>Payment Mode:</strong> {submittedData.payment}</p>
              <p><strong>Favorite Food:</strong> {submittedData.food}</p>

              <button onClick={handleLike}>
                Likes: {likes}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

