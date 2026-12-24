import React from "react";
import { Code2, Server, Blocks, Database, BrainCircuit } from "lucide-react";

const groups = [
  { title: "Frontend", icon: Code2, skills: ["React", "TypeScript", "JavaScript", "Vite"] },
  { title: "Backend & APIs", icon: Server, skills: ["Node.js", "Express.js", "Python", "REST APIs"] },
  { title: "Blockchain", icon: Blocks, skills: ["Solidity", "EVM", "Hardhat", "viem", "Smart contracts"] },
  { title: "Data & infrastructure", icon: Database, skills: ["PostgreSQL", "Supabase", "Prisma", "Redis", "BullMQ", "Docker"] },
  { title: "AI integration", icon: BrainCircuit, skills: ["OpenAI API", "AI-assisted workflows", "Search and evidence processing"] }
];

export default function PortfolioProfile() {
  return (
    <>
      <section id="about" className="refresh-about section">
        <div>
          <p className="kicker">ABOUT</p>
          <h2>Engineering useful products from interface to infrastructure.</h2>
        </div>
        <div className="refresh-about-copy">
          <p>I’m Olawale Israel, a full-stack software and blockchain developer focused on building practical applications, backend services and EVM-based solutions.</p>
          <p>My work spans Solidity smart contracts, React interfaces, Node.js APIs, relational data systems and AI integrations. I enjoy turning product requirements into clear workflows, maintainable code and testable system behavior.</p>
          <p>My strongest blockchain experience is in the EVM ecosystem. I also work across conventional full-stack application development and continue expanding my systems and AI integration experience.</p>
        </div>
      </section>
      <section id="technical-skills" className="refresh-skills section">
        <div className="section-heading">
          <div><p className="kicker">TECHNICAL TOOLKIT</p><h2>Tools I use to build and ship.</h2></div>
          <p>A practical overview of the technologies used across the projects featured in this portfolio.</p>
        </div>
        <div className="refresh-skill-grid">
          {groups.map(({ title, icon: Icon, skills }) => (
            <article className="refresh-skill-card" key={title}>
              <div className="refresh-project-icon"><Icon size={21} /></div>
              <h3>{title}</h3>
              <div className="refresh-project-stack">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
