import { Toaster } from "@/components/ui/sonner";
import {
  ArrowRight,
  BarChart2,
  CheckCircle2,
  Edit3,
  Loader2,
  Mail,
  Menu,
  MessageSquare,
  Target,
  TrendingUp,
  User,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import AdminPanel from "./AdminPanel";
import { createActorWithConfig } from "./config";
import { useSiteContent } from "./hooks/useSiteContent";
import type { ContentMap } from "./siteContent";

const PURPLE = "oklch(0.63 0.23 300)";
const BG_DARK = "oklch(0.10 0.012 240)";
const TEXT_PRIMARY = "oklch(0.96 0.006 240)";
const TEXT_MUTED = "oklch(0.72 0.018 240)";
const TEXT_SUBTLE = "oklch(0.55 0.02 240)";
const BTN_TEXT = "oklch(0.98 0.005 300)";
const BORDER_DEFAULT = "oklch(0.22 0.018 235)";
const DESTRUCTIVE = "oklch(0.704 0.191 22.216)";

// ─── Header ─────────────────────────────────────────────────────────────────

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "header-scrolled" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex-shrink-0">
          <img
            src="/assets/the_swop_logo_-_dark_mode_-_transparent_1-019d4f9a-5156-7181-8020-b7de53c8f30b.png"
            alt="The Swop"
            className="h-10 w-auto object-contain"
          />
        </div>

        {/* Desktop Nav */}
        <nav
          className="hidden md:flex items-center gap-8"
          aria-label="Main navigation"
        >
          {(["Home", "Services", "About", "Contact"] as const).map((label) => (
            <button
              key={label}
              type="button"
              onClick={() => scrollTo(label.toLowerCase())}
              className="text-sm font-medium text-brand-text-muted hover:text-brand-purple transition-colors duration-200"
              data-ocid={`nav.${label.toLowerCase()}.link`}
            >
              {label}
            </button>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center">
          <button
            type="button"
            onClick={() => scrollTo("contact")}
            className="px-5 py-2 rounded-full border border-brand-purple text-brand-purple text-sm font-semibold hover:bg-brand-purple hover:text-brand-btn-text transition-all duration-200"
            data-ocid="nav.get_started.button"
          >
            Get Started
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="md:hidden text-brand-text-muted hover:text-brand-purple transition-colors"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
          data-ocid="nav.mobile_menu.toggle"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden px-6 pb-6 pt-2 flex flex-col gap-4 bg-brand-panel border-t border-brand-purple/10"
          >
            {(["Home", "Services", "About", "Contact"] as const).map(
              (label) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => scrollTo(label.toLowerCase())}
                  className="text-left text-base font-medium text-brand-text-muted hover:text-brand-purple transition-colors"
                  data-ocid={`nav.mobile.${label.toLowerCase()}.link`}
                >
                  {label}
                </button>
              ),
            )}
            <button
              type="button"
              onClick={() => scrollTo("contact")}
              className="mt-2 px-5 py-2 rounded-full border border-brand-purple text-brand-purple text-sm font-semibold hover:bg-brand-purple hover:text-brand-btn-text transition-all duration-200 w-fit"
              data-ocid="nav.mobile.get_started.button"
            >
              Get Started
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ─── Hero ────────────────────────────────────────────────────────────────────

function HeroSection({ content }: { content: ContentMap }) {
  const scrollToServices = () => {
    document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden hero-bg"
    >
      {/* Grid overlay */}
      <div className="absolute inset-0 grid-overlay" />

      {/* Glowing nodes decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-2 h-2 rounded-full node-pulse"
          style={{ background: PURPLE, animationDelay: "0s" }}
        />
        <div
          className="absolute top-1/3 right-1/3 w-1.5 h-1.5 rounded-full node-pulse"
          style={{ background: PURPLE, animationDelay: "1s" }}
        />
        <div
          className="absolute bottom-1/3 left-1/2 w-2 h-2 rounded-full node-pulse"
          style={{ background: PURPLE, animationDelay: "2s" }}
        />
        <div
          className="absolute top-2/3 right-1/4 w-1 h-1 rounded-full node-pulse"
          style={{ background: PURPLE, animationDelay: "0.5s" }}
        />
        <div
          className="absolute top-1/2 left-[20%] w-1.5 h-1.5 rounded-full node-pulse"
          style={{ background: PURPLE, animationDelay: "1.5s" }}
        />

        {/* SVG network lines */}
        <svg
          role="img"
          aria-label="Network graph decoration"
          className="absolute inset-0 w-full h-full opacity-[0.07]"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
        >
          <title>Network graph decoration</title>
          <line
            x1="25%"
            y1="25%"
            x2="50%"
            y2="50%"
            stroke={PURPLE}
            strokeWidth="1"
          />
          <line
            x1="66%"
            y1="33%"
            x2="50%"
            y2="50%"
            stroke={PURPLE}
            strokeWidth="1"
          />
          <line
            x1="50%"
            y1="67%"
            x2="66%"
            y2="75%"
            stroke={PURPLE}
            strokeWidth="1"
          />
          <line
            x1="25%"
            y1="25%"
            x2="66%"
            y2="33%"
            stroke={PURPLE}
            strokeWidth="1"
          />
          <line
            x1="20%"
            y1="50%"
            x2="50%"
            y2="50%"
            stroke={PURPLE}
            strokeWidth="1"
          />
          <line
            x1="75%"
            y1="25%"
            x2="66%"
            y2="33%"
            stroke={PURPLE}
            strokeWidth="1"
          />
        </svg>

        {/* Large radial purple accent top */}
        <div
          className="absolute -top-32 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full opacity-[0.08]"
          style={{
            background: `radial-gradient(ellipse, ${PURPLE} 0%, transparent 70%)`,
          }}
        />
      </div>

      {/* Hero content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6 pt-28 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Eyebrow label */}
          <span
            className="inline-block text-xs font-semibold tracking-[0.25em] uppercase mb-6 px-4 py-1.5 rounded-full"
            style={{
              color: PURPLE,
              background: "oklch(0.63 0.23 300 / 0.1)",
              border: "1px solid oklch(0.63 0.23 300 / 0.25)",
            }}
          >
            {content["hero.eyebrow"]}
          </span>

          {/* Main headline */}
          <h1
            className="font-display font-black uppercase leading-[1.02] tracking-tight mb-6"
            style={{
              fontSize: "clamp(2.5rem, 7vw, 4.25rem)",
              color: TEXT_PRIMARY,
            }}
          >
            {content["hero.headline1"]}
            <br />
            <span className="purple-text-glow" style={{ color: PURPLE }}>
              {content["hero.headline2"]}
            </span>
            <br />
            {content["hero.headline3"]}
          </h1>

          {/* Subheading */}
          <p
            className="text-base md:text-lg font-semibold mb-4"
            style={{ color: TEXT_PRIMARY }}
          >
            {content["hero.subheading"]}
          </p>

          {/* Supporting paragraph */}
          <p
            className="text-sm md:text-base max-w-2xl mx-auto mb-10 leading-relaxed"
            style={{ color: TEXT_MUTED }}
          >
            {content["hero.body"]}
          </p>

          {/* CTA button */}
          <button
            type="button"
            onClick={scrollToServices}
            className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold text-sm uppercase tracking-widest transition-all duration-200 hover:scale-105 active:scale-95"
            style={{
              background: PURPLE,
              color: BTN_TEXT,
              boxShadow: "0 0 30px oklch(0.63 0.23 300 / 0.35)",
            }}
            data-ocid="hero.discover.button"
          >
            {content["hero.cta"]}
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform"
            />
          </button>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: `linear-gradient(to bottom, transparent, ${BG_DARK})`,
        }}
      />
    </section>
  );
}

// ─── Services ────────────────────────────────────────────────────────────────

const SERVICE_ICONS = [
  <Target key="target" size={28} strokeWidth={1.5} />,
  <Edit3 key="edit" size={28} strokeWidth={1.5} />,
  <BarChart2 key="bar" size={28} strokeWidth={1.5} />,
  <TrendingUp key="trending" size={28} strokeWidth={1.5} />,
];

function ServicesSection({ content }: { content: ContentMap }) {
  const services = [
    {
      icon: SERVICE_ICONS[0],
      title: content["services.card1.title"],
      description: content["services.card1.description"],
    },
    {
      icon: SERVICE_ICONS[1],
      title: content["services.card2.title"],
      description: content["services.card2.description"],
    },
    {
      icon: SERVICE_ICONS[2],
      title: content["services.card3.title"],
      description: content["services.card3.description"],
    },
    {
      icon: SERVICE_ICONS[3],
      title: content["services.card4.title"],
      description: content["services.card4.description"],
    },
  ];

  return (
    <section
      id="services"
      className="py-24 px-6"
      style={{ background: "oklch(0.13 0.018 235)" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span
            className="block text-xs font-bold tracking-[0.3em] uppercase mb-4"
            style={{ color: PURPLE }}
          >
            {content["services.eyebrow"]}
          </span>
          <h2
            className="text-2xl md:text-3xl font-bold uppercase tracking-wider"
            style={{ color: TEXT_PRIMARY }}
          >
            {content["services.title"]}
          </h2>
          <div
            className="mt-4 mx-auto h-px w-16"
            style={{ background: PURPLE }}
          />
        </motion.div>

        {/* Service cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="card-panel rounded-xl p-6 transition-all duration-300 cursor-default group"
              data-ocid={`services.card.${i + 1}`}
            >
              {/* Icon */}
              <div
                className="mb-4 w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                style={{
                  background: "oklch(0.63 0.23 300 / 0.1)",
                  color: PURPLE,
                  border: "1px solid oklch(0.63 0.23 300 / 0.2)",
                }}
              >
                {service.icon}
              </div>

              {/* Title */}
              <h3
                className="text-sm font-bold mb-2 leading-snug"
                style={{ color: TEXT_PRIMARY }}
              >
                {service.title}
              </h3>

              {/* Description */}
              <p
                className="text-xs leading-relaxed"
                style={{ color: TEXT_MUTED }}
              >
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── About ───────────────────────────────────────────────────────────────────

function AboutSection({ content }: { content: ContentMap }) {
  const stats = [
    {
      value: content["about.stat1.value"],
      label: content["about.stat1.label"],
    },
    {
      value: content["about.stat2.value"],
      label: content["about.stat2.label"],
    },
    {
      value: content["about.stat3.value"],
      label: content["about.stat3.label"],
    },
    {
      value: content["about.stat4.value"],
      label: content["about.stat4.label"],
    },
  ];

  return (
    <section id="about" className="py-24 px-6" style={{ background: BG_DARK }}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          {/* Left: text */}
          <div>
            <span
              className="block text-xs font-bold tracking-[0.3em] uppercase mb-4"
              style={{ color: PURPLE }}
            >
              {content["about.eyebrow"]}
            </span>
            <h2
              className="text-2xl md:text-3xl font-bold leading-snug mb-6"
              style={{ color: TEXT_PRIMARY }}
            >
              {content["about.headline"]}
            </h2>
            <div
              className="text-sm leading-relaxed mb-4 space-y-3"
              style={{ color: TEXT_MUTED }}
            >
              {content["about.body1"].split("\n\n").map((para) => (
                <p key={para.substring(0, 20)}>{para}</p>
              ))}
            </div>
            <p
              className="text-sm leading-relaxed"
              style={{ color: TEXT_MUTED }}
            >
              {content["about.body2"]}
            </p>
          </div>

          {/* Right: stat cards */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="card-panel rounded-xl p-5 text-center"
                data-ocid={`about.stat.${i + 1}`}
              >
                <div
                  className="text-2xl font-black mb-1"
                  style={{ color: PURPLE }}
                >
                  {stat.value}
                </div>
                <div
                  className="text-xs font-medium"
                  style={{ color: TEXT_MUTED }}
                >
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Contact ─────────────────────────────────────────────────────────────────

function FieldInput({
  id,
  type,
  value,
  onChange,
  placeholder,
  autoComplete,
  hasError,
  "data-ocid": dataOcid,
}: {
  id: string;
  type: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  autoComplete?: string;
  hasError: boolean;
  "data-ocid": string;
}) {
  const [focused, setFocused] = useState(false);
  const borderColor = focused
    ? PURPLE
    : hasError
      ? DESTRUCTIVE
      : BORDER_DEFAULT;

  return (
    <input
      id={id}
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      autoComplete={autoComplete}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-all duration-200"
      style={{
        background: BG_DARK,
        border: `1px solid ${borderColor}`,
        color: TEXT_PRIMARY,
      }}
      data-ocid={dataOcid}
    />
  );
}

function FieldTextarea({
  id,
  value,
  onChange,
  placeholder,
  rows,
  hasError,
  "data-ocid": dataOcid,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  rows: number;
  hasError: boolean;
  "data-ocid": string;
}) {
  const [focused, setFocused] = useState(false);
  const borderColor = focused
    ? PURPLE
    : hasError
      ? DESTRUCTIVE
      : BORDER_DEFAULT;

  return (
    <textarea
      id={id}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-all duration-200 resize-none"
      style={{
        background: BG_DARK,
        border: `1px solid ${borderColor}`,
        color: TEXT_PRIMARY,
      }}
      data-ocid={dataOcid}
    />
  );
}

function ContactSection({ content }: { content: ContentMap }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [messageError, setMessageError] = useState("");

  const validate = () => {
    let valid = true;
    setNameError("");
    setEmailError("");
    setMessageError("");

    if (!name.trim()) {
      setNameError("Name is required.");
      valid = false;
    }
    if (!email.trim()) {
      setEmailError("Email is required.");
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError("Please enter a valid email address.");
      valid = false;
    }
    if (!message.trim()) {
      setMessageError("Message is required.");
      valid = false;
    }
    return valid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const actor = await createActorWithConfig();
      await actor.submitForm(name.trim(), email.trim(), message.trim());
      setSubmitted(true);
      setName("");
      setEmail("");
      setMessage("");
      toast.success("Message sent! We'll be in touch soon.");
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-24 px-6"
      style={{ background: "oklch(0.13 0.018 235)" }}
    >
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          {/* Section header */}
          <div className="text-center mb-12">
            <span
              className="block text-xs font-bold tracking-[0.3em] uppercase mb-4"
              style={{ color: PURPLE }}
            >
              {content["contact.eyebrow"]}
            </span>
            <h2
              className="text-2xl md:text-3xl font-bold uppercase tracking-wider mb-4"
              style={{ color: TEXT_PRIMARY }}
            >
              {content["contact.title"]}
            </h2>
            <p className="text-sm" style={{ color: TEXT_MUTED }}>
              {content["contact.subtitle"]}
            </p>
            <div
              className="mt-4 mx-auto h-px w-16"
              style={{ background: PURPLE }}
            />
          </div>

          {/* Form */}
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="card-panel rounded-2xl p-10 text-center"
                data-ocid="contact.success_state"
              >
                <div
                  className="mx-auto mb-4 w-14 h-14 rounded-full flex items-center justify-center"
                  style={{ background: "oklch(0.63 0.23 300 / 0.15)" }}
                >
                  <CheckCircle2 size={32} style={{ color: PURPLE }} />
                </div>
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ color: TEXT_PRIMARY }}
                >
                  {content["contact.success.title"]}
                </h3>
                <p className="text-sm mb-6" style={{ color: TEXT_MUTED }}>
                  {content["contact.success.body"]}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200"
                  style={{
                    background: "oklch(0.63 0.23 300 / 0.15)",
                    color: PURPLE,
                    border: "1px solid oklch(0.63 0.23 300 / 0.3)",
                  }}
                  data-ocid="contact.send_another.button"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="card-panel rounded-2xl p-8 space-y-6"
                noValidate
                data-ocid="contact.modal"
              >
                {/* Name field */}
                <div className="space-y-2">
                  <label
                    htmlFor="contact-name"
                    className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest"
                    style={{ color: TEXT_MUTED }}
                  >
                    <User size={12} style={{ color: PURPLE }} />
                    Full Name
                  </label>
                  <FieldInput
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(v) => {
                      setName(v);
                      if (nameError) setNameError("");
                    }}
                    placeholder="Jane Smith"
                    autoComplete="name"
                    hasError={!!nameError}
                    data-ocid="contact.name.input"
                  />
                  {nameError && (
                    <p
                      className="text-xs mt-1"
                      style={{ color: DESTRUCTIVE }}
                      data-ocid="contact.name.error_state"
                    >
                      {nameError}
                    </p>
                  )}
                </div>

                {/* Email field */}
                <div className="space-y-2">
                  <label
                    htmlFor="contact-email"
                    className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest"
                    style={{ color: TEXT_MUTED }}
                  >
                    <Mail size={12} style={{ color: PURPLE }} />
                    Email Address
                  </label>
                  <FieldInput
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(v) => {
                      setEmail(v);
                      if (emailError) setEmailError("");
                    }}
                    placeholder="jane@example.com"
                    autoComplete="email"
                    hasError={!!emailError}
                    data-ocid="contact.email.input"
                  />
                  {emailError && (
                    <p
                      className="text-xs mt-1"
                      style={{ color: DESTRUCTIVE }}
                      data-ocid="contact.email.error_state"
                    >
                      {emailError}
                    </p>
                  )}
                </div>

                {/* Message field */}
                <div className="space-y-2">
                  <label
                    htmlFor="contact-message"
                    className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest"
                    style={{ color: TEXT_MUTED }}
                  >
                    <MessageSquare size={12} style={{ color: PURPLE }} />
                    Message
                  </label>
                  <FieldTextarea
                    id="contact-message"
                    value={message}
                    onChange={(v) => {
                      setMessage(v);
                      if (messageError) setMessageError("");
                    }}
                    placeholder="Tell us about your brand and what you're looking to achieve..."
                    rows={5}
                    hasError={!!messageError}
                    data-ocid="contact.message.textarea"
                  />
                  {messageError && (
                    <p
                      className="text-xs mt-1"
                      style={{ color: DESTRUCTIVE }}
                      data-ocid="contact.message.error_state"
                    >
                      {messageError}
                    </p>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-full font-bold text-sm uppercase tracking-widest transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
                  style={{
                    background: isSubmitting
                      ? "oklch(0.63 0.23 300 / 0.7)"
                      : PURPLE,
                    color: BTN_TEXT,
                    boxShadow: isSubmitting
                      ? "none"
                      : "0 0 24px oklch(0.63 0.23 300 / 0.3)",
                  }}
                  data-ocid="contact.submit.button"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    "Send Message"
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Footer ──────────────────────────────────────────────────────────────────

function Footer({ content }: { content: ContentMap }) {
  const year = new Date().getFullYear();
  const utmLink = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;

  return (
    <footer
      className="py-12 px-6"
      style={{
        background: BG_DARK,
        borderTop: "1px solid oklch(0.63 0.23 300 / 0.1)",
      }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo + tagline */}
          <div className="text-center md:text-left">
            <img
              src="/assets/the_swop_logo_-_dark_mode_-_transparent_1-019d4f9a-5156-7181-8020-b7de53c8f30b.png"
              alt="The Swop"
              className="h-8 w-auto object-contain mb-2 mx-auto md:mx-0"
            />
            <p className="text-xs" style={{ color: TEXT_SUBTLE }}>
              {content["footer.tagline"]}
            </p>
          </div>

          {/* Nav links */}
          <nav
            className="flex items-center gap-6 flex-wrap justify-center"
            aria-label="Footer navigation"
          >
            {(["Home", "Services", "About", "Contact"] as const).map(
              (label) => (
                <FooterNavLink key={label} label={label} />
              ),
            )}
          </nav>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-8 pt-6 flex flex-col md:flex-row items-center justify-between gap-3"
          style={{ borderTop: "1px solid oklch(0.22 0.018 235)" }}
        >
          <p className="text-xs" style={{ color: TEXT_SUBTLE }}>
            &copy; {year} The Swop. All rights reserved.
          </p>
          <a
            href={utmLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs hover:text-brand-purple transition-colors duration-200"
            style={{ color: TEXT_SUBTLE }}
          >
            Built with ♥ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}

function FooterNavLink({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() =>
        document
          .getElementById(label.toLowerCase())
          ?.scrollIntoView({ behavior: "smooth" })
      }
      className="text-xs hover:text-brand-purple transition-colors duration-200"
      style={{ color: TEXT_SUBTLE }}
      data-ocid={`footer.${label.toLowerCase()}.link`}
    >
      {label}
    </button>
  );
}

// ─── App ─────────────────────────────────────────────────────────────────────

function LandingPage() {
  const { content } = useSiteContent();

  return (
    <div className="min-h-screen" style={{ background: BG_DARK }}>
      <Toaster position="top-right" richColors />
      <Header />
      <main>
        <HeroSection content={content} />
        <ServicesSection content={content} />
        <AboutSection content={content} />
        <ContactSection content={content} />
      </main>
      <Footer content={content} />
    </div>
  );
}

export default function App() {
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  if (hash === "#/admin") {
    return <AdminPanel />;
  }

  return <LandingPage />;
}
