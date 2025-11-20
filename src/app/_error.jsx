import ErrorBoundary from '../components/ErrorBoundary';

export default function GlobalError({ error }) {
  return <ErrorBoundary error={error} />;
}
