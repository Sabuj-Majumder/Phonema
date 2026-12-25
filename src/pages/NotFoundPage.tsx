import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="container narrow page">
      <h1>Page not found</h1>
      <p>We could not find that page or test.</p>
      <Link to="/" className="btn btn-primary">
        Go to listening tests
      </Link>
    </div>
  );
}
