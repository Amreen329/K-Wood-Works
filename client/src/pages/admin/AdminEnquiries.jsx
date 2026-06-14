import { useEffect, useState } from 'react';
import { getEnquiries, updateEnquiry, deleteEnquiry } from '../../services/api';
import './Admin.css';

export default function AdminEnquiries() {
  const [enquiries, setEnquiries] = useState([]);

  const load = () => getEnquiries().then((r) => setEnquiries(r.data)).catch(() => {});

  useEffect(() => { load(); }, []);

  const setStatus = async (id, status) => {
    await updateEnquiry(id, status);
    load();
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete enquiry?')) return;
    await deleteEnquiry(id);
    load();
  };

  return (
    <div className="admin-page">
      <h1>Contact Enquiries</h1>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Message</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {enquiries.map((e) => (
              <tr key={e._id}>
                <td>{e.name}</td>
                <td>{e.email}</td>
                <td>{e.phone || '—'}</td>
                <td>{e.message.slice(0, 50)}...</td>
                <td><span className={`admin-badge ${e.status === 'new' ? 'new' : ''}`}>{e.status}</span></td>
                <td className="admin-actions">
                  <button type="button" onClick={() => setStatus(e._id, 'read')}>Read</button>
                  <button type="button" onClick={() => setStatus(e._id, 'replied')}>Replied</button>
                  <button type="button" className="danger" onClick={() => handleDelete(e._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
