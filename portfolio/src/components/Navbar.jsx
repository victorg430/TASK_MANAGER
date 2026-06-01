export default function Navbar({ onAddClick, showForm }) {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="brand-dot" />
        Studio<strong>Co</strong>
      </div>
      <ul className="navbar-links">
        <li><a href="#projects">Work</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <button className="btn-add" onClick={onAddClick}>
        {showForm ? "✕ Cancel" : "+ Add Project"}
      </button>
    </nav>
  );
}
