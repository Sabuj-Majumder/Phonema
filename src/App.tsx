import { lazy, Suspense } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { TestIntroPage } from './pages/TestIntroPage';

// Larger pages are downloaded only when they are opened.
const LessonPage = lazy(() => import('./pages/LessonPage').then((m) => ({ default: m.LessonPage })));
const ResultsPage = lazy(() => import('./pages/ResultsPage').then((m) => ({ default: m.ResultsPage })));
const SummaryPage = lazy(() => import('./pages/SummaryPage').then((m) => ({ default: m.SummaryPage })));
const TeacherGuidePage = lazy(() => import('./pages/TeacherGuidePage').then((m) => ({ default: m.TeacherGuidePage })));

/** Hash-based routes, so the built site works on any static host without server configuration. */
export function App() {
  return (
    <HashRouter>
      <Layout>
        <Pages />
      </Layout>
    </HashRouter>
  );
}

function Pages() {
  // A new page starts with a fresh error boundary, so one failed page does not block the others.
  const { pathname } = useLocation();
  return (
    <ErrorBoundary key={pathname}>
      <Suspense
        fallback={
          <p className="container page hint" role="status">
            Loading…
          </p>
        }
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tests/:id" element={<TestIntroPage />} />
          <Route path="/tests/:id/lesson" element={<LessonPage />} />
          <Route path="/tests/:id/results" element={<ResultsPage />} />
          <Route path="/tests/:id/summary" element={<SummaryPage />} />
          <Route path="/teacher-guide" element={<TeacherGuidePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}
