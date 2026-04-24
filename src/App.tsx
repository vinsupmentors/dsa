import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { TopicPage } from './pages/TopicPage';
import { ProblemsPage } from './pages/ProblemsPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/topic/:categorySlug/:topicSlug" element={<TopicPage />} />
        <Route path="/problems" element={<ProblemsPage />} />
        <Route
          path="*"
          element={
            <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-400">
              404 — Page not found
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
