import { useState } from "react";
import emailjs from "@emailjs/browser";
import { links } from "../../data/portfolio";

const Field = ({ label, name, multiline, ...props }) => {
  const shared = { id: name, name, required: true, className: "field" };
  return (
    <div>
      <label htmlFor={name} className="mb-2 block font-medium">
        {label}
      </label>
      {multiline ? (
        <textarea {...shared} {...props} />
      ) : (
        <input {...shared} {...props} />
      )}
    </div>
  );
};

export const Contact = () => {
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section border-t border-line bg-surface">
      <div className="shell grid gap-12 lg:grid-cols-2">
        <div>
          <h2 className="section-title">Let's talk</h2>
          <p className="mt-5 max-w-md text-lg text-muted">
            Hiring, or have a project in mind? Send me a message here or reach
            me on LinkedIn.
          </p>
          <a
            href={links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="button button-line mt-7"
          >
            Message me on LinkedIn
          </a>
        </div>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <Field label="Name" name="name" type="text" autoComplete="name" />
          <Field label="Email" name="email" type="email" autoComplete="email" />
          <Field label="Message" name="message" multiline rows={5} />
          <button
            type="submit"
            disabled={status === "sending"}
            className="button button-solid w-full"
          >
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
          <div aria-live="polite">
            {status === "sent" && (
              <p className="font-medium">Message sent. Thank you!</p>
            )}
            {status === "error" && (
              <p className="font-medium text-pink">
                Your message didn't send. Please try again, or message me on
                LinkedIn.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
};
