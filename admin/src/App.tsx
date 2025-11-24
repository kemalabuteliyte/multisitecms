import React from 'react';
import { Routes, Route, NavLink } from 'react-router-dom';
import Sites from './pages/Sites';
import SiteDetail from './pages/SiteDetail';
import Pages from './pages/Pages';
import Templates from './pages/Templates';
import PageTypes from './pages/PageTypes';

function App() {
  return (
    <div>
      <header className="header">
        <h1>MultiSite CMS</h1>
        <nav className="nav">
          <NavLink to="/">Sites</NavLink>
        </nav>
      </header>

      <div className="container">
        <Routes>
          <Route path="/" element={<Sites />} />
          <Route path="/sites/:siteId" element={<SiteDetail />} />
          <Route path="/sites/:siteId/pages" element={<Pages />} />
          <Route path="/sites/:siteId/templates" element={<Templates />} />
          <Route path="/sites/:siteId/page-types" element={<PageTypes />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
