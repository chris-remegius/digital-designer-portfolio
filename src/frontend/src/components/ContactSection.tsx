import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { useState } from "react";
import { useSubmitContact } from "../hooks/useQueries";

type FieldErrors = {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
};

function validate(values: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): FieldErrors {
  const errors: FieldErrors = {};
  if (!values.name.trim()) errors.name = "Name is required.";
  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.subject.trim()) errors.subject = "Subject is required.";
  if (!values.message.trim()) errors.message = "Message is required.";
  return errors;
}

export default function ContactSection() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const { mutate, isPending, isSuccess, isError, reset } = useSubmitContact();

  const errors = validate(values);
  const hasErrors = Object.keys(errors).length > 0;

  const handleChange = (field: string, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
  };

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, subject: true, message: true });
    if (hasErrors) return;
    mutate(values, {
      onSuccess: () => {
        setValues({ name: "", email: "", subject: "", message: "" });
        setTouched({});
      },
    });
  };

  const inputClass = (field: keyof FieldErrors) =>
    `input-glow w-full bg-white/5 border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground transition-all duration-200 font-body ${
      touched[field] && errors[field]
        ? "border-destructive/70"
        : "border-white/10 hover:border-white/20"
    }`;

  return (
    <section
      id="contact"
      data-ocid="contact.section"
      className="relative py-32 px-6 md:px-10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Copy */}
          <div>
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-primary mb-4">
              Get In Touch
            </p>
            <h2 className="font-display font-bold text-[clamp(2.5rem,5vw,4rem)] leading-tight tracking-tight text-foreground mb-6">
              Start a{" "}
              <span className="gradient-text-cyan-purple">Conversation</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-10 max-w-md">
              Have a project in mind? I&apos;d love to hear about it. Let&apos;s
              talk about how we can collaborate to build something
              extraordinary.
            </p>

            <div className="flex flex-col gap-4">
              {[
                { label: "Email", value: "hello@alex.design" },
                { label: "Based In", value: "San Francisco, CA" },
                { label: "Availability", value: "Open for Q2 2026" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="glass-card rounded-xl px-5 py-4 flex items-center justify-between max-w-xs"
                >
                  <span className="text-xs tracking-widest uppercase text-muted-foreground">
                    {item.label}
                  </span>
                  <span className="text-sm font-medium text-foreground">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="glass-card rounded-3xl p-8 relative overflow-hidden">
            <div
              className="absolute top-0 right-0 w-64 h-64 rounded-full pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, oklch(0.72 0.19 200 / 0.06) 0%, transparent 70%)",
              }}
              aria-hidden="true"
            />

            {isSuccess ? (
              <div
                data-ocid="contact.success_state"
                className="flex flex-col items-center justify-center py-12 text-center gap-4"
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{ background: "oklch(0.72 0.19 200 / 0.15)" }}
                >
                  <CheckCircle2 className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-display font-bold text-xl text-foreground">
                  Message Sent!
                </h3>
                <p className="text-muted-foreground text-sm max-w-xs">
                  Thanks for reaching out. I&apos;ll get back to you within 24
                  hours.
                </p>
                <button
                  type="button"
                  onClick={reset}
                  className="mt-2 text-sm text-primary hover:underline underline-offset-4 transition-all"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="flex flex-col gap-5 relative"
              >
                <h3 className="font-display font-semibold text-lg text-foreground mb-1">
                  Drop Me a Line
                </h3>

                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-name"
                    className="text-xs tracking-wide uppercase text-muted-foreground font-medium"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Your full name"
                    value={values.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    onBlur={() => handleBlur("name")}
                    className={inputClass("name")}
                    data-ocid="contact.input"
                    disabled={isPending}
                  />
                  {touched.name && errors.name && (
                    <p className="text-xs text-destructive flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-email"
                    className="text-xs tracking-wide uppercase text-muted-foreground font-medium"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="your@email.com"
                    value={values.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    onBlur={() => handleBlur("email")}
                    className={inputClass("email")}
                    data-ocid="contact_email.input"
                    disabled={isPending}
                  />
                  {touched.email && errors.email && (
                    <p className="text-xs text-destructive flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Subject */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-subject"
                    className="text-xs tracking-wide uppercase text-muted-foreground font-medium"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="What's this about?"
                    value={values.subject}
                    onChange={(e) => handleChange("subject", e.target.value)}
                    onBlur={() => handleBlur("subject")}
                    className={inputClass("subject")}
                    data-ocid="contact_subject.input"
                    disabled={isPending}
                  />
                  {touched.subject && errors.subject && (
                    <p className="text-xs text-destructive flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.subject}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-message"
                    className="text-xs tracking-wide uppercase text-muted-foreground font-medium"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    placeholder="Tell me about your project..."
                    value={values.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    onBlur={() => handleBlur("message")}
                    className={`${inputClass("message")} resize-none`}
                    data-ocid="contact.textarea"
                    disabled={isPending}
                  />
                  {touched.message && errors.message && (
                    <p className="text-xs text-destructive flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.message}
                    </p>
                  )}
                </div>

                {isError && (
                  <div
                    data-ocid="contact.error_state"
                    className="flex items-center gap-2 text-destructive text-sm p-3 rounded-xl bg-destructive/10 border border-destructive/30"
                  >
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>Something went wrong. Please try again.</span>
                  </div>
                )}

                <button
                  type="submit"
                  data-ocid="contact.submit_button"
                  disabled={isPending}
                  className="relative w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm tracking-wide transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed overflow-hidden"
                  style={{
                    background: isPending
                      ? "oklch(0.3 0.06 265)"
                      : "linear-gradient(135deg, oklch(0.72 0.19 200), oklch(0.55 0.22 290))",
                    color: "oklch(0.95 0.005 265)",
                    boxShadow: isPending
                      ? "none"
                      : "0 0 30px oklch(0.72 0.19 200 / 0.25)",
                  }}
                >
                  {isPending ? (
                    <span
                      data-ocid="contact.loading_state"
                      className="flex items-center gap-2"
                    >
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending...
                    </span>
                  ) : (
                    "Send Message"
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
