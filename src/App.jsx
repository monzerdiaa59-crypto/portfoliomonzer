import "./App.css";

// 1) البيانات: لو عايز تضيف مشروع أو شهادة، عدّل هنا بس
const skills = ["React", "JavaScript", "HTML", "CSS", "C++"];

const certificates = [
  {
    title: "Front-End React Training Program",
    meta: "Tricks Land · 48 training hours",
    type: "Certificate of Completion",
  },
  {
    title: "Second place, Software Leaders",
    meta: "Afro-Asian Forum for Innovation & Technology (AAFFIAT), Aswan 2026",
    type: "Certificate of Achievement",
  },
  {
    title: "Afro-Asian Forum, Aswan 2026",
    meta: "Ministry of Communications and Information Technology · NTI",
    type: "Certificate of Participation",
  },
  {
    title: "Software Leaders 2026",
    meta: "Ministry of Communications and Information Technology · NTI",
    type: "Certificate of Participation",
  },
];

const projects = [
  {
    name: "Trendfiy",
    description: "A live website built with React and deployed on Vercel.",
    link: "https://trendfiy-git-main-monzerdiaa59-4710.vercel.app/",
  },
  {
    name: "Sakni",
    description:
      "A team project with A3M, the team that won second place in Software Leaders.",
    link: "https://sakani-ochre.vercel.app/",
  },
];

// 2) الكومبوننتس: كل جزء في الصفحة بقى مكوّن صغير
function Header() {
  return (
    <header className="nav">
      <b>Monzer Diaa</b>
      <nav>
        <a href="#skills">Skills</a>
        <a href="#certificates">Certificates</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <div className="hero">
      <div>
        <h1>I build websites with React.</h1>
        <p>
          I’m Monzer, a self-taught front-end developer from Egypt. I write C++,
          HTML, CSS, JavaScript and React, and I compete in coding challenges.
        </p>
        <a className="btn" href="#projects">See my projects</a>
        <a className="btn alt" href="#certificates">My certificates</a>
      </div>
      <pre className="code">{`const monzer = {
  role: "Front-end developer",
  country: "Egypt",
  knows: ${JSON.stringify(skills)},
  certificates: ${certificates.length},
  motto: "Keep Coding... Keep Growing!"
};`}</pre>
    </div>
  );
}

function Section({ id, title, lead, children }) {
  return (
    <section id={id}>
      <h2>{title}</h2>
      <p className="lead">{lead}</p>
      {children}
    </section>
  );
}

function Skills() {
  return (
    <Section
      id="skills"
      title="Skills"
      lead="I started with React and then went back to learn CSS properly, so I know how both sides work."
    >
      <ul className="skills">
        {skills.map((s, i) => (
          <li key={s} className={i < 2 ? "main" : ""}>{s}</li>
        ))}
      </ul>
    </Section>
  );
}

function Certificates() {
  return (
    <Section
      id="certificates"
      title="Certificates"
      lead="Four certificates from training and competitions."
    >
      <div className="grid">
        {certificates.map((c) => (
          <article className="card cert" key={c.title}>
            <h3>{c.title}</h3>
            <p className="meta">{c.meta}</p>
            <span className="tag">{c.type}</span>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Projects() {
  return (
    <Section id="projects" title="Projects" lead="Two live websites I built.">
      <div className="grid">
        {projects.map((p) => (
          <article className="card" key={p.name}>
            <h3>{p.name}</h3>
            <p className="meta">{p.description}</p>
            <a className="tag" href={p.link} target="_blank" rel="noopener noreferrer">
              Open live site
            </a>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer id="contact">
      <h2>Contact</h2>
      <p>
        Email: <a href="mailto:monzerdiaa59@gmail.com">monzerdiaa59@gmail.com</a>
      </p>
      <p>
        Find me on TikTok:{" "}
        <a href="https://www.tiktok.com/@_monzer3" target="_blank" rel="noopener noreferrer">
          @_monzer3
        </a>
      </p>
    </footer>
  );
}

// 3) الصفحة نفسها: بنجمع المكونات
export default function App() {
  return (
    <div className="wrap">
      <Header />
      <main>
        <Hero />
        <Skills />
        <Certificates />
        <Projects />
      </main>
      <Footer />
    </div>
  );
}
