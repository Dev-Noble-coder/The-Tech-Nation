import { createRootRoute, Link, Outlet } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export const Route = createRootRoute({
  component: Outlet,
  notFoundComponent: NotFound,
});

function NotFound() {
  return (
    <main className="grid min-h-svh place-content-center gap-5 p-6 text-center">
      <title>Page not found — The Tech Nation</title>
      <p className="type-label text-fg-caption">404</p>
      <h1 className="type-section">Page not found</h1>
      <p className="type-body text-fg-body">The page you’re looking for doesn’t exist.</p>
      <Button asChild size="lg" className="mx-auto">
        <Link to="/">Go home</Link>
      </Button>
    </main>
  );
}
