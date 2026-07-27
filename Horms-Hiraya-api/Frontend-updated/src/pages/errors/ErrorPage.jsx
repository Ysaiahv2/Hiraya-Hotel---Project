import { Link, useRouteError } from "react-router-dom";

export default function ErrorPage() {
  const error = useRouteError();

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-cream px-6 text-center">
      <div className="max-w-md">
        <p className="eyebrow mb-4">Something went wrong</p>
        <h1 className="font-display text-6xl font-semibold text-burgundy mb-4">Our apologies</h1>
        <p className="font-body text-ink/70 mb-2">
          We couldn't complete that request. Please try again in a moment.
        </p>
        {error?.statusText || error?.message ? (
          <p className="font-body text-xs text-ink/40 mb-8">{error.statusText || error.message}</p>
        ) : (
          <div className="mb-8" />
        )}
        <Link to="/" className="btn-primary">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
