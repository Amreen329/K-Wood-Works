import { useEffect, useState } from 'react';
import { getCategories, createCategory, deleteCategory } from '../../services/api';
import './Admin.css';

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState('');
  const [image, setImage] = useState(null);

  const load = () => getCategories().then((r) => setCategories(r.data)).catch(() => {});

  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append('name', name);
    if (image) fd.append('image', image);
    await createCategory(fd);
    setName('');
    setImage(null);
    load();
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete category?')) return;
    await deleteCategory(id);
    load();
  };

  return (
    <div className="admin-page">
      <h1>Categories</h1>
      <form className="admin-form" onSubmit={handleSubmit}>
        <input required placeholder="Category name" value={name} onChange={(e) => setName(e.target.value)} />
        <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
        <button type="submit" className="btn btn-primary">Add Category</button>
      </form>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr><th>Name</th><th>Slug</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {categories.map((c) => (
              <tr key={c._id}>
                <td>{c.name}</td>
                <td>{c.slug}</td>
                <td className="admin-actions">
                  <button type="button" className="danger" onClick={() => handleDelete(c._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
