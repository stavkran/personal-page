import React, { useEffect, useRef, useState } from "react";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import {
    profile,
    stats,
    experience,
    publications,
    education,
    skills,
    projects,
} from "./data";
import "./portfolio.css";

const SECTIONS = [
    { id: "experience", label: "experience" },
    { id: "publications", label: "publications" },
    { id: "education", label: "education" },
    { id: "skills", label: "skills" },
    { id: "projects", label: "projects" },
];

const prefersReducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Calls back once when the element first scrolls into view.
function useInView(threshold = 0.2) {
    const ref = useRef(null);
    const [inView, setInView] = useState(false);
    useEffect(() => {
        const node = ref.current;
        if (!node || !("IntersectionObserver" in window)) {
            setInView(true);
            return undefined;
        }
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                    observer.disconnect();
                }
            },
            { threshold }
        );
        observer.observe(node);
        return () => observer.disconnect();
    }, [threshold]);
    return [ref, inView];
}

function Reveal({ children, delay = 0, as: Tag = "div", className = "" }) {
    const [ref, inView] = useInView(0.12);
    return (
        <Tag
            ref={ref}
            className={`pf-reveal ${inView ? "is-in" : ""} ${className}`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </Tag>
    );
}

function CountUp({ value, decimals = 0, start }) {
    const [shown, setShown] = useState(prefersReducedMotion() ? value : 0);
    useEffect(() => {
        if (!start || prefersReducedMotion()) {
            if (start) setShown(value);
            return undefined;
        }
        let frame;
        const duration = 1100;
        const t0 = performance.now();
        const tick = now => {
            const p = Math.min((now - t0) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setShown(value * eased);
            if (p < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [start, value]);
    return <>{shown.toFixed(decimals)}</>;
}

// Types the headline out letter by letter, then keeps a blinking cursor.
// An invisible full copy reserves the space so the layout never jumps.
const HEADLINE = [
    { text: "hi, it's " },
    { text: "Stavriana", accent: true },
    { text: "." },
];
const HEADLINE_LENGTH = HEADLINE.reduce((n, part) => n + part.text.length, 0);

function TypedHeadline() {
    const [count, setCount] = useState(prefersReducedMotion() ? HEADLINE_LENGTH : 0);
    useEffect(() => {
        if (count >= HEADLINE_LENGTH) return undefined;
        const delay = count === 0 ? 500 : 85;
        const t = setTimeout(() => setCount(c => c + 1), delay);
        return () => clearTimeout(t);
    }, [count]);

    let remaining = count;
    const typed = HEADLINE.map((part, i) => {
        const shown = part.text.slice(0, Math.max(0, remaining));
        remaining -= part.text.length;
        return (
            <span key={i} className={part.accent ? "pf-accent" : undefined}>
                {shown}
            </span>
        );
    });

    return (
        <h1 className="pf-hero-name" aria-label="hi, it's Stavriana.">
            <span className="pf-typed-ghost" aria-hidden="true">
                {HEADLINE.map((part, i) => (
                    <span key={i}>{part.text}</span>
                ))}
            </span>
            <span className="pf-typed" aria-hidden="true">
                {typed}
                <span className={`pf-caret ${count >= HEADLINE_LENGTH ? "is-done" : ""}`}></span>
            </span>
        </h1>
    );
}

// Section heading styled like a notebook cell: In [n]: name
function CellHeader({ index, name, title }) {
    return (
        <div className="pf-cell-header">
            <span className="pf-cell-prompt">
                In&nbsp;[{index}]:
            </span>
            <span className="pf-cell-name">{name}</span>
            <h2 className="pf-cell-title">{title}</h2>
        </div>
    );
}

function TopBar() {
    const [active, setActive] = useState("");
    useEffect(() => {
        const nodes = SECTIONS.map(s => document.getElementById(s.id)).filter(Boolean);
        if (!("IntersectionObserver" in window)) return undefined;
        const observer = new IntersectionObserver(
            entries => {
                entries.forEach(e => {
                    if (e.isIntersecting) setActive(e.target.id);
                });
            },
            { rootMargin: "-45% 0px -50% 0px" }
        );
        nodes.forEach(n => observer.observe(n));
        return () => observer.disconnect();
    }, []);

    return (
        <header className="pf-topbar">
            <a href="#top" className="pf-logo">
                <span className="pf-logo-mark">sk</span>
                <span className="pf-logo-text">stavriana.kraniti</span>
            </a>
            <nav className="pf-nav" aria-label="Sections">
                {SECTIONS.map(s => (
                    <a key={s.id} href={`#${s.id}`} className={active === s.id ? "is-active" : ""}>
                        {s.label}
                    </a>
                ))}
            </nav>
        </header>
    );
}

function Hero() {
    const [statsRef, statsIn] = useInView(0.3);
    return (
        <section id="top" className="pf-hero">
            <div className="pf-hero-grid">
                <div className="pf-hero-copy">
                    <div className="pf-status">
                        <span className="pf-dot" aria-hidden="true"></span>
                        Based in {profile.location}
                    </div>
                    <TypedHeadline />
                    <p className="pf-hero-role">{profile.role}</p>
                    <div className="pf-focus">
                        {profile.focus.map(f => (
                            <span key={f} className="pf-focus-chip">
                                {f}
                            </span>
                        ))}
                    </div>
                    <p className="pf-hero-summary">
                        {profile.summary.map((part, i) =>
                            typeof part === "string" ? (
                                part
                            ) : (
                                <a key={i} href={part.href} target="_blank" rel="noopener noreferrer">
                                    {part.text}
                                </a>
                            )
                        )}
                    </p>
                    <div className="pf-actions">
                        <a className="pf-btn pf-btn-primary" href={`mailto:${profile.email}`}>
                            <EmailRoundedIcon fontSize="small" /> Get in touch
                        </a>
                        <a className="pf-btn" href={profile.github} target="_blank" rel="noopener noreferrer">
                            <GitHubIcon fontSize="small" /> GitHub
                        </a>
                        <a className="pf-btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                            <LinkedInIcon fontSize="small" /> LinkedIn
                        </a>
                    </div>
                </div>

                <div className="pf-hero-visual">
                    <div className="pf-photo-frame">
                        <img src={profile.photo} alt={profile.name} />
                    </div>
                </div>
            </div>

            <div className="pf-stats" ref={statsRef}>
                {stats.map((s, i) => (
                    <div className="pf-stat" key={s.label} style={{ transitionDelay: `${i * 80}ms` }}>
                        <div className="pf-stat-value">
                            <CountUp value={s.value} decimals={s.decimals} start={statsIn} />
                            <span className="pf-stat-suffix">{s.suffix}</span>
                        </div>
                        <div className="pf-stat-label">{s.label}</div>
                        <div className="pf-stat-note">{s.note}</div>
                    </div>
                ))}
            </div>
        </section>
    );
}

function Experience() {
    return (
        <section id="experience" className="pf-section">
            <CellHeader index={1} name="experience" title="Where I've worked" />
            <ol className="pf-timeline">
                {experience.map((job, i) => (
                    <Reveal as="li" key={job.company + job.title} delay={i * 60} className="pf-job">
                        <div className={`pf-job-marker ${job.current ? "is-current" : ""}`} aria-hidden="true"></div>
                        <div className="pf-job-head">
                            <div>
                                <h3 className="pf-job-title">
                                    {job.title} <span className="pf-at">@</span>{" "}
                                    {job.link ? (
                                        <a className="pf-job-company" href={job.link} target="_blank" rel="noopener noreferrer">
                                            {job.company}
                                        </a>
                                    ) : (
                                        <span className="pf-job-company">{job.company}</span>
                                    )}
                                </h3>
                                <div className="pf-job-meta">
                                    <span>{job.period}</span>
                                    <span>{job.location}</span>
                                    {job.current && <span className="pf-now">now</span>}
                                </div>
                            </div>
                            <div className="pf-tags">
                                {job.tags.map(t => (
                                    <span key={t} className="pf-tag">
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <ul className="pf-job-points">
                            {job.points.map((p, j) => (
                                <li key={j}>{p}</li>
                            ))}
                        </ul>
                    </Reveal>
                ))}
            </ol>
        </section>
    );
}

function Publications() {
    return (
        <section id="publications" className="pf-section">
            <CellHeader index={2} name="publications" title="Research" />
            {publications.map(pub => (
                <Reveal key={pub.title} className="pf-paper">
                    <div className="pf-paper-badge">
                        <span className="pf-paper-venue">{pub.venueShort}</span>
                        <span className="pf-paper-publisher">{pub.publisher}</span>
                        <span className="pf-paper-date">{pub.date}</span>
                    </div>
                    <div className="pf-paper-body">
                        <h3 className="pf-paper-title">{pub.title}</h3>
                        <p className="pf-paper-authors">
                            {pub.authors.map((a, i) => (
                                <span key={a}>
                                    {a === profile.name ? <strong>{a}</strong> : a}
                                    {i < pub.authors.length - 1 && ", "}
                                </span>
                            ))}
                        </p>
                        <p className="pf-paper-venue-full">{pub.venue}</p>
                        <div className="pf-paper-links">
                            {pub.links.map(l => (
                                <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="pf-btn pf-btn-small">
                                    {l.label} <ArrowOutwardRoundedIcon style={{ fontSize: 15 }} />
                                </a>
                            ))}
                        </div>
                    </div>
                </Reveal>
            ))}
        </section>
    );
}

function GradeMeter({ grade }) {
    const [ref, inView] = useInView(0.4);
    const pct = (grade.value / grade.max) * 100;
    return (
        <div className="pf-grade" ref={ref}>
            <div className="pf-grade-head">
                <span>{grade.label}</span>
                <span className="pf-grade-value">
                    <CountUp value={grade.value} decimals={grade.value % 1 ? 1 : 0} start={inView} />
                    <small>/{grade.max}</small>
                </span>
            </div>
            <div className="pf-grade-track" role="img" aria-label={`${grade.label}: ${grade.value} out of ${grade.max}`}>
                <div className="pf-grade-fill" style={{ width: inView ? `${pct}%` : 0 }}></div>
            </div>
        </div>
    );
}

function Education() {
    return (
        <section id="education" className="pf-section">
            <CellHeader index={3} name="education" title="Education" />
            <div className="pf-edu-grid">
                {education.map((edu, i) => (
                    <Reveal key={edu.degree} delay={i * 80} className="pf-card pf-edu">
                        <div className="pf-edu-head">
                            <img src={edu.logo} alt="" className="pf-edu-logo" />
                            <div>
                                <h3>{edu.degree}</h3>
                                <a href={edu.link} target="_blank" rel="noopener noreferrer" className="pf-edu-inst">
                                    {edu.institution}
                                </a>
                                <div className="pf-muted">{edu.period}</div>
                            </div>
                        </div>
                        <GradeMeter grade={edu.grade} />
                        <ul className="pf-edu-details">
                            {edu.details.map(d => (
                                <li key={d}>{d}</li>
                            ))}
                        </ul>
                    </Reveal>
                ))}
            </div>
        </section>
    );
}

function Skills() {
    return (
        <section id="skills" className="pf-section">
            <CellHeader index={4} name="skills" title="Toolbox" />
            <div className="pf-skills">
                {skills.map((g, i) => (
                    <Reveal key={g.group} delay={i * 60} className="pf-skill-group">
                        <div className="pf-skill-name">{g.group}</div>
                        <div className="pf-skill-items">
                            {g.items.map(s => (
                                <span key={s} className="pf-chip">
                                    {s}
                                </span>
                            ))}
                        </div>
                    </Reveal>
                ))}
            </div>
        </section>
    );
}

function Projects() {
    return (
        <section id="projects" className="pf-section">
            <CellHeader index={5} name="projects" title="Side projects" />
            <div className="pf-project-grid">
                {projects.map((p, i) => (
                    <Reveal key={p.title} delay={(i % 3) * 60}>
                        <a className="pf-card pf-project" href={p.link} target="_blank" rel="noopener noreferrer">
                            <div className="pf-project-top">
                                <GitHubIcon style={{ fontSize: 20 }} />
                                <ArrowOutwardRoundedIcon className="pf-project-arrow" style={{ fontSize: 18 }} />
                            </div>
                            <h3>{p.title}</h3>
                            <p>{p.desc}</p>
                            <div className="pf-project-tech">
                                {p.tech.map(t => (
                                    <span key={t}>{t}</span>
                                ))}
                            </div>
                        </a>
                    </Reveal>
                ))}
            </div>
        </section>
    );
}

function Footer() {
    return (
        <footer className="pf-footer">
            <Reveal className="pf-cta">
                <div className="pf-cell-prompt">Out&nbsp;[6]:</div>
                <h2>Let's talk.</h2>
                <a className="pf-btn pf-btn-primary" href={`mailto:${profile.email}`}>
                    <EmailRoundedIcon fontSize="small" /> {profile.email}
                </a>
            </Reveal>
            <div className="pf-footer-bottom">
                <span>© {new Date().getFullYear()} {profile.name}</span>
                <span className="pf-footer-links">
                    <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                        <GitHubIcon fontSize="small" />
                    </a>
                    <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                        <LinkedInIcon fontSize="small" />
                    </a>
                </span>
            </div>
        </footer>
    );
}

export default function Portfolio() {
    return (
        <div className="pf">
            <div className="pf-bg" aria-hidden="true"></div>
            <TopBar />
            <main className="pf-main">
                <Hero />
                <Experience />
                <Publications />
                <Education />
                <Skills />
                <Projects />
            </main>
            <Footer />
        </div>
    );
}
