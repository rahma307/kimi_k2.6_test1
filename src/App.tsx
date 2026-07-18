import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { DevicePage } from './pages/DevicePage';
import { StoriesPage } from './pages/StoriesPage';
import { SciencePage } from './pages/SciencePage';
import { PlansPage } from './pages/PlansPage';
import { ContactPage } from './pages/ContactPage';
import { ReservePage } from './pages/ReservePage';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Navigation />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/device" element={<DevicePage />} />
          <Route path="/stories" element={<StoriesPage />} />
          <Route path="/science" element={<SciencePage />} />
          <Route path="/plans" element={<PlansPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/reserve" element={<ReservePage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;