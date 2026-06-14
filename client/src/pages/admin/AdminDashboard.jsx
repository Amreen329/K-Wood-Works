import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAnalytics } from '../../services/api';
import './Admin.css';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    getAnalytics().then((r) => setStats(r.data)).catch(() => {});
  }, []);

  if (!stats) return <div className="page-loader">Loading dashboard...</div>;

  return (
    <div className="admin-page">
      <h1>Dashboard</h1>
      <div className="admin-stats">
        <div className="admin-stat-card">
          <span>{stats.projectCount}</span>
          <p>Projects</p>
        </div>
        <div className="admin-stat-card">
          <span>{stats.enquiryCount}</span>
          <p>Total Enquiries</p>
        </div>
        <div className="admin-stat-card">
          <span>{stats.newEnquiries}</span>
          <p>New Enquiries</p>
        </div>
        <div className="admin-stat-card">
          <span>{stats.categoryCount}</span>
          <p>Categories</p>
        </div>
      </div>

      <div className="admin-header">
        <h2>Recent Enquiries</h2>
        <Link to="/admin/enquiries" className="btn btn-outline">View All</Link>
      </div>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Subject</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {stats.recentEnquiries?.map((e) => (
              <tr key={e._id}>
                <td>{e.name}</td>
                <td>{e.email}</td>
                <td>{e.subject || e.serviceType || '—'}</td>
                <td><span className={`admin-badge ${e.status === 'new' ? 'new' : ''}`}>{e.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="admin-header" style={{ marginTop: '2rem' }}>
        <h2>Top Projects by Views</h2>
        <Link to="/admin/projects" className="btn btn-outline">Manage Projects</Link>
      </div>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Views</th>
            </tr>
          </thead>
          <tbody>
            {stats.topProjects?.map((p) => (
              <tr key={p._id}>
                <td>{p.title}</td>
                <td>{p.category}</td>
                <td>{p.views}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
