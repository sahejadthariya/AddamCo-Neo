import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import BrandPage from './pages/BrandPage';
import ContentPage from './pages/ContentPage';
import AIStudioPage from './pages/AIStudioPage';
import AdminPage from './pages/AdminPage';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/brand" element={<BrandPage />} />
          <Route path="/content" element={<ContentPage />} />
          <Route path="/ai-studio" element={<AIStudioPage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;