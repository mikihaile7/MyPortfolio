import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './auth/AuthContext.jsx';
import PrivateRoute from './auth/PrivateRoute.jsx';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import './App.css';

// Code splitting: each page is downloaded only when it is opened
const About = lazy(() => import('./pages/About'));
const Projects = lazy(() => import('./pages/Projects'));
const Education = lazy(() => import('./pages/Education'));
const Services = lazy(() => import('./pages/Services'));
const Contact = lazy(() => import('./pages/Contact'));
const Signin = lazy(() => import('./pages/Signin'));
const Signup = lazy(() => import('./pages/Signup'));
const Messages = lazy(() => import('./pages/Messages'));

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app-shell">
          <Navbar />
          <main className="main-content">
            <Suspense fallback={<p className="muted">Loading...</p>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/education" element={<Education />} />
              <Route path="/services" element={<Services />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/signin" element={<Signin />} />
              <Route path="/signup" element={<Signup />} />
              <Route
                path="/messages"
                element={
                  <PrivateRoute adminOnly>
                    <Messages />
                  </PrivateRoute>
                }
              />
              <Route path="*" element={<section className="page-container"><h2>Page not found</h2></section>} />
            </Routes>
            </Suspense>
          </main>
          <footer className="footer">
            <p>&copy; {new Date().getFullYear()} Mikias Haile - Portfolio Site.</p>
          </footer>
        </div>
      </Router>
    </AuthProvider>
  );
}
