import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider, Link, useSearchParams } from 'react-router-dom';
import { useEffect } from 'react';
import { CataloguePage } from './catalogue';
import { Coverage } from './coverage';
import { Models } from './models';
import { url } from './data';
import '../../ui-shared/styles.css';
import './explorer.css';

const pages = [
  ['catalogue', 'Catalogue', CataloguePage],
  ['models', 'Models', Models],
  ['coverage', 'Coverage', Coverage],
  ['evaluation', 'Evaluation', Evaluation],
] as const;

function Evaluation() {
  return (
    <div className="wide">
      <h1>Evaluation</h1>
      <p className="muted">No evaluation results are available yet.</p>
    </div>
  );
}

function App() {
  const [params] = useSearchParams();
  const [page, title, Page] = pages.find(([key]) => key === params.get('page')) ?? pages[0];
  useEffect(() => {
    document.title = title + ' | Dataset Explorer';
    window.scrollTo(0, 0);
  }, [title, params]);
  return (
    <div className={page === 'catalogue' || page === 'models' || page === 'coverage' ? 'research-shell' : undefined}>
      <header className="masthead">
        <div className="container-width">
          <Link className="brand" to="/">
            <svg width="26" height="26" viewBox="0 0 26 26" fill="currentColor" aria-hidden="true">
              <path d="M12 7h2v5h8v6h-2v-4H6v4H4v-6h8z" />
              <rect x="8" y="1" width="10" height="8" rx="1.5" />
              <rect x="0" y="17" width="10" height="8" rx="1.5" />
              <rect x="16" y="17" width="10" height="8" rx="1.5" />
            </svg>
            Dataset Explorer
          </Link>
          <nav aria-label="Main">
            {pages.map(([key, label]) => (
              <Link key={key} aria-current={page === key ? 'page' : undefined} to={url(key)}>
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main>
        <Page />
      </main>
    </div>
  );
}
createRoot(document.getElementById('root')!).render(
  <RouterProvider router={createBrowserRouter([{ path: '/', element: <App /> }])} />,
);
