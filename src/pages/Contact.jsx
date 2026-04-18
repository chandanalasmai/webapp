import React, { useReducer } from "react";

const initialState = {
  name: "",
  email: "",
  phone: "",
};

function reducer(state, action) {
  return {
    ...state,
    [action.field]: action.value,
  };
}

export default function Contact() {
  const [form, dispatch] = useReducer(reducer, initialState);

  const handleSubmit = () => {
    alert("Your details have been submitted successfully!");
  };

  return (
    <div className="page">
      <h1>Contact Us</h1>

      <input
        type="text"
        placeholder="Enter your Name"
        value={form.name}
        onChange={(e) =>
          dispatch({ field: "name", value: e.target.value })
        }
      />

      <input
        type="email"
        placeholder="Enter your Email"
        value={form.email}
        onChange={(e) =>
          dispatch({ field: "email", value: e.target.value })
        }
      />

      <input
        type="tel"
        placeholder="Enter your Phone Number"
        value={form.phone}
        onChange={(e) =>
          dispatch({ field: "phone", value: e.target.value })
        }
      />

      <button className="submit-btn" onClick={handleSubmit}>
        Submit
      </button>

      <div className="reach-us">
        <h3>You can reach us at:</h3>
        <p>Email: support@foodiehub.com</p>
        <p>Phone: +91 98765 43210</p>
        <p>Address: Hyderabad, India</p>
      </div>
    </div>
  );
}