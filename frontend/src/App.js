import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useEffect } from 'react';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import PropertiesPage from './pages/PropertiesPage';
import PropertyDetailPage from './pages/PropertyDetailPage';
import AgentsPage from './pages/AgentsPage';
import { SavedPage, ContactPage, NotFoundPage } from './pages/OtherPages';
import './styles/globals.css';

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 3 * 60 * 1000, retry: 2 } },
});

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo({ top: 0, behavior: 'instant' }), [pathname]);
  return null;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <ScrollToTop />
        <Navbar />
        <main>
          <Routes>
            <Route path="/"                  element={<HomePage />} />
            <Route path="/properties"        element={<PropertiesPage />} />
            <Route path="/properties/:slug"  element={<PropertyDetailPage />} />
            <Route path="/agents"            element={<AgentsPage />} />
            <Route path="/saved"             element={<SavedPage />} />
            <Route path="/contact"           element={<ContactPage />} />
            <Route path="*"                  element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
        <ToastContainer position="bottom-right" autoClose={4000} />
      </Router>
    </QueryClientProvider>
  );
}

export default App;
