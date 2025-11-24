import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import * as api from '../api';

export default function Templates() {
  const { siteId } = useParams<{ siteId: string }>();
  const [templates, setTemplates] = useState<api.Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    content: '',
    type: 'page' as 'page' | 'layout' | 'partial',
  });

  useEffect(() => {
    loadTemplates();
  }, [siteId]);

  const loadTemplates = async () => {
    try {
      const data = await api.getTemplates(siteId!);
      setTemplates(data);
    } catch (error) {
      console.error('Failed to load templates:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.createTemplate(siteId!, formData);
      setShowModal(false);
      setFormData({
        name: '',
        description: '',
        content: '',
        type: 'page',
      });
      loadTemplates();
    } catch (error) {
      console.error('Failed to create template:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this template?')) return;

    try {
      await api.deleteTemplate(id);
      loadTemplates();
    } catch (error) {
      console.error('Failed to delete template:', error);
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2>Templates</h2>
          <button className="button" onClick={() => setShowModal(true)}>
            Add New Template
          </button>
        </div>

        {templates.length === 0 ? (
          <p style={{ color: '#718096' }}>No templates yet. Create your first template.</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Type</th>
                <th>Description</th>
                <th>Updated</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {templates.map((template) => (
                <tr key={template.id}>
                  <td>{template.name}</td>
                  <td>
                    <span className="badge badge-success">{template.type}</span>
                  </td>
                  <td>{template.description}</td>
                  <td>{new Date(template.updatedAt).toLocaleDateString()}</td>
                  <td>
                    <div className="actions">
                      <button className="button button-danger" onClick={() => handleDelete(template.id)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showModal && (
        <div className="modal" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add New Template</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="default-page"
                  required
                />
              </div>

              <div className="form-group">
                <label>Type</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                  required
                >
                  <option value="page">Page</option>
                  <option value="layout">Layout</option>
                  <option value="partial">Partial</option>
                </select>
              </div>

              <div className="form-group">
                <label>Description</label>
                <input
                  type="text"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Default page template"
                />
              </div>

              <div className="form-group">
                <label>Template Content (Handlebars)</label>
                <textarea
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  placeholder="<html>...</html>"
                  style={{ minHeight: '300px', fontFamily: 'monospace' }}
                  required
                />
                <small style={{ color: '#718096', display: 'block', marginTop: '0.5rem' }}>
                  Use Handlebars syntax. Available variables: page, site
                </small>
              </div>

              <div className="modal-footer">
                <button type="button" className="button button-secondary" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="button">
                  Create Template
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
