import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

const storyScenes = [
  {
    id: "hero",
    bg: "#001219",
    nextBg: "#005f73",
    glow: "rgba(10, 147, 150, 0.28)",
  },
  {
    id: "story",
    bg: "#005f73",
    nextBg: "#0a9396",
    glow: "rgba(148, 210, 189, 0.24)",
  },
  {
    id: "skills",
    bg: "#0a9396",
    nextBg: "#94d2bd",
    glow: "rgba(233, 216, 166, 0.16)",
  },
  {
    id: "projects",
    bg: "#94d2bd",
    nextBg: "#e9d8a6",
    glow: "rgba(0, 18, 25, 0.10)",
  },
  {
    id: "experience",
    bg: "#e9d8a6",
    nextBg: "#ee9b00",
    glow: "rgba(202, 103, 2, 0.14)",
  },
  {
    id: "resume",
    bg: "#ee9b00",
    nextBg: "#ca6702",
    glow: "rgba(187, 62, 3, 0.18)",
  },
  {
    id: "testimonials",
    bg: "#ca6702",
    nextBg: "#bb3e03",
    glow: "rgba(174, 32, 18, 0.18)",
  },
  {
    id: "contact",
    bg: "#bb3e03",
    nextBg: "#9b2226",
    glow: "rgba(155, 34, 38, 0.18)",
  },
] as const;

const skills = {
  languages: ["JavaScript", "TypeScript", "Python", "Java"],
  frameworks: ["React", "Node.js", "Angular", "Spring Boot"],
  tools: ["Git", "Vite", "Figma", "Docker"],
  databases: ["PostgreSQL", "MongoDB", "Supabase"],
};

const projects = [
  {
    title: "StudiBuddi",
    problem: "Students need a more motivating way to manage study life, tasks, and notes.",
    stack: ["React", "Spring Boot", "PostgreSQL"],
    role: "Product design, frontend development, full-stack implementation",
    image: "Import StudiBuddi screenshot here",
    demo: "Live demo",
    github: "GitHub repo",
  },
  {
    title: "Client Website Platform",
    problem: "Small businesses need websites that build trust and turn visits into bookings or leads.",
    stack: ["React", "Responsive UI", "Booking flow"],
    role: "Design, frontend build, content structure, launch",
    image: "Import freelance/client website screenshot here",
    demo: "Live demo",
    github: "Case study / code",
  },
  {
    title: "Dashboard Interface",
    problem: "Complex workflows are hard to use when interfaces feel crowded or unclear.",
    stack: ["React", "Angular", "API integration"],
    role: "Frontend systems, components, debugging, UI refinement",
    image: "Import dashboard or UI image here",
    demo: "Product view",
    github: "Code samples",
  },
  {
    title: "Product Concept Area",
    problem: "Good ideas often fail because they never become a coherent product experience.",
    stack: ["UX thinking", "Frontend", "Backend planning"],
    role: "Product thinking, concept shaping, feature planning",
    image: "Import concept / mockup image here",
    demo: "Prototype",
    github: "Process notes",
  },
];

const experience = [
  {
    title: "Software Developer Intern",
    period: "Current",
    points: [
      "Worked with Java and Angular in real development environments",
      "Built and refined frontend experiences with attention to usability",
      "Supported debugging, troubleshooting, and structured testing",
    ],
  },
  {
    title: "Freelance Web Projects",
    period: "Ongoing",
    points: [
      "Designed and developed custom websites for real client needs",
      "Implemented booking systems, hosting, and deployment flows",
      "Balanced visual quality with practical business goals",
    ],
  },
  {
    title: "Personal Product Building",
    period: "Ongoing",
    points: [
      "Created independent products to practice end-to-end thinking",
      "Focused on products that feel useful, polished, and memorable",
      "Learned by shipping, revising, and improving the details",
    ],
  },
];

const testimonials = [
  {
    name: "Name One",
    role: "Role / Company",
    quote:
      "Lea brings both technical skill and a strong sense of design. She cares about details and always thinks about the user experience.",
  },
  {
    name: "Name Two",
    role: "Role / Company",
    quote:
      "Working with Lea was easy because she communicates clearly, builds thoughtfully, and genuinely wants the final result to feel right.",
  },
  {
    name: "Name Three",
    role: "Role / Company",
    quote:
      "She combines reliability, curiosity, and product instinct in a way that stands out — especially at this stage of her career.",
  },
];

function TypewriterText({ text = "Lea Schürch", speed = 90 }: { text?: string; speed?: number }) {
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayText(text.substring(0, index + 1));
      index += 1;
      if (index === text.length) clearInterval(interval);
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);

  return <span>{displayText}</span>;
}

function AirplaneIcon() {
  return (
    <svg viewBox="0 0 64 64" className="plane-svg" aria-hidden="true" fill="none">
      <path
        d="M55 13.5L33.7 27.2L25.8 16.4C25 15.3 23.7 14.7 22.3 14.8L17.4 15.2C16 15.4 15.3 17 16.2 18.1L22.1 26L13.1 31.8L8.5 30.2C7.4 29.8 6.2 30.3 5.8 31.4L5.2 33C4.8 34.1 5.3 35.3 6.4 35.7L11 37.4L20 31.6L18.7 41.3C18.5 42.7 19.6 43.9 21.1 43.8L26 43.4C27.4 43.3 28.6 42.5 29.2 41.3L35.3 29.3L56.6 15.6C58 14.7 56.5 12.5 55 13.5Z"
        className="plane-path"
      />
    </svg>
  );
}

export default function ProductDevelopmentPortfolio() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const planeRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);

  useLayoutEffect(() => {
    if (!rootRef.current || !planeRef.current || !pathRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(planeRef.current, {
        ease: "none",
        motionPath: {
          path: pathRef.current,
          align: pathRef.current,
          alignOrigin: [0.5, 0.5],
          autoRotate: true,
        },
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.1,
        },
      });

      gsap.utils.toArray<HTMLElement>(".fade-up").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 44, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 82%",
            },
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="portfolio-root">
      <style>{`
        :root {
          --c0: #001219;
          --c1: #005f73;
          --c2: #0a9396;
          --c3: #94d2bd;
          --c4: #e9d8a6;
          --c5: #ee9b00;
          --c6: #ca6702;
          --c7: #bb3e03;
          --c8: #ae2012;
          --c9: #9b2226;
        }

        * { box-sizing: border-box; }
        html, body, #root {
          margin: 0;
          width: 100%;
          min-height: 100%;
          background: var(--c0);
        }
        body {
          overflow-x: hidden;
          font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }
        a { color: inherit; text-decoration: none; }

        .portfolio-root {
          position: relative;
          min-height: 100vh;
          background: var(--c0);
        }

        .route-layer {
          position: fixed;
          inset: 0;
          z-index: 8;
          pointer-events: none;
        }
        .route-svg { width: 100%; height: 100%; }
        .route-path-glow {
          fill: none;
          stroke: rgba(255, 249, 238, 0.1);
          stroke-width: 16;
          stroke-linecap: round;
        }
        .route-path {
          fill: none;
          stroke: rgba(255, 249, 238, 0.42);
          stroke-width: 2.5;
          stroke-dasharray: 8 16;
          stroke-linecap: round;
        }
        .plane-anchor {
          position: fixed;
          top: 0;
          left: 0;
          width: 92px;
          height: 92px;
          z-index: 10;
          transform: translate(-50%, -50%);
          pointer-events: none;
        }
        .plane-shell {
          width: 92px;
          height: 92px;
          display: grid;
          place-items: center;
          border-radius: 999px;
          background: linear-gradient(180deg, rgba(255, 249, 238, 0.2), rgba(0, 18, 25, 0.14));
          border: 1px solid rgba(255, 249, 238, 0.24);
          box-shadow: 0 24px 50px rgba(0, 0, 0, 0.18), 0 0 28px rgba(255, 249, 238, 0.08);
          backdrop-filter: blur(16px);
        }
        .plane-svg { width: 46px; height: 46px; }
        .plane-path { fill: rgba(255, 249, 238, 0.98); }

        .scene {
          position: relative;
          min-height: 100vh;
          display: grid;
          align-items: center;
          overflow: hidden;
        }
        .scene-fill {
          position: absolute;
          inset: 0;
          z-index: 0;
          background: var(--bg);
        }
        .scene-fill::after {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          bottom: -1px;
          height: 26vh;
          background: linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, var(--next-bg) 100%);
        }
        .scene-glow {
          position: absolute;
          left: -8%;
          bottom: 10%;
          width: min(42vw, 520px);
          aspect-ratio: 1;
          border-radius: 50%;
          background: radial-gradient(circle, var(--glow) 0%, rgba(255, 255, 255, 0) 70%);
          filter: blur(16px);
          opacity: 0.9;
          z-index: 1;
        }
        .scene-glow.right {
          left: auto;
          right: -8%;
          top: 10%;
          bottom: auto;
        }
        .content {
          position: relative;
          z-index: 3;
          width: min(1320px, 100%);
          margin: 0 auto;
          padding: 8vh 6vw;
        }

        .grid-2,
        .projects-header,
        .resume-grid,
        .contact-grid {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: 5vw;
          align-items: center;
        }

        .kicker {
          margin: 0 0 1rem;
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 0.18em;
          color: rgba(255, 249, 238, 0.74);
        }
        .headline {
          margin: 0;
          font-size: clamp(3rem, 8vw, 7.8rem);
          line-height: 0.9;
          letter-spacing: -0.06em;
          white-space: pre-line;
          max-width: 9ch;
          color: rgba(255, 249, 238, 0.98);
        }
        .name-highlight {
          color: var(--c5);
          display: inline-block;
        }
        .section-title {
          margin: 0;
          font-size: clamp(2.2rem, 4vw, 4.1rem);
          line-height: 0.96;
          letter-spacing: -0.04em;
          color: rgba(255, 249, 238, 0.98);
        }
        .copy {
          font-size: clamp(1.05rem, 1.35vw, 1.24rem);
          line-height: 1.75;
          color: rgba(255, 249, 238, 0.88);
          max-width: 42rem;
        }

        .button-row,
        .chip-row,
        .link-row {
          display: flex;
          gap: 0.8rem;
          flex-wrap: wrap;
          margin-top: 1.4rem;
        }
        .button,
        .chip,
        .link-row a {
          padding: 0.95rem 1.1rem;
          border-radius: 999px;
          border: 1px solid rgba(255, 249, 238, 0.18);
          background: rgba(255, 249, 238, 0.08);
          color: rgba(255, 249, 238, 0.96);
          backdrop-filter: blur(10px);
        }

        .card,
        .project-card,
        .testimonial-card {
          padding: 1.5rem;
          border-radius: 30px;
          background: rgba(255, 249, 238, 0.12);
          border: 1px solid rgba(255, 249, 238, 0.18);
          backdrop-filter: blur(16px);
          box-shadow: 0 24px 50px rgba(0, 0, 0, 0.14);
        }

        .portrait-placeholder,
        .image-placeholder,
        .resume-preview {
          min-height: 280px;
          border-radius: 24px;
          display: grid;
          place-items: center;
          text-align: center;
          padding: 1.4rem;
          border: 1px dashed rgba(255, 249, 238, 0.28);
          background: linear-gradient(180deg, rgba(255, 249, 238, 0.08), rgba(0, 18, 25, 0.06));
          color: rgba(255, 249, 238, 0.88);
          line-height: 1.65;
        }

        .stack-grid,
        .experience-grid,
        .testimonial-grid,
        .projects-grid {
          margin-top: 2.4rem;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.2rem;
        }
        .projects-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .project-meta,
        .muted {
          font-size: 0.84rem;
          text-transform: uppercase;
          letter-spacing: 0.16em;
          color: rgba(255, 249, 238, 0.72);
        }
        .project-card h3,
        .testimonial-card h3,
        .card h3 {
          margin: 0.85rem 0 0.5rem;
          font-size: 1.45rem;
          color: rgba(255, 249, 238, 0.98);
        }
        .list {
          margin: 0;
          padding-left: 1.1rem;
          color: rgba(255, 249, 238, 0.88);
          line-height: 1.68;
        }
        .testimonial-quote {
          font-size: 1.05rem;
          line-height: 1.8;
          color: rgba(255, 249, 238, 0.9);
        }

        .light-theme .kicker,
        .light-theme .copy,
        .light-theme .muted,
        .light-theme .project-meta,
        .light-theme .list,
        .light-theme .testimonial-quote {
          color: rgba(0, 18, 25, 0.82);
        }
        .light-theme .headline,
        .light-theme .section-title,
        .light-theme .project-card h3,
        .light-theme .testimonial-card h3,
        .light-theme .card h3 {
          color: rgba(0, 18, 25, 0.98);
        }
        .light-theme .button,
        .light-theme .chip,
        .light-theme .link-row a {
          color: rgba(0, 18, 25, 0.96);
          border-color: rgba(0, 18, 25, 0.14);
          background: rgba(255, 249, 238, 0.34);
        }
        .light-theme .card,
        .light-theme .project-card,
        .light-theme .testimonial-card {
          background: rgba(255, 249, 238, 0.52);
          border-color: rgba(0, 18, 25, 0.12);
        }
        .light-theme .portrait-placeholder,
        .light-theme .image-placeholder,
        .light-theme .resume-preview {
          color: rgba(0, 18, 25, 0.78);
          border-color: rgba(0, 18, 25, 0.16);
          background: linear-gradient(180deg, rgba(255, 249, 238, 0.68), rgba(255, 249, 238, 0.34));
        }

        @media (max-width: 1080px) {
          .grid-2,
          .projects-header,
          .resume-grid,
          .contact-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 860px) {
          .stack-grid,
          .experience-grid,
          .testimonial-grid,
          .projects-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 720px) {
          .route-layer,
          .plane-anchor { display: none; }
          .content { padding: 6rem 1.25rem 4rem; }
          .headline { font-size: clamp(2.7rem, 13vw, 4.6rem); }
        }
      `}</style>

      <div className="route-layer" aria-hidden="true">
        <svg className="route-svg" viewBox="0 0 1440 720" preserveAspectRatio="none">
          <path className="route-path-glow" d="M180 120 C 360 40, 570 110, 690 210 S 860 360, 1130 270 S 1320 250, 1210 420 S 820 620, 520 520 S 270 460, 360 700" />
          <path ref={pathRef} className="route-path" d="M180 120 C 360 40, 570 110, 690 210 S 860 360, 1130 270 S 1320 250, 1210 420 S 820 620, 520 520 S 270 460, 360 700" />
        </svg>
      </div>

      <div ref={planeRef} className="plane-anchor">
        <div className="plane-shell">
          <AirplaneIcon />
        </div>
      </div>

      {storyScenes.map((scene, index) => {
        const lightTheme = scene.id === "projects" || scene.id === "experience" || scene.id === "resume";
        return (
          <section
            key={scene.id}
            className={`scene ${lightTheme ? "light-theme" : ""}`}
            style={{ ["--bg" as string]: scene.bg, ["--next-bg" as string]: scene.nextBg, ["--glow" as string]: scene.glow } as React.CSSProperties}
          >
            <div className="scene-fill" />
            <div className={`scene-glow ${index % 2 ? "right" : ""}`} />
            <div className="content">
              {scene.id === "hero" && (
                <div className="grid-2">
                  <div className="fade-up">
                    <p className="kicker">My Portfolio by</p>
                    <h1 className="headline">
                      <span className="name-highlight"><TypewriterText text="Lea Schürch" /></span>
                    </h1>
                    <p className="copy">
                      I’m an Australian in Switzerland, building digital products with a love for thoughtful interfaces, product development, and experiences that feel beautiful to use.
                    </p>
                    <div className="chip-row">
                      <span className="chip">Traveling</span>
                      <span className="chip">Photography</span>
                      <span className="chip">Product Development</span>
                      <span className="chip">Full-Stack</span>
                    </div>
                    <div className="button-row">
                      <a className="button" href="mailto:Lea.schuerch@gmail.com">Contact me</a>
                      <a className="button" href="https://github.com/Leas-Lab" target="_blank" rel="noreferrer">GitHub</a>
                    </div>
                  </div>
                  <motion.div className="card fade-up" whileHover={{ y: -8, rotate: -1 }} transition={{ type: "spring", stiffness: 180, damping: 18 }}>
                    <div className="portrait-placeholder">Import your portrait image here\n\nUse a confident portrait that feels warm, human, and editorial.</div>
                  </motion.div>
                </div>
              )}

              {scene.id === "story" && (
                <div className="grid-2">
                  <div className="fade-up">
                    <p className="kicker">About me</p>
                    <h2 className="section-title">Short, human, and clear.</h2>
                    <p className="copy">
                      I’m a full-stack developer focused on building fast, user-friendly web apps and digital products that feel clean, useful, and memorable. I enjoy working across frontend experience, backend logic, and product thinking — especially when the final result feels polished and alive.
                    </p>
                  </div>
                  <div className="card fade-up">
                    <h3>What I enjoy building</h3>
                    <ul className="list">
                      <li>Products with clear UX and thoughtful interaction</li>
                      <li>Interfaces that make complexity feel simple</li>
                      <li>Digital experiences people actually want to return to</li>
                    </ul>
                  </div>
                </div>
              )}

              {scene.id === "skills" && (
                <div>
                  <div className="fade-up">
                    <p className="kicker">Skills & Tech Stack</p>
                    <h2 className="section-title">Grouped, clear, and useful.</h2>
                    <p className="copy">The tools I’m most comfortable using right now, organized the way real product teams think about them.</p>
                  </div>
                  <div className="stack-grid">
                    <div className="card fade-up"><p className="muted">Languages</p><h3>{skills.languages.join(", ")}</h3></div>
                    <div className="card fade-up"><p className="muted">Frameworks</p><h3>{skills.frameworks.join(", ")}</h3></div>
                    <div className="card fade-up"><p className="muted">Tools</p><h3>{skills.tools.join(", ")}</h3></div>
                    <div className="card fade-up"><p className="muted">Databases</p><h3>{skills.databases.join(", ")}</h3></div>
                  </div>
                </div>
              )}

              {scene.id === "projects" && (
                <div>
                  <div className="projects-header fade-up">
                    <div>
                      <p className="kicker">Projects</p>
                      <h2 className="section-title">Projects</h2>
                    </div>
                    <p className="copy">Real product areas, image-led cards, and room for live demos, GitHub links, and polished screenshots.</p>
                  </div>
                  <div className="projects-grid">
                    {projects.map((project) => (
                      <motion.article key={project.title} className="project-card fade-up" whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 180, damping: 18 }}>
                        <div className="project-meta">Project Area</div>
                        <div className="image-placeholder">{project.image}</div>
                        <h3>{project.title}</h3>
                        <p className="copy">{project.problem}</p>
                        <p className="muted">Stack</p>
                        <p className="copy">{project.stack.join(" • ")}</p>
                        <p className="muted">My role</p>
                        <p className="copy">{project.role}</p>
                        <div className="link-row">
                          <a href="#">{project.demo}</a>
                          <a href="#">{project.github}</a>
                        </div>
                      </motion.article>
                    ))}
                  </div>
                </div>
              )}

              {scene.id === "experience" && (
                <div>
                  <div className="fade-up">
                    <p className="kicker">Experience</p>
                    <h2 className="section-title">Even small experience counts when it’s real.</h2>
                    <p className="copy">Jobs, freelance work, and product building — focused on what I built and the value it created.</p>
                  </div>
                  <div className="experience-grid">
                    {experience.map((item) => (
                      <div key={item.title} className="card fade-up">
                        <p className="muted">{item.period}</p>
                        <h3>{item.title}</h3>
                        <ul className="list">
                          {item.points.map((point) => <li key={point}>{point}</li>)}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {scene.id === "resume" && (
                <div className="resume-grid">
                  <div className="fade-up">
                    <p className="kicker">Resume</p>
                    <h2 className="section-title">Easy to access, easy to download.</h2>
                    <p className="copy">Add a clean downloadable PDF, keep it updated, and make it easy for recruiters or collaborators to see your experience quickly.</p>
                    <div className="button-row">
                      <a className="button" href="#">Download Resume PDF</a>
                    </div>
                    <div className="card" style={{ marginTop: '1.2rem' }}>
                      <h3>Optional extras that help you stand out</h3>
                      <ul className="list">
                        <li>Blog or article links</li>
                        <li>Case studies for projects</li>
                        <li>Design process notes</li>
                        <li>Before / after product improvements</li>
                      </ul>
                    </div>
                  </div>
                  <div className="fade-up">
                    <div className="resume-preview">Import a resume preview image or styled PDF mockup here</div>
                  </div>
                </div>
              )}

              {scene.id === "testimonials" && (
                <div>
                  <div className="fade-up">
                    <p className="kicker">Testimonials</p>
                    <h2 className="section-title">What people say about working with me.</h2>
                    <p className="copy">Three placeholders ready to swap with real quotes later.</p>
                  </div>
                  <div className="testimonial-grid">
                    {testimonials.map((item) => (
                      <div key={item.name} className="testimonial-card fade-up">
                        <p className="testimonial-quote">“{item.quote}”</p>
                        <h3>{item.name}</h3>
                        <p className="muted">{item.role}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {scene.id === "contact" && (
                <div className="contact-grid">
                  <div className="fade-up">
                    <p className="kicker">Contact</p>
                    <h2 className="headline">Let’s build something people remember.</h2>
                    <p className="copy">Email, GitHub, LinkedIn, and other links should be easy to find fast. This should feel like the natural final step of the journey.</p>
                    <div className="button-row">
                      <a className="button" href="mailto:Lea.schuerch@gmail.com">Email</a>
                      <a className="button" href="#">LinkedIn</a>
                    </div>
                  </div>
                  <div className="card fade-up">
                    <h3>Quick links</h3>
                    <div className="link-row">
                      <a href="https://github.com/Leas-Lab" target="_blank" rel="noreferrer">GitHub</a>
                      <a href="mailto:Lea.schuerch@gmail.com">Email</a>
                      <a href="#">LinkedIn</a>
                      <a href="#">Resume</a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
