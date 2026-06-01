import { useState } from "react";

const CATEGORIES = ["Branding", "Campaign", "Web", "Packaging", "Editorial", "Photography"];

export default function AddProjectForm({ onAdd, onCancel }) {
  const [form, setForm] = useState({
    title: "",
    category: "Branding",
    description: "",
    image: "",
    year: new Date().getFullYear().toString(),
    tags: "",
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = "Title is required.";
    if (!form.description.trim()) e.description = "Description is required.";
    return e;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }
    onAdd({
      ...form,
      tags: form.tags ? form.tags.split(",").map((t) => t.trim()).filter(Boolean) : [form.category],
      image: form.image || `https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&q=80`,
    });
  };

  return (
    <form className="add-form" onSubmit={handleSubmit} noValidate>
      <h2 className="form-title">Add New Project</h2>
      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="title">Project Title *</label>
          <input id="title" name="title" value={form.title} onChange={handleChange} placeholder="e.g. Brand Identity — Client" />
          {errors.title && <span className="form-error">{errors.title}</span>}
        </div>
        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select id="category" name="category" value={form.category} onChange={handleChange}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="form-group form-group--full">
          <label htmlFor="description">Description *</label>
          <textarea id="description" name="description" value={form.description} onChange={handleChange} rows={3} placeholder="Brief project description…" />
          {errors.description && <span className="form-error">{errors.description}</span>}
        </div>
        <div className="form-group">
          <label htmlFor="image">Image URL <span className="optional">(optional)</span></label>
          <input id="image" name="image" value={form.image} onChange={handleChange} placeholder="https://…" />
        </div>
        <div className="form-group">
          <label htmlFor="year">Year</label>
          <input id="year" name="year" value={form.year} onChange={handleChange} placeholder="2024" />
        </div>
        <div className="form-group form-group--full">
          <label htmlFor="tags">Tags <span className="optional">(comma-separated)</span></label>
          <input id="tags" name="tags" value={form.tags} onChange={handleChange} placeholder="e.g. Branding, Print, Identity" />
        </div>
      </div>
      <div className="form-actions">
        <button type="button" className="btn-cancel" onClick={onCancel}>Cancel</button>
        <button type="submit" className="btn-submit">Add Project</button>
      </div>
    </form>
  );
}