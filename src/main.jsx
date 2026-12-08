import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, MapPin,
  Menu, X, Download, Code2, Cloud, ShieldCheck, Terminal, GraduationCap,
  Award, BriefcaseBusiness, FolderGit2, ExternalLink
} from "lucide-react";
import "./styles.css";

const projects = [
  {
    number: "01",
    title: "Food Ordering App",
    type: "CLOUD DEPLOYMENT · CAPSTONE",
    description: "A full-stack food ordering application deployed on AWS EC2, with a custom VPC, GitHub Actions CI and CloudWatch monitoring. Includes password hashing, SSH key-based access and HTTPS.",
    stack: ["Flask", "SQLite", "AWS", "GitHub Actions", "CloudWatch"],
    icon: <Cloud size={22} />
  },
  {
    number: "02",
    title: "Movie Management System",
    type: "JAVA · DESKTOP APPLICATION",
    description: "An object-oriented desktop application with create, read, update and delete operations, plus a recommendation feature based on top-rated movies.",
    stack: ["Java", "Java Swing", "MySQL", "JDBC"],
    icon: <Code2 size={22} />
  },
  {
    number: "03",
    title: "Building Crack Detection",
    type: "DIGITAL IMAGE PROCESSING",
    description: "An image-processing pipeline that denoises concrete images, compares filters using MSE, PSNR and SSIM, and detects cracks with Otsu thresholding and morphological operations.",
    stack: ["Image Processing", "Python", "OpenCV"],
    icon: <ShieldCheck size={22} />
  },
  {
    number: "04",
    title: "Resume Skill Matching System",
    type: "NLP · STREAMLIT",
    description: "A tool that extracts skills from resume PDFs and compares them with a job description, displaying a match score along with matched and missing skills.",
    stack: ["NLP", "TF-IDF", "Cosine Similarity", "Streamlit"],
    icon: <FolderGit2 size={22} />
  }
];

const skillGroups = [
  { icon: <Code2 />, title: "Programming", items: ["Java", "Python", "C++", "SQL"] },
  { icon: <Cloud />, title: "Cloud & DevOps", items: ["AWS", "Microsoft Azure", "Git", "GitHub Actions", "CI/CD", "Ansible"] },
  { icon: <Terminal />, title: "Tools & Systems", items: ["Flask", "SQLite", "Linux Administration"] },
  { icon: <ShieldCheck />, title: "Security", items: ["Network Monitoring", "Security Hardening", "Vulnerability Assessment"] }
];

const certifications = [
  ["Introduction to RPA with UiPath", "Simplilearn"],
  ["Artificial Intelligence Beginners Guide", "Simplilearn"],
  ["Digital Productivity with AI", "YuWaah"],
  ["AI-Integrated Cloud, DevOps & Cybersecurity (30 Hrs)", "IPSR Solutions Limited"],
  ["OpenShift AI for Future Careers · Automate IT with Ansible", "Red Hat webinars with IPSR"]
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const navItems = ["About", "Skills", "Experience", "Projects", "Education", "Contact"];

  return (
    <div className="app-shell">
      <div className="glow glow-one" /><div className="glow glow-two" />
      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">S</span><span>SIVANI<span className="brand-dot">.</span></span></a>
        <button className="mobile-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {navItems.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
          <a className="nav-cta" href={`${import.meta.env.BASE_URL}Sivani-J-Biju-Resume.pdf`} download>Resume <Download size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> OPEN TO LEARNING & OPPORTUNITIES</div>
            <h1>Hi, I'm <span className="gradient-text">Sivani J Biju.</span><br />I build, learn & <span className="outline-text">explore</span>.</h1>
            <p className="hero-subtitle">BCA student with a growing interest in <strong>Cloud Computing, DevOps and Cybersecurity.</strong> I enjoy turning ideas into practical projects and learning how technology works behind the scenes.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-quiet" href="#contact">Get in touch <ArrowRight size={17} /></a>
            </div>
            <div className="hero-socials">
              <a href="https://github.com/sivanijbiju" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
              <a href="https://linkedin.com/in/sivani-j-biju" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
              <a href="mailto:sivanijbiju@gmail.com" aria-label="Email"><Mail /></a>
              <span className="social-location"><MapPin size={14} /> Kottayam, Kerala, India</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="photo-frame"><div className="photo-topline"><span>PORTFOLIO / 2026</span><span>01 — 06</span></div><img src={`${import.meta.env.BASE_URL}profile.jpg`} alt="Portrait of Sivani J Biju" /><div className="photo-caption"><span>Curious mind.</span><span>Building forward ↗</span></div></div>
            <div className="floating-card"><span className="floating-icon"><Cloud size={19} /></span><span><strong>Cloud & DevOps</strong><small>Learning by doing</small></span></div>
            <div className="hero-index">01<span> / HELLO</span></div>
          </div>
          <a className="scroll-cue" href="#about"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
        </section>

        <section className="section-wrap section-block" id="about">
          <div className="section-heading"><span className="section-kicker">01 / ABOUT ME</span><h2>A little about <span className="gradient-text">my journey.</span></h2></div>
          <div className="about-grid">
            <p className="about-lead">I'm a Bachelor of Computer Applications student at Marian College Kuttikkanam, passionate about exploring technology and developing practical skills.</p>
            <div className="about-detail"><p>My learning journey has introduced me to programming, cloud platforms, Linux administration, DevOps workflows and cybersecurity fundamentals. Through internships and academic projects, I've been able to apply concepts in hands-on environments.</p><p>I'm eager to keep learning, collaborate with others and take on opportunities that help me grow as an IT professional.</p><div className="about-tags"><span>Curiosity</span><span>Consistency</span><span>Problem-solving</span></div></div>
          </div>
          <div className="stats-row"><div><strong>4</strong><span>ACADEMIC PROJECTS</span></div><div><strong>240 <small>hrs</small></strong><span>INTERNSHIP EXPERIENCE</span></div><div><strong>87.05<small>%</small></strong><span>BCA SCORE</span></div><div><strong>4</strong><span>AWARD SEMESTERS</span></div></div>
        </section>

        <section className="section-wrap section-block" id="skills">
          <div className="section-heading"><span className="section-kicker">02 / WHAT I WORK WITH</span><h2>Skills & <span className="gradient-text">toolkit.</span></h2><p className="section-intro">Technologies and areas I've studied and explored through coursework, training and projects.</p></div>
          <div className="skills-grid">{skillGroups.map(group => <article className="skill-card" key={group.title}><div className="skill-icon">{group.icon}</div><h3>{group.title}</h3><div className="skill-pills">{group.items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div>
        </section>

        <section className="section-wrap section-block" id="experience">
          <div className="section-heading"><span className="section-kicker">03 / EXPERIENCE</span><h2>Learning through <span className="gradient-text">experience.</span></h2></div>
          <article className="experience-card">
            <div className="experience-top"><div className="experience-symbol"><BriefcaseBusiness /></div><div><span className="section-kicker">INTERNSHIP · 240 HRS / 8 WEEKS</span><h3>AI-Integrated Cloud, DevOps & Cybersecurity</h3><p className="company">IPSR Solutions Limited</p></div><span className="experience-date">2026</span></div>
            <div className="experience-content"><p>Hands-on training and capstone experience across cloud infrastructure, automation and security fundamentals.</p><ul><li>Worked with AWS and Azure infrastructure concepts.</li><li>Built CI/CD pipelines and explored Ansible automation.</li><li>Completed Linux administration, network monitoring, security hardening and vulnerability assessment training.</li><li>Delivered a capstone project integrating cloud, DevOps and cybersecurity.</li></ul></div>
          </article>
        </section>

        <section className="section-wrap section-block" id="projects">
          <div className="section-heading"><span className="section-kicker">04 / SELECTED WORK</span><h2>Projects I've <span className="gradient-text">built.</span></h2><p className="section-intro">A selection of academic and practical projects where I've put my learning into action.</p></div>
          <div className="projects-grid">{projects.map(project => <article className="project-card" key={project.number}><div className="project-top"><span className="project-number">{project.number}</span><span className="project-icon">{project.icon}</span></div><span className="project-type">{project.type}</span><h3>{project.title}</h3><p>{project.description}</p><div className="project-stack">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div></article>)}</div>
        </section>

        <section className="section-wrap section-block" id="education">
          <div className="section-heading"><span className="section-kicker">05 / EDUCATION & RECOGNITION</span><h2>The foundation <span className="gradient-text">so far.</span></h2></div>
          <div className="education-grid"><div className="timeline">
            <div className="timeline-item"><span className="timeline-dot" /><span className="timeline-label">UNDERGRADUATE</span><h3>Bachelor of Computer Applications (BCA)</h3><p>Marian College Kuttikkanam (Autonomous)</p><strong>87.05%</strong></div>
            <div className="timeline-item"><span className="timeline-dot" /><span className="timeline-label">HIGHER SECONDARY</span><h3>Higher Secondary Education</h3><p>AKJM HSS, Kanjirappally</p><strong>94.83%</strong></div>
            <div className="timeline-item"><span className="timeline-dot" /><span className="timeline-label">SECONDARY</span><h3>Secondary Education</h3><p>AKJM HSS, Kanjirappally</p><strong>90%</strong></div>
          </div><aside className="awards-card"><div className="award-heading"><Award /><span>ACADEMIC ACHIEVEMENTS</span></div><h3>Marian Band Awards</h3><div className="award-line"><span>Golden Band</span><strong>Semester 5 · CGPA 9.5</strong></div><div className="award-line"><span>Golden Band</span><strong>Semester 4 · CGPA 9.43</strong></div><div className="award-line"><span>Silver Band</span><strong>Semester 3 · CGPA 8.64</strong></div><div className="award-line"><span>Silver Band</span><strong>Semester 1 · CGPA 8.13</strong></div><div className="cert-list"><h4>Certifications & learning</h4>{certifications.map(([name, issuer]) => <div className="cert-item" key={name}><span>{name}</span><small>{issuer}</small></div>)}</div></aside></div>
        </section>

        <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><span className="section-kicker">06 / LET'S CONNECT</span><h2>Have an opportunity<br />or an idea? <span className="gradient-text">Let's talk.</span></h2><p>I'm always happy to connect, learn and explore new opportunities.</p><a className="button button-primary" href="mailto:sivanijbiju@gmail.com">Say hello <ArrowUpRight size={17} /></a><div className="contact-links"><a href="mailto:sivanijbiju@gmail.com"><Mail size={17} /> sivanijbiju@gmail.com</a><a href="https://linkedin.com/in/sivani-j-biju" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ExternalLink size={13} /></a><a href="https://github.com/sivanijbiju" target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ExternalLink size={13} /></a></div></div></section>
      </main>
      <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">S</span><span>SIVANI<span className="brand-dot">.</span></span></a><span>Designed & built with curiosity. © 2026 Sivani J Biju</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<React.StrictMode><App /></React.StrictMode>);
