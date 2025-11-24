import React from 'react';
import { useParams, Link } from 'react-router-dom';

export default function SiteDetail() {
  const { siteId } = useParams<{ siteId: string }>();

  return (
    <div>
      <div className="card">
        <h2>Manage Site</h2>
        <nav className="nav">
          <Link to={`/sites/${siteId}/pages`}>Pages</Link>
          <Link to={`/sites/${siteId}/page-types`}>Page Types</Link>
          <Link to={`/sites/${siteId}/templates`}>Templates</Link>
        </nav>
      </div>
    </div>
  );
}
