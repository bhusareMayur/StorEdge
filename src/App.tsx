import { Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import ModelsPage from './pages/ModelsPage';
import EstimatorPage from './pages/EstimatorPage';
import LocationsPage from './pages/LocationsPage';
import TeamPage from './pages/TeamPage';
import FaqPage from './pages/FaqPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="models" element={<ModelsPage />} />
          <Route path="estimator" element={<EstimatorPage />} />
          <Route path="locations" element={<LocationsPage />} />
          <Route path="team" element={<TeamPage />} />
          <Route path="faq" element={<FaqPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  );
}
