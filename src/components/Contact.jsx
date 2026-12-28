import { useEffect, useRef, useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import emailjs from "@emailjs/browser";
import { EMAIL, GITHUB, LINKEDIN } from "../data/links";
import Title from "./Title";

const IDLE = { type: "idle", message: "" };

export default function Contact({ service, template, publickey, captcha }) {
  const section = useRef(null);
  const form = useRef(null);
  const refCaptcha = useRef(null);

  const [nearby, setNearby] = useState(false);
  const [captchaResolved, setCaptchaResolved] = useState(false);
  const [status, setStatus] = useState(IDLE);
  const sending = status.type === "sending";

  // Load Google's captcha only when the visitor gets close to the form
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNearby(true);
        observer.disconnect();
      },
      { rootMargin: "600px" },
    );
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  const sendEmail = async (e) => {
    e.preventDefault();
    if (sending) return;

    if (!captchaResolved) {
      setStatus({
        type: "error",
        message: "Please confirm you are not a robot before sending.",
      });
      return;
    }

    setStatus({ type: "sending", message: "" });

    try {
      await emailjs.sendForm(service, template, form.current, publickey);
      form.current.reset();
      setStatus({
        type: "success",
        message: "Message sent. I will reply to your email.",
      });
    } catch {
      setStatus({
        type: "error",
        message: `The message could not be sent. Try again or write to ${EMAIL}.`,
      });
    }

    // A captcha answer is only valid once
    refCaptcha.current?.reset();
    setCaptchaResolved(false);
  };

  return (
    <section
      ref={section}
      id="contact"
      className="border-t border-line bg-card py-20 md:py-28"
    >
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <Title>Tell me what you need to build</Title>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-soft">
            Write about a project, a job or a collaboration. You can also reach
            me directly.
          </p>
          <ul className="mt-6 space-y-3">
            <li>
              <a href={`mailto:${EMAIL}`} className="link">
                {EMAIL}
              </a>
            </li>
            <li>
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noreferrer"
                className="link"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href={GITHUB}
                target="_blank"
                rel="noreferrer"
                translate="no"
                className="link"
              >
                GitHub
              </a>
            </li>
          </ul>
        </div>

        <form
          ref={form}
          onSubmit={sendEmail}
          className="space-y-6 lg:col-span-7 lg:col-start-6"
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <label className="block font-medium">
              Name
              <input
                name="from_name"
                type="text"
                autoComplete="name"
                required
                className="field"
              />
            </label>
            <label className="block font-medium">
              Email
              <input
                name="from_email"
                type="email"
                autoComplete="email"
                required
                className="field"
              />
            </label>
          </div>
          <label className="block font-medium">
            Subject
            <input name="from_asunto" type="text" required className="field" />
          </label>
          <label className="block font-medium">
            Message
            <textarea
              name="message"
              rows="5"
              required
              placeholder="Goals, timeline or any requirements"
              className="field"
            />
          </label>

          <div className="min-h-[78px]">
            {nearby && (
              <ReCAPTCHA
                sitekey={captcha}
                ref={refCaptcha}
                hl="en"
                onChange={(value) => {
                  setCaptchaResolved(!!value);
                  if (value) setStatus(IDLE);
                }}
              />
            )}
          </div>

          <button
            type="submit"
            disabled={sending}
            className="btn-primary w-full disabled:opacity-60 sm:w-auto"
          >
            {sending ? "Sending…" : "Send message"}
          </button>

          <p
            role="status"
            className={`font-medium ${
              status.type === "error" ? "text-[#b42318]" : "text-[#18794e]"
            }`}
          >
            {status.message}
          </p>
        </form>
      </div>
    </section>
  );
}
