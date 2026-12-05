import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="text-center max-w-md rounded-2xl bg-surface border border-border p-10 shadow-sm">
        <p className="text-xs font-mono uppercase tracking-[0.2em] text-primary mb-3">
          Error 404
        </p>
        <h1 className="mb-3 text-6xl font-serif text-foreground">Page Not Found</h1>
        <p className="mb-7 text-sm text-muted-foreground leading-relaxed">
          The page you are looking for doesn&apos;t exist or has been moved.
        </p>
        <a
          href="/"
          className="inline-flex items-center px-6 py-2.5 rounded-full bg-primary text-primary-foreground text-xs font-mono uppercase tracking-wider hover:bg-primary-hover transition-colors"
        >
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
