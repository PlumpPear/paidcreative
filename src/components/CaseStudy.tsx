import Image from "next/image";
import BookingButton from "./BookingButton";
import StatItem, { type Stat } from "./StatItem";

// Sections shared by the case study pages. Each page supplies its own copy.

type Logo = { src: string; width: number; height: number };

export function Hero({
  logo,
  brand,
  className = "",
  children,
}: {
  logo: Logo;
  brand: string;
  /** Background and title-size modifiers from globals.css */
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={`casestudy-hero ${className}`.trim()}>
      <div className="casestudy-hero-content fade-in-up">
        <p className="casestudy-label">Case Study</p>
        <h1>{children}</h1>
        <Image {...logo} alt={brand} loading="eager" className="casestudy-brand-logo" />
      </div>
    </section>
  );
}

export function ContextStrip({
  details,
}: {
  details: { label: string; value: React.ReactNode }[];
}) {
  return (
    <section className="casestudy-context">
      <div className="casestudy-context-grid">
        {details.map((d) => (
          <div key={d.label} className="casestudy-context-item">
            <span className="casestudy-context-label">{d.label}</span>
            <span className="casestudy-context-value">{d.value}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Challenge({ children }: { children: React.ReactNode }) {
  return (
    <section className="casestudy-story">
      <div className="casestudy-story-content">
        <h2 className="casestudy-story-heading">The Challenge</h2>
        <div className="casestudy-story-body">{children}</div>
      </div>
    </section>
  );
}

export function BrandShowcase({ children }: { children: React.ReactNode }) {
  return (
    <section className="casestudy-brand">
      <div className="casestudy-brand-content">
        <h2 className="casestudy-story-heading">The Brand</h2>
        {children}
      </div>
    </section>
  );
}

export function YouTubeVideo({ id, title }: { id: string; title: string }) {
  return (
    <iframe
      className="casestudy-brand-video"
      src={`https://www.youtube.com/embed/${id}`}
      title={title}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowFullScreen
    />
  );
}

/** Vertical (9:16) video tile for the brand grid. */
export function VerticalVideo(props: { id: string; title: string }) {
  return (
    <div className="casestudy-brand-image-wrapper casestudy-brand-image-wrapper--video">
      <YouTubeVideo {...props} />
    </div>
  );
}

export function Approach({
  steps,
}: {
  steps: { number: string; title: string; description: string }[];
}) {
  return (
    <section className="casestudy-approach">
      <div className="casestudy-approach-content">
        <h2 className="casestudy-story-heading">The Approach</h2>
        <div className="casestudy-approach-steps">
          {steps.map((s) => (
            <div key={s.number} className="casestudy-step">
              <div className="casestudy-step-number">{s.number}</div>
              <div className="casestudy-step-body">
                <h3 className="casestudy-step-title">{s.title}</h3>
                <p className="casestudy-step-description">{s.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Results({ stats }: { stats: Stat[] }) {
  return (
    <section className="casestudy-results">
      <div className="section-header">
        <h2 className="section-title">The Results</h2>
      </div>
      <div className="casestudy-results-grid">
        {stats.map((s) => (
          <StatItem key={s.label} {...s} />
        ))}
      </div>
    </section>
  );
}

export function Testimonial({
  image,
  name,
  role,
  company,
  children,
}: {
  image: string;
  name: string;
  role: string;
  company: string;
  children: React.ReactNode;
}) {
  return (
    <section className="casestudy-testimonial">
      <div className="casestudy-testimonial-content">
        <blockquote className="casestudy-pullquote">{children}</blockquote>
        <div className="casestudy-testimonial-author">
          <Image
            src={image}
            alt={name}
            width={96}
            height={96}
            className="casestudy-testimonial-image"
          />
          <div className="casestudy-testimonial-info">
            <h4>{name}</h4>
            <p>
              {role}, <span className="company">{company}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="casestudy-contact">
      <div className="casestudy-contact-content">
        <p className="casestudy-contact-label">Ready to scale?</p>
        <h2>Let&apos;s build your creative engine</h2>
        <p className="casestudy-contact-sub">
          We take on a limited number of brands. Book a strategy session to see if
          we&apos;re the right fit.
        </p>
        <BookingButton>Schedule Strategy Session</BookingButton>
      </div>
    </section>
  );
}
