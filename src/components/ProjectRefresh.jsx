import React from "react";
import { ArrowUpRight, Github, ExternalLink, BrainCircuit, Boxes, Sparkles, ChevronDown } from "lucide-react";

const projects = [
  {
    number: "01",
    name: "EZCO",
    image: "/images/ezco-dashboard.webp",
    imageAlt: "EZCO property marketplace and smart-contract listing interface",
    category: "BLOCKCHAIN · SMART CONTRACTS · PROPTECH",
    status: "Security testing completed",
    summary: "A decentralized real-estate escrow platform concept designed to support Nigerians in the diaspora with more transparent property transactions and on-chain payment workflows.",
    details: [
      "Solidity escrow and transaction lifecycle logic",
      "Stablecoin payment and platform-fee accounting",
      "Multi-party verification and dispute-resolution workflows",
      "Hardhat security tests covering contract behavior and edge cases"
    ],
    stack: ["Solidity", "EVM", "Hardhat", "viem", "React"],
    icon: Boxes,
    repo: "https://github.com/jacobscup/-EZCO-",
    live: "https://ezco-three.vercel.app/",
    caseStudy: {
      problem: "Cross-border property transactions can be difficult to coordinate and verify. EZCO explores how escrow logic and explicit transaction states can make payment handling and participant responsibilities more transparent.",
      approach: "Designed an EVM smart-contract workflow around property transaction creation, escrow funding, verification, completion and dispute handling. The contract tracks escrowed funds and applies platform-fee accounting to supported transaction flows.",
      architecture: [
        ["User interface", "React dApp"],
        ["Wallet connection", "viem · EVM wallet"],
        ["Contract layer", "Solidity · RealEstateTrust"],
        ["Payment asset", "ERC-20 stablecoin"]
      ],
      engineering: [
        "Defined transaction states and guarded state transitions.",
        "Implemented escrow accounting and fee handling.",
        "Added role-aware verification and dispute-resolution paths.",
        "Used Hardhat tests to exercise contract behavior and edge cases."
      ],
      outcome: "A working smart-contract project with a test-focused development process. The platform remains a project implementation and should not be presented as a fully deployed, production-verified real-estate service."
    }
  },
  {
    number: "02",
    name: "Diaspora Investor AI",
    image: "/images/diaspora-investor-ai-dashboard.webp",
    imageAlt: "Diaspora Investor AI investor leads dashboard",
    category: "AI · FULL-STACK · PROPTECH",
    status: "Active development",
    summary: "An AI-assisted investor discovery platform designed to identify public signals of personal Nigerian real-estate investment interest among people in the diaspora and organize relevant prospects for review.",
    details: [
      "Investor discovery using web-search sources",
      "Evidence processing and personal investment-intent checks",
      "Lead qualification, scoring and approval workflows",
      "Authenticated lead management backed by Supabase"
    ],
    stack: ["React", "TypeScript", "Node.js", "Express", "Supabase", "OpenAI API"],
    icon: BrainCircuit,
    repo: "https://github.com/jacobscup/Diaspora-Investor-AI",
    live: null,
    caseStudy: {
      problem: "Real-estate teams need a more structured way to discover public indications of investment interest among Nigerians living abroad, while distinguishing personal intent from unrelated mentions or interest on behalf of someone else.",
      approach: "Built a discovery and review workflow that gathers public web-search results, processes accessible evidence, evaluates whether statements indicate personal investment intent, and organizes qualified prospects as leads for human review.",
      architecture: [
        ["Research interface", "React · TypeScript"],
        ["API layer", "Node.js · Express"],
        ["Discovery and evidence", "Search connectors · evidence processing"],
        ["AI and data services", "OpenAI API · Supabase"]
      ],
      engineering: [
        "Integrated web-search-based discovery sources.",
        "Added evidence and statement processing utilities.",
        "Implemented personal investment-intent checks and qualification workflows.",
        "Protected lead-management routes with authentication and Supabase-backed data."
      ],
      outcome: "An active full-stack implementation with discovery, evidence qualification and lead-management workflows. Results are intended for review; public signals should not be treated as verified consent or guaranteed investment intent."
    }
  },
  {
    number: "03",
    name: "Jacob AI",
    image: "/images/jacob-ai-dashboard.webp",
    imageAlt: "Jacob AI career and jobs workspace",
    category: "AI INTEGRATION · PRODUCTIVITY",
    status: "Feature development",
    summary: "A personal AI-assisted workflow for generating professional social content and managing drafts across multiple platforms.",
    details: [
      "OpenAI API integration for content generation",
      "Backend content-generation endpoint",
      "Supabase persistence for generated drafts",
      "Professional content workflows for LinkedIn, X and other channels"
    ],
    stack: ["React", "TypeScript", "Node.js", "OpenAI API", "Supabase"],
    icon: Sparkles,
    repo: "https://github.com/jacobscup/Jacob-AI",
    live: null,
    caseStudy: {
      problem: "Maintaining a consistent professional presence across several social platforms takes time, especially when content needs to be adapted to different audiences and formats.",
      approach: "Developed a personal assistant workflow that accepts a topic and platform, uses the OpenAI API to generate content, and saves generated material as drafts for later review.",
      architecture: [
        ["User interface", "React · TypeScript"],
        ["Application API", "Node.js · Express"],
        ["Generation service", "OpenAI API"],
        ["Draft persistence", "Supabase"]
      ],
      engineering: [
        "Created backend routes and services for AI-assisted content generation.",
        "Connected frontend workflows to backend API endpoints.",
        "Persisted generated social drafts in Supabase.",
        "Organized content workflows for professional social platforms."
      ],
      outcome: "A working foundation for AI-assisted professional content drafting. Generated content remains editable and should be reviewed before publishing."
    }
  }
];

function ArchitectureFlow({ items }) {
  return (
    <div className="case-architecture" role="img" aria-label={`System architecture flow: ${items.map(([label, value]) => `${label}, ${value}`).join(" then ")}`}>
      {items.map(([label, value], index) => (
        <React.Fragment key={label}>
          <div className="case-architecture-step">
            <span className="case-architecture-index">LAYER {String(index + 1).padStart(2, "0")}</span>
            <span className="case-architecture-label">{label}</span>
            <strong>{value}</strong>
          </div>
          {index < items.length - 1 && (
            <div className="case-architecture-connector" aria-hidden="true">
              <span />
              <ArrowUpRight size={15} />
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

function ProjectCard({ project }) {
  const Icon = project.icon;
  return (
    <article className="refresh-project-card">
      <div className="refresh-project-top">
        <span className="refresh-project-number">{project.number}</span>
        <span className="refresh-project-status">{project.status}</span>
      </div>
      <div className="refresh-project-icon"><Icon size={22} /></div>
      <p className="refresh-project-category">{project.category}</p>
      <h3>{project.name}</h3>
      <p className="refresh-project-summary">{project.summary}</p>
      <ul className="refresh-project-details">
        {project.details.map((detail) => <li key={detail}>{detail}</li>)}
      </ul>
      <div className="refresh-project-stack">
        {project.stack.map((item) => <span key={item}>{item}</span>)}
      </div>
      <div className="refresh-project-links">
        <a href={project.repo} target="_blank" rel="noreferrer">Repository <Github size={15} /></a>
        {project.live && <a href={project.live} target="_blank" rel="noreferrer">Live demo <ExternalLink size={15} /></a>}
        {!project.live && <span className="refresh-no-demo">Demo link not listed</span>}
      </div>

      <details className="case-study">
        <summary>
          <span>Explore case study</span>
          <ChevronDown size={16} aria-hidden="true" />
        </summary>
        <div className="case-study-content">
          <section className="case-study-screenshot-section">
            <p className="case-study-label">PROJECT SCREENSHOT</p>
            <a className="case-study-screenshot-link" href={project.image} target="_blank" rel="noreferrer" aria-label={`Open full-size screenshot: ${project.name}`}><img className="case-study-screenshot" src={project.image} alt={project.imageAlt} loading="lazy" /></a>
            <p className="case-study-image-caption">A captured view of the project interface.</p>
          </section>
          <section>
            <p className="case-study-label">THE PROBLEM</p>
            <p>{project.caseStudy.problem}</p>
          </section>
          <section>
            <p className="case-study-label">MY APPROACH</p>
            <p>{project.caseStudy.approach}</p>
          </section>
          <section>
            <p className="case-study-label">SYSTEM ARCHITECTURE</p>
            <ArchitectureFlow items={project.caseStudy.architecture} />
          </section>
          <section>
            <p className="case-study-label">ENGINEERING WORK</p>
            <ul>
              {project.caseStudy.engineering.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
          <section>
            <p className="case-study-label">RESULT & SCOPE</p>
            <p>{project.caseStudy.outcome}</p>
          </section>
        </div>
      </details>
    </article>
  );
}

export default function ProjectRefresh() {
  return (
    <section id="work" className="refresh-work section">
      <div className="section-heading">
        <div>
          <p className="kicker">BLOCKCHAIN & AI PROJECTS</p>
          <h2>Engineering at the intersection of Web3 and AI.</h2>
        </div>
        <p>Selected projects focused on smart contracts, blockchain-powered transactions, AI discovery and practical AI integrations.</p>
      </div>
      <div className="refresh-project-grid">
        {projects.map((project) => <ProjectCard key={project.name} project={project} />)}
      </div>
    </section>
  );
}
