import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import * as api from '../api';

export default function Pages() {
  const { siteId } = useParams<{ siteId: string }>();
  const [pages, setPages] = useState<api.Page[]>([]);
  const [pageTypes, setPageTypes] = useState<api.PageType[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    pageTypeId: '',
    slug: '',
    title: '',
    content: '{}',
    metaTitle: '',
    metaDescription: '',
    published: false,
  });

  useEffect(() => {
    loadData();
  }, [siteId]);

  const loadData = async () => {
    try {
      const [pagesData, pageTypesData] = await Promise.all([
        api.getPages(siteId!),
        api.getPageTypes(siteId!),
      ]);
      setPages(pagesData);
      setPageTypes(pageTypesData);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.createPage(siteId!, {
        ...formData,
        content: JSON.parse(formData.content),
      });
      setShowModal(false);
      setFormData({
        pageTypeId: '',
        slug: '',
        title: '',
        content: '{}',
        metaTitle: '',
        metaDescription: '',
        published: false,
      });
      loadData();
    } catch (error) {
      console.error('Failed to create page:', error);
      alert('Failed to create page. Check console for details.');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this page?')) return;

    try {
      await api.deletePage(id);
      loadData();
    } catch (error) {
      console.error('Failed to delete page:', error);
    }
  };

  const togglePublished = async (page: api.Page) => {
    try {
      await api.updatePage(page.id, { published: !page.published });
      loadData();
    } catch (error) {
      console.error('Failed to update page:', error);
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2>Pages</h2>
          <button className="button" onClick={() => setShowModal(true)} disabled={pageTypes.length === 0}>
            Add New Page
          </button>
        </div>

        {pageTypes.length === 0 ? (
          <p style={{ color: '#718096' }}>Please create a page type first before adding pages.</p>
        ) : pages.length === 0 ? (
          <p style={{ color: '#718096' }}>No pages yet. Create your first page.</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Slug</th>
                <th>Status</th>
                <th>Updated</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pages.map((page) => (
                <tr key={page.id}>
                  <td>{page.title}</td>
                  <td>/{page.slug}</td>
                  <td>
                    <span className={`badge ${page.published ? 'badge-success' : 'badge-warning'}`}>
                      {page.published ? 'Published' : 'Draft'}
                    </span>
                  </td>
                  <td>{new Date(page.updatedAt).toLocaleDateString()}</td>
                  <td>
                    <div className="actions">
                      <button className="button button-secondary" onClick={() => togglePublished(page)}>
                        {page.published ? 'Unpublish' : 'Publish'}
                      </button>
                      <button className="button button-danger" onClick={() => handleDelete(page.id)}>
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
              <h2>Add New Page</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Page Type</label>
                <select
                  value={formData.pageTypeId}
                  onChange={(e) => setFormData({ ...formData, pageTypeId: e.target.value })}
                  required
                >
                  <option value="">Select a page type</option>
                  {pageTypes.map((pt) => (
                    <option key={pt.id} value={pt.id}>{pt.name}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Slug</label>
                <input
                  type="text"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  placeholder="about-us"
                  required
                />
              </div>

              <div className="form-group">
                <label>Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="About Us"
                  required
                />
              </div>

              <div className="form-group">
                <label>Content (JSON)</label>
                <textarea
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  placeholder='{"heading": "Welcome", "body": "..."}'
                  style={{ minHeight: '150px' }}
                  required
                />
              </div>

              <div className="form-group">
                <label>Meta Title</label>
                <input
                  type="text"
                  value={formData.metaTitle}
                  onChange={(e) => setFormData({ ...formData, metaTitle: e.target.value })}
                  placeholder="SEO title"
                />
              </div>

              <div className="form-group">
                <label>Meta Description</label>
                <textarea
                  value={formData.metaDescription}
                  onChange={(e) => setFormData({ ...formData, metaDescription: e.target.value })}
                  placeholder="SEO description"
                />
              </div>

              <div className="form-group">
                <label>
                  <input
                    type="checkbox"
                    checked={formData.published}
                    onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
                  />
                  {' '}Published
                </label>
              </div>

              <div className="modal-footer">
                <button type="button" className="button button-secondary" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="button">
                  Create Page
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
