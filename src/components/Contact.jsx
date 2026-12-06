/**
 * Contact.jsx
 * -----------
 * Contact section matching Figma (405:162 & Mobile 304:74 / 406:170).
 * Keeps EmailJS sendForm integration intact with Name, Email, and Message fields,
 * plus Imam Yunos's 4 real contact links (Email, Phone, LinkedIn, GitHub).
 */

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { FiCheckCircle, FiAlertCircle } from "react-icons/fi";
import { contactLinks } from "../data/contact";
import contactIllustration from "../assets/figma/contact-illustration.svg";
import paperPlaneIcon from "../assets/figma/paper-plane.png";
import "./Contact.css";

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export default function Contact() {
  const formRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("idle");
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required.";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!formData.message.trim()) newErrors.message = "Message is required.";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus("sending");

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      );
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section contact" aria-label="Contact">
      <div className="container">
        <motion.header
          className="section__header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="section__title">Contact me</h2>
          <p className="section__subtitle">
            Have a project in mind, a question, or an offer? My inbox is always open.
          </p>
        </motion.header>

        <div className="contact__layout">
          {/* Left column: Figma illustration + 4 real contact links */}
          <motion.div
            className="contact__left"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src={contactIllustration}
              alt="Illustration of a developer standing next to chat messages"
              width="563"
              height="412"
              className="contact__illustration"
            />

            <ul className="contact__links" role="list" aria-label="Direct contact links">
              {contactLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      className="contact__link-card"
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      aria-label={link.ariaLabel}
                    >
                      <Icon className="contact__link-icon" aria-hidden="true" />
                      <span className="contact__link-label">{link.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>

          {/* Right column: EmailJS form styled per Figma */}
          <motion.div
            className="contact__form-wrapper"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            {status === "success" ? (
              <div className="contact__feedback contact__feedback--success" role="alert">
                <FiCheckCircle className="contact__feedback-icon" aria-hidden="true" />
                <div>
                  <p className="contact__feedback-title">Message sent!</p>
                  <p className="contact__feedback-body">
                    Thanks for reaching out. I&apos;ll get back to you soon.
                  </p>
                </div>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => setStatus("idle")}
                >
                  Send another
                </button>
              </div>
            ) : (
              <form
                ref={formRef}
                className="contact__form"
                onSubmit={handleSubmit}
                noValidate
                aria-label="Contact form"
              >
                {status === "error" && (
                  <div className="contact__feedback contact__feedback--error" role="alert">
                    <FiAlertCircle aria-hidden="true" />
                    <p>
                      Something went wrong. Please try again or email me directly.
                    </p>
                  </div>
                )}

                <div className="form__group">
                  <label htmlFor="name" className="form__label">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    className={`form__input ${errors.name ? "form__input--error" : ""}`}
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name && (
                    <p className="form__error" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="form__group">
                  <label htmlFor="email" className="form__label">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className={`form__input ${errors.email ? "form__input--error" : ""}`}
                    placeholder="Enter email address"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && (
                    <p className="form__error" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="form__group">
                  <label htmlFor="message" className="form__label">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    className={`form__textarea ${errors.message ? "form__input--error" : ""}`}
                    placeholder="Enter message..."
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.message)}
                  />
                  {errors.message && (
                    <p className="form__error" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="contact__submit-wrap">
                  <button
                    type="submit"
                    id="contact-submit-btn"
                    className="contact__submit"
                    disabled={status === "sending"}
                  >
                    {status === "sending" ? (
                      <>
                        <span className="btn__spinner" aria-hidden="true" />
                        <span>Sending…</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <img
                          src={paperPlaneIcon}
                          alt=""
                          width="21"
                          height="24"
                          className="contact__submit-plane"
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
