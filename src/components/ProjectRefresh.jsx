import React from "react";
import { ArrowUpRight, Github, ExternalLink, Sparkles, Database, BrainCircuit, Boxes } from "lucide-react";

const projects = [
  {
    number: "01",
    name: "Diaspora Investor AI",
    category: "AI · FULL-STACK · PROPTECH",
    status: "Active development",
    summary: "An AI-assisted discovery platform designed to help connect Nigerians in the diaspora who show personal interest in investing in Nigerian real estate with relevant property opportunities.",
    details: [
      "Investor discovery workflow using web search sources",
      "Evidence review and personal-investment-intent checks",
      "Lead qualification, scoring and approval workflows",
      "Authenticated lead management backed by Supabase"
    ],
    stack: ["React", "TypeScript", "Node.js", "Express", "Supabase", "OpenAI API"],
    icon: BrainCircuit,
    repo: "https://github.com/jacobscup",
    live: null
  },
  {
    number: "02",
    name: "StockRoom",
    category: "BACKEND · INVENTORY · LEDGER",
    status: "Implementation in progress",
    summary: "Inventory backend work focused on an append-only stock movement ledger, where stock on hand is derived from recorded movements rather than overwritten balance values.",
    details: [
      "Movement records retain item, site, quantity and actor",
      "Creation timestamps preserve movement history",
      "Stock on hand is calculated by summing movements",
      "No update or delete route for ledger movements"
    ],
    stack: ["Node.js", "Express", "TypeScript", "PostgreSQL", "Prisma", "Redis", "BullMQ"],
    icon: Database,
    repo: "https://github.com/vineetmouryaji2-ship-it/stockroom-inventory-core",
    live: null
  },
  {
    number: "03",
    name: "EZCO",
    category: "WEB3 · SMART CONTRACTS · PROPTECH",
    status: "Security testing completed",
    summary: "A decentralized real-estate escrow concept for transactions involving Nigerians in the diaspora, with property verification, stablecoin payments and dispute-oriented transaction controls.",
    details: [
      "Solidity escrow and transaction lifecycle logic",
      "Stablecoin payment and platform-fee accounting",
      "Multi-party verification and dispute resolution workflows",
      "Security-focused Hardhat tests for contract behavior"
    ],
    stack: ["Solidity", "EVM", "Hardhat", "viem", "React"],
    icon: Boxes,
    repo: "https://github.com/jacobscup/-EZCO-",
    live: "https://ezco-three.vercel.app/"
  },
  {
    number: "04",
    name: "Jacob AI",
    category: "AI INTEGRATION · DEVELOPER PRODUCTIVITY",
    status: "Feature development",
    summary: "A personal AI-assisted workflow for generating professional social content and managing drafts across platforms.",
    details: [
      "OpenAI API integration for content generation",
      "Backend generation endpoint",
      "Supabase persistence for generated drafts",
      "Content workflows for LinkedIn, X and other channels"
    ],
    stack: ["React", "TypeScript", "Node.js", "OpenAI API", "Supabase"],
    icon: Sparkles,
    repo: "https://github.com/jacobscup",
    live: null
  }
];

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
    </article>
  );
}

export default function ProjectRefresh() {
  return (
    <section id="current-work" className="refresh-work section">
      <div className="section-heading">
        <div>
          <p className="kicker">CURRENT ENGINEERING WORK</p>
          <h2>Building across AI, backend systems and Web3.</h2>
        </div>
        <p>Selected engineering work, with implementation status stated clearly and technical contributions grounded in the work completed so far.</p>
      </div>
      <div className="refresh-project-grid">
        {projects.map((project) => <ProjectCard key={project.name} project={project} />)}
      </div>
    </section>
  );
}
