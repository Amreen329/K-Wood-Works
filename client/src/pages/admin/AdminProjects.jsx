import { useEffect, useState } from 'react';
import {
  getProjects, createProject, updateProject, deleteProject,
} from '../../services/api';
import './Admin.css';

const CATEGORIES = [
  'Cupboards', 'TV Units', 'Cots', 'Deewan Cots', 'Dining Tables',
  'Modular Kitchens', 'Wardrobes', 'Wooden Doors', 'Office Furniture',
  'Ceiling Works', 'Pooja Units', 'Custom Furniture',
];

const emptyForm = {
  title: '', category: 'Modular Kitchens', description: '', material: '',
  finish: '', designStyle: '', customerRequirements: '', featured: false,
  beforeImage: '', afterImage: '', location: '',
};

export default function AdminProjects() {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [files, setFiles] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const load = () => getProjects().then((r) => setProjects(r.data)).catch(() => {});

  useEffect(() => { load(); }, []);

  const buildFormData = () => {
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => {
      if (k !== 'featured') fd.append(k, v);
      else fd.append('featured', v ? 'true' : 'false');
    });
    files.forEach((f) => fd.append('media', f));
    return fd;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = buildFormData();
    try {
      if (editingId) {
        await updateProject(editingId, fd);
      } else {
        await createProject(fd);
      }
      setForm(emptyForm);
      setFiles([]);
      setEditingId(null);
      setShowForm(false);
      load();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save');
    }
  };

  const handleEdit = (p) => {
    setForm({
      title: p.title,
      category: p.category,
      description: p.description || '',
      material: p.material || '',
      finish: p.finish || '',
      designStyle: p.designStyle || '',
      customerRequirements: p.customerRequirements || '',
      featured: p.featured || false,
      beforeImage: p.beforeImage || '',
      afterImage: p.afterImage || '',
      location: p.location || '',
    });
    setEditingId(p._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this project?')) return;
    await deleteProject(id);
    load();
  };

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1>Projects</h1>
        <button type="button" className="btn btn-primary" onClick={() => { setShowForm(!showForm); setEditingId(null); setForm(emptyForm); }}>
          {showForm ? 'Cancel' : '+ Add Project'}
        </button>
      </div>

      {showForm && (
        <form className="admin-form" onSubmit={handleSubmit}>
          <h2>{editingId ? 'Edit Project' : 'New Project'}</h2>
          <input required placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
          <textarea placeholder="Description" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <input placeholder="Material" value={form.material} onChange={(e) => setForm({ ...form, material: e.target.value })} />
          <input placeholder="Finish" value={form.finish} onChange={(e) => setForm({ ...form, finish: e.target.value })} />
          <input placeholder="Design Style" value={form.designStyle} onChange={(e) => setForm({ ...form, designStyle: e.target.value })} />
          <textarea placeholder="Customer Requirements" rows={2} value={form.customerRequirements} onChange={(e) => setForm({ ...form, customerRequirements: e.target.value })} />
          <input placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
          <input placeholder="Before Image URL" value={form.beforeImage} onChange={(e) => setForm({ ...form, beforeImage: e.target.value })} />
          <input placeholder="After Image URL" value={form.afterImage} onChange={(e) => setForm({ ...form, afterImage: e.target.value })} />
          <label>
            <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} />
            {' '}Featured project
          </label>
          <label>Upload images/videos</label>
          <input type="file" multiple accept="image/*,video/*" onChange={(e) => setFiles([...e.target.files])} />
          <button type="submit" className="btn btn-primary">{editingId ? 'Update' : 'Create'} Project</button>
        </form>
      )}

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Featured</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p) => (
              <tr key={p._id}>
                <td>{p.title}</td>
                <td>{p.category}</td>
                <td>{p.featured ? 'Yes' : '—'}</td>
                <td className="admin-actions">
                  <button type="button" onClick={() => handleEdit(p)}>Edit</button>
                  <button type="button" className="danger" onClick={() => handleDelete(p._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
