import { createRoot } from 'react-dom/client';
import { ClipboardCheck } from 'lucide-react';
import { ReviewPage } from './review';
import '../../ui-shared/styles.css';
import './review.css';

createRoot(document.getElementById('root')!).render(
  <>
    <header className="row py-4">
      <div className="brand">
        <ClipboardCheck />
        Model Review
      </div>
      <span className="muted text-xs">Local workspace</span>
    </header>
    <main>
      <ReviewPage />
    </main>
  </>,
);
