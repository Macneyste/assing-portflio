import { motion } from "framer-motion";
import { useState } from "react";
import { FiMail, FiSend } from "react-icons/fi";
import { contactDetails, socialLinks } from "../data/portfolio";
import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";

const initialFormState = {
  name: "",
  email: "",
  message: "",
};

function Contact() {
  const [formData, setFormData] = useState(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((currentState) => ({ ...currentState, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setIsSubmitted(false);

    await new Promise((resolve) => {
      setTimeout(resolve, 1100);
    });

    setFormData(initialFormState);
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <section id="contact" className="section-shell">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Contact"
          title="Let’s build something clean, useful, and memorable."
          description="Use the form below or connect through social platforms. The form is wired for a polished frontend interaction and can be connected to a backend later."
          align="center"
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <ScrollReveal>
            <div className="glass-panel p-8">
              <form className="space-y-5" onSubmit={handleSubmit}>
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-foreground">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="input-field"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-foreground">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="input-field"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium text-foreground"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="6"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project or opportunity."
                    className="input-field resize-none"
                    required
                  />
                </div>

                <motion.button
                  type="submit"
                  className="primary-button w-full justify-center"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                  <FiSend />
                </motion.button>

                {isSubmitted ? (
                  <p className="rounded-2xl bg-accent/10 px-4 py-3 text-sm font-medium text-accent">
                    Message submitted. Connect this form to EmailJS, Formspree, or your own
                    backend to make it live.
                  </p>
                ) : null}
              </form>
            </div>
          </ScrollReveal>

          <div className="grid gap-6">
            <ScrollReveal>
              <div className="glass-panel p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-accent-soft text-xl text-white shadow-premium">
                    <FiMail />
                  </span>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.28em] text-accent">
                      Email
                    </p>
                    <a
                      href={`mailto:${contactDetails.email}`}
                      className="mt-1 block font-display text-2xl font-semibold text-foreground"
                    >
                      {contactDetails.email}
                    </a>
                  </div>
                </div>
                <p className="mt-5 text-base leading-8 text-muted">{contactDetails.blurb}</p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.08}>
              <div className="glass-panel p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-accent">
                  Socials
                </p>
                <div className="mt-6 grid gap-4">
                  {socialLinks.map((item) => {
                    const Icon = item.icon;

                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between rounded-2xl border border-white/40 bg-white/70 px-5 py-4 text-foreground shadow-soft backdrop-blur-xl transition hover:-translate-y-1 hover:border-accent/30 hover:text-accent dark:border-white/10 dark:bg-surface/80"
                      >
                        <span className="flex items-center gap-3">
                          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-surface-soft text-accent">
                            <Icon />
                          </span>
                          {item.label}
                        </span>
                        <span className="text-sm font-medium text-muted">Visit</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
