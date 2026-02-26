import React, { useState } from "react";
import axios from "axios";

function App() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const res = await axios.post("http://localhost:5000/api/contact", form);
      alert(res.data.message);

      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      alert("Error sending message");
    }
  };

  return (
    <div style={{ width: "400px", margin: "50px auto" }}>
      <h2>Contact Form</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          name="name" 
          placeholder="Name" 
          value={form.name}
          onChange={handleChange}
          required 
        />
        <br /><br />

        <input 
          type="email" 
          name="email" 
          placeholder="Email" 
          value={form.email}
          onChange={handleChange}
          required 
        />
        <br /><br />

        <textarea 
          name="message" 
          placeholder="Message"
          value={form.message}
          onChange={handleChange}
          required 
        />
        <br /><br />

        <button type="submit">Send</button>
      </form>
    </div>
  );
}

export default App;