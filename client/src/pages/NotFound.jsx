import DoomSigil from '../components/DoomSigil';
import { Button } from '../components/ui';

export default function NotFound({ what = 'page' }) {
  return (
    <div className="page container center not-found">
      <DoomSigil size={140} spinning />
      <h1 className="section-title">404 — Not found</h1>
      <p className="muted">We could not find that {what}.</p>
      <Button to="/">Return home</Button>
    </div>
  );
}
