import React from "react";
import { ArrowUpRight, Github, ExternalLink, BrainCircuit, Boxes, Sparkles } from "lucide-react";

const projects = [
  {
    number: "01",
    name: "EZCO",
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
    live: "https://ezco-three.vercel.app/"
  },
  {
    number: "02",
    name: "Diaspora Investor AI",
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
    live: null
  },
  {
    number: "03",
    name: "Jacob AI",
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
