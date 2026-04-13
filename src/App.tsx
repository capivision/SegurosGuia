/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import CategoryPage from './pages/CategoryPage';
import ArticlePage from './pages/ArticlePage';
import About from './pages/About';
import Contact from './pages/Contact';
import LegalPage from './pages/LegalPage';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/categoria/:category" element={<CategoryPage />} />
          <Route path="/blog" element={<CategoryPage />} />
          <Route path="/articulo/:slug" element={<ArticlePage />} />
          <Route path="/sobre-mi" element={<About />} />
          <Route path="/contacto" element={<Contact />} />
          <Route path="/:type" element={<LegalPage />} />
          <Route path="*" element={<div className="py-20 text-center">Página no encontrada</div>} />
        </Routes>
      </Layout>
    </Router>
  );
}
