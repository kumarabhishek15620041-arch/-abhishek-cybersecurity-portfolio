const skills = [
  ["SIEM & Monitoring", "Splunk, Log Analysis, Alert Investigation"],
  ["Networking", "TCP/IP, DNS, HTTP/HTTPS, Packet Analysis"],
  ["Security Tools", "Kali Linux, Nmap, Burp Suite, Wireshark, VirusTotal"],
  ["Operating Systems", "Linux CLI, Log Monitoring"],
  ["Security Concepts", "Incident Response, Threat Detection, Vulnerability Assessment, MITRE ATT&CK"],
];

const projects = [
  {
    title: "Log Analysis & Threat Detection",
    tag: "SOC / Detection",
    text: "Detected brute-force attacks using Linux log data and identified malicious IP patterns and login anomalies through manual log parsing and pattern recognition."
  },
  {
    title: "Web Application Security Testing",
    tag: "Web Security",
    text: "Discovered XSS and input-validation vulnerabilities in test environments using Burp Suite and documented findings with severity ratings."
  },
  {
    title: "Password Strength Analyser",
    tag: "Python",
    text: "Built a Python CLI tool to evaluate password security using entropy scoring, common-pattern detection and policy compliance checks."
  },
  {
    title: "Phone Number Intelligence & OSINT Tool",
    tag: "Python / OSINT",
    text: "Developed a passive OSINT reconnaissance tool using the phonenumbers library to extract geographic region, carrier, timezone and number validity."
  }
];

const experience = [
  ["Cyber Security Analyst Intern", "TechnoHacks EduTech", "Mar 2026 – Present", [
    "Analysed Linux system logs to detect SSH brute-force attacks and unauthorised access attempts.",
    "Investigated security alerts and identified suspicious login patterns.",
    "Applied SOC L1 methodologies for incident detection and response."
  ]],
  ["Cyber Security Analyst Intern", "Future Interns", "Mar 2026 – Present", [
    "Performed network scanning and enumeration using Nmap on Kali Linux.",
    "Identified open ports, services and potential vulnerabilities.",
    "Conducted basic risk analysis and documented detailed security findings."
  ]],
  ["Cyber Security Intern", "Pinnacle Labs", "Mar 2026", [
    "Completed hands-on labs covering cybersecurity fundamentals and attack detection.",
    "Assisted in vulnerability identification and security assessments."
  ]]
];

export default function Home() {
  return (
    <main>
      <nav className="nav">
        <a className="brand" href="#home">AK<span>.</span></a>
        <div className="navlinks">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section id="home" className="hero section">
        <div className="hero-copy">
          <p className="eyebrow">CYBERSECURITY ANALYST · SOC L1</p>
          <h1>Detect. Investigate.<br/><span>Defend.</span></h1>
          <p className="lead">
            I am Abhishek Kumar, a Cybersecurity Analyst focused on threat detection,
            log analysis, incident investigation and practical security testing.
          </p>
          <div className="actions">
            <a className="btn primary" href="#projects">View Projects</a>
            <a className="btn secondary" href="/resume.pdf" target="_blank">View Resume</a>
          </div>
          <div className="socials">
            <a href="https://www.linkedin.com/in/abhishek-kumar-6840712b7" target="_blank">LinkedIn ↗</a>
            <a href="#contact">Email ↗</a>
          </div>
        </div>
        <div className="terminal">
          <div className="terminal-top"><i></i><i></i><i></i><span>soc-terminal</span></div>
          <div className="terminal-body">
            <p><b>$ whoami</b></p>
            <p className="green">abhishek@security:~$</p>
            <p>Cybersecurity Analyst (SOC L1)</p>
            <p><b>$ focus --current</b></p>
            <p className="green">Threat Detection</p>
            <p className="green">Log Analysis</p>
            <p className="green">Incident Response</p>
            <p><b>$ status</b></p>
            <p className="status">● ONLINE / LEARNING</p>
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <p className="eyebrow">01 / ABOUT</p>
        <h2>Security is more than theory.</h2>
        <div className="about-grid">
          <p>
            I got into security not just to learn theory, but to understand how attacks happen
            — and how to stop them. I have worked across internships involving real log analysis,
            SSH brute-force detection, network scanning and vulnerability assessments.
          </p>
          <p>
            I work with Linux and regularly use Nmap, Wireshark, Burp Suite and other security
            tools. I continue sharpening my practical skills through TryHackMe and HackTheBox labs.
          </p>
        </div>
      </section>

      <section id="skills" className="section alt">
        <p className="eyebrow">02 / SKILLS</p>
        <h2>Technical toolkit</h2>
        <div className="skill-grid">
          {skills.map(([title, text]) => (
            <article className="card" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="experience" className="section">
        <p className="eyebrow">03 / EXPERIENCE</p>
        <h2>Hands-on experience</h2>
        <div className="timeline">
          {experience.map(([role, company, date, points]) => (
            <article className="timeline-item" key={company}>
              <div className="dot"></div>
              <div>
                <p className="date">{date}</p>
                <h3>{role}</h3>
                <h4>{company} · Remote</h4>
                <ul>{points.map(p => <li key={p}>{p}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="projects" className="section alt">
        <p className="eyebrow">04 / PROJECTS</p>
        <h2>Practical security work</h2>
        <div className="project-grid">
          {projects.map((project, index) => (
            <article className="project" key={project.title}>
              <div className="project-number">0{index + 1}</div>
              <span>{project.tag}</span>
              <h3>{project.title}</h3>
              <p>{project.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section learning">
        <p className="eyebrow">05 / CONTINUOUS LEARNING</p>
        <h2>Always sharpening the edge.</h2>
        <p className="lead narrow">
          Actively solving real-world SOC scenarios on TryHackMe and HackTheBox,
          covering threat detection, incident response and security monitoring labs.
        </p>
        <div className="chips">
          <span>TryHackMe</span><span>HackTheBox</span><span>MITRE ATT&CK</span><span>Linux</span><span>Threat Detection</span>
        </div>
      </section>

      <section id="contact" className="section contact">
        <p className="eyebrow">06 / CONTACT</p>
        <h2>Let's connect.</h2>
        <p className="lead narrow">Open to cybersecurity opportunities, collaboration and practical security projects.</p>
        <div className="contact-links">
          <a href="mailto:kumarabhishek1562041@gmail.com">kumarabhishek1562041@gmail.com</a>
          <a href="tel:+919667686471">+91 9667686471</a>
          <a href="https://www.linkedin.com/in/abhishek-kumar-6840712b7" target="_blank">LinkedIn Profile ↗</a>
        </div>
      </section>

      <footer>
        <span>© 2026 Abhishek Kumar</span>
        <span>Cybersecurity Analyst · SOC L1</span>
      </footer>
    </main>
  );
}