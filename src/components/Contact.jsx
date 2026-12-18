import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import {
  Alert,
  Check,
  Copy,
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from './Icons';
import { emailAddress, socialLinks } from '../data';

const SOCIAL_ICONS = {
  FACEBOOK: Facebook,
  INSTAGRAM: Instagram,
  LINKEDIN: Linkedin,
  GITHUB: Github,
};

const Contact = () => {
  const [status, setStatus] = useState(null);
  const [copied, setCopied] = useState(false);
  const formRef = useRef(null);

  const sendEmail = (event) => {
    event.preventDefault();
    setStatus(null);

    emailjs
      .sendForm('service_n32zrqe', 'template_bi7hu2l', event.target, 'kMo0Y04gGjiunVGBZ')
      .then(() => {
        event.target.reset();
        setStatus({ type: 'success', message: "Message sent. I'll get back to you soon!" });
      })
      .catch(() => {
        setStatus({ type: 'error', message: 'Something went wrong. Please try again.' });
      });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="relative px-5 py-24 sm:px-8 md:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 bat-signal opacity-60" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          index="05"
          kicker="OPEN CHANNEL"
          title="LET'S"
          highlight="CONNECT"
          description="Have a project in mind, or just want to say hello? My inbox is always open."
        />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Details */}
          <Reveal className="flex flex-col justify-between gap-10">
            <div>
              <div className="inline-flex items-center gap-3 rounded-full border border-bat/25 bg-bat/5 px-4 py-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse-dot" />
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-bat">
                  Open for freelance &amp; collaborations
                </span>
              </div>

              <h3 className="mt-8 font-display text-3xl font-extrabold uppercase leading-tight tracking-tight sm:text-4xl">
                Got an idea?
                <br />
                <span className="text-bat text-glow">Let&apos;s make it real.</span>
              </h3>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-muted sm:text-base">
                From a quick question to a full build — tell me what you&apos;re working on and
                I&apos;ll get back to you within 24 hours.
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.3em] text-muted">
                  Email me
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${emailAddress}`}
                    className="flex items-center gap-2 font-display text-base font-semibold text-main transition-colors hover:text-bat sm:text-lg"
                  >
                    <Mail className="h-5 w-5 text-bat" />
                    {emailAddress}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label="Copy email address"
                    className="grid h-9 w-9 place-items-center rounded-lg border border-line text-muted transition-colors hover:border-bat/50 hover:text-bat"
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </button>
                  {copied && (
                    <span className="font-mono text-[10px] uppercase tracking-widest text-bat">
                      Copied!
                    </span>
                  )}
                </div>
              </div>

              <div>
                <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.3em] text-muted">
                  Find me online
                </p>
                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((social) => {
                    const Icon = SOCIAL_ICONS[social.name];
                    return (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${social.short} on ${social.name}`}
                        className="group flex items-center gap-2 rounded-xl border border-line px-4 py-3 transition-all hover:-translate-y-0.5 hover:border-bat/50 hover:bg-bat/5"
                      >
                        <Icon className="h-4 w-4 text-bat" />
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted transition-colors group-hover:text-main">
                          {social.short}
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>

              <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                <MapPin className="h-4 w-4 text-bat/70" /> Based in Sri Lanka · Working worldwide
              </p>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={120}>
            <form
              ref={formRef}
              onSubmit={sendEmail}
              className="bracket-card relative rounded-[32px] border border-line bg-panel p-7 shadow-[0_30px_80px_-40px_var(--glow)] sm:p-10"
            >
              <div className="mb-8 flex items-center justify-between border-b border-line pb-5">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-bat/70">
                    // NEW TRANSMISSION
                  </p>
                  <h4 className="mt-2 font-display text-xl font-bold">Send a message</h4>
                </div>
                <Send className="h-6 w-6 text-bat/60" />
              </div>

              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="from_name"
                    className="mb-2 block font-mono text-[10px] uppercase tracking-[0.2em] text-bat"
                  >
                    Your name
                  </label>
                  <input
                    id="from_name"
                    name="from_name"
                    type="text"
                    required
                    placeholder="Who's calling?"
                    className="w-full rounded-xl border border-line bg-panel/60 px-4 py-4 text-sm text-main placeholder:text-muted transition-colors focus:border-bat/70 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="from_email"
                    className="mb-2 block font-mono text-[10px] uppercase tracking-[0.2em] text-bat"
                  >
                    Email address
                  </label>
                  <input
                    id="from_email"
                    name="from_email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-line bg-panel/60 px-4 py-4 text-sm text-main placeholder:text-muted transition-colors focus:border-bat/70 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block font-mono text-[10px] uppercase tracking-[0.2em] text-bat"
                  >
                    Your message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    required
                    placeholder="Tell me about your idea..."
                    className="w-full resize-none rounded-xl border border-line bg-panel/60 px-4 py-4 text-sm text-main placeholder:text-muted transition-colors focus:border-bat/70 focus:outline-none"
                  />
                </div>
              </div>

              {status && (
                <div
                  role="status"
                  className={`animate-pop mt-5 flex items-center gap-3 rounded-xl border px-4 py-3 text-sm ${
                    status.type === 'success'
                      ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300'
                      : 'border-red-400/30 bg-red-400/10 text-red-300'
                  }`}
                >
                  {status.type === 'success' ? (
                    <Check className="h-4 w-4 shrink-0" />
                  ) : (
                    <Alert className="h-4 w-4 shrink-0" />
                  )}
                  {status.message}
                </div>
              )}

              <button
                type="submit"
                className="clip-corner glow-btn mt-7 flex w-full items-center justify-center gap-3 bg-bat py-4 font-display text-xs font-extrabold uppercase tracking-[0.18em] text-on-accent hover:bg-bat-soft"
              >
                Send message <Send className="h-4 w-4" />
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
