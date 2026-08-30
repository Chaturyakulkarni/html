import { useState } from "react";
import "./Contact.css";

function Contact() {
  const [messageStatus, setMessageStatus] = useState("Send Message 🚀");

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name) {
      alert("Name is required");
      return;
    }

    if (!email.includes("@")) {
      alert("Enter a valid email");
      return;
    }

    if (message.length < 10) {
      alert("Message must be at least 10 characters");
      return;
    }

    setMessageStatus("Sending...");

    setTimeout(() => {
      setMessageStatus("✅ Message sent");
      form.reset();

      setTimeout(() => {
        setMessageStatus("Send Message 🚀");
      }, 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="contact-section">
      <h2>Get in Touch</h2>

      <p>Have a project in mind?</p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Your Name</label>

          <input
            type="text"
            id="name"
            name="name"
            placeholder="Enter your name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Your Email</label>

          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="subject">Subject</label>

          <select name="subject" id="subject">
            <option value="">Select a topic</option>
            <option value="hire">I want to hire you</option>
            <option value="collab">I want to collaborate</option>
            <option value="others">Others</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="message">Message:</label>

          <textarea
            name="message"
            id="message"
            placeholder="Tell me about your project.."
            rows="6"
            required
          ></textarea>
        </div>

        <button type="submit">
          {messageStatus}
        </button>
      </form>
    </section>
  );
}

export default Contact;