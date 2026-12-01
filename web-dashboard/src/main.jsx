// main.jsx 
import React from 'react';
import ReactDOM from 'react-dom/client';
import {BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import OnboardingFlow from './pages/app/OnboardingFlow.jsx';
import Talk from './pages/app/Talk.jsx';
import PersonalityVetting from './pages/app/PersonalityVetting.jsx';
import AdminApp from './pages/admin/AdminVettingForm.jsx'; 
import { ProtectedRoute } from './components/ProtectedRoute.jsx';
import AdminLogin from './pages/admin/AdminLogin.jsx';
import ProximityAdmin from './pages/admin/ProximityAdmin.jsx';

import LikertTestLoader from './components/PersonalityCard/LikertTestLoader.jsx';
import ConflictHandlingDimensions from './components/PersonalityCard/ConflictHandlingDimensions.jsx';
import LoveLanguage from './components/PersonalityCard/LoveLanguage.jsx';
import DoWeAgree  from './components/PersonalityCard/DoWeAgree.jsx';
import './lib/simulation';
import { setWorkerUrl } from 'maplibre-gl';
import maplibreWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';


import 'leaflet/dist/leaflet.css'
import "./index.css"
import './styles/themes.css'
setWorkerUrl(maplibreWorkerUrl);

// ─── Set theme before first paint ───
document.documentElement.setAttribute(
  'data-theme',
  localStorage.getItem('raptor-theme') || 'sky-blue'
);
/* What to do right now (no hardware): 
demo solution. */ 
if (!localStorage.getItem('raptor:user-guid')) {
  const localGuid = crypto.randomUUID();
  localStorage.setItem('raptor:user-guid', localGuid);
  console.log('[Dev] Generated local GUID:', localGuid);
}

function PersonalityVettingRoute() {
  const navigate = useNavigate();

  return (
    <PersonalityVetting
      onLaunchTest={(test) => navigate(test.route)}
    />
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<OnboardingFlow />} />
        <Route path="/personality" element={<PersonalityVettingRoute/>} />
        <Route path="/Millennium/test/:testId" element={<LikertTestLoader />} />
        <Route path="/Millennium/conflict" element={<ConflictHandlingDimensions />} />
        <Route path="/Millennium/ll" element={<LoveLanguage />} />
        <Route path="/Millennium/DoWeAgree" element={<DoWeAgree />} />
        <Route path="/talk" element={<Talk />} />
        <Route path="/admin/login" element={<AdminLogin />} />

        <Route
          path="/admin/*"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminApp />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/proximity"
          element={
            <ProtectedRoute requiredRole="admin">
              <ProximityAdmin />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
