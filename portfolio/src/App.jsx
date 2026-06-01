import { useState } from "react";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import ProjectList from "./components/ProjectList";
import AddProjectForm from "./components/AddProjectForm";
import "./styles/App.css";

const initialProjects = [
  {
    id: 1,
    title: "Brand Identity — Novu Studio",
    category: "Branding",
    description: "Full visual identity system including logo, type, and motion guidelines for a Berlin-based creative studio.",
    image: "https://images.unsplash.com/photo-1634986666676-ec8fd927c23d?w=600&q=80",
    year: "2024",
    tags: ["Branding", "Motion", "Identity"],
  },
  {
    id: 2,
    title: "Campaign — Solara Skincare",
    category: "Campaign",
    description: "Seasonal campaign photography and art direction for an organic skincare brand.",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80",
    year: "2024",
    tags: ["Photography", "Campaign", "Art Direction"],
  },
  {
    id: 3,
    title: "Web Platform — Miro Agency",
    category: "Web",
    description: "Custom SPA with portfolio CMS, client portal, and animated landing experience.",
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&q=80",
    year: "2023",
    tags: ["Web", "React", "CMS"],
  },
  {
    id: 4,
    title: "Packaging — Drift Coffee Co.",
    category: "Packaging",
    description: "Concept to shelf packaging design across 6 SKUs with tactile print finishes.",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&q=80",
    year: "2023",
    tags: ["Packaging", "Print", "Branding"],
  },
  {
    id: 5,
    title: "Editorial — Vantage Magazine",
    category: "Editorial",
    description: "Full issue layout design and typographic system for an independent culture magazine.",
    image: "https://images.unsplash.com/photo-1585241936939-be4099591252?w=600&q=80",
    year: "2023",
    tags: ["Editorial", "Typography", "Print"],
  },
  {
    id: 6,
    title: "UI/UX — Finlo App",
    category: "Web",
    description: "Mobile-first financial dashboard design with accessibility-first component system.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
    year: "2022",
    tags: ["UI/UX", "Mobile", "Fintech"],
  },
];

export default function App() {
  const [projects, setProjects] = useState(initialProjects);
  const [searchQuery, setSearchQuery] = useState("");
  const [showForm, setShowForm] = useState(false);

  const filteredProjects = projects.filter((p) =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleAddProject = (newProject) => {
    setProjects([{ ...newProject, id: Date.now() }, ...projects]);
    setShowForm(false);
  };

  return (
    <div className="app">
      <Navbar onAddClick={() => setShowForm(!showForm)} showForm={showForm} />
      <main className="main">
        <section className="hero">
          <p className="hero-eyebrow">Creative Agency — Est. 2018</p>
          <h1 className="hero-title">
            Work that<br /><em>moves</em> people.
          </h1>
          <p className="hero-sub">
            A curated selection of brand, campaign, and digital projects from our studio.
          </p>
        </section>

        {showForm && (
          <section className="form-section">
            <AddProjectForm onAdd={handleAddProject} onCancel={() => setShowForm(false)} />
          </section>
        )}

        <section className="projects-section">
          <div className="section-header">
            <h2 className="section-title">Selected Projects</h2>
            <SearchBar query={searchQuery} onChange={setSearchQuery} />
          </div>
          <ProjectList projects={filteredProjects} />
        </section>
      </main>

      <footer className="footer">
        <p>© 2024 Studio Collective. All rights reserved.</p>
      </footer>
    </div>
  );
}