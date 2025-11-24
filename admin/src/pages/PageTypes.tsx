import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import * as api from '../api';

export default function PageTypes() {
  const { siteId } = useParams<{ siteId: string }>();
  const [pageTypes, setPageTypes] = useState<api.PageType[]>([]);
  const [templates, setTemplates] = useState<api.Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    templateId: '',
    fields: '[]',
  });

  useEffect(() => {
    loadData();
  }, [siteId]);

  const loadData = async () => {
    try {
      const [pageTypesData, templatesData] = await Promise.all([
        api.getPageTypes(siteId!),
        api.getTemplates(siteId!),
      ]);
      setPageTypes(pageTypesData);
      setTemplates(templatesData.filter(t => t.type === 'page'));
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.createPageType(siteId!, {
        ...formData,
        fields: JSON.parse(formData.fields),
      });
      setShowModal(false);
      setFormData({
        name: '',
        slug: '',
        templateId: '',
        fields: '[]',
      });
      loadData();
    } catch (error) {
      console.error('Failed to create page type:', error);
      alert('Failed to create page type. Check console for details.');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this page type?')) return;

    try {
      await api.deletePageType(id);
      loadData();
    } catch (error) {
      console.error('Failed to delete page type:', error);
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2>Page Types</h2>
          <button className="button" onClick={() => setShowModal(true)} disabled={templates.length === 0}>
            Add New Page Type
          </button>
        </div>

        {templates.length === 0 ? (
          <p style={{ color: '#718096' }}>Please create a template first before adding page types.</p>
        ) : pageTypes.length === 0 ? (
          <p style={{ color: '#718096' }}>No page types yet. Create your first page type.</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Slug</th>
                <th>Fields</th>
                <th>Updated</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pageTypes.map((pageType) => (
                <tr key={pageType.id}>
                  <td>{pageType.name}</td>
                  <td>{pageType.slug}</td>
                  <td>{pageType.fields.length} fields</td>
                  <td>{new Date(pageType.updatedAt).toLocaleDateString()}</td>
                  <td>
                    <div className="actions">
                      <button className="button button-danger" onClick={() => handleDelete(pageType.id)}>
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
              <h2>Add New Page Type</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Blog Post"
                  required
                />
              </div>

              <div className="form-group">
                <label>Slug</label>
                <input
                  type="text"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  placeholder="blog-post"
                  required
                />
              </div>

              <div className="form-group">
                <label>Template</label>
                <select
                  value={formData.templateId}
                  onChange={(e) => setFormData({ ...formData, templateId: e.target.value })}
                  required
                >
                  <option value="">Select a template</option>
                  {templates.map((template) => (
                    <option key={template.id} value={template.id}>{template.name}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Fields (JSON)</label>
                <textarea
                  value={formData.fields}
                  onChange={(e) => setFormData({ ...formData, fields: e.target.value })}
                  placeholder='[{"name": "heading", "type": "text", "label": "Heading", "required": true}]'
                  style={{ minHeight: '150px', fontFamily: 'monospace' }}
                  required
                />
                <small style={{ color: '#718096', display: 'block', marginTop: '0.5rem' }}>
                  Array of field objects with name, type, label, and optional required/defaultValue
                </small>
              </div>

              <div className="modal-footer">
                <button type="button" className="button button-secondary" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="button">
                  Create Page Type
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
