import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { BlogList } from './pages/BlogList';
import { BlogPost } from './pages/BlogPost';
import { Stats } from './pages/Stats';

function AppRoutes() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex justify-center px-4 sm:px-6 py-6 sm:py-12">
      <div className="w-full max-w-3xl flex flex-col">
        <Navbar />
        
        <main className="flex-1 mt-2 mb-8">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/blog" element={<BlogList />} />
            <Route path="/blog/:id" element={<BlogPost />} />
            <Route path="/stats" element={<Stats />} />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
