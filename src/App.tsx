import { useEffect, useLayoutEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Courses } from './pages/Courses';
import { CourseDetails } from './pages/CourseDetails';
import { Faculty } from './pages/Faculty';
import { Results } from './pages/Results';
import { CategoryResults } from './pages/CategoryResults';
import { Resources } from './pages/Resources';
import { Contact } from './pages/Contact';
import { Admissions } from './pages/Admissions';
import { NotFound } from './pages/NotFound';

type TransitionStage = 'idle' | 'exiting' | 'entering';

function AnimatedRoutes() {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [stage, setStage] = useState<TransitionStage>('idle');

  useEffect(() => {
    if (location.pathname === displayLocation.pathname) {
      if (location.search !== displayLocation.search || location.hash !== displayLocation.hash) {
        setDisplayLocation(location);
      }
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setDisplayLocation(location);
      setStage('idle');
      return;
    }

    setStage('exiting');

    let enterTimer = 0;
    const exitTimer = window.setTimeout(() => {
      setDisplayLocation(location);
      setStage('entering');
      enterTimer = window.setTimeout(() => {
        setStage('idle');
      }, 390);
    }, 150);

    return () => {
      window.clearTimeout(exitTimer);
      if (enterTimer) window.clearTimeout(enterTimer);
    };
  }, [location, displayLocation]);

  useLayoutEffect(() => {
    if (displayLocation.hash) {
      const target = document.getElementById(displayLocation.hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [displayLocation.pathname, displayLocation.hash]);

  const stageClass =
    stage === 'exiting'
      ? 'page-stage--exiting'
      : stage === 'entering'
        ? 'page-stage--entering'
        : '';

  return (
    <div className={stageClass}>
      <Routes location={displayLocation}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:slug" element={<CourseDetails />} />
        <Route path="/faculty" element={<Faculty />} />
        <Route path="/results" element={<Results />} />
        <Route path="/results/:category" element={<CategoryResults />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/gallery" element={<Navigate to="/resources?tab=gallery" replace />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admissions" element={<Admissions />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Layout>
        <AnimatedRoutes />
      </Layout>
    </BrowserRouter>
  );
}

export default App;
