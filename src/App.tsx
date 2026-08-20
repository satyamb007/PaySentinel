import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import HeroPage from './pages/HeroPage';
import PlatformPage from './pages/PlatformPage';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Page 1: Interactive Canvas Hero Page with Pixel GET STARTED Button */}
        <Route path="/" element={<HeroPage />} />

        {/* Page 2: Main PaySentinel Platform Experience */}
        <Route path="/platform" element={<PlatformPage />} />

        {/* Catch-all fallback redirect to Hero */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
