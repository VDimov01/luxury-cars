import React, { Suspense } from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import ScrollToTop from '@/components/ScrollToTop';

const HomePage = React.lazy(() => import('@/pages/HomePage'));
const VehiclesCatalog = React.lazy(() => import('@/pages/VehiclesCatalog'));
const VehicleDetail = React.lazy(() => import('@/pages/VehicleDetail'));

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-background"><div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div></div>}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/vehicles" element={<VehiclesCatalog />} />
          <Route path="/vehicle/:carName" element={<VehicleDetail />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;