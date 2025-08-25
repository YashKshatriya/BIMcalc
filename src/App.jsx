import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';

// Import pages with lazy loading for better performance
const LoginPage = lazy(() => import('./Components/LoginPage'));
const RegisterPage = lazy(() => import('./Components/RegisterPage'));
const Homepage = lazy(() => import('./Components/Homepage'));
const AboutPage = lazy(() => import('./Components/AboutPage'));
const Historypage = lazy(() => import('./Components/Historypage'));
const Error404Page = lazy(() => import('./Components/404'));

// Simple loading component for Suspense fallback
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-pulse">Loading...</div>
  </div>
);

// Simple layout component
const Layout = ({ children }) => (
  <div className="min-h-screen bg-white">
    {children}
  </div>
);

function App() {
  return (
    <Router>
      <Layout>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<RegisterPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/home" element={<Homepage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/history" element={<Historypage />} />
            <Route path="*" element={<Error404Page />} />
          </Routes>
        </Suspense>
      </Layout>
    </Router>
  );
}

export default App;
