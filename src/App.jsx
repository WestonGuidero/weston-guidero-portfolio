import React, { useState } from 'react';
import profileImage from './assets/images/photo_of_me.jpg';
import githubIcon from './assets/images/github.svg';
import linkedinIcon from './assets/images/linkedin.svg';
import westAudioPreview from './assets/images/previews/west-audio.jpg';
import techwesPreview from './assets/images/previews/techwes-store.jpg';
import westCoastPreview from './assets/images/previews/westcoastsystems.jpg';
import guideroDesignPreview from './assets/images/previews/guiderodesign.jpg';
import nafsPreview from './assets/images/previews/nationalfamilyservices.jpg';
import './App.css';

const skillGroups = [
  {
    title: 'Microsoft & Cloud Admin Tools',
    skills: [
      'Microsoft Entra Admin Center', 'Conditional Access', 'Microsoft 365 Admin Center',
      'Exchange Online', 'Microsoft Teams', 'SharePoint Online', 'OneDrive',
      'Microsoft Intune Admin Center', 'Windows Autopilot', 'Active Directory Users and Computers',
      'Group Policy Management Console', 'PowerShell', 'AWS IAM',
    ],
  },
  {
    title: 'Identity & Security',
    skills: [
      'Active Directory', 'Microsoft Entra ID', 'RBAC', 'Duo MFA', 'Imprivata SSO', 'Tanium',
      'Microsoft Intune', 'IAM', 'Group Policy', 'Microsoft 365 Administration', 'Microsoft Cloud Management', 'Network Access Control', 'Wazuh SIEM', 'HIPAA', 'HITRUST CSF',
    ],
  },
  {
    title: 'IT & Networking',
    skills: [
      'Enterprise Networking', 'Network Infrastructure', 'AV/IT Systems Integration',
      'Linux Administration', 'Windows Administration',
      'Mail Server Administration', 'Zoho CRM', 'Cybersecurity (WGU, in progress)',
    ],
  },
  {
    title: 'Languages',
    skills: ['JavaScript', 'TypeScript', 'Python', 'PHP', 'Java', 'HTML/CSS', 'SQL'],
  },
  {
    title: 'Frontend & Frameworks',
    skills: ['React', 'Bootstrap CSS', 'jQuery', 'Figma'],
  },
  {
    title: 'Backend & Runtimes',
    skills: ['Node.js', 'Express.js', 'RESTful APIs'],
  },
  {
    title: 'Cloud, Databases & Tools',
    skills: [
      'AWS (EC2, S3, Lambda)', 'Azure', 'Docker', 'Git', 'Firebase', 'MongoDB',
      'MySQL', 'Postgres', 'Supabase', 'Vercel', 'Netlify', 'WordPress', 'Webpack',
    ],
  },
];

const experience = [
  {
    role: 'Owner and Lead Technician',
    company: 'West Coast Systems LLC',
    location: 'Redondo Beach, CA',
    dates: 'Dec 2025 – Present',
    bullets: [
      'Run an independent IT and low voltage company: client intake, site walkthroughs, proposals, scheduling, invoicing and support.',
      'Solo-installed 21 PoE IP cameras and a 32-channel NVR for a commercial client, including all conduit and Cat6 runs.',
      'Assigned static IPs, built a loop-free Ubiquiti PoE switch topology and set up Meraki wireless access points.',
      'Provide remote support and return visits, tracking issues in a self-built ticketing system on a Linux server.',
    ],
  },
  {
    role: 'IT Support & Identity and Access Management (IAM) Specialist',
    company: 'CHOC Children\'s (Contract)',
    location: 'Orange County, CA',
    dates: 'Jul 2026 – Dec 2026',
    bullets: [
      'Executed Active Directory consolidation during a merger and acquisition, migrating user accounts and enterprise apps across domains under HIPAA.',
      'Ran identity lifecycle provisioning and deprovisioning for clinical staff in Active Directory and Microsoft Entra ID using RBAC and least privilege, with MFA enrollment and Imprivata SSO support.',
      'Managed users, groups and policy updates across Active Directory, Microsoft Entra ID, Microsoft 365 and Microsoft Intune.',
      'Applied HITRUST CSF standards in access reviews and supported biomedical network segmentation and Network Access Control.',
      'Imaged and deployed workstations with Tanium and enforced compliance through Microsoft Intune in a 9,000+ device health system.',
      'Supported the ServiceNow to Freshservice migration with no disruption to service.',
    ],
  },
  {
    role: 'Network Systems Integrator',
    company: 'RHI Integration & Other Contractors (Contract)',
    location: 'Hermosa Beach, CA',
    dates: 'Aug 2025 – Jun 2026',
    bullets: [
      'Configured and secured client networks, including routing, firewalls and site-to-site and remote VPNs.',
      'Segmented cameras, AV-over-IP and smart-home devices onto isolated VLANs to reduce attack surface.',
      'Deployed IP camera/NVR systems with hardened configurations and built AV-over-IP networks with IGMP and QoS tuning.',
    ],
  },
  {
    role: 'Web & Payment Systems Developer',
    company: 'National Family Services & NAFS Benefits (Freelance)',
    location: 'Remote',
    dates: 'Jun 2023 – Jun 2026',
    bullets: [
      'Restored a failed payment processing integration within 72 hours as sole developer, preventing $50K+/month in lost revenue.',
      'Fixed an expired SSL/TLS certificate interrupting secure transactions; the site went on to a record $587K revenue period.',
      'Built SiteGround staging environments that cut testing time by 60%, and hosted WordPress sites for 5+ small-business clients.',
    ],
  },
  {
    role: 'Network IT & AV Field Technician',
    company: 'Signals Audio Video, Inc.',
    location: 'El Segundo, CA',
    dates: 'Mar 2025 – Aug 2025',
    bullets: [
      'Monitored and managed 50+ client networks through Domotz, catching issues early and reducing on-site service calls.',
      'Configured SonicWall firewalls, routing and VPNs, and integrated 2N access control panels.',
      'Deployed AV-over-IP and programmed Crestron and Sonos in $3M–$100M residential properties.',
    ],
  },
  {
    role: 'Audio Visual Technician, Live Events',
    company: 'Audio Visual Solutions, SD Showdown & Various Contractors (Freelance)',
    location: 'Los Angeles County, CA',
    dates: 'Nov 2023 – Mar 2025',
    bullets: [
      'Managed live corporate events end to end, from load-in and setup through show operation and strike.',
      'Provided discreet on-site technical support to CEOs, executives and VIP speakers during live sessions.',
    ],
  },
  {
    role: 'Audio Visual Technician',
    company: 'Encore',
    location: 'Manhattan Beach, CA',
    dates: 'Mar 2023 – Mar 2024',
    bullets: [
      'Set up, operated and struck audio, video, lighting and projection systems for daily client events.',
      'Served as on-site point of contact for meeting planners and presenters.',
    ],
  },
];

const certifications = [
  {
    icon: '🛡️',
    name: 'ISC2 Certified in Cybersecurity (CC)',
    meta: 'ISC2',
    dates: '',
  },
  {
    icon: '🔒',
    name: 'CompTIA Security+ CE',
    meta: 'DoD 8570 IAT Level II',
    dates: 'Issued Mar 2026 · Exp. Mar 2029',
  },
  {
    icon: '☁️',
    name: 'AWS Certified Cloud Practitioner',
    meta: 'CLF-C02',
    dates: 'Issued Mar 2025 · Exp. Mar 2028',
  },
  {
    icon: '🎓',
    name: 'Technical Support Fundamentals',
    meta: 'Google / Coursera',
    dates: 'Issued May 2023',
  },
];

const infrastructureProjects = [
  {
    title: 'Virtualization & Container Orchestration',
    description:
      'Run a self-hosted infrastructure stack across Proxmox VE and Unraid — VM provisioning, Docker (10+ isolated containers with dedicated bridge networks and persistent volumes), and Kubernetes container orchestration across a multi-node cluster on Red Hat-based nodes.',
    tags: ['Proxmox', 'Docker', 'Kubernetes', 'RHEL', 'Unraid'],
  },
  {
    title: 'Networking & Segmentation',
    description:
      'Designed a segmented network on 10G backbone hardware (Mellanox ConnectX-3 SFP+, Ubiquiti UniFi switching) with VLANs isolating IoT, trusted, and management traffic, static IP allocation, and firewall access restrictions between segments.',
    tags: ['VLAN Segmentation', '10G Networking', 'Ubiquiti UniFi', 'Firewall Rules'],
  },
  {
    title: 'Remote Access, VPN & Reverse Proxy',
    description:
      'Built zero-trust remote access with a self-hosted WireGuard/Tailscale mesh VPN and a self-hosted RustDesk relay with no third-party cloud dependency, fronted by reverse proxies for routing self-hosted services securely.',
    tags: ['WireGuard', 'Tailscale', 'Reverse Proxy', 'Zero Trust'],
  },
  {
    title: 'Storage, Hosting & Monitoring',
    description:
      'Manage TrueNAS and Unraid storage nodes, a branded self-hosted mail server, and web hosting for client and personal sites, backed by a Wazuh SIEM stack with fail2ban/SSH hardening for centralized log aggregation and intrusion alerting. Infrastructure changes are version-controlled and repeatable via Terraform.',
    tags: ['TrueNAS', 'Mail Server', 'Wazuh SIEM', 'Terraform'],
  },
];

const projects = [
  {
    title: 'National Family Services & Client Websites',
    preview: { type: 'image', src: nafsPreview, alt: 'National Family Services homepage preview' },
    description:
      'Rebuilt a payment processing system on custom PHP/WordPress, restoring functionality in 72 hours and preventing $50K+ in monthly revenue loss. Built responsive portfolio sites for 5+ clients, lifting lead conversion by 40%, with staged, automated deployment workflows.',
    tags: ['WordPress', 'PHP', 'HTML/CSS'],
    links: [
      { href: 'https://www.nafsbenefits.com/', label: 'NAFS Benefits' },
      { href: 'https://nationalfamilyservices.com/', label: 'National Family Services' },
    ],
  },
  {
    title: 'Architecture Firm Website',
    preview: { type: 'image', src: guideroDesignPreview, alt: 'Guidero Design homepage preview' },
    description:
      'Designed and built an architecture firm website from scratch using React, JSX, and Bootstrap CSS.',
    tags: ['React', 'Bootstrap CSS'],
    link: { href: 'https://guiderodesign.com', label: 'View Project' },
  },
  {
    title: 'West-Audio.com',
    spotlight: true,
    preview: { type: 'image', src: westAudioPreview, alt: 'West-Audio.com homepage preview' },
    description:
      "West Audio is an independent software and audio plugin company building tools for music producers, engineers, composers, and hobbyists. Its flagship product, AudioFork, is a fully released version-control platform for DAW projects — the GitHub/Git of the audio world — available as a one-time purchase with an optional SaaS subscription for cloud backup. I designed and built the site, manage the product's release and licensing, and am currently developing a line of audio plugins for the West Audio product lineup.",
    tags: ['AudioFork', 'SaaS', 'One-Time Purchase', 'Audio Plugins (In Development)'],
    link: { href: 'https://west-audio.com', label: 'View Project' },
  },
  {
    title: 'Electronics Modding & Repair E-Commerce',
    spotlight: true,
    preview: { type: 'image', src: techwesPreview, alt: 'TechWes Store homepage preview' },
    description:
      "TechWes Store offers professional console modding and repair services — micro-soldering, firmware flashing, LCD replacements — building on repair work I started doing at age 15. I built the full-stack e-commerce site on Next.js and deployed it through Vercel's GitHub-connected CI/CD pipeline, integrating Stripe's token-authenticated payment API for checkout, Supabase for the backend database, and the Resend API for automated order and marketing emails.",
    tags: ['Next.js', 'Stripe', 'Supabase', 'Resend'],
    link: { href: 'https://techwes.store/', label: 'View Project' },
  },
  {
    title: 'West Coast Systems',
    spotlight: true,
    preview: { type: 'image', src: westCoastPreview, alt: 'West Coast Systems homepage preview' },
    description:
      'West Coast Systems provides low-voltage, IT, and AV services — structured cabling, network infrastructure, AV installs, and smart-home systems. I built the business website from the ground up and backed it with a branded mail server and a Zoho CRM integration for lead and pipeline management.',
    tags: ['Low Voltage / AV', 'Mail Server', 'Zoho CRM', 'IT Services'],
    link: { href: 'https://westcoastsystems.tech', label: 'View Project' },
  },
  {
    title: 'AI Chatbot',
    preview: { type: 'emoji', emoji: '🤖', gradient: 'linear-gradient(135deg, #1a1a1a, #343a40)' },
    description:
      'A self-hosted AI chatbot powered by Ollama for local, private large language model inference, with a custom web front end for real-time conversation.',
    tags: ['Ollama', 'Self-Hosted', 'LLM'],
    link: { href: 'https://wesollama.duckdns.org/', label: 'View Project' },
  },
];

function ProjectPreview({ project }) {
  const href = project.link ? project.link.href : project.links[0].href;
  if (project.preview.type === 'image') {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="project-preview">
        <img src={project.preview.src} alt={project.preview.alt} />
      </a>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="project-preview project-preview-emoji"
      style={{ background: project.preview.gradient }}
    >
      {project.preview.emoji}
    </a>
  );
}

function App() {
  const [showModal, setShowModal] = useState(false);
  const [formStatus, setFormStatus] = useState('');

  const openModal = () => setShowModal(true);
  const closeModal = () => {
    setShowModal(false);
    setFormStatus('');
  };

  return (
    <div className="page">
      {/* Nav */}
      <header className="navbar-glass">
        <div className="container nav-inner">
          <a href="#hero" className="brand">
            Weston <span>Guidero</span>
          </a>
          <ul className="nav-links">
            <li><a href="#experience">Experience</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#infrastructure">Infrastructure</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#about">About</a></li>
            <li><button onClick={openModal}>Contact</button></li>
          </ul>
        </div>
      </header>

      {/* Hero */}
      <section id="hero" className="hero">
        <div className="hero-glow" />
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-lg-8">
              <div className="hero-content">
                <span className="eyebrow">Cybersecurity &amp; IAM Analyst</span>
                <h1 className="hero-title">
                  Hi, I'm <span className="accent-text">Weston Guidero</span>
                </h1>
                <p className="hero-subtitle">
                  Identity and access management across Microsoft Entra ID,
                  Active Directory and Microsoft 365, with endpoint security
                  through Microsoft Intune and Tanium. 4+ years of hands-on
                  experience, a software engineering foundation and AWS Certified
                  Cloud Practitioner. Completing an M.S. in Cybersecurity and
                  Information Assurance at WGU.
                </p>
                <div className="hero-actions">
                  <a href="#projects" className="btn-gradient">View My Work</a>
                  <button onClick={openModal} className="btn-outline">Get In Touch</button>
                </div>
                <div className="hero-stack">
                  {['Active Directory', 'IAM', 'Endpoint Security', 'Networking', 'Cybersecurity'].map((s) => (
                    <span key={s} className="chip">{s}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="col-lg-4 d-flex justify-content-center justify-content-lg-end">
              <img src={profileImage} alt="Weston Guidero" className="hero-photo" />
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="section section-tight">
        <div className="container">
          <span className="eyebrow">Experience</span>
          <h2 className="section-heading">Where I've Worked</h2>
          <div className="row g-4">
            {experience.map((job) => (
              <div className="col-12" key={job.role + job.company}>
                <div className="surface-card experience-card">
                  <div className="experience-head">
                    <span className="experience-role">{job.role}</span>
                    <span className="experience-dates">{job.dates}</span>
                  </div>
                  <div className="experience-company">{job.company} &middot; {job.location}</div>
                  <ul className="experience-list">
                    {job.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects — front and center */}
      <section id="projects" className="section">
        <div className="container">
          <span className="eyebrow">Projects</span>
          <h2 className="section-heading">Things I've Built</h2>
          <div className="row g-4">
            {projects.map((project) => (
              <div className="col-md-6 col-lg-4" key={project.title}>
                <div className={`surface-card project-card${project.spotlight ? ' spotlight' : ''}`}>
                  <ProjectPreview project={project} />
                  <div className="project-body">
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-desc">{project.description}</p>
                    <div className="project-tags">
                      {project.tags.map((tag) => (
                        <span className="tag" key={tag}>{tag}</span>
                      ))}
                    </div>
                    {project.links ? (
                      <div className="project-link-row">
                        {project.links.map((l) => (
                          <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
                            {l.label} &rarr;
                          </a>
                        ))}
                      </div>
                    ) : (
                      <a href={project.link.href} target="_blank" rel="noopener noreferrer" className="project-link">
                        {project.link.label} &rarr;
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Infrastructure Projects */}
      <section id="infrastructure" className="section section-tight">
        <div className="container">
          <span className="eyebrow">Systems &amp; Infrastructure</span>
          <h2 className="section-heading">Infrastructure Projects</h2>
          <div className="row g-4">
            {infrastructureProjects.map((item) => (
              <div className="col-md-6 col-lg-3" key={item.title}>
                <div className="surface-card infra-card">
                  <h3>{item.title}</h3>
                  <p className="infra-desc">{item.description}</p>
                  <div className="project-tags">
                    {item.tags.map((tag) => (
                      <span className="tag" key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section section-tight">
        <div className="container">
          <span className="eyebrow">About</span>
          <h2 className="section-heading">A Bit About Me</h2>
          <div className="row align-items-center g-4">
            <div className="col-md-8 about-text">
              <p>
                Cybersecurity and Identity Access Management professional with 4+ years of hands on experience across enterprise systems administration, Active Directory migrations, endpoint security, and network infrastructure. Currently supporting enterprise clinical operations in a regulated healthcare environment, leading cross domain Active Directory consolidations, Role Based Access Control governance, Imprivata SSO and Duo MFA administration, Tanium endpoint remediation, and biomedical network segmentation under strict HIPAA and HITRUST CSF standards.
              </p>
              <p>
                CompTIA Security+ and AWS Cloud Practitioner certified, completing an M.S. in Cybersecurity and Information Assurance at WGU. Outside of work, I run an extensive self hosted homelab built on Proxmox, Unraid, Docker, VLAN segmented UniFi networking, and a Wazuh SIEM to continuously practice threat detection, identity security, and infrastructure hardening.
              </p>
              <p>
                Backed by a strong software engineering foundation with 4+ years building full stack web and mobile applications, including React, Node, Python, and PHP systems, plus a payment gateway recovery and SSL remediation that restored $580K in client revenue. I also solo built AudioFork, a desktop application providing Git style version control and differential session parsing for digital audio workstations like Ableton Live.
              </p>
              <p>
                Rounded out by 5+ years of professional audio engineering and live AV production experience across film, television, and enterprise environments, bringing calm under pressure communication and deep systems troubleshooting fluency from the physical network layer up to application code.
              </p>
            </div>
            <div className="col-md-4 d-flex justify-content-center">
              <img src={profileImage} alt="Weston Guidero" className="about-photo" />
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="section section-tight">
        <div className="container">
          <span className="eyebrow">Certifications</span>
          <h2 className="section-heading">Credentials</h2>
          <div className="row g-3 mb-4">
            {certifications.map((cert) => (
              <div className="col-md-6 col-lg-3" key={cert.name}>
                <div className="surface-card cert-card">
                  <div className="cert-icon">{cert.icon}</div>
                  <div className="cert-name">{cert.name}</div>
                  <div className="cert-meta">{cert.meta}</div>
                  <div className="cert-dates">{cert.dates}</div>
                </div>
              </div>
            ))}
          </div>
          <span className="eyebrow">Skills</span>
          <h2 className="section-heading">Toolbox</h2>
          <div className="row g-3">
            {skillGroups.map((group) => (
              <div className="col-md-6 col-lg-4" key={group.title}>
                <div className="surface-card skill-card">
                  <h3>{group.title}</h3>
                  <div className="skill-chips">
                    {group.skills.map((skill) => (
                      <span className="chip" key={skill}>{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section section-tight contact-section">
        <div className="container">
          <span className="eyebrow">Contact</span>
          <h2 className="section-heading">Let's Work Together</h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: 520, margin: '0 auto 2rem' }}>
            I'm always open to new opportunities and collaborations. Feel free to reach out.
          </p>
          <button onClick={openModal} className="btn-gradient" style={{ marginBottom: '2rem' }}>
            Email Me
          </button>
          <div className="d-flex justify-content-center gap-3">
            <a href="https://github.com/WestonGuidero" target="_blank" rel="noopener noreferrer" className="social-btn">
              <img src={githubIcon} alt="GitHub" className="icon-mono" />
            </a>
            <a href="https://linkedin.com/in/weston-guidero" target="_blank" rel="noopener noreferrer" className="social-btn">
              <img src={linkedinIcon} alt="LinkedIn" />
            </a>
          </div>
        </div>
      </section>

      {/* Contact Form Modal */}
      {showModal && (
        <>
          <div onClick={closeModal} className="modal-backdrop-custom" />
          <div className="modal-panel">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h2 className="fw-bold mb-0" style={{ color: 'var(--text)' }}>Get In Touch</h2>
              <button onClick={closeModal} className="btn-close" aria-label="Close" />
            </div>

            <form
              action="https://formspree.io/f/manvyede"
              method="POST"
              onSubmit={() => setFormStatus('sending')}
            >
              <div className="mb-3">
                <label htmlFor="name" className="form-label fw-semibold">Name</label>
                <input type="text" className="form-control form-control-lg" id="name" name="name" required placeholder="Your name" />
              </div>

              <div className="mb-3">
                <label htmlFor="email" className="form-label fw-semibold">Email</label>
                <input type="email" className="form-control form-control-lg" id="email" name="email" required placeholder="your.email@example.com" />
              </div>

              <div className="mb-3">
                <label htmlFor="subject" className="form-label fw-semibold">Subject</label>
                <input type="text" className="form-control form-control-lg" id="subject" name="subject" required placeholder="What's this about?" />
              </div>

              <div className="mb-4">
                <label htmlFor="message" className="form-label fw-semibold">Message</label>
                <textarea className="form-control form-control-lg" id="message" name="message" rows="5" required placeholder="Your message here..." />
              </div>

              {formStatus === 'sending' && (
                <div className="alert alert-info mb-3">Sending your message...</div>
              )}

              <div className="d-grid gap-2">
                <button type="submit" className="btn-gradient" disabled={formStatus === 'sending'} style={{ justifyContent: 'center' }}>
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </>
      )}

      {/* Footer */}
      <footer className="site-footer">
        &copy; {new Date().getFullYear()} Weston Guidero. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
